// [frame, effect, gain, pan]  frames come from the same words the shots use
export const cues = (w, S) => { const c = [], p = (f, k, g = 1, x = 0) => c.push([f, k, g, x]);
p(w(0), 'jet', 0.07); p(w(5) + 5, 'flutter', 0.14); p(w(11), 'splash', 0.07); p(w(14) + 5, 'thud', 0.1); p(w(16) + 7, 'boing', 0.13);
  p(w(18) + 4, 'pop', 0.08); p(w(20) + 4, 'hum', 0.08); p(w(23) + 5, 'boom', 0.18); p(w(27) + 8, 'bubble', 0.07); p(w(35), 'splash', 0.08); p(w(36) + 5, 'whoosh', 0.08); p(w(41) + 6, 'chime', 0.09);
  p(w(44) + 5, 'splash', 0.09); p(w(50), 'jet', 0.06); p(w(57) + 6, 'boing', 0.12); p(w(59) + 5, 'pop', 0.11); p(w(61) + 5, 'pop', 0.11); p(w(65) + 5, 'thud', 0.09);
  p(w(69), 'jet', 0.07); p(w(73) + 5, 'wind', 0.13); p(w(78) + 5, 'pop', 0.08); p(w(80), 'whoosh', 0.1); p(w(82) + 6, 'splash', 0.16);
  p(w(88) + 12, 'sting', 0.1); p(w(91) + 5, 'flutter', 0.12); p(w(93), 'bubble', 0.08); p(w(96) + 5, 'splash', 0.11);
  p(w(99), 'click', 0.12); p(w(100), 'click', 0.12); p(w(102), 'click', 0.12); p(w(103) + 4, 'pop', 0.09); p(w(106) + 6, 'boing', 0.14); p(w(110) + 5, 'splash', 0.09);
  p(w(113) + 4, 'wind', 0.06); p(w(115) + 5, 'jet', 0.1); p(w(117) + 5, 'pop', 0.07); p(w(120), 'jet', 0.09); p(w(123) + 5, 'splash', 0.13);
  p(w(126) + 3, 'crack', 0.14); p(w(128) + 5, 'boom', 0.16); p(w(133) + 5, 'jet', 0.09); p(w(137), 'crack', 0.07); p(w(141) + 5, 'whoosh', 0.1);
  p(w(144) + 8, 'crack', 0.1); p(w(147) + 5, 'flutter', 0.14); p(w(152) + 5, 'pop', 0.09); p(w(155) + 5, 'jet', 0.1);
  p(w(158), 'bubble', 0.08); p(w(160) + 14, 'boom', 0.18); p(w(164) + 5, 'fizz', 0.08); p(w(167) + 6, 'clang', 0.12);
  p(w(169), 'slide', 0.08); p(w(171) + 5, 'clang', 0.13); p(w(178), 'hum', 0.06); p(w(183) + 5, 'pop', 0.08);
  p(w(184) + 3, 'splash', 0.1); p(w(187) + 6, 'boing', 0.15);
  p(w(190) + 3, 'chime', 0.06); p(w(195) + 5, 'boom', 0.12); p(w(199) + 6, 'bubble', 0.15);
  p(w(201), 'jet', 0.07); p(w(204) + 4, 'pop', 0.08); p(w(208) + 6, 'chime', 0.16);
  return c; };
const F1 = [69, 0, 72, 69, 77, 0, 72, 0], C1 = [67, 0, 72, 67, 76, 0, 72, 0], B1 = [70, 0, 74, 70, 77, 0, 74, 0], D1 = [62, 0, 0, 65, 0, 0, 69, 0], G1 = [67, 0, 0, 70, 0, 0, 74, 0], A1 = [69, 0, 0, 73, 0, 0, 64, 0];
export const bars = [['F', 'light', F1], ['Bb', 'light', B1], ['C', 'light', C1], ['F', 'light', F1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['Bb', 'light', B1], ['C', 'light', C1], ['Dm', 'march', D1], ['A', 'march', A1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['A', 'sneak', A1], ['Bb', 'light', B1], ['C', 'light', C1], ['F', 'light', F1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['A', 'sneak', A1], ['Dm', 'sneak', D1], ['A', 'sneak', A1], ['Bb', 'march', B1], ['C', 'march', C1], ['F', 'march', F1], ['Bb', 'light', B1], ['C', 'light', C1], ['F', 'light', F1], ['Bb', 'light', B1], ['F', 'light', F1], ['C', 'light', C1], ['F', 'light', F1], ['F', 'end']];
