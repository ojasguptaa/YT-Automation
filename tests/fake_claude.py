"""Stands in for Claude Code in the tests: reads the prompt from stdin and leaves the stage's files."""
import hashlib
import json
import os
import re
import shutil
import sys
import time
from pathlib import Path

sys.stdin.reconfigure(encoding="utf-8")
sys.stdout.reconfigure(encoding="utf-8")
prompt = sys.stdin.read()
root = Path(os.environ["SHORTS_ROOT"])
plan = json.loads((root / "plan.json").read_text(encoding="utf-8"))
stage = re.search(r"this one stage only: (\w+)", prompt)[1]
episode = int(re.search(r"Episode (\d+)", prompt)[1])
folder = root / re.search(r"Work only inside (\S+)/ ", prompt)[1]
with open(root / "calls.jsonl", "a", encoding="utf-8") as f:
    f.write(json.dumps({"episode": episode, "stage": stage, "prompt": prompt, "args": sys.argv[1:]}) + "\n")

queue = plan.get(f"{episode}-{stage}", [])
step = queue.pop(0) if queue else "ok"
(root / "plan.json").write_text(json.dumps(plan), encoding="utf-8")


def end(text, error=False):
    print(json.dumps({"type": "result", "subtype": "success", "is_error": error, "result": text}), flush=True)
    sys.exit(1 if error else 0)


if step == "limit":
    print(json.dumps({"type": "rate_limit_event", "rate_limit_info": {"status": "rejected", "resetsAt": time.time() + 2}}))
    end("You've hit your session limit · resets 3am", True)
if step == "nothing":
    end("All done, everything passed!")
if step == "hang":
    time.sleep(600)

if stage == "story":
    if step == "skip":
        story = {"verdict": "skip", "skip_reason": "no true version"}
    else:
        story = {"verdict": "make", "working_title": f"Working {episode}", "summary": f"Crew {episode} did a thing", "topic": "tanks",
                 "hook_type": "strange-act", "narration": "He did it. A manual told crews to.", "claims": [
                     {"text": "x", "core": True, "kind": "sourced", "sources": ["https://www.iwm.org.uk/a", "https://nara.gov/b"]}]}
    (folder / "story.json").write_text(json.dumps(story), encoding="utf-8")
    (folder / "SCRIPT.md").write_text("script", encoding="utf-8")
elif stage == "build":
    shutil.copy(root / "sample.mp4", folder / "final.mp4")
    with open(folder / "final.mp4", "ab") as f:         # a different file every time
        f.write(os.urandom(8))
    (folder / "thumb.png").write_bytes(b"png")
    (folder / "GATE.md").write_text("1 PASS", encoding="utf-8")
elif stage == "review":
    sha = hashlib.sha256((folder / "final.mp4").read_bytes()).hexdigest()
    fix = step == "fix"
    (folder / "REVIEW.json").write_text(json.dumps({"video_sha256": sha, "verdict": "fix" if fix else "pass", "issues": [
        {"where": "shot 2", "problem": "boots float", "fix": "plant them"}] if fix else []}), encoding="utf-8")
elif stage == "package":
    title = step if step not in ("ok",) else f"Why Crew {episode} Trusted “Müller’s” Łódź Trick"
    (folder / "metadata.json").write_text(json.dumps({
        "title": title, "description": "A tank story.\nSources:\nhttps://www.iwm.org.uk/a", "hashtags": ["#ww2", "#history", "#tanks"],
        "tags": ["ww2", "tank history"], "made_for_kids": False, "contains_synthetic_media": False}, ensure_ascii=False), encoding="utf-8")
end("done")
