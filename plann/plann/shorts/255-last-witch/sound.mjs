// [frame, effect, gain, pan]  frames come from the same words the shots use
export const cues = (w, S) => { const c = [], p = (f, k, g = 1, x = 0) => c.push([f, k, g, x]);
p(w(0), 'hum', 0.05); p(w(2) + 5, 'pop', 0.09); p(w(8) + 5, 'knock', 0.14); p(w(14) + 12, 'sting', 0.11);
  p(w(16) + 5, 'pop', 0.08); p(w(21), 'wind', 0.07); p(w(27) + 4, 'clink', 0.13); p(w(31) + 5, 'click', 0.1); p(w(37) + 6, 'whoosh', 0.13);
  p(w(41), 'slide', 0.08); p(w(43) + 6, 'boing', 0.14); p(w(47), 'pop', 0.08); p(w(50) + 5, 'pop', 0.1);
  p(w(53) + 5, 'pop', 0.07); p(w(57) + 5, 'wind', 0.08); p(w(66) + 5, 'chime', 0.08); p(w(72) + 4, 'splash', 0.08); p(w(75) + 6, 'bubble', 0.13);
  p(w(79) + 5, 'pop', 0.14); p(w(84) + 5, 'bubble', 0.13); p(w(91) + 5, 'click', 0.13);
  p(w(96) + 5, 'pop', 0.08); p(w(101) + 5, 'poof', 0.12); p(w(105), 'flutter', 0.09); p(w(109) + 5, 'flutter', 0.11); p(w(112) + 5, 'pop', 0.1);
  p(w(117) + 5, 'pop', 0.07); p(w(120), 'splash', 0.07); p(w(126) + 12, 'sting', 0.12);
  p(w(130), 'run', 0.08); p(w(135) + 5, 'knock', 0.09); p(w(140) + 5, 'whoosh', 0.1); p(w(143), 'run', 0.08); p(w(144) + 5, 'thud', 0.12); p(w(149) + 4, 'boing', 0.12); p(w(152) + 6, 'flutter', 0.13);
  p(w(158) + 5, 'knock', 0.1); p(w(162), 'slide', 0.07); p(w(169) + 6, 'thud', 0.12);
  p(w(173) + 6, 'bigclang', 0.13);
  p(w(176), 'hum', 0.05); p(w(178) + 5, 'poof', 0.1); p(w(181) + 5, 'pop', 0.08); p(w(188), 'click', 0.1); p(w(192) + 5, 'thud', 0.12);
  p(w(196) + 5, 'pop', 0.07); p(w(199), 'slide', 0.09); p(w(201) + 13, 'clang', 0.1);
  return c; };
const F1 = [69, 0, 72, 69, 77, 0, 72, 0], C1 = [67, 0, 72, 67, 76, 0, 72, 0], B1 = [70, 0, 74, 70, 77, 0, 74, 0], D1 = [62, 0, 0, 65, 0, 0, 69, 0], G1 = [67, 0, 0, 70, 0, 0, 74, 0], A1 = [69, 0, 0, 73, 0, 0, 64, 0];
export const bars = [['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['F', 'light', F1], ['C', 'light', C1], ['Bb', 'light', B1], ['C', 'light', C1], ['Dm', 'sneak', D1], ['A', 'sneak', A1], ['F', 'light', F1], ['Bb', 'light', B1], ['C', 'light', C1], ['Dm', 'march', D1], ['Gm', 'march', G1], ['A', 'march', A1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['Bb', 'light', B1], ['C', 'light', C1], ['F', 'light', F1], ['C', 'light', C1], ['Dm', 'sneak', D1], ['A', 'sneak', A1], ['F', 'march', F1], ['Bb', 'march', B1], ['C', 'march', C1], ['F', 'march', F1], ['Bb', 'light', B1], ['C', 'light', C1], ['Dm', 'sneak', D1], ['C', 'light', C1], ['F', 'light', F1], ['F', 'end']];
