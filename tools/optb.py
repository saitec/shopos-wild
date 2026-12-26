# Option B of the front page, third cut: one statue, one brief, one win. Writes site/b.html (b.css and b.js are edited by hand)
# run: uv run -q --python 3.12 --with pillow python tools/optb.py
import os,json
src=open('tools/r9.py').read();exec(src[:src.index("STUDIOS=[")].split("v1=open")[0])
from PIL import Image
def P(n,alt='',c='',x='loading="lazy"'):
    W,H=Image.open(f'site/img/{n}.webp').size;return f'<img class="{c}" src="img/{n}.webp" width="{W}" height="{H}" alt="{alt}" {x} draggable="false">'
def H(*lines,tag='h2',sr=None):  # a headline: each line is (words, extra class). Letters pop up one after another
    out=[];k=0
    for t,c in lines:
        em=round(w(t)+(.5 if 'st' in c.split() else .06)+(.5 if 'gap' in c else 0),3);L=''
        for word in t.split(' '):
            L+='<span class="wd">'+''.join(f'<i style="--k:{k+j}">{ch}</i>' for j,ch in enumerate(word))+'</span> ';k+=len(word)
        out.append(f'<span class="ln {c}" style="--em:{em}"><span class="in">{L.strip()}</span></span>')
    return f'<{tag}><span class="sr">{sr or " ".join(t for t,_ in lines)}</span><span aria-hidden="true">{"".join(out)}</span></{tag}>'
def scene(i,n,body,back=''): return (f'<div class="sc bk" data-n="{n}" id="{i}B">{back}</div>' if back else '')+f'<section class="sc fr" data-n="{n}" id="{i}">{body}</section>\n'
LOGOS=json.loads(open('site/logos.js').read()[len('window.LOGOS='):].rstrip().rstrip(';'));LW,LH=Image.open('site/img/logos.webp').size
def lg(n,x,y,ww,hh):
    k=min(92/ww,54/hh);return f'<li><i style="width:{ww*k:.1f}px;height:{hh*k:.1f}px;background-position:-{x*k:.1f}px -{y*k:.1f}px;background-size:{LW*k:.1f}px" role="img" aria-label="{n.replace("&","&amp;")}"></i></li>'
LG=[lg(*l) for l in LOGOS];T3=-(-len(LG)//3)
def row(r): t=''.join(LG[r*T3:(r+1)*T3]);return f'<div class="run r{r}"><ul class="logos">{t}</ul><ul class="logos" aria-hidden="true">{t}</ul></div>'
logos=''.join(row(r) for r in range(3))
import random
def ragged(seed,n=64,amp=30): # a torn top edge as a clip-path. The white one sits a little higher than the coloured one
    R=random.Random(seed);y=[R.random()*amp for _ in range(n+1)];q=lambda o:','.join(f'{i/n*100:.2f}% {v+o:.1f}px' for i,v in enumerate(y));a,b=q(0),q(7);y=y[:23];n=22;c,d=q(0),q(6);e=',100% 100%,0 100%)';return f'--ta:polygon({a}{e};--tb:polygon({b}{e};--tc:polygon({c}{e};--td:polygon({d}{e}'

# fifteen vendors: name, line, line once you have typed your brand ({b}), bird, and which way the bird looks
BIRDS=[('The ad agency','Could you resend the brief?','Could you resend the {b} brief?','jac1','l'),('The photographer','What brief?','','lahore','l'),('The reels person','Vertical or horizontal?','','magpie','r'),('The editor','final_FINAL_v9 attached.','','tumb','r'),('The media buyer','We need more creatives.','','modena','r'),
('The copywriter','Love it. Quick question.','','scan','l'),('The retoucher','Whose file is this?','','nun','r'),('The stylist','I was told beige.','','saint','l'),('The influencer desk','She is in Goa till Monday.','','jac2','l'),('The research firm','Please find attached 87 slides.','','king','r'),
('The listings team','Wrong size. Again.','','hya','l'),('The brand studio','That is not our blue.','That is not {b} blue.','pout2','l'),('The sound guy','There is sound?','','sky','r'),('The printer','It is already printed.','','helmet','r'),('The freelancer','New phone, who is this?','','sera','r')]
fly=''.join(P(f'b/fly-{k}','','f') for k in (1,2,3))
flock=''.join(f'<li class="{d}" data-i="{i}"><button type="button" tabindex="-1" aria-label="Shoo {n[0].lower()+n[1:]}">{P("b/pig-"+p,"","bird")}<span class="fl">{fly}</span></button><p><b>{n}</b><q data-q="{q}" data-b="{b}">{q}</q><em>Invoice {i+1:02d}</em></p></li>' for i,(n,q,b,p,d) in enumerate(BIRDS))
ARMS=[('brief',-1,0),('bulb',1,0),('camera',-1,1),('shoe',1,1),('clapper',-1,2),('movie',1,2),('till',-1,3),('horn',1,3),('phones',-1,4),('ear',1,4)]
arms=''.join(f'<span class="arm" data-s="{s}" data-p="{p}">{P("b/arm-"+n)}{'<b class="done">DONE.</b>' if n=='brief' else ''}</span>' for n,s,p in ARMS)
fin=''.join(f'<span class="arm" data-i="{i}">{P("b/arm-"+n)}</span>' for i,(n,s,p) in enumerate(ARMS))
JOBS=[('IDEAS','yellow'),('PRODUCT PHOTOS','green'),('SHORT FILMS','pink'),('ADS, AND RUNNING THEM','red'),('CUSTOMER RESEARCH','cobalt')]
SAY=['The brief goes in. Bulbs come out.','Your shoe. Its best side.','Short enough to finish.','They ring the till.','Yes, that is an ear in boots.']
jobs=''.join(f'<li class="{c}" data-p="{i}" style="--em:{w(t)+.5:.3f}"><button type="button" data-say="{SAY[i]}">{t}</button></li>' for i,(t,c) in enumerate(JOBS))
R=random.Random(12)
def slips(n): # the gag under the lists: a pile of invoices against one
    if n==1: return '<ol class="slips" aria-hidden="true"><li><b>Your invoice</b>The only one you get.</li></ol>'
    return '<ol class="slips" aria-hidden="true">'+''.join(f'<li style="--x:{(i%5)*18+R.random()*9:.0f}%;--y:{(i//5)*22+R.random()*14:.0f}%;--r:{R.random()*34-17:.0f}deg;--i:{i}"><b>Invoice {i+1:02d}</b></li>' for i in range(n))+'</ol>'
PEST='<div class="pest" id="pest" aria-hidden="true">'+P('b/pig-tumb')+'</div>'
def led(c,h,rows,n): return f'<div class="led {c}">'+H((h,'st'),tag='h3')+'<ul>'+''.join(f'<li>{a}</li>' for a in rows)+'</ul>'+slips(n)+'</div>'
ledger=led('was','BEFORE.',['Everyone needs the brief.','Everyone sends an invoice.','Everyone blames each other.'],15).replace('</div>','<div class="bare" aria-hidden="true">'+P('b/venus')+P('b/pig-modena','','pg')+'</div></div>')+led('now','AFTER.',['You explain it once.','You pay one company.','If it goes wrong, blame us.'],1)
HALL=[('derby','Derby Jeans','Films, catalog and ads','stories/derby-5','A man in a checked shirt and headphones on a yellow set','p1'),('dressfolk','Dressfolk','Festive ads, lookbooks and reels','story-dressfolk','A woman in a blue silk saree on a cane chair','p2'),('vanheusen','Van Heusen','Every little shop got its own ad','stories/vh-cover','A pair of shorts made of film, drying on a clothes line','p3'),('petsy','Petsy','Ads for every kind of pet parent','story-petsy','A billboard with a very good dog on it','p4'),('cosmix','Cosmix','Ads and videos','stories/cosmix-cacao','A green pouch of cacao protein next to a full glass','p5'),('celio','Celio','Catalog, posters and 3D films','stories/celio-paris','A man standing still in front of the Eiffel Tower while Paris rushes past','p6')]
hall=''.join(f'<a class="print {c}" style="--i:{i}" href="case-{s}.html">{P(p,a)}<span><b>{n}</b>{r}</span></a>' for i,(s,n,r,p,a,c) in enumerate(HALL))
film='<div class="real" id="film"><div class="real-film"><video muted loop playsinline preload="none" poster="img/real/palace.webp" src="img/real/palace-b.mp4" aria-hidden="true" tabindex="-1"></video><canvas aria-hidden="true"></canvas><span class="real-l a">What we filmed</span><span class="real-l b">What people saw</span><span class="real-tab" aria-hidden="true">'+P('b/arm-tear')+'<b class="t0"><i>Drag me</i></b><b class="t1"><i>Good grip</i></b></span><input type="range" min="0" max="100" value="50" aria-label="Slide between the green screen and the finished palace"></div></div>'
if os.environ.get('PUBLIC')=='1': # raw footage from the set is not cleared for public builds: a plain green wall stands in for it
    film=film.replace('palace-b.mp4','palace-wall.mp4').replace('palace.webp','palace-wall.webp').replace('What we filmed','The green wall').replace('Slide between the green screen and','Slide between the green wall and')
ASK=['What nearly stopped you?','Who did you show it to?','Why did you pick this one?','Would you buy it again?']
ask=''.join(f'<li style="--i:{i}">{q}</li>' for i,q in enumerate(ASK))
BOOKS=[('Rules','Never say &ldquo;luxurious&rdquo;.'),('Customers','They all buy on payday.'),('Past ads','Dog ad won. Make another.'),('Tests','Price in the headline won.')]
books=''.join(f'<li class="k{i}"><button type="button" aria-expanded="true"><b>{a}</b><span>{b}</span></button></li>' for i,(a,b) in enumerate(BOOKS))
WINS=[('cosmix','Cosmix','7x','Shopify sales grew','Sell plant protein.'),('dressfolk','Dressfolk','3x','Every festive ad rupee brought back','Sell sarees before Diwali.'),('oddgiraffe','Odd Giraffe','120%','Revenue grew','Sell very funny notebooks.'),('necesera','NeceSera','2x','Revenue grew','Grow without discounts.'),('derby','Derby Jeans','114%','Return on ads rose','More sales, same ad money.'),('myavni','My Avni','40%','Customers coming back rose','Bring customers back.')]
wins=''.join(f'<li class="g{i}"><i class="mate" aria-hidden="true" style="--m:{[3,9,14,20,26,31][i]}"></i><a href="case-{c}.html"><small>The brief: {q}</small><span>{t}</span><b>{v}</b><em>{n}. Read it</em></a></li>' for i,(c,n,v,t,q) in enumerate(WINS))
NAV=[('#ten','What you get'),('stories.html','Work'),('lab.html','The lab'),('#brief','Get a free tasting')]
nav=''.join(f'<a href="{u}">{t}</a>' for u,t in NAV)
TASTE='A tasting is a free look at your website. A person tells you, kindly, what we would fix first.'
html=f"""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>ShopOS | From a brief to a win</title>
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="description" content="We make the photos, films and ads that sell your product. We bring the ideas too. You brief us once.">
<meta name="robots" content="noindex">
<link rel="icon" href="img/shopos-mark-black.svg" type="image/svg+xml">
<link rel="preload" href="fonts/wiggle-bold.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="fonts/brightons.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="img/b/venus.webp" as="image">
<link rel="stylesheet" href="b.css">
</head>
<body>
<a class="skip" href="#brief">Skip to the brief</a>
<header class="top"><a class="logo" href="#top" aria-label="ShopOS, back to the top"><span class="wordmark"></span></a><nav aria-label="Main">{nav}</nav></header>
<main id="top">
<div class="climb" id="climb"><div class="stage" id="stage">
  <div class="world" id="world" aria-hidden="true"></div>
  <div class="her" id="her">
    <div class="ears" id="ears" aria-hidden="true">{P('b/horn1','','hl')}{P('b/horn1','','hr')}</div>
    <div class="arms" id="arms" aria-hidden="true">{arms}</div>{PEST}
    {P('b/venus','The Venus de Milo, who has very good taste and no arms','body','fetchpriority="high"')}
    <label class="badge"><span>Hello, I&rsquo;m</span><input id="brand" type="text" maxlength="40" value="" placeholder="Your brand" autocomplete="off" spellcheck="false" aria-label="Type your brand on her badge"></label><span class="hint" id="hint" aria-hidden="true">Type your brand here.</span>
    <span class="drop" id="drop" aria-hidden="true">{P('b/brief','','','')}<i><span id="weAre">We sell socks.</span><br>We want sales.<br>Please help.</i></span>
  </div>
  {scene('hello',0,'<h1 class="sr">From a brief to a win.</h1><div aria-hidden="true">'+H(('TO A WIN.','st l2'),tag='div')+f'</div><div class="card tell"><p><b class="lead">We make the photos, films and ads that sell your product.</b> We&rsquo;re your agency, your photo studio and your freelancers. You brief us once.</p><p class="btns"><a class="btn" href="#brief">Get a free tasting</a></p><p class="tiny">{TASTE}</p><p class="who">We&rsquo;ve worked with Dressfolk, Cosmix, Van Heusen and over 100 brands.</p></div>','<div aria-hidden="true">'+H(('FROM A BRIEF','l1 gap'),tag='div')+'</div>')}
  {scene('nohands',1,H(('GREAT TASTE.','l1'),('NO HANDS.','st l2'))+'<p class="card">You know what good looks like. You just can&rsquo;t make all of it yourself.</p><ul class="toys" id="toys"><li data-x=".6"><button type="button" aria-label="Hand her a camera">'+P('cast/polaroid')+'</button></li><li data-x=".9"><button type="button" aria-label="Hand her a sneaker">'+P('cast/sneaker')+'</button></li></ul><p class="tag" id="toyTag" role="status">Go on, hand her something.</p>')}
  {scene('vendors',2,H(('SO YOU HIRE','l1'),('EVERYBODY.','st l2'))+'<p class="card">And explain the <span id="told">brief.</span></p>')}
  {scene('ten',3,H(('OR YOU GROW','l1'),('MORE ARMS.','st l2'))+f'<ol class="jobs" id="jobs">{jobs}</ol><p class="card"><b class="lead">We&rsquo;re the arms.</b> We bring the ideas, make the work and run the ads. You keep the taste.</p><span class="jobtip" id="jobSay" role="status"></span>')}
  {scene('ledger',4,'<h2 class="sr">Before and after</h2>'+'<p class="card">The photo and film studios are ours too. You see a plan and a price before any work starts.</p>',ledger)}
  {scene('hall',5,H(('WE MADE','st l1'),('ALL OF THIS.','st l2'))+'<p class="card">Real work for real brands. <a href="#wins">See what sold</a></p>',hall)}
  {scene('palace',6,H(('NO PALACE','l1'),('WAS HARMED.','st l2'))+'<p class="card">Fizzy Goblet wanted a palace. We filmed on a sofa by a green wall and made the rest. Nobody paid palace rent. <a href="stories.html">See more work</a></p>'+film)}
  {scene('horns',7,H(('SOME HANDS','l1'),('JUST LISTEN.','st l2'))+f'<p class="card">We talk to your customers. Their best lines go in your next ad.</p><p class="note"><b>&ldquo;Nice.&rdquo;</b> is not feedback.</p><p class="askt">We ask:</p><ul class="ask" id="ask" aria-label="Things we ask your customers">{ask}</ul>')}
  {scene('room',8,H(('PEOPLE LEAVE.','l1'),('THEIR NOTES STAY.','st l2'))+'<p class="card">We write down what works for your brand, so the next ad starts smarter. <a href="warehouse.html">Look inside the Warehouse</a></p><span class="lend" aria-hidden="true">'+P("b/arm-brief")+'</span>'+f'<ul class="books" id="books">{books}</ul>',f'<div class="walker" id="walker">{P("b/walker","A bronze statue walking off, without a head")}<p>I got a new job. Bye!</p><b class="was-you">Your old marketing person</b></div><div class="lib">{P("b/librarian","A man made entirely of books, painted by Arcimboldo")}<p class="about" aria-hidden="true"><span>All about</span><b id="aboutBrand">Your brand</b></p></div>')}
  {scene('no',9,H(('WE SAY NO.','l1'),('A LOT.','st l2'))+'<div class="pitch" id="pitch"><p id="pitchSay"></p>'+P('cast/corgi','')+'<span class="slap" id="slap" aria-hidden="true">'+P("b/arm-tear")+'</span><b class="stamp" id="stamp"></b><span class="whose" id="whose">Our bad idea</span></div><div class="card"><p>AI helps us try lots of ads. Our people throw out the bad ones. You only see the good one.</p><p class="btns"><button class="btn" type="button" id="lap">Make another ad</button><span id="lapSay" role="status">This is ad 1</span></p></div>',f'<div class="crowd" id="crowd">{P("b/vestals","A Roman crowd, all of them giving the thumbs down")}<p id="crowdSay">All thumbs down.</p></div>')}
  {scene('rockets',10,'<div class="lift">'+H(('THE GOOD ONE','l1'),('GETS ROCKETS.','st l2'))+'<p class="card">We run your ads too. When one sells, we put more money behind it. When one doesn&rsquo;t, we switch it off.</p></div><h2 class="win" id="win"><span class="sr">Win.</span><b aria-hidden="true">W</b><b aria-hidden="true">N</b></h2><p class="card" id="winCard">More people buy. That is the whole job.</p>',f'<div class="moon" id="moon">{P("b/moon2","The moon with a face, from a film made in 1902")}<i class="lid" aria-hidden="true"></i></div>')}
  <div class="rocketdog" id="dog"><button type="button" id="dogGo" aria-label="Launch the dog">{P('b/one','','rk')}{P('b/flame','','fl')}{P('cast/corgi','','cg')}</button></div>
  <ol class="flock" id="flock" aria-label="All the vendors">{flock}</ol>
  {scene('wins',11,H(('THESE BRIEFS','l1'),('GOT A WIN.','st l2'))+f'<ol class="flags" id="flags">{wins}</ol>'+P('aldrin','An astronaut standing on the moon','man')+'<a class="own" href="#brief"><b id="ownBrand">Your brand</b><span>Get a tasting</span></a>')}
  <canvas class="swarm" id="swarm" role="img" aria-label="A crowd of small animals in outfits. They are the AI agents"></canvas>
</div></div>
<section class="ride" style="{ragged(9)}"><h2 class="sm">Look who else landed here.</h2>{logos}</section>
<section class="land" id="brief" style="{ragged(4)}">
  {H(('SO. WHAT IS','l1'),('THE BRIEF?','st l2'))}
  <p class="under">Fill this in. We look at your website and tell you, kindly, what we would fix first. That is the tasting, and it is free.</p>
  <form class="paper" id="form">
    <p>Hi ShopOS. We&rsquo;re <input name="brand" id="fBrand" aria-label="Your brand" placeholder="your brand" maxlength="60"> and we sell <span class="nw"><input name="sell" aria-label="What you sell" placeholder="say, nice socks" maxlength="60">.</span> You can see us at <span class="nw"><input name="site" aria-label="Your website" placeholder="your website" maxlength="80" inputmode="url" autocapitalize="off" spellcheck="false">.</span></p>
    <p>We&rsquo;d like <select name="want" aria-label="What you would like"><option>more sales</option><option>better product photos</option><option>reels people finish</option><option>ads that work</option><option>to know what customers think</option><option>all of the above</option></select> and, please, <span class="nw">no more <select name="no" aria-label="What you are tired of"><option>beige</option><option>resending the brief</option><option>decks with 87 slides</option><option>final_FINAL_v9</option><option>&ldquo;just checking in&rdquo;</option></select>.</span></p>
    <p class="btns"><button class="btn" type="submit">Send my brief</button><button class="btn pale" type="button" id="copy">Copy it instead</button></p>
    <p class="small" id="formSay" role="status">Opens an email to hi@shopos.ai, already written. Just press send.</p>
  </form>
  <ol class="next" aria-label="What happens next"><li>A person writes back, not a bot.</li><li>Like it? You get a plan and a price before any work starts.</li><li>Not for you? Keep the notes.</li></ol>
  <div class="loop" id="loop">{H(('GREAT TASTE.','l1'),('NOW WITH HANDS.','st l2'),tag='h2')}</div>
  <div class="her end" id="end"><div class="arms" id="fin" aria-hidden="true">{fin}</div>{P('b/venus','','body')}<div class="badge" aria-hidden="true"><span>Hello, I&rsquo;m</span><b id="endBrand">Your brand</b></div><div class="cup" aria-hidden="true">{P('cast/trophy','')}<b id="cupBrand">Your brand</b></div><button class="btn home" type="button" id="home">Take my poster home</button></div>
</section>
</main>
<footer><p>Keeping the internet alive and tasty.</p><nav aria-label="More ShopOS"><a href="stories.html">Work</a><a href="lab.html">The lab</a><a href="warehouse.html">The Warehouse</a><a href="experiments.html">Experiments</a><a href="build.html">Build with us</a><a href="culture.html">Culture</a><a href="mailto:hi@shopos.ai">Say hi</a></nav></footer>
<script defer src="ab.js" data-v="b"></script>
<script defer src="real.js"></script>
<script defer src="b.js"></script>
</body>
</html>
"""
base=os.environ.get('LINKS')  # the shared preview has only this page: its links go to the live site
if base:
    import re;html=re.sub(r'href="([a-z-]+\.html)"',lambda m:f'href="{base}{m[1].replace("warehouse","memory")}" target="_blank" rel="noopener"',html)
open(os.environ.get('OUT','site/b.html'),'w').write(html);print('b.html',len(html),'long dashes',html.count('\u2014'))
