// [frame, effect, gain, pan]  frames come from the same words the shots use
export const cues = (w, S) => { const c = [], p = (f, k, g = 1, x = 0) => c.push([f, k, g, x]);
p(w(0), 'jet', 0.1); p(w(3) + 4, 'wind', 0.09); p(w(6) + 6, 'thud', 0.16); p(w(11) + 13, 'sting', 0.1);
  p(w(15) + 6, 'pop', 0.08); p(w(18) + 4, 'knock', 0.07); p(w(23), 'jet', 0.1); p(w(24) + 6, 'whoosh', 0.1);
  p(w(28) + 5, 'poof', 0.12); p(w(31) + 4, 'crack', 0.12); p(w(33) + 5, 'thud', 0.12); p(w(36), 'whoosh', 0.14); p(w(40) + 6, 'thud', 0.15);
  p(w(43), 'hum', 0.05); p(w(49) + 5, 'pop', 0.08); p(w(51) + 7, 'boing', 0.1);
  p(w(56), 'hum', 0.07); p(w(60) + 5, 'pop', 0.09); p(w(66) + 12, 'sting', 0.1);
  p(w(68) + 4, 'knock', 0.1); p(w(75) + 5, 'click', 0.12); p(w(80) + 5, 'click', 0.12); p(w(84) + 7, 'boing', 0.13);
  p(w(89) + 5, 'click', 0.18); p(w(94) + 6, 'poof', 0.1);
  p(w(98), 'wind', 0.07); p(w(104) + 6, 'chime', 0.12); p(w(110) + 5, 'pop', 0.09);
  p(w(112), 'jet', 0.09); p(w(116) + 6, 'boom', 0.16); p(w(119) + 5, 'poof', 0.1); p(w(123), 'run', 0.07); p(w(133) + 5, 'crack', 0.12);
  p(w(136), 'slide', 0.08); p(w(144) + 6, 'click', 0.18); p(w(149) + 3, 'whoosh', 0.1); p(w(151) + 6, 'whoosh', 0.14);
  p(w(156) + 14, 'chime', 0.1); p(w(161) + 7, 'boing', 0.11);
  p(w(164), 'jet', 0.07); p(w(168), 'wind', 0.08); p(w(175) + 6, 'thud', 0.14);
  p(w(183) + 5, 'pop', 0.09); p(w(191) + 6, 'sparkle', 0.17);
  return c; };
const F1 = [69, 0, 72, 69, 77, 0, 72, 0], C1 = [67, 0, 72, 67, 76, 0, 72, 0], B1 = [70, 0, 74, 70, 77, 0, 74, 0], D1 = [62, 0, 0, 65, 0, 0, 69, 0], G1 = [67, 0, 0, 70, 0, 0, 74, 0], A1 = [69, 0, 0, 73, 0, 0, 64, 0];
export const bars = [['Dm', 'march', D1], ['Gm', 'march', G1], ['A', 'march', A1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['A', 'sneak', A1], ['Dm', 'march', D1], ['Gm', 'march', G1], ['Bb', 'light', B1], ['C', 'light', C1], ['F', 'light', F1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['A', 'sneak', A1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['A', 'march', A1], ['Dm', 'march', D1], ['Bb', 'march', B1], ['C', 'march', C1], ['F', 'light', F1], ['C', 'light', C1], ['Bb', 'light', B1], ['C', 'light', C1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['Bb', 'light', B1], ['C', 'light', C1], ['F', 'light', F1], ['Dm', 'sneak', D1], ['F', 'light', F1], ['F', 'end']];
