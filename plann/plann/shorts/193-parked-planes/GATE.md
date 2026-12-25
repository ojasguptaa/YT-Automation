# Gate: 193 The planes parked in neat rows

Measured on the delivered file, `final.mp4`, 25 December 2026.

**Result: 15 pass, 5 partial or failed.**

| # | Check | Result | Evidence |
|---|---|---|---|
| 1 | Two sources per fact, invented parts listed | pass | A magazine of the Air and Space Forces and the reference pages agree |
| 2 | Summary differs from the last 10 | pass | Compared with `channel_log.md` |
| 3 | Frame 0 mid-action, readable at phone size | pass, own judgement | Nine small planes with sleepy eyes stand in tight rows |
| 4 | Hook states the strange act with a number or object | pass | "All these planes were parked together to keep them safe. It was a terrible idea." |
| 5 | Key actions within 2 frames of the word | partial | 13 of 25 by meter. The others peak 3 to 5 frames after the word |
| 6 | Everything said is seen | pass, own judgement | `SHEET.md` against the contact pages |
| 7 | Still-frame meter | partial | 38 half-second windows under 4 (lowest 0.99). Median 5.779999999999999, hook 5.925 |
| 8 | Smooth camera | pass | shots with more than one speed peak or a jump: [(10, np.int64(2), 0.027), (11, np.int64(7), 0.0138)] |
| 9 | Collisions | pass | cards touch: none; foot below floor: none |
| 10 | No cut-off heads, signs or text | pass | side: none; top: none |
| 11 | Safe zones | pass | under the buttons: none; under the caption: none; hand over face: none |
| 12 | Look within STYLE.md | pass | {'L50': 54.4, 'L5': 14.1, 'L95': 92.5, 'C90': 55.5, 'b': 32.0, 'shadow_b': 15.5} |
| 13 | Characters on brand | pass, own judgement | Same cast library as 001 |
| 14 | Mute test | own judgement only | No outside reviewer has seen it |
| 15 | Captions match, 1-3 words | pass | 78 captions; words per caption {1: 9, 2: 27, 3: 42} ; most words 3 ; same words as script: True ; shortest on screen 9 frames |
| 16 | -14 LUFS, voice clear | partial | -14.1 LUFS, peak -1.9 dBFS. words 189  median 19.7 dB above  / under 6 dB: 8  under 0 dB: 1 |
| 17 | Format and length | pass | 1080x1920, 30 fps, H.264 + AAC, 1925 frames, 64.2 s |
| 18 | Ending lands on the last word | pass, own judgement | Four locks on the door, and a pigeon sits on the open roof |
| 19 | Nothing from another channel | pass | Characters, sets, effects and music are made in code here. Font: Grandstander, SIL Open Font License |
| 20 | Watched start to end at phone size | **partial** | Seen as still pictures only. Not watched as playing video, and the sound was measured, not heard |
