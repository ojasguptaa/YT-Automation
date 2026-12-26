// [frame, effect, gain, pan]  frames come from the same words the shots use
export const cues = (w, S) => { const c = [], p = (f, k, g = 1, x = 0) => c.push([f, k, g, x]);
p(w(2), 'jet', 0.1); p(w(7) + 6, 'boing', 0.12); p(w(12) + 6, 'chime', 0.18); p(w(12) + 14, 'splat', 0.1);
  p(w(16) + 5, 'splash', 0.08); p(w(20) + 5, 'knock', 0.1); p(w(24) + 6, 'fizz', 0.18); p(w(29) + 5, 'pop', 0.1); p(w(34) + 6, 'thud', 0.16); p(w(39) + 4, 'wind', 0.12); p(w(42) + 12, 'whoosh', 0.1); p(w(46) + 6, 'ice', 0.16);
  p(w(49) + 5, 'pop', 0.08); p(w(52) + 6, 'chime', 0.16); p(w(58) + 4, 'clang', 0.12); p(w(63) + 6, 'clang', 0.16); p(w(67), 'pour', 0.08); p(w(70) + 5, 'pour', 0.12); p(w(72) + 6, 'splat', 0.12);
  p(w(75) + 5, 'jet', 0.14); p(w(78) + 6, 'whoosh', 0.14); p(w(81) + 6, 'click', 0.14); p(w(87) + 6, 'boing', 0.16); p(w(89) + 5, 'thud', 0.12); p(w(96) + 6, 'clink', 0.16); p(w(99) + 12, 'sting', 0.12); p(w(99) + 7, 'splat', 0.14);
  p(w(105), 'hum', 0.07); p(w(108) + 6, 'fizz', 0.18); p(w(114) + 3, 'slide', 0.08); p(w(119) + 14, 'clang', 0.11); p(w(121) + 6, 'wind', 0.1);
  p(w(124) + 5, 'jet', 0.12); p(w(126) + 5, 'thud', 0.12); p(w(129) + 6, 'ice', 0.2); p(w(133), 'knock', 0.1); p(w(136) + 6, 'clang', 0.18);
  p(w(139), 'squelch', 0.07); p(w(142) + 6, 'squelch', 0.14); p(w(145) + 6, 'squelch', 0.12); p(w(148) + 4, 'pop', 0.1); p(w(153) + 6, 'wind', 0.2);
  p(w(158) + 4, 'click', 0.1); p(w(164) + 6, 'pop', 0.16); p(w(169) + 5, 'whoosh', 0.14); p(w(175) + 6, 'bubble', 0.16); p(w(180) + 6, 'sparkle', 0.18); p(w(184) + 4, 'chime', 0.12); p(w(188) + 6, 'pop', 0.12);
  p(w(193) + 12, 'sting', 0.1); p(w(195) + 6, 'thud', 0.18); p(w(200) + 6, 'fizz', 0.12); p(w(204), 'clink', 0.05); p(w(207) + 18, 'boing', 0.1);
  return c; };
const F1 = [69, 0, 72, 69, 77, 0, 72, 0], C1 = [67, 0, 72, 67, 76, 0, 72, 0], B1 = [70, 0, 74, 70, 77, 0, 74, 0], D1 = [62, 0, 0, 65, 0, 0, 69, 0], G1 = [67, 0, 0, 70, 0, 0, 74, 0], A1 = [69, 0, 0, 73, 0, 0, 64, 0];
export const bars = [['F', 'light', F1], ['Bb', 'light', B1], ['C', 'light', C1], ['F', 'light', F1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['Bb', 'light', B1], ['C', 'light', C1], ['Dm', 'march', D1], ['A', 'march', A1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['A', 'sneak', A1], ['Bb', 'light', B1], ['C', 'light', C1], ['F', 'light', F1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['A', 'sneak', A1], ['Dm', 'sneak', D1], ['A', 'sneak', A1], ['Bb', 'march', B1], ['C', 'march', C1], ['F', 'march', F1], ['Bb', 'light', B1], ['C', 'light', C1], ['F', 'light', F1], ['Bb', 'light', B1], ['F', 'light', F1], ['C', 'light', C1], ['F', 'light', F1], ['F', 'end']];
