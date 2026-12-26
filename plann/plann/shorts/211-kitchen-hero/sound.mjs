// [frame, effect, gain, pan]  frames come from the same words the shots use
export const cues = (w, S) => { const c = [], p = (f, k, g = 1, x = 0) => c.push([f, k, g, x]);
p(w(1), 'scrub', 0.08); p(w(5) + 6, 'chime', 0.14); p(w(11) + 6, 'bubble', 0.14); p(w(14) + 6, 'clink', 0.2); p(w(14) + 12, 'clink', 0.14);
  p(w(16) + 5, 'pop', 0.12); p(w(19) + 5, 'click', 0.14); p(w(25) + 5, 'jet', 0.12); p(w(32) + 6, 'pop', 0.14); p(w(36), 'hum', 0.08); p(w(40) + 5, 'boom', 0.22); p(w(48) + 5, 'fizz', 0.18); p(w(52) + 6, 'fizz', 0.12); p(w(56) + 5, 'flutter', 0.18);
  p(w(59) + 6, 'thud', 0.18); p(w(64) + 5, 'zip', 0.12); p(w(67), 'run', 0.08); p(w(70) + 5, 'fizz', 0.18); p(w(74) + 5, 'clang', 0.2); p(w(79) + 5, 'crack', 0.2); p(w(79) + 10, 'crack', 0.16); p(w(82), 'run', 0.08); p(w(84) + 6, 'fizz', 0.2);
  p(w(88) + 4, 'clink', 0.1); p(w(91) + 6, 'boom', 0.2); p(w(94) + 3, 'whoosh', 0.1); p(w(96) + 5, 'whoosh', 0.18); p(w(99) + 5, 'wind', 0.1); p(w(107) + 5, 'whoosh', 0.18);
  p(w(112) + 6, 'clang', 0.18); p(w(118) + 5, 'flutter', 0.16); p(w(122) + 4, 'slap', 0.12); p(w(125) + 5, 'slap', 0.2); p(w(125) + 11, 'poof', 0.16); p(w(128) + 6, 'click', 0.2);
  p(w(131) + 5, 'jet', 0.12); p(w(133) + 5, 'thud', 0.18); p(w(138) + 5, 'bigclang', 0.16); p(w(146) + 6, 'pop', 0.14); p(w(151) + 6, 'chime', 0.18);
  p(w(153) + 5, 'pop', 0.08); p(w(160) + 6, 'chime', 0.1); p(w(164) + 5, 'thud', 0.18); p(w(164) + 11, 'thud', 0.14); p(w(170) + 5, 'jet', 0.14); p(w(174) + 12, 'sting', 0.1);
  p(w(177) + 5, 'clink', 0.2); p(w(180) + 6, 'thud', 0.12); p(w(185) + 6, 'click', 0.2); p(w(190) + 5, 'scrub', 0.2); p(w(194), 'pop', 0.08); p(w(196) + 6, 'chime', 0.18); p(w(196) + 14, 'sparkle', 0.14);
  return c; };
const F1 = [69, 0, 72, 69, 77, 0, 72, 0], C1 = [67, 0, 72, 67, 76, 0, 72, 0], B1 = [70, 0, 74, 70, 77, 0, 74, 0], D1 = [62, 0, 0, 65, 0, 0, 69, 0], G1 = [67, 0, 0, 70, 0, 0, 74, 0], A1 = [69, 0, 0, 73, 0, 0, 64, 0];
export const bars = [['Dm', 'march', D1], ['Gm', 'march', G1], ['A', 'march', A1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['A', 'sneak', A1], ['Dm', 'march', D1], ['Gm', 'march', G1], ['Bb', 'light', B1], ['C', 'light', C1], ['F', 'light', F1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['A', 'sneak', A1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['A', 'march', A1], ['Dm', 'march', D1], ['Bb', 'march', B1], ['C', 'march', C1], ['F', 'light', F1], ['C', 'light', C1], ['Bb', 'light', B1], ['C', 'light', C1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['Bb', 'light', B1], ['C', 'light', C1], ['F', 'light', F1], ['Dm', 'sneak', D1], ['F', 'light', F1], ['F', 'end']];
