// [frame, effect, gain, pan]  frames come from the same words the shots use
export const cues = (w, S) => { const c = [], p = (f, k, g = 1, x = 0) => c.push([f, k, g, x]);
p(w(0), 'wind', 0.08); p(w(1) + 5, 'pop', 0.12); p(w(5) + 5, 'jet', 0.1); p(w(8) + 6, 'boom', 0.12); p(w(9) + 6, 'boing', 0.12); p(w(12) + 5, 'whoosh', 0.18);
  p(w(16) + 6, 'chime', 0.14); p(w(20) + 5, 'pop', 0.1); p(w(26) + 13, 'clang', 0.11); p(w(28), 'run', 0.07); p(w(33) + 6, 'thud', 0.14);
  p(w(37) + 5, 'run', 0.08); p(w(40) + 5, 'click', 0.18); p(w(45) + 5, 'flutter', 0.16); p(w(53) + 12, 'sting', 0.1);
  p(w(56) + 4, 'thud', 0.08); p(w(62) + 5, 'jet', 0.16); p(w(68) + 5, 'thud', 0.16); p(w(73) + 6, 'chime', 0.18); p(w(83) + 5, 'wind', 0.14); p(w(85) + 14, 'pop', 0.14);
  p(w(88) + 4, 'thud', 0.08); p(w(93) + 5, 'pop', 0.12); p(w(96) + 5, 'whoosh', 0.14); p(w(99), 'run', 0.07); p(w(101) + 6, 'whoosh', 0.18); p(w(103) + 5, 'flutter', 0.1); p(w(105) + 14, 'chime', 0.14);
  p(w(108), 'jet', 0.08); p(w(113) + 6, 'thud', 0.14); p(w(116) + 5, 'wind', 0.12); p(w(119) + 5, 'clang', 0.12); p(w(123) + 6, 'boom', 0.2); p(w(124) + 8, 'boom', 0.16); p(w(127) + 5, 'flutter', 0.16); p(w(131) + 5, 'flutter', 0.12);
  p(w(134), 'wind', 0.06); p(w(137) + 5, 'boom', 0.1); p(w(141) + 6, 'boing', 0.18); p(w(145) + 5, 'run', 0.08); p(w(148) + 4, 'slap', 0.22); p(w(148) + 9, 'whoosh', 0.18);
  p(w(149), 'flutter', 0.07); p(w(153) + 5, 'crack', 0.2); p(w(157) + 5, 'wind', 0.1); p(w(163) + 5, 'wind', 0.1); p(w(166) + 13, 'chime', 0.1); p(w(170) + 5, 'pop', 0.14); p(w(174) + 5, 'thud', 0.18);
  p(w(180) + 5, 'chime', 0.14); p(w(182) + 5, 'slide', 0.1); p(w(186) + 5, 'thud', 0.12); p(w(194) + 5, 'click', 0.2); p(w(194) + 14, 'sting', 0.1);
  p(w(199) + 5, 'chime', 0.18); p(w(201) + 6, 'sparkle', 0.14); p(w(207), 'run', 0.07); p(w(208) + 5, 'pop', 0.12); p(w(211) + 6, 'chime', 0.18);
  return c; };
const F1 = [69, 0, 72, 69, 77, 0, 72, 0], C1 = [67, 0, 72, 67, 76, 0, 72, 0], B1 = [70, 0, 74, 70, 77, 0, 74, 0], D1 = [62, 0, 0, 65, 0, 0, 69, 0], G1 = [67, 0, 0, 70, 0, 0, 74, 0], A1 = [69, 0, 0, 73, 0, 0, 64, 0];
export const bars = [['Dm', 'march', D1], ['Gm', 'march', G1], ['A', 'march', A1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['A', 'sneak', A1], ['Dm', 'march', D1], ['Gm', 'march', G1], ['Bb', 'light', B1], ['C', 'light', C1], ['F', 'light', F1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['A', 'sneak', A1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['A', 'march', A1], ['Dm', 'march', D1], ['Bb', 'march', B1], ['C', 'march', C1], ['F', 'light', F1], ['C', 'light', C1], ['Bb', 'light', B1], ['C', 'light', C1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['Bb', 'light', B1], ['C', 'light', C1], ['F', 'light', F1], ['Dm', 'sneak', D1], ['F', 'light', F1], ['F', 'end']];
