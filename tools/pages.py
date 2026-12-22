# full look at any page, scrolled for real, one shot per screen: tools/pages.py W H theme out.jpg cols page[#from-to in screens, step]
import sys,glob,os,io
from playwright.sync_api import sync_playwright
from PIL import Image
X=glob.glob(os.path.expanduser('~/Library/Caches/ms-playwright/chromium_headless_shell-1259/*/chrome-headless-shell'))[0]
W,H,th,out,cols=int(sys.argv[1]),int(sys.argv[2]),sys.argv[3],sys.argv[4],int(sys.argv[5])
with sync_playwright() as p:
    b=p.chromium.launch(executable_path=X,args=['--use-angle=swiftshader','--enable-unsafe-swiftshader']);S=[]
    for a in sys.argv[6:]:
        pg,_,r=a.partition('@');g=b.new_page(viewport={'width':W,'height':H},color_scheme=th);g.on('pageerror',lambda e:print('ERR',pg,e));g.on('response',lambda r:r.status>=400 and print(r.status,r.url));g.on('console',lambda m:m.type=='error' and print('CON',m.text))
        g.goto('http://localhost:4627/'+pg);g.wait_for_timeout(2600);g.evaluate("document.documentElement.style.scrollBehavior='auto'");T=g.evaluate('document.documentElement.scrollHeight')
        f,t,s=map(float,r.split(',')) if r else (0,(T-H)/H,.5);y=f
        while y<=t+.01:
            g.evaluate(f'scrollTo(0,{y*H})');g.wait_for_timeout(900);S.append(Image.open(io.BytesIO(g.screenshot())).convert('RGB'));y+=s
        print(pg,'screens',round(T/H,1),'over',g.evaluate('document.documentElement.scrollWidth-innerWidth'));g.close()
    w=1900//cols;h=w*H//W;I=Image.new('RGB',(w*cols,h*-(-len(S)//cols)));[I.paste(s.resize((w,h)),(i%cols*w,i//cols*h)) for i,s in enumerate(S)];I.save('shots/'+out,quality=84);b.close()
