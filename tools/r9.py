# round 9: writes site/index.html. F() measures each headline so it fills the width. Then: r9.css is copied to site/style.css
import re,shutil
exec(open('tools/foot.py').read())
from PIL import ImageFont,Image
S=re.search(r'^S="(.*)"',open('tools/fonts.sh').read(),re.M)[1];f=ImageFont.truetype(S+'/wiggle/WiggleWiggle-Bold.otf',1000,layout_engine=ImageFont.Layout.BASIC)
w=lambda t:f.getlength(t.upper())/1000*1.02
def F(t,c='',box=False,boil=False,k=''): # k: how it moves with the scroll, see type.js
    L=t.split('|');pad=.44 if box else 0;one=w(' '.join(L))+pad;ph=max(map(w,L))+pad;b=' '.join(f'<b>{x}</b>' for x in L);b=f'<i>{b}</i>' if box else b
    return f'<span class="fit {c}{" boil" if boil else ""}" style="--em:{one:.2f};--pem:{ph:.2f}"{f' data-k="{k}"' if k else ''}>{b}</span>'
def I(n,alt='',c='',x='loading="lazy"'):
    W,H=Image.open(f'site/img/{n}.webp').size;return f'<img{f" class={chr(34)}{c}{chr(34)}" if c else ""} src="img/{n}.webp" width="{W}" height="{H}" alt="{alt}" {x}>'
clip=lambda n,c,alt='':f'<figure class="clip {c}">{I(n if n.startswith("case") else "sig/"+n,alt)}</figure>'
v1=open('tools/v1.html').read();r7=open('tools/v7.html').read()
march=re.search(r'<ol class="march".*?</ol>',r7,re.S)[0]
march=re.sub(r'<li class="e5">.*?</li>','<li class="e5">'+I('m6')+'<span>v5, with AI</span></li>',march).replace('and the same shopkeeper flying with a jetpack','and an astronaut with his shopping, flying on ten rockets at once')
def real(n,g,up,lo,say,ar,alt): # one film, two versions stacked in it, a torn edge between them (site/real.js)
    if __import__('os').environ.get('PUBLIC')=='1': return ''  # raw footage from the set is not cleared for public builds
    return f'''<section class="sheet real" id="{n}" style="--g:var(--{g});--ar:{ar}"><div class="stage">
  <h2>{F(up,'up',k='slab')} {F(lo,'lo',True,k='tumble')}</h2>
  <div class="real-film"><video muted loop playsinline preload="none" poster="img/real/{n}.webp" src="img/real/{n}.mp4" aria-hidden="true" tabindex="-1"></video><canvas aria-hidden="true"></canvas><span class="real-l a">What we filmed</span><span class="real-l b">What you saw</span><span class="real-tab" aria-hidden="true">Drag the tear</span><input type="range" min="0" max="100" value="50" aria-label="{alt}"></div>
  <p class="say">{say}</p>
</div></section>'''
STUDIOS=[('herd','elephant','An elephant in round glasses and a red turtleneck','https://content-factory-liard.vercel.app/herdunherd','patch-herdunherd','Herd Unherd','Creatives who address the elephant in the room: why can\'t AI do this?'),
('cf','octopus','An octopus with a pencil, a brush, a camera, scissors and a coffee','https://content-factory-liard.vercel.app','patch-content-factory','Content Factory','Code that builds whole pages of short-form content, the kind people learn to trust.'),
('crafeed','cheetah','A cheetah straightening its tie','https://content-factory-liard.vercel.app/crafeed','patch-crafeed','Crafeed','Ads with a reason behind them and a number after them. Better ads, and a lot more of them.'),
('ktlg','peacock','A peacock in glasses with a tape measure','https://katalog-virid.vercel.app','patch-ktlg','KTLG','Shop pictures that get better every week. Every picture learns from the last one.'),
('sloosh','duck','A duck in a raincoat and red boots','https://sloosh.ai','patch-sloosh','Sloosh','It teaches your AI agents some taste. Yours, specifically.'),
('lunch','hare','A hare with huge ears holding a tiffin','','patch-4lunches','4Lunches','Listening exercises that tell you what customers really say about your brand.')]
# the hero's second line: a different wish on every refresh, in this order, starting from sales
WISH=['More sales.','More customers.','More eyeballs.','More dollar,|dollar, dollar.','More repeat|orders.','More full carts.','More five-star|reviews.','More word|of mouth.','More sold out|signs.','More fans.']
def wish(s):
    L=s.split('|');return [L,round(w(' '.join(L))+.44,2),round(max(map(w,L))+.44,2)]
WANTS='(function(){var W='+__import__('json').dumps([wish(s) for s in WISH],separators=(',',':'))+',n;try{n=(+(localStorage.getItem("shopos-wish")||-1)+1)%W.length;localStorage.setItem("shopos-wish",n)}catch(e){n=Math.floor(Math.random()*W.length)}var s=document.querySelector("#hello .lo"),x=W[n];s.style.setProperty("--em",x[1]);s.style.setProperty("--pem",x[2]);s.classList.toggle("two",x[1]>9);s.firstChild.innerHTML=x[0].map(function(b){return"<b>"+b+"</b>"}).join(" ")})()'
def studio(c,pic,alt,url,mark,name,line):
    named=' class="named"' if c in('herd','crafeed') else '';tag=f'a href="{url}"' if url else 'div';end='a' if url else 'div'
    return f'<li class="s-{c}">{I(pic,alt,"beast")}<{tag} class="slab"><h3{named}>{I(mark,"" if named else name,"mark")}{f"<b>{name}</b>" if named else ""}</h3><p>{line}</p></{end}></li>'
book='<ul class="book" id="book">'+''.join(studio(*s) for s in STUDIOS)+f'''<li class="s-new">{I("cast/goose","A goose in a hard hat in front of a half-built studio","beast")}<a class="slab" href="build.html"><h3>Already building something?</h3><p>Let's accelerate it. You keep your P&amp;L and your name. If we're impressed, there's a term sheet in your hands within two weeks of us getting to know you.</p><span class="btn">Build with us</span></a></li></ul>'''
maker=re.search(r'<aside class="maker".*?</aside>',r7,re.S)[0];hot=r7[r7.index('<script type="module">'):]
motto='<span class="sr">Keeping the internet alive and tasty.</span><span aria-hidden="true">Keeping <span class="flick">the internet</span> alive and tasty.</span>'
# the mix and match book: three strips of pages on one wire. mix.js turns them
MIX='<div class="mix" id="mix"><p class="dub" role="status"><span>This one is called</span> <b>Eleminster</b></p>'+''.join(f'<button type="button" class="strip s{i}" aria-label="Change the {n}"></button>' for i,n in enumerate(('head','middle','legs')))+'<i class="wire" aria-hidden="true"></i></div>'
def poster(c,up,pic,lo,rest,i=''): return f'''<section class="sheet poster {c}"{f' id="{i}"' if i else ''}><div class="stage">
  <h2>{up} {lo}</h2>
  {pic}
  {rest}
</div></section>'''
NAMES=''.join(f'<li>{n[0]}</li>' for n in __import__('json').loads(open('site/logos.js').read()[len('window.LOGOS='):-2])).replace('&','&amp;')
HOW=dict(cosmix='drop',dressfolk='roll',oddgiraffe='sprout',necesera='wave',derby='tumble',myavni='swing')
CASES=[('pea','A pea pod with huge arms lifting a barbell made of two scoops of plant protein','cosmix','Cosmix','7x','Shopify revenue grew 7x.','green','l'),
('camel','A camel wearing a silk saree and marigolds','dressfolk','Dressfolk','3x','Festive ads returned 3x.','pink','r'),
('giraffe','A giraffe in a cardigan balancing a tower of notebooks','oddgiraffe','Odd Giraffe','120%','Revenue grew 120%.','sky','l'),
('sloth','A sloth in satin pyjamas on a beanbag','necesera','NeceSera','2x','Revenue grew 2x, and each order cost less to win.','lilac','r'),
('denim','A horse in a full denim suit with a clover behind its ear','derby','Derby Jeans','114%','Return on ads rose 114%.','yellow','l'),
('polar','A polar bear hugging a hot water bottle','myavni','My Avni','40%','Retention rose 40%.','red','r')]
LG=dict(cosmix=('cosmix.svg',160,30),dressfolk=('dressfolk.webp',),oddgiraffe=('odd-giraffe.webp',),necesera=('necesera.webp',),derby=('derby-jeans.webp',),myavni=('my-avni.webp',))
def logo(cid,name):
    f=LG[cid];W,H=f[1:] if len(f)>1 else Image.open('site/img/logos/'+f[0]).size;k=min(1,(W/H/3.4)**.5 if W/H<3.4 else 1)
    return f'<img class="client" src="img/logos/{f[0]}" width="{W}" height="{H}" alt="{name}" style="--lk:{k:.2f}">'
panels=''.join(f'''<li class="panel {side}" data-case="{cid}" style="--g:var(--{g})"><article>
      <p class="num">{F(n,k=HOW[cid])}</p>
      <div class="tale"><p class="cs">Case study {i} of 6</p><h3>{logo(cid,name)}</h3><p>{what}</p><a class="btn read" href="case-{cid}.html" aria-label="Read the case study: {name}">Read the case study</a></div>
      {I("cast/"+pic,alt,"star "+pic)}
      {clip("case-"+cid,"proof","")}
    </article></li>
    ''' for i,(pic,alt,cid,name,n,what,g,side) in enumerate(CASES,1))
# the first panel says what the next six are: a trophy, a headline and a slip for each
opener=f'''<li class="panel meet" style="--g:var(--black)"><article>
      <h3 class="m-top">{F("Case|studies.",k="slab")}</h3>
      {I("cast/trophy","A gold trophy","cup")}
      <p class="m-lo">{F("Meet the|survivors.","",True,True,k="stretch")}</p>
      <ol class="menu-slips">{"".join(f'<li style="--c:var(--{g})"><button type="button" aria-label="Go to case study {i}: {name}"><span>{name}</span><b>{n}</b></button></li>' for i,(_p,_a,_c,name,n,_w,g,_s) in enumerate(CASES,1))}</ol>
    </article></li>
    '''
paper=f'<p class="k-say">Brands get stiff.<br>Scissors help.</p><p class="pa">{F("Time to")}</p><p class="pb">{F("cut loose.")}</p>'
html=f'''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>ShopOS: keeping the internet alive and tasty</title>
<meta name="claude:search" content="The ShopOS website as a paper-cutout scroll story. Forty identical ads wake up, a loaf of identical bread goes into a toaster and comes out alive, a grandmother rolls up a football stitched from the studios' own logos, one paper shop with jetpacks rides an exponential curve filled with emoji, six case studies introduce themselves, then march past as creatures, scissors cut the page in half, and a waiter takes your email under a silver cloche.">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="description" content="Keeping the internet alive and tasty. ShopOS is an AI lab that acquires and accelerates creative studios. We strap jetpacks to your brand.">
<link rel="icon" href="img/shopos-mark-black.svg" type="image/svg+xml">
<link rel="preload" href="fonts/wiggle-bold.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="fonts/brightons.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="img/tex/cotton.webp" as="image">
<link rel="preload" href="img/tex/strip1.webp" as="image">
{'<script src="ab.js" data-v="a" data-split></script>' if __import__('os').environ.get('AB') else ''}<link rel="stylesheet" href="style.css">
<script>try{{var t=localStorage.getItem('shopos-lamp');if(t)document.documentElement.dataset.theme=t}}catch(e){{}};if(!location.hash)document.documentElement.classList.add('intro')</script>
</head>
<body>
<a class="skip" href="#dead">Skip to the story</a>
<header class="top">
  <a class="logo" href="#hello" aria-label="ShopOS, back to the top"><span class="wordmark" role="img" aria-label="ShopOS"></span></a>
  <nav aria-label="Main"><a href="theory.html">Why</a><a href="hyperbrand.html">The Hyperbrand</a><a href="lab.html">The lab</a><a href="stories.html">Work</a><a href="build.html">Build with us</a><a href="tasting.html">Book a tasting</a></nav>
</header>
<main>

<div class="stack">
<!-- 1. hello -->
<section class="sheet poster hero" id="hello"><div class="stage">
  <h1>{F('Great|taste.','up',boil=True)} {F('More sales.','lo',True,True)}</h1>
  <script>{WANTS}</script>
  {I('pearl-puffer-gloss','Girl with a Pearl Earring, cut out of paper, wearing a glossy black puffer jacket','pic','fetchpriority="high"')}
  <p class="motto">{motto}</p>
  <div class="say"><p>An AI lab that acquires and accelerates creative studios. <span>We strap jetpacks to your brand.</span></p><a class="btn" href="tasting.html">Come in for a tasting</a></div>
</div></section>

<!-- 2. where everything is going -->
{poster('d1',F('Dead|Internet','up'),I('deadpc','An old beige computer lying in a small coffin with lilies','pic'),F('Theory.','lo',True),'<p class="say">In 2021, a forum post said the web was mostly bots talking to bots. Everyone laughed. Scrolled lately?</p>'+clip('lowquality','c1','A wall of video thumbnails with the words: enter low quality title here for maximum engagement')+clip('hopescroll','c2','A person at a desk under the word hopescrolling'),'dead')}

<!-- 3. the wall: every ad the same, then every one alive -->
<section class="sheet pin story" id="story" data-pin style="--len:4.4"><div class="stage">
  <h2 class="tl bk" data-s="-1" data-e=".27">{F('Now every|brand')}</h2>
  <p class="tl fr" data-s="-1" data-e=".25">{F('has the|same tools.','',True)}</p>
  <h2 class="tl bk" data-s=".3" data-e=".475">{F('The middle|is where')}</h2>
  <p class="tl fr" data-s=".33" data-e=".475">{F('brands|go to die.','',True)}</p>
  <p class="tl note tag" data-s=".4" data-e=".475">Cause of death: beige.</p>
  <h2 class="tl bk ask" data-s=".555" data-e=".7">{F('But what if|the internet was')}</h2>
  <h2 class="tl bk big" data-s=".7" data-e="2">{F('alive?')}</h2>
  <p class="tl fr tasty" data-s=".82" data-e="2">{F('And tasty?','',True)}</p>
  <p class="tl note tst-say" data-s=".86" data-e="2" role="status">Go on. Press the lever.</p>
  <div class="tst"><img class="tst-a" src="img/toast/toaster.webp" width="1400" height="817" alt="A chrome toaster. Its dial goes from bland to weird" loading="lazy"><img class="tst-hot" src="img/toast/hot.webp" width="760" height="61" alt="" loading="lazy">
    <div class="tst-in"><img class="tst-pal" src="img/alivepc.webp" width="822" height="1200" alt="The dead computer, alive again, dancing in red clogs on top of the toaster" loading="lazy"></div>
    <img class="tst-f" src="img/toast/front.webp" width="1400" height="714" alt="" loading="lazy"><img class="tst-knob" src="img/toast/knob.webp" width="190" height="190" alt="" loading="lazy"><button class="tst-lever" type="button" aria-label="Press the toaster lever"><img src="img/toast/lever.webp" width="190" height="80" alt="" loading="lazy"></button></div>
</div></section>
</div>

<!-- 4. what AI still needs -->
<section class="sheet mani" id="needs"><div class="stage">
  <p class="m1">AI can make anything. It can't tell you what's good.</p>
  <h2 class="m2"><span data-k="spread">It still takes</span> <span class="flip" id="flip">{I('hand-adam','','ha')}<b>good humans</b>{I('hand-god','','hg')}</span> <span data-k="scatter">to make something magical.</span></h2>
  {clip('unicorn','k1')}{clip('star','k2')}{clip('train','k3')}{clip('carpets','k4')}{clip('tv','k5')}
</div></section>
<section class="sheet pin some" id="some" data-pin style="--len:2.2"><div class="stage">
  <h2 class="sr">Someone has to laugh at the joke first. Someone has to say "no, weirder." Someone has to bin the other 399.</h2>
  <div class="s-top" aria-hidden="true">{F('Someone|has to')}</div>
  <div class="ends" aria-hidden="true">{clip('dino','grin')}{I('sig/hotdog','','weird')}<div class="bin" id="bin"></div>
    <p class="end">{F('laugh at the|joke first.','',True)}</p><p class="end">{F('say|"no, weirder."','',True)}</p><p class="end">{F('bin the|other 399.','',True)}</p></div>
</div></section>

<!-- 7. how: the ball, the studios, the brand and its agents -->
<section class="sheet pin ball" id="rollup" data-pin style="--len:2"><div class="stage">
  <h2>{F('An AI lab|that','up',boil=True,k='slab')} {F('rolls up|studios.','lo',True,boil=True,k='tumble')}</h2>
  <canvas id="bigball" role="img" aria-label="A rolling ball picking up everything in its way: lamps, cameras, a knight's helmet, a piano accordion, a birthday cake, a whole shop"></canvas>
  {I('gran','A grandmother in a magenta sari and sneakers pushing the ball','gran')}
  <p class="say">The lab makes the studios better. The studios make the lab smarter. The bigger the ball gets, the more talent lands on your brand.</p>
</div></section>

<section class="sheet studios" id="studios"><div class="stage">
  <h2>{F("The studios own",k='swing')} {F("how you|get there.",k='tumble')}</h2>
  <p class="say">Each one keeps its name, its people and its odd habits. You brief it once.</p>
  {book}
</div></section>

<section class="sheet pin grow" id="grow" data-pin style="--len:2"><div class="stage">
  <h2>{F('A brand is an','up',k='wave')} {F('RL environment','lo',boil=True,k='sprout')}</h2>
  <p class="crew"><span class="sr">With tens, hundreds, or thousands of agents working on it.</span><span aria-hidden="true">with <b id="crew">tens</b> of agents working on it. They try things, see what sells, and learn.</span><a class="mem" href="warehouse.html">The Warehouse keeps what they learn. <u>Next brief never starts from zero.</u></a></p>
  <div class="brand" id="brand">{I('jetpack','A little paper shop with jetpacks, riding a growth curve')}</div>
  <canvas id="pile" aria-hidden="true"></canvas>
  <svg id="curve" aria-hidden="true" preserveAspectRatio="none"><path/><polyline/></svg>
</div></section>

<!-- 8. the outcome -->
<div class="stack" id="outcome">
{poster('p0',F('The outcome','up'),I('till','An old brass cash register with its drawer open','pic'),F('is on us.','lo',True),'<p class="say">Agencies sell hours. Software sells logins. You wanted sales. If the number doesn\'t move, it was only pretty. <a class="btn" href="more.html">Tell me more</a></p>')}

<!-- 9. the brands -->
<section class="sheet brands" id="brands"><div class="stage">
  <canvas class="tags" id="tags" aria-hidden="true"></canvas><ul class="sr" aria-label="Brands we have worked with">{NAMES}</ul>
  <h2 id="keep" data-k="scatter">Over 100 brands at the table.</h2>
</div></section>
</div>

<!-- 9b. a real one: the shoot, and what it became -->
{real('palace','lilac','The palace was','a green sheet.','Fizzy Goblet needed a palace. We had one sofa and a very green wall. <a href="stories.html">See more work</a>','686/412','Slide between the green screen shoot and the finished Fizzy Goblet film')}

<!-- 10. case studies -->
<section class="sheet pin cases" id="cases" data-pin style="--len:1.25"><div class="stage">
  <p class="because">Because it's</p>
  <h2>{F('survival of',k='drop')} {F('the tastiest.','',True,True,k='stretch')}</h2>
  {march}
</div></section>
<section class="sheet pin show" id="show" data-pin style="--len:5.2" aria-label="Case studies"><div class="stage">
  <ol class="track" id="track">{opener}{panels}<li class="panel turn" style="--g:var(--orange)"><article>
      <h3>{F("Who's",k='swing')} {F("next?",boil=True)}</h3>
      <div class="pitch"><p>We work with select brands whose ambition is as crazy as ours. <a href="stories.html">Read all the stories.</a></p><p class="btns"><a class="btn" href="tasting.html">Do this for my brand</a></p></div>
      {MIX}
    </article></li></ol>
</div></section>

<!-- 11. cut loose: one sheet of paper, one pair of scissors -->
<section class="sheet pin cut" id="cut" data-pin style="--len:2.2"><div class="stage">
  <h2 class="sr">Time to cut loose.</h2>
  <div class="film">
    <button class="hole" id="reelBtn" type="button" aria-label="Pause the film"><video id="reel" muted loop playsinline preload="none" poster="img/reel.webp"><source src="img/reel.mp4" type="video/mp4"></video></button>
    <canvas class="tl" id="tl" tabindex="0" role="slider" aria-label="Film timeline" aria-valuemin="0" aria-valuemax="19" aria-valuenow="0"></canvas>
    {I('sig/dogcam','A black dog holding a camcorder with a helping hand','dogcam')}
  </div>
  <div class="half hl" aria-hidden="true"><div class="face">{paper}</div><i class="fold"></i></div>
  <div class="half hr" aria-hidden="true"><div class="face">{paper}</div><i class="fold"></i></div>
  {I('hand-cut','','snip')}
</div></section>

<!-- 12. come in: the email goes on the tray -->
<section class="sheet hi" id="hi"><div class="stage">
  <h2>{F('Come in,|join us','',boil=True,k='drop')} {F('for a|tasting.','',boil=True,k='roll')}</h2>
  {I('ducreux','Joseph Ducreux in a big hat, laughing and pointing at you','host')}
  <form class="ask order" id="order" novalidate>
    <label for="mail2">Leave your email on the tray.</label>
    <input id="mail2" name="email" type="email" autocomplete="email" autocapitalize="none" spellcheck="false" placeholder="you@brand.com">
    <button class="btn" type="submit">Book my tasting</button>
    <p class="err" role="status"></p>
    <p class="free">It's free. You'll hear, kindly, what's bland.</p>
    <p class="or">or say hi on <a id="wa" href="mailto:hi@shopos.ai">WhatsApp</a>, <a id="im" href="mailto:hi@shopos.ai">iMessage</a> or <a href="mailto:hi@shopos.ai">hi@shopos.ai</a></p>
  </form>
  <div class="tray" id="tray" aria-hidden="true">{I('cast/plate')}<p class="card" id="card"><span>you@brand.com</span></p>{I('cast/lid','','lid')}</div>
</div></section>
</main>

<footer class="sheet foot-sheet" id="bye">
  <div class="yard" id="yard" aria-hidden="true"></div>
  <p class="motto bye-line">{motto}</p>
  <span class="wordmark floor" id="floor" role="img" aria-label="ShopOS"></span>
  {FOOT}
</footer>

{maker}
<script defer src="kit.js"></script>
<script defer src="type.js"></script>
<script defer src="tear.js"></script>
<script defer src="reel.js"></script>
<script defer src="yard.js"></script>
<script defer src="logos.js"></script>
<script defer src="wall.js"></script>
<script defer src="graph.js"></script>
<script defer src="ball.js"></script>
<script defer src="book.js"></script>
<script defer src="mix.js"></script>
<script defer src="toast.js"></script>
<script defer src="real.js"></script>
<script defer src="foot.js"></script>
<script defer src="app.js"></script>
{hot}'''
open('site/index.html','w').write(html);shutil.copy('tools/r9.css','site/style.css') if __import__('os').path.exists('tools/r9.css') else 0;print(len(html),html.count('—'))
