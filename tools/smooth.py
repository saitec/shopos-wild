# how smooth the scroll is: real wheel steps through a whole page on the machine's own graphics chip. tools/smooth.py page...  Runs twice: the first pass includes the graphics chip compiling each effect once, which browsers then keep
import sys,glob,os
from playwright.sync_api import sync_playwright
X=glob.glob(os.path.expanduser('~/Library/Caches/ms-playwright/chromium_headless_shell-1259/*/chrome-headless-shell'))[0]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path=X,args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--use-angle=metal','--enable-gpu'])
    for pg in sys.argv[1:] or ['index.html']:
        g=b.new_page(viewport={'width':1440,'height':900});g.goto('http://localhost:4627/'+pg);g.wait_for_timeout(3500)
        for go in (1,2):
          print(pg,"pass",go,g.evaluate("""async()=>{document.documentElement.style.scrollBehavior='auto';const c=document.createElement('canvas').getContext('webgl2'),e=c&&c.getExtension('WEBGL_debug_renderer_info');const T=[];let y=0,l=performance.now();const H=document.documentElement.scrollHeight-innerHeight;while(y<H){y+=28;scrollTo(0,y);await new Promise(requestAnimationFrame);const n=performance.now();T.push([n-l,y]);l=n}
        const s=T.map(t=>t[0]).sort((a,b)=>a-b),n=s.length;return {gpu:e&&c.getParameter(e.UNMASKED_RENDERER_WEBGL),frames:n,middle:+s[n>>1].toFixed(1),p95:+s[n*.95|0].toFixed(1),p99:+s[n*.99|0].toFixed(1),over34:s.filter(x=>x>34).length,worst:T.sort((a,b)=>b[0]-a[0]).slice(0,8).map(t=>[Math.round(t[0]),t[1]])}}"""))
        g.close()
    b.close()
