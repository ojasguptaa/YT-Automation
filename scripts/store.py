"""The queue, in one SQLite file. Commands and the running factory can change it at
the same time: every change is its own transaction on the rows it touches."""
import json
import sqlite3
import time
from contextlib import contextmanager

import common

STAGES = ("story", "build", "review", "package")
# queued -> working -> (next stage) ... -> waiting -> approved -> uploading -> scheduled -> published
DONE = ("scheduled", "published", "skipped")

SCHEMA = """
CREATE TABLE IF NOT EXISTS shorts (
  episode INTEGER PRIMARY KEY,
  part INTEGER NOT NULL,
  idea_title TEXT NOT NULL,
  theme TEXT NOT NULL DEFAULT '',
  idea TEXT NOT NULL,
  folder TEXT NOT NULL UNIQUE,
  status TEXT NOT NULL DEFAULT 'queued',
  stage TEXT NOT NULL DEFAULT 'story',
  attempts INTEGER NOT NULL DEFAULT 0,
  fix_rounds INTEGER NOT NULL DEFAULT 0,
  second_chance INTEGER NOT NULL DEFAULT 0,
  notes TEXT NOT NULL DEFAULT '[]',
  reason TEXT,
  title TEXT, summary TEXT, topic TEXT, hook_type TEXT,
  approved_sha TEXT, publish_at TEXT, upload_started REAL, video_id TEXT,
  saved INTEGER NOT NULL DEFAULT 0
);
CREATE TABLE IF NOT EXISTS meta (key TEXT PRIMARY KEY, value TEXT);
CREATE TABLE IF NOT EXISTS stats (
  video_id TEXT, taken_at TEXT, age_hours REAL,
  views INTEGER, likes INTEGER, comments INTEGER,
  engaged_views INTEGER, avg_percent REAL, avg_seconds REAL, shares INTEGER, subs INTEGER,
  PRIMARY KEY (video_id, taken_at)
);
"""


@contextmanager
def db():
    con = sqlite3.connect(common.ROOT / "factory.db", timeout=30, isolation_level=None)
    con.row_factory = sqlite3.Row
    try:
        con.executescript(SCHEMA)
        con.execute("BEGIN IMMEDIATE")
        yield con
        con.execute("COMMIT")
    except BaseException:
        if con.in_transaction:
            con.execute("ROLLBACK")
        raise
    finally:
        con.close()


def rows(where: str = "1", *args) -> list[dict]:
    with db() as c:
        return [dict(r) for r in c.execute(f"SELECT * FROM shorts WHERE {where} ORDER BY episode", args)]


def get(episode: int) -> dict | None:
    r = rows("episode = ?", episode)
    return r[0] if r else None


def update(episode: int, only_if: str | tuple | None = None, note: str | None = None, **fields) -> bool:
    """Change one row. With only_if, do nothing unless its status is still that."""
    with db() as c:
        row = c.execute("SELECT status, notes FROM shorts WHERE episode = ?", (episode,)).fetchone()
        allowed = (only_if,) if isinstance(only_if, str) else only_if
        if row is None or (allowed and row["status"] not in allowed):
            return False
        if note:
            fields["notes"] = json.dumps(json.loads(row["notes"]) + [note], ensure_ascii=False)
        if fields:
            c.execute(f"UPDATE shorts SET {', '.join(k + ' = ?' for k in fields)} WHERE episode = ?",
                      (*fields.values(), episode))
        return True


def get_meta(key: str, default=None):
    with db() as c:
        r = c.execute("SELECT value FROM meta WHERE key = ?", (key,)).fetchone()
        return json.loads(r["value"]) if r else default


def set_meta(key: str, value) -> None:
    with db() as c:
        c.execute("INSERT OR REPLACE INTO meta VALUES (?, ?)", (key, json.dumps(value)))


def import_ideas(items: list[dict]) -> tuple[int, int, int]:
    """Add ideas. Returns (added, updated, unchanged). Work already started is never changed."""
    seen = set()
    for i in items:
        if not (isinstance(i.get("episode"), int) and isinstance(i.get("part"), int) and str(i.get("script", "")).strip()):
            raise ValueError(f"needs a whole-number episode and part, and a script: {str(i)[:120]}")
        if i["episode"] in seen:
            raise ValueError(f"episode {i['episode']} appears twice")
        seen.add(i["episode"])
    added = updated = same = 0
    with db() as c:
        for i in items:
            new = (i["part"], i.get("title", ""), i.get("theme", ""), i["script"].strip())
            old = c.execute("SELECT * FROM shorts WHERE episode = ?", (i["episode"],)).fetchone()
            if old is None:
                c.execute("INSERT INTO shorts (episode, part, idea_title, theme, idea, folder) VALUES (?,?,?,?,?,?)",
                          (i["episode"], *new, f"shorts/{i['episode']:03d}"))
                added += 1
            elif (old["part"], old["idea_title"], old["theme"], old["idea"]) != new \
                    and old["status"] == "queued" and old["stage"] == "story":
                c.execute("UPDATE shorts SET part=?, idea_title=?, theme=?, idea=? WHERE episode=?", (*new, i["episode"]))
                updated += 1
            else:
                same += 1
    return added, updated, same


def current_part() -> int | None:
    """The part being made. The next part opens only when this one is finished entirely."""
    with db() as c:
        r = c.execute(f"SELECT MIN(part) AS p FROM shorts WHERE status NOT IN ({','.join('?' * len(DONE))})", DONE).fetchone()
        return r["p"]


def next_jobs(limit: int, max_waiting: int) -> list[dict]:
    """What to work on next: finish what's started before starting new ideas, in order."""
    if limit <= 0:
        return []
    part = current_part()
    todo = rows("status = 'queued' AND part = ?", part)
    todo.sort(key=lambda r: (-STAGES.index(r["stage"]), r["episode"]))
    story_busy = bool(rows("status = 'working' AND stage = 'story'"))
    ahead = len(rows("status IN ('waiting', 'approved', 'uploading', 'scheduled')"))
    ahead += len(rows("status IN ('queued', 'working') AND stage != 'story'"))
    out = []
    for r in todo:
        if len(out) == limit:
            break
        if r["stage"] == "story":
            # one at a time, so each new story is compared with every earlier one
            if story_busy or ahead >= max_waiting:
                continue
            story_busy = True
        out.append(r)
    return out


def second_chances() -> list[int]:
    """Once nothing else is left in the part, give its failed Shorts one more try."""
    part = current_part()
    if part is None or rows("part = ? AND status IN ('queued', 'working')", part):
        return []
    failed = [r["episode"] for r in rows("part = ? AND status = 'failed' AND second_chance = 0", part)]
    for e in failed:
        update(e, only_if="failed", status="queued", attempts=0, fix_rounds=0, second_chance=1, reason=None,
               note="Last try at the end of the part. If the same thing keeps failing, change the approach.")
    return failed


def add_stats(video_id: str, taken_at: str, age_hours: float, **s) -> None:
    keys = ("views", "likes", "comments", "engaged_views", "avg_percent", "avg_seconds", "shares", "subs")
    with db() as c:
        c.execute(f"INSERT OR REPLACE INTO stats (video_id, taken_at, age_hours, {', '.join(keys)}) VALUES (?,?,?{',?' * len(keys)})",
                  (video_id, taken_at, age_hours, *(s.get(k) for k in keys)))


def stats(video_id: str) -> list[dict]:
    with db() as c:
        return [dict(r) for r in c.execute("SELECT * FROM stats WHERE video_id = ? ORDER BY taken_at", (video_id,))]


def now() -> float:
    return time.time()
