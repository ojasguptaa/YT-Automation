// [frame, effect, gain, pan]  frames come from the same words the shots use
export const cues = (w, S) => { const c = [], p = (f, k, g = 1, x = 0) => c.push([f, k, g, x]);
p(w(0), 'whoosh', 0.09); p(w(3), 'whoosh', 0.1); p(w(7) + 6, 'boing', 0.13); p(w(12) + 5, 'pop', 0.08); p(w(19) + 5, 'pop', 0.09);
  p(w(21) + 5, 'pop', 0.08); p(w(26), 'wind', 0.06); p(w(32), 'run', 0.11); p(w(36) + 5, 'run', 0.12); p(w(41) + 4, 'pop', 0.1); p(w(46) + 6, 'thud', 0.11);
  p(w(53) + 5, 'slide', 0.07); p(w(58) + 5, 'boing', 0.1); p(w(64) + 5, 'pop', 0.11); p(w(68) + 5, 'pop', 0.11);
  p(w(71), 'brush', 0.12); p(w(73) + 5, 'brush', 0.13); p(w(79) + 6, 'knock', 0.11);
  p(w(82) + 5, 'whoosh', 0.12); p(w(84) + 6, 'boom', 0.14);
  p(w(86), 'whoosh', 0.12); p(w(90) + 6, 'boom', 0.14); p(w(94) + 8, 'click', 0.1); p(w(96) + 4, 'click', 0.15); p(w(102) + 6, 'boing', 0.09);
  p(w(103), 'wind', 0.06); p(w(107) + 5, 'pour', 0.1); p(w(113) + 4, 'clink', 0.12); p(w(117) + 5, 'poof', 0.07); p(w(122) + 6, 'thud', 0.08);
  p(w(128) + 5, 'chime', 0.12); p(w(132) + 4, 'jet', 0.08); p(w(136) + 6, 'boing', 0.11);
  p(w(140), 'wind', 0.05); p(w(144) + 5, 'pop', 0.06); p(w(148), 'jet', 0.08); p(w(156) + 5, 'crack', 0.1); p(w(160), 'jet', 0.09); p(w(164) + 5, 'whoosh', 0.13);
  p(w(166), 'slide', 0.15); p(w(170) + 13, 'bigclang', 0.1); p(w(177) + 5, 'thud', 0.1); p(w(183) + 5, 'jet', 0.06); p(w(185) + 6, 'chime', 0.12);
  p(w(190) + 5, 'poof', 0.11); p(w(194), 'slide', 0.06); p(w(207) + 7, 'chime', 0.1);
  return c; };
const F1 = [69, 0, 72, 69, 77, 0, 72, 0], C1 = [67, 0, 72, 67, 76, 0, 72, 0], B1 = [70, 0, 74, 70, 77, 0, 74, 0], D1 = [62, 0, 0, 65, 0, 0, 69, 0], G1 = [67, 0, 0, 70, 0, 0, 74, 0], A1 = [69, 0, 0, 73, 0, 0, 64, 0];
export const bars = [['Dm', 'march', D1], ['Gm', 'march', G1], ['A', 'march', A1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['A', 'sneak', A1], ['Dm', 'march', D1], ['Gm', 'march', G1], ['Bb', 'light', B1], ['C', 'light', C1], ['F', 'light', F1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['A', 'sneak', A1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['A', 'march', A1], ['Dm', 'march', D1], ['Bb', 'march', B1], ['C', 'march', C1], ['F', 'light', F1], ['C', 'light', C1], ['Bb', 'light', B1], ['C', 'light', C1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['Bb', 'light', B1], ['C', 'light', C1], ['F', 'light', F1], ['Dm', 'sneak', D1], ['F', 'light', F1], ['F', 'end']];
