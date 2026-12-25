// Everything a shots.js needs, in one import. const {C...} = kit(FIT)
import * as THREE from 'three'; import * as K from './kit.js'; import * as X from './fx.js'; import {makeChar} from '../characters/chars.js';
export * from './kit.js'; export * from './fx.js'; export * from './sets.js'; export * from './sets2.js'; export * from './props.js'; export * from './tanks.js'; export * from './props2.js'; export * from './props3.js'; export * from './props4.js'; export {THREE, makeChar};
export * from './props5.js';
export * from './props6.js';
export * from './props7.js';
export * from './props8.js';
export * from './props9.js';
export * from './props10.js';
export * from './props11.js';
export * from './props12.js';
export * from './props13.js';
export * from './props14.js';
export * from './props15.js';
export * from './props16.js';
export * from './props17.js';
export * from './props18.js';
export * from './props19.js';
export * from './props20.js';
export * from './props21.js';
export * from './props22.js';
export * from './props23.js';
export const V = (x, y, z) => new THREE.Vector3(x, y, z), UP = V(0, 1, 0), cast = (C, ...n) => n.map((k) => { const c = makeChar(k); C.scene.add(c.group); return c; });
const fitEnd = (e, k, dx) => ({...e, p: e.p.map((v, i) => e.t[i] + (v - e.t[i]) * k + (i ? 0 : dx)), t: [e.t[0] + dx, e.t[1], e.t[2]]});
export const camera = (FIT) => (C, f, a, b, f0 = C.start, f1 = C.end) => { const q = C.fit || FIT[C.n] || [1, 1, 0, 0]; X.camMove(C.cam, f, f0, f1, fitEnd({fov: 38, ...a}, q[0], q[2]), fitEnd({fov: 38, ...b}, q[1], q[3])); };
export const jump = (f, f0, h = 0.12, n = 8) => h * Math.max(0, Math.sin(K.clamp((f - f0) / n) * Math.PI)); // one hop starting at f0
export const walk = (f, sp = 0.8, a = 0.18) => ({hop: 0.03 * Math.abs(Math.sin(f * sp)), fl: [-0.12 + a * Math.sin(f * sp), 0.1 * Math.max(0, Math.cos(f * sp))], fr: [0.12 - a * Math.sin(f * sp), 0.1 * Math.max(0, -Math.cos(f * sp))]});
export const handAt = (ch, side) => { ch.group.updateMatrixWorld(true); return ch.hand[side].getWorldPosition(V(0, 0, 0)); };
export const drop = (f, f0, y0, y1, n = 7) => { if (f >= f0) return y1 + 0.12 * Math.abs(Math.sin((f - f0) * 0.6)) * Math.exp(-(f - f0) / 4); const t = K.clamp((f - f0 + n) / n); return y0 + (y1 - y0) * t * t; }; // falls and lands on f0
