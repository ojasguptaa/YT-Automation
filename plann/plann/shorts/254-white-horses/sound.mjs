// [frame, effect, gain, pan]  frames come from the same words the shots use
export const cues = (w, S) => { const c = [], p = (f, k, g = 1, x = 0) => c.push([f, k, g, x]);
p(w(0), 'run', 0.12); p(w(4), 'run', 0.12); p(w(7) + 5, 'flutter', 0.09); p(w(14) + 7, 'boing', 0.12);
  p(w(16) + 5, 'pop', 0.08); p(w(21), 'wind', 0.06); p(w(28), 'run', 0.09); p(w(37) + 5, 'pop', 0.07); p(w(40), 'chime', 0.09); p(w(43) + 5, 'sparkle', 0.13);
  p(w(46), 'thud', 0.09); p(w(48) + 5, 'thud', 0.12); p(w(53), 'hum', 0.05); p(w(58) + 5, 'pour', 0.1); p(w(59) + 12, 'sting', 0.09);
  p(w(62), 'flutter', 0.08); p(w(67), 'run', 0.08); p(w(74) + 5, 'pop', 0.08); p(w(78) + 5, 'chime', 0.09);
  p(w(82) + 4, 'chime', 0.1); p(w(87) + 5, 'click', 0.13); p(w(90), 'click', 0.08); p(w(92) + 5, 'pop', 0.1); p(w(95) + 5, 'thud', 0.13);
  p(w(100), 'run', 0.09); p(w(105), 'run', 0.13); p(w(110), 'crack', 0.08); p(w(113) + 5, 'crack', 0.12);
  p(w(117) + 5, 'flutter', 0.12); p(w(123), 'crack', 0.13); p(w(124) + 5, 'crack', 0.12); p(w(127) + 5, 'click', 0.12);
  p(w(130), 'thud', 0.08); p(w(137) + 5, 'pop', 0.09); p(w(139) + 4, 'crack', 0.12); p(w(141) + 14, 'chime', 0.1);
  p(w(143) + 5, 'pop', 0.14); p(w(150), 'run', 0.09); p(w(157), 'run', 0.12); p(w(163), 'jet', 0.06); p(w(169) + 5, 'jet', 0.07);
  p(w(171) + 5, 'pop', 0.07); p(w(175), 'chime', 0.1); p(w(178) + 6, 'pop', 0.1);
  p(w(183), 'chime', 0.09); p(w(186) + 6, 'sparkle', 0.17);
  return c; };
const F1 = [69, 0, 72, 69, 77, 0, 72, 0], C1 = [67, 0, 72, 67, 76, 0, 72, 0], B1 = [70, 0, 74, 70, 77, 0, 74, 0], D1 = [62, 0, 0, 65, 0, 0, 69, 0], G1 = [67, 0, 0, 70, 0, 0, 74, 0], A1 = [69, 0, 0, 73, 0, 0, 64, 0];
export const bars = [['F', 'march', F1], ['C', 'march', C1], ['Dm', 'march', D1], ['Gm', 'march', G1], ['A', 'march', A1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['A', 'sneak', A1], ['Bb', 'march', B1], ['C', 'march', C1], ['F', 'light', F1], ['Dm', 'sneak', D1], ['A', 'sneak', A1], ['Bb', 'light', B1], ['C', 'light', C1], ['F', 'march', F1], ['Bb', 'march', B1], ['C', 'march', C1], ['Dm', 'march', D1], ['F', 'light', F1], ['Bb', 'light', B1], ['C', 'light', C1], ['F', 'light', F1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['C', 'light', C1], ['F', 'light', F1], ['Bb', 'light', B1], ['C', 'march', C1], ['F', 'march', F1], ['F', 'light', F1], ['F', 'end']];
