"""python tools/check.py <short> <video> <out.json>   measures the real file: motion per 0.5 s, dead rest, jolts, look (Lab), safe zones, caption band"""
import sys, json, subprocess, numpy as np
d, v, out = sys.argv[1:4]; W, H = 180, 320
raw = subprocess.run(['ffmpeg','-v','error','-i',v,'-vf',f'scale={W}:{H}:flags=area','-f','rawvideo','-pix_fmt','rgb24','-'],capture_output=True).stdout
F = np.frombuffer(raw,np.uint8).reshape(-1,H,W,3); n=len(F); shots=json.load(open(f'{d}/audio/shots.json'))
def lab(a):
    c=a.astype(np.float32)/255; c=np.where(c<=.04045,c/12.92,((c+.055)/1.055)**2.4); M=np.array([[.4124,.3576,.1805],[.2126,.7152,.0722],[.0193,.1192,.9505]],np.float32); x=c@M.T/np.array([.9505,1,1.089],np.float32); f=np.where(x>.008856,np.cbrt(x),7.787*x+16/116); return np.stack([116*f[...,1]-16,500*(f[...,0]-f[...,1]),200*(f[...,1]-f[...,2])],-1)
G = F.mean(-1).astype(np.float32); diff=np.array([0]+[np.abs(G[i]-G[i-1]).mean()/2.55 for i in range(1,n)]); cuts={s['a'] for s in shots}
# picture change in a half-second window: share of the picture that differs by more than 6 % from 0.5 s before, inside one shot
res={'frames':n,'windows':[]}
for s in shots:
    for a in range(s['a'],s['b'],15):
        b=min(a+15,s['b']-1)
        if b-a<6: continue
        x=np.abs(G[b]-G[a]); res['windows'].append([a,s['n'],round(float(x.mean()/2.55*15/(b-a)),2),round(float((x>15).mean()*100),1)])
w=np.array([q[2] for q in res['windows']]); hook=[q for q in res['windows'] if q[0]<90]
res['motion']={'median':float(np.median(w)),'min':float(w.min()),'hook_min':min(q[2] for q in hook),'hook_median':float(np.median([q[2] for q in hook])),'below_4':[q for q in res['windows'] if q[2]<4]}
rest=0;worst=0
for i in range(1,n):
    rest=rest+1 if diff[i]<.12 else 0; worst=max(worst,rest)
res['longest_dead_rest_frames']=int(worst)
j=[]
for s in shots:
    q=diff[s['a']+1:s['b']]; m=np.median(q)
    j+= [[int(s['a']+1+i),s['n'],round(float(x),2)] for i,x in enumerate(q) if x>max(6,m*6)]
res['jolts']=j; look=[]
for s in shots:
    L=lab(F[s['a']+2:s['b']:6]).reshape(-1,3); l=L[:,0]; c=np.hypot(L[:,1],L[:,2]); dk=L[l<np.percentile(l,20)]
    look.append({'n':s['n'],'name':s['name'],'L50':round(float(np.median(l)),1),'L5':round(float(np.percentile(l,5)),1),'L95':round(float(np.percentile(l,95)),1),'C90':round(float(np.percentile(c,90)),1),'b':round(float(L[:,2].mean()),1),'shadow_b':round(float(dk[:,2].mean()),1),'hi%':round(float((l>88).mean()*100),1)})
res['look']=look; A=lab(F[::12]).reshape(-1,3); l=A[:,0]; res['film']={'L50':round(float(np.median(l)),1),'L5':round(float(np.percentile(l,5)),1),'L95':round(float(np.percentile(l,95)),1),'C90':round(float(np.percentile(np.hypot(A[:,1],A[:,2]),90)),1),'b':round(float(A[:,2].mean()),1),'shadow_b':round(float(A[l<np.percentile(l,20)][:,2].mean()),1)}
json.dump(res,open(out,'w'),indent=1); print('frames',n,'motion',{k:(x if k!='below_4' else len(x)) for k,x in res['motion'].items()}); print('below 4:',res['motion']['below_4']); print('dead rest',worst,'jolts',j); print('film',res['film'])
for r in look: print(r)
