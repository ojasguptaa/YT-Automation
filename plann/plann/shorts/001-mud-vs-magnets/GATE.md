# Gate: 001 Mud vs magnets

Measured on the delivered file, `final.mp4` (same bytes as `v6/final.mp4`), 24 December 2026.

**Result: 18 pass, 1 fail (row 1), 1 partial (row 20).**

| # | Check | Result | Evidence |
|---|---|---|---|
| 1 | Two sources per fact, invented parts listed | **FAIL, reported** | 7 of 8 claims have two sources ([SCRIPT.md](SCRIPT.md)). Cleaning first, the dough, the freezing and the white paint rest on one: the Soviet instructions of 28 December 1943. The two sources for "tanks carried mud" are separate wartime documents on the same website. Invented parts are listed |
| 2 | Summary differs from the last 10 | pass | First entry in `channel_log.md`, so nothing to compare with |
| 3 | Frame 0 mid-action, readable at phone size | pass | Water in the air, mud on the turret, Boris looks at the lens (`v6/watch.png`, first frame) |
| 4 | Hook states the strange act with a number or object | pass | "Winter, 1943. A Soviet crew scrubs their tank clean, then smears it with mud." |
| 5 | Key actions within 2 frames of the word | pass | 19 of 20 by meter, most at 0 (`v6/sync.txt`). The meter puts "mud" at +5 because the flying debris changes more pixels than the hit. The strip `v6/hit2.png` shows the armour turn brown on frame 170, the word's own frame |
| 6 | Everything said is seen | pass | `SHEET.md` against `v6/contact/`, 27 shots |
| 7 | Still-frame meter | pass | No half-second window under 4 (lowest 4.86). Hook median 12.0, rest of the film 10.6 |
| 8 | Smooth camera | pass | No shot has more than one speed peak, longest dead rest 0 frames (`v6/geom.txt`) |
| 9 | Collisions | pass | No cards touch and no foot goes below the floor on any of 1,579 frames. Hands cross a face for 2-3 frames in shots 8, 19 and 22 |
| 10 | No cut-off heads, signs or text | pass | Only Otto's head leaves the frame, as he runs away in shot 9 |
| 11 | Safe zones | pass | Two brief crossings: Vanya 1 frame under the buttons (shot 20), the host 3-4 frames low as he pops up (shot 21) |
| 12 | Look within STYLE.md | pass for the film | Median L 57.5, dark 11.2, bright 89.9, chroma 59.8, warmth 16.1, shadow b 0.5. On their own, the two night shots and shot 22 have bluer shadows than the target |
| 13 | Characters on brand | pass | `v5/big1.png` to `big3.png` |
| 14 | Mute test | pass, own judgement | The five shots that failed the outside review (3, 12, 14, 18, 24) were restaged. The reviewer has not seen the new version |
| 15 | Captions match, 1-3 words | pass | 66 captions, same words as the script, at most 3 words, shortest 8 frames |
| 16 | -14 LUFS, voice clear | pass by meter | -14.2 LUFS, peak -1.6 dBTP. The voice is above the effects on all 143 words, median 17 dB; 10 words have less than 6 dB |
| 17 | Format and length | pass | 1080x1920, 30 fps, H.264 + AAC, 1,579 frames, 52.6 s |
| 18 | Ending lands on the last word | pass | Three cups go up on "night", the camera pulls back to the tank under the moon |
| 19 | Nothing from another channel | pass | Characters, sets, effects and music are made in code here. Font: Grandstander, SIL Open Font License |
| 20 | Watched start to end at phone size | **partial** | Seen as pictures, three a second from start to end (`v6/watch.png`). Not watched as playing video, and the sound was only measured, not heard |
