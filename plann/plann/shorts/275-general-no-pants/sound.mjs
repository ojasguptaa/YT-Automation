// [frame, effect, gain, pan]  frames come from the same words the shots use
export const cues = (w, S) => { const c = [], p = (f, k, g = 1, x = 0) => c.push([f, k, g, x]);
p(w(0), 'splash', 0.11); p(w(6) + 21, 'pop', 0.05); p(w(12), 'flutter', 0.12); p(w(14) + 7, 'boing', 0.17);
  p(w(16) + 5, 'pop', 0.07); p(w(24) + 5, 'brush', 0.1); p(w(33) + 5, 'thud', 0.11); p(w(41) + 6, 'pop', 0.08);
  p(w(46) + 6, 'chime', 0.1); p(w(52) + 5, 'bubble', 0.1); p(w(58), 'splash', 0.08); p(w(64) + 5, 'splash', 0.1);
  p(w(68) + 5, 'knock', 0.1); p(w(73) + 5, 'pop', 0.08); p(w(76) + 14, 'chime', 0.09);
  p(w(80) + 10, 'chime', 0.11); p(w(80) + 8, 'chime', 0.1); p(w(84) + 13, 'sting', 0.13);
  p(w(86), 'run', 0.13); p(w(90), 'run', 0.09); p(w(97) + 5, 'thud', 0.1); p(w(103) + 6, 'poof', 0.07);
  p(w(110) + 5, 'crack', 0.08); p(w(116) + 8, 'slide', 0.05); p(w(118) + 6, 'pop', 0.17);
  p(w(120) + 5, 'clink', 0.14); p(w(123) + 5, 'clink', 0.13); p(w(129) + 6, 'whoosh', 0.09);
  p(w(134) + 5, 'splash', 0.1); p(w(139) + 5, 'splash', 0.14); p(w(143) + 6, 'thud', 0.09); p(w(150) + 13, 'clink', 0.13); p(w(155) + 15, 'boing', 0.1);
  p(w(159) + 4, 'whoosh', 0.12); p(w(161) + 3, 'splash', 0.2);
  p(w(164) + 5, 'pop', 0.07); p(w(168) + 7, 'boing', 0.12); p(w(174) + 5, 'pop', 0.07); p(w(181) + 14, 'chime', 0.11);
  p(w(184) + 5, 'flutter', 0.1); p(w(190) + 6, 'boing', 0.1); p(w(192) + 8, 'sparkle', 0.1);
  return c; };
const F1 = [69, 0, 72, 69, 77, 0, 72, 0], C1 = [67, 0, 72, 67, 76, 0, 72, 0], B1 = [70, 0, 74, 70, 77, 0, 74, 0], D1 = [62, 0, 0, 65, 0, 0, 69, 0], G1 = [67, 0, 0, 70, 0, 0, 74, 0], A1 = [69, 0, 0, 73, 0, 0, 64, 0];
export const bars = [['F', 'light', F1], ['Bb', 'light', B1], ['C', 'light', C1], ['F', 'light', F1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['Bb', 'light', B1], ['C', 'light', C1], ['Dm', 'march', D1], ['A', 'march', A1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['A', 'sneak', A1], ['Bb', 'light', B1], ['C', 'light', C1], ['F', 'light', F1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['A', 'sneak', A1], ['Dm', 'sneak', D1], ['A', 'sneak', A1], ['Bb', 'march', B1], ['C', 'march', C1], ['F', 'march', F1], ['Bb', 'light', B1], ['C', 'light', C1], ['F', 'light', F1], ['Bb', 'light', B1], ['F', 'light', F1], ['C', 'light', C1], ['F', 'light', F1], ['F', 'end']];
