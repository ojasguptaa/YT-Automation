"""Shared paths, settings, UTF-8 file helpers and locks."""
import hashlib
import json
import os
import sys
from pathlib import Path

ROOT = Path(os.environ.get("SHORTS_ROOT") or Path(__file__).resolve().parent.parent)
SCRIPTS = Path(__file__).resolve().parent
LOGS = ROOT / "logs"

DEFAULTS = {
    "model": "claude-opus-5-6",
    "effort": "xhigh",
    "claude_cmd": [],                   # empty = find `claude` on PATH
    "workers": 2,
    "render_slots": 1,
    "min_free_ram_gb": 3,
    "max_waiting": 21,                  # stop making new Shorts when this many are finished but not public
    "max_attempts": 2,
    "max_fix_rounds": 2,
    "session_timeout_hours": 5,
    "uploads_enabled": False,
    "schedule_mode": "approve",         # "approve" (owner watches first) or "auto"
    "publish_times": ["13:00", "17:00", "20:30"],
    "timezone": "Asia/Kolkata",
    "approve_lead_hours": 2,
    "auto_lead_hours": 24,
    "track_every_hours": 12,
    "save_to_git": True,
    "loop_seconds": 30,
}


def use_utf8() -> None:
    """Windows consoles default to a legacy code page that can't print every title."""
    for s in (sys.stdout, sys.stderr):
        if hasattr(s, "reconfigure"):
            s.reconfigure(encoding="utf-8", errors="replace")


def load_config() -> dict:
    cfg = dict(DEFAULTS)
    f = ROOT / "shorts.config.json"
    if f.exists():
        cfg.update(read_json(f).get("factory", {}))
    if cfg["schedule_mode"] not in ("approve", "auto"):
        raise SystemExit('schedule_mode must be "approve" or "auto"')
    return cfg


def read_text(p: Path) -> str:
    return Path(p).read_text(encoding="utf-8-sig", errors="replace")


def write_text(p: Path, text: str) -> None:
    Path(p).write_text(text, encoding="utf-8", newline="\n")


def read_json(p: Path):
    return json.loads(read_text(p))


def write_json(p: Path, data) -> None:
    write_text(p, json.dumps(data, indent=2, ensure_ascii=False) + "\n")


def sha256(path: Path) -> str:
    h = hashlib.sha256()
    with Path(path).open("rb") as f:
        for chunk in iter(lambda: f.read(1 << 20), b""):
            h.update(chunk)
    return h.hexdigest()


class FileLock:
    """A lock the operating system drops by itself if the process dies."""

    def __init__(self, path: Path):
        self.path = Path(path)
        self.f = None

    def try_acquire(self) -> bool:
        self.path.parent.mkdir(parents=True, exist_ok=True)
        f = open(self.path, "a+b")
        try:
            if os.name == "nt":
                import msvcrt
                f.seek(0)
                msvcrt.locking(f.fileno(), msvcrt.LK_NBLCK, 1)
            else:
                import fcntl
                fcntl.flock(f, fcntl.LOCK_EX | fcntl.LOCK_NB)
        except OSError:
            f.close()
            return False
        self.f = f
        return True

    def release(self) -> None:
        if self.f:
            if os.name == "nt":
                import msvcrt
                self.f.seek(0)
                msvcrt.locking(self.f.fileno(), msvcrt.LK_UNLCK, 1)
            self.f.close()
            self.f = None
