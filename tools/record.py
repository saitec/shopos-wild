# films of the site, frame by frame, so they are smooth whatever the machine. usage: record.py name W H page theme "steps" [fps]
# steps: 600 = scroll 600px in a second's worth of frames | w20 = wait 20 frames | !css = click it | >.sel@.5 = scroll to half way through it, easing | h.sel = point at it
import glob,os,subprocess,sys,time,math
from playwright.sync_api import sync_playwright
X=glob.glob(os.path.expanduser('~/Library/Caches/ms-playwright/chromium_headless_shell-1259/*/chrome-headless-shell'))[0]
name,W,H,page,th,steps=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),sys.argv[4],sys.argv[5],sys.argv[6].split();FPS=int(sys.argv[7]) if len(sys.argv)>7 else 30;D=1000/FPS
CLOCK="(()=>{let t=performance.now(),q=[],id=0;const T0=Date.now()-t;performance.now=()=>t;Date.now=()=>T0+t;window.requestAnimationFrame=f=>{q.push([++id,f]);return id};window.cancelAnimationFrame=i=>{q=q.filter(x=>x[0]!==i)};window.__tick=d=>{t+=d;const r=q;q=[];r.forEach(x=>{try{x[1](t)}catch(e){console.error(e)}})}})()"
out=f'showcase/{name}.mp4';ff=subprocess.Popen(['ffmpeg','-v','error','-y','-f','image2pipe','-framerate',str(FPS),'-c:v','mjpeg','-i','-','-c:v','libx264','-crf','20','-preset','slow','-pix_fmt','yuv420p','-movflags','+faststart',out],stdin=subprocess.PIPE)
with sync_playwright() as p:
    b=p.chromium.launch(executable_path=X,args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--use-angle=metal','--enable-gpu','--ignore-gpu-blocklist']);g=b.new_page(viewport={'width':W,'height':H},color_scheme=th,has_touch=W<700,is_mobile=W<700,device_scale_factor=2 if W<700 else 1);g.on('pageerror',lambda e:print('ERR',e))
    g.goto('http://localhost:4627/'+page);g.wait_for_timeout(2500);g.evaluate("document.documentElement.style.scrollBehavior='auto'");g.evaluate("(async()=>{for(const i of document.images){i.loading='eager'}await Promise.all([...document.images].map(i=>i.decode().catch(()=>0)))})()")
    c=g.context.new_cdp_session(g);c.send('Animation.enable');g.evaluate(CLOCK);n=0;last=time.time();rate=.2;y=g.evaluate('scrollY');say=time.time()
    def frame():
        global n,last,rate
        g.evaluate('d=>__tick(d)',D);ff.stdin.write(g.screenshot(type='jpeg',quality=93));n+=1
        now=time.time();rate=rate*.7+.3*min(1,D/1000/(now-last));last=now
        if n%5==0: c.send('Animation.setPlaybackRate',{'playbackRate':rate});g.evaluate("r=>document.querySelectorAll('video').forEach(v=>{v.playbackRate=Math.max(.07,r)})",rate)
    for s in steps:
        if s[0]=='w': [frame() for _ in range(int(s[1:]))]
        elif s[0]=='!': g.evaluate("s=>document.querySelector(s).click()",s[1:])
        elif s[0]=='h': g.hover(s[1:]) if s[1:] else g.mouse.move(W/2,H*.6)
        elif s[0]=='>':
            q,_,k=s[1:].partition(':');q,_,f=q.partition('@');k=int(k or 45);a=g.evaluate('scrollY')
            z=g.evaluate("([q,f])=>{const e=document.querySelector(q);let y=0;for(const x of document.querySelectorAll('main .sheet')){if(x===e)break;y+=x.offsetHeight}return y+Math.max(0,e.offsetHeight-innerHeight)*f}",[q,float(f or 0)])
            for i in range(1,k+1): u=i/k;u=u*u*(3-2*u);g.evaluate('y=>scrollTo(0,y)',a+(z-a)*u);frame()
            y=z
        else:
            y=g.evaluate('scrollY');k=int(s)
            for _ in range(FPS): y+=k/FPS;g.evaluate('y=>scrollTo(0,y)',y);frame()
    b.close()
ff.stdin.close();ff.wait();print(name,n,'frames',round(n/FPS,1),'s',os.path.getsize(out)//1024,'KB',round(time.time()-say),'s to make')
