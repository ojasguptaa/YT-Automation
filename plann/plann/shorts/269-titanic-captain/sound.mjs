// [frame, effect, gain, pan]  frames come from the same words the shots use
export const cues = (w, S) => { const c = [], p = (f, k, g = 1, x = 0) => c.push([f, k, g, x]);
p(w(0), 'splash', 0.1); p(w(4) + 13, 'sting', 0.09); p(w(8), 'hum', 0.07); p(w(15) + 6, 'boom', 0.13);
  p(w(17) + 5, 'pop', 0.07); p(w(25) + 5, 'thud', 0.09); p(w(39) + 6, 'pop', 0.08);
  p(w(41), 'chime', 0.09); p(w(48) + 5, 'pop', 0.08); p(w(56) + 6, 'chime', 0.11);
  p(w(63) + 5, 'pop', 0.08); p(w(71) + 7, 'boing', 0.11);
  p(w(77) + 13, 'sting', 0.07); p(w(85) + 5, 'crack', 0.1); p(w(93) + 6, 'splash', 0.12);
  p(w(98) + 5, 'pop', 0.08); p(w(102) + 5, 'pop', 0.09); p(w(105) + 5, 'whoosh', 0.1);
  p(w(108), 'fizz', 0.08); p(w(112) + 5, 'pop', 0.09); p(w(116) + 5, 'fizz', 0.08); p(w(118), 'jet', 0.09); p(w(122), 'click', 0.1); p(w(129) + 5, 'splash', 0.14);
  p(w(134), 'run', 0.09); p(w(142) + 7, 'boing', 0.1);
  p(w(145), 'thud', 0.06); p(w(148) + 5, 'pop', 0.08); p(w(153) + 5, 'pop', 0.08); p(w(158) + 5, 'pop', 0.08); p(w(164) + 8, 'boing', 0.11);
  p(w(169) + 5, 'pop', 0.07); p(w(173), 'run', 0.07); p(w(175) + 4, 'pop', 0.08); p(w(177) + 21, 'pop', 0.06); p(w(182) + 6, 'chime', 0.14);
  p(w(184) + 5, 'pop', 0.06); p(w(190) + 8, 'sparkle', 0.14);
  return c; };
const F1 = [69, 0, 72, 69, 77, 0, 72, 0], C1 = [67, 0, 72, 67, 76, 0, 72, 0], B1 = [70, 0, 74, 70, 77, 0, 74, 0], D1 = [62, 0, 0, 65, 0, 0, 69, 0], G1 = [67, 0, 0, 70, 0, 0, 74, 0], A1 = [69, 0, 0, 73, 0, 0, 64, 0];
export const bars = [['Dm', 'march', D1], ['Gm', 'march', G1], ['A', 'march', A1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['A', 'sneak', A1], ['Dm', 'march', D1], ['Gm', 'march', G1], ['Bb', 'light', B1], ['C', 'light', C1], ['F', 'light', F1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['A', 'sneak', A1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['A', 'march', A1], ['Dm', 'march', D1], ['Bb', 'march', B1], ['C', 'march', C1], ['F', 'light', F1], ['C', 'light', C1], ['Bb', 'light', B1], ['C', 'light', C1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['Bb', 'light', B1], ['C', 'light', C1], ['F', 'light', F1], ['Dm', 'sneak', D1], ['F', 'light', F1], ['F', 'end']];
