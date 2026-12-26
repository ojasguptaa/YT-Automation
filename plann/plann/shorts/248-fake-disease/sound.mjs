// [frame, effect, gain, pan]  frames come from the same words the shots use
export const cues = (w, S) => { const c = [], p = (f, k, g = 1, x = 0) => c.push([f, k, g, x]);
p(w(0), 'squelch', 0.1); p(w(3) + 12, 'sting', 0.11); p(w(8) + 6, 'pop', 0.15);
  p(w(10) + 5, 'chime', 0.07); p(w(14), 'run', 0.06); p(w(21) + 4, 'thud', 0.08); p(w(25), 'run', 0.09); p(w(35) + 5, 'splash', 0.09);
  p(w(38), 'slide', 0.09); p(w(40) + 13, 'thud', 0.08); p(w(43), 'run', 0.08); p(w(47) + 6, 'knock', 0.13);
  p(w(49) + 4, 'hum', 0.05); p(w(54) + 6, 'pop', 0.14); p(w(57), 'brush', 0.12); p(w(59) + 6, 'chime', 0.1);
  p(w(61) + 8, 'brush', 0.1); p(w(65) + 5, 'flutter', 0.08); p(w(74) + 13, 'thud', 0.1); p(w(79) + 4, 'pop', 0.07); p(w(84) + 5, 'knock', 0.1);
  p(w(86) + 5, 'squelch', 0.12); p(w(89) + 4, 'flutter', 0.12); p(w(93) + 5, 'click', 0.12); p(w(97) + 6, 'poof', 0.1);
  p(w(99), 'slide', 0.07); p(w(103) + 6, 'boing', 0.14);
  p(w(107) + 5, 'pop', 0.08); p(w(111) + 4, 'poof', 0.14); p(w(116) + 5, 'poof', 0.12); p(w(121) + 5, 'poof', 0.15);
  p(w(126), 'pop', 0.07); p(w(129) + 6, 'boing', 0.1);
  p(w(132), 'hum', 0.04); p(w(137), 'run', 0.12); p(w(140) + 6, 'boing', 0.14);
  p(w(143) + 6, 'pop', 0.13); p(w(148), 'slide', 0.06); p(w(153) + 5, 'pop', 0.09); p(w(155) + 5, 'pop', 0.1);
  p(w(158), 'hum', 0.04); p(w(163) + 13, 'chime', 0.07); p(w(167) + 5, 'pop', 0.09); p(w(173) + 5, 'pop', 0.1);
  p(w(182), 'squelch', 0.07); p(w(185) + 5, 'pop', 0.07); p(w(190) + 6, 'chime', 0.17);
  return c; };
const F1 = [69, 0, 72, 69, 77, 0, 72, 0], C1 = [67, 0, 72, 67, 76, 0, 72, 0], B1 = [70, 0, 74, 70, 77, 0, 74, 0], D1 = [62, 0, 0, 65, 0, 0, 69, 0], G1 = [67, 0, 0, 70, 0, 0, 74, 0], A1 = [69, 0, 0, 73, 0, 0, 64, 0];
export const bars = [['F', 'light', F1], ['Bb', 'light', B1], ['C', 'light', C1], ['F', 'light', F1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['Bb', 'light', B1], ['C', 'light', C1], ['Dm', 'march', D1], ['A', 'march', A1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['A', 'sneak', A1], ['Bb', 'light', B1], ['C', 'light', C1], ['F', 'light', F1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['A', 'sneak', A1], ['Dm', 'sneak', D1], ['A', 'sneak', A1], ['Bb', 'march', B1], ['C', 'march', C1], ['F', 'march', F1], ['Bb', 'light', B1], ['C', 'light', C1], ['F', 'light', F1], ['Bb', 'light', B1], ['F', 'light', F1], ['C', 'light', C1], ['F', 'light', F1], ['F', 'end']];
