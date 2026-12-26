// [frame, effect, gain, pan]  frames come from the same words the shots use
export const cues = (w, S) => { const c = [], p = (f, k, g = 1, x = 0) => c.push([f, k, g, x]);
p(w(0), 'jet', 0.11); p(w(5) + 5, 'whoosh', 0.14); p(w(12) + 5, 'poof', 0.14);
  p(w(13) + 5, 'pop', 0.08); p(w(17), 'jet', 0.07); p(w(21) + 5, 'boing', 0.1); p(w(28) + 4, 'whoosh', 0.12); p(w(32), 'pour', 0.13); p(w(36) + 5, 'poof', 0.12); p(w(39) + 7, 'click', 0.1);
  p(w(43), 'jet', 0.08); p(w(47) + 5, 'pop', 0.07); p(w(52) + 4, 'whoosh', 0.14); p(w(55) + 6, 'boing', 0.12);
  p(w(61), 'jet', 0.08); p(w(64) + 5, 'whoosh', 0.13); p(w(69) + 6, 'thud', 0.08);
  p(w(74), 'hum', 0.05); p(w(78) + 5, 'clink', 0.08); p(w(82) + 5, 'click', 0.12);
  p(w(85) + 5, 'pop', 0.11); p(w(92) + 5, 'clink', 0.13); p(w(97), 'jet', 0.09); p(w(106) + 4, 'whoosh', 0.15); p(w(113) + 5, 'chime', 0.14);
  p(w(117) + 5, 'pop', 0.09); p(w(121) + 13, 'chime', 0.12); p(w(126) + 5, 'pop', 0.1);
  p(w(129), 'pour', 0.09); p(w(133) + 5, 'pour', 0.07); p(w(135) + 6, 'click', 0.13); p(w(140) + 5, 'jet', 0.1);
  p(w(149), 'jet', 0.06); p(w(153), 'clink', 0.13); p(w(156) + 5, 'click', 0.18);
  p(w(164) + 5, 'pop', 0.08); p(w(166) + 5, 'boing', 0.11); p(w(170), 'jet', 0.12);
  p(w(173) + 5, 'pop', 0.08); p(w(177) + 5, 'jet', 0.13);
  p(w(183) + 5, 'pop', 0.07); p(w(191) + 5, 'chime', 0.09); p(w(198) + 5, 'chime', 0.12);
  p(w(203), 'jet', 0.09); p(w(208) + 6, 'whoosh', 0.16);
  return c; };
const F1 = [69, 0, 72, 69, 77, 0, 72, 0], C1 = [67, 0, 72, 67, 76, 0, 72, 0], B1 = [70, 0, 74, 70, 77, 0, 74, 0], D1 = [62, 0, 0, 65, 0, 0, 69, 0], G1 = [67, 0, 0, 70, 0, 0, 74, 0], A1 = [69, 0, 0, 73, 0, 0, 64, 0];
export const bars = [['F', 'light', F1], ['Bb', 'light', B1], ['C', 'light', C1], ['F', 'light', F1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['Bb', 'light', B1], ['C', 'light', C1], ['Dm', 'march', D1], ['A', 'march', A1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['A', 'sneak', A1], ['Bb', 'light', B1], ['C', 'light', C1], ['F', 'light', F1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['A', 'sneak', A1], ['Dm', 'sneak', D1], ['A', 'sneak', A1], ['Bb', 'march', B1], ['C', 'march', C1], ['F', 'march', F1], ['Bb', 'light', B1], ['C', 'light', C1], ['F', 'light', F1], ['Bb', 'light', B1], ['F', 'light', F1], ['C', 'light', C1], ['F', 'light', F1], ['F', 'end']];
