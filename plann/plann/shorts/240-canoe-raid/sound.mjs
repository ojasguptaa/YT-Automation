// [frame, effect, gain, pan]  frames come from the same words the shots use
export const cues = (w, S) => { const c = [], p = (f, k, g = 1, x = 0) => c.push([f, k, g, x]);
p(w(1), 'splash', 0.08); p(w(3) + 4, 'splash', 0.1); p(w(5) + 5, 'hum', 0.08); p(w(7) + 7, 'boing', 0.16);
  p(w(9) + 4, 'pop', 0.09); p(w(15) + 5, 'pop', 0.1); p(w(21) + 5, 'hum', 0.08); p(w(28) + 5, 'splash', 0.09); p(w(32) + 5, 'slide', 0.08); p(w(38) + 6, 'clang', 0.12);
  p(w(41), 'splash', 0.06); p(w(43) + 6, 'chime', 0.14);
  p(w(47), 'bubble', 0.1); p(w(49) + 5, 'splash', 0.14); p(w(53), 'splash', 0.07); p(w(56) + 5, 'pop', 0.11); p(w(61) + 5, 'chime', 0.12);
  p(w(63), 'wind', 0.08); p(w(65) + 5, 'splash', 0.16); p(w(69) + 4, 'splash', 0.1); p(w(72) + 5, 'pop', 0.1); p(w(75) + 5, 'wind', 0.08);
  p(w(79), 'brush', 0.09); p(w(82) + 5, 'brush', 0.12); p(w(86) + 4, 'splash', 0.12); p(w(90) + 6, 'splash', 0.12);
  p(w(94) + 4, 'hum', 0.07); p(w(97) + 5, 'splash', 0.08); p(w(101) + 3, 'clink', 0.12); p(w(104) + 5, 'clink', 0.14); p(w(107) + 6, 'bubble', 0.13);
  p(w(110) + 3, 'click', 0.12); p(w(113) + 4, 'click', 0.18); p(w(118) + 12, 'sting', 0.12); p(w(121) + 5, 'brush', 0.08);
  p(w(128) + 4, 'splash', 0.07); p(w(134) + 5, 'wind', 0.06); p(w(139) + 5, 'click', 0.18);
  p(w(142), 'splash', 0.05); p(w(145) + 4, 'boom', 0.2); p(w(151) + 5, 'boom', 0.18); p(w(156) + 6, 'bubble', 0.12);
  p(w(162) + 5, 'pop', 0.09); p(w(166) + 6, 'thud', 0.1); p(w(170) + 4, 'pop', 0.08); p(w(173) + 4, 'pop', 0.08); p(w(178) + 4, 'run', 0.09); p(w(183), 'wind', 0.07); p(w(185) + 6, 'chime', 0.12);
  p(w(188) + 4, 'hum', 0.05); p(w(197) + 5, 'wind', 0.08);
  p(w(204), 'hum', 0.04); p(w(207) + 4, 'pop', 0.08); p(w(213) + 6, 'chime', 0.13);
  return c; };
const F1 = [69, 0, 72, 69, 77, 0, 72, 0], C1 = [67, 0, 72, 67, 76, 0, 72, 0], B1 = [70, 0, 74, 70, 77, 0, 74, 0], D1 = [62, 0, 0, 65, 0, 0, 69, 0], G1 = [67, 0, 0, 70, 0, 0, 74, 0], A1 = [69, 0, 0, 73, 0, 0, 64, 0];
export const bars = [['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['F', 'light', F1], ['C', 'light', C1], ['Bb', 'light', B1], ['C', 'light', C1], ['Dm', 'sneak', D1], ['A', 'sneak', A1], ['F', 'light', F1], ['Bb', 'light', B1], ['C', 'light', C1], ['Dm', 'march', D1], ['Gm', 'march', G1], ['A', 'march', A1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['Bb', 'light', B1], ['C', 'light', C1], ['F', 'light', F1], ['C', 'light', C1], ['Dm', 'sneak', D1], ['A', 'sneak', A1], ['F', 'march', F1], ['Bb', 'march', B1], ['C', 'march', C1], ['F', 'march', F1], ['Bb', 'light', B1], ['C', 'light', C1], ['Dm', 'sneak', D1], ['C', 'light', C1], ['F', 'light', F1], ['F', 'end']];
