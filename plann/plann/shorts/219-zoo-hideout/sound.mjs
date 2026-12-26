// [frame, effect, gain, pan]  frames come from the same words the shots use
export const cues = (w, S) => { const c = [], p = (f, k, g = 1, x = 0) => c.push([f, k, g, x]);
p(w(2) + 4, 'wind', 0.08); p(w(4) + 4, 'clang', 0.1); p(w(6) + 6, 'boing', 0.12); p(w(8) + 4, 'click', 0.1); p(w(11) + 14, 'pop', 0.14);
  p(w(13) + 5, 'jet', 0.1); p(w(15) + 4, 'whoosh', 0.12); p(w(18) + 6, 'boom', 0.16); p(w(21) + 5, 'wind', 0.08); p(w(26) + 6, 'slide', 0.1);
  p(w(30) + 6, 'thud', 0.12); p(w(35) + 5, 'chime', 0.1); p(w(38) + 6, 'pop', 0.12);
  p(w(43) + 6, 'chime', 0.14); p(w(47) + 4, 'knock', 0.12); p(w(52) + 6, 'boing', 0.16);
  p(w(55) + 5, 'squelch', 0.1); p(w(58), 'hum', 0.07); p(w(61) + 5, 'thud', 0.1); p(w(64) + 6, 'pop', 0.12); p(w(69) + 6, 'clang', 0.1);
  p(w(74) + 5, 'hum', 0.08); p(w(80) + 15, 'pop', 0.13);
  p(w(83), 'run', 0.05); p(w(86) + 6, 'clang', 0.1); p(w(90) + 5, 'slide', 0.1); p(w(99) + 6, 'knock', 0.1);
  p(w(102) + 4, 'wind', 0.06); p(w(109) + 6, 'pop', 0.12); p(w(112), 'chime', 0.1); p(w(114) + 5, 'chime', 0.14); p(w(114) + 14, 'chime', 0.1);
  p(w(119), 'run', 0.07); p(w(122) + 12, 'sting', 0.1); p(w(125), 'chime', 0.09); p(w(127) + 13, 'chime', 0.11); p(w(130) + 4, 'boing', 0.1); p(w(133) + 6, 'chime', 0.12);
  p(w(137) + 4, 'run', 0.16); p(w(138) + 6, 'clang', 0.12);
  p(w(144), 'bubble', 0.08); p(w(146) + 4, 'brush', 0.12); p(w(154) + 6, 'pop', 0.1); p(w(158) + 7, 'boing', 0.18);
  p(w(161) + 4, 'whoosh', 0.07); p(w(166) + 7, 'boing', 0.16);
  p(w(172), 'run', 0.06); p(w(176) + 6, 'chime', 0.12); p(w(182) + 6, 'sparkle', 0.16);
  p(w(185), 'run', 0.05); p(w(188) + 5, 'clang', 0.08); p(w(195) + 7, 'boing', 0.18);
  return c; };
const F1 = [69, 0, 72, 69, 77, 0, 72, 0], C1 = [67, 0, 72, 67, 76, 0, 72, 0], B1 = [70, 0, 74, 70, 77, 0, 74, 0], D1 = [62, 0, 0, 65, 0, 0, 69, 0], G1 = [67, 0, 0, 70, 0, 0, 74, 0], A1 = [69, 0, 0, 73, 0, 0, 64, 0];
export const bars = [['F', 'march', F1], ['C', 'march', C1], ['Dm', 'march', D1], ['Gm', 'march', G1], ['A', 'march', A1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['A', 'sneak', A1], ['Bb', 'march', B1], ['C', 'march', C1], ['F', 'light', F1], ['Dm', 'sneak', D1], ['A', 'sneak', A1], ['Bb', 'light', B1], ['C', 'light', C1], ['F', 'march', F1], ['Bb', 'march', B1], ['C', 'march', C1], ['Dm', 'march', D1], ['F', 'light', F1], ['Bb', 'light', B1], ['C', 'light', C1], ['F', 'light', F1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['C', 'light', C1], ['F', 'light', F1], ['Bb', 'light', B1], ['C', 'march', C1], ['F', 'march', F1], ['F', 'light', F1], ['F', 'end']];
