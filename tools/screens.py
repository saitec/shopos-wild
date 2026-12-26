# the still pictures: showcase/pages.jpg, phones.jpg, night.jpg and single screens for the design system
import glob,os,io
from PIL import Image
from playwright.sync_api import sync_playwright
X=glob.glob(os.path.expanduser('~/Library/Caches/ms-playwright/chromium_headless_shell-1259/*/chrome-headless-shell'))[0]
GO="([q,f])=>{document.documentElement.style.scrollBehavior='auto';const e=document.querySelector(q);let y=0;for(const x of document.querySelectorAll('main .sheet')){if(x===e)break;y+=x.offsetHeight}scrollTo(0,y+Math.max(0,e.offsetHeight-innerHeight)*f)}"
A=[('index.html','#hello',0),('index.html','#dead',0),('index.html','#story',.62),('index.html','#taste',.45),('index.html','#rollup',1),('index.html','#studios',.35),('index.html','#grow',.74),('index.html','#brands',.6),('index.html','#cases',1),('index.html','#show',.17),('stories.html','.st-hero',0),('stories.html','.st-list',.25),('case-derby.html','.st-top',0),('case-redchief.html','.st-top',0),('case-cosmix.html','.long',.12),('more.html','.runway',0),('more.html','.striker',0),('more.html','.telly',0),('culture.html','.petri',0),('culture.html','.lab',0),('culture.html','.label',0)]
PH=[('index.html','#hello',0),('index.html','#story',.62),('index.html','#rollup',1),('stories.html','.st-hero',0),('case-shein.html','.st-top',0),('more.html','.ring',0),('culture.html','.label',0)]
def take(b,L,W,H,th,k=1):
    g=b.new_page(viewport={'width':W,'height':H},color_scheme=th,device_scale_factor=k);R=[];at=None
    for p,q,f in L:
        if p!=at: g.goto('http://localhost:4627/'+p);g.wait_for_timeout(6500);at=p
        g.evaluate(GO,[q,f]);g.wait_for_timeout(2300);R.append(Image.open(io.BytesIO(g.screenshot())).convert('RGB'))
    g.close();return R
def sheet(I,cols,w,out,gap=14,bg='#fffdf8'):
    h=round(w*I[0].height/I[0].width);O=Image.new('RGB',(cols*(w+gap)+gap,-(-len(I)//cols)*(h+gap)+gap),bg)
    for i,m in enumerate(I): O.paste(m.resize((w,h),Image.LANCZOS),(gap+i%cols*(w+gap),gap+i//cols*(h+gap)))
    O.save('showcase/'+out,quality=86,optimize=True);print(out,O.size,os.path.getsize('showcase/'+out)//1024,'KB')
with sync_playwright() as p:
    b=p.chromium.launch(executable_path=X,args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--use-angle=metal','--enable-gpu']);D=take(b,A,1440,900,'light');sheet(D,3,720,'pages.jpg');N=take(b,A,1440,900,'dark');sheet(N,3,720,'night.jpg')
    M=take(b,PH,390,844,'light',2)+take(b,PH,390,844,'dark',2);sheet(M,7,300,'phones.jpg');b.close()
