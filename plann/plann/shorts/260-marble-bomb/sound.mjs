// [frame, effect, gain, pan]  frames come from the same words the shots use
export const cues = (w, S) => { const c = [], p = (f, k, g = 1, x = 0) => c.push([f, k, g, x]);
p(w(1), 'splash', 0.06); p(w(5), 'splash', 0.09); p(w(8) + 5, 'splash', 0.08); p(w(12), 'pop', 0.07); p(w(16) + 6, 'boom', 0.16);
  p(w(17) + 5, 'pop', 0.08); p(w(23) + 5, 'pop', 0.06); p(w(26), 'whoosh', 0.07); p(w(28), 'splash', 0.08); p(w(31) + 5, 'splash', 0.09); p(w(36), 'pop', 0.09); p(w(39) + 5, 'pop', 0.11);
  p(w(44) + 5, 'thud', 0.09); p(w(48) + 5, 'thud', 0.12); p(w(52) + 12, 'slide', 0.08); p(w(57), 'bubble', 0.1); p(w(60) + 14, 'clang', 0.1);
  p(w(62) + 3, 'chime', 0.1); p(w(65) + 4, 'splash', 0.1); p(w(70) + 5, 'splash', 0.11);
  p(w(73), 'splash', 0.07); p(w(76) + 5, 'splash', 0.08); p(w(79) + 4, 'thud', 0.16); p(w(82) + 5, 'pop', 0.09);
  p(w(85), 'hum', 0.07); p(w(87) + 5, 'whoosh', 0.1); p(w(92) + 5, 'whoosh', 0.1); p(w(95), 'jet', 0.09); p(w(100) + 5, 'whoosh', 0.08); p(w(106) + 5, 'pop', 0.09); p(w(108) + 5, 'wind', 0.06);
  p(w(110), 'jet', 0.06); p(w(118) + 5, 'pop', 0.08); p(w(122), 'click', 0.18); p(w(125) + 5, 'click', 0.13); p(w(130), 'hum', 0.05); p(w(136) + 13, 'chime', 0.11);
  p(w(139) + 5, 'pop', 0.08); p(w(141), 'jet', 0.09); p(w(143) + 5, 'jet', 0.13);
  p(w(148), 'splash', 0.09); p(w(151), 'splash', 0.09); p(w(156) + 4, 'splash', 0.1); p(w(160) + 14, 'boom', 0.14); p(w(163) + 5, 'crack', 0.16); p(w(163) + 14, 'pour', 0.12);
  p(w(165), 'jet', 0.07); p(w(169) + 5, 'crack', 0.14);
  p(w(173), 'wind', 0.05); p(w(177) + 13, 'wind', 0.06); p(w(185) + 5, 'hum', 0.05); p(w(190) + 6, 'wind', 0.05);
  p(w(196) + 5, 'chime', 0.07); p(w(200), 'whoosh', 0.05); p(w(202) + 5, 'splash', 0.1);
  return c; };
const F1 = [69, 0, 72, 69, 77, 0, 72, 0], C1 = [67, 0, 72, 67, 76, 0, 72, 0], B1 = [70, 0, 74, 70, 77, 0, 74, 0], D1 = [62, 0, 0, 65, 0, 0, 69, 0], G1 = [67, 0, 0, 70, 0, 0, 74, 0], A1 = [69, 0, 0, 73, 0, 0, 64, 0];
export const bars = [['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['F', 'light', F1], ['C', 'light', C1], ['Bb', 'light', B1], ['C', 'light', C1], ['Dm', 'sneak', D1], ['A', 'sneak', A1], ['F', 'light', F1], ['Bb', 'light', B1], ['C', 'light', C1], ['Dm', 'march', D1], ['Gm', 'march', G1], ['A', 'march', A1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['Bb', 'light', B1], ['C', 'light', C1], ['F', 'light', F1], ['C', 'light', C1], ['Dm', 'sneak', D1], ['A', 'sneak', A1], ['F', 'march', F1], ['Bb', 'march', B1], ['C', 'march', C1], ['F', 'march', F1], ['Bb', 'light', B1], ['C', 'light', C1], ['Dm', 'sneak', D1], ['C', 'light', C1], ['F', 'light', F1], ['F', 'end']];
