// [frame, effect, gain, pan]  frames come from the same words the shots use
export const cues = (w, S) => { const c = [], p = (f, k, g = 1, x = 0) => c.push([f, k, g, x]);
p(w(0), 'jet', 0.1); p(w(2) + 5, 'crack', 0.2); p(w(5) + 5, 'bigclang', 0.12); p(w(9), 'jet', 0.07); p(w(11) + 6, 'boing', 0.16);
  p(w(12) + 5, 'chime', 0.1); p(w(17) + 5, 'pop', 0.12); p(w(22) + 6, 'jet', 0.1); p(w(25), 'hum', 0.06); p(w(30) + 5, 'whoosh', 0.1); p(w(36) + 12, 'sting', 0.1);
  p(w(37) + 5, 'bigclang', 0.2); p(w(41) + 6, 'clang', 0.12); p(w(47) + 4, 'jet', 0.06); p(w(50) + 7, 'squelch', 0.18);
  p(w(56), 'hum', 0.05); p(w(58) + 5, 'poof', 0.14); p(w(65), 'hum', 0.07); p(w(68) + 6, 'jet', 0.1);
  p(w(76) + 5, 'chime', 0.12); p(w(79) + 5, 'pop', 0.12); p(w(82) + 6, 'chime', 0.16);
  p(w(86) + 5, 'hum', 0.1); p(w(91) + 5, 'click', 0.14); p(w(96) + 7, 'sparkle', 0.16);
  p(w(99) + 4, 'whoosh', 0.14); p(w(102) + 6, 'flutter', 0.16); p(w(107) + 6, 'chime', 0.14);
  p(w(110) + 4, 'thud', 0.12); p(w(113) + 5, 'jet', 0.06); p(w(119) + 12, 'sting', 0.09);
  p(w(122) + 4, 'jet', 0.1); p(w(124) + 5, 'click', 0.1); p(w(127) + 6, 'hum', 0.08); p(w(133) + 6, 'chime', 0.12);
  p(w(136) + 4, 'thud', 0.18); p(w(139) + 13, 'slide', 0.13); p(w(145) + 6, 'brush', 0.14);
  p(w(148), 'room', 0.05); p(w(150) + 4, 'pop', 0.08); p(w(156) + 7, 'boing', 0.16);
  p(w(161) + 5, 'flutter', 0.12); p(w(165) + 6, 'thud', 0.12); p(w(170) + 6, 'chime', 0.12); p(w(174) + 21, 'clang', 0.11); p(w(178) + 5, 'boing', 0.12);
  p(w(183) + 5, 'pop', 0.1); p(w(185) + 4, 'clink', 0.14); p(w(188), 'jet', 0.08); p(w(190) + 6, 'jet', 0.12);
  return c; };
const F1 = [69, 0, 72, 69, 77, 0, 72, 0], C1 = [67, 0, 72, 67, 76, 0, 72, 0], B1 = [70, 0, 74, 70, 77, 0, 74, 0], D1 = [62, 0, 0, 65, 0, 0, 69, 0], G1 = [67, 0, 0, 70, 0, 0, 74, 0], A1 = [69, 0, 0, 73, 0, 0, 64, 0];
export const bars = [['Dm', 'march', D1], ['Gm', 'march', G1], ['A', 'march', A1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['A', 'sneak', A1], ['Dm', 'march', D1], ['A', 'march', A1], ['F', 'light', F1], ['Bb', 'light', B1], ['C', 'light', C1], ['Dm', 'march', D1], ['Gm', 'march', G1], ['A', 'march', A1], ['Bb', 'light', B1], ['C', 'light', C1], ['Dm', 'march', D1], ['Gm', 'march', G1], ['Bb', 'march', B1], ['C', 'march', C1], ['F', 'march', F1], ['Dm', 'sneak', D1], ['A', 'sneak', A1], ['Bb', 'light', B1], ['C', 'light', C1], ['F', 'light', F1], ['F', 'light', F1], ['C', 'light', C1], ['Bb', 'light', B1], ['C', 'light', C1], ['F', 'light', F1], ['F', 'end']];
