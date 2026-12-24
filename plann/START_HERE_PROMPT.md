# Paste everything below this line into Claude Code, opened in the plann folder

You are setting up and running my YouTube Shorts factory on this Windows PC. Read this whole message first, then work through it step by step. Do every step you can yourself. Stop and ask me only for the steps marked **ME**, or when a command needs my yes.

## What I'm trying to do

I'm starting a YouTube Shorts channel of AI-made animated story shorts (45–60 s, vertical 1080x1920). I'll give you a PDF of 500 short ideas. I want a machine that, running 24/7 on this PC:

1. reads the ideas from the PDF,
2. works on 5 ideas at once,
3. turns each into a high-quality finished short (research and fact check, script, voice, scenes, captions, sound, quality checks),
4. writes the YouTube title, description and tags,
5. uploads each one to my channel as private and schedules it to go public, up to 3 a day (13:00, 17:00, 20:30 India time).

Quality matters more than speed. Never skip a quality check to go faster. Use parallel sub-agents and the 5 workers to save time instead.

**I already made one short with this pipeline and I like it. Every new short should look and feel like that one** (same host character, look, colours, pacing, caption style, sound), while each has its own story.

## The files in this folder

- `SKILL.md` — the story-to-short skill: the full pipeline, hard rules, quality gate and batch/factory mode. Follow it exactly.
- `PLAN.md` — the channel plan and the "how we stand out" angles.
- `scripts/factory.py` — the 24/7 runner (`import`, `run`, `status`, `review`, `approve`, `reject`). Settings live in `shorts.config.json`.
- `scripts/render_slot.py` — limits how many renders run at once.
- `scripts/upload_private.py` — uploads a short to my channel as private, with an optional scheduled publish time.
- `scripts/SETUP.md` — setup notes.
- `scripts/client_secrets.json` — my Google login file for the YouTube API (already downloaded). Never print, copy or share its contents, and never commit it.

## Step 1 — Install what's missing

Check each and install only what's missing, using official sources (winget, npm, pip):
- Python 3.12 (`winget install Python.Python.3.12`) — on my PC `pip` and `py` weren't found yet. After installing, use the full path or a new shell if PATH isn't refreshed.
- Node.js LTS and ffmpeg (`winget install OpenJS.NodeJS.LTS` and `winget install Gyan.FFmpeg`).
- Python packages: `google-api-python-client google-auth-oauthlib google-auth-httplib2 pypdf`.
- The Node packages SKILL.md's default engine needs (three.js + Remotion), inside this folder.
Tell me what you installed.

## Step 2 — Install the skill

Copy `SKILL.md` into `.claude/skills/story-to-short/SKILL.md` in this folder so you can use it as a skill.

## Step 3 — Link my YouTube channel (**ME** for the sign-in)

From `scripts/`, run:
```
python -c "import upload_private as u; u.get_service(); print('Channel linked')"
```
A browser will open. I'll sign in with my channel's Google account and allow uploads myself. Wait for me. When it prints "Channel linked", `token.json` exists. Never print or share it.

## Step 4 — Learn the look from my short (**ME**: I'll tell you where it is)

Ask me for the folder of the short I already made (it may be inside `shorts/`, or somewhere else on this PC). Then:
- Study its final video (sample frames with ffmpeg), its SHEET.md, NOTES.md, brand files and anything else it used.
- Build or update `brand/` from it, exactly as SKILL.md Step 0 says: `STYLE.md` with the look in numbers, the host and cast in `characters/`, the sets in `world/`, fonts, LUT and sound kit.
- Write a short summary of the look into `brand/STYLE.md` so every worker copies it.
- Add that short to `channel_log.md`.
Show me 3 frames from it next to a style frame you render from `brand/`, so I can confirm the match before mass production.

## Step 5 — Import the ideas (**ME**: I'll give you the PDF)

Ask me for the PDF path, then run `python scripts/factory.py import <pdf>`. Check `factory_state.json` has one idea per entry, fix any that merged or split wrongly, and tell me the count.

## Step 6 — Test run

Run the factory on the first 2 ideas only. Check that each passes the gate in SKILL.md, has `final.mp4`, `metadata.json` (title, description, tags, AI disclosure) and `GATE.md`, and that it matches my reference short's look. Show me both. Fix anything I don't like and write the fix into `brand/` or `NOTES.md` so it carries forward.

## Step 7 — Go 24/7

Once I approve the test:
- Keep `"schedule_mode": "approve"` until I tell you otherwise. In this mode I watch the waiting shorts each day (`python scripts/factory.py review`) and approve or reject them; only approved ones get scheduled.
- Set up Windows Task Scheduler to start `python scripts/factory.py run` at logon and restart it if it stops. Tell me how to turn sleep off so the PC stays on.
- Explain how I pause it (a file named `STOP` in the folder) and how I check progress (`python scripts/factory.py status`, `factory_report.md`).

## Rules you must keep

- Follow every hard rule in SKILL.md: our own characters and stories only, two sources for every fact, no near-duplicate storylines (compare with `channel_log.md`), look at the real rendered file before calling anything done.
- Uploads go private first. Never make anything public yourself and never switch to `auto` mode unless I ask in my own words.
- Don't change `claude_args` to skip permissions.
- Don't spend money on paid generation beyond the budget in config without asking me.
- Don't run code downloaded from someone else's repo or kit without telling me first.
- If something fails, try another way before telling me it can't be done, and tell me exactly what failed.

When you're ready, start with Step 1.
