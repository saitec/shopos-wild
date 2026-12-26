# draws the scribbled ShopOS logo shown on hover: three frames side by side, hatched by hand inside the real letters
import glob,math,random,os,cv2,numpy as np
from playwright.sync_api import sync_playwright
exe=glob.glob(os.path.expanduser('~/Library/Caches/ms-playwright/chromium_headless_shell-1259/*/chrome-headless-shell'))[0]
svg=open('site/img/shopos-wordmark-black.svg').read()
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-angle=swiftshader','--enable-unsafe-swiftshader'],executable_path=exe);g=b.new_page(viewport={'width':1116,'height':261});g.set_content('<style>*{margin:0}svg{display:block;width:1116px;height:261px}</style>'+svg);png=g.screenshot();b.close()
m=(cv2.imdecode(np.frombuffer(png,'uint8'),0)<128).astype('uint8');k,L,st,_=cv2.connectedComponentsWithStats(m)
def frame(f):
    R=random.Random(f*7+3);out=[]
    for j in range(1,k):
        if st[j,4]<60: continue
        comp=(L==j).astype('uint8');cs,_=cv2.findContours(comp,cv2.RETR_CCOMP,cv2.CHAIN_APPROX_NONE)
        for c in cs: # the edge, gone over by an unsteady hand
            c=c[:,0,:].astype(float);n=len(c)
            if n<50: continue
            q=[c[int(i)%n]+(R.gauss(0,2.1),R.gauss(0,2.1)) for i in np.arange(0,n+12,11)];out.append((q,5))
        ang=math.radians(54+[0,16,-9,12,-14,20,-6,9][j%8]+R.uniform(-4,4));d=np.array([math.cos(ang),-math.sin(ang)]);nrm=np.array([math.sin(ang),math.cos(ang)]);ys,xs=np.nonzero(comp);pr=xs*nrm[0]+ys*nrm[1];al=xs*d[0]+ys*d[1]
        run=[];flip=False;s=pr.min()+4;live=None
        while s<pr.max()-1: # zigzag, one long stroke per run of ink
            t=np.arange(al.min(),al.max(),1.);X=(s*nrm[0]+t*d[0]).round().astype(int);Y=(s*nrm[1]+t*d[1]).round().astype(int);ok=(X>=0)&(X<1116)&(Y>=0)&(Y<261);v=np.zeros(len(t),bool);v[ok]=comp[Y[ok],X[ok]]>0
            e=np.flatnonzero(np.diff(np.r_[0,v.astype(int),0]));seg=[(t[a],t[min(z,len(t)-1)]) for a,z in zip(e[::2],e[1::2]) if z-a>7]
            run.append([(np.array(nrm)*(s+R.uniform(-4,3))+d*(a-R.uniform(-3,9)),np.array(nrm)*(s+R.uniform(1,9))+d*(z+R.uniform(-3,11))) for a,z in seg]);s+=R.uniform(11,19)
        lines=[] # chain neighbouring strokes into zigzags
        for row in run:
            nl=[]
            for a,z in row:
                best=None
                for ln in lines:
                    e=ln[-1];dd=min(np.hypot(*(e-a)),np.hypot(*(e-z)))
                    if dd<34 and (best is None or dd<best[0]): best=(dd,ln)
                if best: ln=best[1];lines=[x for x in lines if x is not ln];ln+=[a,z] if np.hypot(*(ln[-1]-a))<np.hypot(*(ln[-1]-z)) else [z,a];nl.append(ln)
                else: nl.append([a,z] if R.random()<.5 else [z,a])
            out+=[(x,7.5) for x in lines];lines=nl
        out+=[(x,7.5) for x in lines]
    return ''.join(f'<path stroke-width="{w}" d="M'+'L'.join(f'{x+f*1116:.0f} {y:.0f}' for x,y in q)+'"/>' for q,w in out)
B=''.join(frame(f) for f in range(3))
for n,c in (('black','#0b0b0c'),('white','#fff')): open(f'site/img/scribble-{n}.svg','w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 3348 261" fill="none" stroke="{c}" stroke-linecap="round" stroke-linejoin="round">{B}</svg>')
print(len(B))

# each frame gets a 16-unit margin, so no pen stroke is cut at the edge (style.css sets the matching inset)
import re as _r
for n in ('black','white'):
    p=f'site/img/scribble-{n}.svg';s=open(p).read()
    if 'viewBox="0 0 3348 261"' in s:
        def mv(m):
            f=min(2,int(sum(map(int,(v:=_r.findall(r'[ML](-?\d+) ',m[2]))))/len(v))//1116);return f'<path transform="translate({f*32+16} 16)" {m[1]}d="{m[2]}"/>'
        s=_r.sub(r'<path ([^>]*?)d="([^"]+)"/>',mv,s).replace('viewBox="0 0 3348 261"','viewBox="0 0 3444 293"');open(p,'w').write(s)
