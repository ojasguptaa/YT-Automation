# One-time setup for upload_private.py (you do these yourself, about 10 minutes)

1. Go to console.cloud.google.com, signed in with the Google account that owns your channel. Create a project (any name).
2. APIs & Services > Library > "YouTube Data API v3" > Enable.
3. APIs & Services > OAuth consent screen: User type External, fill the app name and your email, add yourself under Test users. Scope: .../auth/youtube.upload.
4. APIs & Services > Credentials > Create credentials > OAuth client ID > Application type "Desktop app". Download the JSON, rename it client_secrets.json, put it next to upload_private.py.
5. On your PC (Python 3.10+): pip install google-api-python-client google-auth-oauthlib google-auth-httplib2
6. First run: python upload_private.py shorts/001-xxx. A browser opens; sign in and allow upload. token.json is saved next to the script.
7. While the consent screen is in Testing mode, Google may ask you to sign in again after about a week. That's normal.

Never share or commit client_secrets.json or token.json. The script only ever uploads PRIVATE videos.
To schedule one: watch it, then write its SHA-256 (from: python -c "import hashlib;print(hashlib.sha256(open('final.mp4','rb').read()).hexdigest())") into APPROVED.txt in that folder, and pass --publish-at 2027-01-05T13:30:00+05:30.

# Running the factory (24/7)

1. Put the project folder somewhere simple (e.g. C:\shorts or ~/shorts) with the skill, brand/, scripts/ and shorts.config.json in it.
2. Install Claude Code and sign in once by running `claude` in that folder. Install the skill (SKILL.md) as a Claude Code skill.
3. pip install pypdf (plus the upload packages above).
4. Make one short by hand first ("Make a short: ...") so brand/ exists and you have checked the look.
5. Import your ideas: python scripts/factory.py import ideas.pdf  (check factory_state.json: one idea per entry)
6. Start it: python scripts/factory.py run
   Keep the PC on and stop it sleeping (Windows: Settings > System > Power > Sleep: Never). To start it at boot, add the same command to Task Scheduler (Windows) or a systemd user service / cron @reboot (Linux).
7. Each day: python scripts/factory.py review, watch those files, then python scripts/factory.py approve shorts/NNN (or reject shorts/NNN "what to fix"). factory_report.md shows what goes public next.
8. To pause: create a file named STOP in the folder. Delete it to carry on.

The factory gives Claude Code only the tools in "claude_args" (file edits, web search, python/node/ffmpeg and similar). Don't change it to skip permissions.
To switch to fully automatic scheduling, set "schedule_mode": "auto" in shorts.config.json. Each short then goes public at its slot, at least 24 hours after upload, unless you set it to private in YouTube Studio first.
