// [frame, effect, gain, pan]  frames come from the same words the shots use
export const cues = (w, S) => { const c = [], p = (f, k, g = 1, x = 0) => c.push([f, k, g, x]);
p(w(1), 'hum', 0.09); p(w(4), 'slide', 0.07); p(w(7) + 5, 'wind', 0.12); p(w(10) + 6, 'chime', 0.16);
  p(w(13) + 6, 'thud', 0.14); p(w(17) + 5, 'pop', 0.1); p(w(23) + 5, 'wind', 0.14); p(w(28) + 6, 'wind', 0.1); p(w(30) + 5, 'knock', 0.14); p(w(32) + 5, 'knock', 0.14); p(w(34) + 5, 'knock', 0.16);
  p(w(38) + 5, 'chime', 0.12); p(w(42) + 5, 'clang', 0.14); p(w(46) + 5, 'boing', 0.2); p(w(46) + 12, 'boing', 0.12); p(w(51), 'hum', 0.09);
  p(w(55) + 5, 'pop', 0.12); p(w(58) + 6, 'chime', 0.12); p(w(63), 'hum', 0.09); p(w(68) + 6, 'boing', 0.14); p(w(74) + 5, 'click', 0.16); p(w(77) + 6, 'pop', 0.14);
  p(w(82) + 5, 'clink', 0.14); p(w(88) + 5, 'click', 0.16); p(w(91) + 6, 'chime', 0.14); p(w(93), 'slide', 0.07); p(w(96) + 5, 'sparkle', 0.12); p(w(102), 'slide', 0.07); p(w(106) + 5, 'click', 0.18); p(w(109) + 6, 'whoosh', 0.16);
  p(w(112), 'run', 0.07); p(w(115) + 5, 'thud', 0.12); p(w(120), 'pop', 0.06); p(w(126) + 6, 'pop', 0.14); p(w(132) + 5, 'knock', 0.12); p(w(139) + 12, 'sting', 0.12);
  p(w(142) + 5, 'chime', 0.14); p(w(143) - 2, 'flutter', 0.07); p(w(149) + 6, 'click', 0.14); p(w(151) + 5, 'thud', 0.12); p(w(154) + 5, 'jet', 0.12); p(w(156) + 5, 'squelch', 0.14); p(w(159) + 5, 'clang', 0.12); p(w(162) + 5, 'scrub', 0.14);
  p(w(166) + 5, 'wind', 0.12); p(w(171) + 6, 'flutter', 0.12); p(w(178) + 12, 'sting', 0.12);
  p(w(182) + 5, 'click', 0.12); p(w(187) + 5, 'run', 0.12); p(w(190), 'hum', 0.08); p(w(193) + 6, 'whoosh', 0.14); p(w(198) + 6, 'chime', 0.14);
  p(w(201), 'hum', 0.07); p(w(206), 'pop', 0.06); p(w(208) + 5, 'clink', 0.18); p(w(208) + 12, 'sparkle', 0.16);
  return c; };
const F1 = [69, 0, 72, 69, 77, 0, 72, 0], C1 = [67, 0, 72, 67, 76, 0, 72, 0], B1 = [70, 0, 74, 70, 77, 0, 74, 0], D1 = [62, 0, 0, 65, 0, 0, 69, 0], G1 = [67, 0, 0, 70, 0, 0, 74, 0], A1 = [69, 0, 0, 73, 0, 0, 64, 0];
export const bars = [['Dm', 'march', D1], ['Gm', 'march', G1], ['A', 'march', A1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['A', 'sneak', A1], ['Dm', 'march', D1], ['A', 'march', A1], ['F', 'light', F1], ['Bb', 'light', B1], ['C', 'light', C1], ['Dm', 'march', D1], ['Gm', 'march', G1], ['A', 'march', A1], ['Bb', 'light', B1], ['C', 'light', C1], ['Dm', 'march', D1], ['Gm', 'march', G1], ['Bb', 'march', B1], ['C', 'march', C1], ['F', 'march', F1], ['Dm', 'sneak', D1], ['A', 'sneak', A1], ['Bb', 'light', B1], ['C', 'light', C1], ['F', 'light', F1], ['F', 'light', F1], ['C', 'light', C1], ['Bb', 'light', B1], ['C', 'light', C1], ['F', 'light', F1], ['F', 'end']];
