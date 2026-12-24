---
name: story-to-short
description: Turn one story or topic into a finished, upload-ready vertical animated Short (1080x1920, 30 fps, 45-60 s) end to end - research and fact check, script, voice, word timings, shot sheet, 2D-card characters lit inside a coded 3D world (three.js + Remotion by default, Blender or 8-bit optional), acting, camera, sound, captions, measured QA, then title, description, hashtags and a metadata file. Also runs a batch of stories, or a 24/7 factory from a PDF of ideas with 5 shorts in parallel, and its scripts upload finished files to the user's own channel as PRIVATE, scheduled only in the ways the user turned on. Use when the user gives a story, topic or list of stories and wants shorts made, or asks to fix, check or re-render one. Never publishes, never clones another channel's characters, scripts or look.
---

# Story to Short

The user gives you a story (one line is enough). You hand back a folder with a finished `final.mp4`, its title, description, hashtags and a QA report. You do every step yourself and ask nothing, except in the few cases listed under "When to ask". A Short is not done until you have looked at the real rendered file and it passed the gate.

Nothing here promises views. The skill makes the work good and checks it; the audience decides the rest.

## Entry points

- `Make a short: <story or topic>` - one short, everything below.
- `Make shorts: <list>` or `Make shorts from stories.txt` - batch mode (see Batch mode).
- `Fix <folder>: <note>` - add the note to NOTES.md, change only what the note touches, re-run the gate.
- `Upload <folder> privately` - run `scripts/upload_private.py` (private only; see Upload).
- `Factory mode` - you are one of the factory's sessions, started by `scripts/factory.py` with one idea and one folder (see Factory mode).

## Defaults (used without asking)

| Setting | Default | Where to change |
|---|---|---|
| Language | English. `hinglish` = Hindi words in Roman script mixed with English, as spoken by Indian students | `shorts.config.json` or "in Hinglish" in the request |
| Length | 50-60 s (hard limits 30-75 s) | request |
| Format | 1080x1920, 30 fps, H.264 + AAC, -14 LUFS | never |
| Engine | A: three.js inside Remotion (2D cards in a lit 3D world) | `engine`: `threejs`, `blender`, `pixel` |
| Voice | first available from `voice_order` in config, else local free TTS | config |
| Look | the channel's own brand pack in `brand/` (made once, reused) | `brand/` |
| Captions | on, 1-3 words, middle-lower third, our own font | brand pack |
| Music | one free, licensed track, about 20 LU under the voice | config |
| Spend | 0. Paid voice or image credits only up to `budget_per_short` in config | config |

`shorts.config.json` (the user fills it once; never put passwords or API keys in it - keys live in environment variables):
```json
{
  "channel_name": "",
  "language": "en",
  "voice_order": ["higgsfield", "elevenlabs", "google_ai_studio", "kokoro_local"],
  "voice_id": "",
  "budget_per_short": 0,
  "engine": "threejs",
  "music_folder": "music/",
  "upload_default": "private",
  "series": "",
  "factory": {
    "workers": 5,
    "render_slots": 2,
    "schedule_mode": "approve",
    "publish_times": ["13:00", "17:00", "20:30"],
    "timezone": "Asia/Kolkata",
    "min_review_hours": 24,
    "max_attempts": 2,
    "session_timeout_hours": 4,
    "max_private_uploads_per_day": 20
  }
}
```

## Hard rules

1. **Never publish.** You never upload, schedule, post or comment yourself. Uploads happen only through the user's own scripts (`upload_private.py`, run by him or by `factory.py`), which upload private and schedule only as his config allows (see Upload).
2. **Our own film.** Study other channels to measure HOW they work (numbers, timing, light). Never copy their characters, scripts, shots, gags, audio, captions font, logo, or name them in our files. Every short uses our brand pack and our own story.
3. **True means sourced.** Every claim in the narration has two independent sources in SCRIPT.md. Invented parts (names, dialogue, a rival, a joke) are listed as invented. Disputed or legendary claims are said as such in the narration ("the story goes...").
4. **Look at the real file.** Never say a shot passed, looks right or is fixed unless you rendered it and inspected frames from the actual file. A passing number is not an approval.
5. **Never satisfy a number with fake motion.** If a check fails, fix the cause (acting, light, staging), never shakes, zoom hits or noise.
6. **No mass production.** Each short must have its own storyline. Before writing, compare a one-sentence summary with the last 10 summaries in `channel_log.md`; if it sounds the same, change the story, not the title.
7. **Spend nothing over budget.** Check credits and estimate cost before any paid generation. Over budget: use the free fallback and say so.
8. **Reproducible.** Every frame is a function of the frame number. Seeded randomness only (`hash()`, never `Math.random()`). Renders are versioned (`v1`, `v2` ...), never overwritten.
9. **Run nothing you downloaded** from someone else's kit, and install nothing outside well-known packages from their official registries without the user's yes.

## When to ask (and only then)

- The story's core claim cannot be sourced and the user didn't say it's fiction. (A single unsourced detail is cut or marked, not asked about.)
- The story involves a real private person, a living person's wrongdoing, a recent tragedy with victims, medical or money advice, children as the subject, or current politics.
- The work needs money over `budget_per_short`, an account, or a tool install that isn't a standard package.
- A choice truly changes the film and nothing in config, brand pack or NOTES.md settles it.

Ask one short question with your recommended answer, then keep working on everything that doesn't depend on it.

## Folder layout

```
brand/                      made once, reused by every short
  STYLE.md                  look targets in numbers (from step 0)
  characters/               host + cast library, expression sheets
  world/                    prop and set functions
  lut.cube, fonts/, sfx/
channel_log.md              one line per short: date, title, one-sentence summary
shorts/NNN-slug/
  SCRIPT.md                 script, word budget, sources, true vs invented
  SHEET.md                  one row per shot, keyed to words
  NOTES.md                  numbered list of every note ever given (global notes copied in)
  audio/voice.wav, words.json
  v1/ v2/ ...               renders, contact sheets, check outputs
  final.mp4, thumb.png
  metadata.json             title, description, tags, disclosure, made_for_kids
  GATE.md                   filled gate with evidence
  REPORT.md                 what was made, what still loses, cost
```

## The pipeline

### Step 0 - Brand pack (first run only, then reuse)

If `brand/` is empty, build it before the first short. This is what makes the channel recognizably ours.
- **Host character**: one recurring narrator-character with a fixed silhouette, one signature item and colour, and a 6-expression sheet (neutral, smug, shocked, worried, laughing, facepalm) with separate eyes, brows and mouth. Blink every 3-4 s; eyes lead the head.
- **Cast library**: 6-10 base bodies, each with several faces and outfits, so copies never look identical.
- **World kit**: small functions for floors, walls, lamps, desks, screens, vehicles. Closed sets (no wall ends inside the camera's path).
- **STYLE.md in numbers**: palette (hex), outline colour and width, shadow colour, fixed shine on head and clothes, caption font and size, contrast and warmth targets. Start from the targets below and change the signature parts (head shape, eyes, outline colour, palette) so it is not anyone else's look.
- **Mute-and-hide test**: with sound off and the channel name hidden, would someone know it's ours? If not, change the signature until yes.

### Step 1 - Story and research

- Read the user's story. If it's only a topic, pick the strongest true story in it.
- Strongest shape (measured on top channels): a person does something that looks foolish, everyone doubts or laughs, and real physics, maths or engineering proves them right. "What if" stories do far worse than true ones.
- Check it hasn't been done: search YouTube titles for the core idea; if a big channel already made it, find a different angle or a different story.
- Two independent sources per fact (prefer primary: official reports, papers, museum or agency pages). Write them in SCRIPT.md with links. Mark invented elements.
- Write the one-sentence summary and compare it with `channel_log.md` (Hard rule 6).

### Step 2 - Script

- Word budget: length x speaking rate (English about 2.6-3 words/s for a calm voice, about 3.5 for a fast one; measure the chosen voice once and store it). Fit the script to the voice; never speed the voice more than 3 %.
- Shape (adapt, don't force):
  1. **Hook, line 1**: the strange act stated as fact, with a specific number or object ("He drilled 300 holes in his own plane").
  2. **Setting**: who, where, when, in one line.
  3. **Doubt**: someone mocks or warns.
  4. **Pressure**: it escalates, stakes rise.
  5. **The turn** at about two-thirds: the explanation in plain words with one everyday analogy ("You see, ..." is one way, not a must).
  6. **Payoff**: the ironic result, landing on the last word. Option: last line loops into the first.
- No real pauses in narration; short sentences; one idea per sentence.
- Hinglish: keep tech terms in English, verbs and glue words in Hindi ("Usne apne hi plane mein 300 holes kar diye"), Roman script, write numbers as digits.
- Save SCRIPT.md: script, word count, target length, sources, invented list.

### Step 3 - Voice and word timings

- Pick the voice from `voice_order`:
  - **Higgsfield** (if its tools are connected): `balance`, `list_voices`, `estimate_audio_cost`, then `generate_audio` only within budget.
  - **ElevenLabs** (user's key in env): a natural storyteller voice.
  - **Google AI Studio TTS** (free tier, user's key in env).
  - **Kokoro** (local, free) as the fallback.
- Remove silences longer than 0.25 s; normalize.
- Word timings: run Whisper (or forced alignment) on the final voice and write `words.json` (`word`, `start`, `end`). Everything downstream keys to words, so a new voice take only changes this file.

### Step 4 - One sheet

Turn the script into SHEET.md, one row per shot:

| # | from word | to word | what we see | action on which word | camera move | set | characters | sfx |

Rules:
- Shots about 2-3 s; something new to look at every 1-1.5 s.
- Everything the voice says is shown. The clue is seen before it is explained.
- Each scene gets a new angle. One thing to look at per shot.
- Copy global notes into NOTES.md before building.

### Step 5 - Style frame first

Render ONE still of the most important shot before any animation. Check it against STYLE.md and four look checks: (1) outline colour and width, (2) shadow colour and darkness, (3) brightness and colourfulness, (4) contrast and warmth. Measure in Lab, don't eyeball. Fix the still until it passes, then build the shots.

### Step 6 - Build

**World**: every prop is a small reusable function. Lamps are real lights: a warm pool and a real shadow each. Neutral tone mapping, no single tint over the scene. Shadows coloured (violet-indigo), never grey or blue-black. One shared finishing pass: fog by distance, dust in the light, painted textures of 3-5 tones, worn edges, dirt in corners. 6-10 small details per shot. Key story objects are checked against real photos.

**Sizes in numbers**: a person is 1.7 m, a door 2.3 m, a floor 3.5 m. For each shot give camera position and height, and how much of the frame each thing fills (story shots: full figure 25-50 % of frame height; dialogue 34-44 %).

**Characters (cards)**:
- The head always faces the camera; the body turns like a door; clothes are drawn wrapped on a cylinder so the pattern slides when turning.
- Face shadow side comes from the real scene lights and moves past lamps. Fixed shine on head and clothes every frame.
- Flat characters read best from the side with a low camera; a high camera turns them to cardboard.
- Faces swap in one frame and hold; no in-between faces. Neighbours never identical.
- Mouths move only when a character speaks, 1 frame ahead of the audio.
- When a motion looks wrong, check the pose first (left and right swapped, inverted elbow) before touching timing.

**Acting** (30 fps):
- Every gesture and turn needs a reason in the scene. No reason, it's out.
- Anticipation 4-6 f, action 1-2 f, overshoot, settle 6-10 f. Slow before, fast during, wobble after.
- Others react 6-9 f later. At least two characters change pose every second. No breathing loops, no trembling, no statues.
- Every key action within 2 frames of its word.
- Write the gag's direction (who does what on which frame) before building it.

**Camera**:
- Never still more than about 1 s; while the action is the show, a slow push.
- Each move is one smooth bell: ease in, one speed peak, ease out. Wide to close, then pull back to reveal the consequence on the key word.
- Never shake the camera. At most a 1-frame +2 % zoom accent on a real impact.
- Joins: clean cuts on the voice, or short 3-6 frame dissolves while both shots keep moving, or a move through the world. No whip-pans with blur, no meme effects.
- Hook: frame 0 is already mid-action, readable at phone size, the protagonist looks at the lens.

**Speed and cost**:
- Lock approved shots; rebuild only what a note changes ("one note = one change"). Cache built scenes.
- Draft at half size (540x960), final at full size. Render each shot to its own file using all cores.
- Test a new character or effect on one figure before a crowd.
- Keep files small and per shot; most of the token cost is re-reading. Before the context gets long, write a handover note in the short's folder and continue from it.

### Step 7 - Checks (run before anyone sees anything)

1. **Still-frame meter**: picture change per 0.5 s window; every window above the reference floor, the first 3 s above the median.
2. **Smooth camera**: one bell per move, no shakes, no sudden zooms, never dead.
3. **Collisions**: nothing floats or passes through anything; feet planted; held things are held.
4. **Contact sheet**: one frame every 0.5 s on one page. Look for cut-off heads, signs or text at the edges, empty frames, repeated frames.
5. **Safe zones**: faces and captions clear of the bottom 15 % and the right edge (Shorts buttons).
6. **Look**: Lab numbers per shot against STYLE.md.
7. **Mute test**: in any 1 s with sound off, you can tell what is happening and what is at stake.

**Reviewer**: a separate review pass (a sub-agent if available) gets only the render, the sheet and the style frame, never the builder's explanations. It names the biggest difference first. Fix one difference at a time, at most two rounds per issue, then move on and log it.

Every new mistake becomes a numbered rule in NOTES.md, and if it can be measured, a new check.

### Step 8 - Sound, captions, colour

- Each sound effect pinned to a frame (about 3 per second at busy moments), from licensed or CC0 libraries. One music track far under the voice.
- Captions from `words.json`, 1-3 words at a time, our font, middle-lower third, always on.
- Grade: contrast up, saturation about x1.3, warm, shadows without blue. Apply the brand LUT; never fit a LUT to one frame.
- Mux: `ffmpeg -i video.mp4 -i mix.wav -map 0:v:0 -map 1:a:0 -c:v libx264 -crf 18 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart final.mp4`, loudness -14 LUFS.

### Step 9 - Gate

Fill GATE.md with evidence (a number, a crop or a strip) in every row. One failed row = not delivered; fix or report it.

| # | Check | Evidence |
|---|---|---|
| 1 | Every narration fact has two sources; invented parts listed | SCRIPT.md |
| 2 | One-sentence summary differs from the last 10 | channel_log.md |
| 3 | Frame 0 mid-action, readable at phone size | frame 0 |
| 4 | Hook line states the strange act with a number or object | script line 1 |
| 5 | Every key action within 2 f of its word | offsets |
| 6 | Everything said is seen | sheet vs contact sheet |
| 7 | Still-frame meter: 0 fails | output |
| 8 | Smooth camera: pass | output |
| 9 | Collisions: none | output |
| 10 | No cut-off heads, signs or text | contact sheet |
| 11 | Safe zones clear | measured |
| 12 | Look within STYLE.md ranges | Lab numbers |
| 13 | Characters on brand (host, outline, shine, faces) | crops |
| 14 | Mute test passes | note |
| 15 | Captions match words, on screen 1-3 words | strip |
| 16 | Loudness -14 LUFS, voice clear over music | measured |
| 17 | 1080x1920, 30 fps, length in range | ffprobe |
| 18 | Ending lands on the last word (or loops) | last 2 s |
| 19 | Nothing in it belongs to another channel | note |
| 20 | Watched start to end at phone size | note |

### Step 10 - Package

Write `metadata.json`:
```json
{
  "title": "",
  "description": "",
  "tags": [],
  "hashtags": [],
  "category_id": "27",
  "made_for_kids": false,
  "contains_synthetic_media": false,
  "language": "en",
  "pinned_comment": "",
  "sources": []
}
```
- **Title**: 3-7 words that open a question and never answer it ("Why He Made His Plane Leak", "The Bug That Sank a Rocket"). Write 5 options, pick one, keep the rest in REPORT.md.
- **Description**: two lines of story tease, then "Sources:" with the links from SCRIPT.md, then 3-5 hashtags. Say what was invented ("Dialogue dramatized").
- **contains_synthetic_media**: true only if the short shows realistic people, places or events that could be mistaken for real footage, or a realistic synthetic voice of a real person. A stylized cartoon with an AI narrator is normally false. When unsure, set true and say why in REPORT.md.
- **made_for_kids**: false unless the user says the channel is for children.
- **Thumbnail**: export the most readable frame as `thumb.png`.
- **Pinned comment**: one question that invites a reply, or "Which story next?" with two options for series.
- Add the summary line to `channel_log.md`.

### Step 11 - Report

REPORT.md and your reply: where the file is, its length, title, what still loses to the targets (honestly), anything you couldn't verify, and cost (credits, time). Never say it will go viral.

## Speed without losing quality

Tokens buy parallel work, not faster rendering. Use them like this, and keep every check:
- **Parallel shots**: after the sheet is locked, give each shot (or scene) to its own sub-agent with the sheet row, STYLE.md, the style frame and NOTES.md. The builder then joins the shots and runs the checks on the whole film.
- **Reviewer in parallel**: the reviewer looks at finished shots while later shots are still building.
- **Reuse the kit**: host, cast, sets, props, lights, sound kit and LUT come from `brand/`. A short builds only what is new in its story. Add each new reusable prop back to `brand/world/`.
- **Draft small, finish once**: half-size drafts until the gate rows that depend on the look pass, then one full-size render per shot.
- **Render slots**: wrap every render as `python scripts/render_slot.py -- <command>` so parallel sessions share the CPU/GPU instead of fighting over it.
- **Read less**: per-shot files, a short handover note, no re-reading of big files you already summarized.
Never trade a gate row for speed. If time is short, make fewer shorts, not worse ones.

## Batch mode

Input: a list in the message, or `stories.txt` with one story per block separated by `---`.
- Build the brand pack first if missing. Then make each story in turn, each in its own `shorts/NNN-slug/` folder, versioned.
- Don't stop between stories. If a story hits a "When to ask" case, skip it, note why in `batch_report.md`, and go on.
- If a short fails the gate after two fix rounds on the same issue, mark it FAILED with the reason and go on.
- Rule 6 applies across the batch: no two shorts with the same storyline; vary sets, angles and hooks.
- End with `batch_report.md`: one row per story (folder, status, title, length, failed rows, cost).
- Suggest a calm schedule (about one short a day). A burst of near-identical uploads is what review systems flag.

## Factory mode

`scripts/factory.py` runs the channel 24/7 on the user's PC. He starts it; it starts one Claude Code session per idea (5 at a time by default) with a prompt that names the idea and the folder.
When you are such a session:
- Ask nothing. If a "When to ask" case applies, write `SKIPPED.md` with the reason and stop.
- Make the short exactly as above, same gate. If one issue fails two fix rounds, write FAILED at the top of GATE.md with the reason and stop.
- Use the speed rules above (sub-agents per shot, render slots, reuse the kit).
- Check the one-sentence summary against every line in `channel_log.md`.
- Never upload, schedule or edit `factory_state.json`; the factory does that after your gate passes.
- If the prompt has notes from an earlier try or from the owner, add them to NOTES.md first and continue from the files already in the folder.

The factory itself (not you):
- reads ideas from a PDF or text file into `factory_state.json`, and resumes from it after a crash, a reboot or a Claude usage limit;
- in `approve` mode (default) waits until the user watches a passed short and runs `python scripts/factory.py approve shorts/NNN`, then uploads it private with the next free publish time;
- in `auto` mode uploads each passed short private with a publish time at least `min_review_hours` (default 24) ahead, so he can watch it in YouTube Studio and pull it before it goes live;
- uses at most one short per publish time (default 3 a day), and writes `factory_report.md` with what goes public next.

## Upload (private only)

`scripts/upload_private.py` uploads a finished folder to the user's own channel with the YouTube Data API v3 and his own OAuth client.
- It always uploads as **private** with title, description, tags, category, made-for-kids and the synthetic-media flag from `metadata.json`.
- It never sets a video public or unlisted.
- `--publish-at` (scheduled publishing) works only if the folder has `APPROVED.txt` with the SHA-256 of `final.mp4` (made by `factory.py approve`), so only a file he watched can go live. The one exception is the factory's `auto` mode, which the user turns on himself in `shorts.config.json`: it schedules at least `min_review_hours` ahead so he can still pull a short.
- Never ask for or store his password. The first run opens a Google sign-in in his own browser; the token is saved in `token.json` next to the script. Never commit `client_secrets.json` or `token.json`.

## Engines

- **A, three.js + Remotion (default)**: fast, free, good light with real lamps.
- **B, Blender (headless, optional)**: same direction file, real bounced light and reflections; about 0.6-1 s per frame at 540x960 and 2-3 s at full size on a mid-range GPU. Use for hero shots.
- **C, pixel (optional)**: render at 270x480 and scale up with nearest-neighbour for an 8-bit look.

## Look targets (starting points; re-measure your own references)

- Brightness: median L >= 52, darkest 5 % at L 3-18, brightest 5 % L >= 88; 2-5 % of pixels as highlights (shine).
- Colour: chroma p90 >= 52; warm interiors b* about +16; shadows b* about -2, never below -10.
- Lamps: core L >= 85, halo, warm pool on the floor.
- Camera: dead rest under 13 frames; moves 22-74 frames long with one speed peak.
- Motion per 0.5 s window: above about 4 (floor) and about 12 (median) in the hook, on a 0-100 change scale.

## Channel safety (monetization)

YouTube's "inauthentic content" policy (renamed in July 2025) refuses pay for content that looks templated or mass-produced: the same situation with the same outcome again and again, or no clear story arc. A series with the same characters is fine when each episode has its own story. So: a formula (title pattern, host, look) is fine; a template (the same story re-skinned) is not. Keep proof of the process (scripts, project files, voice takes), write an About section that says who makes the channel and how, never re-upload across channels, and add a second income stream later.

## Credits

Built from: mromidev/claude-animated-shorts (MIT) and Mr omi's tutorial; the user's Higgsfield Code Video Pipeline V2 file; WinkLore's ricksclips-style-shorts (MIT) method, gate and measured numbers; Beerwerd's ricks-clips-checker method (measure, then judge by eye; never one closeness score); tutorials by AI Man, Version Six, Caffeinated Blogger, mr miro, Alex AI Studio, Mr Quad, Lumenstick Studio, Dheeraj Mehra, Ben Explains, NextStepYT and AI with CB. All summarized in our own words.
