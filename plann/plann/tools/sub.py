import sys,json
def sub(p, pairs):
    s=open(p,encoding='utf8').read()
    for a,b in pairs:
        n=s.count(a)
        if n!=1: print('!!',p.split('/')[-1],n,'x',a[:80])
        s=s.replace(a,b)
    open(p,'w',encoding='utf8',newline='\n').write(s)
