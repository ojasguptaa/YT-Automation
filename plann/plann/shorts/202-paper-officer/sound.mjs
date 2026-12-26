// [frame, effect, gain, pan]  frames come from the same words the shots use
export const cues = (w, S) => { const c = [], p = (f, k, g = 1, x = 0) => c.push([f, k, g, x]);
p(w(1), 'pop', 0.08); p(w(6) + 6, 'boing', 0.18); p(w(9) - 2, 'pop', 0.08); p(w(13) + 6, 'click', 0.12); p(w(17) + 6, 'thud', 0.16);
  p(w(19) + 6, 'knock', 0.12); p(w(25) + 5, 'wind', 0.08); p(w(28), 'click', 0.07); p(w(30), 'click', 0.08); p(w(32) + 5, 'click', 0.14); p(w(37) + 13, 'sting', 0.1); p(w(40) + 6, 'run', 0.12); p(w(46) + 7, 'chime', 0.16);
  p(w(50) + 4, 'pop', 0.1); p(w(54), 'flutter', 0.07); p(w(57) + 6, 'splat', 0.14); p(w(62) + 4, 'zip', 0.1); p(w(65) + 7, 'clink', 0.16); p(w(69) + 6, 'pop', 0.14); p(w(74) + 6, 'boing', 0.12);
  p(w(82) + 12, 'sting', 0.1); p(w(88) + 6, 'pop', 0.18); p(w(92) + 5, 'clink', 0.14); p(w(97) + 5, 'clink', 0.12); p(w(100) + 6, 'boing', 0.16);
  p(w(104), 'run', 0.05); p(w(108) + 5, 'run', 0.08); p(w(114) + 6, 'flutter', 0.12); p(w(116) + 6, 'pop', 0.16); p(w(120) + 6, 'thud', 0.14); p(w(125) + 6, 'chime', 0.14); p(w(134) + 6, 'run', 0.08);
  p(w(137) + 4, 'click', 0.12); p(w(137) + 11, 'click', 0.12); p(w(137) + 18, 'click', 0.12); p(w(140) + 6, 'sparkle', 0.16); p(w(143) + 5, 'pop', 0.1); p(w(148) + 6, 'click', 0.16); p(w(152) + 4, 'wind', 0.08); p(w(158) + 6, 'whoosh', 0.12);
  p(w(162) + 12, 'sting', 0.11); p(w(164) + 6, 'thud', 0.16); p(w(169) + 6, 'pop', 0.12); p(w(178) + 6, 'pop', 0.2); p(w(183) + 6, 'boing', 0.2);
  p(w(186) + 4, 'whoosh', 0.1); p(w(190) + 4, 'hum', 0.08); p(w(192) + 6, 'chime', 0.14); p(w(195) + 4, 'zip', 0.1); p(w(200) + 6, 'sparkle', 0.18);
  return c; };
const F1 = [69, 0, 72, 69, 77, 0, 72, 0], C1 = [67, 0, 72, 67, 76, 0, 72, 0], B1 = [70, 0, 74, 70, 77, 0, 74, 0], D1 = [62, 0, 0, 65, 0, 0, 69, 0], G1 = [67, 0, 0, 70, 0, 0, 74, 0], A1 = [69, 0, 0, 73, 0, 0, 64, 0];
export const bars = [['Dm', 'march', D1], ['Gm', 'march', G1], ['A', 'march', A1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['A', 'sneak', A1], ['Dm', 'march', D1], ['Gm', 'march', G1], ['Bb', 'light', B1], ['C', 'light', C1], ['F', 'light', F1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['A', 'sneak', A1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['A', 'march', A1], ['Dm', 'march', D1], ['Bb', 'march', B1], ['C', 'march', C1], ['F', 'light', F1], ['C', 'light', C1], ['Bb', 'light', B1], ['C', 'light', C1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['Bb', 'light', B1], ['C', 'light', C1], ['F', 'light', F1], ['Dm', 'sneak', D1], ['F', 'light', F1], ['F', 'end']];
