// carrier wires, sandbag ropes, 1911 biplane, tail hook, bicycle tubes, deck fence, jet (087)
import * as THREE from 'three';
import {PAL, mesh, box, cyl, group, plain, hash, sandbag} from './kit.js';
const INK = '#2b2436', UP = new THREE.Vector3(0, 1, 0), D = new THREE.Vector3(), A3 = new THREE.Vector3(), B3 = new THREE.Vector3();
const span = (c, a, b) => { A3.set(...a); B3.set(...b); D.subVectors(B3, A3); const l = Math.max(0.001, D.length()); c.scale.set(1, l, 1); c.position.copy(A3).add(B3).multiplyScalar(0.5); c.quaternion.setFromUnitVectors(UP, D.normalize()); };
export function pullWire(scene, col = '#dfe6ee', r = 0.028, posts = true) { // steel wire from a to b that can be pulled at a middle point: set(a, mid, b)
  const m = plain(col), s = [0, 1].map(() => { const c = cyl(r, r, 1, m, 0, 0, 0, 10); scene.add(c); return c; }), p = [0, 1].map(() => { const c = group(box(0.16, 0.14, 0.16, plain('#e2b13a'), 0, 0.02, 0)); c.visible = posts; scene.add(c); return c; });
  return (a, mid, b, on = true) => { span(s[0], a, mid); span(s[1], mid, b); s.forEach((c) => { c.visible = on; }); p[0].position.set(a[0], a[1] - 0.05, a[2]); p[1].position.set(b[0], b[1] - 0.05, b[2]); p.forEach((c) => { c.visible = on && posts; }); }; }
export function bagRope(scene, i = 0, s = 0.62) { // rope with a sandbag on each end: set(a, mid, b)
  const w = pullWire(scene, '#c98a4a', 0.02, false), b = [0, 1].map((k) => { const g = group(sandbag(i * 2 + k)); g.scale.setScalar(s); scene.add(g); return g; });
  return (a, mid, c, on = true) => { w(a, mid, c, on); b[0].position.set(a[0], a[1], a[2]); b[1].position.set(c[0], c[1], c[2]); b.forEach((g) => { g.visible = on; }); }; }
export function pusher() { // 1911 biplane, nose +x, engine behind the pilot. g.spin(f); hooks hang at g.hookAt
  const cr = plain('#fff0cf'), cd = plain('#e8cf9c'), wd = plain('#a8683c'), ir = plain('#5a5a6a'), g = group(), sp = 2.3;
  for (const y of [0.62, 1.75]) { g.add(box(0.85, 0.05, sp * 2, cr, 0, y, 0)); for (let i = -4; i <= 4; i++) g.add(box(0.87, 0.06, 0.03, cd, 0, y, i * 0.55)); }
  for (const x of [-0.34, 0.34]) for (const z of [-2.1, -1.1, 1.1, 2.1]) g.add(cyl(0.028, 0.028, 1.13, wd, x, 1.18, z, 8));
  for (const z of [-0.45, 0.45]) { for (const y of [0.75, 1.55]) { const b = cyl(0.026, 0.026, 2.3, wd, -1.5, 0, z, 8); b.rotation.z = Math.PI / 2; b.position.y = y; g.add(b); } const f = cyl(0.026, 0.026, 1.6, wd, 1.1, 0.72, z * 0.6, 8); f.rotation.z = Math.PI / 2 - 0.12; g.add(f); }
  g.add(box(0.6, 0.05, 1.7, cr, -2.7, 1.2, 0), box(0.55, 0.85, 0.05, cr, -2.75, 1.25, 0), box(0.42, 0.05, 1.4, cr, 1.95, 0.85, 0));
  const eng = box(0.45, 0.42, 0.3, ir, -0.25, 0.98, 0), hub = new THREE.Group(); hub.position.set(-0.62, 1.05, 0); for (const k of [0, 1]) { const b = box(0.05, 0.85, 0.15, wd, 0, 0.42, 0); const h = group(b); h.rotation.x = k * Math.PI; hub.add(h); } g.add(eng, hub, box(0.3, 0.06, 0.4, plain('#8a4f2c'), 0.35, 0.72, 0));
  const wh = []; for (const [x, z] of [[0.95, 0], [-0.3, -0.55], [-0.3, 0.55]]) { const w = mesh(new THREE.TorusGeometry(0.2, 0.05, 10, 28), plain(INK), x, 0.24, z); g.add(w, cyl(0.02, 0.02, 0.42, wd, x, 0.45, z, 8)); wh.push(w); }
  for (const z of [-0.22, 0, 0.22]) { const h = cyl(0.018, 0.018, 0.42, ir, -0.62, 0.34, z, 8); h.rotation.z = -0.5; g.add(h, box(0.12, 0.03, 0.03, ir, -0.76, 0.16, z)); }
  g.add(mesh(new THREE.SphereGeometry(0.2, 22, 16), plain('#ffd2ac'), 0.42, 1.36, 0), mesh(new THREE.SphereGeometry(0.235, 22, 14, 0, 6.3, 0, 1.75), plain('#5e3a26'), 0.39, 1.4, 0), box(0.3, 0.42, 0.42, plain('#6b6478'), 0.36, 0.98, 0), ...[-0.07, 0.07].map((z) => mesh(new THREE.SphereGeometry(0.035, 10, 8), plain(INK), 0.61, 1.37, z)), ...[0.9, 1.04].map((y) => { const q = mesh(new THREE.TorusGeometry(0.27, 0.06, 10, 28), plain(INK), 0.37, y, 0); q.rotation.x = Math.PI / 2; return q; }));
  g.spin = (f) => { hub.rotation.x = f * 1.2; }; return g; }
export function tailHook(s = 1) { // striped arm with a hook, pivot at the top, points back (-x). g.arm.rotation.z swings it
  const arm = group(); for (let i = 0; i < 6; i++) { const c = cyl(0.045, 0.045, 0.2, plain(i % 2 ? '#fff3dc' : INK), -0.1 - i * 0.2, 0, 0, 12); c.rotation.z = Math.PI / 2; arm.add(c); }
  const h = mesh(new THREE.TorusGeometry(0.1, 0.035, 10, 24, Math.PI * 1.25), plain('#d8dee8'), -1.24, -0.06, 0); h.rotation.z = Math.PI * 0.55; arm.add(h); const g = group(arm); g.arm = arm; g.scale.setScalar(s); return g; }
export function bikeTube(rx = 0.33, r = 0.055, col = '#3a3448') { // one bicycle inner tube worn round the body, centre at the chest
  const t = mesh(new THREE.TorusGeometry(rx, r, 14, 46), plain(col)); t.rotation.x = Math.PI / 2; const v = cyl(0.014, 0.014, 0.09, plain('#e2b13a'), 0.12, 0.07, rx * 0.72, 8), g = group(group(t), v); g.children[0].scale.z = 0.8; return g; }
export function tubeFlat(r = 0.4, col = '#3a3448') { // inner tube facing the camera
  const v = cyl(0.02, 0.02, 0.13, plain('#e2b13a'), 0, -r + 0.12, 0, 8); return group(mesh(new THREE.TorusGeometry(r, 0.065, 16, 50), plain(col)), v); }
export function deckFence(w = 2.6, h = 0.62) { // cable fence across the deck, along x, feet at y 0. g.up(k) raises it
  const m = plain('#4a5568'), top = group(), g = group(top); for (const x of [-w / 2, w / 2]) g.add(box(0.12, h + 0.1, 0.12, plain('#e2b13a'), x, h / 2, 0)); for (const y of [0.3, 0.62, 1]) { const c = cyl(0.022, 0.022, w, m, 0, 0, 0, 10); c.rotation.z = Math.PI / 2; c.position.y = y * h; top.add(c); } for (let i = 1; i < 8; i++) top.add(cyl(0.012, 0.012, h * 0.7, m, -w / 2 + w * i / 8, h * 0.65, 0, 8)); g.up = (k) => { top.scale.y = Math.max(0.03, k); }; g.wires = top; return g; }
export function jet(s = 1) { // grey twin-tail jet, nose +x
  const a = plain('#9aa7b8'), b = plain('#7d8a9c'), g = group(), body = mesh(new THREE.CylinderGeometry(0.36, 0.42, 4.2, 22).rotateZ(-Math.PI / 2), a, -0.4, 0, 0), nose = mesh(new THREE.ConeGeometry(0.36, 1.5, 22).rotateZ(-Math.PI / 2), a, 2.45, 0, 0); body.scale.y = 0.85; nose.scale.y = 0.85;
  const tri = (pts, th, m) => { const sh = new THREE.Shape(pts.map((q) => new THREE.Vector2(...q))), geo = new THREE.ExtrudeGeometry(sh, {depth: th, bevelEnabled: false}).translate(0, 0, -th / 2); return mesh(geo, m); };
  for (const z of [-1, 1]) { const w = tri([[0.9, 0], [-1.3, 0], [-1.2, 1.9], [-0.55, 1.9]], 0.08, b); w.rotation.x = z * Math.PI / 2; w.position.set(0, 0, z * 0.3); const t = tri([[-1.6, 0], [-2.6, 0], [-2.75, 1.0], [-2.25, 1.0]], 0.07, b); t.position.set(0, 0.2, z * 0.34); t.rotation.x = z * 0.3; const h = tri([[-1.8, 0], [-2.7, 0], [-2.8, 1.0], [-2.4, 1.0]], 0.07, b); h.rotation.x = z * Math.PI / 2; h.position.set(0, -0.05, z * 0.3); g.add(w, t, h, mesh(new THREE.CylinderGeometry(0.2, 0.17, 0.4, 18).rotateZ(Math.PI / 2), plain('#4a4458'), -2.65, 0, z * 0.2)); }
  g.add(body, nose, mesh(new THREE.SphereGeometry(0.34, 20, 14).scale(2.1, 0.9, 0.75), plain('#ffcf6a'), 1.25, 0.3, 0)); for (const [x, z] of [[1.7, 0], [-0.9, -0.4], [-0.9, 0.4]]) g.add(cyl(0.035, 0.035, 0.5, plain('#e8ecf2'), x, -0.5, z, 8), mesh(new THREE.TorusGeometry(0.12, 0.05, 10, 20), plain(INK), x, -0.75, z)); g.scale.setScalar(s); return g; }
