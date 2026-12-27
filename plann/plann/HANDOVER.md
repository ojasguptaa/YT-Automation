# Where things are (since 27 December 2026)

`shorts`, `engine` and `work` really live in `D:\WW2-shorts\`; the names here on C are links to them, so every old path keeps working. Never delete those links' targets, or `D:\WW2-shorts-work` (older drawing folders). `scripts`, `tools`, `brand`, the ideas and these notes stay on C (a few MB). In bash use `find shorts/` with the slash. work/movework.ps1 is not needed any more.

# PAUSED 27 December 2026, 1:30 PM IST

The user asked to stop rendering because they want to try something else. **Do not start the queue, voices or scenes again until they ask.** Uploading is separate and carries on.

- Second PDF (101-200) complete. Third PDF (201-300): 201-212 finished and published. 164 Shorts in WATCH_ALL.html.
- 213-parachute-dog: final.mp4 done, checks 29 of 34 within 2 frames, picture sheet viewed and good. Only needs `tools/publish.sh "Parachute dog finished" shorts/213-parachute-dog:103`.
- 214-sun-clock-truck: was half drawn when stopped, first in tools/queue.txt, must be drawn from the start.
- 215-274: scenes, sound and texts ready, all in tools/queue.txt.
- 275-280: scenes and texts ready. Sound packing not done: `bash work/pp.sh work/mk261.py 275-general-no-pants 276-volcano-bombers 277-one-boot 278-tin-can-charge 279-bitten-tongue 280-sleepy-noses`, which also queues them.
- 281-300: scripts written (work/scr281.py). Voices done for 281-283; 284 was cut off, redo 284-300 with work/voices.sh. No scenes yet, no work/mk281.py yet.
- To restart drawing: `bash tools/turn.sh look bash tools/queue2.sh`, with `python tools/fullspeed.py 1200` beside it. If they crashed, first `rmdir` leftover folders in work/turn.
- New scene files start with work/lib261.py (example: work/w278.py). Run work/hitcheck.py on every new mk file and work/men.py on every new w file.
- Drawing work folders of finished films live in D:\WW2-shorts-work, linked from shorts/X/v1 and so on. Do not remove that folder. work/movework.ps1 moves more.

# Handover: WW2 Shorts, night of 24 December 2026

Working folder: this one. One folder per Short under `shorts/NNN-name/` (NNN = the idea number, `episode` in ideas.json: 1 to 100 first PDF, 101 to 200 second PDF). The owner chose automatic scheduling, three a day (13:00, 17:00, 20:30 India time), on 25 December. `python scripts/schedule.py --go` puts finished Shorts into the next free times. YouTube takes about 10 uploads a day, so a "STOPPED ... uploadLimitExceeded" is normal until about 30 December. Do not change final.mp4 or metadata.json of a Short that has uploaded.json.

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

## State on 25 Dec 2026, evening
- The first PDF is at its end: every idea is made, changed into a true story, or skipped with a reason in `batch_report.md`.
- The first PDF gave 51 Shorts, all finished. Second PDF in work: 111, 112, 113, 119, 137, 162, 178. queue2.sh stops when the queue is empty; restart it with `bash tools/turn.sh look bash tools/queue2.sh`.
- After each render: checks.sh, thumbs.sh, look at the cover, gallery.py, save.sh.
- New props: props34 to props41 (40: rats, boiler, clicker, sack dummy; 41: pigeon, folding fighter, rooftop town, brick wall that opens). `cellRoom` in props28.js now also has kinds `clinic` (green ward) and `labo` (yellow laboratory).
- Next: the second PDF, `part 2` in ideas.json, starting with checking which ideas hold up.
- Uploads: `python scripts/schedule.py --list` shows what YouTube has. Another thread runs it each evening.

## State, 26 Dec, about 3:25 AM IST (stopped by the usage limit)
- Second PDF: 34 films finished and in WATCH_ALL.html (newest 159). 85 in the list in total.
- Render queue (`tools/queue.txt`, run by `bash tools/turn.sh look bash tools/queue2.sh`) keeps going by itself: 131, 130, 196, 107, 110, 124, 125, 143, 180, 166, 168, 183, 189, 132, 117, 161, 122, 121, 102, 109, 123, 128, 148, 156, 163, 172, 181. Do not start a second one while it runs. All 27 already have sound and texts.
- For each rendered film: `bash tools/checks.sh shorts/X`, `python tools/thumb_sheet.py work/thNNN shorts/X`, look at the sheet, then `bash tools/publish.sh "message" shorts/X:<cover frame>`. For 143 look at the signs FOG!, NO GROUND!, LEFT, RIGHT. 172 and 181 had small sign changes after their last pictures, so look at them again.
- Next eleven films: scripts are written (`work/mkscripts11.py`), voices are being recorded (check that each has `audio/words.json`): 104-toilet-submarine, 199-ghost-blimp, 198-rocket-wheel, 150-whisky-island, 133-lost-glasses, 144-sword-commando, 173-tractor-tank, 174-piano-torpedo, 146-secret-door, 134-elephant-stairs, 190-ice-road. Their models are in `brand/world/props51.js`, NOT yet compiled or looked at. Scenes (`work/wNNN.py` with `work/head2.py`), sound and texts (`work/mkNNN.py`, like `work/mk156.py`) are still to do.
- Sources for the eleven: 104 uboat.net U-1206, Wikipedia U-1206 (who used the toilet is disputed, 4 men died). 199 historynet.com ghost-blimp-mystery-l-8, sfmuseum.org blimp, Wikipedia L-8. 198 Wikipedia Panjandrum, amusingplanet, allthatsinteresting (the dog is only there). 150 Wikipedia SS Politician, Historic Environment Scotland blog. 133 Wikipedia Norwegian heavy water sabotage (glasses only there), ahf.nuclearmuseum.org. 144 Wikipedia Jack Churchill, historynet, historic-uk (briefcase only there; the bow kill is doubtful and left out). 173 Wikipedia Bob Semple tank, amusingplanet. 174 patent US2292387 (88 channels), National Archives Prologue blog, Wikipedia Hedy Lamarr. 146 Wikipedia Olterra, regiamarina.net, Gibraltar heritage ministry (men died on both sides). 134 National Geographic and NPR on Elephant Company (53 elephants, 64 women and children, 270 feet), Time 1950 for the year 1944. 190 Wikipedia Road of Life, historynet ice road, gw2ru (ice waves, white angels).
- Still to do as well: part 2 of `batch_report.md` with the changed ideas (number in the PDF against the story that was made).
