// [frame, effect, gain, pan]  frames come from the same words the shots use
export const cues = (w, S) => { const c = [], p = (f, k, g = 1, x = 0) => c.push([f, k, g, x]);
p(w(0), 'click', 0.1); p(w(3) + 5, 'pop', 0.14); p(w(6) + 5, 'flutter', 0.08); p(w(16) + 13, 'sting', 0.1);
  p(w(17) + 5, 'chime', 0.08); p(w(22), 'click', 0.09); p(w(25) + 5, 'pop', 0.07); p(w(31), 'knock', 0.08); p(w(36) + 5, 'clink', 0.1); p(w(41) + 6, 'boing', 0.12);
  p(w(46) + 5, 'pop', 0.09); p(w(48), 'click', 0.15); p(w(50) + 4, 'click', 0.17); p(w(57) + 5, 'chime', 0.1);
  p(w(62) + 5, 'pop', 0.08); p(w(66), 'click', 0.13); p(w(70) + 6, 'pop', 0.15);
  p(w(74), 'slide', 0.07); p(w(79) + 5, 'flutter', 0.1); p(w(83) + 5, 'hum', 0.05); p(w(87) + 6, 'pop', 0.13); p(w(89) + 5, 'boing', 0.09);
  p(w(94), 'click', 0.08); p(w(97) + 6, 'pop', 0.09);
  p(w(101) + 5, 'chime', 0.12); p(w(107) + 5, 'pop', 0.07); p(w(111) + 6, 'hum', 0.05); p(w(114) + 8, 'click', 0.1); p(w(117) + 4, 'click', 0.15); p(w(120) + 5, 'click', 0.15);
  p(w(121) + 3, 'click', 0.18); p(w(122) + 3, 'click', 0.18); p(w(123) + 3, 'click', 0.18); p(w(124) + 3, 'click', 0.18); p(w(125) + 4, 'click', 0.2);
  p(w(129) + 5, 'pop', 0.08); p(w(135) + 8, 'zip', 0.09); p(w(138) + 13, 'chime', 0.1);
  p(w(142) + 5, 'pop', 0.08); p(w(145) + 5, 'flutter', 0.1); p(w(151) + 7, 'boing', 0.1);
  p(w(158) + 5, 'pop', 0.09); p(w(161), 'brush', 0.09); p(w(167) + 5, 'hum', 0.05); p(w(175) + 14, 'chime', 0.11);
  p(w(178), 'splash', 0.1); p(w(180) + 5, 'click', 0.12); p(w(183) + 8, 'boom', 0.11); p(w(185) + 5, 'boom', 0.14);
  p(w(191) + 8, 'hum', 0.04); p(w(193) + 6, 'boing', 0.1); p(w(198) + 6, 'pop', 0.14);
  return c; };
const F1 = [69, 0, 72, 69, 77, 0, 72, 0], C1 = [67, 0, 72, 67, 76, 0, 72, 0], B1 = [70, 0, 74, 70, 77, 0, 74, 0], D1 = [62, 0, 0, 65, 0, 0, 69, 0], G1 = [67, 0, 0, 70, 0, 0, 74, 0], A1 = [69, 0, 0, 73, 0, 0, 64, 0];
export const bars = [['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['F', 'light', F1], ['C', 'light', C1], ['Bb', 'light', B1], ['C', 'light', C1], ['Dm', 'sneak', D1], ['A', 'sneak', A1], ['F', 'light', F1], ['Bb', 'light', B1], ['C', 'light', C1], ['Dm', 'march', D1], ['Gm', 'march', G1], ['A', 'march', A1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['Bb', 'light', B1], ['C', 'light', C1], ['F', 'light', F1], ['C', 'light', C1], ['Dm', 'sneak', D1], ['A', 'sneak', A1], ['F', 'march', F1], ['Bb', 'march', B1], ['C', 'march', C1], ['F', 'march', F1], ['Bb', 'light', B1], ['C', 'light', C1], ['Dm', 'sneak', D1], ['C', 'light', C1], ['F', 'light', F1], ['F', 'end']];
