// [frame, effect, gain, pan]  frames come from the same words the shots use
export const cues = (w, S) => { const c = [], p = (f, k, g = 1, x = 0) => c.push([f, k, g, x]);
p(w(1) + 4, 'pop', 0.08); p(w(5) + 6, 'wind', 0.1); p(w(9), 'run', 0.08); p(w(13) + 12, 'sting', 0.12);
  p(w(18) + 6, 'pop', 0.12); p(w(21) + 6, 'pop', 0.14); p(w(24) + 4, 'zip', 0.12); p(w(30) + 6, 'chime', 0.1); p(w(38) + 6, 'wind', 0.08); p(w(46) + 14, 'chime', 0.13); p(w(50) + 14, 'clink', 0.13); p(w(55) + 6, 'pop', 0.16);
  p(w(59) + 6, 'thud', 0.1); p(w(66) + 5, 'splash', 0.1); p(w(70), 'room', 0.08); p(w(75), 'click', 0.06); p(w(79) + 6, 'knock', 0.12); p(w(87) + 12, 'sting', 0.1);
  p(w(92) + 5, 'wind', 0.08); p(w(96) + 5, 'run', 0.12); p(w(102) + 6, 'chime', 0.16); p(w(106) + 6, 'fizz', 0.14); p(w(109) + 5, 'thud', 0.12); p(w(114) + 6, 'knock', 0.24); p(w(114) + 13, 'knock', 0.16);
  p(w(118), 'run', 0.08); p(w(121) + 5, 'run', 0.12); p(w(127) + 6, 'chime', 0.2); p(w(132) + 5, 'boing', 0.16); p(w(134) + 6, 'pop', 0.16);
  p(w(138) + 4, 'thud', 0.12); p(w(145) + 6, 'pop', 0.14); p(w(148) + 4, 'pop', 0.08); p(w(149) + 5, 'pop', 0.1); p(w(152) + 6, 'pop', 0.12); p(w(156), 'slide', 0.06); p(w(158) + 6, 'sparkle', 0.14);
  p(w(163) + 5, 'wind', 0.1); p(w(166) + 4, 'splash', 0.1); p(w(172) + 5, 'run', 0.16); p(w(178) + 6, 'run', 0.12); p(w(181) + 6, 'thud', 0.2); p(w(184) + 6, 'boing', 0.16);
  p(w(187) + 5, 'whoosh', 0.12); p(w(193) + 6, 'bigclang', 0.14); p(w(197) + 4, 'whoosh', 0.1); p(w(200) + 5, 'pop', 0.14); p(w(205), 'clink', 0.06); p(w(208) + 6, 'sparkle', 0.18);
  return c; };
const F1 = [69, 0, 72, 69, 77, 0, 72, 0], C1 = [67, 0, 72, 67, 76, 0, 72, 0], B1 = [70, 0, 74, 70, 77, 0, 74, 0], D1 = [62, 0, 0, 65, 0, 0, 69, 0], G1 = [67, 0, 0, 70, 0, 0, 74, 0], A1 = [69, 0, 0, 73, 0, 0, 64, 0];
export const bars = [['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['F', 'light', F1], ['C', 'light', C1], ['Bb', 'light', B1], ['C', 'light', C1], ['Dm', 'sneak', D1], ['A', 'sneak', A1], ['F', 'light', F1], ['Bb', 'light', B1], ['C', 'light', C1], ['Dm', 'march', D1], ['Gm', 'march', G1], ['A', 'march', A1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['Bb', 'light', B1], ['C', 'light', C1], ['F', 'light', F1], ['C', 'light', C1], ['Dm', 'sneak', D1], ['A', 'sneak', A1], ['F', 'march', F1], ['Bb', 'march', B1], ['C', 'march', C1], ['F', 'march', F1], ['Bb', 'light', B1], ['C', 'light', C1], ['Dm', 'sneak', D1], ['C', 'light', C1], ['F', 'light', F1], ['F', 'end']];
