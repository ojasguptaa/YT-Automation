// [frame, effect, gain, pan]  frames come from the same words the shots use
export const cues = (w, S) => { const c = [], p = (f, k, g = 1, x = 0) => c.push([f, k, g, x]);
p(w(0), 'splash', 0.09); p(w(4) + 5, 'clang', 0.14); p(w(8) + 5, 'hum', 0.05); p(w(14) + 6, 'splash', 0.14);
  p(w(16) + 5, 'pop', 0.08); p(w(20), 'wind', 0.06); p(w(27) + 6, 'thud', 0.1); p(w(35) + 6, 'poof', 0.1);
  p(w(38) + 5, 'splash', 0.09); p(w(42) + 4, 'whoosh', 0.08); p(w(49) + 5, 'pour', 0.1); p(w(51) + 5, 'chime', 0.1);
  p(w(55), 'crack', 0.1); p(w(58) + 6, 'boom', 0.13);
  p(w(60) + 5, 'boom', 0.18); p(w(66) + 5, 'crack', 0.1); p(w(71) + 6, 'boing', 0.11); p(w(74) + 5, 'splash', 0.1);
  p(w(77), 'crack', 0.12); p(w(80) + 5, 'whoosh', 0.13); p(w(85) + 6, 'bigclang', 0.14); p(w(88) + 5, 'splash', 0.1);
  p(w(90), 'whoosh', 0.1); p(w(93) + 12, 'boom', 0.12); p(w(97) + 5, 'poof', 0.12); p(w(103) + 5, 'run', 0.09); p(w(108) + 5, 'run', 0.1);
  p(w(114) + 4, 'crack', 0.12); p(w(119) + 13, 'crack', 0.1); p(w(123), 'bubble', 0.12);
  p(w(129), 'splash', 0.1); p(w(136) + 6, 'clang', 0.12); p(w(138), 'slide', 0.09); p(w(141) + 5, 'thud', 0.11); p(w(148), 'splash', 0.08); p(w(153) + 7, 'boing', 0.13);
  p(w(158) + 4, 'pop', 0.08); p(w(165) + 5, 'splash', 0.1); p(w(172) + 5, 'run', 0.08); p(w(176) + 5, 'chime', 0.14);
  p(w(178), 'pour', 0.13); p(w(186) + 5, 'pour', 0.12);
  p(w(191), 'hum', 0.05); p(w(198) + 5, 'bubble', 0.12); p(w(204) + 5, 'thud', 0.12); p(w(210) + 14, 'chime', 0.14);
  return c; };
const F1 = [69, 0, 72, 69, 77, 0, 72, 0], C1 = [67, 0, 72, 67, 76, 0, 72, 0], B1 = [70, 0, 74, 70, 77, 0, 74, 0], D1 = [62, 0, 0, 65, 0, 0, 69, 0], G1 = [67, 0, 0, 70, 0, 0, 74, 0], A1 = [69, 0, 0, 73, 0, 0, 64, 0];
export const bars = [['Dm', 'march', D1], ['Gm', 'march', G1], ['A', 'march', A1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['A', 'sneak', A1], ['Dm', 'march', D1], ['A', 'march', A1], ['F', 'light', F1], ['Bb', 'light', B1], ['C', 'light', C1], ['Dm', 'march', D1], ['Gm', 'march', G1], ['A', 'march', A1], ['Bb', 'light', B1], ['C', 'light', C1], ['Dm', 'march', D1], ['Gm', 'march', G1], ['Bb', 'march', B1], ['C', 'march', C1], ['F', 'march', F1], ['Dm', 'sneak', D1], ['A', 'sneak', A1], ['Bb', 'light', B1], ['C', 'light', C1], ['F', 'light', F1], ['F', 'light', F1], ['C', 'light', C1], ['Bb', 'light', B1], ['C', 'light', C1], ['F', 'light', F1], ['F', 'end']];
