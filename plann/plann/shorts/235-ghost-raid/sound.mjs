// [frame, effect, gain, pan]  frames come from the same words the shots use
export const cues = (w, S) => { const c = [], p = (f, k, g = 1, x = 0) => c.push([f, k, g, x]);
p(w(1), 'crack', 0.12); p(w(3) + 4, 'boom', 0.16); p(w(6) + 5, 'boom', 0.12); p(w(9), 'wind', 0.06); p(w(12) + 9, 'boing', 0.15);
  p(w(14) + 5, 'pop', 0.09); p(w(19) + 4, 'thud', 0.09); p(w(23) + 5, 'pop', 0.08); p(w(27) + 5, 'flutter', 0.1);
  p(w(32), 'hum', 0.08); p(w(34) + 5, 'crack', 0.16); p(w(38) + 5, 'boom', 0.14); p(w(41), 'splash', 0.06); p(w(47) + 12, 'sting', 0.09);
  p(w(50), 'wind', 0.05); p(w(52) + 4, 'hum', 0.13); p(w(57), 'click', 0.08); p(w(60) + 5, 'pop', 0.12);
  p(w(65) + 5, 'click', 0.16); p(w(67) + 4, 'clang', 0.1); p(w(69) + 5, 'clang', 0.12);
  p(w(75), 'hum', 0.05); p(w(78) + 5, 'boom', 0.2); p(w(82), 'crack', 0.09); p(w(85), 'boom', 0.1); p(w(87) + 13, 'boom', 0.13);
  p(w(89), 'run', 0.05); p(w(96) + 5, 'pop', 0.12); p(w(100) + 5, 'knock', 0.09); p(w(103) + 4, 'pop', 0.1); p(w(105) + 4, 'boing', 0.08); p(w(111) + 6, 'crack', 0.15);
  p(w(114), 'chime', 0.07); p(w(116) + 5, 'chime', 0.1); p(w(120) + 6, 'pop', 0.08); p(w(127) + 7, 'boing', 0.11);
  p(w(130), 'wind', 0.05); p(w(133), 'whoosh', 0.07); p(w(139) + 5, 'clang', 0.14); p(w(141) + 4, 'crack', 0.1); p(w(143) + 6, 'bigclang', 0.13);
  p(w(148) + 5, 'wind', 0.06); p(w(154), 'hum', 0.04);
  p(w(161) + 5, 'pop', 0.1); p(w(164) + 4, 'knock', 0.1); p(w(167) + 4, 'jet', 0.08); p(w(170) + 5, 'knock', 0.1);
  p(w(173) + 4, 'click', 0.08); p(w(177) + 5, 'pop', 0.08); p(w(184) + 6, 'boing', 0.11);
  p(w(188) + 5, 'hum', 0.07); p(w(192), 'wind', 0.05); p(w(194) + 6, 'pop', 0.15); p(w(199) + 6, 'flutter', 0.1);
  return c; };
const F1 = [69, 0, 72, 69, 77, 0, 72, 0], C1 = [67, 0, 72, 67, 76, 0, 72, 0], B1 = [70, 0, 74, 70, 77, 0, 74, 0], D1 = [62, 0, 0, 65, 0, 0, 69, 0], G1 = [67, 0, 0, 70, 0, 0, 74, 0], A1 = [69, 0, 0, 73, 0, 0, 64, 0];
export const bars = [['Dm', 'march', D1], ['Gm', 'march', G1], ['A', 'march', A1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['A', 'sneak', A1], ['Dm', 'march', D1], ['Gm', 'march', G1], ['Bb', 'light', B1], ['C', 'light', C1], ['F', 'light', F1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['A', 'sneak', A1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['A', 'march', A1], ['Dm', 'march', D1], ['Bb', 'march', B1], ['C', 'march', C1], ['F', 'light', F1], ['C', 'light', C1], ['Bb', 'light', B1], ['C', 'light', C1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['Bb', 'light', B1], ['C', 'light', C1], ['F', 'light', F1], ['Dm', 'sneak', D1], ['F', 'light', F1], ['F', 'end']];
