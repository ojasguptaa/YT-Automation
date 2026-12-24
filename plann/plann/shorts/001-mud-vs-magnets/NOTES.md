# Notes

1. Story source: use what the last chat verified (user, 24 December 2026). That is the Soviet clay story, not Shermans.
2. Keep the script wording approved in that chat.
3. Do not say the clay was proven in combat. "Supposed to fall right off" stays.
4. No emblems or insignia on German uniforms or vehicles.
5. The camera moves before characters are posed in every shot. Cards aim at the lens, so the old order hid them.
6. Raised arms must not cross faces: elbows go out and down.
7. Lamps near characters stay dim enough that coat colours survive (the host's marigold went cream in the first stills).
8. Captions sit at 68-75 % of the height. Keep faces above 66 %.
9. Every head must stay inside 2.5-88.5 % of the width. Measured on all frames by `tools/geom.py`; the framing numbers live in `fit.json`.
10. The object a shot is about (the bomb, a label) must also be clear of the edge and of the caption band. The head check does not see objects.
11. Interiors: pale walls lit by their own lamps. Dark wood pulled the film's median brightness to L 38.
12. Night is only for the freeze and the ending. Two more night shots pushed the shadows to b -33.
13. Characters stand clear of the tank. Cards that touch a hull are cut by it (shots 21 and 23 in v3).
14. A held thing stays in the hand on every frame, and a thing that is pulled off stays off (the fuse ball in shot 9).
15. Smoke must also hide the ink lines behind it. Puffs lower the picture's alpha and the ink pass reads it.
16. Water is a ribbon (`water`, `strip` in `fx.js`), never a pile of drops. Drops alone read as snowballs.
17. When two hits land on the same surface, the first must leave some of it clean, or the second one shows nothing.
18. `sync.py` compares colours. In grey, green armour and brown mud look the same and the check picks a later frame.
19. `node tools/mix.mjs <short> <short>/audio/mix`: the second argument is required.
20. Full-size renders use 2 tabs. Four tabs left 0.07 GB of memory free.
