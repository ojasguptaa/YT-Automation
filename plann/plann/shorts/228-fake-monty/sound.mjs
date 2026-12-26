// [frame, effect, gain, pan]  frames come from the same words the shots use
export const cues = (w, S) => { const c = [], p = (f, k, g = 1, x = 0) => c.push([f, k, g, x]);
p(w(0), 'pop', 0.08); p(w(2) + 4, 'thud', 0.16); p(w(4) + 5, 'pop', 0.1); p(w(8) + 6, 'poof', 0.16); p(w(12), 'whoosh', 0.06); p(w(15) + 7, 'boing', 0.14);
  p(w(20) + 5, 'chime', 0.1); p(w(23), 'clink', 0.06); p(w(26) + 4, 'clink', 0.12); p(w(30) + 6, 'clink', 0.16); p(w(35) + 13, 'pop', 0.08); p(w(39) + 12, 'sting', 0.09);
  p(w(45) + 6, 'flutter', 0.1); p(w(51) + 5, 'thud', 0.14); p(w(55) + 6, 'pop', 0.16);
  p(w(61) + 5, 'pop', 0.14); p(w(65) + 5, 'knock', 0.1); p(w(70) + 5, 'thud', 0.12); p(w(76) + 6, 'thud', 0.18);
  p(w(78), 'run', 0.05); p(w(81) + 4, 'run', 0.12); p(w(84) + 5, 'pop', 0.12); p(w(87) + 5, 'click', 0.16);
  p(w(91) + 6, 'boing', 0.1); p(w(95) + 5, 'clink', 0.16); p(w(98) + 5, 'fizz', 0.12); p(w(102) + 7, 'chime', 0.14);
  p(w(105), 'wind', 0.04); p(w(108) + 12, 'sting', 0.1); p(w(112), 'whoosh', 0.07); p(w(115) + 6, 'pop', 0.18);
  p(w(118), 'run', 0.08); p(w(121) + 5, 'jet', 0.1); p(w(123) + 5, 'chime', 0.08); p(w(127) + 5, 'click', 0.14); p(w(133) + 7, 'clink', 0.18);
  p(w(135), 'jet', 0.08); p(w(140) + 5, 'jet', 0.12); p(w(143) + 6, 'click', 0.14); p(w(148) + 4, 'boing', 0.12); p(w(150) + 6, 'chime', 0.12);
  p(w(153) + 20, 'slide', 0.09); p(w(156) + 5, 'click', 0.16); p(w(160) + 5, 'wind', 0.07); p(w(164) + 6, 'pop', 0.14);
  p(w(167), 'hum', 0.05); p(w(168) + 6, 'pop', 0.12); p(w(171) + 6, 'boing', 0.12);
  p(w(176) + 4, 'clink', 0.1); p(w(179) + 4, 'clink', 0.14); p(w(182) + 6, 'chime', 0.14);
  p(w(185) + 8, 'hum', 0.04); p(w(188) + 5, 'chime', 0.12); p(w(194) + 14, 'pop', 0.11); p(w(200) + 7, 'sparkle', 0.18);
  return c; };
const F1 = [69, 0, 72, 69, 77, 0, 72, 0], C1 = [67, 0, 72, 67, 76, 0, 72, 0], B1 = [70, 0, 74, 70, 77, 0, 74, 0], D1 = [62, 0, 0, 65, 0, 0, 69, 0], G1 = [67, 0, 0, 70, 0, 0, 74, 0], A1 = [69, 0, 0, 73, 0, 0, 64, 0];
export const bars = [['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['F', 'light', F1], ['C', 'light', C1], ['Bb', 'light', B1], ['C', 'light', C1], ['Dm', 'sneak', D1], ['A', 'sneak', A1], ['F', 'light', F1], ['Bb', 'light', B1], ['C', 'light', C1], ['Dm', 'march', D1], ['Gm', 'march', G1], ['A', 'march', A1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['Bb', 'light', B1], ['C', 'light', C1], ['F', 'light', F1], ['C', 'light', C1], ['Dm', 'sneak', D1], ['A', 'sneak', A1], ['F', 'march', F1], ['Bb', 'march', B1], ['C', 'march', C1], ['F', 'march', F1], ['Bb', 'light', B1], ['C', 'light', C1], ['Dm', 'sneak', D1], ['C', 'light', C1], ['F', 'light', F1], ['F', 'end']];
