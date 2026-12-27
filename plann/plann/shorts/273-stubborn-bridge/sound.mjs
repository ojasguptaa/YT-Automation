// [frame, effect, gain, pan]  frames come from the same words the shots use
export const cues = (w, S) => { const c = [], p = (f, k, g = 1, x = 0) => c.push([f, k, g, x]);
p(w(0), 'boom', 0.16); p(w(4) + 6, 'whoosh', 0.09); p(w(10) + 6, 'clang', 0.13);
  p(w(12) + 5, 'pop', 0.07); p(w(20) + 5, 'splash', 0.09); p(w(30) + 5, 'pop', 0.07); p(w(33) + 4, 'boom', 0.13); p(w(38) + 5, 'boom', 0.14);
  p(w(45) + 5, 'pop', 0.08); p(w(49) + 7, 'boing', 0.12); p(w(57), 'run', 0.08);
  p(w(59), 'run', 0.12); p(w(68) + 13, 'sting', 0.11);
  p(w(73) + 3, 'click', 0.2); p(w(75) + 7, 'boing', 0.09); p(w(79) + 3, 'click', 0.2); p(w(80) + 7, 'boing', 0.13);
  p(w(85), 'run', 0.1); p(w(91) + 4, 'fizz', 0.15);
  p(w(93) + 2, 'boom', 0.22); p(w(97) + 5, 'poof', 0.1); p(w(102) + 4, 'whoosh', 0.14); p(w(107) + 5, 'bigclang', 0.16); p(w(112) + 7, 'boing', 0.11);
  p(w(117) + 5, 'pop', 0.08); p(w(120), 'run', 0.12); p(w(125) + 5, 'click', 0.14); p(w(132) + 5, 'chime', 0.1); p(w(137) + 6, 'pop', 0.08);
  p(w(140) + 5, 'thud', 0.13); p(w(143), 'jet', 0.09); p(w(146) + 4, 'splash', 0.12); p(w(150), 'bubble', 0.12); p(w(154) + 6, 'clang', 0.11);
  p(w(157) + 5, 'pop', 0.06); p(w(161), 'wind', 0.04); p(w(169) + 4, 'crack', 0.2); p(w(175) + 3, 'splash', 0.18); p(w(182) + 14, 'chime', 0.06);
  p(w(187), 'slide', 0.07); p(w(190) + 6, 'chime', 0.12); p(w(194) + 7, 'clang', 0.08);
  return c; };
const F1 = [69, 0, 72, 69, 77, 0, 72, 0], C1 = [67, 0, 72, 67, 76, 0, 72, 0], B1 = [70, 0, 74, 70, 77, 0, 74, 0], D1 = [62, 0, 0, 65, 0, 0, 69, 0], G1 = [67, 0, 0, 70, 0, 0, 74, 0], A1 = [69, 0, 0, 73, 0, 0, 64, 0];
export const bars = [['Dm', 'march', D1], ['Gm', 'march', G1], ['A', 'march', A1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['A', 'sneak', A1], ['Dm', 'march', D1], ['Gm', 'march', G1], ['Bb', 'light', B1], ['C', 'light', C1], ['F', 'light', F1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['A', 'sneak', A1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['A', 'march', A1], ['Dm', 'march', D1], ['Bb', 'march', B1], ['C', 'march', C1], ['F', 'light', F1], ['C', 'light', C1], ['Bb', 'light', B1], ['C', 'light', C1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['Bb', 'light', B1], ['C', 'light', C1], ['F', 'light', F1], ['Dm', 'sneak', D1], ['F', 'light', F1], ['F', 'end']];
