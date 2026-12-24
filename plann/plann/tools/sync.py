"""python tools/sync.py <short> <video>   for each strong visible hit: the frame where the picture changes most, near the frame its word starts"""
import sys, json, subprocess, numpy as np
d, v = sys.argv[1:3]; W,H=180,320
raw=subprocess.run(['ffmpeg','-v','error','-i',v,'-vf',f'scale={W}:{H}:flags=area','-f','rawvideo','-pix_fmt','rgb24','-'],capture_output=True).stdout
F=np.frombuffer(raw,np.uint8).reshape(-1,H,W,3).astype(np.float32)[:, :215]          # above the captions, whose own pops would count as hits
w=json.load(open(f'{d}/audio/words.json')); fr=lambda i: round(w[i]['start']*30)
D=np.array([0]+[np.abs(F[i]-F[i-1]).mean() for i in range(1,len(F))]); R=np.array([0]+[np.abs(F[i,90:150,118:]-F[i-1,90:150,118:]).mean() for i in range(1,len(F))])   # R: only the tank side, away from the throwing arm
base=lambda f,D: np.median(D[f-9:f+10])
hits=json.load(open(f'{d}/hits.json'))   # [[word index, what happens], ...]
off=[]
for i,t in hits:
    X=D; f=fr(i); win=range(f-5,f+6); p=max(win,key=lambda x:X[x]); off.append(p-f); print(f'{w[i]["word"]:<13} word {f:>4}  peak {p:>4}  offset {p-f:+d}  change {X[p]/max(base(p,X),.01):4.1f}x usual   {t}')
print('within 2 frames:',sum(abs(o)<=2 for o in off),'of',len(off))
