// [frame, effect, gain, pan]  frames come from the same words the shots use
export const cues = (w, S) => { const c = [], p = (f, k, g = 1, x = 0) => c.push([f, k, g, x]);
p(w(0), 'bubble', 0.09); p(w(2) + 4, 'splash', 0.09); p(w(4), 'whoosh', 0.12); p(w(8) + 12, 'sting', 0.12);
  p(w(10) + 5, 'pop', 0.09); p(w(12) + 5, 'chime', 0.11); p(w(16) + 5, 'splash', 0.09); p(w(23) + 5, 'pop', 0.11); p(w(25), 'splash', 0.08); p(w(27) + 5, 'hum', 0.07); p(w(35) + 6, 'boing', 0.12);
  p(w(37), 'splash', 0.06); p(w(40) + 5, 'pop', 0.08); p(w(44), 'slide', 0.1); p(w(46) + 4, 'clang', 0.09); p(w(49), 'hum', 0.06); p(w(53) + 5, 'click', 0.12); p(w(55) + 6, 'pop', 0.11);
  p(w(59) + 5, 'pop', 0.08); p(w(62) + 5, 'knock', 0.14); p(w(65) + 5, 'pop', 0.09); p(w(68) + 6, 'knock', 0.14);
  p(w(70) + 3, 'whoosh', 0.16); p(w(72), 'splash', 0.14); p(w(76) + 7, 'splash', 0.14);
  p(w(79), 'hum', 0.05); p(w(85) + 13, 'clink', 0.13); p(w(90) + 5, 'bubble', 0.12); p(w(95) + 12, 'sting', 0.11);
  p(w(97), 'run', 0.09); p(w(100) + 4, 'pop', 0.09); p(w(103) + 4, 'fizz', 0.08); p(w(105) + 5, 'clang', 0.12); p(w(108), 'click', 0.1); p(w(110) + 5, 'click', 0.18); p(w(113), 'click', 0.14); p(w(116) + 7, 'boing', 0.15);
  p(w(118), 'run', 0.08); p(w(122) + 5, 'click', 0.16); p(w(123) + 5, 'whoosh', 0.09); p(w(125) + 5, 'whoosh', 0.13);
  p(w(127), 'splash', 0.08); p(w(129) + 4, 'slide', 0.1); p(w(134) + 11, 'boom', 0.18); p(w(139) + 6, 'splash', 0.16);
  p(w(142) + 5, 'pop', 0.09); p(w(145), 'hum', 0.04); p(w(147) + 5, 'click', 0.07); p(w(151), 'slide', 0.07); p(w(154) + 5, 'slide', 0.09); p(w(159) + 7, 'boing', 0.14);
  p(w(161), 'pop', 0.07); p(w(169) + 5, 'bigclang', 0.13); p(w(173) + 5, 'pop', 0.13); p(w(177) + 5, 'chime', 0.12);
  p(w(179) + 4, 'wind', 0.06); p(w(182) + 4, 'hum', 0.06); p(w(184), 'jet', 0.1); p(w(185) + 4, 'boom', 0.2); p(w(188) + 5, 'bubble', 0.12);
  p(w(191), 'splash', 0.07); p(w(195) + 13, 'chime', 0.1); p(w(199), 'hum', 0.03); p(w(202) + 6, 'sparkle', 0.16);
  return c; };
const F1 = [69, 0, 72, 69, 77, 0, 72, 0], C1 = [67, 0, 72, 67, 76, 0, 72, 0], B1 = [70, 0, 74, 70, 77, 0, 74, 0], D1 = [62, 0, 0, 65, 0, 0, 69, 0], G1 = [67, 0, 0, 70, 0, 0, 74, 0], A1 = [69, 0, 0, 73, 0, 0, 64, 0];
export const bars = [['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['F', 'light', F1], ['C', 'light', C1], ['Bb', 'light', B1], ['C', 'light', C1], ['Dm', 'sneak', D1], ['A', 'sneak', A1], ['F', 'light', F1], ['Bb', 'light', B1], ['C', 'light', C1], ['Dm', 'march', D1], ['Gm', 'march', G1], ['A', 'march', A1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['Bb', 'light', B1], ['C', 'light', C1], ['F', 'light', F1], ['C', 'light', C1], ['Dm', 'sneak', D1], ['A', 'sneak', A1], ['F', 'march', F1], ['Bb', 'march', B1], ['C', 'march', C1], ['F', 'march', F1], ['Bb', 'light', B1], ['C', 'light', C1], ['Dm', 'sneak', D1], ['C', 'light', C1], ['F', 'light', F1], ['F', 'end']];
