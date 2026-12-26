// [frame, effect, gain, pan]  frames come from the same words the shots use
export const cues = (w, S) => { const c = [], p = (f, k, g = 1, x = 0) => c.push([f, k, g, x]);
p(w(0), 'run', 0.06); p(w(3) + 5, 'thud', 0.16); p(w(7), 'bubble', 0.08); p(w(8) + 15, 'boing', 0.13);
  p(w(11) + 6, 'wind', 0.1); p(w(14) + 4, 'wind', 0.07); p(w(19) + 6, 'chime', 0.1);
  p(w(23), 'crack', 0.05); p(w(26), 'run', 0.05); p(w(30) + 6, 'wind', 0.08); p(w(33), 'run', 0.06); p(w(37) + 5, 'whoosh', 0.1); p(w(45) + 12, 'sting', 0.09);
  p(w(54) + 6, 'pop', 0.12); p(w(58), 'clink', 0.06); p(w(59) + 6, 'clang', 0.12);
  p(w(62) + 3, 'run', 0.14); p(w(67) + 6, 'whoosh', 0.1); p(w(73) + 5, 'run', 0.08);
  p(w(75), 'wind', 0.05); p(w(78) + 6, 'sparkle', 0.14);
  p(w(80) + 6, 'bubble', 0.18); p(w(81) + 5, 'fizz', 0.1); p(w(85) + 7, 'boing', 0.16);
  p(w(90) + 5, 'squelch', 0.1); p(w(93) + 6, 'thud', 0.18); p(w(96) + 5, 'clink', 0.14);
  p(w(100) + 12, 'sting', 0.12); p(w(104), 'click', 0.06); p(w(107) + 6, 'pop', 0.14); p(w(111) + 6, 'chime', 0.14); p(w(118) + 5, 'wind', 0.07); p(w(125) + 5, 'whoosh', 0.1);
  p(w(126) + 5, 'pop', 0.16); p(w(128) + 5, 'pop', 0.16); p(w(131) + 6, 'clang', 0.14);
  p(w(135), 'run', 0.08); p(w(139) + 6, 'thud', 0.12);
  p(w(141), 'whoosh', 0.1); p(w(145) + 12, 'crack', 0.11); p(w(148) + 5, 'thud', 0.12); p(w(151) + 6, 'crack', 0.14);
  p(w(154) + 4, 'chime', 0.1); p(w(158) + 6, 'poof', 0.12); p(w(165) + 6, 'clink', 0.16);
  p(w(169), 'flutter', 0.1); p(w(175) + 6, 'thud', 0.1); p(w(179), 'bubble', 0.08); p(w(184) + 6, 'sparkle', 0.18);
  return c; };
const F1 = [69, 0, 72, 69, 77, 0, 72, 0], C1 = [67, 0, 72, 67, 76, 0, 72, 0], B1 = [70, 0, 74, 70, 77, 0, 74, 0], D1 = [62, 0, 0, 65, 0, 0, 69, 0], G1 = [67, 0, 0, 70, 0, 0, 74, 0], A1 = [69, 0, 0, 73, 0, 0, 64, 0];
export const bars = [['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['F', 'light', F1], ['C', 'light', C1], ['Bb', 'light', B1], ['C', 'light', C1], ['Dm', 'sneak', D1], ['A', 'sneak', A1], ['F', 'light', F1], ['Bb', 'light', B1], ['C', 'light', C1], ['Dm', 'march', D1], ['Gm', 'march', G1], ['A', 'march', A1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['Bb', 'light', B1], ['C', 'light', C1], ['F', 'light', F1], ['C', 'light', C1], ['Dm', 'sneak', D1], ['A', 'sneak', A1], ['F', 'march', F1], ['Bb', 'march', B1], ['C', 'march', C1], ['F', 'march', F1], ['Bb', 'light', B1], ['C', 'light', C1], ['Dm', 'sneak', D1], ['C', 'light', C1], ['F', 'light', F1], ['F', 'end']];
