// [frame, effect, gain, pan]  frames come from the same words the shots use
export const cues = (w, S) => { const c = [], p = (f, k, g = 1, x = 0) => c.push([f, k, g, x]);
p(w(0), 'jet', 0.12); p(w(3) + 5, 'poof', 0.1); p(w(8) + 5, 'crack', 0.13); p(w(14), 'hum', 0.05); p(w(20) + 7, 'boing', 0.12);
  p(w(24) + 5, 'pop', 0.08); p(w(28), 'wind', 0.05); p(w(35) + 5, 'pop', 0.09); p(w(42) + 5, 'whoosh', 0.09);
  p(w(46), 'wind', 0.06); p(w(52) + 5, 'wind', 0.09); p(w(54) + 5, 'pop', 0.1); p(w(58) + 6, 'pop', 0.11);
  p(w(65) + 5, 'pop', 0.08); p(w(68), 'brush', 0.13); p(w(73) + 5, 'brush', 0.12); p(w(78) + 12, 'sting', 0.1);
  p(w(81), 'hum', 0.05); p(w(85) + 5, 'pop', 0.1); p(w(88), 'jet', 0.1);
  p(w(92) + 4, 'click', 0.18); p(w(97), 'whoosh', 0.14); p(w(101) + 2, 'click', 0.16); p(w(103) + 4, 'boom', 0.18);
  p(w(105), 'jet', 0.13); p(w(113) + 5, 'whoosh', 0.13); p(w(116), 'jet', 0.12); p(w(120) + 4, 'jet', 0.1); p(w(122) + 4, 'whoosh', 0.12); p(w(125) + 5, 'click', 0.12);
  p(w(127), 'jet', 0.07); p(w(131) + 5, 'pop', 0.09); p(w(134), 'crack', 0.09); p(w(138) + 7, 'boing', 0.11);
  p(w(141), 'brush', 0.12); p(w(145) + 5, 'brush', 0.13);
  p(w(149) + 5, 'wind', 0.07); p(w(153) + 5, 'whoosh', 0.14); p(w(158) + 14, 'clang', 0.1); p(w(161), 'run', 0.12); p(w(165) + 13, 'chime', 0.1);
  p(w(168), 'hum', 0.04); p(w(171) + 5, 'pop', 0.07); p(w(177) + 7, 'boing', 0.09);
  p(w(183) + 4, 'wind', 0.05); p(w(186), 'knock', 0.09); p(w(189) + 5, 'knock', 0.1); p(w(193) + 6, 'pop', 0.13);
  p(w(197), 'splash', 0.08); p(w(200) + 13, 'chime', 0.11);
  p(w(203) + 5, 'jet', 0.1); p(w(207) + 7, 'sparkle', 0.17);
  return c; };
const F1 = [69, 0, 72, 69, 77, 0, 72, 0], C1 = [67, 0, 72, 67, 76, 0, 72, 0], B1 = [70, 0, 74, 70, 77, 0, 74, 0], D1 = [62, 0, 0, 65, 0, 0, 69, 0], G1 = [67, 0, 0, 70, 0, 0, 74, 0], A1 = [69, 0, 0, 73, 0, 0, 64, 0];
export const bars = [['Dm', 'march', D1], ['Gm', 'march', G1], ['A', 'march', A1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['A', 'sneak', A1], ['Dm', 'march', D1], ['Gm', 'march', G1], ['Bb', 'light', B1], ['C', 'light', C1], ['F', 'light', F1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['A', 'sneak', A1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['A', 'march', A1], ['Dm', 'march', D1], ['Bb', 'march', B1], ['C', 'march', C1], ['F', 'light', F1], ['C', 'light', C1], ['Bb', 'light', B1], ['C', 'light', C1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['Bb', 'light', B1], ['C', 'light', C1], ['F', 'light', F1], ['Dm', 'sneak', D1], ['F', 'light', F1], ['F', 'end']];
