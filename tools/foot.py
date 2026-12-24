# the footer links, shared by the front page (r9.py) and every sub-page (shell.py)
# four paper tabs: three fan out their links, the fourth throws you somewhere random. site/foot.js runs them.
import os as _os
_PUB=_os.environ.get('PUBLIC')
_DRAWERS=[
 ('poke','Poke around',[('theory.html','Why'),('lab.html','The lab'),('memory.html','Brand Memory&trade;'),('experiments.html','Experiments'),('more.html','Tell me more')]),
 ('work','The work',[('stories.html','Stories'),('culture.html','Culture'),('build.html','Build with us'),('tasting.html','Book a tasting')]),
 ('hi','Say hi',[('mailto:hi@shopos.ai','hi@shopos.ai'),('https://www.instagram.com/shop.os.ai','Instagram'),('https://x.com/shoposai','X'),('https://www.linkedin.com/company/shopos-ai','LinkedIn')]),
]
_LOST=['theory.html','lab.html','memory.html','experiments.html','more.html','stories.html','culture.html','build.html','tasting.html','index.html']
def _drawer(k,label,links):
    n=len(links)
    # slips fly up in a crooked stack: each gets a nudge sideways and a tilt
    X=[-.35,.5,-.55,.3,-.45,.55];R=[-5,4,-3,6,-4,3]
    lis=''.join(f'<li style="--i:{i};--x:{X[i%6]};--r:{R[i%6]}"><a href="{h}">{t}</a></li>' for i,(h,t) in enumerate(links))
    return (f'<div class="drawer d-{k}"><button class="tab" type="button" aria-expanded="false" aria-controls="fan-{k}">'
            f'<span>{label}</span></button><ul class="fan" id="fan-{k}">{lis}</ul></div>')
FOOT=('<nav class="drawers" aria-label="More ShopOS">'+''.join(_drawer(*d) for d in _DRAWERS)
      +f'<div class="drawer d-lost"><button class="tab lost" type="button" data-pages="{" ".join(_LOST)}"><span>Get lost</span></button></div></nav>')
