// [frame, effect, gain, pan]  frames come from the same words the shots use
export const cues = (w, S) => { const c = [], p = (f, k, g = 1, x = 0) => c.push([f, k, g, x]);
p(w(0), 'crack', 0.1); p(w(2) + 5, 'crack', 0.14); p(w(5), 'fizz', 0.08); p(w(6) + 14, 'boom', 0.13); p(w(9) + 4, 'crack', 0.12); p(w(11) + 6, 'crack', 0.14);
  p(w(12) + 5, 'wind', 0.1); p(w(17) + 6, 'ice', 0.16); p(w(21) + 6, 'pop', 0.1); p(w(27) + 6, 'thud', 0.12); p(w(32) + 6, 'boing', 0.14);
  p(w(40) + 5, 'wind', 0.08); p(w(45) + 4, 'hum', 0.1); p(w(49) + 6, 'hum', 0.12); p(w(51), 'run', 0.07); p(w(56) + 12, 'sting', 0.1);
  p(w(58) + 4, 'whoosh', 0.09); p(w(61) + 5, 'run', 0.14); p(w(65) + 5, 'run', 0.07); p(w(69) + 6, 'thud', 0.14);
  p(w(73) + 5, 'flutter', 0.14); p(w(76) + 5, 'click', 0.16); p(w(80) + 4, 'hum', 0.05); p(w(85) + 14, 'boom', 0.14);
  p(w(88), 'hum', 0.05); p(w(92) + 6, 'pop', 0.1); p(w(96) + 7, 'boing', 0.12);
  p(w(99) + 5, 'pop', 0.09); p(w(103) + 5, 'click', 0.14); p(w(105) + 4, 'run', 0.07); p(w(110) + 15, 'boing', 0.14);
  p(w(114) + 4, 'thud', 0.09); p(w(118) + 5, 'clang', 0.1); p(w(122) + 6, 'fizz', 0.16); p(w(127) + 5, 'thud', 0.14); p(w(130) + 12, 'sting', 0.08); p(w(136) + 5, 'click', 0.16); p(w(138) + 5, 'clang', 0.09);
  p(w(140) + 4, 'run', 0.12); p(w(142) + 13, 'clang', 0.1); p(w(145) + 6, 'poof', 0.14); p(w(148) + 6, 'click', 0.12);
  p(w(150), 'crack', 0.08); p(w(152) + 5, 'crack', 0.14); p(w(155) + 5, 'crack', 0.14); p(w(158) + 4, 'crack', 0.16); p(w(161) + 6, 'thud', 0.12);
  p(w(165), 'hum', 0.07); p(w(167) + 6, 'run', 0.16);
  p(w(170) + 5, 'fizz', 0.06); p(w(177) + 5, 'wind', 0.05); p(w(179) + 6, 'pop', 0.16); p(w(181) + 7, 'boing', 0.16);
  p(w(186) + 6, 'clink', 0.16); p(w(188) + 6, 'chime', 0.12); p(w(194) + 7, 'chime', 0.14);
  p(w(196) + 5, 'knock', 0.18); p(w(202) + 13, 'pop', 0.06); p(w(208) + 7, 'sparkle', 0.18);
  return c; };
const F1 = [69, 0, 72, 69, 77, 0, 72, 0], C1 = [67, 0, 72, 67, 76, 0, 72, 0], B1 = [70, 0, 74, 70, 77, 0, 74, 0], D1 = [62, 0, 0, 65, 0, 0, 69, 0], G1 = [67, 0, 0, 70, 0, 0, 74, 0], A1 = [69, 0, 0, 73, 0, 0, 64, 0];
export const bars = [['Dm', 'march', D1], ['Gm', 'march', G1], ['A', 'march', A1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['A', 'sneak', A1], ['Dm', 'march', D1], ['A', 'march', A1], ['F', 'light', F1], ['Bb', 'light', B1], ['C', 'light', C1], ['Dm', 'march', D1], ['Gm', 'march', G1], ['A', 'march', A1], ['Bb', 'light', B1], ['C', 'light', C1], ['Dm', 'march', D1], ['Gm', 'march', G1], ['Bb', 'march', B1], ['C', 'march', C1], ['F', 'march', F1], ['Dm', 'sneak', D1], ['A', 'sneak', A1], ['Bb', 'light', B1], ['C', 'light', C1], ['F', 'light', F1], ['F', 'light', F1], ['C', 'light', C1], ['Bb', 'light', B1], ['C', 'light', C1], ['F', 'light', F1], ['F', 'end']];
