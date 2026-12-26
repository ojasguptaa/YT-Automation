// [frame, effect, gain, pan]  frames come from the same words the shots use
export const cues = (w, S) => { const c = [], p = (f, k, g = 1, x = 0) => c.push([f, k, g, x]);
p(w(0), 'run', 0.08); p(w(3) + 4, 'whoosh', 0.12); p(w(6) + 6, 'jet', 0.1); p(w(9) + 4, 'pop', 0.1); p(w(13) + 8, 'boing', 0.15);
  p(w(17), 'wind', 0.06); p(w(21) + 5, 'splash', 0.08); p(w(25), 'fizz', 0.08); p(w(27) + 5, 'whoosh', 0.14); p(w(30), 'knock', 0.1); p(w(32) + 5, 'knock', 0.12);
  p(w(38) + 6, 'chime', 0.12); p(w(43) + 5, 'jet', 0.09); p(w(47), 'hum', 0.05); p(w(51) + 5, 'pop', 0.09); p(w(55) + 6, 'click', 0.2);
  p(w(58) + 4, 'clink', 0.12); p(w(63) + 5, 'pour', 0.08); p(w(66), 'run', 0.07); p(w(69) + 5, 'pop', 0.08); p(w(76) + 7, 'boing', 0.12);
  p(w(80) + 13, 'clang', 0.1); p(w(84), 'bigclang', 0.12); p(w(87) + 6, 'crack', 0.18);
  p(w(89), 'click', 0.14); p(w(91) + 4, 'click', 0.18); p(w(93) + 7, 'thud', 0.1); p(w(98) + 12, 'sting', 0.11);
  p(w(100), 'run', 0.13); p(w(104) + 5, 'clang', 0.12); p(w(108) + 4, 'jet', 0.16);
  p(w(110), 'jet', 0.08); p(w(116), 'wind', 0.06); p(w(120) + 6, 'boing', 0.12); p(w(122) + 4, 'slide', 0.12); p(w(126) + 6, 'thud', 0.12);
  p(w(129), 'slide', 0.07); p(w(135) + 4, 'run', 0.08); p(w(140), 'jet', 0.09); p(w(147) + 6, 'whoosh', 0.16);
  p(w(150), 'hum', 0.06); p(w(153) + 5, 'slide', 0.12); p(w(158) + 6, 'whoosh', 0.18);
  p(w(159), 'jet', 0.09); p(w(162) + 5, 'jet', 0.07); p(w(166) + 5, 'poof', 0.12);
  p(w(172) + 14, 'chime', 0.1); p(w(177), 'crack', 0.12); p(w(179) + 5, 'crack', 0.14); p(w(185) + 12, 'sting', 0.09);
  p(w(187) + 16, 'slide', 0.05); p(w(190) + 6, 'thud', 0.16); p(w(194) + 5, 'pop', 0.12);
  p(w(199) + 5, 'thud', 0.09); p(w(206) + 6, 'knock', 0.1); p(w(209), 'hum', 0.04); p(w(214), 'chime', 0.08); p(w(217) + 6, 'sparkle', 0.18);
  return c; };
const F1 = [69, 0, 72, 69, 77, 0, 72, 0], C1 = [67, 0, 72, 67, 76, 0, 72, 0], B1 = [70, 0, 74, 70, 77, 0, 74, 0], D1 = [62, 0, 0, 65, 0, 0, 69, 0], G1 = [67, 0, 0, 70, 0, 0, 74, 0], A1 = [69, 0, 0, 73, 0, 0, 64, 0];
export const bars = [['F', 'light', F1], ['Bb', 'light', B1], ['C', 'light', C1], ['F', 'light', F1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['Bb', 'light', B1], ['C', 'light', C1], ['Dm', 'march', D1], ['A', 'march', A1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['A', 'sneak', A1], ['Bb', 'light', B1], ['C', 'light', C1], ['F', 'light', F1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['A', 'sneak', A1], ['Dm', 'sneak', D1], ['A', 'sneak', A1], ['Bb', 'march', B1], ['C', 'march', C1], ['F', 'march', F1], ['Bb', 'light', B1], ['C', 'light', C1], ['F', 'light', F1], ['Bb', 'light', B1], ['F', 'light', F1], ['C', 'light', C1], ['F', 'light', F1], ['F', 'end']];
