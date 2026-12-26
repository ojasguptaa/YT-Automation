// [frame, effect, gain, pan]  frames come from the same words the shots use
export const cues = (w, S) => { const c = [], p = (f, k, g = 1, x = 0) => c.push([f, k, g, x]);
p(w(0), 'squelch', 0.12); p(w(8) + 5, 'splat', 0.13); p(w(12), 'run', 0.07); p(w(16) + 6, 'boing', 0.13);
  p(w(18) + 5, 'pop', 0.08); p(w(23), 'wind', 0.06); p(w(27) + 6, 'whoosh', 0.14); p(w(32), 'jet', 0.09); p(w(37) + 12, 'sting', 0.1); p(w(47) + 13, 'boing', 0.07);
  p(w(50) + 4, 'jet', 0.07); p(w(52) + 13, 'crack', 0.11); p(w(57) + 5, 'pour', 0.1); p(w(63) + 6, 'chime', 0.11);
  p(w(69) + 5, 'pop', 0.09); p(w(73) + 5, 'squelch', 0.16); p(w(78) + 6, 'thud', 0.16);
  p(w(82), 'jet', 0.09); p(w(89), 'click', 0.1); p(w(91) + 5, 'pop', 0.08); p(w(97) + 6, 'hum', 0.05); p(w(103) + 5, 'jet', 0.08); p(w(107) + 7, 'wind', 0.09);
  p(w(109) + 5, 'flutter', 0.08); p(w(115) + 29, 'boing', 0.06); p(w(118), 'jet', 0.07); p(w(122) + 22, 'chime', 0.09);
  p(w(125) + 8, 'squelch', 0.11); p(w(129) + 5, 'pop', 0.12); p(w(131), 'clink', 0.12); p(w(136), 'brush', 0.13); p(w(142), 'pop', 0.06); p(w(147) + 8, 'jet', 0.1); p(w(150) + 5, 'whoosh', 0.1);
  p(w(156) + 5, 'chime', 0.09); p(w(159), 'whoosh', 0.13); p(w(164) + 5, 'poof', 0.12); p(w(173), 'jet', 0.09); p(w(180) + 6, 'boing', 0.1);
  p(w(188) + 5, 'pop', 0.1); p(w(194) + 8, 'crack', 0.07); p(w(195) + 5, 'whoosh', 0.14); p(w(198) + 5, 'whoosh', 0.12);
  p(w(202), 'jet', 0.07); p(w(205) + 5, 'pop', 0.08); p(w(214) + 6, 'splat', 0.14);
  return c; };
const F1 = [69, 0, 72, 69, 77, 0, 72, 0], C1 = [67, 0, 72, 67, 76, 0, 72, 0], B1 = [70, 0, 74, 70, 77, 0, 74, 0], D1 = [62, 0, 0, 65, 0, 0, 69, 0], G1 = [67, 0, 0, 70, 0, 0, 74, 0], A1 = [69, 0, 0, 73, 0, 0, 64, 0];
export const bars = [['F', 'march', F1], ['C', 'march', C1], ['Dm', 'march', D1], ['Gm', 'march', G1], ['A', 'march', A1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['A', 'sneak', A1], ['Bb', 'march', B1], ['C', 'march', C1], ['F', 'light', F1], ['Dm', 'sneak', D1], ['A', 'sneak', A1], ['Bb', 'light', B1], ['C', 'light', C1], ['F', 'march', F1], ['Bb', 'march', B1], ['C', 'march', C1], ['Dm', 'march', D1], ['F', 'light', F1], ['Bb', 'light', B1], ['C', 'light', C1], ['F', 'light', F1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['C', 'light', C1], ['F', 'light', F1], ['Bb', 'light', B1], ['C', 'march', C1], ['F', 'march', F1], ['F', 'light', F1], ['F', 'end']];
