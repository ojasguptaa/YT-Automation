"""python tools/captions.py <short>   rebuilds the caption groups the way Film.jsx does and compares them with script.txt"""
import sys, json, re
d=sys.argv[1]; W=json.load(open(f'{d}/audio/words.json')); fr=lambda i: round(W[i]['start']*30); out=[]; c=[]
for i,w in enumerate(W):
    c.append(i); t=' '.join(W[k]['word'] for k in c); nx=W[i+1]['word'] if i+1<len(W) else None
    if re.search(r'[.,:?]$',w['word']) or len(c)==3 or (nx and len(t+' '+nx)>17) or nx is None: out.append(c); c=[]
cap=[x for g in out for x in (W[i]['word'] for i in g)]; script=open(f'{d}/script.txt',encoding='utf8').read().split()
dur=[(fr(out[k+1][0]) if k+1<len(out) else fr(g[-1])+22)-fr(g[0]) for k,g in enumerate(out)]
print(len(out),'captions; words per caption',{n:sum(len(g)==n for g in out) for n in (1,2,3)},'; most words',max(map(len,out)),'; same words as script:',cap==script,'; shortest on screen',min(dur),'frames')
if cap!=script: print([(a,b) for a,b in zip(cap,script) if a!=b][:8], len(cap), len(script))
