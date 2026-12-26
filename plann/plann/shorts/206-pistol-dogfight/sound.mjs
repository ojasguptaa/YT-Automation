// [frame, effect, gain, pan]  frames come from the same words the shots use
export const cues = (w, S) => { const c = [], p = (f, k, g = 1, x = 0) => c.push([f, k, g, x]);
p(w(1), 'hum', 0.08); p(w(3) + 2, 'crack', 0.08); p(w(6) + 6, 'crack', 0.16); p(w(9) + 6, 'crack', 0.2); p(w(9) + 13, 'whoosh', 0.12);
  p(w(13) + 5, 'jet', 0.05); p(w(15), 'hum', 0.08); p(w(19) + 5, 'pop', 0.1); p(w(22) + 5, 'knock', 0.12); p(w(26) + 5, 'clink', 0.12); p(w(32) + 6, 'boing', 0.14); p(w(39) + 6, 'chime', 0.14);
  p(w(44) + 6, 'pop', 0.12); p(w(51) + 5, 'click', 0.12); p(w(55), 'hum', 0.08); p(w(57) + 5, 'pop', 0.1); p(w(62) + 12, 'sting', 0.11); p(w(65) + 5, 'thud', 0.12); p(w(69) + 5, 'whoosh', 0.12); p(w(76) + 14, 'chime', 0.08);
  p(w(79) + 5, 'whoosh', 0.2); p(w(85) + 5, 'clang', 0.12); p(w(90) + 5, 'click', 0.18); p(w(93) + 13, 'crack', 0.18); p(w(93) + 11, 'crack', 0.18); p(w(93) + 17, 'crack', 0.14);
  p(w(96), 'hum', 0.08); p(w(98) + 4, 'whoosh', 0.12); p(w(102) + 6, 'flutter', 0.12); p(w(108) + 14, 'jet', 0.08); p(w(113) + 6, 'click', 0.2); p(w(113) + 13, 'click', 0.14); p(w(122) + 5, 'boing', 0.12); p(w(125) + 6, 'click', 0.18);
  p(w(130) + 12, 'sting', 0.11); p(w(135), 'room', 0.05); p(w(139) + 6, 'pop', 0.14);
  p(w(143), 'hum', 0.08); p(w(145) + 5, 'whoosh', 0.14); p(w(150) + 5, 'thud', 0.22); p(w(154) + 4, 'crack', 0.1); p(w(157) + 6, 'bigclang', 0.16);
  p(w(163) + 5, 'thud', 0.14); p(w(166) + 5, 'run', 0.14); p(w(170) + 6, 'pop', 0.14); p(w(175) + 4, 'flutter', 0.1); p(w(179) + 6, 'chime', 0.14);
  p(w(183) + 14, 'boing', 0.11); p(w(189) + 14, 'chime', 0.14); p(w(192), 'hum', 0.07); p(w(197) + 5, 'pop', 0.1); p(w(202), 'crack', 0.04); p(w(205) + 6, 'whoosh', 0.14); p(w(212) + 6, 'sparkle', 0.16);
  return c; };
const F1 = [69, 0, 72, 69, 77, 0, 72, 0], C1 = [67, 0, 72, 67, 76, 0, 72, 0], B1 = [70, 0, 74, 70, 77, 0, 74, 0], D1 = [62, 0, 0, 65, 0, 0, 69, 0], G1 = [67, 0, 0, 70, 0, 0, 74, 0], A1 = [69, 0, 0, 73, 0, 0, 64, 0];
export const bars = [['Dm', 'march', D1], ['Gm', 'march', G1], ['A', 'march', A1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['A', 'sneak', A1], ['Dm', 'march', D1], ['A', 'march', A1], ['F', 'light', F1], ['Bb', 'light', B1], ['C', 'light', C1], ['Dm', 'march', D1], ['Gm', 'march', G1], ['A', 'march', A1], ['Bb', 'light', B1], ['C', 'light', C1], ['Dm', 'march', D1], ['Gm', 'march', G1], ['Bb', 'march', B1], ['C', 'march', C1], ['F', 'march', F1], ['Dm', 'sneak', D1], ['A', 'sneak', A1], ['Bb', 'light', B1], ['C', 'light', C1], ['F', 'light', F1], ['F', 'light', F1], ['C', 'light', C1], ['Bb', 'light', B1], ['C', 'light', C1], ['F', 'light', F1], ['F', 'end']];
