// [frame, effect, gain, pan]  frames come from the same words the shots use
export const cues = (w, S) => { const c = [], p = (f, k, g = 1, x = 0) => c.push([f, k, g, x]);
p(w(0), 'splash', 0.09); p(w(5) + 6, 'pop', 0.1); p(w(8), 'jet', 0.07); p(w(15) + 13, 'sting', 0.12);
  p(w(17) + 5, 'pop', 0.07); p(w(25) + 13, 'boom', 0.1); p(w(31) + 5, 'clang', 0.09); p(w(42) + 5, 'crack', 0.11); p(w(46) + 4, 'bigclang', 0.2);
  p(w(53) + 6, 'clang', 0.09); p(w(58) + 13, 'sting', 0.09);
  p(w(62), 'knock', 0.1); p(w(66) + 4, 'boom', 0.17); p(w(69), 'brush', 0.1); p(w(72) + 5, 'pop', 0.07); p(w(81) + 6, 'chime', 0.09);
  p(w(82) + 5, 'bubble', 0.11); p(w(86) + 7, 'splash', 0.14);
  p(w(89) + 5, 'pop', 0.07); p(w(92) + 24, 'slide', 0.05); p(w(96), 'clang', 0.09); p(w(103) + 5, 'clang', 0.13); p(w(112) + 6, 'flutter', 0.1);
  p(w(115), 'jet', 0.07); p(w(121) + 5, 'pop', 0.08); p(w(126) + 5, 'hum', 0.04); p(w(133) + 7, 'boing', 0.1);
  p(w(134) + 5, 'pop', 0.07); p(w(137) + 6, 'boing', 0.09);
  p(w(141) + 5, 'chime', 0.09); p(w(147) + 5, 'pop', 0.07); p(w(151) + 5, 'pop', 0.1); p(w(157) + 5, 'clang', 0.09); p(w(161) + 15, 'chime', 0.1);
  p(w(165) + 5, 'splash', 0.09); p(w(167) + 5, 'jet', 0.08); p(w(170) + 4, 'boom', 0.18); p(w(176) + 6, 'bubble', 0.13);
  p(w(180) + 5, 'bubble', 0.09); p(w(183) + 6, 'pop', 0.07);
  p(w(185) + 5, 'pop', 0.07); p(w(187), 'hum', 0.07); p(w(189) + 14, 'chime', 0.08); p(w(199) + 5, 'click', 0.1); p(w(205) + 8, 'sparkle', 0.14);
  return c; };
const F1 = [69, 0, 72, 69, 77, 0, 72, 0], C1 = [67, 0, 72, 67, 76, 0, 72, 0], B1 = [70, 0, 74, 70, 77, 0, 74, 0], D1 = [62, 0, 0, 65, 0, 0, 69, 0], G1 = [67, 0, 0, 70, 0, 0, 74, 0], A1 = [69, 0, 0, 73, 0, 0, 64, 0];
export const bars = [['F', 'march', F1], ['C', 'march', C1], ['Dm', 'march', D1], ['Gm', 'march', G1], ['A', 'march', A1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['A', 'sneak', A1], ['Bb', 'march', B1], ['C', 'march', C1], ['F', 'light', F1], ['Dm', 'sneak', D1], ['A', 'sneak', A1], ['Bb', 'light', B1], ['C', 'light', C1], ['F', 'march', F1], ['Bb', 'march', B1], ['C', 'march', C1], ['Dm', 'march', D1], ['F', 'light', F1], ['Bb', 'light', B1], ['C', 'light', C1], ['F', 'light', F1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['C', 'light', C1], ['F', 'light', F1], ['Bb', 'light', B1], ['C', 'march', C1], ['F', 'march', F1], ['F', 'light', F1], ['F', 'end']];
