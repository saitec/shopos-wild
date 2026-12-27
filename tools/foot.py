# the footer links, shared by the front page (r9.py) and every sub-page (shell.py)
# three paper tabs: each opens a page when you press it and fans out the rest when you point at it. site/foot.js runs them.
import os as _os
_PUB=_os.environ.get('PUBLIC')
_DRAWERS=[
 ('poke','Poke around','experiments.html',[('theory.html','Why'),('hyperbrand.html','The Hyperbrand'),('lab.html','The lab'),('warehouse.html','The Warehouse'),('experiments.html','Experiments'),('more.html','Tell me more')]),
 ('work','The work','stories.html',[('stories.html','Stories'),('culture.html','Culture'),('build.html','Build with us'),('tasting.html','Book a tasting')]),
 ('hi','Say hi','mailto:hi@shopos.ai',[('mailto:hi@shopos.ai','hi@shopos.ai'),('https://www.instagram.com/shop.os.ai','Instagram'),('https://x.com/shoposai','X'),('https://www.linkedin.com/company/shopos-ai','LinkedIn')]),
]
def _drawer(k,label,go,links):
    n=len(links)
    # slips fly up in a crooked stack: each gets a nudge sideways and a tilt
    X=[-.35,.5,-.55,.3,-.45,.55];R=[-5,4,-3,6,-4,3]
    lis=''.join(f'<li style="--i:{i};--x:{X[i%6]};--r:{R[i%6]}"><a href="{h}">{t}</a></li>' for i,(h,t) in enumerate(links))
    return (f'<div class="drawer d-{k}"><a class="tab" href="{go}">'
            f'<span>{label}</span></a><ul class="fan" id="fan-{k}">{lis}</ul></div>')
FOOT=('<nav class="drawers" aria-label="More ShopOS">'+''.join(_drawer(*d) for d in _DRAWERS)
      +'</nav>')
