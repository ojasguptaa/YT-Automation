// [frame, effect, gain, pan]  frames come from the same words the shots use
export const cues = (w, S) => { const c = [], p = (f, k, g = 1, x = 0) => c.push([f, k, g, x]);
p(w(0), 'hum', 0.05); p(w(7) + 6, 'boom', 0.12); p(w(13) + 7, 'chime', 0.12);
  p(w(15) + 5, 'pop', 0.07); p(w(19), 'brush', 0.12); p(w(29) + 5, 'pop', 0.07); p(w(38) + 5, 'chime', 0.09);
  p(w(41), 'run', 0.05); p(w(45), 'jet', 0.06); p(w(58) + 6, 'flutter', 0.1);
  p(w(61), 'hum', 0.07); p(w(64) + 6, 'boom', 0.13);
  p(w(66) + 4, 'whoosh', 0.11); p(w(69) + 5, 'thud', 0.11); p(w(79) + 4, 'wind', 0.09);
  p(w(83) + 13, 'sting', 0.06); p(w(93), 'hum', 0.03); p(w(96) + 7, 'chime', 0.1);
  p(w(101) + 4, 'clang', 0.09); p(w(101) + 16, 'thud', 0.07); p(w(106) + 13, 'sting', 0.11);
  p(w(111) + 4, 'pop', 0.07); p(w(119) + 5, 'slide', 0.07); p(w(130) + 6, 'poof', 0.1);
  p(w(133), 'knock', 0.11); p(w(140) + 6, 'pop', 0.1); p(w(144) + 7, 'boing', 0.1);
  p(w(149), 'room', 0.05); p(w(152) + 6, 'boom', 0.12);
  p(w(154), 'thud', 0.13); p(w(161) + 5, 'pop', 0.08); p(w(169) + 7, 'chime', 0.09);
  p(w(177) + 14, 'hum', 0.04);
  p(w(185) + 5, 'pop', 0.07); p(w(189) + 5, 'pop', 0.08); p(w(201) + 7, 'chime', 0.13);
  return c; };
const F1 = [69, 0, 72, 69, 77, 0, 72, 0], C1 = [67, 0, 72, 67, 76, 0, 72, 0], B1 = [70, 0, 74, 70, 77, 0, 74, 0], D1 = [62, 0, 0, 65, 0, 0, 69, 0], G1 = [67, 0, 0, 70, 0, 0, 74, 0], A1 = [69, 0, 0, 73, 0, 0, 64, 0];
export const bars = [['Dm', 'march', D1], ['Gm', 'march', G1], ['A', 'march', A1], ['Dm', 'sneak', D1], ['Gm', 'sneak', G1], ['A', 'sneak', A1], ['Dm', 'march', D1], ['A', 'march', A1], ['F', 'light', F1], ['Bb', 'light', B1], ['C', 'light', C1], ['Dm', 'march', D1], ['Gm', 'march', G1], ['A', 'march', A1], ['Bb', 'light', B1], ['C', 'light', C1], ['Dm', 'march', D1], ['Gm', 'march', G1], ['Bb', 'march', B1], ['C', 'march', C1], ['F', 'march', F1], ['Dm', 'sneak', D1], ['A', 'sneak', A1], ['Bb', 'light', B1], ['C', 'light', C1], ['F', 'light', F1], ['F', 'light', F1], ['C', 'light', C1], ['Bb', 'light', B1], ['C', 'light', C1], ['F', 'light', F1], ['F', 'end']];
