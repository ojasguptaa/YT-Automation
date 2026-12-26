// [frame, effect, gain, pan]  frames come from the same words the shots use
export const cues = (w, S) => { const c = [], p = (f, k, g = 1, x = 0) => c.push([f, k, g, x]);
p(w(0), 'wind', 0.08); p(w(4), 'flutter', 0.07); p(w(9), 'ice', 0.08); p(w(13) + 8, 'knock', 0.12); p(w(14) + 10, 'knock', 0.12); p(w(16) + 8, 'knock', 0.17);
  p(w(19) + 5, 'chime', 0.1); p(w(23), 'wind', 0.06); p(w(27), 'pop', 0.07); p(w(32) + 5, 'pop', 0.09); p(w(35) + 5, 'pop', 0.09);
  p(w(37), 'slide', 0.1); p(w(42), 'wind', 0.07); p(w(45) + 5, 'pop', 0.07); p(w(51) + 5, 'thud', 0.09); p(w(55) + 5, 'run', 0.09); p(w(63) + 12, 'sting', 0.1);
  p(w(66), 'wind', 0.06); p(w(67) + 2, 'knock', 0.16); p(w(68) + 5, 'knock', 0.18);
  p(w(71) + 5, 'wind', 0.09); p(w(80) + 5, 'pop', 0.08); p(w(84), 'pour', 0.09); p(w(87) + 5, 'clink', 0.1); p(w(92) + 5, 'pop', 0.09); p(w(98) + 7, 'boing', 0.1);
  p(w(99) + 5, 'pop', 0.13); p(w(107), 'chime', 0.09); p(w(109) + 5, 'chime', 0.12); p(w(115) + 5, 'thud', 0.13);
  p(w(118), 'whoosh', 0.1); p(w(120) + 13, 'clang', 0.1); p(w(123) + 13, 'clang', 0.1); p(w(126), 'whoosh', 0.09); p(w(132) + 5, 'clang', 0.12);
  p(w(136), 'thud', 0.07); p(w(139) + 5, 'clink', 0.12); p(w(144) + 5, 'pop', 0.13); p(w(148) + 5, 'boing', 0.1); p(w(154) + 6, 'boing', 0.14);
  p(w(159), 'flutter', 0.08); p(w(163) + 5, 'chime', 0.12);
  p(w(166) + 5, 'wind', 0.07); p(w(173) + 5, 'pop', 0.08); p(w(178) + 5, 'click', 0.15); p(w(187) + 5, 'ice', 0.1);
  p(w(190) + 5, 'pop', 0.08); p(w(192), 'run', 0.06); p(w(196) + 13, 'chime', 0.1);
  p(w(201) + 5, 'sparkle', 0.14); p(w(209) + 15, 'chime', 0.12);
  return c; };
const F1 = [69, 0, 72, 69, 77, 0, 72, 0], C1 = [67, 0, 72, 67, 76, 0, 72, 0], B1 = [70, 0, 74, 70, 77, 0, 74, 0], D1 = [62, 0, 0, 65, 0, 0, 69, 0], G1 = [67, 0, 0, 70, 0, 0, 74, 0], A1 = [69, 0, 0, 73, 0, 0, 64, 0];
export const bars = [['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['F', 'light', F1], ['C', 'light', C1], ['Bb', 'light', B1], ['C', 'light', C1], ['Dm', 'sneak', D1], ['A', 'sneak', A1], ['F', 'light', F1], ['Bb', 'light', B1], ['C', 'light', C1], ['Dm', 'march', D1], ['Gm', 'march', G1], ['A', 'march', A1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['Bb', 'light', B1], ['C', 'light', C1], ['F', 'light', F1], ['C', 'light', C1], ['Dm', 'sneak', D1], ['A', 'sneak', A1], ['F', 'march', F1], ['Bb', 'march', B1], ['C', 'march', C1], ['F', 'march', F1], ['Bb', 'light', B1], ['C', 'light', C1], ['Dm', 'sneak', D1], ['C', 'light', C1], ['F', 'light', F1], ['F', 'end']];
