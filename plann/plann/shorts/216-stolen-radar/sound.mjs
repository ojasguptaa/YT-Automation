// [frame, effect, gain, pan]  frames come from the same words the shots use
export const cues = (w, S) => { const c = [], p = (f, k, g = 1, x = 0) => c.push([f, k, g, x]);
p(w(0), 'jet', 0.06); p(w(2) + 4, 'flutter', 0.14); p(w(4) + 5, 'wind', 0.06); p(w(8) + 6, 'boing', 0.16); p(w(16), 'hum', 0.06); p(w(19) + 6, 'pop', 0.12);
  p(w(23) + 6, 'chime', 0.12); p(w(30), 'jet', 0.05); p(w(33) + 7, 'boing', 0.14);
  p(w(36) + 5, 'wind', 0.06); p(w(41), 'jet', 0.08); p(w(45) + 6, 'poof', 0.14); p(w(49), 'hum', 0.05); p(w(52) + 7, 'pop', 0.16);
  p(w(55), 'jet', 0.06); p(w(58) + 4, 'click', 0.2); p(w(64) + 6, 'wind', 0.08); p(w(70), 'whoosh', 0.07); p(w(74) + 12, 'sting', 0.11);
  p(w(77) + 5, 'thud', 0.1); p(w(80) + 6, 'hum', 0.1);
  p(w(83) + 4, 'knock', 0.12); p(w(88) + 5, 'pop', 0.12); p(w(91) + 14, 'chime', 0.11);
  p(w(94), 'flutter', 0.08); p(w(100) + 5, 'poof', 0.1); p(w(104), 'run', 0.08); p(w(107) + 5, 'run', 0.1); p(w(113) + 6, 'clink', 0.18);
  p(w(117), 'brush', 0.07); p(w(119) + 14, 'clang', 0.1); p(w(123), 'run', 0.05); p(w(125) + 5, 'crack', 0.16);
  p(w(130) + 5, 'clang', 0.14); p(w(134), 'crack', 0.1); p(w(136) + 6, 'bigclang', 0.15);
  p(w(141), 'slide', 0.06); p(w(145) + 5, 'thud', 0.12); p(w(152) + 6, 'run', 0.1);
  p(w(154), 'wind', 0.08); p(w(157) + 12, 'sting', 0.09); p(w(159) + 5, 'wind', 0.08);
  p(w(161) + 3, 'click', 0.1); p(w(162) + 5, 'boing', 0.1); p(w(166), 'whoosh', 0.1); p(w(169) + 5, 'whoosh', 0.12); p(w(170) + 6, 'wind', 0.08);
  p(w(174) + 5, 'pop', 0.1); p(w(178) + 6, 'splash', 0.16); p(w(184) + 6, 'splash', 0.1);
  p(w(188), 'click', 0.07); p(w(193) + 6, 'fizz', 0.12); p(w(198) + 5, 'pop', 0.1); p(w(203), 'whoosh', 0.07); p(w(206) + 6, 'sparkle', 0.18);
  return c; };
const F1 = [69, 0, 72, 69, 77, 0, 72, 0], C1 = [67, 0, 72, 67, 76, 0, 72, 0], B1 = [70, 0, 74, 70, 77, 0, 74, 0], D1 = [62, 0, 0, 65, 0, 0, 69, 0], G1 = [67, 0, 0, 70, 0, 0, 74, 0], A1 = [69, 0, 0, 73, 0, 0, 64, 0];
export const bars = [['Dm', 'march', D1], ['Gm', 'march', G1], ['A', 'march', A1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['A', 'sneak', A1], ['Dm', 'march', D1], ['Gm', 'march', G1], ['Bb', 'light', B1], ['C', 'light', C1], ['F', 'light', F1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['A', 'sneak', A1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['A', 'march', A1], ['Dm', 'march', D1], ['Bb', 'march', B1], ['C', 'march', C1], ['F', 'light', F1], ['C', 'light', C1], ['Bb', 'light', B1], ['C', 'light', C1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['Bb', 'light', B1], ['C', 'light', C1], ['F', 'light', F1], ['Dm', 'sneak', D1], ['F', 'light', F1], ['F', 'end']];
