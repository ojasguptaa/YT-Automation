// [frame, effect, gain, pan]  frames come from the same words the shots use
export const cues = (w, S) => { const c = [], p = (f, k, g = 1, x = 0) => c.push([f, k, g, x]);
p(w(0), 'splash', 0.1); p(w(6) + 5, 'bubble', 0.12); p(w(15) + 7, 'boing', 0.12);
  p(w(17) + 5, 'pop', 0.07); p(w(24) + 5, 'hum', 0.06); p(w(28) + 13, 'clang', 0.08); p(w(36) + 5, 'pop', 0.08);
  p(w(43) + 4, 'boom', 0.17); p(w(50) + 4, 'boom', 0.13); p(w(58) + 5, 'boom', 0.16); p(w(61) + 5, 'click', 0.13);
  p(w(64) + 7, 'chime', 0.1); p(w(70), 'run', 0.08); p(w(75) + 5, 'whoosh', 0.09);
  p(w(83) + 5, 'boom', 0.12); p(w(90) + 7, 'splash', 0.12);
  p(w(96) + 5, 'pop', 0.07); p(w(103) + 6, 'clang', 0.12); p(w(114) + 13, 'sting', 0.07);
  p(w(119) + 15, 'chime', 0.1);
  p(w(130) + 5, 'knock', 0.1); p(w(136) + 5, 'clang', 0.1); p(w(141) + 12, 'click', 0.13); p(w(144), 'pour', 0.12); p(w(150) + 5, 'bubble', 0.12);
  p(w(153), 'slide', 0.09); p(w(157) + 6, 'pop', 0.1); p(w(169) + 6, 'chime', 0.09);
  p(w(170) + 2, 'boom', 0.22); p(w(173) + 6, 'chime', 0.12);
  p(w(185) + 6, 'splash', 0.1); p(w(191), 'hum', 0.06);
  p(w(196) + 5, 'pop', 0.08); p(w(200) + 8, 'sparkle', 0.15);
  return c; };
const F1 = [69, 0, 72, 69, 77, 0, 72, 0], C1 = [67, 0, 72, 67, 76, 0, 72, 0], B1 = [70, 0, 74, 70, 77, 0, 74, 0], D1 = [62, 0, 0, 65, 0, 0, 69, 0], G1 = [67, 0, 0, 70, 0, 0, 74, 0], A1 = [69, 0, 0, 73, 0, 0, 64, 0];
export const bars = [['F', 'light', F1], ['Bb', 'light', B1], ['C', 'light', C1], ['F', 'light', F1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['Bb', 'light', B1], ['C', 'light', C1], ['Dm', 'march', D1], ['A', 'march', A1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['A', 'sneak', A1], ['Bb', 'light', B1], ['C', 'light', C1], ['F', 'light', F1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['A', 'sneak', A1], ['Dm', 'sneak', D1], ['A', 'sneak', A1], ['Bb', 'march', B1], ['C', 'march', C1], ['F', 'march', F1], ['Bb', 'light', B1], ['C', 'light', C1], ['F', 'light', F1], ['Bb', 'light', B1], ['F', 'light', F1], ['C', 'light', C1], ['F', 'light', F1], ['F', 'end']];
