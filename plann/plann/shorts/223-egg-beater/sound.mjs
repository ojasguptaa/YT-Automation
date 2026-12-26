// [frame, effect, gain, pan]  frames come from the same words the shots use
export const cues = (w, S) => { const c = [], p = (f, k, g = 1, x = 0) => c.push([f, k, g, x]);
p(w(0), 'knock', 0.08); p(w(2) + 6, 'flutter', 0.16); p(w(6) + 6, 'boing', 0.14); p(w(9), 'flutter', 0.07); p(w(12) + 6, 'flutter', 0.18);
  p(w(13) + 5, 'wind', 0.06); p(w(15) + 6, 'jet', 0.1); p(w(20) + 3, 'crack', 0.16); p(w(23) + 6, 'poof', 0.14); p(w(27) + 12, 'sting', 0.09);
  p(w(32) + 5, 'brush', 0.12); p(w(34) + 5, 'pop', 0.1); p(w(38) + 5, 'pop', 0.12); p(w(41), 'run', 0.06); p(w(44) + 4, 'run', 0.08); p(w(49) + 6, 'crack', 0.08);
  p(w(51), 'jet', 0.07); p(w(54) + 5, 'jet', 0.1); p(w(59) + 6, 'thud', 0.16);
  p(w(62) + 5, 'wind', 0.07); p(w(68) + 6, 'flutter', 0.14); p(w(75) + 5, 'pop', 0.1); p(w(83), 'click', 0.06); p(w(87) + 14, 'chime', 0.13);
  p(w(93) + 6, 'whoosh', 0.12); p(w(97), 'flutter', 0.05); p(w(100) + 7, 'boing', 0.14);
  p(w(104) + 20, 'clang', 0.08); p(w(110) + 6, 'thud', 0.12); p(w(113) + 5, 'flutter', 0.12); p(w(117) + 4, 'boing', 0.1); p(w(120) + 6, 'flutter', 0.12);
  p(w(125) + 6, 'chime', 0.16);
  p(w(129) + 5, 'fizz', 0.1); p(w(134) + 6, 'hum', 0.1); p(w(140) + 4, 'pop', 0.12); p(w(143) + 6, 'thud', 0.1);
  p(w(144) + 5, 'flutter', 0.16); p(w(147) + 5, 'flutter', 0.12); p(w(152) + 6, 'poof', 0.16); p(w(159) + 6, 'wind', 0.1);
  p(w(162) + 4, 'chime', 0.1); p(w(166) + 6, 'flutter', 0.16);
  p(w(174) + 5, 'pop', 0.1); p(w(177), 'run', 0.08); p(w(182) + 12, 'sting', 0.11); p(w(185) + 4, 'flutter', 0.14); p(w(189) + 6, 'whoosh', 0.16);
  p(w(193) + 4, 'pop', 0.08); p(w(196) + 5, 'wind', 0.05); p(w(199) + 7, 'boing', 0.18); p(w(203) + 7, 'sparkle', 0.16);
  return c; };
const F1 = [69, 0, 72, 69, 77, 0, 72, 0], C1 = [67, 0, 72, 67, 76, 0, 72, 0], B1 = [70, 0, 74, 70, 77, 0, 74, 0], D1 = [62, 0, 0, 65, 0, 0, 69, 0], G1 = [67, 0, 0, 70, 0, 0, 74, 0], A1 = [69, 0, 0, 73, 0, 0, 64, 0];
export const bars = [['F', 'light', F1], ['Bb', 'light', B1], ['C', 'light', C1], ['F', 'light', F1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['Bb', 'light', B1], ['C', 'light', C1], ['Dm', 'march', D1], ['A', 'march', A1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['A', 'sneak', A1], ['Bb', 'light', B1], ['C', 'light', C1], ['F', 'light', F1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['A', 'sneak', A1], ['Dm', 'sneak', D1], ['A', 'sneak', A1], ['Bb', 'march', B1], ['C', 'march', C1], ['F', 'march', F1], ['Bb', 'light', B1], ['C', 'light', C1], ['F', 'light', F1], ['Bb', 'light', B1], ['F', 'light', F1], ['C', 'light', C1], ['F', 'light', F1], ['F', 'end']];
