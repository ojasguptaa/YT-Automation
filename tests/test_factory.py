import json
import os
import re
import subprocess
import sys
import threading
import time
from datetime import datetime, timedelta, timezone
from pathlib import Path

import pytest

SCRIPTS = Path(__file__).resolve().parent.parent / "scripts"
FAKE = Path(__file__).with_name("fake_claude.py")


@pytest.fixture(scope="session")
def sample(tmp_path_factory):
    """A 31-second film that passes every automatic check."""
    out = tmp_path_factory.mktemp("sample") / "sample.mp4"
    subprocess.run(["ffmpeg", "-v", "error", "-f", "lavfi", "-i", "testsrc2=s=1080x1920:r=30:d=31",
                    "-f", "lavfi", "-i", "sine=f=440:r=48000:d=31", "-vf", "format=yuv420p", "-c:v", "libx264", "-preset", "ultrafast",
                    "-af", "loudnorm=I=-14:TP=-1", "-ar", "48000", "-c:a", "aac", str(out)], check=True)
    return out


@pytest.fixture
def world(tmp_path, sample, monkeypatch):
    monkeypatch.setenv("SHORTS_ROOT", str(tmp_path))
    monkeypatch.syspath_prepend(str(SCRIPTS))
    for name in ("common", "store", "check_short", "workers", "upload", "track", "factory", "render_slot"):
        sys.modules.pop(name, None)
    import factory
    import store
    (tmp_path / "ideas").mkdir()
    ideas = [{"episode": n, "part": 1 if n <= 4 else 2, "title": f"Idea {n} “café”", "theme": "Armor", "script": f"Script {{n}} {n} – Łódź"} for n in range(1, 7)]
    (tmp_path / "ideas" / "ideas.json").write_text(json.dumps(ideas, ensure_ascii=False), encoding="utf-8")
    (tmp_path / "plan.json").write_text("{}")
    os.link(sample, tmp_path / "sample.mp4")
    cfg = {"claude_cmd": [sys.executable, str(FAKE)], "loop_seconds": 0.1, "min_free_ram_gb": 0, "save_to_git": False}
    (tmp_path / "shorts.config.json").write_text(json.dumps({"factory": cfg}))
    factory.cmd_import()

    class World:
        root = tmp_path
        f, s = factory, store

        def plan(self, **steps):
            (tmp_path / "plan.json").write_text(json.dumps({k[1:].replace("_", "-"): v for k, v in steps.items()}), encoding="utf-8")

        def config(self, **k):
            cfg.update(k)
            (tmp_path / "shorts.config.json").write_text(json.dumps({"factory": cfg}))
            return factory.load_config()

        def calls(self):
            p = tmp_path / "calls.jsonl"
            return [json.loads(x) for x in p.read_text(encoding="utf-8").splitlines()] if p.exists() else []

        def status(self, e):
            return store.get(e)["status"]

    return World()


def test_import_is_repeatable_and_keeps_started_work(world):
    assert world.s.import_ideas(json.loads((world.root / "ideas/ideas.json").read_text(encoding="utf-8"))) == (0, 0, 6)
    world.s.update(1, status="waiting")
    change = [{"episode": n, "part": 1, "title": "new", "script": "new"} for n in (1, 2)]
    assert world.s.import_ideas(change) == (0, 1, 1)
    assert world.s.get(1)["idea_title"] != "new"
    with pytest.raises(ValueError):
        world.s.import_ideas([change[0], change[0]])


def test_all_the_way_with_one_fix_round(world):
    world.plan(_1_review=["fix"])
    world.f.cmd_run({1})
    calls = world.calls()
    assert [c["stage"] for c in calls] == ["story", "build", "review", "build", "review", "package"]
    assert "boots float" in calls[3]["prompt"]
    assert "Łódź" in calls[0]["prompt"] and "{n}" in calls[0]["prompt"]
    assert world.status(1) == "waiting"
    assert "Łódź" in world.s.get(1)["title"]
    assert "Łódź" in (world.root / "factory_report.md").read_text(encoding="utf-8")


def test_claiming_success_without_files_is_not_success(world):
    world.plan(_1_build=["nothing", "nothing"])
    world.f.cmd_run({1})
    assert world.status(1) == "failed" and "final.mp4 is missing" in world.s.get(1)["reason"]


def test_rejected_short_cannot_pass_on_old_files(world):
    world.f.cmd_run({1})
    world.f.cmd_reject("1", "slower ending", False)
    world.plan(_1_build=["nothing", "nothing"])
    world.f.cmd_run({1})
    assert world.status(1) == "failed"
    assert not (world.root / "shorts/001/final.mp4").exists()
    assert "slower ending" in world.calls()[-1]["prompt"]
    assert list((world.root / "shorts/001/history").glob("*/final.mp4"))


def test_title_only_rejection_keeps_the_film(world):
    world.f.cmd_run({1})
    before = (world.root / "shorts/001/final.mp4").read_bytes()
    world.f.cmd_reject("1", "too vague", True)
    world.f.cmd_run({1})
    assert (world.root / "shorts/001/final.mp4").read_bytes() == before
    assert world.calls()[-1]["stage"] == "package" and world.status(1) == "waiting"


def test_rejection_while_the_factory_runs_is_kept(world):
    world.f.cmd_run({1})
    world.config(workers=1)
    t = threading.Thread(target=world.f.cmd_run, args=({2},))
    t.start()
    time.sleep(0.5)
    world.f.cmd_reject("1", "redo", False)
    t.join()
    assert world.status(1) == "queued" and world.s.get(1)["stage"] == "build"
    assert world.status(2) == "waiting"


def test_usage_limit_pauses_and_costs_no_try(world):
    world.plan(_1_story=["limit"])
    world.f.cmd_run({1})
    assert world.status(1) == "waiting"
    assert world.s.get(1)["attempts"] == 0


def test_same_title_is_refused(world):
    world.plan(_1_package=["Same Title"], _2_package=["Same title", "Other"])
    world.f.cmd_run({1, 2})
    assert world.status(1) == world.status(2) == "waiting"
    assert world.s.get(1)["title"].lower() != world.s.get(2)["title"].lower()


def test_hung_session_is_stopped(world):
    world.plan(_1_story=["hang"])
    world.config(session_timeout_hours=1 / 3600)
    import workers
    world.s.update(1, status="working")
    w = workers.Worker(world.s.get(1), world.f.load_config())
    time.sleep(1.5)
    assert w.poll() == -1
    assert w.proc.poll() is not None


def test_next_part_waits_for_the_whole_part(world):
    s = world.s
    for e in (1, 2, 3):
        s.update(e, status="published")
    s.update(4, status="failed")
    assert s.next_jobs(5, 20) == []
    assert s.second_chances() == [4]
    assert [j["episode"] for j in s.next_jobs(5, 20)] == [4]
    s.update(4, status="failed")
    assert s.second_chances() == []          # only one second chance
    s.update(4, status="waiting")
    assert s.next_jobs(5, 20) == []          # finished but not out yet still holds the part open
    s.update(4, status="skipped")
    assert [j["episode"] for j in s.next_jobs(5, 20)] == [5]


def test_one_story_at_a_time_and_a_full_shelf_stops_new_ones(world):
    assert [j["episode"] for j in world.s.next_jobs(3, 20)] == [1]
    world.s.update(1, status="waiting")
    assert world.s.next_jobs(3, 1) == []


def test_slots(world):
    cfg = world.f.load_config()
    now = datetime(2026, 12, 25, 11, 30, tzinfo=timezone(timedelta(hours=5, minutes=30)))
    a = world.f.next_slot(cfg, set(), now)
    b = world.f.next_slot(cfg, {a}, now)
    c = world.f.next_slot(cfg, {a, b}, now)
    assert [a, b, c] == ["2026-12-25T17:00:00+05:30", "2026-12-25T20:30:00+05:30", "2026-12-26T13:00:00+05:30"]


# ---------- YouTube ----------

class Call:
    def __init__(self, fn):
        self.fn = fn

    def execute(self):
        return self.fn()

    def next_chunk(self, num_retries=0):
        return None, self.fn()


class FakeYouTube:
    def __init__(self):
        self.sent, self.lose_answer, self.state = [], False, {}

    def videos(self):
        return self

    channels = playlistItems = thumbnails = reports = videos

    def insert(self, part, body, **_):
        def go():
            self.sent.append(body)
            vid = f"v{len(self.sent)}"
            self.state[vid] = {"privacyStatus": "private", "publishAt": body["status"]["publishAt"]}
            if self.lose_answer:
                self.lose_answer = False
                raise ConnectionError("wifi dropped")
            return {"id": vid}
        return Call(go)

    def set(self, **_):
        def go():
            raise RuntimeError("not allowed")
        return Call(go)

    def list(self, part, id=None, playlistId=None, **_):
        if id:
            return Call(lambda: {"items": [{"id": v, "status": self.state[v], "statistics": {"viewCount": "120", "likeCount": "7"}}
                                           for v in id.split(",") if v in self.state]})
        if playlistId:
            return Call(lambda: {"items": [{"snippet": {"title": b["snippet"]["title"], "publishedAt": datetime.now(timezone.utc).isoformat(),
                                                        "resourceId": {"videoId": f"v{n}"}}} for n, b in enumerate(self.sent, 1)]})
        return Call(lambda: {"items": [{"contentDetails": {"relatedPlaylists": {"uploads": "UU1"}}}]})

    def query(self, **_):
        return Call(lambda: {"rows": [[100, 81.5, 41, 2, 3]]})


@pytest.fixture
def finished(world):
    world.f.cmd_run({1})
    return world


def test_nothing_uploads_while_switched_off(finished):
    yt = FakeYouTube()
    finished.f.cmd_approve(["1"])
    finished.f.upload_next(finished.f.load_config(), yt)
    assert yt.sent == [] and finished.status(1) == "approved"


def test_unapproved_short_is_never_uploaded(finished):
    yt = FakeYouTube()
    finished.f.upload_next(finished.config(uploads_enabled=True), yt)
    assert yt.sent == [] and finished.status(1) == "waiting"


def test_upload_is_private_and_scheduled(finished):
    yt, cfg = FakeYouTube(), finished.config(uploads_enabled=True)
    finished.f.cmd_approve(["1"])
    finished.f.upload_next(cfg, yt)
    body = yt.sent[0]
    assert body["status"]["privacyStatus"] == "private" and body["status"]["publishAt"].endswith("Z")
    assert "Łódź" in body["snippet"]["title"] and body["snippet"]["description"].endswith("#ww2 #history #tanks")
    assert finished.status(1) == "scheduled"


def test_film_changed_after_approval_is_refused(finished):
    yt, cfg = FakeYouTube(), finished.config(uploads_enabled=True)
    finished.f.cmd_approve(["1"])
    with open(finished.root / "shorts/001/final.mp4", "ab") as f:
        f.write(b"x")
    finished.f.upload_next(cfg, yt)
    assert yt.sent == [] and finished.status(1) == "waiting"


def test_lost_answer_does_not_upload_twice(finished):
    yt, cfg = FakeYouTube(), finished.config(uploads_enabled=True)
    finished.f.cmd_approve(["1"])
    yt.lose_answer = True
    finished.f.upload_next(cfg, yt)
    assert finished.status(1) == "uploading"
    finished.s.set_meta("upload_retry_at", 0)
    finished.f.upload_next(cfg, yt)
    assert len(yt.sent) == 1 and finished.status(1) == "scheduled" and finished.s.get(1)["video_id"] == "v1"


def test_missing_sign_in_keeps_the_short_approved(finished):
    cfg = finished.config(uploads_enabled=True)
    import upload
    upload.TOKEN = finished.root / "token.json"
    finished.f.cmd_approve(["1"])
    finished.f.upload_next(cfg)
    assert finished.status(1) == "approved" and finished.s.get(1)["publish_at"] is None
    finished.f.write_report(cfg)
    assert "upload.py --link" in (finished.root / "factory_report.md").read_text(encoding="utf-8")


def test_results(finished):
    import track
    yt, cfg = FakeYouTube(), finished.config(uploads_enabled=True)
    finished.f.cmd_approve(["1"])
    finished.f.upload_next(cfg, yt)
    assert track.fetch(yt, yt) == [] and finished.status(1) == "scheduled"
    yt.state["v1"] = {"privacyStatus": "public"}
    finished.s.update(1, publish_at=(datetime.now(timezone.utc) - timedelta(hours=80)).isoformat())
    track.fetch(yt, yt)
    track.write_insights()
    assert finished.status(1) == "published"
    snap = finished.s.stats("v1")[0]
    assert (snap["views"], snap["avg_percent"], snap["subs"]) == (120, 81.5, 3)
    text = (finished.root / "results/insights.md").read_text(encoding="utf-8")
    assert "82% watched" in text and "Too few to learn from" in text
    yt.state["v1"] = {"privacyStatus": "private"}
    track.fetch(yt, yt)
    assert finished.status(1) == "skipped"


# ---------- checks ----------

def test_story_rules(world):
    import check_short as c
    d = world.root / "s"
    d.mkdir()
    (d / "SCRIPT.md").write_text("x")
    base = {"verdict": "make", "working_title": "t", "summary": "s", "topic": "tanks", "hook_type": "myth", "narration": "A 1943 manual told crews to do it."}

    def check(*claims):
        (d / "story.json").write_text(json.dumps({**base, "claims": claims}))
        return c.check_story(d)
    two = ["https://a.org/1", "https://b.org/1"]
    assert check({"core": True, "kind": "sourced", "sources": two}) == []
    assert check({"core": True, "kind": "sourced", "sources": ["https://a.org/1", "https://www.a.org/2"]})
    assert check({"core": True, "kind": "invented"})
    assert check({"core": True, "kind": "attributed", "sources": two[:1], "said_as": "a 1943 manual told crews"}) == []
    assert check({"core": True, "kind": "attributed", "sources": two[:1], "said_as": "historians say"})


def test_bad_films_are_caught(world):
    import check_short as c
    d = world.root / "m"
    d.mkdir()
    (d / "thumb.png").write_bytes(b"x")
    (d / "GATE.md").write_text("7 FAILED")
    subprocess.run(["ffmpeg", "-v", "error", "-f", "lavfi", "-i", "color=black:s=720x1280:r=25:d=5", "-f", "lavfi", "-i",
                    "sine=d=5", "-af", "volume=-30dB", "-c:v", "libx264", "-pix_fmt", "yuv420p", "-c:a", "aac", str(d / "final.mp4")], check=True)
    text = "\n".join(c.check_media(d))
    for word in ("failed row", "720x1280", "25.00", "length is", "frozen", "black", "loudness"):
        assert word in text, (word, text)


def test_package_rules(world):
    import check_short as c
    d = world.root / "p"
    d.mkdir()
    good = {"title": "Why Shermans Wore Mud", "description": "x https://a.org", "hashtags": ["ww2", "#history", "#tanks"],
            "tags": [], "made_for_kids": False, "contains_synthetic_media": False}

    def check(**k):
        (d / "metadata.json").write_text(json.dumps({**good, **k}))
        return c.check_package(d)
    assert check() == []
    for bad in ({"title": "x" * 71}, {"title": "a <b>"}, {"hashtags": ["#ww2"]}, {"tags": ["long tag"] * 60},
                {"description": "no link"}, {"made_for_kids": "no"}, {"hashtags": ["#ww2", "#d day", "#x"]}):
        assert check(**bad), bad


def test_reset_time(world):
    import workers
    now = datetime(2026, 12, 25, 1, 0)
    assert datetime.fromtimestamp(workers.reset_from_text("limit · resets 3:30am", now)) == datetime(2026, 12, 25, 3, 31)
    assert datetime.fromtimestamp(workers.reset_from_text("resets 12am", now)) == datetime(2026, 12, 26, 0, 1)
    assert datetime.fromtimestamp(workers.reset_from_text("limit", now)) == datetime(2026, 12, 25, 1, 30)


def test_locks_and_commands(world):
    from common import FileLock
    a, b = FileLock(world.root / "x.lock"), FileLock(world.root / "x.lock")
    assert a.try_acquire() and not b.try_acquire()
    a.release()
    assert b.try_acquire()
    b.release()
    env = {**os.environ, "SHORTS_ROOT": str(world.root)}
    r = subprocess.run([sys.executable, str(SCRIPTS / "render_slot.py"), "--", "ffprobe", "-version"], env=env, capture_output=True)
    assert r.returncode == 0 and b"ffprobe" in r.stdout
    env["PYTHONIOENCODING"] = "cp1252"       # an old Windows console
    world.s.update(1, status="waiting", title="Łódź")
    r = subprocess.run([sys.executable, str(SCRIPTS / "factory.py"), "review"], env=env, capture_output=True)
    assert r.returncode == 0 and "Łódź" in r.stdout.decode("utf-8")


def test_real_idea_list_loads():
    f = SCRIPTS.parent / "ideas" / "ideas.json"
    if not f.exists():
        pytest.skip("ideas/ideas.json isn't on this branch")
    items = json.loads(f.read_text(encoding="utf-8"))
    assert sorted(i["episode"] for i in items) == list(range(1, 501))
    assert all(re.search(r"\w", i["script"]) for i in items)
