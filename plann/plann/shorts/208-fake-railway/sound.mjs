// [frame, effect, gain, pan]  frames come from the same words the shots use
export const cues = (w, S) => { const c = [], p = (f, k, g = 1, x = 0) => c.push([f, k, g, x]);
p(w(1), 'chime', 0.08); p(w(3) + 4, 'run', 0.08); p(w(6) + 6, 'flutter', 0.16); p(w(10) + 16, 'boom', 0.12); p(w(13) + 8, 'boom', 0.18); p(w(15) + 8, 'boom', 0.16);
  p(w(17) + 5, 'wind', 0.08); p(w(22) + 5, 'clang', 0.14); p(w(25) + 5, 'clang', 0.12); p(w(29) + 6, 'thud', 0.12); p(w(34) + 5, 'wind', 0.08); p(w(37), 'hum', 0.09); p(w(39) + 12, 'sting', 0.1);
  p(w(44) + 6, 'pop', 0.12); p(w(50) + 14, 'chime', 0.11); p(w(54) + 6, 'boing', 0.18); p(w(58) + 5, 'knock', 0.12); p(w(60) + 6, 'chime', 0.12);
  p(w(66) + 5, 'thud', 0.14); p(w(70) + 5, 'clang', 0.14); p(w(77) + 5, 'clink', 0.12); p(w(80) + 6, 'clink', 0.18); p(w(83) + 4, 'bigclang', 0.1); p(w(85) + 5, 'clang', 0.16);
  p(w(88), 'clink', 0.06); p(w(91) + 5, 'clink', 0.12); p(w(94) + 5, 'clink', 0.14); p(w(96) + 6, 'wind', 0.1); p(w(98), 'hum', 0.09); p(w(102) + 6, 'chime', 0.16);
  p(w(105), 'flutter', 0.08); p(w(111) + 6, 'flutter', 0.16); p(w(116) + 6, 'fizz', 0.16); p(w(122) + 6, 'thud', 0.1); p(w(127) + 6, 'chime', 0.14); p(w(131) + 5, 'slide', 0.16); p(w(134) + 6, 'pop', 0.16); p(w(140) + 6, 'boing', 0.12);
  p(w(143), 'hum', 0.1); p(w(145) + 12, 'sting', 0.1); p(w(149) + 3, 'boom', 0.06); p(w(150) + 6, 'boom', 0.14); p(w(154) + 6, 'boom', 0.22); p(w(154) + 14, 'boom', 0.12);
  p(w(155) + 5, 'run', 0.14); p(w(159) + 6, 'fizz', 0.18); p(w(167) + 6, 'boing', 0.12); p(w(172) + 5, 'jet', 0.1); p(w(173) + 6, 'boom', 0.16); p(w(175) + 6, 'boom', 0.2);
  p(w(178), 'run', 0.06); p(w(181) + 6, 'chime', 0.16); p(w(181) + 12, 'fizz', 0.1); p(w(188) + 5, 'flutter', 0.12); p(w(192) + 5, 'pop', 0.12); p(w(194) + 6, 'scrub', 0.12); p(w(200) + 6, 'clink', 0.2); p(w(200) + 14, 'sparkle', 0.12);
  return c; };
const F1 = [69, 0, 72, 69, 77, 0, 72, 0], C1 = [67, 0, 72, 67, 76, 0, 72, 0], B1 = [70, 0, 74, 70, 77, 0, 74, 0], D1 = [62, 0, 0, 65, 0, 0, 69, 0], G1 = [67, 0, 0, 70, 0, 0, 74, 0], A1 = [69, 0, 0, 73, 0, 0, 64, 0];
export const bars = [['F', 'march', F1], ['C', 'march', C1], ['Dm', 'march', D1], ['Gm', 'march', G1], ['A', 'march', A1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['A', 'sneak', A1], ['Bb', 'march', B1], ['C', 'march', C1], ['F', 'light', F1], ['Dm', 'sneak', D1], ['A', 'sneak', A1], ['Bb', 'light', B1], ['C', 'light', C1], ['F', 'march', F1], ['Bb', 'march', B1], ['C', 'march', C1], ['Dm', 'march', D1], ['F', 'light', F1], ['Bb', 'light', B1], ['C', 'light', C1], ['F', 'light', F1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['C', 'light', C1], ['F', 'light', F1], ['Bb', 'light', B1], ['C', 'march', C1], ['F', 'march', F1], ['F', 'light', F1], ['F', 'end']];
