// [frame, effect, gain, pan]  frames come from the same words the shots use
export const cues = (w, S) => { const c = [], p = (f, k, g = 1, x = 0) => c.push([f, k, g, x]);
p(w(1), 'run', 0.07); p(w(2) + 4, 'splash', 0.1); p(w(3) + 5, 'boom', 0.12); p(w(5) + 5, 'thud', 0.1); p(w(9) + 8, 'boing', 0.16);
  p(w(12) + 5, 'wind', 0.1); p(w(17) + 5, 'ice', 0.1); p(w(20), 'pop', 0.09); p(w(24) + 5, 'whoosh', 0.07); p(w(33) + 5, 'thud', 0.1);
  p(w(36), 'hum', 0.05); p(w(39) + 5, 'boom', 0.12); p(w(42) + 4, 'knock', 0.1); p(w(48), 'pop', 0.08); p(w(51) + 5, 'pop', 0.1);
  p(w(53), 'jet', 0.09); p(w(57) + 5, 'boing', 0.08); p(w(64) + 13, 'wind', 0.06); p(w(68) + 6, 'wind', 0.06);
  p(w(72) + 5, 'pop', 0.12); p(w(75) + 5, 'knock', 0.1);
  p(w(78) + 5, 'splash', 0.12); p(w(83) + 13, 'boom', 0.16); p(w(87) + 5, 'run', 0.1); p(w(92), 'run', 0.06); p(w(95) + 5, 'wind', 0.1);
  p(w(97) + 13, 'zip', 0.11); p(w(99) + 5, 'crack', 0.18); p(w(103) + 5, 'crack', 0.18);
  p(w(106), 'wind', 0.05); p(w(109) + 5, 'pop', 0.08); p(w(114) + 12, 'sting', 0.12);
  p(w(118) + 6, 'wind', 0.12); p(w(124), 'hum', 0.07); p(w(131) + 5, 'poof', 0.1); p(w(136), 'chime', 0.05); p(w(139), 'run', 0.08); p(w(142) + 5, 'splash', 0.1); p(w(144) + 6, 'whoosh', 0.14);
  p(w(147), 'hum', 0.05); p(w(148) + 6, 'pop', 0.1);
  p(w(151) + 4, 'click', 0.16); p(w(153) + 5, 'clang', 0.09); p(w(157) + 6, 'boing', 0.12);
  p(w(161), 'run', 0.06); p(w(164) + 5, 'brush', 0.07); p(w(167) + 6, 'boing', 0.12);
  p(w(173), 'wind', 0.06); p(w(178) + 5, 'thud', 0.09); p(w(180) + 4, 'boom', 0.08); p(w(182) + 4, 'clang', 0.08); p(w(185) + 6, 'thud', 0.1);
  return c; };
const F1 = [69, 0, 72, 69, 77, 0, 72, 0], C1 = [67, 0, 72, 67, 76, 0, 72, 0], B1 = [70, 0, 74, 70, 77, 0, 74, 0], D1 = [62, 0, 0, 65, 0, 0, 69, 0], G1 = [67, 0, 0, 70, 0, 0, 74, 0], A1 = [69, 0, 0, 73, 0, 0, 64, 0];
export const bars = [['Dm', 'march', D1], ['Gm', 'march', G1], ['A', 'march', A1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['A', 'sneak', A1], ['Dm', 'march', D1], ['A', 'march', A1], ['F', 'light', F1], ['Bb', 'light', B1], ['C', 'light', C1], ['Dm', 'march', D1], ['Gm', 'march', G1], ['A', 'march', A1], ['Bb', 'light', B1], ['C', 'light', C1], ['Dm', 'march', D1], ['Gm', 'march', G1], ['Bb', 'march', B1], ['C', 'march', C1], ['F', 'march', F1], ['Dm', 'sneak', D1], ['A', 'sneak', A1], ['Bb', 'light', B1], ['C', 'light', C1], ['F', 'light', F1], ['F', 'light', F1], ['C', 'light', C1], ['Bb', 'light', B1], ['C', 'light', C1], ['F', 'light', F1], ['F', 'end']];
