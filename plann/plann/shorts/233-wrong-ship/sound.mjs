// [frame, effect, gain, pan]  frames come from the same words the shots use
export const cues = (w, S) => { const c = [], p = (f, k, g = 1, x = 0) => c.push([f, k, g, x]);
p(w(0), 'jet', 0.09); p(w(5) + 4, 'whoosh', 0.08); p(w(8) + 5, 'pop', 0.08); p(w(12) + 7, 'boing', 0.15); p(w(17) + 13, 'sting', 0.12);
  p(w(20), 'wind', 0.05); p(w(23) + 5, 'splash', 0.1); p(w(28) + 4, 'pop', 0.09); p(w(30) + 5, 'boom', 0.08); p(w(37) + 5, 'wind', 0.07); p(w(41) + 5, 'jet', 0.1);
  p(w(45), 'jet', 0.07); p(w(48) + 5, 'jet', 0.09); p(w(54) + 5, 'pop', 0.09);
  p(w(57) + 4, 'poof', 0.1); p(w(59) + 5, 'pour', 0.08); p(w(62), 'jet', 0.09); p(w(64) + 13, 'crack', 0.1);
  p(w(68) + 5, 'whoosh', 0.1); p(w(71) + 6, 'hum', 0.07); p(w(74), 'wind', 0.06); p(w(78) + 5, 'chime', 0.06);
  p(w(83), 'hum', 0.05); p(w(86) + 6, 'pop', 0.13); p(w(88) + 14, 'chime', 0.11);
  p(w(90) + 5, 'click', 0.16); p(w(93) + 4, 'click', 0.14); p(w(95), 'click', 0.1); p(w(96) + 5, 'click', 0.16); p(w(102), 'whoosh', 0.07); p(w(107) + 5, 'jet', 0.08);
  p(w(111), 'splash', 0.05); p(w(114), 'click', 0.08); p(w(116) + 5, 'click', 0.12); p(w(121) + 5, 'thud', 0.09);
  p(w(124), 'jet', 0.06); p(w(127) + 12, 'sting', 0.11);
  p(w(131), 'crack', 0.1); p(w(134) + 13, 'crack', 0.13); p(w(135), 'jet', 0.1); p(w(141) + 6, 'whoosh', 0.14);
  p(w(144), 'splash', 0.05); p(w(147) + 5, 'pop', 0.1); p(w(152) + 6, 'boing', 0.1);
  p(w(157), 'hum', 0.05); p(w(163), 'click', 0.1); p(w(166) + 5, 'clang', 0.12); p(w(173) + 5, 'chime', 0.12);
  p(w(176), 'jet', 0.05); p(w(181) + 6, 'thud', 0.1); p(w(185), 'wind', 0.05); p(w(189) + 6, 'boom', 0.16);
  return c; };
const F1 = [69, 0, 72, 69, 77, 0, 72, 0], C1 = [67, 0, 72, 67, 76, 0, 72, 0], B1 = [70, 0, 74, 70, 77, 0, 74, 0], D1 = [62, 0, 0, 65, 0, 0, 69, 0], G1 = [67, 0, 0, 70, 0, 0, 74, 0], A1 = [69, 0, 0, 73, 0, 0, 64, 0];
export const bars = [['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['F', 'light', F1], ['C', 'light', C1], ['Bb', 'light', B1], ['C', 'light', C1], ['Dm', 'sneak', D1], ['A', 'sneak', A1], ['F', 'light', F1], ['Bb', 'light', B1], ['C', 'light', C1], ['Dm', 'march', D1], ['Gm', 'march', G1], ['A', 'march', A1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['Bb', 'light', B1], ['C', 'light', C1], ['F', 'light', F1], ['C', 'light', C1], ['Dm', 'sneak', D1], ['A', 'sneak', A1], ['F', 'march', F1], ['Bb', 'march', B1], ['C', 'march', C1], ['F', 'march', F1], ['Bb', 'light', B1], ['C', 'light', C1], ['Dm', 'sneak', D1], ['C', 'light', C1], ['F', 'light', F1], ['F', 'end']];
