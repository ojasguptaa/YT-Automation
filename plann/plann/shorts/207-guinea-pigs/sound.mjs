// [frame, effect, gain, pan]  frames come from the same words the shots use
export const cues = (w, S) => { const c = [], p = (f, k, g = 1, x = 0) => c.push([f, k, g, x]);
p(w(2) + 4, 'pop', 0.12); p(w(7) + 4, 'clink', 0.14); p(w(10) + 6, 'boing', 0.18); p(w(15) + 6, 'chime', 0.14);
  p(w(17) + 5, 'knock', 0.1); p(w(23) + 5, 'room', 0.06); p(w(27) + 5, 'fizz', 0.14); p(w(34) + 12, 'sting', 0.08); p(w(39) + 5, 'pop', 0.12); p(w(47) + 6, 'thud', 0.14); p(w(52) + 14, 'chime', 0.11);
  p(w(56) + 4, 'pop', 0.08); p(w(62) + 6, 'boing', 0.18); p(w(66) + 12, 'sting', 0.08); p(w(69), 'flutter', 0.08); p(w(73) + 6, 'splash', 0.2); p(w(78) + 6, 'sparkle', 0.14);
  p(w(85), 'pour', 0.08); p(w(87) + 6, 'splash', 0.16); p(w(90) + 6, 'bubble', 0.16); p(w(95) + 6, 'knock', 0.1); p(w(101) + 6, 'chime', 0.14);
  p(w(107) + 5, 'zip', 0.12); p(w(114) + 4, 'thud', 0.12); p(w(116) + 6, 'clink', 0.18); p(w(122) + 5, 'run', 0.1); p(w(134) + 5, 'pop', 0.1); p(w(139) + 5, 'pop', 0.12); p(w(143) + 6, 'boing', 0.12);
  p(w(147), 'run', 0.05); p(w(150) + 3, 'thud', 0.1); p(w(154) + 6, 'chime', 0.18); p(w(160) + 6, 'chime', 0.12); p(w(163), 'knock', 0.07); p(w(167) + 6, 'pop', 0.12); p(w(172) + 6, 'scrub', 0.16);
  p(w(175) + 5, 'clink', 0.14); p(w(178) + 6, 'knock', 0.12); p(w(183) + 5, 'whoosh', 0.1); p(w(186) + 14, 'clink', 0.16); p(w(186) + 12, 'boing', 0.12);
  p(w(190), 'pop', 0.06); p(w(192) + 4, 'pop', 0.1); p(w(195) + 6, 'thud', 0.16); p(w(197) + 6, 'pop', 0.14); p(w(202) + 5, 'clink', 0.18); p(w(207) + 6, 'sparkle', 0.16);
  return c; };
const F1 = [69, 0, 72, 69, 77, 0, 72, 0], C1 = [67, 0, 72, 67, 76, 0, 72, 0], B1 = [70, 0, 74, 70, 77, 0, 74, 0], D1 = [62, 0, 0, 65, 0, 0, 69, 0], G1 = [67, 0, 0, 70, 0, 0, 74, 0], A1 = [69, 0, 0, 73, 0, 0, 64, 0];
export const bars = [['Dm', 'march', D1], ['Gm', 'march', G1], ['A', 'march', A1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['A', 'sneak', A1], ['Dm', 'march', D1], ['Gm', 'march', G1], ['Bb', 'light', B1], ['C', 'light', C1], ['F', 'light', F1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['A', 'sneak', A1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['A', 'march', A1], ['Dm', 'march', D1], ['Bb', 'march', B1], ['C', 'march', C1], ['F', 'light', F1], ['C', 'light', C1], ['Bb', 'light', B1], ['C', 'light', C1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['Bb', 'light', B1], ['C', 'light', C1], ['F', 'light', F1], ['Dm', 'sneak', D1], ['F', 'light', F1], ['F', 'end']];
