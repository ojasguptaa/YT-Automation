// [frame, effect, gain, pan]  frames come from the same words the shots use
export const cues = (w, S) => { const c = [], p = (f, k, g = 1, x = 0) => c.push([f, k, g, x]);
p(w(2), 'fizz', 0.08); p(w(3) + 5, 'fizz', 0.14); p(w(6) + 5, 'poof', 0.12); p(w(11) + 4, 'boom', 0.2); p(w(13) + 8, 'crack', 0.18);
  p(w(20) + 5, 'thud', 0.12); p(w(25) + 5, 'chime', 0.08); p(w(27) + 6, 'thud', 0.12); p(w(34) + 5, 'clang', 0.12); p(w(40) + 6, 'flutter', 0.14);
  p(w(42) + 4, 'pop', 0.1); p(w(46) + 6, 'thud', 0.2); p(w(52) + 6, 'pop', 0.12); p(w(56) + 5, 'run', 0.1); p(w(59) + 6, 'chime', 0.12); p(w(64) + 6, 'pop', 0.14); p(w(72) + 6, 'poof', 0.2);
  p(w(74), 'slide', 0.06); p(w(76) + 5, 'pop', 0.12); p(w(80) + 5, 'poof', 0.12); p(w(87) + 6, 'chime', 0.18); p(w(93) + 5, 'click', 0.14); p(w(95) + 6, 'boing', 0.16); p(w(101) + 6, 'fizz', 0.12);
  p(w(106), 'run', 0.05); p(w(109) + 5, 'thud', 0.18); p(w(111) + 5, 'clang', 0.12); p(w(114) + 12, 'sting', 0.1);
  p(w(119) + 5, 'click', 0.14); p(w(123) + 5, 'pop', 0.14); p(w(126) + 13, 'pop', 0.1); p(w(131) + 6, 'squelch', 0.16); p(w(133) + 6, 'chime', 0.18); p(w(138) + 5, 'pop', 0.12); p(w(142) + 6, 'thud', 0.18); p(w(149) + 6, 'bubble', 0.2); p(w(149) + 14, 'squelch', 0.14);
  p(w(155) + 5, 'run', 0.12); p(w(158), 'pop', 0.05); p(w(161) + 5, 'chime', 0.14); p(w(163) + 5, 'knock', 0.14); p(w(165) + 5, 'thud', 0.12); p(w(171) + 5, 'run', 0.12); p(w(174) + 6, 'bigclang', 0.12);
  p(w(178) + 5, 'poof', 0.18); p(w(179) + 8, 'boing', 0.14); p(w(189) + 6, 'chime', 0.16); p(w(193) + 5, 'pop', 0.12); p(w(200) + 6, 'chime', 0.16); p(w(204), 'fizz', 0.06); p(w(208) + 5, 'boing', 0.16); p(w(208) + 12, 'sparkle', 0.16);
  return c; };
const F1 = [69, 0, 72, 69, 77, 0, 72, 0], C1 = [67, 0, 72, 67, 76, 0, 72, 0], B1 = [70, 0, 74, 70, 77, 0, 74, 0], D1 = [62, 0, 0, 65, 0, 0, 69, 0], G1 = [67, 0, 0, 70, 0, 0, 74, 0], A1 = [69, 0, 0, 73, 0, 0, 64, 0];
export const bars = [['F', 'march', F1], ['C', 'march', C1], ['Dm', 'march', D1], ['Gm', 'march', G1], ['A', 'march', A1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['A', 'sneak', A1], ['Bb', 'march', B1], ['C', 'march', C1], ['F', 'light', F1], ['Dm', 'sneak', D1], ['A', 'sneak', A1], ['Bb', 'light', B1], ['C', 'light', C1], ['F', 'march', F1], ['Bb', 'march', B1], ['C', 'march', C1], ['Dm', 'march', D1], ['F', 'light', F1], ['Bb', 'light', B1], ['C', 'light', C1], ['F', 'light', F1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['C', 'light', C1], ['F', 'light', F1], ['Bb', 'light', B1], ['C', 'march', C1], ['F', 'march', F1], ['F', 'light', F1], ['F', 'end']];
