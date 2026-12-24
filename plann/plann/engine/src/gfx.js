// Renderer and the one shared finishing pass: ink lines from depth, neutral tone map, violet shadows, warm grade, vignette, grain.
import * as THREE from 'three';
export const W = 1080, H = 1920;
export function makeGfx(canvas, w, h) {
  const r = new THREE.WebGLRenderer({canvas, antialias: false, preserveDrawingBuffer: true, powerPreference: 'high-performance'}); r.setPixelRatio(1); r.setSize(w, h, false); r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFShadowMap; r.toneMapping = THREE.NoToneMapping;
  const rt = new THREE.WebGLRenderTarget(w, h, {type: THREE.HalfFloatType, samples: 4, depthTexture: new THREE.DepthTexture(w, h, THREE.FloatType)});
  const q = new THREE.ShaderMaterial({uniforms: {t: {value: rt.texture}, d: {value: rt.depthTexture}, px: {value: new THREE.Vector2(1 / w, 1 / h)}, nf: {value: new THREE.Vector2(0.1, 120)}, f: {value: 0}, k: {value: h / H}, exp: {value: 1}, line: {value: 1}, warm: {value: 1}, fade: {value: 0}},
    vertexShader: 'varying vec2 v; void main(){ v = uv; gl_Position = vec4(position.xy, 0., 1.); }', depthTest: false, depthWrite: false, toneMapped: false,
    fragmentShader: `varying vec2 v; uniform sampler2D t, d; uniform vec2 px, nf; uniform float f, k, exp, line, warm, fade;
      float iz(vec2 p){ float z = texture2D(d, p).x; return mix(1./nf.x, 1./nf.y, z); }
      vec3 neutral(vec3 c){ const float S = .8 - .04, D = .15; float x = min(c.r, min(c.g, c.b)), o = x < .08 ? x - 6.25 * x * x : .04; c -= o; float p = max(c.r, max(c.g, c.b)); if (p < S) return c; float dd = 1. - S, np = 1. - dd * dd / (p + dd - S); c *= np / p; float g = 1. - 1. / (D * (p - np) + 1.); return mix(c, vec3(np), g); }
      void main(){ vec3 c = texture2D(t, v).rgb * exp; vec2 o = px * 1.9 * k; float a = iz(v), l = 0.;
        l = max(abs(iz(v + vec2(o.x, 0.)) + iz(v - vec2(o.x, 0.)) - 2. * a), abs(iz(v + vec2(0., o.y)) + iz(v - vec2(0., o.y)) - 2. * a)); l = max(l, .8 * max(abs(iz(v + o) + iz(v - o) - 2. * a), abs(iz(v + vec2(o.x, -o.y)) + iz(v - vec2(o.x, -o.y)) - 2. * a)));
        float e = smoothstep(.006, .02, l / max(a, .02)) * smoothstep(.022, .06, a) * line * clamp(texture2D(t, v).a, 0., 1.); c = mix(c, vec3(.024, .006, .034), e * .92);
        c = neutral(max(c, 0.)); c = mix(c * 12.92, 1.055 * pow(max(c, 1e-5), vec3(1. / 2.4)) - .055, step(.0031308, c));
        float y = dot(c, vec3(.299, .587, .114)); c = mix(vec3(y), c, 1.1); c = mix(c, c * c * (3. - 2. * c), .3); y = dot(c, vec3(.299, .587, .114)); c += (1. - smoothstep(0., .42, y)) * vec3(.040, .006, .052); c *= mix(vec3(1.), vec3(1.04, 1.01, .96), warm * smoothstep(.15, .8, y));
        vec2 q = v - .5; c *= 1. - .18 * smoothstep(.36, .86, length(q * vec2(.95, 1.05))); float g = fract(sin(dot(gl_FragCoord.xy + mod(f, 61.) * 7.3, vec2(12.9898, 78.233))) * 43758.5453); c += (g - .5) * .012; gl_FragColor = vec4(mix(c, vec3(.10, .04, .13), fade), 1.); }`});
  const qs = new THREE.Scene(), qc = new THREE.Camera(), quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), q); quad.frustumCulled = false; qs.add(quad);
  return {r, render(scene, cam, frame, p = {}) { q.uniforms.f.value = frame; q.uniforms.nf.value.set(cam.near, cam.far); q.uniforms.exp.value = p.exp ?? 1; q.uniforms.line.value = p.line ?? 1; q.uniforms.warm.value = p.warm ?? 1; r.setRenderTarget(rt); r.clear(); r.render(scene, cam); r.setRenderTarget(null); r.render(qs, qc); }};
}
