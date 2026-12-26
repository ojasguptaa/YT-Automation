// [frame, effect, gain, pan]  frames come from the same words the shots use
export const cues = (w, S) => { const c = [], p = (f, k, g = 1, x = 0) => c.push([f, k, g, x]);
p(w(1), 'crack', 0.08); p(w(3) + 5, 'boing', 0.16); p(w(4) + 8, 'boing', 0.1); p(w(7), 'pop', 0.08); p(w(11) + 6, 'pour', 0.18);
  p(w(14) + 6, 'thud', 0.12); p(w(19) + 5, 'clang', 0.12); p(w(22), 'scrub', 0.06); p(w(24) + 6, 'thud', 0.16); p(w(30) + 6, 'chime', 0.12); p(w(35) + 6, 'click', 0.18); p(w(38) + 5, 'thud', 0.14);
  p(w(43) + 5, 'whoosh', 0.14); p(w(46) + 6, 'thud', 0.16); p(w(51) + 6, 'room', 0.08); p(w(56) + 12, 'sting', 0.1); p(w(58) + 5, 'poof', 0.14); p(w(64) + 5, 'pop', 0.12); p(w(72) + 6, 'chime', 0.16); p(w(75) + 5, 'thud', 0.14); p(w(80) + 12, 'sting', 0.1);
  p(w(82), 'pour', 0.08); p(w(86) + 5, 'thud', 0.18); p(w(94) + 6, 'boing', 0.14); p(w(97) + 6, 'pop', 0.16); p(w(101), 'pour', 0.08); p(w(103) + 5, 'pour', 0.14); p(w(109) + 14, 'zip', 0.14);
  p(w(115) + 5, 'crack', 0.1); p(w(119) + 5, 'zip', 0.2); p(w(123) + 5, 'pour', 0.18); p(w(131) + 5, 'scrub', 0.2);
  p(w(132), 'crack', 0.06); p(w(134) + 6, 'bigclang', 0.1); p(w(139), 'knock', 0.08); p(w(141) + 5, 'clang', 0.12); p(w(147) + 5, 'crack', 0.16); p(w(151) + 5, 'clink', 0.18); p(w(154) + 6, 'whoosh', 0.18);
  p(w(158), 'pop', 0.06); p(w(162) + 6, 'boing', 0.12); p(w(165) + 5, 'wind', 0.12); p(w(169) + 5, 'whoosh', 0.16); p(w(172) + 6, 'bigclang', 0.14);
  p(w(178) + 5, 'click', 0.14); p(w(183), 'knock', 0.07); p(w(186) + 6, 'crack', 0.2); p(w(188), 'wind', 0.05); p(w(193) + 6, 'chime', 0.14); p(w(197) + 14, 'wind', 0.1);
  p(w(200) + 5, 'wind', 0.07); p(w(205), 'run', 0.07); p(w(211) + 5, 'thud', 0.12); p(w(213) + 6, 'bigclang', 0.1); p(w(216) + 6, 'boing', 0.14);
  return c; };
const F1 = [69, 0, 72, 69, 77, 0, 72, 0], C1 = [67, 0, 72, 67, 76, 0, 72, 0], B1 = [70, 0, 74, 70, 77, 0, 74, 0], D1 = [62, 0, 0, 65, 0, 0, 69, 0], G1 = [67, 0, 0, 70, 0, 0, 74, 0], A1 = [69, 0, 0, 73, 0, 0, 64, 0];
export const bars = [['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['F', 'light', F1], ['C', 'light', C1], ['Bb', 'light', B1], ['C', 'light', C1], ['Dm', 'sneak', D1], ['A', 'sneak', A1], ['F', 'light', F1], ['Bb', 'light', B1], ['C', 'light', C1], ['Dm', 'march', D1], ['Gm', 'march', G1], ['A', 'march', A1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['Bb', 'light', B1], ['C', 'light', C1], ['F', 'light', F1], ['C', 'light', C1], ['Dm', 'sneak', D1], ['A', 'sneak', A1], ['F', 'march', F1], ['Bb', 'march', B1], ['C', 'march', C1], ['F', 'march', F1], ['Bb', 'light', B1], ['C', 'light', C1], ['Dm', 'sneak', D1], ['C', 'light', C1], ['F', 'light', F1], ['F', 'end']];
