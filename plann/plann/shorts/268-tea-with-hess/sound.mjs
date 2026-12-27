// [frame, effect, gain, pan]  frames come from the same words the shots use
export const cues = (w, S) => { const c = [], p = (f, k, g = 1, x = 0) => c.push([f, k, g, x]);
p(w(0), 'pour', 0.12); p(w(7) + 13, 'sting', 0.1); p(w(12) + 7, 'boing', 0.11);
  p(w(16) + 5, 'pop', 0.07); p(w(22), 'jet', 0.08); p(w(26) + 5, 'crack', 0.16); p(w(28), 'run', 0.1); p(w(37) + 6, 'flutter', 0.13);
  p(w(43) + 5, 'crack', 0.07); p(w(51) + 5, 'pop', 0.08); p(w(62) + 6, 'flutter', 0.1);
  p(w(65), 'slide', 0.06); p(w(70) + 5, 'knock', 0.1); p(w(79), 'pour', 0.12); p(w(82) + 7, 'clink', 0.13);
  p(w(88) + 5, 'pop', 0.08); p(w(92) + 13, 'sting', 0.13); p(w(100) + 5, 'pop', 0.08);
  p(w(103), 'jet', 0.09); p(w(110) + 5, 'click', 0.12); p(w(115) + 5, 'pop', 0.07);
  p(w(120) + 6, 'chime', 0.11); p(w(128) + 5, 'pop', 0.09); p(w(140) + 6, 'sparkle', 0.12);
  p(w(142), 'click', 0.1); p(w(147) + 16, 'boing', 0.11);
  p(w(152) + 4, 'thud', 0.13); p(w(157), 'brush', 0.11); p(w(161) + 6, 'flutter', 0.1);
  p(w(163) + 6, 'pop', 0.07); p(w(172) + 5, 'knock', 0.11); p(w(177) + 5, 'clang', 0.16);
  p(w(183), 'jet', 0.05); p(w(186) + 6, 'pop', 0.07);
  p(w(196) + 5, 'clang', 0.1); p(w(198) + 8, 'chime', 0.08);
  return c; };
const F1 = [69, 0, 72, 69, 77, 0, 72, 0], C1 = [67, 0, 72, 67, 76, 0, 72, 0], B1 = [70, 0, 74, 70, 77, 0, 74, 0], D1 = [62, 0, 0, 65, 0, 0, 69, 0], G1 = [67, 0, 0, 70, 0, 0, 74, 0], A1 = [69, 0, 0, 73, 0, 0, 64, 0];
export const bars = [['F', 'light', F1], ['Bb', 'light', B1], ['C', 'light', C1], ['F', 'light', F1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['Bb', 'light', B1], ['C', 'light', C1], ['Dm', 'march', D1], ['A', 'march', A1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['A', 'sneak', A1], ['Bb', 'light', B1], ['C', 'light', C1], ['F', 'light', F1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['A', 'sneak', A1], ['Dm', 'sneak', D1], ['A', 'sneak', A1], ['Bb', 'march', B1], ['C', 'march', C1], ['F', 'march', F1], ['Bb', 'light', B1], ['C', 'light', C1], ['F', 'light', F1], ['Bb', 'light', B1], ['F', 'light', F1], ['C', 'light', C1], ['F', 'light', F1], ['F', 'end']];
