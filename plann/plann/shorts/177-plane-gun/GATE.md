# Gate: 177 The plane gun that shot tanks

Measured on the delivered file, `final.mp4`, 25 December 2026.

**Result: 14 pass, 6 partial or failed.**

| # | Check | Result | Evidence |
|---|---|---|---|
| 1 | Two sources per fact, invented parts listed | pass | Core story in both sources |
| 2 | Summary differs from the last 10 | pass | Compared with `channel_log.md` |
| 3 | Frame 0 mid-action, readable at phone size | pass, own judgement | A huge gun looks at the sky while a plane passes |
| 4 | Hook states the strange act with a number or object | pass | "This giant gun was built to shoot down planes. So why is it aiming at a tank?" |
| 5 | Key actions within 2 frames of the word | partial | 20 of 27 by meter. The others peak 3 to 5 frames after the word |
| 6 | Everything said is seen | pass, own judgement | `SHEET.md` against the contact pages |
| 7 | Still-frame meter | partial | 32 half-second windows under 4 (lowest 1.08). Median 4.76, hook 4.0 |
| 8 | Smooth camera | pass | shots with more than one speed peak or a jump: [(8, np.int64(4), 0.0346)] |
| 9 | Collisions | pass | cards touch: none; foot below floor: none |
| 10 | No cut-off heads, signs or text | partial | side: shot 5 fritz 17f (637-655); shot 5 otto 7f (644-650); top: none |
| 11 | Safe zones | pass | under the buttons: none; under the caption: none; hand over face: shot 5 rom 22f (712-733) |
| 12 | Look within STYLE.md | pass | {'L50': 50.4, 'L5': 10.6, 'L95': 90.6, 'C90': 53.2, 'b': 27.6, 'shadow_b': 2.8} |
| 13 | Characters on brand | pass, own judgement | Same cast library as 001 |
| 14 | Mute test | own judgement only | No outside reviewer has seen it |
| 15 | Captions match, 1-3 words | pass | 79 captions; words per caption {1: 17, 2: 21, 3: 41} ; most words 3 ; same words as script: True ; shortest on screen 10 frames |
| 16 | -14 LUFS, voice clear | partial | -14.1 LUFS, peak -1.5 dBFS. words 182  median 17.9 dB above  / under 6 dB: 8  under 0 dB: 1 |
| 17 | Format and length | pass | 1080x1920, 30 fps, H.264 + AAC, 1840 frames, 61.3 s |
| 18 | Ending lands on the last word | pass, own judgement | The gun finally looks up and a pigeon lands on it |
| 19 | Nothing from another channel | pass | Characters, sets, effects and music are made in code here. Font: Grandstander, SIL Open Font License |
| 20 | Watched start to end at phone size | **partial** | Seen as still pictures only. Not watched as playing video, and the sound was measured, not heard |
