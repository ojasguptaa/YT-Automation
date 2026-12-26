// [frame, effect, gain, pan]  frames come from the same words the shots use
export const cues = (w, S) => { const c = [], p = (f, k, g = 1, x = 0) => c.push([f, k, g, x]);
p(w(0) + 8, 'hum', 0.06); p(w(3) + 4, 'pop', 0.08); p(w(8), 'slide', 0.07); p(w(11) + 6, 'boing', 0.15); p(w(15) + 6, 'sparkle', 0.16);
  p(w(18) + 5, 'chime', 0.08); p(w(22) + 5, 'wind', 0.09); p(w(29) + 5, 'whoosh', 0.09); p(w(33) + 4, 'thud', 0.13); p(w(38) + 6, 'pop', 0.11);
  p(w(41) + 4, 'pop', 0.09); p(w(44), 'run', 0.08); p(w(45) + 5, 'knock', 0.12); p(w(48) + 5, 'flutter', 0.13);
  p(w(50), 'knock', 0.07); p(w(53) + 5, 'click', 0.14); p(w(57) + 4, 'thud', 0.09); p(w(63) + 3, 'click', 0.13); p(w(64) + 3, 'click', 0.13); p(w(65) + 4, 'click', 0.14); p(w(67) + 6, 'chime', 0.14);
  p(w(70), 'hum', 0.09); p(w(74) + 5, 'hum', 0.09); p(w(78) + 5, 'whoosh', 0.07); p(w(82) + 6, 'pop', 0.12); p(w(88) + 5, 'boing', 0.11);
  p(w(91), 'slide', 0.06); p(w(94) + 5, 'knock', 0.09); p(w(97) + 6, 'boing', 0.16); p(w(103) + 5, 'chime', 0.09);
  p(w(108) + 5, 'pop', 0.11); p(w(112), 'run', 0.1); p(w(114) + 5, 'thud', 0.09); p(w(117), 'whoosh', 0.09); p(w(120) + 13, 'pop', 0.09); p(w(124) + 5, 'pop', 0.11); p(w(128) + 5, 'pop', 0.11); p(w(133) + 6, 'pop', 0.11);
  p(w(137) + 5, 'clang', 0.09); p(w(141), 'hum', 0.05); p(w(144) + 13, 'chime', 0.06);
  p(w(148), 'run', 0.09); p(w(151) + 5, 'thud', 0.12); p(w(155) + 7, 'boing', 0.14);
  p(w(159) + 5, 'whoosh', 0.09); p(w(162), 'run', 0.12); p(w(164) + 5, 'run', 0.12);
  p(w(167) + 5, 'pop', 0.08); p(w(170) + 13, 'chime', 0.1); p(w(172), 'crack', 0.09); p(w(174) + 5, 'poof', 0.09);
  p(w(176), 'hum', 0.03); p(w(179) + 6, 'sparkle', 0.18);
  return c; };
const F1 = [69, 0, 72, 69, 77, 0, 72, 0], C1 = [67, 0, 72, 67, 76, 0, 72, 0], B1 = [70, 0, 74, 70, 77, 0, 74, 0], D1 = [62, 0, 0, 65, 0, 0, 69, 0], G1 = [67, 0, 0, 70, 0, 0, 74, 0], A1 = [69, 0, 0, 73, 0, 0, 64, 0];
export const bars = [['F', 'march', F1], ['C', 'march', C1], ['Dm', 'march', D1], ['Gm', 'march', G1], ['A', 'march', A1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['A', 'sneak', A1], ['Bb', 'march', B1], ['C', 'march', C1], ['F', 'light', F1], ['Dm', 'sneak', D1], ['A', 'sneak', A1], ['Bb', 'light', B1], ['C', 'light', C1], ['F', 'march', F1], ['Bb', 'march', B1], ['C', 'march', C1], ['Dm', 'march', D1], ['F', 'light', F1], ['Bb', 'light', B1], ['C', 'light', C1], ['F', 'light', F1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['C', 'light', C1], ['F', 'light', F1], ['Bb', 'light', B1], ['C', 'march', C1], ['F', 'march', F1], ['F', 'light', F1], ['F', 'end']];
