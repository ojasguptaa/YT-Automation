// node tools/voice.mjs <short folder> <voice>   Kokoro (local, free): one wav per line -> audio/raw/line_N.wav
import fs from 'node:fs'; import path from 'node:path'; import {pathToFileURL} from 'node:url';
const {KokoroTTS} = await import(pathToFileURL(path.resolve('engine/node_modules/kokoro-js/dist/kokoro.js')).href);
// short cache path: Windows cannot load models from paths over 260 characters
const hf = await import(pathToFileURL(path.resolve('engine/node_modules/kokoro-js/node_modules/@huggingface/transformers/dist/transformers.node.mjs')).href);
if (process.env.HF_CACHE) hf.env.cacheDir = process.env.HF_CACHE;
const [dir, voice = 'bm_george'] = process.argv.slice(2);
const tts = await KokoroTTS.from_pretrained('onnx-community/Kokoro-82M-v1.0-ONNX', {dtype: 'fp32', device: 'cpu'});
fs.mkdirSync(`${dir}/audio/raw`, {recursive: true});
const lines = fs.readFileSync(`${dir}/script.txt`, 'utf8').split(/\r?\n/).filter((l) => l.trim());
const only = process.argv[4] ? process.argv[4].split(',').map(Number) : null;
for (let i = 0; i < lines.length; i++) { if (only && !only.includes(i + 1)) continue;
  const SAY = fs.existsSync(`${dir}/say.json`) ? JSON.parse(fs.readFileSync(`${dir}/say.json`, 'utf8')) : {}; let say = lines[i].replace(/\b19(\d\d)\b/g, (_, y) => 'nineteen ' + (+y < 10 ? 'oh ' + +y : y)); for (const k in SAY) say = say.replaceAll(k, SAY[k]); // say.json: {written: spoken}
  const a = await tts.generate(say, {voice, speed: 1.0});
  await a.save(`${dir}/audio/raw/line_${i + 1}.wav`);
  console.log(i + 1, (a.audio.length / a.sampling_rate).toFixed(2) + 's', lines[i].split(/\s+/).length + ' words');
}
