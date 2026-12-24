"""Runs one Claude Code session per stage of a Short and judges what it left behind."""
import json
import os
import re
import shutil
import subprocess
import time
from datetime import datetime, timedelta
from pathlib import Path

import psutil

import store
from check_short import CHECKS
from common import LOGS, ROOT, SCRIPTS, read_json, read_text, sha256

# What each stage must leave. Older copies are moved to history/ before the stage
# starts, so a stage can never pass on files from an earlier try.
OUTPUTS = {
    "story": ["story.json", "SCRIPT.md"],
    "build": ["final.mp4", "thumb.png", "GATE.md"],
    "review": ["REVIEW.json"],
    "package": ["metadata.json"],
}
CHECK_FOR = {"story": "story", "build": "media", "review": "review", "package": "package"}

COMMON = """Use the story-to-short skill, section "Factory mode", for this one stage only: {stage}.
Episode {episode} (part {part}), theme "{theme}". Work only inside {folder}/ (brand/ is shared: reuse it, add to it only as the skill says).
Ask nothing; nobody is watching. Never upload, publish, or touch the queue, scripts/, login files or shorts.config.json.
Before you finish, run: python scripts/check_short.py {check} {folder}
and fix every line it prints. The factory runs the same check and won't take your word for it.
"""

STAGE_PROMPTS = {
    "story": """Stage story: decide what is true, then write the narration.
The idea below is a claim to test, not a script to keep. Its title may not match it.
Title: {title}
Idea: {idea}

Read these first: channel_log.md (every story so far), ideas/part-{part}-ideas.md if it exists (known doubts and look-alikes), results/insights.md if it exists (what viewers watched).
Write {folder}/SCRIPT.md and {folder}/story.json as the skill describes. No voice, no pictures.
""",
    "build": """Stage build: turn {folder}/SCRIPT.md and story.json into the finished film.
The narration is fact-checked. Don't add or change claims; if a line can't be shown or spoken well, reword it without changing its meaning and keep story.json's narration identical to what is spoken.
Continue from files already in the folder. Leave final.mp4, thumb.png, SHEET.md, NOTES.md and GATE.md.
""",
    "review": """Stage review: you did not make this film, and you change nothing except {folder}/REVIEW.json.
Judge {folder}/final.mp4 from its own frames and sound levels, with SCRIPT.md, story.json, SHEET.md and brand/STYLE.md. Don't read GATE.md or REPORT.md; they are the maker's opinion.
Write REVIEW.json as the skill describes. Fix rounds used so far: {fix_rounds}.
""",
    "package": """Stage package: write {folder}/metadata.json: title, description, hashtags, tags and the YouTube settings.
Read results/insights.md if it exists. Titles already used are in channel_log.md; don't repeat one or its pattern three times in a row.
""",
}


def stage_prompt(item: dict) -> str:
    values = {**item, "title": item["idea_title"], "check": CHECK_FOR[item["stage"]]}
    text = COMMON.format(**values) + "\n" + STAGE_PROMPTS[item["stage"]].format(**values)
    notes = json.loads(item["notes"])
    if notes:
        text += "\nNotes from earlier tries and from the owner, newest last. Copy them into NOTES.md and act on them:\n- " \
                + "\n- ".join(notes[-8:]) + "\n"
    return text


def archive(folder: Path, names: list[str]) -> None:
    present = [n for n in names if (folder / n).exists()]
    if not present:
        return
    base = folder / "history" / datetime.now().strftime("%Y%m%d-%H%M%S")
    dest, n = base, 1
    while dest.exists():
        dest, n = base.with_name(f"{base.name}-{n}"), n + 1
    dest.mkdir(parents=True)
    for name in present:
        shutil.move(str(folder / name), str(dest / name))


def outputs_from(stage: str) -> list[str]:
    """This stage's files and every later stage's: all of them are out of date once it is redone."""
    return [n for s in store.STAGES[store.STAGES.index(stage):] for n in OUTPUTS[s]]


class Worker:
    def __init__(self, item: dict, cfg: dict):
        self.item, self.cfg = item, cfg
        self.episode, self.stage = item["episode"], item["stage"]
        self.folder = ROOT / item["folder"]
        self.folder.mkdir(parents=True, exist_ok=True)
        # a review is about the current film, so it only clears its own file
        archive(self.folder, OUTPUTS["review"] if self.stage == "review" else outputs_from(self.stage))
        LOGS.mkdir(exist_ok=True)
        self.log_path = LOGS / f"{self.episode:03d}-{self.stage}-{datetime.now():%Y%m%d-%H%M%S}.jsonl"
        cmd = list(cfg["claude_cmd"]) or [find_claude()]
        cmd += ["-p", "--model", cfg["model"], "--effort", cfg["effort"],
                "--output-format", "stream-json", "--verbose",
                "--permission-mode", "acceptEdits", "--permission-prompts", "none",
                "--settings", str(SCRIPTS / "worker_settings.json")]
        env = {**os.environ, "PYTHONUTF8": "1", "SHORTS_ROOT": str(ROOT),
               "BASH_DEFAULT_TIMEOUT_MS": "1800000", "BASH_MAX_TIMEOUT_MS": "7200000",
               "CLAUDE_CODE_PRINT_BG_WAIT_CEILING_MS": "0"}
        out = open(self.log_path, "wb")
        try:
            # The prompt goes in through stdin: on Windows `claude` can be a .cmd file, and
            # cmd.exe cuts an argument at its first line break.
            self.proc = subprocess.Popen(cmd, cwd=ROOT, env=env, stdin=subprocess.PIPE, stdout=out, stderr=subprocess.STDOUT)
        finally:
            out.close()
        try:
            self.proc.stdin.write(stage_prompt(item).encode("utf-8"))
            self.proc.stdin.close()
        except OSError:
            pass                        # it died at once; the exit code tells the story
        self.started = time.time()
        self.ident = [self.proc.pid, _created(self.proc.pid)]

    def poll(self) -> int | None:
        code = self.proc.poll()
        if code is None and time.time() - self.started > self.cfg["session_timeout_hours"] * 3600:
            self.kill()
            return -1
        return code

    def kill(self) -> None:
        kill_tree(*self.ident)
        self.proc.wait(timeout=30)


def find_claude() -> str:
    exe = shutil.which("claude")
    if not exe:
        raise SystemExit("Claude Code isn't installed or isn't on PATH. Install it, run `claude` once and sign in.")
    return exe


def _created(pid: int) -> float:
    try:
        return psutil.Process(pid).create_time()
    except psutil.Error:
        return 0.0


def kill_tree(pid: int, created: float) -> bool:
    """Stop a session and everything it started. The start time guards against a reused process id."""
    try:
        p = psutil.Process(pid)
        if abs(p.create_time() - created) > 1:
            return False
        family = [*p.children(recursive=True), p]
    except psutil.Error:
        return False
    for x in family:
        try:
            x.kill()
        except psutil.Error:
            pass
    psutil.wait_procs(family, timeout=10)
    return True


# ---------- reading the session's log ----------

def read_session(log_path: Path) -> dict:
    """The final result, and when a usage limit resets if one stopped the session."""
    result, reset = {}, None
    for line in read_text(log_path).splitlines():
        try:
            m = json.loads(line)
        except json.JSONDecodeError:
            continue
        if not isinstance(m, dict):
            continue
        if m.get("type") == "result":
            result = m
        elif m.get("type") == "rate_limit_event":
            info = m.get("rate_limit_info") or {}
            if info.get("status") == "rejected" and info.get("resetsAt"):
                reset = float(info["resetsAt"])
    text = str(result.get("result") or "") if result else read_text(log_path)[-2000:]
    failed = not result or bool(result.get("is_error"))
    limited = failed and bool(re.search(r"you've hit your .{0,40}limit|usage limit reached|session limit|weekly limit", text, re.I))
    signed_out = failed and bool(re.search(r"/login|not logged in|authentication|invalid api key", text, re.I))
    return {"failed": failed, "limited": limited, "signed_out": signed_out and not limited, "text": text.strip(),
            "reset": (reset if reset and reset > time.time() else reset_from_text(text)) if limited else None}


def reset_from_text(text: str, now: datetime | None = None) -> float:
    """'resets 3am' / 'resets 3:30pm' in local time; 30 minutes from now if it isn't stated."""
    now = now or datetime.now()
    m = re.search(r"resets (?:at )?(\d{1,2})(?::(\d{2}))?\s*(am|pm)", text, re.I)
    if not m or not 1 <= int(m[1]) <= 12:
        return (now + timedelta(minutes=30)).timestamp()
    hour = int(m[1]) % 12 + (12 if m[3].lower() == "pm" else 0)
    when = now.replace(hour=hour, minute=int(m[2] or 0), second=0, microsecond=0)
    if when <= now:
        when += timedelta(days=1)
    return when.timestamp() + 60


# ---------- judging a finished stage ----------

def finish(w: Worker, code: int) -> str:
    """Move the Short on, send it back, or stop it. Returns a line for the log."""
    e, stage, cfg = w.episode, w.stage, w.cfg
    item = store.get(e)
    s = read_session(w.log_path)
    if s["limited"]:
        store.set_meta("pause_until", s["reset"])
        store.update(e, only_if="working", status="queued", note=f"{stage} was cut off by a usage limit; continue from the files")
        return f"{e:03d} {stage}: Claude usage limit, pausing until {datetime.fromtimestamp(s['reset']):%d %b %H:%M}"
    if s["signed_out"]:
        store.set_meta("claude_signed_out", True)
        store.set_meta("pause_until", time.time() + 1800)
        store.update(e, only_if="working", status="queued")
        return f"{e:03d} {stage}: Claude Code is signed out. Run `claude` and sign in; retrying in 30 minutes"
    store.set_meta("claude_signed_out", False)

    problems = CHECKS[CHECK_FOR[stage]](w.folder)
    if not problems and stage == "review":
        r = read_json(w.folder / "REVIEW.json")
        if r["verdict"] == "fix":
            issues = "; ".join(f"{i.get('where', '?')}: {i.get('problem', '')} -> {i.get('fix', '')}" if isinstance(i, dict) else str(i)
                               for i in r["issues"])
            if item["fix_rounds"] >= cfg["max_fix_rounds"]:
                store.update(e, only_if="working", status="failed", reason=f"still has faults after {item['fix_rounds']} fix rounds: {issues}"[:1000])
                return f"{e:03d} review: still not good enough, stopped"
            store.update(e, only_if="working", status="queued", stage="build", attempts=0,
                         fix_rounds=item["fix_rounds"] + 1, note=f"Reviewer: {issues}")
            return f"{e:03d} review: back to build with {len(r['issues'])} faults"
    if not problems:
        return _advance(w, item)

    if w.item["attempts"] + 1 >= cfg["max_attempts"]:
        store.update(e, only_if="working", status="failed", attempts=item["attempts"] + 1,
                     reason=f"{stage}: {'; '.join(problems)}"[:1000])
        return f"{e:03d} {stage}: failed: {'; '.join(problems)[:200]}"
    store.update(e, only_if="working", status="queued", attempts=item["attempts"] + 1,
                 note=f"{stage} ended (exit {code}) with: {'; '.join(problems)}. Earlier files are in {item['folder']}/history/")
    return f"{e:03d} {stage}: not finished, trying again: {'; '.join(problems)[:200]}"


def _advance(w: Worker, item: dict) -> str:
    e, stage = w.episode, w.stage
    if stage == "story":
        s = read_json(w.folder / "story.json")
        if s["verdict"] == "skip":
            store.update(e, only_if="working", status="skipped", reason=str(s["skip_reason"])[:500])
            return f"{e:03d} story: skipped: {s['skip_reason']}"
        store.update(e, only_if="working", status="queued", stage="build", attempts=0,
                     title=s["working_title"], summary=s["summary"], topic=s["topic"], hook_type=s["hook_type"])
        return f"{e:03d} story: ready to build: {s['summary']}"
    if stage == "package":
        title = read_json(w.folder / "metadata.json")["title"].strip()
        # checked here as well as in the prompt: two Shorts packaged together can't see each other's title
        if store.rows("lower(title) = lower(?) AND episode != ? AND status != 'skipped'", title, e):
            store.update(e, only_if="working", status="queued", note=f'The title "{title}" is already used. Pick another.')
            return f"{e:03d} package: title already used, trying again"
        if w.cfg["schedule_mode"] == "auto":
            store.update(e, only_if="working", status="approved", title=title, attempts=0,
                         approved_sha=sha256(w.folder / "final.mp4"))
            return f"{e:03d} package: finished, automatic mode will schedule it"
        store.update(e, only_if="working", status="waiting", title=title, attempts=0)
        return f"{e:03d} package: finished, waiting for you to watch it: {title}"
    following = store.STAGES[store.STAGES.index(stage) + 1]
    store.update(e, only_if="working", status="queued", stage=following, attempts=0)
    return f"{e:03d} {stage}: passed"
