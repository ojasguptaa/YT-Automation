// [frame, effect, gain, pan]  frames come from the same words the shots use
export const cues = (w, S) => { const c = [], p = (f, k, g = 1, x = 0) => c.push([f, k, g, x]);
p(w(1), 'jet', 0.09); p(w(4) + 4, 'jet', 0.1); p(w(6), 'whoosh', 0.08); p(w(8) + 5, 'thud', 0.12); p(w(11) + 4, 'flutter', 0.16); p(w(14) + 6, 'boing', 0.13);
  p(w(17) + 5, 'chime', 0.09); p(w(21), 'thud', 0.07); p(w(24) + 5, 'pop', 0.08); p(w(27), 'run', 0.07); p(w(31) + 5, 'pop', 0.08); p(w(36) + 6, 'jet', 0.1);
  p(w(40), 'run', 0.1); p(w(42) + 4, 'whoosh', 0.1); p(w(45) + 5, 'run', 0.07); p(w(50) + 6, 'flutter', 0.12);
  p(w(52) + 4, 'pop', 0.08); p(w(56) + 12, 'sting', 0.12);
  p(w(58), 'click', 0.12); p(w(61) + 4, 'hum', 0.1); p(w(62) + 5, 'fizz', 0.12); p(w(64), 'click', 0.12); p(w(66) + 5, 'fizz', 0.12);
  p(w(67) + 4, 'jet', 0.1); p(w(72), 'whoosh', 0.07); p(w(73) + 5, 'whoosh', 0.12); p(w(76) + 6, 'thud', 0.09);
  p(w(79), 'brush', 0.06); p(w(81) + 5, 'knock', 0.1); p(w(85), 'click', 0.08); p(w(88) + 5, 'flutter', 0.16); p(w(93) + 5, 'chime', 0.12);
  p(w(95), 'brush', 0.1); p(w(97) + 4, 'pop', 0.09); p(w(100) + 8, 'zip', 0.08); p(w(103) + 5, 'click', 0.12); p(w(105) + 5, 'flutter', 0.18);
  p(w(107) + 4, 'flutter', 0.12); p(w(109) + 5, 'whoosh', 0.09); p(w(112) + 5, 'click', 0.1); p(w(115), 'wind', 0.07); p(w(118) + 6, 'whoosh', 0.15);
  p(w(121), 'hum', 0.07); p(w(127) + 5, 'click', 0.1); p(w(131) + 5, 'jet', 0.14);
  p(w(133) + 3, 'flutter', 0.1); p(w(136) + 5, 'thud', 0.09); p(w(137) + 7, 'clang', 0.13); p(w(139) + 6, 'slide', 0.13);
  p(w(143) + 5, 'chime', 0.13); p(w(148) + 4, 'pop', 0.09); p(w(153) + 5, 'pop', 0.1); p(w(157), 'pop', 0.07); p(w(160) + 6, 'chime', 0.1);
  p(w(164) + 5, 'clink', 0.16); p(w(169) + 6, 'sparkle', 0.16);
  p(w(173), 'flutter', 0.06); p(w(177) + 5, 'chime', 0.09); p(w(182), 'poof', 0.09); p(w(185) + 6, 'sparkle', 0.16);
  return c; };
const F1 = [69, 0, 72, 69, 77, 0, 72, 0], C1 = [67, 0, 72, 67, 76, 0, 72, 0], B1 = [70, 0, 74, 70, 77, 0, 74, 0], D1 = [62, 0, 0, 65, 0, 0, 69, 0], G1 = [67, 0, 0, 70, 0, 0, 74, 0], A1 = [69, 0, 0, 73, 0, 0, 64, 0];
export const bars = [['Dm', 'march', D1], ['Gm', 'march', G1], ['A', 'march', A1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['A', 'sneak', A1], ['Dm', 'march', D1], ['A', 'march', A1], ['F', 'light', F1], ['Bb', 'light', B1], ['C', 'light', C1], ['Dm', 'march', D1], ['Gm', 'march', G1], ['A', 'march', A1], ['Bb', 'light', B1], ['C', 'light', C1], ['Dm', 'march', D1], ['Gm', 'march', G1], ['Bb', 'march', B1], ['C', 'march', C1], ['F', 'march', F1], ['Dm', 'sneak', D1], ['A', 'sneak', A1], ['Bb', 'light', B1], ['C', 'light', C1], ['F', 'light', F1], ['F', 'light', F1], ['C', 'light', C1], ['Bb', 'light', B1], ['C', 'light', C1], ['F', 'light', F1], ['F', 'end']];
