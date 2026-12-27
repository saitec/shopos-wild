# writes site/hyperbrand.html: one ant, one shop, and everything that gets piled on top of it.
# Built like Option B of the front page (tools/optb.py): one stage, one character, and your name on it all the way.
# Words and pictures here. Looks: site/b.css, then site/hyper.css. Behaviour: site/hyper.js
# run: PUBLIC=1 python3 tools/hyperbrand.py
import random
s=open('tools/optb.py').read();exec(s[:s.index("LOGOS=json")]+s[s.index("import random\ndef ragged"):s.index("# fifteen vendors")])  # P picture, H headline, scene, ragged edge

MEETINGS=['Quick sync','Re: Re: Re: final','Who is Dave?','Circling back','Status update','Looping in Dave','Meeting about the meeting','Can you resend the deck?','Final_v9','Waiting on Dave','Resize it for Tuesday','Chase the approval','Notes on the notes','Which version is this?','Dave is on leave','Make a copy of the copy','Status of the status','Export it again','Add it to the tracker','Where is the tracker?','Move it to next week','Forwarding this to you','Deck about the deck','Can everyone see my screen?']
heap=''.join(f'<li>{m}</li>' for m in MEETINGS)
ARMS=['camera','movie','bulb','shoe','clapper','horn','till','phones']
arms=''.join(f'<span class="arm" data-i="{i}">{P("b/arm-"+a)}</span>' for i,a in enumerate(ARMS))
# what the four drawers of the cabinet hold
FILES=['Never shout.','Regulars come on Fridays.','The blue one sold out.','The dog photo won.']
files=''.join(f'<li>{f}</li>' for f in FILES)
HEARD=['Do you do this in green?','I bought two.','I left it in the basket.','My mum wants one.']
heard=''.join(f'<li>{f}</li>' for f in HEARD)
DOORS=[('A brand','cast/hermit','A hermit crab with a living room on its back','pink','It used to live in a PDF nobody opened. Now it lives in the memory. New shop, new country: it turns up knowing who it is.'),
 ('A marketing team','cast/pot','A yoghurt pot with a brass band playing on top','yellow','A handful of people, each running a whole launch. First idea to last sale. The agents carry the amps.'),
 ('A studio','cast/trench','A hen and a cat sharing one long coat','lilac','A few of you fill a much bigger coat. You get paid for what the work did, however long it took.')]
doors=''.join(f'<li style="--c:var(--{c});--i:{i}">{P(p,a)}<h3>{t}</h3><p>{b}</p></li>' for i,(t,p,a,c,b) in enumerate(DOORS))
NAV=[('theory.html','Why'),('stories.html','Work'),('lab.html','The lab'),('culture.html','Culture'),('tasting.html','Book a tasting')]
nav=''.join(f'<a href="{u}">{t}</a>' for u,t in NAV)
FOOT=[('index.html','Home'),('theory.html','Why'),('stories.html','Work'),('lab.html','The lab'),('warehouse.html','The Warehouse'),('experiments.html','Experiments'),('build.html','Build with us'),('culture.html','Culture'),('mailto:hi@shopos.ai','Say hi')]
foot=''.join(f'<a href="{u}">{t}</a>' for u,t in FOOT)
B='<b class="yb">your brand</b>'
html=f"""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>The Hyperbrand | ShopOS</title>
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="description" content="A small team with a huge brand. How brands, marketing teams and creative studios get built from now on, explained by one ant.">
<link rel="icon" href="img/shopos-mark-black.svg" type="image/svg+xml">
<link rel="preload" href="fonts/wiggle-bold.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="fonts/brightons.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="img/cast/ant.webp" as="image">
<link rel="stylesheet" href="b.css">
<link rel="stylesheet" href="hyper.css">
</head>
<body class="hy">
<a class="skip" href="#yours">Skip to the end</a>
<header class="top"><a class="logo" href="index.html" aria-label="ShopOS, home"><span class="wordmark"></span></a><nav aria-label="Main">{nav}</nav></header>
<main id="top">
<div class="climb" id="climb"><div class="stage" id="stage">
  <div class="world" id="world" aria-hidden="true"></div>
  {scene('hello',0,'<h1 class="sr">The Hyperbrand</h1><div aria-hidden="true">'+H(('BRAND.','st l2'),tag='div')+'</div><div class="card"><p><b class="lead">A small team with a huge brand. That&rsquo;s a Hyperbrand.</b> It&rsquo;s how brands, marketing teams and studios get built from now on. This ant will show you.</p><p class="btns"><a class="btn" href="#pile" id="go">Follow the ant</a></p></div>','<div aria-hidden="true">'+H(('HYPER','l1'),tag='div')+'</div>')}
  <div class="load" id="load">
    <div class="snake" id="snake" aria-hidden="true">{P('big/snake')}</div>
    <div class="hands" id="hands" aria-hidden="true">{arms}</div>
    <div class="bit cab" id="cab">{P('big/house','A filing cabinet in yellow boots, with drawers for rules, context, receipts and tests')}</div>
    <div class="bit ear" id="ear">{P('cast/ear','An ear in red cowboy boots')}</div>
    <div class="bit mum" id="mum">{P('big/mother','Whistler&rsquo;s Mother, sitting down, unimpressed')}</div>
    <button class="ant" id="ant" type="button" aria-label="Make the ant hop">{P('cast/ant','An ant with a little shop on its back','','fetchpriority="high"')}</button>
    <ol class="heap" id="heap" aria-hidden="true">{heap}</ol>
    <label class="sign"><input id="brand" type="text" maxlength="32" placeholder="Your brand" autocomplete="off" spellcheck="false" aria-label="Type your brand on the shop"></label>
    <span class="hint" id="hint" aria-hidden="true">Type your brand here.</span>
  </div>
  {scene('pile',1,H(('TO LOOK BIG','l1'),('YOU ADDED PEOPLE.','st l2'))+'<div class="card"><p>Then the people needed meetings. <span class="nw"><b id="met">0</b> so far.</span></p><p class="btns"><button class="btn" type="button" id="more">One more meeting</button></p></div>')}
  {scene('relay',2,H(('GOOD IDEAS DIED','l1'),('ON THE WAY.','st l2'))+'<div class="ads" id="ads" aria-hidden="true"><div class="ad a0"><p>'+B+' Worth the waddle.</p>'+P('cast/penguin')+'</div><div class="ad a1"><p>'+B+' Worth the walk.</p></div><div class="ad a2"><p>'+B+' Worth it.</p></div><div class="ad a3"><p>'+B+'</p></div><div class="ad a4"><p>10% off.</p></div></div><p class="card" id="desk" role="status"></p>')}
  {scene('fell',3,H(('THEN ALL THAT','l1'),('FELL OFF.','st l2'))+'<p class="card">AI can do the passing along now. It resizes, chases, copies and updates. So the ant can stand up straight and carry something useful.</p>')}
  {scene('memory',4,H(('FIRST IT NEEDS','l1'),('A MEMORY.','st l2'))+f'<ul class="files" id="files" aria-label="Things your brand has learnt">{files}</ul><p class="card">Everything your brand has learnt, in one place. Every person and every machine reads it before they start. <a href="warehouse.html">Look inside the Warehouse</a></p>')}
  {scene('grow',5,H(('THEN IT NEEDS','l1'),('MORE HANDS.','st l2'))+'<div class="card"><p>AI agents make the photos, the films, the pages and the replies. They read the memory first, so it all sounds like you.</p><p class="btns"><button class="btn" type="button" id="crewMore">Add more agents</button><span id="crewSay" role="status">Ten agents.</span></p></div>')}
  {scene('listen',6,H(('AND ONE','l1'),('VERY BIG EAR.','st l2'))+f'<ul class="files say" id="heard" aria-label="Things customers say">{heard}</ul><p class="card">It hears what people say and notices what they do. All of it goes back into the memory.</p>')}
  {scene('taste',7,H(('AND SOMEBODY','l1'),('WHO SAYS NO.','st l2'))+'<div class="idea" id="idea"><p id="ideaSay"></p><b class="stamp" id="ideaStamp"></b></div><div class="card"><p>Machines can make a thousand of anything. A person with good taste picks the one worth making.</p><p class="btns"><button class="btn" type="button" id="ideaGo">Show her another</button></p></div>')}
  {scene('loop',8,H(('THEN IT GOES','l1'),('ROUND.','st l2'))+'<div class="shop" id="shop"><p id="shopSay"></p>'+P('cast/skate')+'</div><div class="learn" id="learn"><b>What it knows now</b><ol id="notes"></ol></div><div class="card"><p id="shopHow" role="status"></p><p class="btns"><button class="btn" type="button" id="shopGo">Go round again</button></p></div>')}
  {scene('huge',9,H(('SMALL TEAM.','l1'),('HUGE BRAND.','st l2'))+'<p class="card">Still one ant.</p>','<p class="name" id="name" aria-hidden="true"></p>')}
  {scene('doors',10,H(('SO WHICH ONE','l1'),('ARE YOU?','st l2'))+f'<ol class="doors" id="doorlist">{doors}</ol>')}
  <canvas class="swarm" id="swarm" role="img" aria-label="A crowd of small animals in outfits. They are the AI agents"></canvas>
</div></div>
<section class="land" id="yours" style="{ragged(4)}">
  {H(('NOW BUILD','l1'),('YOURS.','st l2'))}
  <div class="both">
    <div class="paper"><h3><span class="yb">your brand</span></h3><p class="mk">The whole page, on one card.</p>
      <ul><li><b>1</b> long memory</li><li><b>Plenty</b> of hands</li><li><b>1</b> very big ear</li><li><b>1</b> person who says no</li></ul>
      <p class="mk">Make something. Show people. Listen. Write it down. Go round again.</p>
      <p class="btns"><a class="btn" href="tasting.html">Book a tasting</a><a class="btn pale" href="build.html">Building a studio?</a></p></div>
    <figure class="keep"><canvas id="print" width="1080" height="1350" role="img" aria-label="A poster of the ant carrying your brand"></canvas><button class="btn" type="button" id="home">Take my ant home</button></figure>
  </div>
</section>
</main>
<footer><p>Keeping the internet alive and tasty.</p><nav aria-label="More ShopOS">{foot}</nav></footer>
<script defer src="hyper.js"></script>
</body>
</html>
"""
open('site/hyperbrand.html','w').write(html);print('hyperbrand',len(html),'long dashes',html.count('\u2014'))
