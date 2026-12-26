// [frame, effect, gain, pan]  frames come from the same words the shots use
export const cues = (w, S) => { const c = [], p = (f, k, g = 1, x = 0) => c.push([f, k, g, x]);
p(w(0), 'click', 0.06); p(w(2) + 4, 'click', 0.08); p(w(5) + 5, 'wind', 0.08); p(w(11) + 12, 'sting', 0.12); p(w(14) + 6, 'brush', 0.14);
  p(w(16) + 5, 'chime', 0.08); p(w(18) + 5, 'pop', 0.1); p(w(21), 'flutter', 0.07); p(w(25) + 4, 'thud', 0.18); p(w(30) + 5, 'run', 0.06);
  p(w(35) + 5, 'splat', 0.12); p(w(38) + 5, 'pop', 0.1); p(w(45) + 5, 'bubble', 0.12); p(w(49), 'pour', 0.06); p(w(54) + 4, 'scrub', 0.12); p(w(57) + 6, 'sparkle', 0.14);
  p(w(60) + 5, 'knock', 0.14); p(w(65) + 4, 'pop', 0.08); p(w(67) + 6, 'thud', 0.12); p(w(73) + 6, 'boing', 0.12);
  p(w(75) + 4, 'pop', 0.08); p(w(77) + 6, 'chime', 0.14); p(w(80) + 6, 'thud', 0.12); p(w(84), 'pour', 0.12); p(w(86) + 5, 'fizz', 0.16); p(w(90) + 7, 'sparkle', 0.16);
  p(w(94), 'brush', 0.08); p(w(99) + 5, 'wind', 0.05); p(w(103) + 4, 'run', 0.07); p(w(108) + 7, 'boing', 0.14);
  p(w(111) + 5, 'knock', 0.12); p(w(113) + 4, 'pop', 0.12); p(w(115) + 5, 'run', 0.08); p(w(117) + 12, 'sting', 0.08); p(w(121), 'flutter', 0.12); p(w(123) + 5, 'flutter', 0.14); p(w(128) + 6, 'click', 0.18);
  p(w(131), 'brush', 0.07); p(w(135) + 4, 'brush', 0.12); p(w(138) + 5, 'brush', 0.14); p(w(141) + 6, 'chime', 0.09);
  p(w(144) + 4, 'wind', 0.06); p(w(147) + 5, 'click', 0.18); p(w(153) + 13, 'sting', 0.12);
  p(w(155) + 4, 'thud', 0.16); p(w(157) + 4, 'thud', 0.16); p(w(159) + 4, 'thud', 0.16); p(w(162) + 6, 'thud', 0.18);
  p(w(165), 'flutter', 0.09); p(w(167) + 14, 'chime', 0.14);
  p(w(170) + 5, 'run', 0.08); p(w(175) + 22, 'chime', 0.09); p(w(178) + 14, 'pop', 0.08); p(w(182) + 6, 'wind', 0.05);
  p(w(185) + 6, 'flutter', 0.12); p(w(187) + 6, 'thud', 0.16);
  p(w(193), 'wind', 0.04); p(w(197) + 6, 'pop', 0.1); p(w(200) + 4, 'poof', 0.1); p(w(201) + 9, 'sparkle', 0.18);
  return c; };
const F1 = [69, 0, 72, 69, 77, 0, 72, 0], C1 = [67, 0, 72, 67, 76, 0, 72, 0], B1 = [70, 0, 74, 70, 77, 0, 74, 0], D1 = [62, 0, 0, 65, 0, 0, 69, 0], G1 = [67, 0, 0, 70, 0, 0, 74, 0], A1 = [69, 0, 0, 73, 0, 0, 64, 0];
export const bars = [['Dm', 'march', D1], ['Gm', 'march', G1], ['A', 'march', A1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['A', 'sneak', A1], ['Dm', 'march', D1], ['Gm', 'march', G1], ['Bb', 'light', B1], ['C', 'light', C1], ['F', 'light', F1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['A', 'sneak', A1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['A', 'march', A1], ['Dm', 'march', D1], ['Bb', 'march', B1], ['C', 'march', C1], ['F', 'light', F1], ['C', 'light', C1], ['Bb', 'light', B1], ['C', 'light', C1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['Bb', 'light', B1], ['C', 'light', C1], ['F', 'light', F1], ['Dm', 'sneak', D1], ['F', 'light', F1], ['F', 'end']];
