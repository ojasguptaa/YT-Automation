#!/usr/bin/env python3
"""The Shorts factory: idea -> checked story -> film -> independent review -> title and SEO -> YouTube -> results.

  python scripts/factory.py import                 # load ideas/ideas.json into the queue
  python scripts/factory.py run                    # keep working until stopped (Ctrl+C); resumes where it left off
  python scripts/factory.py run --only 2,3         # work on these episodes, then stop
  python scripts/factory.py status                 # progress, what's next, what needs you
  python scripts/factory.py review                 # finished Shorts waiting for you to watch
  python scripts/factory.py approve 7              # OK to publish (also: approve 7 8 9)
  python scripts/factory.py reject 7 "what to fix" # remake the film with your note
  python scripts/factory.py reject 7 --title "why" # keep the film, redo only title, description and tags
  python scripts/factory.py retry 7                # try a failed or skipped Short again
  python scripts/factory.py skip 7 "why"           # drop an idea
  python scripts/factory.py adopt 1 shorts/001-x   # bring in a Short made outside the factory

A file named STOP in the project folder finishes running work and starts nothing new.
Uploads stay off until "uploads_enabled" is true in shorts.config.json.
"""
import json
import subprocess
import sys
import time
from datetime import datetime, timedelta
from zoneinfo import ZoneInfo

import psutil

import common
import store
import track
import upload
import workers
from check_short import check_media, check_package
from common import ROOT, FileLock, load_config, read_json, sha256, use_utf8, write_text

STOP = ROOT / "STOP"
BUSY = ("working", "uploading")


def log(msg: str) -> None:
    line = f"{datetime.now():%Y-%m-%d %H:%M:%S}  {msg}"
    print(line, flush=True)
    common.LOGS.mkdir(exist_ok=True)
    with (common.LOGS / "factory.log").open("a", encoding="utf-8") as f:
        f.write(line + "\n")


# ---------- publishing ----------

def next_slot(cfg: dict, taken: set[str], now: datetime | None = None) -> str:
    """The first free publish time that leaves enough notice."""
    tz = ZoneInfo(cfg["timezone"])
    now = (now or datetime.now(tz)).astimezone(tz)
    hours = cfg["auto_lead_hours"] if cfg["schedule_mode"] == "auto" else cfg["approve_lead_hours"]
    earliest = now + timedelta(hours=hours)
    times = sorted(tuple(map(int, t.split(":"))) for t in cfg["publish_times"])
    day = earliest.date()
    while True:
        for hh, mm in times:
            slot = datetime(day.year, day.month, day.day, hh, mm, tzinfo=tz)
            if slot >= earliest and slot.isoformat() not in taken:
                return slot.isoformat()
        day += timedelta(days=1)


def upload_next(cfg: dict, yt=None) -> None:
    """Upload at most one approved Short, lowest episode first."""
    if not cfg["uploads_enabled"] or (store.get_meta("upload_retry_at") or 0) > time.time():
        return
    settle_lost_uploads(yt)
    ready = store.rows("status = 'approved'")
    if not ready:
        return
    item = ready[0]
    e, folder = item["episode"], ROOT / item["folder"]
    taken = {r["publish_at"] for r in store.rows("publish_at IS NOT NULL AND status IN ('uploading', 'scheduled', 'published')")}
    slot = next_slot(cfg, taken)
    if not store.update(e, only_if="approved", status="uploading", publish_at=slot, upload_started=time.time()):
        return
    try:
        video_id = upload.upload(folder, slot, item["approved_sha"], yt)
    except upload.Refused as why:
        store.update(e, status="waiting", publish_at=None, approved_sha=None, note=f"upload refused: {why}")
        log(f"{e:03d}: not uploaded, back to waiting: {why}")
        return
    except upload.NeedsLogin as why:
        store.update(e, status="approved", publish_at=None)
        store.set_meta("youtube_signed_out", True)
        store.set_meta("upload_retry_at", time.time() + 1800)
        log(str(why))
        return
    except Exception as why:
        # It may have arrived even though we saw an error: leave it as "uploading" and look on the channel first.
        store.set_meta("upload_retry_at", time.time() + 1800)
        log(f"{e:03d}: upload error, checking the channel in 30 minutes: {why}")
        return
    store.set_meta("youtube_signed_out", False)
    store.update(e, status="scheduled", video_id=video_id)
    log(f"{e:03d}: uploaded as private, goes public {slot[:16]}: https://studio.youtube.com/video/{video_id}/edit")


def settle_lost_uploads(yt=None) -> None:
    for item in store.rows("status = 'uploading'"):
        e, folder = item["episode"], ROOT / item["folder"]
        try:
            done = folder / "uploaded.json"
            video_id = read_json(done)["video_id"] if done.exists() else upload.find_upload(item["title"], item["upload_started"], yt)
        except Exception as why:
            store.set_meta("upload_retry_at", time.time() + 1800)
            store.set_meta("youtube_signed_out", isinstance(why, upload.NeedsLogin))
            log(f"{e:03d}: can't check the channel yet: {why}")
            continue
        if video_id:
            if not done.exists():
                upload.record(folder, video_id, item["publish_at"])
            store.update(e, status="scheduled", video_id=video_id)
            log(f"{e:03d}: the upload had arrived after all: {video_id}")
        else:
            store.update(e, status="approved", publish_at=None)
            log(f"{e:03d}: the upload never arrived, sending it again")


def track_results(cfg: dict) -> None:
    if not cfg["uploads_enabled"] or time.time() - (store.get_meta("tracked_at") or 0) < cfg["track_every_hours"] * 3600:
        return
    store.set_meta("tracked_at", time.time())
    try:
        for line in track.fetch():
            log(line)
        track.write_insights()
    except Exception as why:            # results can wait; making Shorts can't
        log(f"results not updated: {why}")
        return
    if cfg["save_to_git"]:
        save_published()


SAVED_FILES = ("SCRIPT.md", "SHEET.md", "NOTES.md", "GATE.md", "REPORT.md", "REVIEW.json", "story.json", "metadata.json")


def save_published() -> None:
    """Commit the text of Shorts that are already public. The repository is public, so nothing goes in earlier."""
    items = store.rows("status = 'published' AND saved = 0")
    paths = [f"{r['folder']}/{n}" for r in items for n in SAVED_FILES if (ROOT / r["folder"] / n).exists()]
    if not paths:
        return
    names = ", ".join(f"{r['episode']:03d}" for r in items)
    for cmd in (["add", "-f", "--", *paths], ["commit", "-m", f"Save published Shorts {names}", "--", *paths], ["push"]):
        r = subprocess.run(["git", *cmd], cwd=ROOT, capture_output=True, text=True, encoding="utf-8", errors="replace")
        if r.returncode and "nothing to commit" not in r.stdout:
            log(f"git {cmd[0]} failed: {(r.stderr or r.stdout).strip()[:200]}")
            return
    for r in items:
        store.update(r["episode"], saved=1)


# ---------- the loop ----------

def recover() -> None:
    """After a crash or reboot: stop leftover sessions and put their Shorts back in the queue."""
    for pid, created in store.get_meta("sessions") or []:
        workers.kill_tree(pid, created)
    store.set_meta("sessions", [])
    for r in store.rows("status = 'working'"):
        store.update(r["episode"], only_if="working", status="queued", note="The PC or the factory stopped mid-way; continue from the files")


def enough_ram(cfg: dict) -> bool:
    return psutil.virtual_memory().available >= cfg["min_free_ram_gb"] * 1024 ** 3


def cmd_run(only: set[int] | None = None) -> None:
    lock = FileLock(ROOT / ".factory.lock")
    if not lock.try_acquire():
        sys.exit("The factory is already running.")
    cfg = load_config()
    if not cfg["claude_cmd"]:
        workers.find_claude()
    if not store.rows():
        sys.exit("The queue is empty. Run: python scripts/factory.py import")
    recover()
    running: list[workers.Worker] = []
    log(f"factory start: {cfg['workers']} sessions, {cfg['render_slots']} render slot(s), uploads {'on, ' + cfg['schedule_mode'] + ' mode' if cfg['uploads_enabled'] else 'off'}")
    try:
        while True:
            for w in list(running):
                code = w.poll()
                if code is not None:
                    running.remove(w)
                    log(workers.finish(w, code))
            stopping = STOP.exists()
            paused = (store.get_meta("pause_until") or 0) > time.time()
            if not only:
                for e in store.second_chances():
                    log(f"{e:03d}: failed earlier, one last try")
            if not stopping and not paused:
                jobs = store.next_jobs(cfg["workers"] - len(running), cfg["max_waiting"]) if not only else \
                    store.rows(f"status = 'queued' AND episode IN ({','.join(map(str, only))})")[:cfg["workers"] - len(running)]
                for item in jobs:
                    if not enough_ram(cfg):
                        break
                    write_channel_log()
                    if store.update(item["episode"], only_if="queued", status="working"):
                        running.append(workers.Worker(item, cfg))
                        log(f"{item['episode']:03d} {item['stage']}: start (try {item['attempts'] + 1})")
            store.set_meta("sessions", [w.ident for w in running])
            if not only:
                upload_next(cfg)
                track_results(cfg)
            write_report(cfg)
            if stopping and not running:
                log("STOP file found, nothing running: finished")
                return
            if only and not running and not paused and not store.rows(
                    f"status = 'queued' AND episode IN ({','.join(map(str, only))})"):
                log("the chosen episodes are done")
                return
            time.sleep(cfg["loop_seconds"])
    except KeyboardInterrupt:
        log("stopping")
    finally:
        for w in running:
            w.kill()
            store.update(w.episode, only_if="working", status="queued", note="Stopped mid-way; continue from the files")
        store.set_meta("sessions", [])
        write_report(cfg)
        lock.release()


# ---------- your commands ----------

def need(episode: str) -> dict:
    item = store.get(int(episode)) if episode.isdigit() else None
    if not item:
        sys.exit(f"No episode {episode} in the queue.")
    return item


def cmd_import() -> None:
    added, updated, same = store.import_ideas(read_json(ROOT / "ideas" / "ideas.json"))
    print(f"{added} added, {updated} updated, {same} unchanged.")
    counts: dict[int, int] = {}
    for r in store.rows():
        counts[r["part"]] = counts.get(r["part"], 0) + 1
    print("; ".join(f"part {p}: {n} ideas" for p, n in sorted(counts.items())))


def cmd_approve(episodes: list[str]) -> None:
    for item in [need(e) for e in episodes]:
        e = item["episode"]
        sha = sha256(ROOT / item["folder"] / "final.mp4") if item["status"] == "waiting" else None
        if sha and store.update(e, only_if="waiting", status="approved", approved_sha=sha):
            print(f"{e:03d} approved: {item['title']}")
        else:
            print(f"{e:03d} is {item['status']}, not waiting for approval.")


def cmd_reject(episode: str, note: str, title_only: bool) -> None:
    item = need(episode)
    e, stage = item["episode"], "package" if title_only else "build"
    if item["status"] not in ("waiting", "approved"):
        sys.exit(f"{e:03d} is {item['status']}. " + ("Change or delete it in YouTube Studio." if item["status"] in ("scheduled", "published", "uploading")
                                                     else "Only a finished Short can be rejected."))
    # status first: once it's "queued" nothing can upload it, and the old files are moved away when the stage starts
    if store.update(e, only_if=("waiting", "approved"), status="queued", stage=stage, attempts=0, fix_rounds=0,
                    approved_sha=None, note=f"Owner rejected the last version: {note}"):
        print(f"{e:03d} goes back to {stage} with your note.")
    else:
        sys.exit(f"{e:03d} changed while you were typing. Check status and try again.")


def cmd_retry(episode: str) -> None:
    item = need(episode)
    if item["video_id"]:
        sys.exit("That one was already uploaded.")
    if store.update(item["episode"], only_if=("failed", "skipped"), status="queued", attempts=0, fix_rounds=0, reason=None):
        print(f"{item['episode']:03d} is back in the queue at {item['stage']}.")
    else:
        print(f"{item['episode']:03d} is {item['status']}; nothing to retry.")


def cmd_skip(episode: str, why: str) -> None:
    item = need(episode)
    if item["status"] in (*BUSY, "scheduled", "published"):
        sys.exit(f"{item['episode']:03d} is {item['status']}; can't skip it now.")
    store.update(item["episode"], only_if=item["status"], status="skipped", reason=why)
    print(f"{item['episode']:03d} skipped.")


def cmd_adopt(episode: str, folder: str) -> None:
    item = need(episode)
    path = (ROOT / folder).resolve()
    if not path.is_relative_to(ROOT.resolve()):
        sys.exit("Copy the folder into shorts/ first.")
    problems = check_media(path, need_gate=False) + check_package(path)
    if problems:
        sys.exit("Not adopted:\n- " + "\n- ".join(problems))
    meta = read_json(path / "metadata.json")
    if not store.update(item["episode"], only_if=("queued", "failed", "skipped"), status="waiting", stage="package",
                        folder=path.relative_to(ROOT.resolve()).as_posix(), title=meta["title"].strip(),
                        summary=item["summary"] or meta["title"], reason=None):
        sys.exit(f"{item['episode']:03d} is {item['status']}; not changed.")
    print(f"{item['episode']:03d} is waiting for your approval: {meta['title']}")


def cmd_review() -> None:
    waiting = store.rows("status = 'waiting'")
    for r in waiting:
        print(f"{r['episode']:03d}  {r['title']}\n     {ROOT / r['folder'] / 'final.mp4'}")
        refused = [n for n in json.loads(r["notes"]) if n.startswith("upload refused")]
        if refused:
            print(f"     {refused[-1]}")
    if not waiting:
        print("Nothing is waiting.")


# ---------- reports ----------

def write_channel_log() -> None:
    made = store.rows("summary IS NOT NULL AND status != 'skipped'")
    lines = ["# Every story so far (written by the factory; don't edit)", "", "| Ep | Title | Topic | Hook | Summary |", "|---|---|---|---|---|"]
    lines += [f"| {r['episode']} | {r['title']} | {r['topic'] or ''} | {r['hook_type'] or ''} | {r['summary']} |" for r in made]
    write_text(ROOT / "channel_log.md", "\n".join(lines) + "\n")


def write_report(cfg: dict) -> None:
    all_rows = store.rows()
    tz = ZoneInfo(cfg["timezone"])
    now = datetime.now(tz)
    part = store.current_part()
    by = lambda *s: [r for r in all_rows if r["status"] in s]  # noqa: E731
    lines = [f"# Factory report, {now:%d %b %Y %H:%M}", ""]
    alerts = []
    if store.get_meta("claude_signed_out"):
        alerts.append("Claude Code is signed out: run `claude` and sign in.")
    if store.get_meta("youtube_signed_out"):
        alerts.append("YouTube sign-in is needed: run `python scripts/upload.py --link`.")
    if not cfg["uploads_enabled"]:
        alerts.append('Uploads are off ("uploads_enabled" in shorts.config.json).')
    pause = store.get_meta("pause_until") or 0
    if pause > time.time():
        alerts.append(f"Paused until {datetime.fromtimestamp(pause, tz):%d %b %H:%M} (Claude usage limit or sign-in).")
    if STOP.exists():
        alerts.append("STOP file is present: nothing new starts.")
    if part and by("failed") and not any(r["status"] in ("queued", "working") for r in all_rows if r["part"] == part):
        alerts.append(f"Part {part} can't finish until its failed Shorts are retried or skipped.")
    if alerts:
        lines += ["## Needs attention", *[f"- {a}" for a in alerts], ""]
    if part is None:
        lines += ["Every part is finished.", ""]
    else:
        mine = [r for r in all_rows if r["part"] == part]
        done = [r for r in mine if r["status"] in store.DONE]
        lines += [f"**Part {part}: {len(done)} of {len(mine)} finished** "
                  f"({len([r for r in mine if r['status'] == 'published'])} public, {len([r for r in mine if r['status'] == 'skipped'])} skipped)", ""]
    ahead = sorted((r for r in by("scheduled") if datetime.fromisoformat(r["publish_at"]) > now), key=lambda r: r["publish_at"])
    sections = {
        "Being made now": [f"{r['episode']:03d} {r['stage']}: {r['title'] or r['idea_title']}" for r in by("working")],
        f"Going public next ({len(ahead) / len(cfg['publish_times']):.0f} days ready)":
            [f"{datetime.fromisoformat(r['publish_at']):%d %b %H:%M}  {r['title']}" for r in ahead[:10]],
        "Waiting for you to watch": [f"{r['episode']:03d} {r['title']}: {r['folder']}/final.mp4" for r in by("waiting")],
        "Approved, not uploaded yet": [f"{r['episode']:03d} {r['title']}" for r in by("approved", "uploading")],
        "Failed": [f"{r['episode']:03d} {r['title'] or r['idea_title']}: {r['reason']}" for r in by("failed")],
        "Skipped": [f"{r['episode']:03d} {r['idea_title']}: {r['reason']}" for r in by("skipped")],
    }
    for name, items in sections.items():
        if items:
            lines += [f"## {name}", *[f"- {i}" for i in items], ""]
    write_text(ROOT / "factory_report.md", "\n".join(lines))


def cmd_status() -> None:
    write_report(load_config())
    print(common.read_text(ROOT / "factory_report.md"))


def main(a: list[str]) -> None:
    use_utf8()
    cmd, rest = (a[0], a[1:]) if a else ("", [])
    if cmd == "import" and not rest:
        cmd_import()
    elif cmd == "run" and not rest:
        cmd_run()
    elif cmd == "run" and len(rest) == 2 and rest[0] == "--only":
        cmd_run({need(e.strip())["episode"] for e in rest[1].split(",")})
    elif cmd == "status" and not rest:
        cmd_status()
    elif cmd == "review" and not rest:
        cmd_review()
    elif cmd == "approve" and rest:
        cmd_approve(rest)
    elif cmd == "reject" and len(rest) >= 2:
        words = [w for w in rest[1:] if w != "--title"]
        if not words:
            sys.exit("Say what to fix.")
        cmd_reject(rest[0], " ".join(words), "--title" in rest)
    elif cmd == "retry" and len(rest) == 1:
        cmd_retry(rest[0])
    elif cmd == "skip" and len(rest) >= 2:
        cmd_skip(rest[0], " ".join(rest[1:]))
    elif cmd == "adopt" and len(rest) == 2:
        cmd_adopt(*rest)
    else:
        print(__doc__)


if __name__ == "__main__":
    main(sys.argv[1:])
