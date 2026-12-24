// Closed sets. Every set returns {tick(f, cam)}. Camera looks towards -z.
import * as THREE from 'three';
import {PAL, box, cyl, mesh, group, at, lit, plain, glow, halo, painted, woodTex, brickTex, steelTex, tex, ground, sky, pine, sun, fill, campfire, lantern, hangLamp, crate, drum, sandbag, bucket, flakes, hash, sign, label, loft, rect} from './kit.js';
const HONEY = ['#d9ab80', '#c99a70', '#e6bd94', '#ab7e5a'], planks = (n = 6, tones = HONEY, name = 'honey') => lit(woodTex(name, tones, n));
const wash = (scene, z, w, y, k = 10, c = '#ffd8ae') => [-0.3, 0.3].forEach((x) => { const l = new THREE.SpotLight(c, k * 2.5, 0, 1.35, 1, 1.0); l.position.set(x * w, y, z + 1.25); l.target.position.set(x * w, y - 0.5, z - 1); scene.add(l, l.target); }); // aimed at the back wall, so the cast in front is not touched
export function snowCamp(scene, {night = false, dawn = false, fire = [-1.9, 2.1], trees = 26, snow = 420} = {}) {
  scene.fog = new THREE.Fog(night ? '#8a6cc0' : dawn ? '#f3cfd6' : '#f8c0a0', 16, 62);
  scene.add(night ? sky('#46357e', '#7a5cae', '#d79cc0', {stars: 420}) : dawn ? sky('#5fa8d8', '#93cbe0', '#ffe9c6', {sunX: 0.72, sunC: '#fffbe6'}) : sky('#7d6cc8', '#f9a685', '#ffecc2', {sunX: 0.7, sunC: '#fff6d6'}));
  sun(scene, night ? [-7, 11, 7] : [-9, 7.5, 8], [0, 0.5, 0], night ? '#c9b4ff' : dawn ? '#fff0c8' : '#ffd6a0', night ? 2.5 : 2.9); fill(scene, night ? '#b49af4' : dawn ? '#c4b8ee' : '#c3a4ee', night ? '#c08cc8' : dawn ? '#f0c4b4' : '#f0b49c', night ? 1.9 : 1.65);
  scene.add(ground(PAL.snow));
  for (let i = 0; i < trees; i++) { const a = Math.PI * (1.02 + 0.96 * (i + 0.4 * hash(i)) / trees), r = 10 + hash(i + 40) * 15, p = pine(3.6 + hash(i + 9) * 3.2, i); scene.add(at(p, Math.cos(a) * r, -0.05, Math.sin(a) * r)); }
  const ticks = [], S = {tick: (f, cam) => ticks.forEach((t) => t(f, cam))};
  if (fire) { const c = campfire(night ? 34 : 20); at(c, fire[0], 0, fire[1]); scene.add(c); ticks.push(c.tick); S.fire = c; }
  scene.add(at(crate(0.62), 3.35, 0, -1.6, 0.35), at(crate(0.48), 3.45, 0.62, -1.55, 0.8), at(drum(PAL.teal), -3.5, 0, -1.5), at(drum(PAL.marigold), -4.15, 0, -1.0));
  const lp = group(cyl(0.05, 0.04, 2.3, lit(woodTex('log', PAL.wood, 1)), 0, 1.15, 0, 8), box(0.5, 0.05, 0.05, lit(woodTex('log', PAL.wood, 1)), 0.2, 2.2, 0)), la = lantern(night ? 13 : 7, 1.5); la.position.set(0.4, 1.86, 0); lp.add(la); scene.add(at(lp, -2.95, 0, -0.4)); S.post = lp;
  const tent = mesh(loft([{y: 0, pts: rect(3.2, 3)}, {y: 1.9, pts: rect(3.2, 0.05)}], 0.4), lit(painted('tent', ['#c8a05a', '#b58c4a', '#d8b472', '#9c7640'])), 5.6, 0, -5.4); tent.rotation.y = 0.5; scene.add(tent);
  const sn = flakes(snow, [14, 8, 13], 0.075, '#fffaf2', {fall: 0.03, drift: 0.012}); scene.add(sn); ticks.push(sn.tick); return S;
}
export function trench(scene) {
  scene.fog = new THREE.Fog('#e59a8c', 12, 50); scene.add(sky('#54479f', '#e8836f', '#ffd49a', {sunX: 0.78, sunC: '#ffeab0'})); sun(scene, [-6, 7, 6], [0, 0.8, 0], '#ffd3a4', 2.7, 6); fill(scene, '#bda4ee', '#e6a890', 1.8);
  const g = ground(PAL.snow, 60, 0.3, 4); g.position.set(0, 1.32, -31); scene.add(g); scene.add(mesh(new THREE.PlaneGeometry(9, 5).rotateX(-Math.PI / 2), lit(painted('dirt', PAL.mud)), 0, 0, 1));
  scene.add(box(9, 1.34, 0.12, planks(5), 0, 0.67, -1.0)); for (const x of [-2.4, -0.9, 0.95, 2.5]) scene.add(cyl(0.07, 0.06, 1.75, lit(woodTex('log', PAL.wood, 1)), x, 0.85, -0.88, 8));
  for (let i = 0; i < 9; i++) for (let k = 0; k < 2; k++) scene.add(at(sandbag(i + k * 20), -2.7 + i * 0.66 + k * 0.3, 1.45 + k * 0.2, -1.12 - 0.04 * k)); for (let i = 0; i < 12; i++) scene.add(at(pine(3.4 + hash(i) * 2.4, i), -9 + i * 1.7, 1.25, -8 - hash(i + 5) * 7));
  const la = lantern(9, 1.5); la.position.set(-0.83, 1.28, -0.68); scene.add(la); scene.add(at(crate(0.5), 1.35, 0, -0.55, 0.3)); const sn = flakes(260, [9, 6, 8], 0.06, '#fffaf2', {fall: 0.03, drift: 0.012}); scene.add(sn); return {tick: (f) => sn.tick(f), lantern: la};
}
export function room(scene, wall, floor, {w = 7, h = 4.2, d = 4, z = -2.2, fillC = ['#d2baf2', '#ecbca4', 2.0], fog = '#7a4a6a'} = {}) { scene.background = new THREE.Color('#4a2c50'); scene.fog = new THREE.Fog(fog, 9, 40); fill(scene, ...fillC); const H = h + 2.6; scene.add(box(w, H, 0.15, wall, 0, H / 2, z), at(box(d + 6, H, 0.15, wall), -w / 2, H / 2, z + d / 2 + 2, Math.PI / 2), at(box(d + 6, H, 0.15, wall), w / 2, H / 2, z + d / 2 + 2, Math.PI / 2), box(w, 0.1, d + 8, floor, 0, -0.05, z + d / 2 + 3)); const du = flakes(90, [w, h, d + 3], 0.028, '#ffe2ae', {fall: -0.0025, drift: 0.002, opacity: 0.65}); scene.add(du); wash(scene, z, w, h * 0.62); return du; }
export function workshop(scene) { // the host's own room, used in every episode
  const du = room(scene, planks(7, ['#a9d8c6', '#94c8b6', '#bde4d2', '#74aa9a'], 'mint'), lit(woodTex('floor', ['#8a5236', '#7b472f', '#9b6040', '#64372a'], 6))), ls = [];
  sun(scene, [-4, 5, 6], [0, 1, 0], '#ffd9ae', 1.25, 5); const L = hangLamp(-0.95, 3.1, 0.5, 62, {drop: 1.2}); scene.add(L); ls.push(L); const L2 = hangLamp(1.5, 3.25, -0.7, 34, {drop: 1, shadow: false}); scene.add(L2);
  for (const y of [1.55, 2.25]) { scene.add(box(5.6, 0.06, 0.34, lit(woodTex('trim', ['#c98a50', '#b97a44', '#d89b5e', '#8a5230'], 1)), 0, y, -1.95)); for (let i = 0; i < 15; i++) { const k = hash(i + y * 10), x = -2.6 + i * 0.37, c = [PAL.teal, PAL.marigold, PAL.red, '#7a5fc0', '#f3e0bc'][Math.floor(k * 5)]; scene.add(k < 0.5 ? box(0.09 + 0.08 * hash(i), 0.3 + 0.16 * k, 0.22, plain(c), x, y + 0.2 + 0.06 * k, -1.93) : cyl(0.09, 0.08, 0.2 + 0.12 * k, plain(c), x, y + 0.15 + 0.05 * k, -1.93)); } }
  const top = lit(woodTex('bench', ['#c07f49', '#b1713f', '#cf925a', '#8a5230'], 3)); scene.add(box(3.4, 0.1, 0.95, top, 0, 0.86, 0.15)); for (const x of [-1.5, 1.5]) for (const z of [-0.2, 0.5]) scene.add(box(0.12, 0.82, 0.12, top, x, 0.41, z)); return {tick: (f) => du.tick(f), lamp: L};
}
export function dugout(scene) {
  const logs = lit(woodTex('logs', ['#a3b5aa', '#92a49a', '#b7c7ba', '#788a80'], 9)), du = room(scene, logs, lit(painted('dirt', PAL.mud)), {w: 5.4, h: 2.9, z: -1.7, fog: '#7a4040'}); sun(scene, [-3, 4.5, 6], [0, 1, 0], '#ffd3a0', 1.1, 5);
  const L = hangLamp(0.15, 2.62, 0.35, 24, {drop: 0.5}); scene.add(L); for (const x of [-2.2, 2.2]) scene.add(cyl(0.11, 0.1, 2.9, logs, x, 1.45, -1.45, 10)); scene.add(box(5.4, 0.2, 0.22, logs, 0, 2.78, -1.4)); scene.add(at(crate(0.55), -1.95, 0, -0.9, 0.3), at(drum(PAL.teal, 0.8), 1.95, 0, -1.1)); const la = lantern(5, 1.1); la.position.set(-1.95, 0.56, -0.9); scene.add(la); return {tick: (f) => du.tick(f), lamp: L};
}
export function factory(scene, {windows = [-4.2, 0, 4.2]} = {}) {
  const du = room(scene, lit(brickTex()), lit(painted('concrete', PAL.concrete)), {w: 13, h: 6.5, d: 7, z: -4.6, fillC: ['#d4c0f4', '#ecc0a8', 2.0], fog: '#a06a6c'}); sun(scene, [-7, 9, 8], [0, 1, 0], '#ffdcb0', 1.5, 9);
  for (const [x, z] of [[-2.6, 1.0], [2.4, 0.4]]) scene.add(hangLamp(x, 4.9, z, 95, {drop: 1.6, shadow: x < 0})); for (const x of windows) { scene.add(box(2.1, 2.1, 0.1, plain('#5a4660'), x, 4.0, -4.5)); for (const i of [-1, 0, 1]) for (const j of [-1, 0, 1]) scene.add(mesh(new THREE.PlaneGeometry(0.6, 0.6), glow(['#ffcf8a', '#ffb98a', '#ffe0a8'][(i + j + 2) % 3], 1.05), x + i * 0.67, 4.0 + j * 0.67, -4.43, false)); }
  const st = lit(steelTex('beam', ['#6f8fa0', '#608090', '#86a5b4', '#4c6878'])); scene.add(box(13, 0.32, 0.3, st, 0, 5.6, -1.4)); for (const x of [-5.6, 5.6]) scene.add(box(0.4, 6, 0.4, st, x, 3, -3.6)); for (let i = 0; i < 4; i++) scene.add(at(drum(i % 2 ? PAL.marigold : PAL.teal), -4.6 + i * 0.68, 0, -3.7 + 0.2 * (i % 2))); scene.add(at(crate(0.8), 4.4, 0, -3.5, 0.2), at(crate(0.6), 4.3, 0.8, -3.5, 0.5)); return {tick: (f) => du.tick(f)};
}
export function lab(scene, board) {
  const tile = tex('tile', 256, 256, (g, w, h, r) => { g.fillStyle = '#8fc4bc'; g.fillRect(0, 0, w, h); for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { g.fillStyle = ['#b7ded2', '#a6d3c8', '#c4e6d8'][Math.floor(r() * 3)]; g.beginPath(); g.roundRect(x * 64 + 3, y * 64 + 3, 58, 58, 6); g.fill(); } }), du = room(scene, lit(tile), lit(painted('concrete', PAL.concrete)), {w: 6, h: 4, z: -1.8, fog: '#6a7a8a'}); sun(scene, [-3, 5, 6], [0, 1.2, 0], '#ffe0b6', 1.3, 5); scene.add(hangLamp(0.9, 3.0, 0.5, 52, {drop: 1}));
  const top = lit(woodTex('bench', ['#c07f49', '#b1713f', '#cf925a', '#8a5230'], 3)); scene.add(box(4.2, 0.1, 0.8, top, 0, 0.92, 0.55), box(4.1, 0.85, 0.7, planks(4), 0, 0.43, 0.55)); if (board) scene.add(at(board, 0, 2.45, -1.66)); return {tick: (f) => du.tick(f)};
}
export function vault(scene) { // plain stage for cutaways: warm floor, dusk wall, one hard lamp
  const du = room(scene, lit(painted('vault', ['#b094d2', '#a084c4', '#c2a8e0', '#8a6eb0'])), lit(woodTex('floor', ['#8a5236', '#7b472f', '#9b6040', '#64372a'], 6)), {w: 9, h: 6, z: -2.6, fillC: ['#d2bcf6', '#eebca4', 1.95], fog: '#6a4a86'}); sun(scene, [-4, 6, 6], [0, 1, 0], '#ffd9a8', 2.2, 5); scene.add(hangLamp(0, 4.1, 0.7, 80, {drop: 1.5})); return {tick: (f) => du.tick(f)};
}
