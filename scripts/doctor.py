#!/usr/bin/env python3
"""Checks this PC has what the factory needs and says how to fix what's missing.

  python scripts/doctor.py
"""
import importlib.util
import shutil
import subprocess
import sys

import psutil

from common import ROOT, SCRIPTS, load_config, use_utf8


def run(*cmd: str) -> str | None:
    exe = shutil.which(cmd[0])
    if not exe:
        return None
    try:
        r = subprocess.run([exe, *cmd[1:]], capture_output=True, text=True, encoding="utf-8", errors="replace", timeout=60)
    except (OSError, subprocess.TimeoutExpired):
        return None
    return r.stdout + r.stderr if r.returncode == 0 else None


def main() -> int:
    use_utf8()
    results = []

    def check(name: str, ok: bool, detail: str, needed: bool = True) -> None:
        results.append(ok or not needed)
        print(f"{'OK  ' if ok else 'FIX ' if needed else 'NOTE'} {name}: {detail}")

    check("Python", sys.version_info >= (3, 11), f"{sys.version.split()[0]} (needs 3.11 or newer)")
    missing = [m for m in ("googleapiclient", "google_auth_oauthlib", "psutil", "tzdata") if not importlib.util.find_spec(m)]
    check("Python packages", not missing, f"missing {', '.join(missing)}: python -m pip install -r requirements.txt" if missing else "installed")
    for tool, how in (("claude", "install Claude Code, then run `claude` once to sign in"), ("node", "winget install OpenJS.NodeJS.LTS"),
                      ("git", "winget install Git.Git"), ("ffmpeg", "winget install Gyan.FFmpeg"), ("ffprobe", "winget install Gyan.FFmpeg")):
        out = run(tool, "-version" if tool.startswith("ff") else "--version")
        check(tool, out is not None, out.splitlines()[0] if out else how)
    # Encode a few frames: being listed as an encoder doesn't mean the driver supports it
    nvenc = run("ffmpeg", "-v", "error", "-f", "lavfi", "-i", "testsrc2=s=1080x1920:r=30:d=0.2", "-c:v", "h264_nvenc", "-f", "null", "-") is not None
    check("RTX video encoder", nvenc, "works" if nvenc else "h264_nvenc failed; update the NVIDIA driver. Renders fall back to the CPU", needed=False)
    gpu = run("nvidia-smi", "--query-gpu=name,memory.total,driver_version", "--format=csv,noheader")
    check("Graphics card", gpu is not None, gpu.strip() if gpu else "nvidia-smi not found; install the NVIDIA driver", needed=False)
    ram = psutil.virtual_memory()
    check("Memory", ram.total > 15e9, f"{ram.total / 1024 ** 3:.0f} GB, {ram.available / 1024 ** 3:.1f} GB free now", needed=False)
    free = shutil.disk_usage(ROOT).free / 1024 ** 3
    check("Disk", free > 50, f"{free:.0f} GB free")
    cfg = load_config()
    check("Ideas", (ROOT / "ideas" / "ideas.json").exists(), "ideas/ideas.json")
    check("Style pack", (ROOT / "brand" / "STYLE.md").exists(), "brand/STYLE.md (copy brand/ from the first Short's folder)")
    linked = (SCRIPTS / "token.json").exists()
    check("YouTube", linked, "signed in" if linked else "run: python scripts/upload.py --link", needed=cfg["uploads_enabled"])
    print("\nReady." if all(results) else "\nFix the lines marked FIX, then run this again.")
    return 0 if all(results) else 1


if __name__ == "__main__":
    sys.exit(main())
