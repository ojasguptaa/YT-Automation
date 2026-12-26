// [frame, effect, gain, pan]  frames come from the same words the shots use
export const cues = (w, S) => { const c = [], p = (f, k, g = 1, x = 0) => c.push([f, k, g, x]);
p(w(0), 'crack', 0.08); p(w(5) + 6, 'thud', 0.13); p(w(9) + 15, 'clang', 0.1); p(w(17) + 13, 'sting', 0.09);
  p(w(19) + 5, 'pop', 0.08); p(w(22) + 4, 'whoosh', 0.13); p(w(28) + 5, 'poof', 0.1); p(w(35) + 5, 'click', 0.14);
  p(w(38), 'slide', 0.08); p(w(44) + 5, 'clink', 0.11); p(w(51) + 12, 'thud', 0.09);
  p(w(55), 'brush', 0.11); p(w(62) + 13, 'sting', 0.08); p(w(69) + 13, 'chime', 0.06);
  p(w(73) + 5, 'boing', 0.12); p(w(77), 'run', 0.12);
  p(w(84) + 5, 'click', 0.13); p(w(89) + 4, 'whoosh', 0.1); p(w(94) + 5, 'pop', 0.08); p(w(98) + 5, 'boing', 0.12); p(w(104) + 7, 'clang', 0.12);
  p(w(111) + 4, 'boom', 0.12); p(w(117), 'run', 0.11);
  p(w(125) + 5, 'thud', 0.12); p(w(130) + 4, 'whoosh', 0.09); p(w(135) + 4, 'pop', 0.09); p(w(143) + 6, 'pop', 0.1);
  p(w(148) + 6, 'boing', 0.09); p(w(156) + 5, 'pop', 0.08); p(w(160) + 14, 'chime', 0.11);
  p(w(161), 'crack', 0.06); p(w(167) + 4, 'thud', 0.1); p(w(172) + 5, 'clang', 0.12);
  p(w(181) + 4, 'thud', 0.09); p(w(185) + 6, 'chime', 0.1);
  p(w(191) + 6, 'chime', 0.12); p(w(195) + 5, 'pop', 0.08); p(w(204) + 8, 'sparkle', 0.15);
  return c; };
const F1 = [69, 0, 72, 69, 77, 0, 72, 0], C1 = [67, 0, 72, 67, 76, 0, 72, 0], B1 = [70, 0, 74, 70, 77, 0, 74, 0], D1 = [62, 0, 0, 65, 0, 0, 69, 0], G1 = [67, 0, 0, 70, 0, 0, 74, 0], A1 = [69, 0, 0, 73, 0, 0, 64, 0];
export const bars = [['Dm', 'march', D1], ['Gm', 'march', G1], ['A', 'march', A1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['A', 'sneak', A1], ['Dm', 'march', D1], ['Gm', 'march', G1], ['Bb', 'light', B1], ['C', 'light', C1], ['F', 'light', F1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['A', 'sneak', A1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['A', 'march', A1], ['Dm', 'march', D1], ['Bb', 'march', B1], ['C', 'march', C1], ['F', 'light', F1], ['C', 'light', C1], ['Bb', 'light', B1], ['C', 'light', C1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['Bb', 'light', B1], ['C', 'light', C1], ['F', 'light', F1], ['Dm', 'sneak', D1], ['F', 'light', F1], ['F', 'end']];
