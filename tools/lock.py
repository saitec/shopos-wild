# the case studies hold still, the button opens the page, and the way back lands on the same case
import glob,os
from playwright.sync_api import sync_playwright
X=glob.glob(os.path.expanduser('~/Library/Caches/ms-playwright/chromium_headless_shell-1259/*/chrome-headless-shell'))[0]
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-angle=swiftshader','--enable-unsafe-swiftshader'],executable_path=X)
    for W,H in((1440,900),(390,844)):
        g=b.new_page(viewport={'width':W,'height':H});g.on('pageerror',lambda e:print('ERR',e))
        for cid in('cosmix','oddgiraffe','myavni'):
            g.goto(f'http://localhost:4627/index.html#case-{cid}');g.wait_for_timeout(1800);r=g.locator(f'[data-case={cid}]');x=round(r.bounding_box()['x'])
            g.mouse.move(W/2,H/2);g.mouse.wheel(0,60);g.wait_for_timeout(1300);x2=round(r.bounding_box()['x'])
            r.locator('.read').click();g.wait_for_timeout(700);u=g.url.split('/')[-1];g.go_back();g.wait_for_timeout(1500);print(W,cid,'opens at',x,'after a nudge',x2,'button ->',u,'back at',round(g.locator(f'[data-case={cid}]').bounding_box()['x']))
        g.goto('http://localhost:4627/case-petsy.html');g.wait_for_timeout(800)
        if W>900: g.click('header nav a:has-text("Work")');g.wait_for_timeout(2500);print('Work ->',g.url.split('/')[-1])
        g.goto('http://localhost:4627/case-petsy.html');g.wait_for_timeout(5200);t=g.evaluate("getComputedStyle(document.body).backgroundColor+document.documentElement.dataset.theme");g.click('#makerBtn');g.wait_for_timeout(400);print('lamp',t,'->',g.evaluate('document.documentElement.dataset.theme'))
        g.goto('http://localhost:4627/tasting.html');g.wait_for_timeout(1500);g.fill('#mail','nope');g.click('#order button');print('bad email:',g.inner_text('.err'));g.close()
    b.close()
