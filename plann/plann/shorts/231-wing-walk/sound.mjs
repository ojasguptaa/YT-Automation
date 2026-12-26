// [frame, effect, gain, pan]  frames come from the same words the shots use
export const cues = (w, S) => { const c = [], p = (f, k, g = 1, x = 0) => c.push([f, k, g, x]);
p(w(0), 'wind', 0.08); p(w(3) + 4, 'slide', 0.08); p(w(8) + 6, 'whoosh', 0.1); p(w(13) + 5, 'fizz', 0.14); p(w(20) + 5, 'poof', 0.1);
  p(w(23), 'hum', 0.06); p(w(31) + 5, 'wind', 0.07); p(w(36), 'jet', 0.09); p(w(39) + 4, 'crack', 0.14); p(w(46) + 5, 'fizz', 0.14);
  p(w(49), 'run', 0.06); p(w(54) + 6, 'splat', 0.14); p(w(57), 'fizz', 0.08); p(w(58) + 6, 'thud', 0.1);
  p(w(60), 'hum', 0.05); p(w(64) + 6, 'pop', 0.12); p(w(69) + 8, 'boing', 0.14);
  p(w(72) + 5, 'pop', 0.08); p(w(79) + 5, 'chime', 0.12);
  p(w(81) + 3, 'zip', 0.12); p(w(88) + 4, 'flutter', 0.12); p(w(95) + 6, 'poof', 0.12); p(w(98), 'slide', 0.08); p(w(102) + 6, 'wind', 0.14);
  p(w(104), 'wind', 0.07); p(w(109) + 6, 'flutter', 0.12); p(w(113) + 5, 'crack', 0.14); p(w(115) + 6, 'crack', 0.14); p(w(121) + 6, 'knock', 0.14); p(w(124), 'wind', 0.13); p(w(129) + 5, 'thud', 0.1);
  p(w(131), 'slide', 0.07); p(w(138) + 4, 'flutter', 0.12); p(w(141) + 6, 'fizz', 0.14); p(w(147), 'wind', 0.12); p(w(150) + 5, 'whoosh', 0.14); p(w(154) + 5, 'boing', 0.1);
  p(w(159), 'flutter', 0.06); p(w(163) + 6, 'pop', 0.1); p(w(168) + 6, 'poof', 0.16);
  p(w(173), 'slide', 0.08); p(w(177) + 5, 'wind', 0.08);
  p(w(179) + 4, 'thud', 0.12); p(w(182), 'slide', 0.1); p(w(187) + 6, 'crack', 0.16);
  p(w(193) + 6, 'chime', 0.16); p(w(204) + 6, 'pop', 0.08); p(w(211) + 4, 'click', 0.08); p(w(218) + 5, 'pop', 0.08); p(w(227) + 6, 'sparkle', 0.16);
  return c; };
const F1 = [69, 0, 72, 69, 77, 0, 72, 0], C1 = [67, 0, 72, 67, 76, 0, 72, 0], B1 = [70, 0, 74, 70, 77, 0, 74, 0], D1 = [62, 0, 0, 65, 0, 0, 69, 0], G1 = [67, 0, 0, 70, 0, 0, 74, 0], A1 = [69, 0, 0, 73, 0, 0, 64, 0];
export const bars = [['Dm', 'march', D1], ['Gm', 'march', G1], ['A', 'march', A1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['A', 'sneak', A1], ['Dm', 'march', D1], ['Gm', 'march', G1], ['Bb', 'light', B1], ['C', 'light', C1], ['F', 'light', F1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['A', 'sneak', A1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['A', 'march', A1], ['Dm', 'march', D1], ['Bb', 'march', B1], ['C', 'march', C1], ['F', 'light', F1], ['C', 'light', C1], ['Bb', 'light', B1], ['C', 'light', C1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['Bb', 'light', B1], ['C', 'light', C1], ['F', 'light', F1], ['Dm', 'sneak', D1], ['F', 'light', F1], ['F', 'end']];
