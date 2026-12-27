// [frame, effect, gain, pan]  frames come from the same words the shots use
export const cues = (w, S) => { const c = [], p = (f, k, g = 1, x = 0) => c.push([f, k, g, x]);
p(w(0), 'bubble', 0.08); p(w(9) + 13, 'sting', 0.11); p(w(15) + 7, 'boing', 0.09);
  p(w(17) + 5, 'pop', 0.07); p(w(23), 'hum', 0.05); p(w(29) + 5, 'clang', 0.11); p(w(34) + 5, 'pop', 0.07); p(w(43) + 5, 'splash', 0.09);
  p(w(54) + 6, 'boing', 0.09);
  p(w(58), 'slide', 0.1); p(w(61) + 5, 'thud', 0.09); p(w(70), 'hum', 0.14); p(w(72) + 6, 'pop', 0.11);
  p(w(77) + 6, 'flutter', 0.06); p(w(81) + 13, 'sting', 0.07);
  p(w(84) + 5, 'thud', 0.14); p(w(88), 'pour', 0.08); p(w(92) + 5, 'crack', 0.19);
  p(w(96), 'slide', 0.08); p(w(105) + 5, 'knock', 0.1); p(w(111), 'pour', 0.12); p(w(116) + 6, 'splash', 0.12);
  p(w(120) + 5, 'pop', 0.1); p(w(124) + 13, 'sting', 0.09);
  p(w(130) + 5, 'pop', 0.08); p(w(138) + 7, 'boing', 0.1);
  p(w(143) + 5, 'boom', 0.17); p(w(153), 'splash', 0.12); p(w(157) + 6, 'whoosh', 0.1);
  p(w(163) + 6, 'chime', 0.09); p(w(170) + 5, 'click', 0.12);
  p(w(176) + 5, 'pop', 0.07); p(w(187) + 5, 'crack', 0.1); p(w(189) + 6, 'splash', 0.08); p(w(197) + 14, 'thud', 0.06);
  p(w(200) + 6, 'chime', 0.09); p(w(203) + 8, 'bubble', 0.1);
  return c; };
const F1 = [69, 0, 72, 69, 77, 0, 72, 0], C1 = [67, 0, 72, 67, 76, 0, 72, 0], B1 = [70, 0, 74, 70, 77, 0, 74, 0], D1 = [62, 0, 0, 65, 0, 0, 69, 0], G1 = [67, 0, 0, 70, 0, 0, 74, 0], A1 = [69, 0, 0, 73, 0, 0, 64, 0];
export const bars = [['F', 'march', F1], ['C', 'march', C1], ['Dm', 'march', D1], ['Gm', 'march', G1], ['A', 'march', A1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['A', 'sneak', A1], ['Bb', 'march', B1], ['C', 'march', C1], ['F', 'light', F1], ['Dm', 'sneak', D1], ['A', 'sneak', A1], ['Bb', 'light', B1], ['C', 'light', C1], ['F', 'march', F1], ['Bb', 'march', B1], ['C', 'march', C1], ['Dm', 'march', D1], ['F', 'light', F1], ['Bb', 'light', B1], ['C', 'light', C1], ['F', 'light', F1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['C', 'light', C1], ['F', 'light', F1], ['Bb', 'light', B1], ['C', 'march', C1], ['F', 'march', F1], ['F', 'light', F1], ['F', 'end']];
