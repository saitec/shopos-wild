# the parts every page but the front one shares: head, menu, the lamp hand, the footer, the scripts
import re
src=open('tools/r9.py').read();exec(src[:src.index("book='<ul")])
exec(open('tools/foot.py').read())
# a poster: one big word behind, one cutout, one word on a torn strip in front, one card. cls: l (card on the left), wide, edge, wave
def two(t,over=3.3): # on phones a long poster line stacks in two, broken where the halves are closest in width
    if '|' in t or ' ' not in t or w(t)<over: return t
    W=t.split(' ');k=min(range(1,len(W)),key=lambda i:max(w(' '.join(W[:i])),w(' '.join(W[i:]))));return ' '.join(W[:k])+'|'+' '.join(W[k:])
def big(g,up,pic,alt,lo,say,cls='',how=('wave','stretch'),strip='',anchor='',first=False,extra=''):
    up=two(up);lo=two(lo,4.6);a=F(up,'up',boil=True,k=how[0]);b=F(lo,'lo '+strip,True,True,how[1])
    if first: a=a.replace('data-k','data-now data-k');b=b.replace('data-k','data-now data-k')
    t='h1' if first else 'h2';im=I(pic,alt,'pp-pic','fetchpriority="high"' if first else 'loading="lazy"')
    return f'''<section class="sheet pp {cls}" style="--g:var(--{g})"{f' id="{anchor}"' if anchor else ''}><div class="stage">
  <{t}>{a} {b}</{t}>
  {im}
  <div class="tell">{say}</div>{extra}
</div></section>
'''
# the last sheet of a page: a question, two buttons, somebody leaning in
def fin(g,h1,h2,btns,pic,alt,cls='',extra='',anchor='end'):
    b=''.join(f'<a class="btn{" pale" if i else ""}" href="{u}"{x}>{t}</a>' for i,(t,u,x) in enumerate((*q,'')[:3] for q in btns))
    return f'''<section class="sheet last has {cls}" style="--g:var(--{g})" id="{anchor}"><div class="stage">
  <h2>{F(two(h1),k='drop')}{(' '+F(two(h2,4.6),'',True,True,'stretch')) if h2 else ''}</h2>
  <div class="btns">{b}</div>{extra}
  {I(pic,alt,'fin-pic')}
</div></section>'''
def page(name,title,desc,body,cls='',pre='',extra='',search='',book=False,js=()):
    nav='<a href="theory.html">Why</a><a href="hyperbrand.html">The Hyperbrand</a><a href="lab.html">The lab</a><a href="stories.html">Work</a><a href="build.html">Build with us</a><a href="tasting.html">Book a tasting</a>'
    here=f'<a href="{name}.html"';nav=nav.replace(here,here+' aria-current="page"')
    S=''.join(f'<script defer src="{n}.js"></script>\n' for n in ['kit','type','tear']+(['book'] if book else [])+list(js)+['foot','sub'])
    H=f'''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>{title}</title>
{f'<meta name="claude:search" content="{search}">' if search else ''}
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="description" content="{desc}">
<link rel="icon" href="img/shopos-mark-black.svg" type="image/svg+xml">
<link rel="preload" href="fonts/wiggle-bold.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="fonts/brightons.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="img/tex/cotton.webp" as="image">
{pre}<link rel="stylesheet" href="style.css"><link rel="stylesheet" href="sub.css">
<script>try{{var t=localStorage.getItem('shopos-lamp');if(t)document.documentElement.dataset.theme=t}}catch(e){{}}</script>
</head>
<body class="sub {cls}">
<a class="skip" href="#main">Skip to the page</a>
<header class="top"><a class="logo" href="index.html" aria-label="ShopOS, back to the front page"><span class="wordmark" role="img" aria-label="ShopOS"></span></a><nav aria-label="Main">{nav}</nav></header>
<main id="main">
{body}
</main>
<footer class="sheet foot-sheet">
  <p class="motto bye-line" data-k="wave">Keeping the internet alive and tasty.</p>
  <a href="index.html" aria-label="ShopOS, back to the front page"><span class="wordmark floor"></span></a>
  {FOOT}
</footer>
<aside class="maker" id="maker" data-s="off" data-mode="wave" aria-label="Lights"><span class="hand-tag" id="handTag" aria-hidden="true">hi.</span><button class="maker-hand" id="makerBtn" type="button" aria-label="Switch the lights"><img class="h-wave" src="img/hand-wave.webp" width="778" height="1141" alt=""><img class="h-bulb" loading="lazy" src="img/hand-bulb.webp" width="672" height="1192" alt=""></button></aside>
{S}</body>
</html>
'''
    H=re.sub(r'\n\n+','\n',H);open(f'site/{name}.html','w').write(H);print(name,len(H),'dashes',H.count('—'))
