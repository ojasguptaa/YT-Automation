#!/usr/bin/env python3
"""Run a render command only when a render slot is free.

  python scripts/render_slot.py -- npx remotion render src/index.ts Shot03 out/shot03.mp4

The number of slots is factory.render_slots in shorts.config.json. A slot frees
itself if the render crashes.
"""
import shutil
import subprocess
import sys
import time

from common import ROOT, FileLock, load_config, use_utf8


def acquire(slots: int) -> FileLock:
    while True:
        for n in range(max(1, slots)):
            lock = FileLock(ROOT / ".render_slots" / f"slot{n}.lock")
            if lock.try_acquire():
                return lock
        time.sleep(2)


def main() -> int:
    use_utf8()
    if "--" not in sys.argv or sys.argv[-1] == "--":
        print(__doc__)
        return 2
    cmd = sys.argv[sys.argv.index("--") + 1:]
    exe = shutil.which(cmd[0])          # finds npx.cmd on Windows
    if not exe:
        print(f"command not found: {cmd[0]}")
        return 127
    lock = acquire(load_config()["render_slots"])
    try:
        return subprocess.call([exe, *cmd[1:]])
    finally:
        lock.release()


if __name__ == "__main__":
    sys.exit(main())
