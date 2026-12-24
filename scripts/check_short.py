#!/usr/bin/env python3
"""Checks that don't depend on anyone's opinion of the Short.

  python scripts/check_short.py story   shorts/007     # story.json + SCRIPT.md
  python scripts/check_short.py media   shorts/007     # final.mp4, thumb.png, GATE.md
  python scripts/check_short.py review  shorts/007     # REVIEW.json is about this exact file
  python scripts/check_short.py package shorts/007     # metadata.json
  python scripts/check_short.py all     shorts/007

Prints one line per problem and exits 1 if there are any. The factory runs the
same checks after each stage, so a session can't pass by saying it passed.
"""
import json
import re
import subprocess
import sys
from pathlib import Path
from urllib.parse import urlparse

from common import ROOT, read_json, read_text, sha256, use_utf8

MIN_SECONDS, MAX_SECONDS = 30, 75
LOUDNESS, LOUDNESS_TOLERANCE = -14.0, 1.5
MAX_FROZEN_SECONDS = 1.5
CLAIM_KINDS = ("sourced", "attributed", "invented")


def _load(path: Path, problems: list):
    if not path.exists():
        problems.append(f"{path.name} is missing")
        return None
    try:
        data = read_json(path)
    except json.JSONDecodeError as e:
        problems.append(f"{path.name} is not valid JSON: {e}")
        return None
    if not isinstance(data, dict):
        problems.append(f"{path.name} must hold one JSON object")
        return None
    return data


def _site(url: str) -> str:
    host = (urlparse(str(url)).hostname or "").lower()
    return host.removeprefix("www.")


def check_story(folder: Path) -> list[str]:
    bad: list[str] = []
    s = _load(folder / "story.json", bad)
    if s is None:
        return bad
    if s.get("verdict") == "skip":
        return bad if s.get("skip_reason") else ["story.json: a skip needs skip_reason"]
    if s.get("verdict") != "make":
        return ['story.json: verdict must be "make" or "skip"']
    for key in ("summary", "working_title", "topic", "hook_type", "narration"):
        if not str(s.get(key) or "").strip():
            bad.append(f"story.json: {key} is empty")
    claims = s.get("claims")
    if not isinstance(claims, list) or not claims:
        return bad + ["story.json: claims is empty"]
    if not any(isinstance(c, dict) and c.get("core") for c in claims):
        bad.append("story.json: no claim is marked core")
    for n, c in enumerate(claims, 1):
        if not isinstance(c, dict):
            bad.append(f"claim {n}: must be an object")
            continue
        kind = c.get("kind")
        sites = {_site(u) for u in c.get("sources") or []} - {""}
        if kind not in CLAIM_KINDS:
            bad.append(f"claim {n}: kind must be one of {', '.join(CLAIM_KINDS)}")
        elif kind == "sourced" and len(sites) < 2:
            bad.append(f"claim {n}: 'sourced' needs links from two different sites, has {len(sites)}")
        elif kind == "attributed" and not (sites and c.get("said_as")):
            bad.append(f"claim {n}: 'attributed' needs a link and said_as (the words that attribute it)")
        elif kind == "attributed" and _norm(c["said_as"]) not in _norm(s.get("narration")):
            bad.append(f"claim {n}: said_as is not in the narration")
        if c.get("core") and kind == "invented":
            bad.append(f"claim {n}: the core claim can't be invented")
    if not (folder / "SCRIPT.md").exists():
        bad.append("SCRIPT.md is missing")
    return bad


def _norm(text) -> str:
    return re.sub(r"\W+", " ", str(text or "").lower()).strip()


def _run(cmd: list[str]) -> subprocess.CompletedProcess:
    return subprocess.run(cmd, capture_output=True, text=True, encoding="utf-8", errors="replace")


def probe(video: Path) -> dict:
    r = _run(["ffprobe", "-v", "error", "-show_streams", "-show_format", "-of", "json", str(video)])
    if r.returncode:
        raise ValueError(r.stderr.strip()[:200] or "ffprobe failed")
    return json.loads(r.stdout)


def check_media(folder: Path, need_gate: bool = True) -> list[str]:
    bad: list[str] = []
    video = folder / "final.mp4"
    if not (folder / "thumb.png").exists():
        bad.append("thumb.png is missing")
    if need_gate:
        gate = folder / "GATE.md"
        if not gate.exists():
            bad.append("GATE.md is missing")
        elif re.search(r"\bFAIL(ED|S)?\b", read_text(gate)):
            bad.append("GATE.md has a failed row")
    if not video.exists():
        return bad + ["final.mp4 is missing"]
    try:
        info = probe(video)
    except ValueError as e:
        return bad + [f"final.mp4 can't be read: {e}"]
    streams = info["streams"]
    v = next((s for s in streams if s["codec_type"] == "video"), None)
    a = next((s for s in streams if s["codec_type"] == "audio"), None)
    if not v or not a:
        return bad + ["final.mp4 needs one picture and one sound track"]
    seconds = float(info["format"]["duration"])
    if (v["width"], v["height"]) != (1080, 1920):
        bad.append(f"size is {v['width']}x{v['height']}, must be 1080x1920")
    num, den = map(int, v["avg_frame_rate"].split("/"))
    fps = num / den if den else 0
    if abs(fps - 30) > 0.05:
        bad.append(f"frame rate is {fps:.2f}, must be 30")
    if v["codec_name"] != "h264" or v.get("pix_fmt") != "yuv420p" or a["codec_name"] != "aac":
        bad.append(f"must be H.264 yuv420p with AAC, is {v['codec_name']} {v.get('pix_fmt')} with {a['codec_name']}")
    if not MIN_SECONDS <= seconds <= MAX_SECONDS:
        bad.append(f"length is {seconds:.1f} s, must be {MIN_SECONDS}-{MAX_SECONDS} s")
    if a.get("duration") and abs(float(a["duration"]) - seconds) > 1:
        bad.append(f"sound is {float(a['duration']):.1f} s but the film is {seconds:.1f} s")
    r = _run(["ffmpeg", "-hide_banner", "-nostats", "-i", str(video),
              "-vf", f"scale=270:-2,freezedetect=n=-60dB:d={MAX_FROZEN_SECONDS},blackdetect=d=0.5:pix_th=0.05",
              "-af", "ebur128", "-f", "null", "-"])
    if r.returncode:
        return bad + ["final.mp4 does not decode to the end"]
    for t in re.findall(r"freeze_start: ([\d.]+)", r.stderr):
        bad.append(f"picture is frozen for {MAX_FROZEN_SECONDS} s or more from {float(t):.1f} s")
    for t in re.findall(r"black_start:([\d.]+)", r.stderr):
        bad.append(f"picture is black from {float(t):.1f} s")
    loud = re.findall(r"I:\s+(-?[\d.]+|-inf) LUFS", r.stderr)
    if not loud or abs(float(loud[-1]) - LOUDNESS) > LOUDNESS_TOLERANCE:
        bad.append(f"loudness is {loud[-1] if loud else 'unknown'} LUFS, must be {LOUDNESS:g} +/- {LOUDNESS_TOLERANCE:g}")
    return bad


def check_review(folder: Path) -> list[str]:
    bad: list[str] = []
    r = _load(folder / "REVIEW.json", bad)
    if r is None:
        return bad
    if r.get("verdict") not in ("pass", "fix"):
        bad.append('REVIEW.json: verdict must be "pass" or "fix"')
    if r.get("verdict") == "fix" and not r.get("issues"):
        bad.append("REVIEW.json: a fix verdict needs issues")
    if not (folder / "final.mp4").exists():
        bad.append("final.mp4 is missing")
    elif r.get("video_sha256") != sha256(folder / "final.mp4"):
        bad.append("REVIEW.json is about a different final.mp4")
    return bad


def hashtags_of(meta: dict) -> list[str]:
    return ["#" + str(h).lstrip("#") for h in meta.get("hashtags") or []]


def full_description(meta: dict) -> str:
    desc = str(meta.get("description") or "").strip()
    present = {w.lower() for w in desc.split()}
    missing = [h for h in hashtags_of(meta) if h.lower() not in present]
    return f"{desc}\n\n{' '.join(missing)}".strip() if missing else desc


def check_package(folder: Path) -> list[str]:
    bad: list[str] = []
    m = _load(folder / "metadata.json", bad)
    if m is None:
        return bad
    title = str(m.get("title") or "").strip()
    if not title:
        bad.append("title is empty")
    if len(title) > 70:
        bad.append(f"title is {len(title)} characters, keep it to 70")
    if "#" in title:
        bad.append("title has a hashtag; those go in the description")
    desc = full_description(m)
    if re.search("[<>]", title + desc):
        bad.append("YouTube refuses < and > in titles and descriptions")
    if len(desc.encode("utf-8")) > 5000:
        bad.append("description is over YouTube's 5000 bytes")
    if not re.search(r"https?://", desc):
        bad.append("description has no source link")
    if not 3 <= len(hashtags_of(m)) <= 5:
        bad.append(f"needs 3-5 hashtags, has {len(hashtags_of(m))}")
    if any(re.search(r"[^\w#]", h) for h in hashtags_of(m)):
        bad.append("a hashtag has a space or punctuation in it")
    tags = [str(t) for t in m.get("tags") or []]
    # YouTube counts commas, and quotes around tags with spaces
    if sum(len(t) + 1 + (2 if " " in t else 0) for t in tags) > 500:
        bad.append("tags are over YouTube's 500 characters")
    for key in ("made_for_kids", "contains_synthetic_media"):
        if not isinstance(m.get(key), bool):
            bad.append(f"{key} must be true or false")
    return bad


CHECKS = {"story": check_story, "media": check_media, "review": check_review, "package": check_package}


def main() -> int:
    use_utf8()
    if len(sys.argv) != 3 or sys.argv[1] not in (*CHECKS, "all"):
        print(__doc__)
        return 2
    folder = (ROOT / sys.argv[2]).resolve()
    names = list(CHECKS) if sys.argv[1] == "all" else [sys.argv[1]]
    problems = [f"{n}: {p}" for n in names for p in CHECKS[n](folder)]
    print("\n".join(problems) if problems else "OK")
    return 1 if problems else 0


if __name__ == "__main__":
    sys.exit(main())
