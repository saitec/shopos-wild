# load weight and speed on a slowed-down connection (9 Mbit, 60 ms, 4x slower CPU): tools/speed.py page...
import sys,glob,os
from playwright.sync_api import sync_playwright
X=glob.glob(os.path.expanduser('~/Library/Caches/ms-playwright/chromium_headless_shell-1259/*/chrome-headless-shell'))[0]
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-angle=swiftshader','--enable-unsafe-swiftshader'],executable_path=X)
    for pg in sys.argv[1:] or ['index.html']:
        c=b.new_context(viewport={'width':1440,'height':900});g=c.new_page();cdp=c.new_cdp_session(g);R=[];U={}
        cdp.on('Network.responseReceived',lambda e:U.__setitem__(e['requestId'],e['response']['url'].split('4627/')[-1]));cdp.on('Network.loadingFinished',lambda e:R.append((e['encodedDataLength'],U.get(e['requestId'],'?'))))
        cdp.send('Network.enable');cdp.send('Network.emulateNetworkConditions',{'offline':False,'latency':60,'downloadThroughput':9e6/8,'uploadThroughput':3e6/8});cdp.send('Emulation.setCPUThrottlingRate',{'rate':4})
        g.add_init_script("window.__l=0;window.__cls=0;window.__long=[];new PerformanceObserver(l=>l.getEntries().forEach(e=>{window.__l=e.startTime;window.__le=(e.element?.className||e.element?.tagName)+' '+(e.url||'')})).observe({type:'largest-contentful-paint',buffered:true});new PerformanceObserver(l=>l.getEntries().forEach(e=>{if(!e.hadRecentInput)window.__cls+=e.value})).observe({type:'layout-shift',buffered:true});new PerformanceObserver(l=>l.getEntries().forEach(e=>window.__long.push(Math.round(e.duration)))).observe({type:'longtask',buffered:true})")
        g.goto('http://localhost:4627/'+pg);g.wait_for_timeout(6000)
        print(pg,g.evaluate("(()=>{const n=performance.getEntriesByType('navigation')[0],f=performance.getEntriesByName('first-contentful-paint')[0];return 'first paint '+Math.round(f?.startTime)+'ms, biggest '+Math.round(window.__l)+'ms ('+window.__le+'), ready '+Math.round(n.domContentLoadedEventEnd)+'ms, loaded '+Math.round(n.loadEventEnd)+'ms, shift '+window.__cls.toFixed(3)+', long tasks '+window.__long})()"),'| files',len(R),'KB',round(sum(r[0] for r in R)/1024))
        for n,u in sorted(R,reverse=True)[:14]: print('   ',round(n/1024),u)
        c.close()
