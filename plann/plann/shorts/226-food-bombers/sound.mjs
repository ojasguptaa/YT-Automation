// [frame, effect, gain, pan]  frames come from the same words the shots use
export const cues = (w, S) => { const c = [], p = (f, k, g = 1, x = 0) => c.push([f, k, g, x]);
p(w(0), 'jet', 0.12); p(w(4) + 5, 'whoosh', 0.1); p(w(7) + 5, 'chime', 0.09); p(w(12), 'whoosh', 0.09); p(w(15) + 6, 'thud', 0.16); p(w(20) + 13, 'chime', 0.1);
  p(w(23) + 6, 'wind', 0.08); p(w(33) + 5, 'wind', 0.07); p(w(37) + 12, 'sting', 0.08); p(w(42) + 5, 'pop', 0.12); p(w(44) + 5, 'pop', 0.1); p(w(48) + 6, 'pour', 0.12);
  p(w(53) + 5, 'thud', 0.1); p(w(58) + 14, 'clang', 0.11);
  p(w(61) + 4, 'click', 0.14); p(w(66) + 5, 'pop', 0.1); p(w(72) + 6, 'pop', 0.14);
  p(w(75), 'jet', 0.1); p(w(80) + 6, 'jet', 0.1); p(w(83) + 5, 'flutter', 0.14); p(w(88) + 8, 'hum', 0.04);
  p(w(92) + 5, 'jet', 0.12); p(w(98) + 6, 'whoosh', 0.12); p(w(102) + 5, 'slide', 0.12); p(w(106) + 14, 'slide', 0.08);
  p(w(108) + 5, 'wind', 0.08); p(w(109) + 14, 'chime', 0.1);
  p(w(114) + 5, 'pop', 0.12); p(w(116), 'whoosh', 0.08); p(w(120) + 4, 'whoosh', 0.12); p(w(122) + 6, 'thud', 0.16); p(w(123) + 6, 'thud', 0.16); p(w(125) + 6, 'thud', 0.16); p(w(132) + 6, 'poof', 0.18);
  p(w(135) + 4, 'run', 0.14); p(w(141) + 5, 'flutter', 0.12); p(w(144) + 5, 'flutter', 0.14); p(w(147) + 14, 'chime', 0.1);
  p(w(150) + 4, 'jet', 0.07); p(w(155) + 5, 'jet', 0.1); p(w(158), 'thud', 0.08); p(w(161) + 5, 'thud', 0.12); p(w(163) + 6, 'chime', 0.12);
  p(w(166) + 5, 'jet', 0.08); p(w(171) + 5, 'whoosh', 0.07); p(w(175) + 7, 'chime', 0.14);
  p(w(178) + 5, 'click', 0.16); p(w(180) + 4, 'click', 0.14); p(w(182) + 6, 'brush', 0.12); p(w(184) + 8, 'sparkle', 0.18);
  return c; };
const F1 = [69, 0, 72, 69, 77, 0, 72, 0], C1 = [67, 0, 72, 67, 76, 0, 72, 0], B1 = [70, 0, 74, 70, 77, 0, 74, 0], D1 = [62, 0, 0, 65, 0, 0, 69, 0], G1 = [67, 0, 0, 70, 0, 0, 74, 0], A1 = [69, 0, 0, 73, 0, 0, 64, 0];
export const bars = [['Dm', 'march', D1], ['Gm', 'march', G1], ['A', 'march', A1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['A', 'sneak', A1], ['Dm', 'march', D1], ['A', 'march', A1], ['F', 'light', F1], ['Bb', 'light', B1], ['C', 'light', C1], ['Dm', 'march', D1], ['Gm', 'march', G1], ['A', 'march', A1], ['Bb', 'light', B1], ['C', 'light', C1], ['Dm', 'march', D1], ['Gm', 'march', G1], ['Bb', 'march', B1], ['C', 'march', C1], ['F', 'march', F1], ['Dm', 'sneak', D1], ['A', 'sneak', A1], ['Bb', 'light', B1], ['C', 'light', C1], ['F', 'light', F1], ['F', 'light', F1], ['C', 'light', C1], ['Bb', 'light', B1], ['C', 'light', C1], ['F', 'light', F1], ['F', 'end']];
