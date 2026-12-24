#!/usr/bin/env python3
"""Records how each published Short is doing and what the better ones have in common.

  python scripts/track.py          # fetch now, then rewrite results/insights.md

The factory runs this every track_every_hours.
"""
import statistics
import sys
from datetime import datetime, timedelta, timezone

import store
import upload
from common import ROOT, use_utf8, write_text

TRACK_DAYS = 60          # a Short's numbers barely move after this
COMPARE_AFTER_HOURS = 72
ENOUGH = 10              # below this many Shorts, differences are mostly luck


def fetch(yt=None, analytics=None) -> list[str]:
    """Update scheduled/published states and store one snapshot per live Short. Returns log lines."""
    lines, now = [], datetime.now(timezone.utc)
    items = [r for r in store.rows("status IN ('scheduled', 'published') AND video_id IS NOT NULL")
             if now - datetime.fromisoformat(r["publish_at"]) < timedelta(days=TRACK_DAYS)]
    if not items:
        return lines
    yt = yt or upload.service()
    analytics = analytics or upload.service("youtubeAnalytics")
    found = {}
    for n in range(0, len(items), 50):
        ids = ",".join(r["video_id"] for r in items[n:n + 50])
        for v in yt.videos().list(part="status,statistics", id=ids).execute().get("items", []):
            found[v["id"]] = v
    for r in items:
        v, e = found.get(r["video_id"]), r["episode"]
        published = datetime.fromisoformat(r["publish_at"])
        if v is None or (v["status"]["privacyStatus"] != "public" and not v["status"].get("publishAt")):
            why = "deleted on YouTube" if v is None else "made private in YouTube Studio"
            store.update(e, only_if=("scheduled", "published"), status="skipped", reason=why)
            lines.append(f"{e:03d}: {why}; left alone from now on")
            continue
        if v["status"]["privacyStatus"] != "public":
            continue
        if r["status"] == "scheduled":
            store.update(e, only_if="scheduled", status="published")
            lines.append(f"{e:03d}: is public: https://youtube.com/shorts/{r['video_id']}")
        s = v.get("statistics", {})
        numbers = {"views": int(s.get("viewCount", 0)), "likes": int(s.get("likeCount", 0)), "comments": int(s.get("commentCount", 0))}
        numbers.update(watch_numbers(analytics, r["video_id"], published, now))
        store.add_stats(r["video_id"], now.isoformat(timespec="minutes"),
                        (now - published).total_seconds() / 3600, **numbers)
    return lines


def watch_numbers(analytics, video_id: str, published: datetime, now: datetime) -> dict:
    metrics = {"engagedViews": "engaged_views", "averageViewPercentage": "avg_percent", "averageViewDuration": "avg_seconds",
               "shares": "shares", "subscribersGained": "subs"}
    rows = analytics.reports().query(
        ids="channel==MINE", startDate=(published - timedelta(days=1)).date().isoformat(), endDate=now.date().isoformat(),
        metrics=",".join(metrics), filters=f"video=={video_id}").execute().get("rows") or []
    return dict(zip(metrics.values(), rows[0])) if rows else {}     # Analytics runs a day or two behind


def comparable() -> list[dict]:
    """Every Short at the same age: its first snapshot after COMPARE_AFTER_HOURS."""
    out = []
    for r in store.rows("status = 'published'"):
        snap = next((s for s in store.stats(r["video_id"]) if s["age_hours"] >= COMPARE_AFTER_HOURS and s["avg_percent"] is not None), None)
        if snap and snap["age_hours"] < COMPARE_AFTER_HOURS * 2:
            out.append({**r, **snap})
    return out


def _groups(data: list[dict], key: str) -> list[str]:
    groups: dict[str, list[dict]] = {}
    for d in data:
        groups.setdefault(d[key] or "?", []).append(d)
    lines = [f"| {key.replace('_', ' ')} | Shorts | median views | median % watched |", "|---|---|---|---|"]
    ranked = sorted(groups.items(), key=lambda g: -statistics.median(x["views"] for x in g[1]))
    lines += [f"| {name} | {len(g)} | {statistics.median(x['views'] for x in g):.0f} | {statistics.median(x['avg_percent'] for x in g):.0f} |"
              for name, g in ranked if len(g) >= 3]
    return lines if len(lines) > 2 else [f"No {key.replace('_', ' ')} has 3 Shorts yet."]


def write_insights() -> None:
    data = comparable()
    out = ["# What viewers watched", "", f"{len(data)} Shorts compared, each at about {COMPARE_AFTER_HOURS} hours old.", ""]
    if len(data) < ENOUGH:
        out.append(f"Too few to learn from: wait for {ENOUGH}. Don't change the style on these numbers.")
    else:
        out += ["Patterns, not proof. Lean towards what works; keep trying the rest.", ""]
        for key in ("hook_type", "topic", "theme"):
            out += [*_groups(data, key), ""]
    if data:
        for name, ranked in (("Most watched to the end", sorted(data, key=lambda d: -d["avg_percent"])[:5]),
                             ("Swiped away soonest", sorted(data, key=lambda d: d["avg_percent"])[:5] if len(data) >= ENOUGH else [])):
            if ranked:
                out += ["", f"## {name}", *[f"- {d['title']}: {d['avg_percent']:.0f}% watched, {d['views']} views, {d['likes']} likes" for d in ranked]]
    (ROOT / "results").mkdir(exist_ok=True)
    write_text(ROOT / "results" / "insights.md", "\n".join(out) + "\n")


def main() -> int:
    use_utf8()
    try:
        lines = fetch()
    except upload.NeedsLogin as e:
        print(e)
        return 1
    write_insights()
    print("\n".join([*lines, "results/insights.md is up to date"]))
    return 0


if __name__ == "__main__":
    sys.exit(main())
