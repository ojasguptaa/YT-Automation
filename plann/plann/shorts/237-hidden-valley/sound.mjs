// [frame, effect, gain, pan]  frames come from the same words the shots use
export const cues = (w, S) => { const c = [], p = (f, k, g = 1, x = 0) => c.push([f, k, g, x]);
p(w(0), 'jet', 0.1); p(w(5) + 4, 'zip', 0.12); p(w(7) + 3, 'whoosh', 0.1); p(w(10) + 13, 'clang', 0.1); p(w(15) + 12, 'sting', 0.1);
  p(w(17), 'jet', 0.05); p(w(22), 'jet', 0.09); p(w(26) + 5, 'chime', 0.09); p(w(31) + 5, 'pop', 0.08); p(w(37) + 6, 'boom', 0.2);
  p(w(40) + 5, 'pop', 0.1); p(w(46) + 5, 'chime', 0.08); p(w(49) + 4, 'fizz', 0.07); p(w(58) + 5, 'boing', 0.07); p(w(61), 'wind', 0.05); p(w(65) + 5, 'knock', 0.12);
  p(w(67), 'brush', 0.08); p(w(72) + 5, 'brush', 0.1); p(w(74) + 12, 'sting', 0.09); p(w(82) + 5, 'pop', 0.08);
  p(w(85), 'hum', 0.04); p(w(89) + 5, 'pop', 0.13); p(w(92) + 5, 'chime', 0.1); p(w(97) + 6, 'sparkle', 0.16);
  p(w(103), 'run', 0.05); p(w(105) + 5, 'squelch', 0.1); p(w(108) + 5, 'pop', 0.12);
  p(w(110), 'whoosh', 0.09); p(w(113) + 4, 'flutter', 0.12); p(w(116) + 5, 'thud', 0.1); p(w(122) + 6, 'pop', 0.09); p(w(128) + 5, 'wind', 0.07);
  p(w(134) + 5, 'pop', 0.12); p(w(136), 'whoosh', 0.06); p(w(139) + 5, 'slide', 0.1); p(w(144) + 5, 'knock', 0.09); p(w(151) + 7, 'boing', 0.13);
  p(w(155), 'zip', 0.12); p(w(158) + 5, 'knock', 0.12); p(w(161), 'jet', 0.09); p(w(167) + 13, 'clink', 0.1); p(w(172) + 5, 'jet', 0.12);
  p(w(174), 'whoosh', 0.1); p(w(176) + 13, 'clang', 0.1); p(w(180) + 16, 'zip', 0.09); p(w(183) + 6, 'whoosh', 0.18);
  p(w(186), 'jet', 0.08); p(w(188) + 5, 'wind', 0.08);
  p(w(190), 'pop', 0.08); p(w(196) + 6, 'chime', 0.15);
  p(w(203), 'jet', 0.05); p(w(207) + 7, 'boing', 0.12);
  return c; };
const F1 = [69, 0, 72, 69, 77, 0, 72, 0], C1 = [67, 0, 72, 67, 76, 0, 72, 0], B1 = [70, 0, 74, 70, 77, 0, 74, 0], D1 = [62, 0, 0, 65, 0, 0, 69, 0], G1 = [67, 0, 0, 70, 0, 0, 74, 0], A1 = [69, 0, 0, 73, 0, 0, 64, 0];
export const bars = [['F', 'march', F1], ['C', 'march', C1], ['Dm', 'march', D1], ['Gm', 'march', G1], ['A', 'march', A1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['A', 'sneak', A1], ['Bb', 'march', B1], ['C', 'march', C1], ['F', 'light', F1], ['Dm', 'sneak', D1], ['A', 'sneak', A1], ['Bb', 'light', B1], ['C', 'light', C1], ['F', 'march', F1], ['Bb', 'march', B1], ['C', 'march', C1], ['Dm', 'march', D1], ['F', 'light', F1], ['Bb', 'light', B1], ['C', 'light', C1], ['F', 'light', F1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['C', 'light', C1], ['F', 'light', F1], ['Bb', 'light', B1], ['C', 'march', C1], ['F', 'march', F1], ['F', 'light', F1], ['F', 'end']];
