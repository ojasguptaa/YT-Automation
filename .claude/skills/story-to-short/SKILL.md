---
name: story-to-short
description: Turn one WW2 idea into a finished vertical animated Short (1080x1920, 30 fps, 45-60 s) - research and fact check, script, voice, shot sheet, 2D-card characters in a lit 3D world, sound, captions, measured checks, independent review, then title, description, hashtags and tags. Also the rulebook for the sessions scripts/factory.py starts, one stage each. Use when asked to make, fix, review or package a Short. Never uploads or publishes.
---

# Story to Short

The user gives you a story (one line is enough). You hand back a folder with a finished `final.mp4`, its title, description, hashtags and a QA report. You do every step yourself and ask nothing, except in the few cases listed under "When to ask". A Short is not done until you have looked at the real rendered file and it passed the gate.

Nothing here promises views. The skill makes the work good and checks it; the audience decides the rest.

## Entry points

- `Make a short: <story or topic>` - one short, everything below.
- `Fix <folder>: <note>` - add the note to NOTES.md, change only what the note touches, re-run the gate.
- `Factory mode` - `scripts/factory.py` started you for one stage of one episode (see Factory mode).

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

These live in `shorts.config.json`. Passwords and API keys never go in it; keys live in environment variables.

## Hard rules

1. **Never publish.** You never upload, schedule, post or comment yourself. Uploads happen only through `scripts/factory.py`, which uploads private and schedules only as the config allows.
2. **Our own film.** Study other channels to measure HOW they work (numbers, timing, light). Never copy their characters, scripts, shots, gags, audio, captions font, logo, or name them in our files. Every short uses our brand pack and our own story.
3. **True means sourced.** Every claim in the narration has sources from two independent sites, listed in SCRIPT.md and story.json. A detail that only one good source carries may stay if the narration says whose word it is ("a 1943 Soviet manual told crews to..."). Disputed or legendary claims are said as such ("the story goes..."). Invented parts (names, dialogue, a joke) are listed as invented, and the core claim is never invented.
4. **Look at the real file.** Never say a shot passed, looks right or is fixed unless you rendered it and inspected frames from the actual file. A passing number is not an approval.
5. **Never satisfy a number with fake motion.** If a check fails, fix the cause (acting, light, staging), never shakes, zoom hits or noise.
6. **No mass production.** Each short must have its own storyline. Before writing, compare a one-sentence summary with every summary in `channel_log.md`; if it sounds the same, change the story, not the title.
7. **Spend nothing over budget.** Check credits and estimate cost before any paid generation. Over budget: use the free fallback and say so.
8. **Reproducible.** Every frame is a function of the frame number. Seeded randomness only (`hash()`, never `Math.random()`). Renders are versioned (`v1`, `v2` ...), never overwritten.
9. **Run nothing you downloaded** from someone else's kit, and install nothing outside well-known packages from their official registries without the user's yes.
10. **WW2 is about real people who died.** The WW2 rules below beat every style rule.

## WW2 rules

- **The idea is a claim to test.** The scripts in `ideas/` were written without sources, and several are wrong. Find what really happened: who, where, which year, which army. If the claim is false or a legend, make the best true version: correct the country or war, tell it openly as a myth and what is true instead, or tell the closest documented story.
- **Never overstate.** No "every single", "completely", "invisible" or "saved thousands" unless a source says it. Say when historians disagree about whether a trick worked.
- **Don't reuse the ideas' template.** They all run "In WWII... To a civilian it looked like... In reality... Turns out...". Five hundred of those is exactly what YouTube calls mass-produced. Use the hook types in Step 2 and vary them.
- **No glorifying.** Never cheer for Nazi Germany, Imperial Japan or any army's killing. No jokes about deaths, prisoners, camps, massacres or the bombing of civilians. If a story touches them, the tone is plain and respectful, or skip it.
- **Symbols.** No swastikas, SS runes or Nazi salutes, even in the background, thumbnail or a joke. Use the plain Balkenkreuz, national roundels, uniform shapes and colours to show who is who.
- **No blood, wounds or bodies.** Show the danger with reactions, shadows and aftermath. YouTube limits graphic violence.
- **No how-to for weapons.** For explosives, fire bombs and poisons, say what it was and what it did. Leave out ingredients, amounts and steps.
- **Real people** appear by name only for what sources say they did, never with invented quotes.
- **Medicine and survival tricks** are told as history, never as advice.
- **Get the hardware right.** Tank, plane, ship, helmet and uniform must fit the year, army and place. Check against museum or archive photos before drawing.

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
channel_log.md              every story so far (the factory writes it)
shorts/NNN/                 NNN is the episode number
  SCRIPT.md                 script, word budget, sources, true vs invented
  SHEET.md                  one row per shot, keyed to words
  NOTES.md                  numbered list of every note ever given (global notes copied in)
  audio/voice.wav, words.json
  v1/ v2/ ...               renders, contact sheets, check outputs
  final.mp4, thumb.png
  story.json                summary, claims with sources, narration
  metadata.json             title, description, hashtags, tags, YouTube settings
  REVIEW.json               the independent review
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
- Search YouTube for the core idea. If a big channel already made it, find a different angle.
- Two independent sources per fact (best first: official reports and manuals, national archives, military history offices, museums, books by historians; a blog or listicle never counts alone, and two sites that copy each other are one source). Write them in SCRIPT.md with links. Mark invented elements.
- Write the one-sentence summary and compare it with `channel_log.md` (Hard rule 6).
- Read `results/insights.md` if it exists. Lean towards what viewers watched, but keep testing other shapes.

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
- **Hook types** (put the name in story.json; never the same one three times in a row): `strange-act` ("He drilled 300 holes in his own plane"), `number` (one surprising figure), `mistake` (the order everyone hated), `object` (a thing whose use you can't guess), `person` (one named soldier's problem), `myth` (what everyone believes, and what is true), `stakes` (it fails in 40 seconds unless...).
- The ideas run about 70 words, roughly 25-30 s. A 45-60 s Short needs about 120-165 words. Fill the extra time with who, where, the doubt and the reason it worked, all from sources, never with padding.
- Hinglish: keep tech terms in English, verbs and glue words in Hindi ("Usne apne hi plane mein 300 holes kar diye"), Roman script, write numbers as digits.
- Save SCRIPT.md: script, word count, target length, sources, invented list.

### Step 3 - Voice and word timings

- Use the voice named in `brand/STYLE.md`, so the channel always sounds the same. Only if none is named, pick from `voice_order` and write it there:
  - **Higgsfield** (if its tools are connected): `balance`, `list_voices`, `estimate_audio_cost`, then `generate_audio` only within budget.
  - **ElevenLabs** (user's key in env): a natural storyteller voice.
  - **Google AI Studio TTS** (free tier, user's key in env).
  - **Kokoro** (local, free) as the fallback.
- Remove silences longer than 0.25 s; normalize.
- Kokoro and Whisper run on the graphics card (CUDA). If Whisper runs out of video memory while a render is running, wait for the render slot.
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
- Draft at half size (540x960), final at full size. Render each shot to its own file.
- **This PC (measured on the first Short):** 16 browser tabs used up all the memory, and 4 tabs at full size left 0.07 GB free. Use at most 2 tabs at full size and 4 for half-size drafts, one long-lived browser per shot. The limit is memory, not the graphics card.
- **Use the RTX 4060:** open the browser with hardware WebGL (in Remotion `--gl=angle`; check that the renderer string names the RTX card, not SwiftShader or the built-in Intel/AMD graphics). Encode drafts and shots with `h264_nvenc`. Blender, if used, renders with Cycles OptiX or EEVEE on the card.
- Keep cache and render paths short: Windows refuses paths over 260 characters.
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
- Mux: `ffmpeg -i video.mp4 -i mix.wav -map 0:v:0 -map 1:a:0 -c:v libx264 -preset slow -crf 16 -pix_fmt yuv420p -c:a aac -b:a 256k -movflags +faststart final.mp4` (file size doesn't matter; YouTube compresses it again), loudness -14 LUFS.

### Step 9 - Gate

Fill GATE.md with evidence (a number, a crop or a strip) in every row, and PASS or FAIL. One failed row = not delivered; fix it. The word FAIL anywhere in the file stops the Short.

| # | Check | Evidence |
|---|---|---|
| 1 | Every narration fact has two sources; invented parts listed | SCRIPT.md |
| 2 | One-sentence summary differs from every earlier one | channel_log.md |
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
| 20 | Looked through start to end at phone size, 3 frames a second | note |
| 21 | WW2 rules kept: symbols, blood, tone, hardware fits year and army | note |

### Step 10 - Package

Write `metadata.json`:
```json
{
  "title": "",
  "description": "",
  "hashtags": ["#ww2", "#history", ""],
  "tags": [],
  "category_id": "27",
  "made_for_kids": false,
  "contains_synthetic_media": false,
  "language": "en",
  "pinned_comment": "",
  "title_options": []
}
```
- **Title**: under 50 characters if it can be, 70 at most. Name the thing people search for (Sherman, U-boat, Spitfire, D-Day) near the front and leave one question open: "Why They Covered Clean Tanks in Mud". It must be true to the film: no "you won't believe", no all capitals, no hashtags. Write 5 in different shapes, pick one, and keep the others in `title_options`.
- **Description**: line 1 says in plain words what the Short is about, with the main search words (army, machine, place, year), because it is what search shows. Line 2 adds one detail that isn't in the film. Then "Sources:" with the links from story.json, then "Animated retelling. Dialogue is dramatized." if it is.
- **Hashtags**: 3 to 5: `#ww2`, `#history`, then the most specific real ones (`#shermantank`, `#dday`). Never a trending tag that has nothing to do with the film.
- **Tags**: 8 to 15 phrases someone would type, including common misspellings and other names ("panzer", "world war 2", "wwii"), under 500 characters together. They matter little; don't spend time here.
- **contains_synthetic_media**: false for our clearly animated look with a narrator. True if anything could pass for real footage, or a real person's voice is imitated.
- **made_for_kids**: false.
- **Pinned comment**: one question worth answering. The YouTube API can't pin, so it is kept for the owner.

### Step 11 - Report

REPORT.md and your reply: where the file is, its length, title, what still loses to the targets (honestly), anything you couldn't verify, and cost (credits, time). Never say it will go viral.

## Speed without losing quality

Tokens buy parallel work, not faster rendering. Use them like this, and keep every check:
- **Parallel shots**: after the sheet is locked, give each shot (or scene) to its own sub-agent with the sheet row, STYLE.md, the style frame and NOTES.md. The builder then joins the shots and runs the checks on the whole film.
- **Reviewer in parallel**: the reviewer looks at finished shots while later shots are still building.
- **Reuse the kit**: host, cast, sets, props, lights, sound kit and LUT come from `brand/`. A short builds only what is new in its story. Add each new reusable prop back to `brand/world/`.
- **Draft small, finish once**: half-size drafts until the gate rows that depend on the look pass, then one full-size render per shot.
- **Render slots**: wrap every render as `python scripts/render_slot.py -- <command>` so sessions take turns.
- **Read less**: per-shot files, a short handover note, no re-reading of big files you already summarized.
Never trade a gate row for speed. If time is short, make fewer shorts, not worse ones.

## Factory mode

`scripts/factory.py` starts a new session for each stage of an episode. Each one reads what the last left in `shorts/NNN/`, does its own stage and stops. The factory then runs `scripts/check_short.py`; if it finds a problem, the stage runs again with that note.

- Ask nothing. Do only your stage. Never upload, and never change the queue, `scripts/` or the settings.
- If notes from an earlier try or the owner come with the prompt, copy them into NOTES.md and act on them first.
- Files from earlier tries are in `history/`; finished shots are in `v1/`, `v2/`... Reuse them.
- Wrap every render: `python scripts/render_slot.py -- <command>`.

**story** (Steps 1-2). Leaves SCRIPT.md and `story.json`:
```json
{
  "verdict": "make",
  "skip_reason": "",
  "working_title": "",
  "summary": "one sentence: who did what, and why it worked",
  "topic": "tanks | aircraft | ships | submarines | infantry | spies | deception | medicine | logistics | engineering | home front",
  "hook_type": "strange-act",
  "changed_from_idea": "what the idea had wrong, or empty",
  "narration": "the exact words to be spoken",
  "claims": [
    {"text": "", "core": true, "kind": "sourced", "sources": ["https://...", "https://..."]},
    {"text": "", "core": false, "kind": "attributed", "said_as": "a 1943 Soviet manual told crews", "sources": ["https://..."]},
    {"text": "", "core": false, "kind": "invented", "sources": []}
  ]
}
```
Open every link you list and check the page says what you claim. Use `"verdict": "skip"` only when no true version exists that is worth telling, it would repeat an earlier story, or the WW2 rules rule it out. Every idea in the part should become a Short if it honestly can.

**build** (Steps 0, 3-9). Leaves final.mp4, thumb.png, SHEET.md, NOTES.md, GATE.md. If the reviewer sent it back, fix exactly the listed faults and re-render only those shots.

**review**. You see the film for the first time. Extract frames (3 a second, plus full-size frames wherever something looks off), read the sheet and the script, measure the sound. Look for what the maker stopped seeing: things floating or sunk into each other, wrong hands, a clue shown too late, text cut off or behind the Shorts buttons, dead or repeated seconds, a hook that needs sound to work, hardware that doesn't fit the year, a picture that claims more than the narration, any WW2 rule broken. Leaves `REVIEW.json`:
```json
{"video_sha256": "", "verdict": "pass", "issues": [{"where": "shot 7, 14.2 s", "problem": "", "fix": ""}], "strengths": ""}
```
`fix` when a viewer would notice or a rule is broken; list the worst first, 8 at most. Small things a viewer won't notice go in `issues` with `pass`. Get the hash with `python -c "import hashlib,sys;print(hashlib.sha256(open(sys.argv[1],'rb').read()).hexdigest())" <file>`.

**package** (Step 10). Leaves metadata.json.

Once packaged, a Short waits for the owner to watch it (`schedule_mode: "approve"`) or is scheduled a day ahead (`"auto"`). The factory finishes every episode of a part before it opens the next.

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
