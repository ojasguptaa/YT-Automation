# Handover: WW2 Shorts, night of 24 December 2026

Working folder: this one. One folder per Short under `shorts/NNN-name/` (NNN = the idea's number in the first PDF). No uploading or publishing until the person says so.

## Where things stand
See `shorts/*/final.mp4` for finished videos and each folder's REPORT.md. `batch_report.md` lists ideas that were skipped and why.

## How one Short is made
1. Check the idea's facts in at least two sources. Skip or correct it if they do not hold.
2. Write `script.txt` (150 to 168 words, one short paragraph per line), then make the voice with the tools/voice.mjs step and align it.
3. Write `shots.js` (one entry per shot, every action pinned to a word with `w(index)`), `sound.mjs`, `hits.json`. Copy the header from `shorts/012-foil-strips/shots.js`. Characters, sets and props are in `brand/`.
4. `bash tools/look3.sh <short> <short>/v1` solves the framing and makes contact sheets of stills (la/all.png, lb/all.png). Look at them and fix.
5. `bash tools/one_draft.sh <short> <short>/v1` makes a half-size draft and runs every check.
6. `bash tools/finish.sh <short> <short>/v2` renders at full size (about 3 minutes), re-checks and writes `final.mp4`.
7. Write the package: metadata.json (title, description, hashtags, tags), SCRIPT.md, SHEET.md, NOTES.md, GATE.md, REPORT.md, thumb.png, and a line in channel_log.md.

## Faster way to finish several Shorts
- `tools/queue.txt` holds one folder per line. A line may end with scene numbers (`shorts/049-carrots 9,12`) to redraw only those. `bash tools/queue2.sh` takes them in order and picks up lines added later: framing, full render, all checks, upload text (`tools/package.py`, from `pack.json`) and `preview.mp4`. About 15 minutes each.
- `bash tools/reshot.sh <short> <short>/v2 <shot numbers>` redraws single shots of a finished film.
- Cover pictures: `python tools/thumb_sheet.py work/th <short>` shows eight frames, `bash tools/thumbs.sh <short>:<frame>` saves `thumb.png`.
- Sound under words: after `node tools/mix.mjs <short> <short>/audio/mix`, run `python tools/duck.py <short>`. It writes `audio/duck.json`, and the render's own mix then dips effects under words they would cover. `bash tools/resound.sh <short>` does this for a finished film without drawing it again.
- `bash tools/checks.sh <short>` prints every check of a finished film. Then look at `v2/c/page_1..3.png`.
- `bash tools/save.sh "<message>"` saves scripts and text (no videos, no secrets) to the public GitHub repo, branch `claude/overnight-shorts`.
- Framing (`fit.json`) goes stale when a character's walk changes. Run `bash tools/refit.sh <short> <version folder>`; both arguments are needed.
- Rendering uses the RTX 4060 through a change in `engine/node_modules/@remotion/renderer/dist/open-browser.js`. The original is `engine/open-browser.original.js`. Reinstalling node_modules removes the change and rendering goes back to the slow Intel chip.

- `python tools/gallery.py` writes `WATCH_ALL.html`: one page to play every finished Short, with its title, description, tags and weaker facts. Run it again after each new film.
- Newest props: props17.js (propellers, jet, snail), props18.js (tree log, tank with a log, mud), props19.js (sandbag tank, big sandbag, rocket, elephant, umbrella). props20.js (deck wires, tail hook, biplane, bike tubes, deck fence). `patton`, `ely` and `elyc` are in chars.js.
- Numbers such as 170 come back from Whisper as one word, so a caption can last 0 frames. `refine_words.mjs` now shares the time out. After every voice run, `python tools/captions.py <short>` must say the shortest caption is at least 5 frames.

## Rules
Never open or commit `scripts/client_secrets.json` or any token. Do not spend money. One render at a time.

## Many Shorts at once
Each maker writes only in its own short folder and its own `brand/world/propsNN.js`, imported directly in `shots.js`. Wrap heavy steps in `bash tools/turn.sh voice ...` or `bash tools/turn.sh look ...`. Memory is the limit on this PC (16 GB with the user's own apps open): one voice and one drawing job at a time is faster than two of each. A slot folder left in `work/turn/` keeps that slot closed.

`tools/pack.mjs` packs a film for drawing with esbuild (12 seconds and little memory). The old way needed minutes when memory was full. Set `SHORT_PACK=webpack` to use the old way. After an update of Remotion, `engine/page.html` must be made again from a webpack bundle.

## State on 25 Dec 2026, about 16:00 (usage limit reached here)
- Finished: 40 Shorts in WATCH_ALL.html, the last one is 100-bread-army.
- Rendering or waiting in tools/queue.txt, all pictures checked: 060, 042, 015, 066, 075, 050, 026. queue2.sh stops when the queue is empty; restart it with `bash tools/turn.sh look bash tools/queue2.sh`.
- After each render: checks.sh, thumbs.sh (cover frames: 060 45, 042 100, 015 122, 066 53, 026 94; 075 and 050 not chosen yet), look at the cover, gallery.py, save.sh.
- 041-disney-gun (replaces idea 41): first pictures viewed, faults fixed, second pictures in v2 still to be viewed, then queue.
- 086-toggle-rope (replaces idea 86): first pictures in v1 not viewed yet, then fix and queue.
- 075 replaces the soap pistol idea, 050 is the tea burner. New props: props34 to props37.
- Ideas still open: 52, 71, 68, 92, 39, 70, 6, 33. Weak: 84.
- Nothing uploaded.
