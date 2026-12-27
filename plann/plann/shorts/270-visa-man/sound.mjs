// [frame, effect, gain, pan]  frames come from the same words the shots use
export const cues = (w, S) => { const c = [], p = (f, k, g = 1, x = 0) => c.push([f, k, g, x]);
p(w(0), 'hum', 0.07); p(w(4), 'flutter', 0.14); p(w(8) + 5, 'whoosh', 0.1); p(w(15) + 7, 'chime', 0.11);
  p(w(17) + 5, 'pop', 0.07); p(w(24) + 5, 'flutter', 0.08); p(w(31), 'run', 0.08); p(w(36) + 6, 'pop', 0.09);
  p(w(47) + 13, 'sting', 0.07); p(w(56) + 5, 'pop', 0.08); p(w(65) + 5, 'flutter', 0.1); p(w(70) + 6, 'sparkle', 0.1);
  p(w(78) + 5, 'pop', 0.08); p(w(79) + 4, 'thud', 0.16);
  p(w(82) + 4, 'pop', 0.07); p(w(83) + 4, 'thud', 0.16); p(w(88) + 4, 'pop', 0.07); p(w(89) + 4, 'thud', 0.19);
  p(w(93) + 5, 'poof', 0.07); p(w(96), 'brush', 0.14);
  p(w(101), 'brush', 0.12); p(w(107) + 5, 'click', 0.13); p(w(113), 'brush', 0.12); p(w(121) + 6, 'pop', 0.09); p(w(129) + 5, 'chime', 0.07);
  p(w(131), 'flutter', 0.12); p(w(137) + 14, 'chime', 0.1);
  p(w(142) + 5, 'pop', 0.07); p(w(147), 'brush', 0.12); p(w(154), 'brush', 0.12); p(w(157) + 5, 'clang', 0.08); p(w(162) + 8, 'hum', 0.06); p(w(166), 'flutter', 0.14); p(w(170) + 5, 'whoosh', 0.12);
  p(w(177) + 5, 'thud', 0.1); p(w(185) + 14, 'hum', 0.03);
  p(w(188) + 5, 'pop', 0.08); p(w(192) + 13, 'boing', 0.06);
  p(w(200) + 5, 'pop', 0.07); p(w(204) + 6, 'flutter', 0.08); p(w(208) + 8, 'chime', 0.14);
  return c; };
const F1 = [69, 0, 72, 69, 77, 0, 72, 0], C1 = [67, 0, 72, 67, 76, 0, 72, 0], B1 = [70, 0, 74, 70, 77, 0, 74, 0], D1 = [62, 0, 0, 65, 0, 0, 69, 0], G1 = [67, 0, 0, 70, 0, 0, 74, 0], A1 = [69, 0, 0, 73, 0, 0, 64, 0];
export const bars = [['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['F', 'light', F1], ['C', 'light', C1], ['Bb', 'light', B1], ['C', 'light', C1], ['Dm', 'sneak', D1], ['A', 'sneak', A1], ['F', 'light', F1], ['Bb', 'light', B1], ['C', 'light', C1], ['Dm', 'march', D1], ['Gm', 'march', G1], ['A', 'march', A1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['Bb', 'light', B1], ['C', 'light', C1], ['F', 'light', F1], ['C', 'light', C1], ['Dm', 'sneak', D1], ['A', 'sneak', A1], ['F', 'march', F1], ['Bb', 'march', B1], ['C', 'march', C1], ['F', 'march', F1], ['Bb', 'light', B1], ['C', 'light', C1], ['Dm', 'sneak', D1], ['C', 'light', C1], ['F', 'light', F1], ['F', 'end']];
