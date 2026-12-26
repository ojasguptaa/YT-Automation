// [frame, effect, gain, pan]  frames come from the same words the shots use
export const cues = (w, S) => { const c = [], p = (f, k, g = 1, x = 0) => c.push([f, k, g, x]);
p(w(0), 'jet', 0.1); p(w(4) + 4, 'whoosh', 0.1); p(w(11), 'click', 0.14); p(w(17) + 7, 'boing', 0.11);
  p(w(19) + 5, 'pop', 0.09); p(w(25) + 5, 'crack', 0.13); p(w(29) + 5, 'poof', 0.12); p(w(35) + 4, 'crack', 0.12); p(w(43) + 5, 'click', 0.14);
  p(w(46), 'jet', 0.09); p(w(53), 'wind', 0.08); p(w(59) + 6, 'thud', 0.09);
  p(w(62), 'chime', 0.08); p(w(65) + 5, 'pop', 0.08); p(w(72), 'click', 0.1); p(w(78) + 5, 'flutter', 0.12); p(w(83) + 12, 'sting', 0.1);
  p(w(86), 'jet', 0.06); p(w(90) + 5, 'flutter', 0.14);
  p(w(93), 'jet', 0.09); p(w(100) + 5, 'boing', 0.12); p(w(104) + 4, 'click', 0.18);
  p(w(109) + 5, 'whoosh', 0.1); p(w(113) + 5, 'pop', 0.09); p(w(119) + 5, 'whoosh', 0.1); p(w(125) + 6, 'boing', 0.11);
  p(w(129), 'jet', 0.08); p(w(135) + 6, 'splash', 0.09);
  p(w(138) + 5, 'pop', 0.1); p(w(141) + 4, 'whoosh', 0.14);
  p(w(146) + 5, 'pop', 0.07); p(w(153) + 5, 'chime', 0.09); p(w(156), 'brush', 0.12); p(w(163) + 4, 'flutter', 0.09); p(w(166) + 13, 'pop', 0.06);
  p(w(170), 'flutter', 0.12); p(w(173) + 5, 'slide', 0.08); p(w(179) + 30, 'chime', 0.08);
  p(w(181) + 13, 'pop', 0.08); p(w(185) + 5, 'chime', 0.1); p(w(191) + 5, 'sparkle', 0.12);
  p(w(198) + 4, 'hum', 0.04); p(w(204) + 7, 'chime', 0.13);
  return c; };
const F1 = [69, 0, 72, 69, 77, 0, 72, 0], C1 = [67, 0, 72, 67, 76, 0, 72, 0], B1 = [70, 0, 74, 70, 77, 0, 74, 0], D1 = [62, 0, 0, 65, 0, 0, 69, 0], G1 = [67, 0, 0, 70, 0, 0, 74, 0], A1 = [69, 0, 0, 73, 0, 0, 64, 0];
export const bars = [['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['F', 'light', F1], ['C', 'light', C1], ['Bb', 'light', B1], ['C', 'light', C1], ['Dm', 'sneak', D1], ['A', 'sneak', A1], ['F', 'light', F1], ['Bb', 'light', B1], ['C', 'light', C1], ['Dm', 'march', D1], ['Gm', 'march', G1], ['A', 'march', A1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['Bb', 'light', B1], ['C', 'light', C1], ['F', 'light', F1], ['C', 'light', C1], ['Dm', 'sneak', D1], ['A', 'sneak', A1], ['F', 'march', F1], ['Bb', 'march', B1], ['C', 'march', C1], ['F', 'march', F1], ['Bb', 'light', B1], ['C', 'light', C1], ['Dm', 'sneak', D1], ['C', 'light', C1], ['F', 'light', F1], ['F', 'end']];
