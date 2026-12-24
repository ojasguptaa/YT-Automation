#!/usr/bin/env python3
"""Run a render command only when a render slot is free.

  python scripts/render_slot.py -- npx remotion render src/index.ts Shot03 out/shot03.mp4

The number of slots comes from shorts.config.json -> factory.render_slots (default 2),
so several Claude sessions can build at once without all rendering at once.
"""
import json
import os
import subprocess
import sys
import time
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SLOTS = ROOT / ".render_slots"
STALE_SECONDS = 4 * 3600          # a slot left by a crashed render frees itself


def slots() -> int:
    cfg = ROOT / "shorts.config.json"
    if cfg.exists():
        return int(json.loads(cfg.read_text()).get("factory", {}).get("render_slots", 2))
    return 2


def acquire() -> Path:
    SLOTS.mkdir(exist_ok=True)
    while True:
        for n in range(slots()):
            p = SLOTS / f"slot{n}.lock"
            if p.exists() and time.time() - p.stat().st_mtime > STALE_SECONDS:
                p.unlink(missing_ok=True)
            try:
                fd = os.open(p, os.O_CREAT | os.O_EXCL | os.O_WRONLY)
                os.write(fd, str(os.getpid()).encode()); os.close(fd)
                return p
            except FileExistsError:
                continue
        time.sleep(5)


def main():
    if "--" not in sys.argv:
        sys.exit(__doc__)
    cmd = sys.argv[sys.argv.index("--") + 1:]
    slot = acquire()
    try:
        sys.exit(subprocess.call(cmd))
    finally:
        slot.unlink(missing_ok=True)


if __name__ == "__main__":
    main()
