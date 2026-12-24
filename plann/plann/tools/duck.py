"""python tools/duck.py <short>   writes audio/duck.json (dips in the effects) from the level of the voice above effects+music during every word, from the stems at their mix levels"""
import sys, json, subprocess, re, numpy as np
d=sys.argv[1]; A=f'{d}/audio/mix'; SR=16000
def load(n): return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f'{A}/{n}.wav','-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,np.float32)
def lufs(n): return float(re.findall(r'I:\s+(-?[\d.]+) LUFS',subprocess.run(['ffmpeg','-hide_banner','-i',f'{A}/{n}.wav','-af','ebur128','-f','null','-'],capture_output=True,text=True).stderr)[-1])
v,s,m=[load(n)*10**((t-lufs(n))/20) for n,t in (('voice',-15),('sfx',-27),('music',-35))]; n=min(map(len,(v,s,m))); s=np.clip(s[:n],-.5,.5)
# speech band only (300-4000 Hz), where words are understood
def band(x): X=np.fft.rfft(x); f=np.fft.rfftfreq(len(x),1/SR); X[(f<300)|(f>4000)]=0; return np.fft.irfft(X,len(x))
v,o=band(v[:n]),band(s+m[:n]); W=json.load(open(f'{d}/audio/words.json')); r=[]
for i,w in enumerate(W):
    a=int(w['start']*SR); b=int(min(w.get('end',w['start']+.4),W[i+1]['start'] if i+1<len(W) else 1e9)*SR); b=max(b,a+800)
    r.append((20*np.log10((np.sqrt((v[a:b]**2).mean())+1e-6)/(np.sqrt((o[a:b]**2).mean())+1e-6)),w['word'],round(w['start'],2)))
q=np.array([x[0] for x in r]); print(f'words {len(r)}  median {np.median(q):.1f} dB above  | under 6 dB: {(q<6).sum()}  under 0 dB: {(q<0).sum()}'); print('lowest:',[(round(float(a),1),b,c) for a,b,c in sorted(r)[:10]])

D=[]
for i,(x,_,t) in enumerate(r):
    if x<7: e=min(W[i].get('end',t+.4),W[i+1]['start'] if i+1<len(W) else 1e9); D.append([round(W[i]['start'],3),round(max(e,W[i]['start']+.06),3),round(float(max(10**((x-7)/20),.2)),3)])
json.dump(D,open(f'{d}/audio/duck.json','w')); print('dips',len(D))
