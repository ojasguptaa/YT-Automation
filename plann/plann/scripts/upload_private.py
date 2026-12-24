#!/usr/bin/env python3
"""Upload a finished short to YOUR OWN YouTube channel as PRIVATE.

Never makes a video public or unlisted at upload time. Scheduled publishing
(--publish-at) works in two ways:
  - approve mode (default): the short's folder must contain APPROVED.txt,
    written by you (python factory.py approve <folder>), holding the SHA-256
    of final.mp4, so only a file you watched can go live;
  - auto mode: only when called by factory.py with schedule_mode "auto" in
    shorts.config.json, and only for a publish time at least
    min_review_hours from now, so you can watch it in YouTube Studio and
    pull it before it goes live.

Usage:
  python upload_private.py shorts/001-holes-in-plane
  python upload_private.py shorts/001-holes-in-plane --publish-at 2027-01-05T13:30:00+05:30
  python upload_private.py --batch shorts/          # every folder with final.mp4 and no uploaded.json

Setup once: see SETUP in the skill's README / report.
Needs: pip install google-api-python-client google-auth-oauthlib google-auth-httplib2
"""
import argparse
import hashlib
import json
import sys
from datetime import datetime, timezone
from pathlib import Path

from google.auth.transport.requests import Request
from google.oauth2.credentials import Credentials
from google_auth_oauthlib.flow import InstalledAppFlow
from googleapiclient.discovery import build
from googleapiclient.http import MediaFileUpload

SCOPES = ["https://www.googleapis.com/auth/youtube.upload"]
HERE = Path(__file__).resolve().parent
CLIENT_SECRETS = HERE / "client_secrets.json"
TOKEN = HERE / "token.json"


def sha256(path: Path) -> str:
    h = hashlib.sha256()
    with path.open("rb") as f:
        for chunk in iter(lambda: f.read(1 << 20), b""):
            h.update(chunk)
    return h.hexdigest()


def get_service():
    creds = None
    if TOKEN.exists():
        creds = Credentials.from_authorized_user_file(str(TOKEN), SCOPES)
    if not creds or not creds.valid:
        if creds and creds.expired and creds.refresh_token:
            try:
                creds.refresh(Request())
            except Exception:
                creds = None
        if not creds or not creds.valid:
            if not CLIENT_SECRETS.exists():
                sys.exit(f"Missing {CLIENT_SECRETS}. Download your OAuth Desktop client JSON there.")
            flow = InstalledAppFlow.from_client_secrets_file(str(CLIENT_SECRETS), SCOPES)
            creds = flow.run_local_server(port=0)  # opens Google sign-in in your browser
        TOKEN.write_text(creds.to_json())
    return build("youtube", "v3", credentials=creds)


class Refused(Exception):
    pass


def check_publish_at(folder: Path, video: Path, publish_at: str, auto_review_hours: float | None = None) -> str:
    when = datetime.fromisoformat(publish_at)
    if when.tzinfo is None:
        raise Refused("Give --publish-at with a time zone, e.g. 2027-01-05T13:30:00+05:30")
    now = datetime.now(timezone.utc)
    if when <= now:
        raise Refused("--publish-at is in the past, which would publish immediately.")
    if auto_review_hours is not None:
        if (when - now).total_seconds() < auto_review_hours * 3600:
            raise Refused(f"auto mode needs at least {auto_review_hours} h between upload and publish time.")
    else:
        approved = folder / "APPROVED.txt"
        if not approved.exists():
            raise Refused("APPROVED.txt is missing. Watch the video, then run: python factory.py approve " + str(folder))
        if approved.read_text().strip().split()[0].lower() != sha256(video):
            raise Refused("APPROVED.txt does not match this final.mp4 (the file changed after approval).")
    return when.astimezone(timezone.utc).isoformat().replace("+00:00", "Z")


def upload(folder: Path, publish_at: str | None = None, auto_review_hours: float | None = None) -> dict | None:
    """Upload one short as private (optionally scheduled). Returns the uploaded.json record."""
    video = folder / "final.mp4"
    meta_path = folder / "metadata.json"
    if not video.exists() or not meta_path.exists():
        raise Refused(f"{folder}: needs final.mp4 and metadata.json")
    if (folder / "uploaded.json").exists():
        print(f"{folder}: already uploaded, skipping")
        return json.loads((folder / "uploaded.json").read_text())
    gate = folder / "GATE.md"
    if not gate.exists() or "FAILED" in gate.read_text(errors="ignore"):
        raise Refused(f"{folder}: no passed GATE.md; not uploading")
    meta = json.loads(meta_path.read_text())

    tags = [t.lstrip("#") for t in meta.get("tags", [])][:30]
    description = meta.get("description", "")
    hashtags = " ".join(h if h.startswith("#") else "#" + h for h in meta.get("hashtags", []))
    if hashtags and hashtags not in description:
        description = f"{description}\n\n{hashtags}".strip()

    status = {
        "privacyStatus": "private",  # never anything else
        "selfDeclaredMadeForKids": bool(meta.get("made_for_kids", False)),
        "containsSyntheticMedia": bool(meta.get("contains_synthetic_media", False)),
    }
    if publish_at:
        status["publishAt"] = check_publish_at(folder, video, publish_at, auto_review_hours)

    body = {
        "snippet": {
            "title": meta["title"][:100],
            "description": description[:5000],
            "tags": tags,
            "categoryId": str(meta.get("category_id", "27")),
            "defaultLanguage": meta.get("language", "en"),
            "defaultAudioLanguage": meta.get("language", "en"),
        },
        "status": status,
    }
    assert body["status"]["privacyStatus"] == "private"

    yt = get_service()
    media = MediaFileUpload(str(video), mimetype="video/mp4", chunksize=8 << 20, resumable=True)
    request = yt.videos().insert(part="snippet,status", body=body, media_body=media)
    response = None
    while response is None:
        progress, response = request.next_chunk()
        if progress:
            print(f"{folder.name}: {int(progress.progress() * 100)} %")
    vid = response["id"]
    thumb = folder / "thumb.png"
    if thumb.exists():
        try:
            yt.thumbnails().set(videoId=vid, media_body=MediaFileUpload(str(thumb))).execute()
        except Exception as e:  # custom thumbnails need a verified channel
            print(f"Thumbnail not set ({e}); set it in YouTube Studio if you want one.")
    record = {
        "video_id": vid,
        "studio_url": f"https://studio.youtube.com/video/{vid}/edit",
        "privacy": "private",
        "publish_at": status.get("publishAt"),
        "sha256": sha256(video),
        "uploaded_at": datetime.now(timezone.utc).isoformat(),
    }
    (folder / "uploaded.json").write_text(json.dumps(record, indent=2))
    print(f"{folder.name}: uploaded PRIVATE as {vid}. Review it in YouTube Studio: {record['studio_url']}")
    return record


def main():
    p = argparse.ArgumentParser()
    p.add_argument("folder", nargs="?")
    p.add_argument("--batch", help="folder holding short folders")
    p.add_argument("--publish-at", help="ISO time with zone; needs APPROVED.txt")
    a = p.parse_args()
    try:
        _main(a, p)
    except Refused as e:
        sys.exit(f"Refusing: {e}")


def _main(a, p):
    if a.batch:
        if a.publish_at:
            sys.exit("--publish-at is per short only, not for a batch.")
        for f in sorted(Path(a.batch).iterdir()):
            if (f / "final.mp4").exists() and not (f / "uploaded.json").exists():
                upload(f)
    elif a.folder:
        upload(Path(a.folder), a.publish_at)
    else:
        p.print_help()


if __name__ == "__main__":
    main()
