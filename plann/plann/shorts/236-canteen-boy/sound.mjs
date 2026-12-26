// [frame, effect, gain, pan]  frames come from the same words the shots use
export const cues = (w, S) => { const c = [], p = (f, k, g = 1, x = 0) => c.push([f, k, g, x]);
p(w(2), 'pop', 0.09); p(w(3) + 5, 'clink', 0.1); p(w(6) + 5, 'splash', 0.1); p(w(12), 'whoosh', 0.07); p(w(14) + 14, 'chime', 0.11);
  p(w(16) + 5, 'pop', 0.1); p(w(21) + 5, 'clink', 0.12); p(w(24) + 5, 'pop', 0.1); p(w(29) + 5, 'click', 0.1); p(w(33), 'brush', 0.07); p(w(39) + 7, 'boing', 0.13);
  p(w(41), 'splash', 0.06); p(w(46), 'hum', 0.06); p(w(49), 'splash', 0.08); p(w(51) + 5, 'boom', 0.13); p(w(56) + 13, 'bubble', 0.1); p(w(60), 'splash', 0.1); p(w(63) + 5, 'splash', 0.16);
  p(w(67) + 5, 'bubble', 0.12); p(w(72), 'hum', 0.05); p(w(74) + 5, 'pop', 0.12);
  p(w(77), 'splash', 0.12); p(w(81) + 13, 'clang', 0.1); p(w(83) + 4, 'pop', 0.08); p(w(86) + 4, 'pop', 0.08); p(w(91) + 5, 'splash', 0.14);
  p(w(95) + 4, 'click', 0.12); p(w(97), 'pour', 0.08); p(w(100) + 5, 'pour', 0.12); p(w(105) + 8, 'pop', 0.07); p(w(110) + 5, 'clink', 0.14); p(w(116) + 5, 'whoosh', 0.09);
  p(w(118) + 8, 'knock', 0.06); p(w(120) + 8, 'knock', 0.06); p(w(122) + 4, 'knock', 0.1); p(w(130) + 4, 'splash', 0.09); p(w(132) + 5, 'pop', 0.1);
  p(w(135), 'pour', 0.12); p(w(137) + 5, 'splash', 0.13); p(w(144) + 13, 'sting', 0.09);
  p(w(148) + 4, 'knock', 0.1); p(w(150), 'bubble', 0.1); p(w(155) + 5, 'splash', 0.18); p(w(158) + 5, 'pop', 0.08); p(w(163) + 5, 'wind', 0.07);
  p(w(166), 'hum', 0.05); p(w(176) + 5, 'click', 0.08); p(w(179), 'pop', 0.09); p(w(184) + 30, 'chime', 0.08); p(w(188), 'splash', 0.06); p(w(191) + 5, 'whoosh', 0.09);
  p(w(195) + 13, 'chime', 0.11); p(w(203) + 8, 'boing', 0.13);
  p(w(206), 'wind', 0.04); p(w(211) + 6, 'sparkle', 0.12);
  return c; };
const F1 = [69, 0, 72, 69, 77, 0, 72, 0], C1 = [67, 0, 72, 67, 76, 0, 72, 0], B1 = [70, 0, 74, 70, 77, 0, 74, 0], D1 = [62, 0, 0, 65, 0, 0, 69, 0], G1 = [67, 0, 0, 70, 0, 0, 74, 0], A1 = [69, 0, 0, 73, 0, 0, 64, 0];
export const bars = [['Dm', 'march', D1], ['Gm', 'march', G1], ['A', 'march', A1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['A', 'sneak', A1], ['Dm', 'march', D1], ['A', 'march', A1], ['F', 'light', F1], ['Bb', 'light', B1], ['C', 'light', C1], ['Dm', 'march', D1], ['Gm', 'march', G1], ['A', 'march', A1], ['Bb', 'light', B1], ['C', 'light', C1], ['Dm', 'march', D1], ['Gm', 'march', G1], ['Bb', 'march', B1], ['C', 'march', C1], ['F', 'march', F1], ['Dm', 'sneak', D1], ['A', 'sneak', A1], ['Bb', 'light', B1], ['C', 'light', C1], ['F', 'light', F1], ['F', 'light', F1], ['C', 'light', C1], ['Bb', 'light', B1], ['C', 'light', C1], ['F', 'light', F1], ['F', 'end']];
