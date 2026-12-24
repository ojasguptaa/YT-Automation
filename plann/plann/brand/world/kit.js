// World kit: seeded painted textures, lofted solids, lamps and small props. 1 unit = 1 metre.
import * as THREE from 'three';

export const PAL = {
  ink: '#2b1233', violet: '#5a3f8c', marigold: '#ffb01f', teal: '#1fa39a', cream: '#fff3dc', red: '#e2412e',
  snow: ['#fff4e6', '#f9e2d4', '#ecd0d6', '#d6bfe0'], wood: ['#a8693a', '#8f5530', '#bd7d47', '#754226'],
  steel: ['#8d93a6', '#7a7f95', '#a3a9b8', '#686b84'], green: ['#5c8f58', '#4d7c50', '#72a468', '#3f6847'],
  ochre: ['#d9a94e', '#c7943f', '#e6bd68', '#ad7c36'], brick: ['#cf9088', '#bd7e78', '#dca298', '#a0665f'],
  mud: ['#9a5f33', '#87502b', '#b07340', '#6f3f24'], concrete: ['#b7a596', '#a59284', '#c8b7a6', '#93806f'],
  cloth: ['#8a7a4a', '#75683f', '#9c8c58'], grey: ['#7f8c86', '#6d7a76', '#93a099'],
};
export const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
export const rng = (seed) => { let i = 0; return () => hash(seed * 17.13 + ++i * 1.371); };
const seedOf = (k) => [...String(k)].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 9973, 7);
export const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const lerp = (a, b, t) => (Array.isArray(a) ? a.map((v, i) => v + (b[i] - v) * t) : a + (b - a) * t);
export const smooth = (t) => { t = clamp(t); return t * t * t * (t * (6 * t - 15) + 10); };

/* ---------- painted textures ---------- */
const cache = new Map();
export function tex(key, w, h, draw) {
  if (cache.has(key)) return cache.get(key);
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h, rng(seedOf(key)));
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8;
  cache.set(key, t); return t;
}
export function blotch(g, w, h, r, tones, n, s0, s1, a = 0.5) {
  for (let i = 0; i < n; i++) {
    g.globalAlpha = a * (0.4 + 0.6 * r()); g.fillStyle = tones[Math.floor(r() * tones.length)];
    const x = r() * w, y = r() * h, rx = s0 + r() * (s1 - s0), ry = rx * (0.35 + 0.5 * r()), th = (r() - 0.5) * 0.8;
    for (const dx of [-w, 0, w]) for (const dy of [-h, 0, h]) { if (x + dx < -rx || x + dx > w + rx || y + dy < -rx || y + dy > h + rx) continue; g.beginPath(); g.ellipse(x + dx, y + dy, rx, ry, th, 0, 7); g.fill(); }
  }
  g.globalAlpha = 1;
}
export const painted = (name, tones, n = 60, s0 = 14, s1 = 70) => tex('paint-' + name, 512, 512, (g, w, h, r) => { g.fillStyle = tones[0]; g.fillRect(0, 0, w, h); blotch(g, w, h, r, tones, n, s0, s1, 0.45); });
export const steelTex = (name, tones) => tex('steel-' + name, 512, 512, (g, w, h, r) => {
  g.fillStyle = tones[0]; g.fillRect(0, 0, w, h); blotch(g, w, h, r, tones, 50, 20, 90, 0.4);
  g.lineCap = 'round'; for (let i = 0; i < 46; i++) { g.globalAlpha = 0.25 + r() * 0.3; g.strokeStyle = r() < 0.5 ? tones[2] : tones[3]; g.lineWidth = 1 + r() * 3; const x = r() * w, y = r() * h; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (r() - 0.3) * 70, y + (r() - 0.5) * 24); g.stroke(); } g.globalAlpha = 1;
});
export const woodTex = (name = 'wood', tones = PAL.wood, planks = 4) => tex('wood-' + name + planks, 512, 512, (g, w, h, r) => {
  const p = h / planks;
  for (let i = 0; i < planks; i++) {
    g.fillStyle = tones[Math.floor(r() * tones.length)]; g.fillRect(0, i * p, w, p);
    for (let k = 0; k < 9; k++) { g.globalAlpha = 0.3; g.strokeStyle = tones[3]; g.lineWidth = 1.5 + r() * 3; const y = i * p + r() * p; g.beginPath(); g.moveTo(-5, y); g.bezierCurveTo(w * 0.3, y + r() * 14 - 7, w * 0.6, y + r() * 14 - 7, w + 5, y); g.stroke(); }
    g.globalAlpha = 0.35; g.fillStyle = tones[2]; g.fillRect(0, i * p + 5, w, 5); g.globalAlpha = 1; g.fillStyle = '#4a2536'; g.fillRect(0, i * p - 3, w, 6);
    const jx = r() * w; g.fillRect(jx, i * p, 5, p); g.beginPath(); g.arc(jx + 18, i * p + p * 0.3, 4, 0, 7); g.arc(jx + 18, i * p + p * 0.7, 4, 0, 7); g.fill();
  }
});
export const brickTex = () => tex('brick', 512, 512, (g, w, h, r) => {
  g.fillStyle = '#d9a888'; g.fillRect(0, 0, w, h); const bh = 42.67, bw = 102.4;
  for (let y = 0; y < 12; y++) for (let x = -1; x < 6; x++) { g.fillStyle = PAL.brick[Math.floor(r() * 4)]; g.globalAlpha = 0.95; const ox = (y % 2) * bw / 2; g.beginPath(); g.roundRect(x * bw + ox + 3, y * bh + 3, bw - 6, bh - 6, 5); g.fill(); g.globalAlpha = 0.3; g.fillStyle = '#ffd7a8'; g.fillRect(x * bw + ox + 8, y * bh + 6, bw - 20, 4); } g.globalAlpha = 1;
});
export const lit = (map, o = {}) => new THREE.MeshLambertMaterial({map, ...o});
const flat = new Map(); export const plain = (color, o = {}) => { const k = color + JSON.stringify(o); if (!flat.has(k)) flat.set(k, new THREE.MeshLambertMaterial({color, ...o})); return flat.get(k); };
export const glow = (color, k = 1) => { const c = new THREE.Color(color).multiplyScalar(k); return new THREE.MeshBasicMaterial({color: c, fog: false}); };

/* ---------- solids ---------- */
export function loft(rings, uvs = 1) { // rings: [{y, pts:[[x,z]...]}], flat shaded, faces always point outwards
  const P = [], U = [], a = new THREE.Vector3(), b = new THREE.Vector3(), n = new THREE.Vector3(), c = new THREE.Vector3(), m = new THREE.Vector3();
  const cx = rings[0].pts.reduce((s, p) => s + p[0], 0) / rings[0].pts.length, cz = rings[0].pts.reduce((s, p) => s + p[1], 0) / rings[0].pts.length;
  const ym = (rings[0].y + rings.at(-1).y) / 2;
  const tri = (v, uv, out) => { a.subVectors(v[1], v[0]); b.subVectors(v[2], v[0]); n.crossVectors(a, b); const o = n.dot(out) < 0 ? [0, 2, 1] : [0, 1, 2]; for (const i of o) { P.push(v[i].x, v[i].y, v[i].z); U.push(uv[i][0] * uvs, uv[i][1] * uvs); } };
  for (let r = 0; r + 1 < rings.length; r++) { const A = rings[r], B = rings[r + 1], N = A.pts.length; let u = 0;
    for (let i = 0; i < N; i++) { const j = (i + 1) % N, q = [[A, i], [A, j], [B, j], [B, i]].map(([R, k]) => new THREE.Vector3(R.pts[k][0], R.y, R.pts[k][1])); const L = q[0].distanceTo(q[1]), H = q[0].distanceTo(q[3]);
      m.copy(q[0]).add(q[1]).add(q[2]).add(q[3]).multiplyScalar(0.25); c.set(cx, ym, cz); const out = m.clone().sub(c); const uv = [[u, 0], [u + L, 0], [u + L, H], [u, H]];
      if (L > 1e-5 || q[2].distanceTo(q[3]) > 1e-5) { tri([q[0], q[1], q[2]], [uv[0], uv[1], uv[2]], out); tri([q[0], q[2], q[3]], [uv[0], uv[2], uv[3]], out); } u += L; } }
  for (const [R, s] of [[rings[0], -1], [rings.at(-1), 1]]) { const o = new THREE.Vector3(0, s, 0); for (let i = 1; i + 1 < R.pts.length; i++) { const v = [0, i, i + 1].map((k) => new THREE.Vector3(R.pts[k][0], R.y, R.pts[k][1])); tri(v, v.map((p) => [p.x, p.z]), o); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.computeVertexNormals(); return g;
}
export const rect = (l, w, ox = 0, ch = 0) => ch ? [[-l / 2 + ch + ox, -w / 2], [l / 2 - ch + ox, -w / 2], [l / 2 + ox, -w / 2 + ch], [l / 2 + ox, w / 2 - ch], [l / 2 - ch + ox, w / 2], [-l / 2 + ch + ox, w / 2], [-l / 2 + ox, w / 2 - ch], [-l / 2 + ox, -w / 2 + ch]] : [[-l / 2 + ox, -w / 2], [l / 2 + ox, -w / 2], [l / 2 + ox, w / 2], [-l / 2 + ox, w / 2]];
export const mesh = (geo, mat, x = 0, y = 0, z = 0, cast = true) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = cast; m.receiveShadow = true; return m; };
export const box = (w, h, d, mat, x, y, z) => { const g = loft([{y: -h / 2, pts: rect(w, d)}, {y: h / 2, pts: rect(w, d)}], 0.6); return mesh(g, mat, x, y, z); };
export const cyl = (r0, r1, h, mat, x, y, z, seg = 20) => mesh(new THREE.CylinderGeometry(r1, r0, h, seg), mat, x, y, z);
export const group = (...k) => { const g = new THREE.Group(); g.add(...k.filter(Boolean)); return g; };
export const at = (o, x, y, z, ry = 0) => { o.position.set(x, y, z); o.rotation.y = ry; return o; };

/* ---------- light ---------- */
const haloTex = () => tex('halo', 256, 256, (g) => { const k = g.createRadialGradient(128, 128, 2, 128, 128, 127); k.addColorStop(0, 'rgba(255,255,255,1)'); k.addColorStop(0.16, 'rgba(255,225,165,.62)'); k.addColorStop(0.45, 'rgba(255,170,80,.2)'); k.addColorStop(1, 'rgba(255,140,60,0)'); g.fillStyle = k; g.fillRect(0, 0, 256, 256); });
export const halo = (s, color = '#ffd08a', o = 0.8) => { const h = new THREE.Sprite(new THREE.SpriteMaterial({map: haloTex(), color, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: o, fog: false})); h.scale.setScalar(s); return h; };
export function sun(scene, pos, target, color, k, size = 9) {
  const l = new THREE.DirectionalLight(color, k); l.position.set(...pos); l.target.position.set(...target); l.castShadow = true; l.shadow.mapSize.set(2048, 2048); l.shadow.bias = -0.0006; l.shadow.normalBias = 0.03; l.shadow.radius = 5;
  Object.assign(l.shadow.camera, {left: -size, right: size, top: size, bottom: -size, near: 0.5, far: 60}); scene.add(l, l.target); return l;
}
export const fill = (scene, sky, ground, k) => { const l = new THREE.HemisphereLight(sky, ground, k); scene.add(l); return l; };
export function hangLamp(x, y, z, k = 60, {drop = 1.5, shadow = true, angle = 1.05} = {}) {
  const g = new THREE.Group(); g.position.set(x, y, z);
  g.add(mesh(new THREE.CylinderGeometry(0.06, 0.34, 0.24, 24, 1, true), plain('#1f8f88', {side: THREE.DoubleSide}), 0, 0.06, 0, false), cyl(0.012, 0.012, drop, plain('#3b2140'), 0, 0.15 + drop / 2, 0), mesh(new THREE.SphereGeometry(0.085, 16, 12), glow('#fff0c0', 2.2), 0, -0.02, 0, false));
  const h = halo(1.5); h.position.y = -0.04; g.add(h);
  const s = new THREE.SpotLight('#ffd6a8', k * 0.32, 0, angle, 0.7, 1.6); s.position.y = 0.0; s.target.position.set(0, -4, 0); if (shadow) { s.castShadow = true; s.shadow.mapSize.set(1024, 1024); s.shadow.bias = -0.0008; s.shadow.normalBias = 0.03; s.shadow.radius = 5; } g.add(s, s.target); g.light = s; return g;
}
export function lantern(k = 9, hs = 1.1) {
  const g = group(cyl(0.09, 0.09, 0.03, plain('#3b2140'), 0, 0.015, 0), cyl(0.075, 0.075, 0.17, glow('#ffd890', 1.7), 0, 0.12, 0), cyl(0.1, 0.05, 0.06, plain('#3b2140'), 0, 0.235, 0), mesh(new THREE.TorusGeometry(0.07, 0.009, 6, 20), plain('#3b2140'), 0, 0.3, 0));
  g.children[1].castShadow = false; const h = halo(hs); h.position.y = 0.12; const l = new THREE.PointLight('#ffb45e', k * 0.45, 0, 1.7); l.position.y = 0.2; g.add(h, l); g.light = l; return g;
}
export function campfire(k = 26) {
  const g = new THREE.Group(), fl = [];
  for (let i = 0; i < 5; i++) { const a = i / 5 * 6.283, m = cyl(0.05, 0.05, 0.6, lit(woodTex('log', PAL.wood, 1)), Math.cos(a) * 0.12, 0.1, Math.sin(a) * 0.12, 8); m.rotation.set(Math.sin(a) * 1.15, 0, -Math.cos(a) * 1.15); g.add(m); }
  for (let i = 0; i < 9; i++) { const a = i / 9 * 6.283; g.add(at(mesh(new THREE.DodecahedronGeometry(0.09, 0), plain('#8b7c93')), Math.cos(a) * 0.42, 0.04, Math.sin(a) * 0.42)); }
  for (const [c, s, kk] of [['#ff6a1c', 1, 1.2], ['#ffa62e', 0.72, 1.5], ['#fff0a8', 0.42, 1.8]]) { const sh = new THREE.Shape(); sh.moveTo(0, 0.95); sh.bezierCurveTo(0.12, 0.6, 0.36, 0.5, 0.3, 0.18); sh.bezierCurveTo(0.26, -0.04, -0.26, -0.04, -0.3, 0.18); sh.bezierCurveTo(-0.36, 0.45, -0.1, 0.55, 0, 0.95); const m = mesh(new THREE.ShapeGeometry(sh), glow(c, kk), 0, 0.06, 0.02 * fl.length, false); m.receiveShadow = false; m.userData.s = s; fl.push(m); g.add(m); }
  const h = halo(2.6, '#ffa850', 0.75); h.position.y = 0.4; k *= 0.36; const l = new THREE.PointLight('#ff9a42', k, 0, 1.6); l.position.y = 0.75; g.add(h, l);
  g.tick = (f, cam) => { const yaw = Math.atan2(cam.position.x - g.position.x, cam.position.z - g.position.z); fl.forEach((m, i) => { const w = f * 0.42 + i * 2.1; m.rotation.y = yaw; m.scale.set(m.userData.s * (1 + 0.1 * Math.sin(w * 1.3)), m.userData.s * (1 + 0.16 * Math.sin(w) + 0.08 * Math.sin(w * 2.3)), 1); m.rotation.z = 0.07 * Math.sin(w * 0.8); }); l.intensity = k * (1 + 0.07 * Math.sin(f * 0.5) + 0.05 * Math.sin(f * 1.13)); };
  return g;
}

/* ---------- props ---------- */
export const crate = (s = 0.6) => { const w = lit(woodTex('crate', PAL.wood, 4)), t = lit(woodTex('trim', ['#c98a50', '#b97a44', '#d89b5e', '#8a5230'], 1)), g = group(box(s, s, s, w, 0, s / 2, 0)); for (const x of [-1, 1]) for (const z of [-1, 1]) g.add(box(s * 0.12, s * 1.03, s * 0.12, t, x * s * 0.47, s / 2, z * s * 0.47)); for (const y of [0.06, 0.94]) g.add(box(s * 1.04, s * 0.1, s * 1.04, t, 0, y * s, 0)); return g; };
export const drum = (tones = PAL.teal, h = 0.88) => { const m = lit(steelTex('drum' + tones, [tones, tones, '#ffffff', '#2b1233'].map((c, i) => i < 2 ? c : c === '#ffffff' ? '#7fd1c6' : '#176c70'))), g = group(cyl(0.29, 0.29, h, m, 0, h / 2, 0, 24)); for (const y of [0.02, 0.35, 0.65, 0.98]) g.add(mesh(new THREE.TorusGeometry(0.292, 0.016, 6, 28).rotateX(Math.PI / 2), m, 0, y * h, 0)); return g; };
export const bucket = (r = 0.17, h = 0.28, fillC = null) => { const m = lit(steelTex('bucket', PAL.steel), {side: THREE.DoubleSide}), g = group(mesh(new THREE.CylinderGeometry(r, r * 0.74, h, 22, 1, true), m, 0, h / 2, 0), cyl(r * 0.74, r * 0.74, 0.01, m, 0, 0.01, 0), mesh(new THREE.TorusGeometry(r, 0.012, 6, 26).rotateX(Math.PI / 2), m, 0, h, 0)); if (fillC) g.add(cyl(r * 0.94, r * 0.94, 0.02, plain(fillC), 0, h * 0.84, 0)); const b = mesh(new THREE.TorusGeometry(r * 0.98, 0.008, 5, 24, Math.PI), plain('#3b2140'), 0, h, 0); g.add(b); return g; };
export const sandbag = (i = 0) => { const g = new THREE.SphereGeometry(0.5, 16, 10); g.scale(0.62, 0.24, 0.36); const m = mesh(g, lit(painted('sandbag', ['#c9a36a', '#b8915a', '#dab77f', '#9c7848'], 40, 8, 30))); m.rotation.y = (hash(i) - 0.5) * 0.25; m.scale.y = 0.92 + hash(i + 3) * 0.16; return m; };
export function pine(h = 4, i = 0) {
  const t = tex('pine' + (i % 3), 256, 256, (g, w, hh, r) => { g.fillStyle = ['#2f6a5c', '#37735a', '#2c5f63'][i % 3]; g.fillRect(0, 0, w, hh); blotch(g, w, hh, r, ['#255750', '#4a8a68', '#1f4a4b'], 40, 8, 26, 0.5); g.fillStyle = '#fff0e2'; g.beginPath(); g.moveTo(0, 0); for (let x = 0; x <= w; x += 16) g.lineTo(x, hh * (0.3 + 0.24 * r() * ((x / 16) % 2 ? 1 : 0.3))); g.lineTo(w, 0); g.fill(); });
  const g = group(cyl(0.12, 0.09, h * 0.25, lit(woodTex('log', PAL.wood, 1)), 0, h * 0.1, 0, 8)); for (let k = 0; k < 4; k++) { const m = mesh(new THREE.ConeGeometry(h * (0.27 - k * 0.055), h * 0.36, 11), lit(t), 0, h * (0.32 + k * 0.185), 0); m.rotation.y = hash(i * 7 + k) * 6; g.add(m); } g.rotation.z = (hash(i + 0.5) - 0.5) * 0.06; return g;
}
export function ground(tones, size = 70, amp = 0.35, flatR = 5, key = 'snow') {
  const g = new THREE.PlaneGeometry(size, size, 150, 150).rotateX(-Math.PI / 2), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), d = clamp((Math.hypot(x, z) - flatR) / 8); p.setY(i, d * amp * (Math.sin(x * 0.55 + 1.3) + Math.sin(z * 0.47) + 0.7 * Math.sin(x * 0.9 - z * 0.7)) + 0.012 * Math.sin(x * 3.1) * Math.sin(z * 2.7)); } g.computeVertexNormals();
  const t = painted(key, tones, 90, 16, 80).clone(); t.repeat.set(size / 5, size / 5); t.needsUpdate = true; const m = mesh(g, lit(t), 0, 0, 0, false); return m;
}
export function sky(top, mid, low, {stars = 0, sunX = 0.5, sunC = null} = {}) {
  const t = tex(['sky', top, mid, low, stars, sunX, sunC].join(), 2048, 1024, (g, w, h, r) => { const k = g.createLinearGradient(0, h * (stars ? 0.36 : 0.35), 0, h * 0.5); k.addColorStop(0, top); k.addColorStop(0.55, mid); k.addColorStop(1, low); g.fillStyle = k; g.fillRect(0, 0, w, h); if (sunC) { const q = g.createRadialGradient(w * sunX, h * 0.47, 10, w * sunX, h * 0.47, 420); q.addColorStop(0, sunC); q.addColorStop(0.12, sunC + 'aa'); q.addColorStop(1, sunC + '00'); g.fillStyle = q; g.fillRect(0, 0, w, h); } for (let i = 0; i < 22; i++) { g.globalAlpha = 0.2; g.fillStyle = r() < 0.5 ? low : '#ffffff'; g.beginPath(); g.ellipse(r() * w, h * (0.35 + 0.13 * r()), 60 + 150 * r(), 3 + 7 * r(), 0, 0, 7); g.fill(); } for (let i = 0; i < stars; i++) { g.globalAlpha = 0.5 + 0.5 * r(); g.fillStyle = '#fff6df'; g.beginPath(); g.arc(r() * w, h * 0.46 * r(), 0.8 + 1.7 * r(), 0, 7); g.fill(); } g.globalAlpha = 1; });
  const m = new THREE.Mesh(new THREE.SphereGeometry(90, 40, 24), new THREE.MeshBasicMaterial({map: t, side: THREE.BackSide, fog: false, depthWrite: false})); m.renderOrder = -10; return m;
}
export function flakes(n, [w, h, d], size, color = '#ffffff', {fall = 0.022, drift = 0.01, opacity = 0.9} = {}) { // snow or lamp dust, position depends only on the frame
  const dot = tex('dot', 64, 64, (g) => { const k = g.createRadialGradient(32, 32, 1, 32, 32, 31); k.addColorStop(0, '#fff'); k.addColorStop(0.55, '#fff'); k.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = k; g.fillRect(0, 0, 64, 64); });
  const geo = new THREE.BufferGeometry(), a = new Float32Array(n * 3); geo.setAttribute('position', new THREE.BufferAttribute(a, 3));
  const p = new THREE.Points(geo, new THREE.PointsMaterial({map: dot, color, size, transparent: true, depthWrite: false, opacity, sizeAttenuation: true})); p.frustumCulled = false;
  p.tick = (f) => { for (let i = 0; i < n; i++) { const s = 0.6 + 0.8 * hash(i + 0.1), y = ((hash(i * 3.3) * h - f * fall * s) % h + h) % h; a[i * 3] = (hash(i * 1.7) - 0.5) * w + Math.sin(f * 0.03 * s + i) * 0.3 + (((f * drift * s) % w)); a[i * 3 + 1] = y; a[i * 3 + 2] = (hash(i * 2.9) - 0.5) * d; } geo.attributes.position.needsUpdate = true; }; return p;
}
export const sign = (w, h, draw, key) => { const px = 420; const t = tex('sign-' + key, Math.round(w * px), Math.round(h * px), draw); const b = box(w, h, 0.05, lit(woodTex('trim', ['#c98a50', '#b97a44', '#d89b5e', '#8a5230'], 1))); const f = mesh(new THREE.PlaneGeometry(w * 0.985, h * 0.97), lit(t), 0, 0, 0.0262, false); return group(b, f); };
export const label = (g, s, x, y, px, color = PAL.ink, align = 'center') => { g.font = `900 ${px}px Grandstander`; g.textAlign = align; g.textBaseline = 'middle'; g.fillStyle = color; g.fillText(s, x, y); };
