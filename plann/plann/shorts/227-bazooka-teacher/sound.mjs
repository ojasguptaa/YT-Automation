// [frame, effect, gain, pan]  frames come from the same words the shots use
export const cues = (w, S) => { const c = [], p = (f, k, g = 1, x = 0) => c.push([f, k, g, x]);
p(w(0), 'whoosh', 0.1); p(w(1) + 5, 'whoosh', 0.12); p(w(4) + 6, 'boom', 0.18); p(w(7), 'jet', 0.06); p(w(10) + 6, 'boing', 0.14);
  p(w(15) + 6, 'chime', 0.12); p(w(20), 'knock', 0.07); p(w(23) + 5, 'click', 0.1); p(w(25) + 5, 'pop', 0.08); p(w(29) + 5, 'jet', 0.12); p(w(34) + 6, 'jet', 0.1);
  p(w(38) + 6, 'pop', 0.12); p(w(42) + 6, 'thud', 0.16); p(w(48) + 6, 'click', 0.12);
  p(w(51), 'pop', 0.07); p(w(55) + 5, 'boing', 0.09); p(w(59) + 6, 'clang', 0.16); p(w(62) + 5, 'whoosh', 0.1); p(w(68) + 5, 'thud', 0.1); p(w(72) + 4, 'clink', 0.14); p(w(75) + 14, 'clang', 0.1); p(w(77) + 5, 'pop', 0.14); p(w(79) + 6, 'chime', 0.16);
  p(w(83) + 5, 'brush', 0.12); p(w(87) + 5, 'brush', 0.12); p(w(90) + 6, 'chime', 0.14);
  p(w(95) + 5, 'click', 0.08); p(w(99) + 6, 'wind', 0.12); p(w(103) + 12, 'sting', 0.1); p(w(105), 'hum', 0.09); p(w(108) + 6, 'run', 0.09);
  p(w(112) + 5, 'whoosh', 0.1); p(w(115) + 6, 'jet', 0.16);
  p(w(118) + 4, 'crack', 0.14); p(w(120) + 13, 'crack', 0.13); p(w(122) + 4, 'crack', 0.14); p(w(127) + 4, 'whoosh', 0.16); p(w(128) + 7, 'boom', 0.2);
  p(w(132) + 5, 'thud', 0.14); p(w(136) + 6, 'thud', 0.16); p(w(139) + 6, 'pop', 0.12);
  p(w(145) + 6, 'boing', 0.14); p(w(150) + 7, 'chime', 0.14);
  p(w(152) + 5, 'click', 0.08); p(w(156) + 5, 'wind', 0.1); p(w(162) + 12, 'sting', 0.09); p(w(164) + 5, 'pop', 0.12); p(w(167) + 6, 'chime', 0.16);
  p(w(173) + 5, 'knock', 0.1); p(w(176) + 6, 'pop', 0.12);
  p(w(180) + 5, 'wind', 0.07); p(w(183) + 13, 'poof', 0.11); p(w(186) + 5, 'clink', 0.1); p(w(188) + 7, 'sparkle', 0.18);
  return c; };
const F1 = [69, 0, 72, 69, 77, 0, 72, 0], C1 = [67, 0, 72, 67, 76, 0, 72, 0], B1 = [70, 0, 74, 70, 77, 0, 74, 0], D1 = [62, 0, 0, 65, 0, 0, 69, 0], G1 = [67, 0, 0, 70, 0, 0, 74, 0], A1 = [69, 0, 0, 73, 0, 0, 64, 0];
export const bars = [['F', 'light', F1], ['Bb', 'light', B1], ['C', 'light', C1], ['F', 'light', F1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['Bb', 'light', B1], ['C', 'light', C1], ['Dm', 'march', D1], ['A', 'march', A1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['A', 'sneak', A1], ['Bb', 'light', B1], ['C', 'light', C1], ['F', 'light', F1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['A', 'sneak', A1], ['Dm', 'sneak', D1], ['A', 'sneak', A1], ['Bb', 'march', B1], ['C', 'march', C1], ['F', 'march', F1], ['Bb', 'light', B1], ['C', 'light', C1], ['F', 'light', F1], ['Bb', 'light', B1], ['F', 'light', F1], ['C', 'light', C1], ['F', 'light', F1], ['F', 'end']];
