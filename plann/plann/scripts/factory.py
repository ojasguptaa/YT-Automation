#!/usr/bin/env python3
"""Shorts factory: turns a list of ideas into finished, gated shorts, 24/7.

  python scripts/factory.py import ideas.pdf     # or ideas.txt; adds ideas to the queue
  python scripts/factory.py run                  # the 24/7 loop (Ctrl+C to stop; resumes where it left off)
  python scripts/factory.py status               # counts and what's next
  python scripts/factory.py review               # shorts waiting for your watch (approve mode)
  python scripts/factory.py approve shorts/007   # mark a short you watched as OK to schedule
  python scripts/factory.py reject shorts/007 "reason"   # send it back to the queue with a note
  touch STOP                                     # finish running work, start nothing new

What it does each cycle:
  1. Keeps up to `workers` Claude Code sessions busy, one idea each, using the
     story-to-short skill. Every short goes through the same 20-row gate.
  2. Renders share `render_slots` so 5 sessions don't fight over one CPU/GPU
     (each session wraps render commands with scripts/render_slot.py).
  3. A short that passes the gate waits for you (approve mode) or is uploaded
     PRIVATE with a publish time at least `min_review_hours` ahead (auto mode),
     at most one per publish time, so at most len(publish_times) a day.
  4. Usage limits, crashes and reboots: state is saved after every change in
     factory_state.json, and a stopped session's idea goes back in the queue.
Nothing here ever makes a video public at upload time.
Needs: Python 3.10+, Claude Code CLI (`claude`), pypdf (for PDFs), and the
packages listed for upload_private.py.
"""
import json
import os
import re
import shutil
import subprocess
import sys
import time
from datetime import datetime, timedelta, timezone
from pathlib import Path
from zoneinfo import ZoneInfo

ROOT = Path(__file__).resolve().parent.parent          # the project folder
STATE = ROOT / "factory_state.json"
CONFIG = ROOT / "shorts.config.json"
LOGS = ROOT / "logs"
STOP = ROOT / "STOP"

DEFAULTS = {
    "workers": 5,
    "render_slots": 2,
    "schedule_mode": "approve",          # "approve" (you watch first) or "auto"
    "publish_times": ["13:00", "17:00", "20:30"],
    "timezone": "Asia/Kolkata",
    "min_review_hours": 24,
    "max_attempts": 2,
    "session_timeout_hours": 4,
    "max_private_uploads_per_day": 20,
    "claude_args": [
        "--permission-mode", "acceptEdits",
        "--allowedTools",
        "Read", "Write", "Edit", "Glob", "Grep", "Task", "WebSearch", "WebFetch",
        "Bash(python:*)", "Bash(python3:*)", "Bash(node:*)", "Bash(npx:*)", "Bash(npm run:*)",
        "Bash(ffmpeg:*)", "Bash(ffprobe:*)", "Bash(whisper:*)", "Bash(blender:*)",
        "Bash(ls:*)", "Bash(mkdir:*)", "Bash(cp:*)", "Bash(mv:*)",
    ],
}

WORKER_PROMPT = """Use the story-to-short skill in factory mode.
Make a short: {idea}
Work only inside the folder {folder} (create it), plus the shared brand/ folder (read only unless brand/ is empty).
Factory mode rules:
- Ask nothing. If a "When to ask" case applies, write {folder}/SKIPPED.md with the one-line reason and stop.
- Same quality bar as always: every row of the gate must pass with evidence. If the same issue fails after two fix rounds, write FAILED and the reason at the top of {folder}/GATE.md and stop.
- Speed: build shots in parallel with sub-agents (one per shot or per scene), draft at half size, reuse brand/ characters, sets and sound kit.
- Wrap every render command like this: python scripts/render_slot.py -- <render command>
- Compare your one-sentence summary with every line in channel_log.md, not only the last 10.
- Do not upload, schedule, post or publish anything, and do not edit factory_state.json.
- Finish with final.mp4, thumb.png, metadata.json, GATE.md and REPORT.md in {folder}.
"""


# ---------- state ----------

def load_config() -> dict:
    cfg = dict(DEFAULTS)
    if CONFIG.exists():
        cfg.update(json.loads(CONFIG.read_text()).get("factory", {}))
    return cfg


def load_state() -> dict:
    if STATE.exists():
        return json.loads(STATE.read_text())
    return {"ideas": [], "pause_until": None, "uploads": {}}


def save_state(st: dict) -> None:
    tmp = STATE.with_suffix(".tmp")
    tmp.write_text(json.dumps(st, indent=2, ensure_ascii=False))
    tmp.replace(STATE)          # atomic, so a crash never leaves half a file


def log(msg: str) -> None:
    line = f"{datetime.now().strftime('%Y-%m-%d %H:%M:%S')}  {msg}"
    print(line, flush=True)
    LOGS.mkdir(exist_ok=True)
    with (LOGS / "factory.log").open("a", encoding="utf-8") as f:
        f.write(line + "\n")


# ---------- import ----------

def read_ideas(path: Path) -> list[str]:
    if path.suffix.lower() == ".pdf":
        from pypdf import PdfReader
        text = "\n".join(page.extract_text() or "" for page in PdfReader(str(path)).pages)
    else:
        text = path.read_text(encoding="utf-8")
    if "\n---" in text:
        parts = [p.strip() for p in re.split(r"\n-{3,}\s*\n", text)]
    else:
        # numbered lists: "1. ...", "12) ...", "Idea 3: ..."
        parts = re.split(r"\n\s*(?:idea\s*)?\d{1,4}\s*[.):\-]\s+", "\n" + text, flags=re.I)
        parts = [p.strip() for p in parts]
        if len([p for p in parts if p]) < 3:
            parts = [p.strip() for p in re.split(r"\n\s*\n", text)]
    return [re.sub(r"\s+", " ", p) for p in parts if len(p) > 8]


def cmd_import(path: str) -> None:
    st = load_state()
    have = {i["idea"].lower() for i in st["ideas"]}
    new = [x for x in read_ideas(Path(path)) if x.lower() not in have]
    start = len(st["ideas"]) + 1
    for n, idea in enumerate(new, start):
        st["ideas"].append({"id": n, "idea": idea, "status": "pending", "attempts": 0,
                            "folder": f"shorts/{n:03d}", "notes": []})
    save_state(st)
    print(f"Added {len(new)} ideas ({len(st['ideas'])} in the queue). Check a few in factory_state.json before you run.")


# ---------- scheduling ----------

def next_slot(st: dict, cfg: dict) -> str:
    tz = ZoneInfo(cfg["timezone"])
    earliest = datetime.now(tz) + timedelta(hours=cfg["min_review_hours"])
    taken = {i.get("publish_at") for i in st["ideas"] if i.get("publish_at")}
    day = earliest.date()
    for _ in range(3650):
        for t in cfg["publish_times"]:
            hh, mm = map(int, t.split(":"))
            slot = datetime(day.year, day.month, day.day, hh, mm, tzinfo=tz)
            iso = slot.isoformat()
            if slot >= earliest and iso not in taken:
                return iso
        day += timedelta(days=1)
    raise RuntimeError("no free slot")


def uploads_today(st: dict) -> int:
    today = datetime.now(timezone.utc).date().isoformat()
    return st["uploads"].get(today, 0)


def try_upload(st: dict, cfg: dict, item: dict) -> None:
    sys.path.insert(0, str(Path(__file__).parent))
    import upload_private as up
    if uploads_today(st) >= cfg["max_private_uploads_per_day"]:
        return
    folder = ROOT / item["folder"]
    slot = next_slot(st, cfg)
    try:
        if cfg["schedule_mode"] == "auto":
            rec = up.upload(folder, slot, auto_review_hours=cfg["min_review_hours"])
        else:
            rec = up.upload(folder, slot)              # needs APPROVED.txt
    except up.Refused as e:
        item["notes"].append(f"upload refused: {e}")
        log(f"{item['folder']}: upload refused: {e}")
        return
    except Exception as e:                             # network, quota: try next cycle
        log(f"{item['folder']}: upload error, will retry: {e}")
        return
    item.update(status="scheduled", publish_at=slot, video_id=rec["video_id"])
    today = datetime.now(timezone.utc).date().isoformat()
    st["uploads"][today] = st["uploads"].get(today, 0) + 1
    log(f"{item['folder']}: uploaded PRIVATE, goes public {slot} unless you change it in Studio: {rec['studio_url']}")


# ---------- workers ----------

def start_worker(item: dict, cfg: dict) -> subprocess.Popen:
    claude = shutil.which("claude")
    if not claude:
        sys.exit("Claude Code CLI not found (`claude`). Install it and sign in first.")
    prompt = WORKER_PROMPT.format(idea=item["idea"], folder=item["folder"])
    if item["notes"]:
        prompt += "\nNotes from earlier tries or from the owner:\n- " + "\n- ".join(item["notes"][-5:])
    LOGS.mkdir(exist_ok=True)
    out = open(LOGS / f"{item['id']:03d}.log", "a", encoding="utf-8")
    item["attempts"] += 1
    item["status"] = "building"
    item["started"] = time.time()
    log(f"{item['folder']}: start (try {item['attempts']}): {item['idea'][:70]}")
    return subprocess.Popen([claude, "-p", prompt, *cfg["claude_args"]],
                            cwd=ROOT, stdout=out, stderr=subprocess.STDOUT)


def finish_worker(st: dict, cfg: dict, item: dict, code: int) -> None:
    folder = ROOT / item["folder"]
    tail = ""
    lf = LOGS / f"{item['id']:03d}.log"
    if lf.exists():
        tail = lf.read_text(encoding="utf-8", errors="ignore")[-3000:]
    gate = folder / "GATE.md"
    if (folder / "SKIPPED.md").exists():
        item["status"] = "skipped"
        log(f"{item['folder']}: skipped: {(folder / 'SKIPPED.md').read_text()[:120]}")
    elif (folder / "final.mp4").exists() and gate.exists() and "FAILED" not in gate.read_text(errors="ignore") \
            and (folder / "metadata.json").exists():
        item["status"] = "review" if cfg["schedule_mode"] == "approve" else "ready"
        log(f"{item['folder']}: passed the gate -> {item['status']}")
    elif re.search(r"usage limit|rate limit|limit reached|5-hour limit|weekly limit", tail, re.I):
        item["status"] = "pending"
        item["attempts"] -= 1                       # a usage limit isn't the idea's fault
        m = re.search(r"limit reached\|(\d{10})", tail)
        until = int(m.group(1)) if m else time.time() + 30 * 60
        st["pause_until"] = max(st.get("pause_until") or 0, until)
        log(f"{item['folder']}: Claude usage limit; pausing until {datetime.fromtimestamp(until)}")
    elif item["attempts"] < cfg["max_attempts"]:
        item["status"] = "pending"
        item["notes"].append(f"try {item['attempts']} ended without a passed gate (exit {code}); continue from the files in {item['folder']}")
        log(f"{item['folder']}: not finished (exit {code}); back in queue")
    else:
        item["status"] = "failed"
        log(f"{item['folder']}: failed after {item['attempts']} tries; see {lf.name} and GATE.md")


def cmd_run() -> None:
    cfg = load_config()
    st = load_state()
    for i in st["ideas"]:                            # resume after a crash or reboot
        if i["status"] == "building":
            i["status"] = "pending"
    save_state(st)
    running: dict[int, subprocess.Popen] = {}
    log(f"factory start: {cfg['workers']} workers, {cfg['render_slots']} render slots, mode {cfg['schedule_mode']}")
    try:
        while True:
            by_id = {i["id"]: i for i in st["ideas"]}
            for iid, proc in list(running.items()):
                item = by_id[iid]
                code = proc.poll()
                if code is None and time.time() - item["started"] > cfg["session_timeout_hours"] * 3600:
                    proc.terminate(); code = -1
                    item["notes"].append("previous try timed out; keep shots that already pass")
                if code is not None:
                    del running[iid]
                    finish_worker(st, cfg, item, code)
                    save_state(st)
            paused = (st.get("pause_until") or 0) > time.time()
            if not STOP.exists() and not paused:
                for item in st["ideas"]:
                    if len(running) >= cfg["workers"]:
                        break
                    if item["status"] == "pending":
                        running[item["id"]] = start_worker(item, cfg)
                        save_state(st)
            for item in st["ideas"]:
                if item["status"] == "ready" or (item["status"] == "review" and (ROOT / item["folder"] / "APPROVED.txt").exists()):
                    try_upload(st, cfg, item)
                    save_state(st)
            write_report(st, cfg)
            if STOP.exists() and not running:
                log("STOP file found and nothing running; exiting")
                break
            time.sleep(30)
    except KeyboardInterrupt:
        log("stopping: sessions still running keep going; their ideas restart on the next run")


# ---------- review and report ----------

def cmd_approve(folder: str) -> None:
    sys.path.insert(0, str(Path(__file__).parent))
    import upload_private as up
    f = ROOT / folder
    (f / "APPROVED.txt").write_text(up.sha256(f / "final.mp4") + "\n")
    print(f"Approved {folder}. The factory schedules it at the next free publish time.")


def cmd_reject(folder: str, reason: str) -> None:
    st = load_state()
    for i in st["ideas"]:
        if i["folder"] == folder.rstrip("/"):
            i["status"] = "pending"; i["attempts"] = 0
            i["notes"].append(f"owner rejected the last version: {reason}. Add this to NOTES.md and fix it.")
            (ROOT / folder / "APPROVED.txt").unlink(missing_ok=True)
    save_state(st)
    print(f"{folder} goes back in the queue with your note.")


def cmd_review() -> None:
    for i in load_state()["ideas"]:
        if i["status"] == "review":
            print(f"{i['folder']}  {i['idea'][:80]}")


def write_report(st: dict, cfg: dict) -> None:
    counts: dict[str, int] = {}
    for i in st["ideas"]:
        counts[i["status"]] = counts.get(i["status"], 0) + 1
    upcoming = sorted((i["publish_at"], i["folder"]) for i in st["ideas"] if i.get("publish_at"))
    now = datetime.now(ZoneInfo(cfg["timezone"])).isoformat()
    lines = [f"# Factory report ({now[:16]})", "", " | ".join(f"{k}: {v}" for k, v in sorted(counts.items())), "",
             "## Going public next (pull any in YouTube Studio before its time)"]
    lines += [f"- {t[:16]}  {f}" for t, f in upcoming if t >= now][:10]
    lines += ["", "## Waiting for your watch", *[f"- {i['folder']}" for i in st["ideas"] if i["status"] == "review"][:20],
              "", "## Failed or skipped", *[f"- {i['folder']}: {i['status']}" for i in st["ideas"] if i["status"] in ("failed", "skipped")]]
    (ROOT / "factory_report.md").write_text("\n".join(lines) + "\n", encoding="utf-8")


def cmd_status() -> None:
    cfg = load_config(); st = load_state()
    write_report(st, cfg)
    print((ROOT / "factory_report.md").read_text())


if __name__ == "__main__":
    a = sys.argv[1:]
    if not a:
        print(__doc__)
    elif a[0] == "import" and len(a) == 2:
        cmd_import(a[1])
    elif a[0] == "run":
        cmd_run()
    elif a[0] == "status":
        cmd_status()
    elif a[0] == "review":
        cmd_review()
    elif a[0] == "approve" and len(a) == 2:
        cmd_approve(a[1])
    elif a[0] == "reject" and len(a) >= 3:
        cmd_reject(a[1], " ".join(a[2:]))
    else:
        print(__doc__)
