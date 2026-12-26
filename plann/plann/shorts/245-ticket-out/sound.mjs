// [frame, effect, gain, pan]  frames come from the same words the shots use
export const cues = (w, S) => { const c = [], p = (f, k, g = 1, x = 0) => c.push([f, k, g, x]);
p(w(1), 'flutter', 0.1); p(w(3) + 4, 'pop', 0.09); p(w(6) + 3, 'sparkle', 0.12); p(w(10) + 5, 'chime', 0.09); p(w(13), 'jet', 0.09); p(w(16) + 5, 'flutter', 0.16);
  p(w(17) + 4, 'pop', 0.08); p(w(25) + 5, 'thud', 0.08); p(w(30) + 5, 'whoosh', 0.1); p(w(36) + 5, 'chime', 0.09); p(w(40) + 5, 'clink', 0.12);
  p(w(43), 'hum', 0.05); p(w(47) + 7, 'boing', 0.12); p(w(53) + 4, 'run', 0.07); p(w(58) + 13, 'pop', 0.09);
  p(w(61) + 4, 'pop', 0.08); p(w(66) + 6, 'thud', 0.13);
  p(w(69), 'brush', 0.06); p(w(72) + 4, 'click', 0.14); p(w(76) + 5, 'pop', 0.07); p(w(80) + 5, 'thud', 0.13); p(w(87), 'brush', 0.13); p(w(89) + 5, 'chime', 0.12);
  p(w(92) + 6, 'boing', 0.13); p(w(95) + 4, 'pop', 0.07); p(w(100) + 5, 'pop', 0.08); p(w(105) + 3, 'thud', 0.12); p(w(107) + 5, 'chime', 0.09);
  p(w(110) + 4, 'pop', 0.08); p(w(111), 'brush', 0.07); p(w(118) + 5, 'brush', 0.12); p(w(123) + 6, 'pop', 0.16);
  p(w(125), 'hum', 0.04); p(w(129) + 5, 'chime', 0.15); p(w(132) + 5, 'flutter', 0.1);
  p(w(138) + 5, 'pop', 0.1); p(w(142) + 4, 'pop', 0.08); p(w(146), 'run', 0.07); p(w(150) + 6, 'whoosh', 0.09);
  p(w(152), 'flutter', 0.09); p(w(159) + 5, 'pop', 0.11); p(w(167) + 13, 'pop', 0.07); p(w(174) + 6, 'click', 0.14);
  p(w(176) + 3, 'hum', 0.05); p(w(179) + 5, 'boing', 0.18);
  p(w(181), 'knock', 0.08); p(w(183) + 4, 'whoosh', 0.1); p(w(185) + 4, 'flutter', 0.13); p(w(189) + 5, 'clang', 0.09);
  p(w(192), 'flutter', 0.07); p(w(198) + 5, 'clink', 0.12); p(w(203) + 6, 'sparkle', 0.17);
  return c; };
const F1 = [69, 0, 72, 69, 77, 0, 72, 0], C1 = [67, 0, 72, 67, 76, 0, 72, 0], B1 = [70, 0, 74, 70, 77, 0, 74, 0], D1 = [62, 0, 0, 65, 0, 0, 69, 0], G1 = [67, 0, 0, 70, 0, 0, 74, 0], A1 = [69, 0, 0, 73, 0, 0, 64, 0];
export const bars = [['Dm', 'march', D1], ['Gm', 'march', G1], ['A', 'march', A1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['A', 'sneak', A1], ['Dm', 'march', D1], ['A', 'march', A1], ['F', 'light', F1], ['Bb', 'light', B1], ['C', 'light', C1], ['Dm', 'march', D1], ['Gm', 'march', G1], ['A', 'march', A1], ['Bb', 'light', B1], ['C', 'light', C1], ['Dm', 'march', D1], ['Gm', 'march', G1], ['Bb', 'march', B1], ['C', 'march', C1], ['F', 'march', F1], ['Dm', 'sneak', D1], ['A', 'sneak', A1], ['Bb', 'light', B1], ['C', 'light', C1], ['F', 'light', F1], ['F', 'light', F1], ['C', 'light', C1], ['Bb', 'light', B1], ['C', 'light', C1], ['F', 'light', F1], ['F', 'end']];
