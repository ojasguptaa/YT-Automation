// [frame, effect, gain, pan]  frames come from the same words the shots use
export const cues = (w, S) => { const c = [], p = (f, k, g = 1, x = 0) => c.push([f, k, g, x]);
p(w(1), 'thud', 0.09); p(w(2) + 4, 'clang', 0.1); p(w(5), 'whoosh', 0.07); p(w(9) + 5, 'pop', 0.1); p(w(11) + 7, 'boing', 0.16);
  p(w(13) + 4, 'pop', 0.09); p(w(16) + 4, 'thud', 0.12); p(w(18) + 4, 'clang', 0.12); p(w(22) + 5, 'hum', 0.07); p(w(29) + 5, 'run', 0.07); p(w(36) + 6, 'bigclang', 0.13);
  p(w(42) + 6, 'whoosh', 0.12); p(w(47), 'wind', 0.08); p(w(51) + 5, 'wind', 0.09); p(w(55) + 5, 'pop', 0.08); p(w(60) + 6, 'flutter', 0.08);
  p(w(62) + 5, 'pop', 0.12); p(w(66) + 5, 'thud', 0.12);
  p(w(68), 'jet', 0.06); p(w(70) + 5, 'crack', 0.16); p(w(77) + 12, 'sting', 0.09); p(w(79) + 16, 'slide', 0.06); p(w(82) + 5, 'thud', 0.1); p(w(84) + 6, 'boing', 0.09); p(w(91) + 5, 'whoosh', 0.09);
  p(w(93), 'wind', 0.08); p(w(98) + 13, 'slide', 0.11); p(w(101), 'pop', 0.07); p(w(105) + 5, 'clink', 0.12); p(w(110) + 5, 'crack', 0.12);
  p(w(115), 'hum', 0.05); p(w(117) + 5, 'clang', 0.13); p(w(119), 'fizz', 0.14); p(w(124) + 6, 'boom', 0.18);
  p(w(126), 'run', 0.1); p(w(128) + 3, 'boom', 0.1); p(w(130) + 5, 'boom', 0.14); p(w(135) + 5, 'click', 0.12); p(w(140) + 6, 'wind', 0.08);
  p(w(142), 'knock', 0.07); p(w(146), 'knock', 0.08); p(w(149) + 5, 'knock', 0.1); p(w(152) + 4, 'thud', 0.09); p(w(154) + 4, 'thud', 0.09); p(w(156) + 4, 'thud', 0.09); p(w(161) + 6, 'bigclang', 0.11);
  p(w(163) + 5, 'click', 0.08); p(w(166), 'wind', 0.08); p(w(168) + 5, 'slide', 0.12); p(w(170) + 5, 'pop', 0.08); p(w(175) + 7, 'boing', 0.14);
  p(w(178) + 4, 'pop', 0.07); p(w(180) + 5, 'click', 0.12); p(w(184) + 5, 'flutter', 0.13); p(w(190) + 5, 'run', 0.09);
  p(w(193) + 4, 'knock', 0.12); p(w(197) + 6, 'clang', 0.12);
  return c; };
const F1 = [69, 0, 72, 69, 77, 0, 72, 0], C1 = [67, 0, 72, 67, 76, 0, 72, 0], B1 = [70, 0, 74, 70, 77, 0, 74, 0], D1 = [62, 0, 0, 65, 0, 0, 69, 0], G1 = [67, 0, 0, 70, 0, 0, 74, 0], A1 = [69, 0, 0, 73, 0, 0, 64, 0];
export const bars = [['F', 'march', F1], ['C', 'march', C1], ['Dm', 'march', D1], ['Gm', 'march', G1], ['A', 'march', A1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['A', 'sneak', A1], ['Bb', 'march', B1], ['C', 'march', C1], ['F', 'light', F1], ['Dm', 'sneak', D1], ['A', 'sneak', A1], ['Bb', 'light', B1], ['C', 'light', C1], ['F', 'march', F1], ['Bb', 'march', B1], ['C', 'march', C1], ['Dm', 'march', D1], ['F', 'light', F1], ['Bb', 'light', B1], ['C', 'light', C1], ['F', 'light', F1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['C', 'light', C1], ['F', 'light', F1], ['Bb', 'light', B1], ['C', 'march', C1], ['F', 'march', F1], ['F', 'light', F1], ['F', 'end']];
