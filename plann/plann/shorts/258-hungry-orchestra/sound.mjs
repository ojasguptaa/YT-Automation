// [frame, effect, gain, pan]  frames come from the same words the shots use
export const cues = (w, S) => { const c = [], p = (f, k, g = 1, x = 0) => c.push([f, k, g, x]);
p(w(1), 'hum', 0.06); p(w(3) + 6, 'clink', 0.1); p(w(9), 'chime', 0.09); p(w(12) + 7, 'boing', 0.11);
  p(w(14) + 5, 'pop', 0.08); p(w(18), 'thud', 0.08); p(w(21) + 5, 'clang', 0.1); p(w(25) + 5, 'wind', 0.07); p(w(34) + 5, 'wind', 0.05);
  p(w(40) + 5, 'pop', 0.13); p(w(44) + 5, 'chime', 0.11); p(w(48), 'jet', 0.11); p(w(54) + 5, 'jet', 0.09); p(w(58) + 4, 'crack', 0.13);
  p(w(64) + 5, 'pop', 0.09); p(w(70) + 5, 'thud', 0.1);
  p(w(74) + 5, 'knock', 0.1); p(w(76), 'click', 0.12); p(w(79) + 5, 'pop', 0.09); p(w(84) + 10, 'thud', 0.12); p(w(87) + 12, 'clang', 0.12);
  p(w(92) + 5, 'pour', 0.1); p(w(97) + 5, 'pop', 0.08); p(w(99), 'whoosh', 0.09); p(w(103) + 5, 'chime', 0.1); p(w(105), 'whoosh', 0.1); p(w(108) + 5, 'pop', 0.12);
  p(w(111), 'flutter', 0.08); p(w(116) + 5, 'pop', 0.12); p(w(120), 'hum', 0.05); p(w(126) + 5, 'pop', 0.09); p(w(131) + 7, 'boing', 0.1);
  p(w(134), 'click', 0.08); p(w(138), 'boom', 0.13); p(w(142) + 4, 'boom', 0.15); p(w(145) + 5, 'thud', 0.09); p(w(150) + 5, 'pop', 0.1);
  p(w(156) + 5, 'clang', 0.09); p(w(159) + 5, 'chime', 0.1); p(w(163) + 5, 'boing', 0.1);
  p(w(167), 'chime', 0.07); p(w(172) + 5, 'chime', 0.09); p(w(177) + 5, 'click', 0.11);
  p(w(178) + 4, 'pop', 0.07); p(w(184) + 5, 'pop', 0.07); p(w(190) + 5, 'chime', 0.08);
  p(w(193), 'chime', 0.1); p(w(196) + 6, 'sparkle', 0.17);
  return c; };
const F1 = [69, 0, 72, 69, 77, 0, 72, 0], C1 = [67, 0, 72, 67, 76, 0, 72, 0], B1 = [70, 0, 74, 70, 77, 0, 74, 0], D1 = [62, 0, 0, 65, 0, 0, 69, 0], G1 = [67, 0, 0, 70, 0, 0, 74, 0], A1 = [69, 0, 0, 73, 0, 0, 64, 0];
export const bars = [['Dm', 'march', D1], ['Gm', 'march', G1], ['A', 'march', A1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['A', 'sneak', A1], ['Dm', 'march', D1], ['A', 'march', A1], ['F', 'light', F1], ['Bb', 'light', B1], ['C', 'light', C1], ['Dm', 'march', D1], ['Gm', 'march', G1], ['A', 'march', A1], ['Bb', 'light', B1], ['C', 'light', C1], ['Dm', 'march', D1], ['Gm', 'march', G1], ['Bb', 'march', B1], ['C', 'march', C1], ['F', 'march', F1], ['Dm', 'sneak', D1], ['A', 'sneak', A1], ['Bb', 'light', B1], ['C', 'light', C1], ['F', 'light', F1], ['F', 'light', F1], ['C', 'light', C1], ['Bb', 'light', B1], ['C', 'light', C1], ['F', 'light', F1], ['F', 'end']];
