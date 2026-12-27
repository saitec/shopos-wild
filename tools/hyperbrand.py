# writes site/hyperbrand.html: an essay you play. A small cat runs through eight levels, picks up six powers and ends up enormous.
# Between the levels sit the chapters. The words are in tools/hyper/words.py, looks in site/hyper.css, behaviour in site/hyper.js
# run: PUBLIC=1 python3 tools/hyperbrand.py
import random,math
s=open('tools/optb.py').read();exec(s[:s.index("LOGOS=json")])  # P picture, H headline
exec(open('tools/hyper/words.py').read())
def torn(seed,n=72,amp=26): # ragged along the top and the bottom, as two clip-paths: white lip, then the colour
    R=random.Random(seed);t=[R.random()*amp for _ in range(n+1)];b=[R.random()*amp for _ in range(n+1)]
    def q(t,b,o,m): return 'polygon('+','.join(f'{i/m*100:.2f}% {v+o:.1f}px' for i,v in enumerate(t))+','+','.join(f'{i/m*100:.2f}% calc(100% - {v+o:.1f}px)' for i,v in reversed(list(enumerate(b))))+')'
    return f'--ta:{q(t,b,0,n)};--tb:{q(t,b,6,n)};--tc:{q(t[:25],b[:25],0,24)};--td:{q(t[:25],b[:25],5,24)}'
def ground(seed,n=60,amp=22):
    R=random.Random(seed);return 'polygon('+','.join(f'{i/n*100:.2f}% {R.random()*amp:.1f}px' for i in range(n+1))+',100% 100%,0 100%)'
def at(x,body,c='',st='',y=None): return f'<div class="at {c}" data-x="{x}" style="--x:{x};{st}">{body}</div>'
def hl(x,*lines,c='',st='',tag='p'): return at(x,H(*lines,tag=tag),'hl '+c+(' first' if x==.35 else ''),st)
def box(x,big,text,c='yellow'): return at(x,f'<div class="pop" style="--c:var(--{c})"><b>{big}</b><p>{text}</p></div><div class="crate">{P("hyper/box")}</div>','box')
def coins(*xs): return ''.join(at(x,P('hyper/coin'),'coin',f'--up:{u}') for x,u in xs)
CAT='<div class="cat" aria-hidden="true"><i></i></div>'
def level(i,n,sky,dirt,strip='',pin='',cat=CAT,label=''):
    d=f'<div class="dirt"><i class="lip" style="clip-path:{ground(n*7+1)}"></i><i style="clip-path:{ground(n*7+1)}"></i></div>' if dirt else ''
    return f'<section class="lev" id="{i}" data-n="{n}" aria-label="{label}" style="--air:var(--g-{sky});--dirt:var(--g-{dirt or sky})"><div class="pin">{d}<div class="strip">{strip}</div>{cat}{pin}</div></section>\n'
def read(i,seed,body,c=''): return f'<section class="read {c}" id="{i}" style="{torn(seed)}">{body}</section>\n'
def col(t): return f'<div class="col">{t}</div>'
def h2(t): return f'<h2 class="big">{t}</h2>'
def slip(t,c='yellow'): return f'<span class="in" style="--s:var(--{c})">{t}</span>'

# ---------- the levels ----------
L0=level('start',0,'yellow','red',
 hl(.32,('HYPER','l1'),('BRAND.','st l2'),c='title',tag='h1')
 +at(.32,'<p>One small cat. Six power-ups. A thesis on how brands, marketing teams and studios get built from now on.</p><p class="btns"><button class="btn" type="button" id="go">Run</button><a class="btn pale" href="#what">Just read it</a></p>','card open')
 +hl(3.0,('SMALL HERO','l1'),('EATS MUSHROOM.','st l2'))+at(4.35,P('hyper/mush','A pink mushroom with a bite taken out of it'),'thing','--h:.3',)
 +hl(5.55,('NOBODY WANTS','l1'),('THE MUSHROOM.','st l2'))
 +hl(8.05,('THEY WANT TO BE','l1'),('THE BIG CAT.','st l2'))+coins((1.9,.2),(2.15,.26),(2.4,.2)),label='A small cat eats a mushroom and grows')
L1=level('lev1',1,'pink','yellow',
 hl(.35,('EVERYBODY GOT','l1'),('THE SAME MUSHROOM.','st l2'),tag='h2')
 +''.join(at(.55+i*.42,P('hyper/mush'),'thing',f'--h:{h}') for i,h in enumerate((.1,.13,.09,.12)))
 +box(3.2,'$0.88 to $0.14','What a million tokens cost, on average, from January to November 2026.')+box(4.6,'19% to 79%','The share of tokens used by agents on that same marketplace, in eleven months.','sky')
 +hl(5.8,('THEN THEY GREW','l1'),('VERY DIFFERENTLY.','st l2'))
 +''.join(at(x,P('hyper/bite')+f'<span class="tagx"><b>{v}x</b> {m}</span>','bar',f'--v:{v}') for x,v,m in ((8.3,2,'Sept 2025'),(8.95,3,'Jan 2026'),(9.7,4.9,'May'),(10.85,8.1,'Nov')))
 +at(8.05,'<p>How much more the heaviest companies got out of the tools per person, against typical ones.</p>','card open note')+coins((3.75,.3),(3.9,.36),(4.05,.3)),label='Level 1. Cheap AI for everybody')
MSG=['Make them laugh so hard they call their mum.','Make them laugh. Mention mums.','Make it fun for families.','Fun, but on brand.','A nice picture of a family.','10% off.']
L2=level('lev2',2,'kraft','orange',
 hl(.35,('SOME ARE TOO LONG','l1'),('TO TURN ROUND.','st l2'),tag='h2')
 +at(2.6,P('hyper/dog','A very long sausage dog in a pinstripe suit, with six pairs of polished shoes and five ties')+''.join(f'<span class="brief" style="--i:{i}" data-i="{i}">{m}</span>' for i,m in enumerate(MSG)),'dog')
 +hl(6.4,('THE IDEA WENT IN','l1'),('ONE END.','st l2')),label='Level 2. A brief gets passed along a very long dog')
L3=level('lev3',3,'lilac','green',
 hl(.35,("WHAT'S INSIDE",'l1'),('THE CAT?','st l2'),tag='h2')
 +''.join(at(2.5+i*1.25,P(p,al),'thing power',f'--h:{h}',)+at(2.5+i*1.25,f'<b>{n}</b><p>{t}</p>','what',f'--c:var(--{c})') for i,((k,p,al,n,t),h,c) in enumerate(zip(POWERS,(.36,.33,.36,.2,.24,.34),('yellow','pink','orange','sky','red','paper')))),label='Level 3. Six power-ups')
LAP=[('MAKE','Agents make forty. They read the memory first.'),('MARK','A judge that didn’t make them throws out thirty-four.'),('SHIP','Six go out, inside limits set in code.'),('WATCH','People stop, or they don’t. That’s the truth.'),('REMEMBER','The lesson goes into the memory, so next time starts higher.')]
rim=''.join(f'<li data-i="{i}" style="--px:{50+59*math.sin(i*2*math.pi/5):.1f}%;--py:{50-57*math.cos(i*2*math.pi/5):.1f}%">{a_}</li>' for i,(a_,_) in enumerate(LAP))
L4=level('lev4',4,'orange',None,pin='<div class="side">'+H(('THEN IT GOES','l1'),('ROUND.','st l2'))+'<div class="card open"><p id="lapSay"></p><p class="lap">Lap <b id="lapN">1</b>. Lessons in the memory: <b id="lapK">0</b></p></div></div>'
 +f'<div class="wheel" id="wheel"><div class="spin">{P("hyper/wheel","A big plywood exercise wheel")}</div>{CAT}<ol aria-hidden="true">{rim}</ol></div>',cat='',label='Level 4. The cat runs in a wheel with five stops')
L5=level('lev5',5,'black','red',
 hl(.35,('GIVE A CAT','l1'),('A RED DOT.','st l2'),tag='h2')+hl(3.3,("IT'LL CHASE IT",'l1'),('OFF THE BALCONY.','st l2'))
 +hl(6.2,('SO WHO','l1'),('BELLS THE CAT?','st l2'),st='--top:11')
 +at(8.3,P('hyper/bell','The cat, fully grown, sitting down with an enormous brass bell round its neck'),'thing giant','--h:.58'),pin='<i class="dot" id="dot" aria-hidden="true"></i>',label='Level 5. Who bells the cat?')
def clock(i,face): return f'<svg viewBox="-110 -110 220 220" class="clock" style="--c:var(--{face})" aria-hidden="true"><path class="rim" d="'+'M'+' L'.join(f'{(104+random.Random(i*50+k).random()*5)*math.cos(k*math.pi/16):.1f} {(104+random.Random(i*50+k).random()*5)*math.sin(k*math.pi/16):.1f}' for k in range(32))+'Z"/><circle r="92" class="face"/>'+''.join(f'<rect x="-4" y="-86" width="8" height="{20 if k%3==0 else 11}" transform="rotate({k*30})"/>' for k in range(12))+f'<path class="hr" d="M-7 12 L-5 -46 L5 -46 L7 12Z"/><path class="mn" d="M-5 16 L-3 -76 L3 -76 L5 16Z"/><circle r="9"/></svg>'
L6=level('lev6',6,'green','kraft',
 hl(.35,('THREE CLOCKS','l1'),('ARE TICKING.','st l2'),tag='h2')
 +''.join(at(2.75+i*1.4,clock(i,f)+f'<div class="what" style="--c:var(--paper)"><b>{n}</b><p>{q}</p></div>','tick',f'--sp:{sp}') for i,((n,q,sp,_),f) in enumerate(zip(CLOCKS,('red','yellow','sky')))),label='Level 6. Three clocks at three speeds')
L7=level('lev7',7,'sky',None,pin='<div class="side">'+H(('KEEP WHAT','l1'),('FLOATS.','st l2'))+'<div class="card open"><p>Each new model lifts the water. Whatever it can do by itself goes under.</p><p class="btns"><button class="btn" type="button" id="tide">Release a new model</button></p></div></div>'
 +f'<div class="pile" id="pile">{P("hyper/hoard","The cat asleep on a heap of coins, letters, a key, a crown and a red telephone, with one eye open")}<ul class="fl">'+''.join(f'<li>{x}</li>' for x in FLOAT)+'</ul><ul class="sk">'+''.join(f'<li>{x}</li>' for x in SINK)+f'</ul></div><div class="sea" id="sea" aria-hidden="true"><i class="lip" style="clip-path:{ground(91,40,34)}"></i><i style="clip-path:{ground(91,40,34)}"></i></div>',cat='',label='Level 7. What floats when the next model arrives')
L8=level('lev8',8,'red','yellow',
 hl(.35,('LAST LEVEL.','l1'),('YOURS.','st l2'),tag='h2')
 +at(3.6,'<div class="flag" id="flag"><b class="yb">your brand</b></div>'+P('hyper/pole','A scratching post as tall as a flagpole'),'pole')+coins((1.7,.34),(1.95,.42),(2.2,.48),(2.45,.52)),label='Level 8. Your flag goes up')

# ---------- the chapters ----------
CH=[('what','What a Hyperbrand is'),('mushroom','The same mushroom'),('long','Too long to turn'),('inside','Inside the cat'),('loops','Nine loops you can steal'),('bell','Who bells the cat'),('clocks','Three clocks'),('floats','What floats'),('yours','Build yours')]
R0=read('what',1,h2('A BRAND THAT GETS BETTER EVERY TIME IT DOES ANYTHING.')+f'<p class="def">{DEF}</p>'+col(INTRO)
 +col('<h3>One white shirt, one week.</h3><p>Here’s a made-up one, so you can watch it turn.</p>')+'<ol class="week">'+''.join(f'<li><b>{d}</b><p>{x}</p></li>' for d,x in WEEK)+'</ol>'
 +'<div class="cmp"><div class="hd"><span></span><b>The brand you know</b><b>A Hyperbrand</b></div>'+''.join(f'<div><h3>{q}</h3><p>{x}</p><p>{y}</p></div>' for q,x,y in COMPARE)+'</div>'
 +'<ol class="three">'+''.join(f'<li style="--c:var(--{c})"><b>{n}</b><p>{t}</p></li>' for (n,t),c in zip([(('1','2','3')[i],t) for i,(_,t) in enumerate(PARTS_OF)],('sky','orange','green')))+'</ol>'
 +col('<h3>Are you one already?</h3><p>Three questions. Three honest yeses and you can skip to the end.</p>')+'<ol class="audit">'+''.join(f'<li>{x}</li>' for x in TEST)+'</ol>'
 +col('<p>The rest of this page takes that apart, level by level. The first two say why now. The middle ones are technical and show who is doing it. The last ones are about control, timing and what to do on Monday.</p>')
 +'<nav class="toc" aria-label="Levels"><ol>'+''.join(f'<li><a href="#{i}">{t}</a></li>' for i,t in CH[1:])+'</ol></nav>')
gap=[('Sept 2025',2),('Jan 2026',3),('May 2026',4.9),('Nov 2026',8.1)]
R1=read('mushroom',2,h2('THE MUSHROOM IS CHEAP. EVERYONE ATE ONE.')+col(C1+C1B))
R2=read('long',3,h2('EVERY PAIR OF HANDS KEEPS A LITTLE BIT.')+col(C2)
 +'<div class="toy" id="relay"><p class="q"><label for="desks">Desks the idea passes through</label><input type="range" id="desks" min="1" max="20" value="6"></p><div class="melt" aria-hidden="true"><b id="melt">MAKE THEM LAUGH</b></div><p class="ans" role="status"><b id="deskOut">53%</b> <span id="deskSay"></span></p></div>'
 +col(C2B)+'<div class="toy turns" id="turns"><div class="pick" role="group" aria-label="How often the brand learns">'+''.join(f'<button type="button" data-n="{n}" aria-pressed="{"true" if n==52 else "false"}">{t}</button>' for t,n in (('Every quarter',4),('Every month',12),('Every week',52),('Every working day',250)))+'</div><svg id="curve" viewBox="0 0 900 380" role="img" aria-label="A line that climbs faster the more often the brand learns"></svg><p class="ans" role="status"><b id="turnOut"></b> <span id="turnSay"></span></p></div>'
 +col(C2C))
mach=''.join(f'<button type="button" data-i="{i}" aria-pressed="{"true" if i==0 else "false"}" style="--c:var(--{c})"><b>{n}</b><span>{q}</span></button>' for i,((n,q,_),c) in enumerate(zip(MACHINE,('yellow','pink','red','kraft','sky','green'))))
R3=read('inside',4,h2('FOUR THINGS STAY YOURS. SIX THINGS GET BUILT.')+col(C3)
 +'<ol class="core">'+''.join(f'<li style="--c:var(--{c})"><h3>{t}</h3><p>{b}</p></li>' for (t,b),c in zip(CORE,('red','yellow','pink','green')))+'</ol>'+col(C3B)
 +'<div class="tech">'+''.join(f'<article style="--c:var(--{c})"><figure>{P(p)}</figure><div><h3>{t}</h3>{b}</div></article>' for (t,p,b),c in zip(TECH,('yellow','pink','orange','sky','red','lilac')))+'</div>'
 +col(C3C)+f'<div class="mach" id="mach"><div class="ringx">{mach}</div><p class="ans" role="status" id="machSay">{MACHINE[0][2]}</p></div><script type="application/json" id="machD">{json.dumps([m[2] for m in MACHINE],ensure_ascii=False)}</script>'
 +col(C3D)+'<ol class="code">'+''.join(f'<li><b>{v}</b><span>{t}</span></li>' for v,t in CODE)+'</ol>'+col(C3E))
def ring(st,num): return '<div class="ring"><svg viewBox="0 0 400 400" aria-hidden="true"><circle cx="200" cy="200" r="150"/><path d="M200 34 l22 16 -22 16z M366 200 l-16 22 -16 -22z M200 366 l-22 -16 22 -16z M34 200 l16 -22 16 22z"/></svg><b class="num">'+num+'</b><ol>'+''.join(f'<li class="n{i}">{x}</li>' for i,x in enumerate(st))+'</ol></div>'
def loop(i,l): n,co,c,ch,st,j,tr,pe,num,m,steal,src=l;return f'<article class="lp c-{c}" style="--air:var(--g-{c});{torn(40+i)}"><div class="lw">{ring(st,num)}<div class="lt"><h3>{n.upper()}</h3><p class="byl">{co}. {a(src,"Read theirs")}</p><p class="mean"><b>{num}</b> {m}.</p><dl><div><dt>It chases</dt><dd>{ch}</dd></div><div><dt>Quick judge</dt><dd>{j}</dd></div><div><dt>Slow truth</dt><dd>{tr}</dd></div><div><dt>The person</dt><dd>{pe}</dd></div></dl><p class="steal"><b>Steal this.</b> {steal}</p></div></div></article>'
STU={'Crafeed':'our performance ads studio','Ktlg':'our catalog studio','Content Factory':'which makes short posts','herdunherd':'our film people','4Lunches':'who listen for a living','The Warehouse':'our shared memory'}
def brandloop(b): n,who,p,al,sp,ch,st,j,tr,you=b;return f'<article><figure>{P(p,al)}</figure><h3>{n}</h3><p class="byl">{"It would live in" if "Warehouse" in who else "We’d build it with"} {who}, {STU[who]}. {sp}{"" if sp=="Always on" else " to turn once"}.</p><ol>'+''.join(f'<li>{x}</li>' for x in st)+f'</ol><dl><div><dt>Quick judge</dt><dd>{j}</dd></div><div><dt>Slow truth</dt><dd>{tr}</dd></div><div><dt>You decide</dt><dd>{you}.</dd></div></dl></article>'
R4=read('loops',5,h2('NINE LOOPS YOU CAN STEAL.')+col(C4),'cut')+'<div class="loops">'+''.join(loop(i,l) for i,l in enumerate(LOOPS))+'</div>'+read('six',6,col(C4B)+'<div class="six">'+''.join(brandloop(b) for b in BRAND)+'</div>'+col(C4C+PROOF))
R5=read('bell',7,h2('A FAST CAT NEEDS A LOUD BELL.')+col(C5)+'<ol class="rules">'+''.join(f'<li style="--c:var(--{c})"><h3>{t}</h3>{b}</li>' for (t,b),c in zip(RULES,('red','yellow','sky')))+'</ol>'+col(AUDIT)+'<ol class="audit">'+''.join(f'<li>{x}</li>' for x in AUDITS)+'</ol>'+col(C5B)
 +'<div class="toy lad" id="lad"><ol class="stairs">'+''.join(f'<li data-i="{i}"><button type="button">{t}</button></li>' for i,(t,_,_) in enumerate(LADDER))+f'</ol><div class="cat" id="ladcat" aria-hidden="true"><i></i></div><p class="q"><label for="rung">How much it does by itself</label><input type="range" id="rung" min="0" max="4" value="1"></p><p class="ans" role="status" id="ladSay"></p></div><script type="application/json" id="ladD">{json.dumps(LADDER,ensure_ascii=False)}</script>')
R6=read('clocks',8,h2('WIND THE ONLY CLOCK YOU CAN REACH.')+col(C6))
R7=read('floats',9,h2('BUILD WHAT THE NEXT MODEL MAKES BETTER.')+col(C7))
OPT=lambda xs: ''.join(f'<option>{x}</option>' for x in xs)
R8=read('yours',10,h2('START WITH ONE LOOP.')+col(C8)
 +'<div class="plans">'+''.join(f'<article style="--c:var(--{c})"><h3>{n}</h3><p>{q}</p><ol>'+''.join(f'<li>{x}</li>' for x in st)+f'</ol><p class="end">{e}</p></article>' for n,c,q,st,e in BUILD)+'</div>'
 +col('<h3>Five things people ask.</h3>')+'<div class="faq">'+''.join(f'<details><summary>{q}</summary><p>{x}</p></details>' for q,x in FAQ)+'</div>')
END=f'''<section class="land mine" id="card" style="{torn(12)}">
  <h2 class="big">WRITE YOUR FIRST LOOP.</h2>
  <div class="both"><form class="paper" id="maker" onsubmit="return false">
    <p>For <input id="b2" type="text" maxlength="32" placeholder="your brand" autocomplete="off" spellcheck="false" aria-label="Your brand">, the loop chases <select id="f0" aria-label="What it chases">{OPT(["ads that pay for themselves","pages that answer the question","posts people send on","a film people retell","fewer returns","customers who come back"])}</select>.</p>
    <p>It turns every <select id="f1" aria-label="How often">{OPT(["day","few hours","week","month"])}</select>. The quick judge asks <select id="f2" aria-label="The quick judge">{OPT(["is it true?","does it sound like us?","is there one idea in it?","would we miss it?"])}</select></p>
    <p>The slow truth is <select id="f3" aria-label="The slow truth">{OPT(["sales","returns","people who came back","what customers say"])}</select>. It can never <select id="f4" aria-label="The limit">{OPT(["spend past its limit","make a claim without proof","touch customer data","publish at night"])}</select>.</p>
    <p>When it isn’t sure, it asks <input id="f5" type="text" maxlength="22" placeholder="a person" autocomplete="off" aria-label="Who it asks"></p>
    <p class="btns"><button class="btn" type="button" id="home">Take my card home</button></p></form>
  <figure class="keep"><canvas id="print" width="1080" height="1350" role="img" aria-label="A poster of the grown cat with your first loop written on it"></canvas></figure></div>
  <div class="ask"><p>Want us to look at yours? A tasting session is a free look at your website. A person tells you, kindly, what we’d fix first.</p><p class="btns"><a class="btn" href="tasting.html">Book a tasting</a><a class="btn pale" href="build.html">Building a studio?</a></p></div>
</section>
<section class="src"><h2>Where the numbers come from</h2><p>We read each of these on the company’s own page or in the paper, in December 2026. They mark their own homework too, so weigh them that way. The desk and rhythm sums are our arithmetic. The white shirt is made up, and the six brand loops are designs.</p><ul>{"".join(f'<li><a href="{u}">{n}</a><span>{d}</span></li>' for n,u,d in SRC.values())}</ul></section>'''
NAV=[('theory.html','Why'),('stories.html','Work'),('lab.html','The lab'),('culture.html','Culture'),('tasting.html','Book a tasting')]
nav=''.join(f'<a href="{u}">{t}</a>' for u,t in NAV)
FOOT=[('index.html','Home'),('theory.html','Why'),('stories.html','Work'),('lab.html','The lab'),('warehouse.html','The Warehouse'),('experiments.html','Experiments'),('build.html','Build with us'),('culture.html','Culture'),('mailto:hi@shopos.ai','Say hi')]
foot=''.join(f'<a href="{u}">{t}</a>' for u,t in FOOT)
hud='<div class="hud" id="hud"><span class="lv"><b id="hudN">Start</b></span><label><input id="brand" type="text" maxlength="32" placeholder="Type your brand" autocomplete="off" spellcheck="false" aria-label="Type your brand"></label><span class="slots" aria-hidden="true">'+''.join(f'<i data-i="{i}">{P(p,"","",chr(34)*0+"loading="+chr(34)+"lazy"+chr(34))}</i>' for i,(_,p,*_r) in enumerate(POWERS))+f'</span><span class="purse" aria-hidden="true">{P("hyper/coin")}<b id="purse">0</b></span></div>'
html=f"""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>The Hyperbrand | ShopOS</title>
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="description" content="A Hyperbrand learns from every piece of work it puts out. How brands, marketing teams and studios get built from now on, with nine working loops to steal and one cat.">
<link rel="icon" href="img/shopos-mark-black.svg" type="image/svg+xml">
<link rel="preload" href="fonts/wiggle-bold.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="fonts/brightons.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="img/hyper/bigrun.webp" as="image">
<link rel="stylesheet" href="b.css">
<link rel="stylesheet" href="hyper.css">
</head>
<body class="hy">
<a class="skip" href="#what">Skip to the reading</a>
<header class="top"><a class="logo" href="index.html" aria-label="ShopOS, home"><span class="wordmark"></span></a><nav aria-label="Main">{nav}</nav></header>
<main id="top">
{L0}{R0}{L1}{R1}{L2}{R2}{L3}{R3}{L4}{R4}{L5}{R5}{L6}{R6}{L7}{R7}{L8}{R8}{END}
</main>
{hud}
<footer><p>Keeping the internet alive and tasty.</p><nav aria-label="More ShopOS">{foot}</nav></footer>
<script type="application/json" id="lapD">{json.dumps([x[1] for x in LAP],ensure_ascii=False)}</script>
<script defer src="hyper.js"></script>
</body>
</html>
"""
open('site/hyperbrand.html','w').write(html);import re;print('hyperbrand',len(html),'words',len(re.sub(r'<[^>]+>',' ',html).split()),'long dashes',html.count('\u2014'))
