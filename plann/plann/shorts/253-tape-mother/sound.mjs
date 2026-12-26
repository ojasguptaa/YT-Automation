// [frame, effect, gain, pan]  frames come from the same words the shots use
export const cues = (w, S) => { const c = [], p = (f, k, g = 1, x = 0) => c.push([f, k, g, x]);
p(w(0), 'pop', 0.08); p(w(4), 'splash', 0.07); p(w(7) + 5, 'chime', 0.08); p(w(13) + 4, 'thud', 0.1); p(w(16) + 12, 'sting', 0.11);
  p(w(17) + 5, 'pop', 0.07); p(w(20), 'clink', 0.12); p(w(26) + 5, 'hum', 0.05); p(w(30) + 16, 'slide', 0.06); p(w(34) + 12, 'slide', 0.09); p(w(39) + 5, 'pour', 0.09); p(w(45) + 5, 'splash', 0.09);
  p(w(49) + 5, 'knock', 0.09); p(w(51), 'zip', 0.09); p(w(55) + 4, 'zip', 0.12);
  p(w(60) + 6, 'crack', 0.15); p(w(65) + 13, 'crack', 0.1);
  p(w(70) + 5, 'pop', 0.07); p(w(74) + 3, 'crack', 0.14); p(w(78) + 5, 'thud', 0.09); p(w(82), 'brush', 0.13); p(w(87) + 6, 'brush', 0.12);
  p(w(92) + 5, 'chime', 0.13); p(w(95) + 4, 'zip', 0.12); p(w(99) + 5, 'splash', 0.1); p(w(104), 'zip', 0.12); p(w(108) + 5, 'pop', 0.14);
  p(w(112) + 5, 'pop', 0.07); p(w(117) + 5, 'chime', 0.07); p(w(120) + 7, 'wind', 0.07);
  p(w(123), 'brush', 0.13); p(w(126) + 5, 'flutter', 0.1); p(w(132) + 6, 'boing', 0.12);
  p(w(136), 'brush', 0.12); p(w(138) + 5, 'pop', 0.08);
  p(w(143), 'flutter', 0.1); p(w(147) + 5, 'pop', 0.07); p(w(151) + 5, 'flutter', 0.08); p(w(156) + 5, 'chime', 0.16); p(w(160) + 5, 'pop', 0.08);
  p(w(165), 'zip', 0.12); p(w(168) + 4, 'zip', 0.11); p(w(170) + 4, 'zip', 0.11); p(w(172) + 5, 'jet', 0.1);
  p(w(179) + 8, 'zip', 0.07); p(w(182) + 8, 'clang', 0.06); p(w(187) + 14, 'clang', 0.1);
  p(w(193) + 5, 'pop', 0.08); p(w(198) + 6, 'zip', 0.16);
  return c; };
const F1 = [69, 0, 72, 69, 77, 0, 72, 0], C1 = [67, 0, 72, 67, 76, 0, 72, 0], B1 = [70, 0, 74, 70, 77, 0, 74, 0], D1 = [62, 0, 0, 65, 0, 0, 69, 0], G1 = [67, 0, 0, 70, 0, 0, 74, 0], A1 = [69, 0, 0, 73, 0, 0, 64, 0];
export const bars = [['F', 'march', F1], ['C', 'march', C1], ['Dm', 'march', D1], ['Gm', 'march', G1], ['A', 'march', A1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['A', 'sneak', A1], ['Bb', 'march', B1], ['C', 'march', C1], ['F', 'light', F1], ['Dm', 'sneak', D1], ['A', 'sneak', A1], ['Bb', 'light', B1], ['C', 'light', C1], ['F', 'march', F1], ['Bb', 'march', B1], ['C', 'march', C1], ['Dm', 'march', D1], ['F', 'light', F1], ['Bb', 'light', B1], ['C', 'light', C1], ['F', 'light', F1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['C', 'light', C1], ['F', 'light', F1], ['Bb', 'light', B1], ['C', 'march', C1], ['F', 'march', F1], ['F', 'light', F1], ['F', 'end']];
