// [frame, effect, gain, pan]  frames come from the same words the shots use
export const cues = (w, S) => { const c = [], p = (f, k, g = 1, x = 0) => c.push([f, k, g, x]);
p(w(0), 'whoosh', 0.07); p(w(4), 'whoosh', 0.1); p(w(8) + 5, 'whoosh', 0.1); p(w(12) + 5, 'click', 0.14); p(w(15) + 12, 'sting', 0.1);
  p(w(19) + 13, 'chime', 0.1); p(w(25) + 7, 'pop', 0.18); p(w(28), 'run', 0.12); p(w(32) + 7, 'poof', 0.16);
  p(w(34), 'jet', 0.08); p(w(39), 'flutter', 0.12); p(w(43) + 5, 'crack', 0.18); p(w(46) + 6, 'boing', 0.14);
  p(w(50) + 4, 'pop', 0.1); p(w(53) + 5, 'whoosh', 0.07); p(w(58) + 5, 'brush', 0.08); p(w(61) + 15, 'chime', 0.11);
  p(w(64) + 4, 'knock', 0.12); p(w(66) + 6, 'thud', 0.14); p(w(70) + 6, 'boing', 0.12);
  p(w(74) + 5, 'wind', 0.07); p(w(79), 'run', 0.05); p(w(85) + 5, 'pop', 0.09); p(w(87), 'crack', 0.1); p(w(91), 'run', 0.12); p(w(95) + 5, 'click', 0.1); p(w(100) + 12, 'sting', 0.11);
  p(w(102) + 6, 'thud', 0.14); p(w(104) + 6, 'thud', 0.14); p(w(108) + 6, 'thud', 0.16);
  p(w(113) + 5, 'wind', 0.07); p(w(116) + 6, 'knock', 0.14); p(w(122) + 6, 'whoosh', 0.12); p(w(125) + 6, 'chime', 0.12);
  p(w(131) + 5, 'whoosh', 0.07); p(w(136) + 6, 'click', 0.14); p(w(138) + 4, 'whoosh', 0.12); p(w(140) + 4, 'whoosh', 0.14); p(w(146) + 5, 'run', 0.07); p(w(150) + 6, 'wind', 0.1);
  p(w(153) + 5, 'click', 0.18); p(w(155) + 4, 'hum', 0.1); p(w(158) + 6, 'chime', 0.14); p(w(163) + 12, 'sting', 0.08); p(w(168) + 6, 'whoosh', 0.14);
  p(w(171) + 5, 'whoosh', 0.1); p(w(172) + 12, 'thud', 0.18); p(w(174) + 5, 'pop', 0.12); p(w(177) + 5, 'pop', 0.12); p(w(181) + 6, 'pop', 0.14);
  p(w(185) + 4, 'clink', 0.12); p(w(187) + 5, 'clink', 0.1); p(w(192), 'room', 0.04); p(w(199) + 4, 'whoosh', 0.09); p(w(203) + 7, 'sparkle', 0.18);
  return c; };
const F1 = [69, 0, 72, 69, 77, 0, 72, 0], C1 = [67, 0, 72, 67, 76, 0, 72, 0], B1 = [70, 0, 74, 70, 77, 0, 74, 0], D1 = [62, 0, 0, 65, 0, 0, 69, 0], G1 = [67, 0, 0, 70, 0, 0, 74, 0], A1 = [69, 0, 0, 73, 0, 0, 64, 0];
export const bars = [['F', 'march', F1], ['C', 'march', C1], ['Dm', 'march', D1], ['Gm', 'march', G1], ['A', 'march', A1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['A', 'sneak', A1], ['Bb', 'march', B1], ['C', 'march', C1], ['F', 'light', F1], ['Dm', 'sneak', D1], ['A', 'sneak', A1], ['Bb', 'light', B1], ['C', 'light', C1], ['F', 'march', F1], ['Bb', 'march', B1], ['C', 'march', C1], ['Dm', 'march', D1], ['F', 'light', F1], ['Bb', 'light', B1], ['C', 'light', C1], ['F', 'light', F1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['C', 'light', C1], ['F', 'light', F1], ['Bb', 'light', B1], ['C', 'march', C1], ['F', 'march', F1], ['F', 'light', F1], ['F', 'end']];
