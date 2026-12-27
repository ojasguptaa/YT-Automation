// [frame, effect, gain, pan]  frames come from the same words the shots use
export const cues = (w, S) => { const c = [], p = (f, k, g = 1, x = 0) => c.push([f, k, g, x]);
p(w(0), 'jet', 0.08); p(w(5) + 5, 'splash', 0.12); p(w(13) + 13, 'sting', 0.1);
  p(w(15) + 5, 'pop', 0.07); p(w(19), 'bubble', 0.09); p(w(19) + 8, 'splash', 0.1); p(w(28), 'click', 0.13); p(w(29) + 5, 'click', 0.13); p(w(32) + 5, 'pop', 0.09); p(w(41) + 5, 'clink', 0.13);
  p(w(47) + 5, 'pop', 0.08); p(w(54) + 6, 'poof', 0.12); p(w(61) + 13, 'sting', 0.07);
  p(w(63), 'jet', 0.08); p(w(65) + 7, 'boom', 0.17);
  p(w(70) + 5, 'fizz', 0.1); p(w(74) + 6, 'splat', 0.09); p(w(79), 'fizz', 0.07); p(w(86) + 6, 'poof', 0.12);
  p(w(89), 'jet', 0.06); p(w(98) + 6, 'pop', 0.09);
  p(w(101) + 5, 'pop', 0.07); p(w(105) + 5, 'flutter', 0.11); p(w(112) + 4, 'hum', 0.03); p(w(117) + 6, 'chime', 0.1);
  p(w(120) + 6, 'boing', 0.08); p(w(131) + 5, 'clink', 0.13); p(w(143) + 14, 'hum', 0.04);
  p(w(149) + 5, 'chime', 0.13); p(w(156) + 6, 'pop', 0.1);
  p(w(162) + 5, 'clink', 0.14); p(w(172) + 6, 'pop', 0.08);
  p(w(176), 'slide', 0.05); p(w(181) + 5, 'pop', 0.1); p(w(186) + 6, 'sparkle', 0.1);
  p(w(191) + 4, 'clink', 0.08); p(w(195) + 5, 'pop', 0.08); p(w(199) + 7, 'chime', 0.12);
  return c; };
const F1 = [69, 0, 72, 69, 77, 0, 72, 0], C1 = [67, 0, 72, 67, 76, 0, 72, 0], B1 = [70, 0, 74, 70, 77, 0, 74, 0], D1 = [62, 0, 0, 65, 0, 0, 69, 0], G1 = [67, 0, 0, 70, 0, 0, 74, 0], A1 = [69, 0, 0, 73, 0, 0, 64, 0];
export const bars = [['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['F', 'light', F1], ['C', 'light', C1], ['Bb', 'light', B1], ['C', 'light', C1], ['Dm', 'sneak', D1], ['A', 'sneak', A1], ['F', 'light', F1], ['Bb', 'light', B1], ['C', 'light', C1], ['Dm', 'march', D1], ['Gm', 'march', G1], ['A', 'march', A1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['Bb', 'light', B1], ['C', 'light', C1], ['F', 'light', F1], ['C', 'light', C1], ['Dm', 'sneak', D1], ['A', 'sneak', A1], ['F', 'march', F1], ['Bb', 'march', B1], ['C', 'march', C1], ['F', 'march', F1], ['Bb', 'light', B1], ['C', 'light', C1], ['Dm', 'sneak', D1], ['C', 'light', C1], ['F', 'light', F1], ['F', 'end']];
