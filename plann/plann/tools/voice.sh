#!/bin/bash
# tools/voice.sh <short> [voice]   script.txt -> voice, word times, lip-sync curve, numbered word list
set -e; node tools/voice.mjs $1 ${2:-bm_george}; node tools/join_voice.mjs $1; node tools/align.mjs $1 | grep -v '@'; node tools/refine_words.mjs $1
node -e "const W=JSON.parse(require('fs').readFileSync('$1/audio/words.json'));let l=0,o='';W.forEach((w,i)=>{if(w.line!==l){l=w.line;o+='\n';}o+=i+':'+w.word+'@'+Math.round(w.start*30)+' ';});console.log(o)"
