// [frame, effect, gain, pan]  frames come from the same words the shots use
export const cues = (w, S) => { const c = [], p = (f, k, g = 1, x = 0) => c.push([f, k, g, x]);
p(w(1), 'hum', 0.05); p(w(2) + 4, 'splash', 0.16); p(w(4) + 5, 'whoosh', 0.1); p(w(7) + 5, 'boom', 0.2); p(w(8) + 14, 'sting', 0.09);
  p(w(10) + 5, 'wind', 0.1); p(w(14) + 6, 'ice', 0.12); p(w(18) + 5, 'chime', 0.1); p(w(23) + 6, 'splash', 0.08); p(w(28), 'wind', 0.07); p(w(33) + 6, 'ice', 0.2);
  p(w(37) + 5, 'hum', 0.1); p(w(39) + 6, 'thud', 0.12);
  p(w(41) + 4, 'whoosh', 0.14); p(w(43) + 5, 'splash', 0.16); p(w(47) + 5, 'click', 0.12); p(w(51) + 6, 'ice', 0.18); p(w(57) + 6, 'boing', 0.12);
  p(w(64) + 6, 'ice', 0.12); p(w(70) + 5, 'click', 0.12); p(w(74) + 5, 'hum', 0.1);
  p(w(76) + 4, 'pop', 0.08); p(w(80) + 6, 'ice', 0.2);
  p(w(84), 'bubble', 0.08); p(w(85) + 5, 'splash', 0.1); p(w(90) + 6, 'whoosh', 0.14); p(w(94) + 7, 'chime', 0.12);
  p(w(97) + 4, 'pop', 0.1); p(w(100) + 5, 'bubble', 0.12); p(w(103), 'bubble', 0.08); p(w(105) + 6, 'whoosh', 0.12); p(w(108) + 4, 'slide', 0.1); p(w(113) + 6, 'splash', 0.12);
  p(w(115) + 6, 'boom', 0.2);
  p(w(118) + 6, 'wind', 0.08); p(w(124) + 5, 'crack', 0.1); p(w(127) + 6, 'fizz', 0.1);
  p(w(132) + 5, 'pop', 0.12); p(w(136) + 6, 'chime', 0.12); p(w(142), 'clang', 0.07); p(w(144) + 6, 'clang', 0.14);
  p(w(149) + 5, 'splash', 0.08); p(w(151), 'jet', 0.1); p(w(155) + 6, 'bubble', 0.14);
  p(w(159), 'wind', 0.05); p(w(164) + 6, 'chime', 0.14); p(w(169), 'brush', 0.1); p(w(172) + 13, 'chime', 0.1);
  p(w(174) + 5, 'pop', 0.12); p(w(177) + 5, 'whoosh', 0.1); p(w(183), 'chime', 0.09); p(w(186) + 6, 'chime', 0.14); p(w(190), 'room', 0.05); p(w(196) + 7, 'sparkle', 0.16);
  return c; };
const F1 = [69, 0, 72, 69, 77, 0, 72, 0], C1 = [67, 0, 72, 67, 76, 0, 72, 0], B1 = [70, 0, 74, 70, 77, 0, 74, 0], D1 = [62, 0, 0, 65, 0, 0, 69, 0], G1 = [67, 0, 0, 70, 0, 0, 74, 0], A1 = [69, 0, 0, 73, 0, 0, 64, 0];
export const bars = [['F', 'light', F1], ['Bb', 'light', B1], ['C', 'light', C1], ['F', 'light', F1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['Bb', 'light', B1], ['C', 'light', C1], ['Dm', 'march', D1], ['A', 'march', A1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['A', 'sneak', A1], ['Bb', 'light', B1], ['C', 'light', C1], ['F', 'light', F1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['A', 'sneak', A1], ['Dm', 'sneak', D1], ['A', 'sneak', A1], ['Bb', 'march', B1], ['C', 'march', C1], ['F', 'march', F1], ['Bb', 'light', B1], ['C', 'light', C1], ['F', 'light', F1], ['Bb', 'light', B1], ['F', 'light', F1], ['C', 'light', C1], ['F', 'light', F1], ['F', 'end']];
