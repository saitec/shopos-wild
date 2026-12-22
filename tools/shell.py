# the parts every page but the front one shares: head, menu, the lamp hand, the footer, the scripts
import re
src=open('tools/r9.py').read();exec(src[:src.index("book='<ul")])
def page(name,title,desc,body,cls='',pre='',extra='',search='',book=False,js=()):
    nav='<a href="theory.html">Why</a><a href="stories.html">Work</a><a href="index.html#studios">Studios</a><a href="tasting.html">Book a tasting</a>'
    here=f'<a href="{name}.html"';nav=nav.replace(here,here+' aria-current="page"')
    S=''.join(f'<script defer src="{n}.js"></script>\n' for n in ['kit','type','tear']+(['book'] if book else [])+list(js)+['sub'])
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
  <ul class="links"><li><a href="theory.html">Why</a></li><li><a href="more.html">Tell me more</a></li><li><a href="stories.html">Stories</a></li><li><a href="culture.html">Culture</a></li><li><a href="https://www.instagram.com/shop.os.ai">Instagram</a></li><li><a href="https://x.com/shoposai">X</a></li><li><a href="https://www.linkedin.com/company/shopos-ai">LinkedIn</a></li><li><a href="mailto:hi@shopos.ai">hi@shopos.ai</a></li></ul>
</footer>
<aside class="maker" id="maker" data-s="off" data-mode="wave" aria-label="Lights"><span class="hand-tag" id="handTag" aria-hidden="true">hi.</span><button class="maker-hand" id="makerBtn" type="button" aria-label="Switch the lights"><img class="h-wave" src="img/hand-wave.webp" width="778" height="1141" alt=""><img class="h-bulb" loading="lazy" src="img/hand-bulb.webp" width="672" height="1192" alt=""></button></aside>
{S}</body>
</html>
'''
    H=re.sub(r'\n\n+','\n',H);open(f'site/{name}.html','w').write(H);print(name,len(H),'dashes',H.count('—'))
