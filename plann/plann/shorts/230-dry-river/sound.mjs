// [frame, effect, gain, pan]  frames come from the same words the shots use
export const cues = (w, S) => { const c = [], p = (f, k, g = 1, x = 0) => c.push([f, k, g, x]);
p(w(1), 'knock', 0.07); p(w(4) + 6, 'thud', 0.12); p(w(7) + 5, 'wind', 0.08); p(w(11) + 4, 'wind', 0.1); p(w(13) + 7, 'boing', 0.18);
  p(w(15) + 6, 'wind', 0.08); p(w(21) + 5, 'pop', 0.09); p(w(25) + 5, 'pop', 0.1); p(w(31) + 6, 'chime', 0.09);
  p(w(36) + 5, 'knock', 0.1); p(w(40) + 6, 'pop', 0.14); p(w(46) + 5, 'pop', 0.14); p(w(47) + 9, 'chime', 0.1);
  p(w(49) + 5, 'chime', 0.12); p(w(54), 'whoosh', 0.07); p(w(57) + 6, 'clang', 0.16);
  p(w(60) + 5, 'scrub', 0.12); p(w(65) + 5, 'scrub', 0.12); p(w(69) + 12, 'sting', 0.09); p(w(70), 'scrub', 0.09); p(w(73) + 6, 'thud', 0.12);
  p(w(76), 'hum', 0.04); p(w(80) + 6, 'pop', 0.1); p(w(84) + 5, 'boing', 0.12); p(w(88), 'boing', 0.07); p(w(91) + 5, 'slide', 0.1); p(w(95) + 7, 'boing', 0.16);
  p(w(99) + 5, 'chime', 0.12); p(w(101) + 5, 'pop', 0.1); p(w(103) + 6, 'scrub', 0.1); p(w(103) + 20, 'pop', 0.08);
  p(w(106), 'run', 0.05); p(w(110) + 5, 'thud', 0.09); p(w(112) + 5, 'flutter', 0.12); p(w(116) + 4, 'flutter', 0.08); p(w(123) + 5, 'splash', 0.12); p(w(128) + 6, 'chime', 0.16);
  p(w(131), 'run', 0.06); p(w(133) + 5, 'wind', 0.08); p(w(138) + 6, 'chime', 0.12);
  p(w(139) + 7, 'poof', 0.1); p(w(141) + 5, 'clink', 0.12); p(w(144) + 7, 'bubble', 0.18);
  p(w(148) + 4, 'wind', 0.07); p(w(152), 'hum', 0.04); p(w(155) + 7, 'boing', 0.16);
  p(w(159) + 5, 'slide', 0.09); p(w(161) + 5, 'run', 0.08); p(w(164) + 5, 'click', 0.08); p(w(167) + 12, 'sting', 0.09); p(w(173), 'pour', 0.07); p(w(175) + 7, 'boing', 0.16);
  p(w(178) + 5, 'run', 0.05); p(w(182) + 13, 'clang', 0.14);
  p(w(186) + 5, 'thud', 0.14); p(w(188) + 5, 'clink', 0.16); p(w(192), 'click', 0.09); p(w(195) + 7, 'sparkle', 0.16);
  return c; };
const F1 = [69, 0, 72, 69, 77, 0, 72, 0], C1 = [67, 0, 72, 67, 76, 0, 72, 0], B1 = [70, 0, 74, 70, 77, 0, 74, 0], D1 = [62, 0, 0, 65, 0, 0, 69, 0], G1 = [67, 0, 0, 70, 0, 0, 74, 0], A1 = [69, 0, 0, 73, 0, 0, 64, 0];
export const bars = [['F', 'march', F1], ['C', 'march', C1], ['Dm', 'march', D1], ['Gm', 'march', G1], ['A', 'march', A1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['A', 'sneak', A1], ['Bb', 'march', B1], ['C', 'march', C1], ['F', 'light', F1], ['Dm', 'sneak', D1], ['A', 'sneak', A1], ['Bb', 'light', B1], ['C', 'light', C1], ['F', 'march', F1], ['Bb', 'march', B1], ['C', 'march', C1], ['Dm', 'march', D1], ['F', 'light', F1], ['Bb', 'light', B1], ['C', 'light', C1], ['F', 'light', F1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['C', 'light', C1], ['F', 'light', F1], ['Bb', 'light', B1], ['C', 'march', C1], ['F', 'march', F1], ['F', 'light', F1], ['F', 'end']];
