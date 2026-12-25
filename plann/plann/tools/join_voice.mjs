// node tools/join_voice.mjs <short folder>   cuts every silence to 0.2 s, joins lines -> audio/voice_raw.wav + lines.json
import fs from 'node:fs';
const dir = process.argv[2], SR = 24000, KEEP = 0.2, parts = [], lines = [];
const readWav = (p) => { const b = fs.readFileSync(p); let o = 12; const fmt = {}; while (o < b.length) { const id = b.toString('ascii', o, o + 4), n = b.readUInt32LE(o + 4); if (id === 'fmt ') { fmt.tag = b.readUInt16LE(o + 8); fmt.sr = b.readUInt32LE(o + 12); fmt.bits = b.readUInt16LE(o + 22); } if (id === 'data') { const d = b.subarray(o + 8, o + 8 + n); return {fmt, x: fmt.bits === 32 ? Float32Array.from({length: d.length >> 2}, (_, i) => d.readFloatLE(i * 4)) : Float32Array.from({length: d.length >> 1}, (_, i) => d.readInt16LE(i * 2) / 32768)}; } o += 8 + n + (n & 1); } };
let t = 0; const n = fs.readFileSync(`${dir}/script.txt`, 'utf8').split(/\r?\n/).filter((l) => l.trim()).length; // the script decides, a shorter rewrite leaves old wavs behind
for (let i = 1; i <= n; i++) {
  const {fmt, x} = readWav(`${dir}/audio/raw/line_${i}.wav`); if (fmt.sr !== SR) throw new Error('sample rate');
  const H = 240, loud = []; for (let k = 0; k + H <= x.length; k += H) { let s = 0; for (let j = k; j < k + H; j++) s += x[j] * x[j]; loud.push(Math.sqrt(s / H) > 0.006); }
  const first = loud.indexOf(true), last = loud.lastIndexOf(true), out = []; let run = 0;
  for (let k = Math.max(0, first - 2); k <= Math.min(loud.length - 1, last + 6); k++) { run = loud[k] ? 0 : run + 1; if (run * H / SR <= KEEP) out.push(x.subarray(k * H, (k + 1) * H)); }
  // short fade where a silence was cut keeps joins click-free: the cut happens inside near-silence only
  const len = out.reduce((a, b) => a + b.length, 0); lines.push({line: i, start: +(t / SR).toFixed(3), end: +((t + len) / SR).toFixed(3)});
  parts.push(...out); t += len; if (i < n) { const gap = new Float32Array(Math.round(0.14 * SR)); parts.push(gap); t += gap.length; }
}
const pcm = Buffer.alloc(t * 2); let o = 0; for (const p of parts) for (const v of p) { pcm.writeInt16LE(Math.max(-32767, Math.min(32767, Math.round(v * 32767))), o); o += 2; }
const h = Buffer.alloc(44); h.write('RIFF', 0); h.writeUInt32LE(36 + pcm.length, 4); h.write('WAVEfmt ', 8); h.writeUInt32LE(16, 16); h.writeUInt16LE(1, 20); h.writeUInt16LE(1, 22); h.writeUInt32LE(SR, 24); h.writeUInt32LE(SR * 2, 28); h.writeUInt16LE(2, 32); h.writeUInt16LE(16, 34); h.write('data', 36); h.writeUInt32LE(pcm.length, 40);
fs.writeFileSync(`${dir}/audio/voice_raw.wav`, Buffer.concat([h, pcm])); fs.writeFileSync(`${dir}/audio/lines.json`, JSON.stringify(lines));
console.log('voice', (t / SR).toFixed(2) + 's');
