// [frame, effect, gain, pan]  frames come from the same words the shots use
export const cues = (w, S) => { const c = [], p = (f, k, g = 1, x = 0) => c.push([f, k, g, x]);
p(w(0), 'wind', 0.12); p(w(5) + 6, 'whoosh', 0.14); p(w(11) + 7, 'boing', 0.12);
  p(w(13) + 5, 'pop', 0.07); p(w(18), 'wind', 0.07); p(w(22), 'jet', 0.08); p(w(27) + 5, 'pop', 0.08);
  p(w(36) + 4, 'whoosh', 0.12); p(w(42) + 4, 'whoosh', 0.13); p(w(46) + 4, 'whoosh', 0.13);
  p(w(49), 'jet', 0.07); p(w(53) + 13, 'sting', 0.11);
  p(w(57), 'jet', 0.1); p(w(61) + 4, 'crack', 0.17); p(w(64) + 14, 'chime', 0.06);
  p(w(67) + 5, 'pop', 0.07); p(w(74) + 5, 'click', 0.12); p(w(81) + 15, 'chime', 0.09);
  p(w(83), 'run', 0.09); p(w(89) + 5, 'pop', 0.08); p(w(96) + 6, 'clang', 0.09);
  p(w(103) + 13, 'sting', 0.08); p(w(106) + 5, 'clang', 0.13); p(w(110) + 5, 'crack', 0.18);
  p(w(112), 'wind', 0.14); p(w(117) + 5, 'whoosh', 0.14);
  p(w(123) + 16, 'slide', 0.06); p(w(134) + 5, 'poof', 0.12); p(w(139) + 6, 'boing', 0.12); p(w(147) + 8, 'slide', 0.06); p(w(151) + 7, 'boing', 0.16);
  p(w(154), 'scrub', 0.1); p(w(161) + 5, 'crack', 0.08); p(w(166) + 6, 'crack', 0.08);
  p(w(169) + 6, 'chime', 0.12); p(w(173) + 5, 'pop', 0.08);
  p(w(179) + 6, 'sparkle', 0.15); p(w(189) + 8, 'boing', 0.11);
  return c; };
const F1 = [69, 0, 72, 69, 77, 0, 72, 0], C1 = [67, 0, 72, 67, 76, 0, 72, 0], B1 = [70, 0, 74, 70, 77, 0, 74, 0], D1 = [62, 0, 0, 65, 0, 0, 69, 0], G1 = [67, 0, 0, 70, 0, 0, 74, 0], A1 = [69, 0, 0, 73, 0, 0, 64, 0];
export const bars = [['F', 'march', F1], ['C', 'march', C1], ['Dm', 'march', D1], ['Gm', 'march', G1], ['A', 'march', A1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['A', 'sneak', A1], ['Bb', 'march', B1], ['C', 'march', C1], ['F', 'light', F1], ['Dm', 'sneak', D1], ['A', 'sneak', A1], ['Bb', 'light', B1], ['C', 'light', C1], ['F', 'march', F1], ['Bb', 'march', B1], ['C', 'march', C1], ['Dm', 'march', D1], ['F', 'light', F1], ['Bb', 'light', B1], ['C', 'light', C1], ['F', 'light', F1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['C', 'light', C1], ['F', 'light', F1], ['Bb', 'light', B1], ['C', 'march', C1], ['F', 'march', F1], ['F', 'light', F1], ['F', 'end']];
