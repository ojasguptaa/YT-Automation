#!/usr/bin/env python3
"""Talks to YouTube: sign-in, private upload with a publish time, and reading results.

  python scripts/upload.py --link      # sign in once in your browser and show the linked channel
  python scripts/upload.py --check     # show the linked channel without signing in

Uploads happen only through factory.py. Every upload is private; YouTube makes it
public at its publish time. Nothing here can upload a video as public or unlisted.
"""
import sys
from datetime import datetime, timezone
from pathlib import Path

from check_short import check_media, check_package, full_description
from common import SCRIPTS, read_json, sha256, use_utf8, write_json, write_text

SCOPES = [
    "https://www.googleapis.com/auth/youtube.upload",
    "https://www.googleapis.com/auth/youtube.readonly",       # views, likes, whether a Short went public
    "https://www.googleapis.com/auth/yt-analytics.readonly",  # watch time and retention
]
CLIENT_SECRETS = SCRIPTS / "client_secrets.json"
TOKEN = SCRIPTS / "token.json"


class Refused(Exception):
    """This Short must not be uploaded as it is."""


class NeedsLogin(Exception):
    """The owner has to sign in again in a browser."""


def credentials(interactive: bool = False):
    from google.auth.exceptions import RefreshError
    from google.auth.transport.requests import Request
    from google.oauth2.credentials import Credentials
    creds = None
    if TOKEN.exists():
        info = read_json(TOKEN)
        if set(SCOPES) <= set(info.get("scopes") or []):
            creds = Credentials.from_authorized_user_info(info, SCOPES)
    if creds and not creds.valid and creds.refresh_token:
        try:
            creds.refresh(Request())
            write_text(TOKEN, creds.to_json())
        except RefreshError:
            creds = None
    if creds and creds.valid:
        return creds
    if not interactive:
        raise NeedsLogin("YouTube sign-in is missing or expired. Run: python scripts/upload.py --link")
    if not CLIENT_SECRETS.exists():
        raise SystemExit(f"Missing {CLIENT_SECRETS}. See SETUP.md, step 4.")
    from google_auth_oauthlib.flow import InstalledAppFlow
    creds = InstalledAppFlow.from_client_secrets_file(str(CLIENT_SECRETS), SCOPES).run_local_server(port=0)
    if not set(SCOPES) <= set(creds.granted_scopes or creds.scopes or []):
        raise SystemExit("Some permissions were left unticked. Run --link again and tick all of them.")
    write_text(TOKEN, creds.to_json())
    return creds


def service(name: str = "youtube", interactive: bool = False):
    from googleapiclient.discovery import build
    version = {"youtube": "v3", "youtubeAnalytics": "v2"}[name]
    return build(name, version, credentials=credentials(interactive), cache_discovery=False)


def request_body(meta: dict, publish_at: str) -> dict:
    when = datetime.fromisoformat(publish_at)
    if when.tzinfo is None or when <= datetime.now(timezone.utc):
        raise Refused(f"publish time {publish_at} must be in the future and have a time zone")
    language = meta.get("language") or "en"
    return {
        "snippet": {
            "title": meta["title"].strip(),
            "description": full_description(meta),
            "tags": [str(t).lstrip("#") for t in meta.get("tags") or []],
            "categoryId": str(meta.get("category_id") or "27"),
            "defaultLanguage": language,
            "defaultAudioLanguage": language,
        },
        "status": {
            "privacyStatus": "private",  # never anything else
            "publishAt": when.astimezone(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
            "selfDeclaredMadeForKids": meta["made_for_kids"],
            "containsSyntheticMedia": meta["contains_synthetic_media"],
        },
    }


def upload(folder: Path, publish_at: str, approved_sha: str, yt=None) -> str:
    """Upload one approved Short as private with a publish time. Returns the video id."""
    done = folder / "uploaded.json"
    if done.exists():
        return read_json(done)["video_id"]
    video = folder / "final.mp4"
    problems = check_media(folder, need_gate=False) + check_package(folder)
    if problems:
        raise Refused("; ".join(problems))
    if sha256(video) != approved_sha:
        raise Refused("final.mp4 changed after it was approved")
    body = request_body(read_json(folder / "metadata.json"), publish_at)
    from googleapiclient.http import MediaFileUpload
    yt = yt or service()
    request = yt.videos().insert(part="snippet,status", body=body, notifySubscribers=True,
                                 media_body=MediaFileUpload(str(video), mimetype="video/mp4", chunksize=8 << 20, resumable=True))
    response = None
    while response is None:
        _, response = request.next_chunk(num_retries=5)
    record(folder, response["id"], publish_at)
    thumb = folder / "thumb.png"
    try:
        yt.thumbnails().set(videoId=response["id"], media_body=MediaFileUpload(str(thumb))).execute()
    except Exception as e:              # not every channel may set one; the Short is fine without it
        print(f"thumbnail not set: {e}")
    return response["id"]


def record(folder: Path, video_id: str, publish_at: str) -> None:
    write_json(folder / "uploaded.json", {
        "video_id": video_id, "publish_at": publish_at,
        "studio_url": f"https://studio.youtube.com/video/{video_id}/edit",
        "uploaded_at": datetime.now(timezone.utc).isoformat(timespec="seconds"),
    })


def find_upload(title: str, since: float, yt=None) -> str | None:
    """Look on the channel for an upload whose answer never reached us, so it isn't sent twice."""
    yt = yt or service()
    me = yt.channels().list(part="contentDetails", mine=True).execute()["items"][0]
    playlist = me["contentDetails"]["relatedPlaylists"]["uploads"]
    latest = yt.playlistItems().list(part="snippet", playlistId=playlist, maxResults=50).execute()
    for i in latest.get("items", []):
        added = datetime.fromisoformat(i["snippet"]["publishedAt"].replace("Z", "+00:00")).timestamp()
        if i["snippet"]["title"] == title and added >= since - 60:
            return i["snippet"]["resourceId"]["videoId"]
    return None


def main() -> int:
    use_utf8()
    if sys.argv[1:] not in (["--link"], ["--check"]):
        print(__doc__)
        return 2
    try:
        yt = service(interactive=sys.argv[1] == "--link")
    except NeedsLogin as e:
        print(e)
        return 1
    items = yt.channels().list(part="snippet", mine=True).execute().get("items", [])
    if not items:
        print("Signed in, but this Google account has no YouTube channel.")
        return 1
    print(f"Channel linked: {items[0]['snippet']['title']}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
