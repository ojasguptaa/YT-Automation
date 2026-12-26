// [frame, effect, gain, pan]  frames come from the same words the shots use
export const cues = (w, S) => { const c = [], p = (f, k, g = 1, x = 0) => c.push([f, k, g, x]);
p(w(2), 'pop', 0.09); p(w(6) + 4, 'click', 0.14); p(w(9) + 6, 'boing', 0.13); p(w(12) + 5, 'hum', 0.07); p(w(16) + 5, 'whoosh', 0.13);
  p(w(19) + 5, 'pop', 0.09); p(w(22), 'crack', 0.12); p(w(24), 'flutter', 0.12); p(w(26) + 5, 'thud', 0.12); p(w(34) + 5, 'run', 0.09);
  p(w(41), 'squelch', 0.06); p(w(43) + 5, 'squelch', 0.12); p(w(47) + 3, 'chime', 0.1); p(w(49) + 5, 'chime', 0.12); p(w(54) + 6, 'brush', 0.1);
  p(w(57), 'run', 0.05); p(w(61) + 5, 'hum', 0.07); p(w(65) + 5, 'pop', 0.1); p(w(70) + 5, 'pop', 0.12); p(w(74) + 5, 'thud', 0.09); p(w(81) + 5, 'whoosh', 0.09); p(w(87) + 6, 'clink', 0.1);
  p(w(90), 'wind', 0.05); p(w(94) + 5, 'pop', 0.09); p(w(100) + 5, 'click', 0.1); p(w(106) + 6, 'boing', 0.12);
  p(w(109), 'hum', 0.05); p(w(113) + 5, 'pop', 0.09); p(w(115), 'click', 0.14); p(w(117) + 5, 'click', 0.18);
  p(w(120), 'run', 0.06); p(w(124) + 12, 'sting', 0.1); p(w(126) + 5, 'slide', 0.12);
  p(w(130), 'hum', 0.05); p(w(134) + 5, 'splash', 0.12); p(w(136) + 5, 'splash', 0.1);
  p(w(138), 'run', 0.08); p(w(143) + 3, 'whoosh', 0.16); p(w(149) + 5, 'poof', 0.16);
  p(w(151), 'wind', 0.07); p(w(155) + 5, 'ice', 0.12); p(w(161) + 5, 'pop', 0.09); p(w(169) + 13, 'chime', 0.07); p(w(172), 'slide', 0.1); p(w(177) + 5, 'ice', 0.14); p(w(180) + 6, 'splash', 0.12);
  p(w(183) + 4, 'pop', 0.12); p(w(185) + 4, 'pop', 0.12); p(w(187) + 4, 'pop', 0.12); p(w(194) + 14, 'chime', 0.12);
  p(w(198) + 4, 'pop', 0.09); p(w(203) + 4, 'run', 0.07); p(w(206) + 6, 'jet', 0.1);
  p(w(208), 'jet', 0.08); p(w(213) + 4, 'fizz', 0.12); p(w(216) + 7, 'splash', 0.13); p(w(220) + 6, 'wind', 0.09);
  return c; };
const F1 = [69, 0, 72, 69, 77, 0, 72, 0], C1 = [67, 0, 72, 67, 76, 0, 72, 0], B1 = [70, 0, 74, 70, 77, 0, 74, 0], D1 = [62, 0, 0, 65, 0, 0, 69, 0], G1 = [67, 0, 0, 70, 0, 0, 74, 0], A1 = [69, 0, 0, 73, 0, 0, 64, 0];
export const bars = [['F', 'light', F1], ['Bb', 'light', B1], ['C', 'light', C1], ['F', 'light', F1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['Bb', 'light', B1], ['C', 'light', C1], ['Dm', 'march', D1], ['A', 'march', A1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['A', 'sneak', A1], ['Bb', 'light', B1], ['C', 'light', C1], ['F', 'light', F1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['A', 'sneak', A1], ['Dm', 'sneak', D1], ['A', 'sneak', A1], ['Bb', 'march', B1], ['C', 'march', C1], ['F', 'march', F1], ['Bb', 'light', B1], ['C', 'light', C1], ['F', 'light', F1], ['Bb', 'light', B1], ['F', 'light', F1], ['C', 'light', C1], ['F', 'light', F1], ['F', 'end']];
