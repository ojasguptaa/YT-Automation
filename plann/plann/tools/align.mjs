// node tools/align.mjs <short folder>   Whisper word times matched to the script -> audio/words.json
import fs from 'node:fs'; import path from 'node:path'; import {pathToFileURL} from 'node:url'; import {execFileSync} from 'node:child_process';
const dir = process.argv[2];
const hf = await import(pathToFileURL(path.resolve('engine/node_modules/@huggingface/transformers/dist/transformers.node.mjs')).href);
if (process.env.HF_CACHE) hf.env.cacheDir = process.env.HF_CACHE;
const asr = await hf.pipeline('automatic-speech-recognition', 'onnx-community/whisper-base.en_timestamped', {dtype: 'q8', device: 'cpu'});
const raw = execFileSync('ffmpeg', ['-v', 'error', '-i', `${dir}/audio/voice_raw.wav`, '-ar', '16000', '-ac', '1', '-f', 'f32le', '-'], {maxBuffer: 1 << 28});
const all = new Float32Array(raw.buffer.slice(raw.byteOffset, raw.byteOffset + raw.length));
const lines = JSON.parse(fs.readFileSync(`${dir}/audio/lines.json`)), text = fs.readFileSync(`${dir}/script.txt`, 'utf8').split(/\r?\n/).filter((l) => l.trim());
const NUM = {'1943': 'nineteenfortythree', '11': 'eleven', '3': 'three', '1': 'a'}, norm = (w) => { const s = w.toLowerCase().replace(/[^a-z0-9]/g, ''); return NUM[s] ?? s; };
const words = []; let miss = 0;
for (const L of lines) {
  const r = await asr(all.slice(Math.round(L.start * 16000), Math.round(L.end * 16000)), {return_timestamps: 'word'});
  const h = r.chunks.map((c) => ({w: norm(c.text), s: c.timestamp[0] + L.start, e: (c.timestamp[1] ?? L.end - L.start) + L.start})).filter((c) => c.w);
  const s = text[L.line - 1].split(/\s+/), a = s.map(norm), D = Array.from({length: a.length + 1}, (_, i) => Array.from({length: h.length + 1}, (_, j) => i + j));
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= h.length; j++) D[i][j] = Math.min(D[i - 1][j] + 1, D[i][j - 1] + 1, D[i - 1][j - 1] + (a[i - 1] === h[j - 1].w ? 0 : 1));
  const m = Array(a.length).fill(null); let i = a.length, j = h.length;
  while (i && j) { if (D[i][j] === D[i - 1][j - 1] + (a[i - 1] === h[j - 1].w ? 0 : 1)) { m[i - 1] = {...h[j - 1], ok: a[i - 1] === h[j - 1].w}; i--; j--; } else if (D[i][j] === D[i - 1][j] + 1) i--; else j--; }
  s.forEach((w, k) => { let q = m[k]; if (!q || !q.ok) { miss++; console.log('  check:', w, '<-', q?.w); } if (!q) { const p = words.at(-1)?.end ?? L.start, n = m.slice(k + 1).find(Boolean)?.s ?? L.end; q = {s: p, e: (p + n) / 2}; } words.push({word: w, start: +q.s.toFixed(3), end: +q.e.toFixed(3), line: L.line}); });
}
fs.writeFileSync(`${dir}/audio/words.json`, JSON.stringify(words, null, 0)); console.log(words.length, 'words,', miss, 'not matched exactly'); console.log(words.map((w) => `${w.word}@${w.start}`).join(' '));
