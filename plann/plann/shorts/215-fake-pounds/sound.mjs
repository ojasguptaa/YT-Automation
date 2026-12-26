// [frame, effect, gain, pan]  frames come from the same words the shots use
export const cues = (w, S) => { const c = [], p = (f, k, g = 1, x = 0) => c.push([f, k, g, x]);
p(w(1), 'knock', 0.08); p(w(2) + 5, 'clang', 0.12); p(w(5), 'flutter', 0.07); p(w(8) + 6, 'flutter', 0.18); p(w(13) + 12, 'sting', 0.12);
  p(w(15) + 6, 'thud', 0.12); p(w(20) + 6, 'wind', 0.12); p(w(28) + 5, 'clang', 0.18); p(w(34) + 6, 'thud', 0.12); p(w(39) + 6, 'pop', 0.12); p(w(42) + 6, 'pop', 0.12); p(w(47) + 6, 'chime', 0.12);
  p(w(50) + 5, 'pop', 0.12); p(w(52) + 6, 'chime', 0.14); p(w(57) + 6, 'pop', 0.12); p(w(61), 'flutter', 0.07); p(w(66), 'flutter', 0.07); p(w(69) + 5, 'flutter', 0.14); p(w(72) + 13, 'zip', 0.11); p(w(77) + 13, 'click', 0.14); p(w(81) + 5, 'pop', 0.12);
  p(w(84) + 5, 'wind', 0.1); p(w(89) + 5, 'flutter', 0.14); p(w(95) + 5, 'thud', 0.14); p(w(98) + 6, 'bigclang', 0.12);
  p(w(102) + 5, 'room', 0.1); p(w(106) + 6, 'thud', 0.12); p(w(111) + 12, 'sting', 0.08); p(w(117) + 5, 'wind', 0.1);
  p(w(121) + 6, 'slide', 0.14); p(w(124) + 6, 'slide', 0.16); p(w(127) + 5, 'click', 0.14); p(w(131) + 6, 'thud', 0.12); p(w(133) + 5, 'slap', 0.16); p(w(135) + 5, 'slap', 0.16); p(w(137) + 5, 'slap', 0.2);
  p(w(144) + 5, 'chime', 0.14); p(w(147) + 6, 'thud', 0.16); p(w(152) + 6, 'boom', 0.1); p(w(159) + 6, 'boing', 0.12);
  p(w(162), 'whoosh', 0.05); p(w(165) - 2, 'splash', 0.05); p(w(168) + 5, 'splash', 0.22); p(w(170) + 6, 'splash', 0.16);
  p(w(173) + 6, 'wind', 0.1); p(w(177), 'run', 0.07); p(w(180) + 13, 'clang', 0.16); p(w(183) + 14, 'chime', 0.14);
  p(w(185) + 5, 'bubble', 0.14); p(w(188), 'bubble', 0.06); p(w(191) + 5, 'bubble', 0.16); p(w(193), 'knock', 0.06); p(w(195) + 6, 'chime', 0.14); p(w(195) + 14, 'sparkle', 0.14);
  return c; };
const F1 = [69, 0, 72, 69, 77, 0, 72, 0], C1 = [67, 0, 72, 67, 76, 0, 72, 0], B1 = [70, 0, 74, 70, 77, 0, 74, 0], D1 = [62, 0, 0, 65, 0, 0, 69, 0], G1 = [67, 0, 0, 70, 0, 0, 74, 0], A1 = [69, 0, 0, 73, 0, 0, 64, 0];
export const bars = [['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['F', 'light', F1], ['C', 'light', C1], ['Bb', 'light', B1], ['C', 'light', C1], ['Dm', 'sneak', D1], ['A', 'sneak', A1], ['F', 'light', F1], ['Bb', 'light', B1], ['C', 'light', C1], ['Dm', 'march', D1], ['Gm', 'march', G1], ['A', 'march', A1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['Bb', 'light', B1], ['C', 'light', C1], ['F', 'light', F1], ['C', 'light', C1], ['Dm', 'sneak', D1], ['A', 'sneak', A1], ['F', 'march', F1], ['Bb', 'march', B1], ['C', 'march', C1], ['F', 'march', F1], ['Bb', 'light', B1], ['C', 'light', C1], ['Dm', 'sneak', D1], ['C', 'light', C1], ['F', 'light', F1], ['F', 'end']];
