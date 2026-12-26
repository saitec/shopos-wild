# round 15: the pages that came out of Sid's brand book (V3, Dec 2026).
# writes site/lab.html, warehouse.html (memory.html just points there), build.html, experiments.html and changelog.html, plus CHANGELOG-sid-brandbook.md
# the changelog is markdown only (CHANGELOG-sid-brandbook.md), sent by email; no page on the site
exec(open('tools/shell.py').read())
import html as _h
E=_h.escape

HOW=['scatter','tumble','roll','slab','drop','sprout','swing','wave']
def chap(i,c,anchor=''):
    g,side,h,pic,alt,a,b=c
    return f'''<section class="sheet way chap {side}" style="--g:var(--{g})"{f' id="{anchor}"' if anchor else ''}><div class="stage">
  <h2>{F(h,k=HOW[i%len(HOW)])}</h2>
  {I(pic,alt,'who')}
  <div class="tell"><p class="lead">{a}</p><p>{b}</p></div>
</div></section>
'''
def opening(g,h1,h2,pic,alt,lead):
    return f'''<section class="sheet open" style="--g:var(--{g})" id="top"><div class="stage">
  <h1>{F(h1,boil=True,k='wave').replace('data-k','data-now data-k')}{(' '+F(h2,'two',boil=True,k='wave').replace('data-k','data-now data-k')) if h2 else ''}</h1>
  {I(pic,alt,'cake','fetchpriority="high"')}
  <p class="lead">{lead}</p>
</div></section>
'''
def bets(g,h,items,cls='',foot='',k='sprout',anchor=''):
    li=''.join(f'<li><b>{a}</b> {b}</li>' for a,b in items)
    return f'''<section class="sheet bets {cls}" style="--g:var(--{g})"{f' id="{anchor}"' if anchor else ''}><div class="stage">
  <h2>{F(h,k=k)}</h2>
  <ul>{li}</ul>{f'<p class="aside">{foot}</p>' if foot else ''}
</div></section>
'''
def steps(g,h,pic,alt,items,foot='',anchor=''):
    li=''.join(f'<li><i>{n+1}</i><b>{a}</b><span>{b}</span></li>' for n,(a,b) in enumerate(items))
    return f'''<section class="sheet loopx" style="--g:var(--{g})"{f' id="{anchor}"' if anchor else ''}><div class="stage">
  <h2>{' '.join(F(x,'two' if j else '',k=('roll','swing')[j]) for j,x in enumerate(h.split('||')))}</h2>
  <ol class="turn">{li}</ol>
  {I(pic,alt,'prop')}{f'<p class="aside">{foot}</p>' if foot else ''}
</div></section>
'''
def last(g,h1,h2,btns):
    b=''.join(f'<a class="btn{" pale" if i else ""}" href="{u}">{t}</a>' for i,(t,u) in enumerate(btns))
    return f'''<section class="sheet last" style="--g:var(--{g})" id="end"><div class="stage">
  <h2>{F(h1,k='drop')} {F(h2,'',True,True,'stretch')}</h2>
  <div class="btns">{b}</div>
</div></section>'''

# ---------- the lab: how we accelerate ----------
P=lambda a,b='':f'<p class="lead">{a}</p>'+(f'<p>{b}</p>' if b else '')
# the tiffin: one photo cut across its three seams. y and height in the picture's own pixels (632 x 828)
TIERS=[(0,257,'Marketing tools','What the studios use every day. The ads, the films, the catalog, the pages.',''),
 (257,117,'The Warehouse','What every brand teaches us, kept and put to use.','ours'),
 (374,148,'The lab','People who find what&rsquo;s new, build what&rsquo;s missing and plug in the rest.',''),
 (522,306,'Frontier models','The rockets. We use the best ones anyone makes, swap them when better ones land, and marry none.','')]
FOOD=[('samosa','Ads, films, samosas. Eaten daily.'),('egg','Never goes off.'),('pineapple','Nobody ordered this. It is very good.'),('../cast/pretzel','Fresh ones every few weeks.')]
tier=lambda n,y,h,a,b,c:f'<li class="tier {c}" style="--n:{n};--y:{y};--h:{h}"><button type="button" aria-expanded="false"><span class="food">{I("odd/"+FOOD[n][0],"","",x="loading=\"lazy\"")}</span><span class="slice"><img src="img/big/tiffin.webp" width="632" height="828" alt="" decoding="async"></span><span class="what"><b>{a}</b><span class="was">{b}</span><span class="now">{FOOD[n][1]}</span>{"<em>ours</em>" if c else ""}</span></button></li>'
lab=big('sky','We try it','aldrin','Buzz Aldrin on the Moon, cut out of paper','first.',P('Something new lands in AI every week. We try it, keep the good bits, and put them to work in real studios, on real brands.','We don&rsquo;t build the models. We build what sits on top.')+'<p class="mk"><button type="button" class="btn" id="ftBtn">Send him out</button> <span id="ftSay" role="status"></span></p>','fetch',first=True,anchor='top',extra='<div class="mk-pile fl-pit" id="ftPit" aria-hidden="true"></div>')
lab+=big('pink','An AI lab.','big/telly','An old television wearing a big brown wig','Not an agency in a wig.',P('Plenty of agencies bought some AI and put a lab on the door.','We went the other way round. Lab first, then the studios. If the studios don&rsquo;t grow, the lab was wrong.'),'l',('slab','drop'),'sun','lab')
lab+=f'''<section class="sheet tiffin" style="--g:var(--yellow)" id="stack"><div class="stage">
  <h2>{F('What&rsquo;s in|the tiffin?',k='tumble')}</h2>
  <ol class="tiers">{''.join(tier(n,*t) for n,t in enumerate(TIERS))}</ol>
  <p class="tell"><b>It is layers all the way up.</b> The models get better every month. So does everything stacked on top of them. Lift one.</p>
</div></section>
'''
lab+=f'''<section class="sheet pp spin" style="--g:var(--green)" id="loop"><div class="stage">
  <h2>{F('The lab makes the|studios better.','up',k='roll')} {F('The studios make|the lab smarter.','lo',True,k='swing')}</h2>
  <div class="wheel" id="wheel" tabindex="0" role="slider" aria-label="Turn the snake. One turn is one round" aria-valuemin="1" aria-valuemax="99" aria-valuenow="1" aria-valuetext="Round 1">{I('big/snake','A snake made of film, paint tubes and measuring tape, biting its own tail','pp-pic','loading="lazy" draggable="false"')}</div>
  <div class="hub" aria-live="polite"><b>Round 1</b><p>Find something new.</p></div>
  <p class="tell">Go on, give it a spin. Every turn is another round.</p>
</div></section>
'''
lab+=big('orange','Draw the rhino.','big/rhino','D&uuml;rer&rsquo;s armoured rhinoceros from 1515','Skip the safari.',P('D&uuml;rer drew this in 1515. He had never seen a rhino.','That&rsquo;s what AI is good for. The film you couldn&rsquo;t afford, the shoot you couldn&rsquo;t fly to. Big ideas used to die on the budget sheet. Now you can just draw the rhino.')+'<p class="dr"><button type="button" class="btn" id="drBtn">Your turn</button> <span id="drSay" role="status"></span></p>','wide',('drop','stretch'),'','why')
lab+=big('lilac','Machines make it.','big/redpen','A hand in a checked shirt holding a fat red crayon','People mark it.',P('A machine can make four hundred. A person has to sign one.','We use whatever mix of taste, engineering and models does the job best. Then somebody with a red crayon has a look.'),'pen l',('scatter','slab'),'','people')
lab+=fin('pink','Hits hard.','Brings flowers.',[('Book a tasting','tasting.html'),('Building a studio?','build.html')],'big/glove','A red boxing glove holding out a tulip')
page('lab','The lab | ShopOS','How ShopOS accelerates studios: the AI stack, the Warehouse, the loop between lab and studios, and how we will know it works.',lab,'p-lab',js=['lab','rhino','fetch'],
 search='The ShopOS lab page: an AI lab that owns marketing studios, a tiffin that comes apart into four layers from frontier models to marketing tools with the Warehouse as the part ShopOS owns, a snake you spin to see how the lab and the studios make each other better, and why AI makes big ideas affordable.')

# ---------- the Warehouse ----------
# round 20 (23 Dec 2026). Sai: fix the small CSS bugs, make exponential curves the core picture, show the Warehouse
# taking in a brand's mess, sorting it, writing skills and routines and plugging into every tool, and cover every idea
# of a "brand world model" (ref brandworld.littleplains.com) in our own words. site/memworld.js drives the new bits;
# site/memlab.js keeps the rulebook toy, the terminal and the cards. Every class here starts bw- (short names clash).
def H(s,k): return F(s,k=k)
def pick(group,items,cls=''):
    return f'<div class="bw-pick {cls}" role="group" aria-label="{group}">'+''.join(
        f'<button type="button" data-pick="{k}" aria-pressed="{"true" if i==0 else "false"}">{t}</button>' for i,(k,t) in enumerate(items))+'</div>'
def panes(items,cls=''):
    return ''.join(f'<div class="bw-pane {cls}" data-for="{k}"{"" if i==0 else " hidden"}>{body}</div>' for i,(k,body) in enumerate(items))

mem=opening('lilac','Your brand|keeps notes','now.','odd/cassette','A cassette tape spilling its tape like spaghetti',
 'Most agencies forget you the day the job ends. The Warehouse doesn&rsquo;t. Every job makes it smarter.')

# 1. the Warehouse story: one cardboard cupboard in wellies, four beats, scrubbed by scroll (memworld.js).
# Zubbo is a pretend hot sauce. Its ads were made by us for the first version of this site
MESS=[('sales call &middot; 42 min',1),('&ldquo;kitna teekha hai?&rdquo;',1),('brand_book_FINAL_v7.pdf',0),('400 product photos',0),
 ('Diwali numbers, 2025',2),('1 star: &ldquo;I cried&rdquo;',1),('founder voice note, 2am',2),('Slack: &ldquo;not THAT red&rdquo;',0),
 ('Figma comments (88)',0),('the ad that worked',3),('returns sheet',2),('the old tagline',3)]
SPOT=[(13,14,-6),(17,43,3),(85,38,-3),(87,14,6),(12,53,5),(88,48,-5),(86,72,3),(15,63,-4),(12,72,-2),(16,82,5),(84,94,-6),(11,92,3)]
THING={0:('odd/bananaphone','bw-ph'),3:('cast/polaroid','bw-po'),6:('cast/mic','bw-mi')}
mess=''.join(f'<li data-k="{k}" style="--x:{x}%;--y:{y}%;--r:{r}deg;--i:{i}">{I(THING[i][0],"",THING[i][1]) if i in THING else ""}{t}</li>'.replace('data-k','data-s') for i,((t,k),(x,y,r)) in enumerate(zip(MESS,SPOT)))
SHELF=['Rules','Context','Receipts','Tests']
drawers=''.join(f'<li style="--i:{i}"><span class="cb-in">{"<i></i>"*6}</span><span class="cb-front"><b>{n}</b><em>0</em></span></li>' for i,n in enumerate(SHELF))
# what the cupboard makes: picture, where it goes, x y (centre) and width in % of the scene, tilt, what came back
JOBS=[('thumb','YouTube',16,12,30,-4,'watched twice'),('night','Instagram',89,19,18,5,'sold at 1am'),('ad','Meta',10,52,19,-6,'sold out'),('pour','Shopify',92,66,14,4,'stopped thumbs'),
 ('fries','WhatsApp',27,60,12,7,'flopped'),('toast','Email',75,46,15,-5,'34 replies'),('carousel','Amazon',11,87,17,3,'meh'),('ugc','TikTok',74,85,12,-7,'founder said no')]
jobs=''.join(f'<li style="--x:{x}%;--y:{y}%;--w:{wd};--r:{r}deg"><img src="img/zubbo/{n}.webp" width="{W}" height="{H_}" alt="" loading="lazy" decoding="async"><span>{t}</span><em>{back}</em></li>' for (n,t,x,y,wd,r,back) in JOBS for W,H_ in [Image.open(f'site/img/zubbo/{n}.webp').size])
BEATS=[('This is your brand.','Calls. Chats. A PDF called FINAL_v7. Spread over nine apps and one intern.'),
 ('Tip it all in.','Rules. Context. Receipts. Tests. It sorts itself, so nobody has to.'),
 ('It goes to work.','Films, posters, product shots, the Diwali email. Every tool you use, the same brand in all of them.'),
 ('Then everything comes home.','What sold. What flopped. What the founder said no to. The next job starts from there.')]
beats=''.join(f'<li data-b="{i}"><h3>{a}</h3><p>{b}</p></li>' for i,(a,b) in enumerate(BEATS))
mem+=f'''<section class="sheet bw-story" style="--g:var(--green)" id="how" data-beat="0" aria-label="How the Warehouse works, in four steps"><div class="bw-pin">
  <ol class="bw-beats">{beats}</ol>
  <div class="bw-scene" aria-hidden="true">
    <div class="cb">{I("big/boots","","cb-boots")}<div class="cb-box"><p class="cb-sign">The Warehouse</p><ol class="cb-drawers">{drawers}</ol></div></div>
    <ul class="bw-mess">{mess}</ul>
    <ul class="cb-jobs">{jobs}</ul>
  </div>
  <p class="bw-foot">*Zubbo is a pretend hot sauce. The mess is real.</p>
  <p class="scrollme" aria-hidden="true">keep scrolling</p>
</div></section>
'''

# 1b. the sauce is pretend, these are real: guess which ad did the job (facts: stories/dressfolk, cosmix, myavni)
GPIC={'dressfolk':('cast/sarees','Folded silk sarees'),'cosmix':('cast/bottle','A clay monkey in a hat, a stranger'),'myavni':('cast/suitcase','An orange suitcase, back again')}
GUESS=[('dressfolk','dressfolk.webp','Dressfolk','Sarees. Diwali is coming.',('Sell &ldquo;festive&rdquo;.',0),('Sell one night. Karwa Chauth.',1),'3x','Festive ads brought back. Nobody shops for &ldquo;festive&rdquo;. They shop for Friday.'),
 ('cosmix','cosmix.svg','Cosmix','Protein powder, from a stranger.',('Teach something first.',1),('Shout about the discount.',0),'7x','Shopify revenue, within months. The ads taught first and sold second.'),
 ('myavni','my-avni.webp','My Avni','First order done. Now the second.',('A big red SALE sticker.',0),('Answer her question.',1),'40%','better retention. She came with a question. Answer it.')]
guess=''.join(f'''<li class="gs" style="--i:{i}">{I(GPIC[k][0],GPIC[k][1],"gs-pic")}<img class="gs-logo" src="img/logos/{lg}" alt="{n}" width="{W}" height="{H_}" loading="lazy" decoding="async"><h3>{q}</h3>
    <div class="gs-two">{''.join(f'<button type="button" data-ok="{ok}">{t}</button>' for t,ok in (a,b))}</div>
    <p class="gs-ans" role="status"></p><template><b>{num}</b> {why} <a href="case-{k}.html">The story</a></template></li>''' for i,(k,lg,n,q,a,b,num,why) in enumerate(GUESS)
    for W,H_ in [(300,80) if lg.endswith('svg') else Image.open(f'site/img/logos/{lg}').size])
mem+=f'''<section class="sheet bw-real" style="--g:var(--orange)" id="real"><div class="stage">
  <h2>{H('The sauce is pretend.|These are real.','drop')}</h2>
  <p class="bw-lead">We worked with these brands. Which idea did the job?</p>
  <ol class="gs-row">{guess}</ol>
  <p class="gs-end" id="gsEnd" role="status">Guess wrong once and you learn it. Write it down and the next person starts there.</p>
</div></section>
'''

# 2. the curve, big and yours to play with
MILES=[(5,'knows your red'),(16,'knows who cries at chilli'),(26,'writes its own tests'),(34,'stops a bad ad'),(42,'finishes your sentences')]
miles=''.join(f'<g class="bw-ms" data-w="{w}"><circle r="5"/><text>{t}</text></g>' for w,t in MILES)
RACE=[('wh','odd/flamingo','A flamingo in the same yellow wellies as the Warehouse','The Warehouse','2.8'),('kit','cast/turtle','A turtle','A brand kit in some tool','1.5'),('pdf','cast/knight','A knight&rsquo;s old helmet','A brand book PDF','0.8')]
race=''.join(f'<li class="rc rc-{k}">{I(im,al)}<p><b>&times;{v}</b><span>{t}</span></p></li>' for k,im,al,t,v in RACE)
mem+=f'''<section class="sheet bw-curve race" style="--g:var(--cobalt)" id="grow"><div class="stage">
  <h2>{H('Same team.|Same budget.|Steeper curve.','slab')}</h2>
  <svg class="rc-sky" aria-hidden="true"><path class="p-pdf"/><path class="p-kit"/><path class="p-wh"/>{miles}</svg>
  <ul class="rc-set" aria-label="Three ways to keep a brand, over one year">{race}</ul>
  <div class="bw-dials">
    <label><span>How much a week teaches it <output class="o-r">2%</output></span><input class="i-r" type="range" min="1" max="3" step="0.5" value="2"></label>
    <label><span>Week <output class="o-w">52</output></span><input class="i-w" type="range" min="0" max="52" step="1" value="52"></label>
    <button class="btn" type="button">Race a year</button>
    <p class="aside">*2% better a week is 2.8&times; in a year. Maths, not a promise.</p></div>
</div></section>
'''

# 2b. round 25: the Warehouse inside the Warehouse, forever, in the real cardboard (memworld.js nests the levels)
DOOR=Image.open('site/img/big/door.webp').size
mem+=f'''<section class="sheet bw-deep" style="--g:#24160c" id="deep"><div class="stage">
  <div class="bw-abyss" role="img" aria-label="The Warehouse with its doors open. Inside stands a smaller Warehouse with its doors open, and inside that, another, forever"><div class="bw-cam" style="aspect-ratio:{DOOR[0]}/{DOOR[1]}" data-a="{DOOR[0]/DOOR[1]:.4f}"></div></div>
  <h2>{H('It gets better|at getting better.','roll')}</h2>
  <p class="bw-lead">Every week the Warehouse builds a better Warehouse. Then that one has a go.</p>
  <p class="aside">*Grown-up name: recursive self-improvement. Our name: Warehouses all the way down.</p>
</div></section>
'''

# 5. connect once: one plug, nine sockets with faces. Nobody knows you, then everybody does
TOOLS=[('Shopify','Get in the cart.'),('Meta','Dinner has been warned.'),('Google','Sauce that fights back.'),('Figma','Not that red.'),('Canva','Hot. Hotter. Zubbo.'),('Claude','Light a lamp. Then your mouth.'),('ChatGPT','No. That is ketchup red.'),('WhatsApp','Haan.'),('Email','Your eggs called.')]
SW=[('#d62818','Chilli'),('#ffb000','Mango'),('#d6246e','Berry'),('#1f8a8a','Sea')]
sw=''.join(f'<button type="button" data-c="{c}" style="--c:{c}" aria-pressed="{"true" if i==0 else "false"}"><i></i>{n}</button>' for i,(c,n) in enumerate(SW))
faces=''.join(f'<li style="--i:{i}"><span class="fc" aria-hidden="true"><i></i><i></i><b></b></span><small>{t}</small><em><span class="who">Who?</span><span class="you">{say}</span></em></li>' for i,(t,say) in enumerate(TOOLS))
mem+=f'''<section class="sheet bw-plug" style="--g:var(--pink)" id="plug"><div class="stage">
  <h2>{H('Connect once.|Not nine times.','scatter')}</h2>
  <div class="plugg"><svg class="pg-wire" aria-hidden="true"><path/></svg>
    {I('big/house','The Warehouse, a cardboard cupboard in yellow wellies, with full drawers','pg-house')}
    <ul class="pg-set"><li class="pg-in" aria-hidden="true"><i></i><i></i></li>{faces}</ul>
    <button class="pg-plug" type="button" aria-pressed="false"><i></i><i></i><b>Plug it in</b></button></div>
  <div class="pg-low"><p class="bw-tally" role="status" aria-live="polite">You have all these tools. None of them have met you.</p>
  <div class="bw-sw" role="group" aria-label="Change the brand colour"><span>Now change the brand colour</span>{sw}</div></div>
</div></section>
'''

# 12. the cards, the terminal (memlab.js)
CHIPS=['help','ls','recall egg','remember "people put it on mango"','brief "Diwali gift pack"','rsi','forget pun','whoami']
chips=''.join(f'<button type="button" data-c="{_h.escape(c)}">{_h.escape(c)}</button>' for c in CHIPS)
mem+=f'''<section class="sheet term" style="--g:var(--yellow)" id="talk"><div class="stage">
  <h2>{H('Teach it|something.','swing')}</h2>
  <div class="tbox"><p class="tbar"><span>Dear Warehouse,</span><span>zubbo is a pretend sauce</span></p>
    <div class="tout" role="log" aria-live="polite" tabindex="0"></div>
    <form class="tin"><label for="tcmd">warehouse&gt;</label><input id="tcmd" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="go" placeholder="type help"></form></div>
  {I('cast/typewriter','A mint green typewriter','tw')}
  <div class="jar"><h3>On the shelves <b>0</b></h3><ul aria-label="What the Warehouse holds"></ul><p class="aside">Each slip is a thing the brand taught us.</p></div>
  <div class="chips" aria-label="Try a command">{chips}</div>
</div></section>
'''
mem+=big('red','Nobody','big/spoon','An eyeball sitting on a silver spoon','peeks.',P('Your Warehouse. Your keys.','Nothing goes in without your yes. Other brands never see your shelves: studios share methods, never your stuff. Contracts and access controls back that up.'),'wide l',('drop','stretch'),'','yours')
mem+=fin('pink','So what should your','brand never forget?',[('Book a tasting','tasting.html'),('How the lab works','lab.html')],'big/pug','A pug in a mustard jumper, trying to remember something')
page('warehouse','The Warehouse | ShopOS','The Warehouse: everything your brand knows, sorted, put to work in every tool, and smarter every week.',mem,'p-memory',js=['film','memlab','memworld','guess'],
 search='The Warehouse by ShopOS: a scroll story where a pretend hot sauce tips its mess into a cardboard cupboard in yellow wellies (calls, chats, PDFs, photos, numbers, reviews), the Warehouse sorts it onto four shelves (rules, context, receipts, tests), writes skills and routines, plugs into every tool (Shopify, Meta, Google, Figma, Canva, Claude, ChatGPT, WhatsApp, email) and takes every job back in; an exponential curve you can play with against a brand kit and a brand book PDF; a Warehouse inside a Warehouse; connect once instead of uploading to nine tools; a terminal to teach it; and the rules that keep each brand&rsquo;s Warehouse its own.')

# ---------- build with us: for founders ----------
# round 19: the playbook. Build with us is a book you open and turn (site/press.js), after stripe.press
CH=[('ch1','Same brain.|Lots of studios.'),('ch2','You keep the keys.'),('ch3','We take the|brakes off.'),('ch4','Who we look for.'),('ch5','Hi to handshake.'),('ch6','Chapter 6 is yours.')]
def PG(n,body,cls='',ch=''):
    body=body.replace('loading="lazy"','decoding="async"')
    return f'<article class="pb-pg {cls}"{f' id="{ch}"' if ch else ''} aria-label="Page {n}">{body}<i class="no">{n if n else ""}</i></article>'
toc=''.join(f'<li><a href="#{k}" data-go="{k}"><b>{i+1}.</b> {t.replace("|"," ")}</a></li>' for i,(k,t) in enumerate(CH))
def G(*L,c=''):  # one giant line per span, each sized to fill the page width (w() is the Wiggle width in em)
    return f'<p class="gx {c}">'+''.join(f'<span style="--w:{w(re.sub("<[^>]+>|&[a-z]+;","x",x)):.2f}">{x}</span>' for x in L)+'</p>'
pages=[
 PG(0,f'<p class="press">ShopOS Press</p>{G("The","Play","book.")}{I("cast/director","A folding director&rsquo;s chair","cov",x="fetchpriority=\"high\"")}<p class="stamp">Unfinished<br>on purpose</p>','cover'),
 PG(1,f'{G("Please","write","in this","book.")}<p class="colo">ShopOS Press &middot; hi@shopos.ai &middot; First edition, 2027. Still being written by the studios in it.</p>','plain'),
 PG(2,f'{G("We had","a <s>deck</s>","book.")}<p class="hand">*a book felt more honest</p>{I("cast/inkpot","A pot of ink","art pop corner")}','pb-pic yellow'),
 PG(3,f'<h4>Contents</h4><ol class="pb-toc">{toc}</ol>','plain'),
 PG(4,f'<p class="cn">Chapter 1</p>{G("One","brain.")}{I("cast/lamp","A Tiffany lamp, one light through many coloured panes","art pop")}','pb-pic sky','ch1'),
 PG(5,f'{G("Lots","of","studios.")}<p class="slip">The brains are shared. The businesses stay yours. You run it. We make it faster.</p>{I("cast/shopfront","A little shop with its own front door","art pop mid")}','plain'),
 PG(6,f'<p class="cn">Chapter 2</p>{G("You","keep:")}{G("your P&amp;L.","your clients.","your name.","your taste.",c="list")}{I("cast/throne","A carved wooden throne","art pop corner")}','pb-pic pink','ch2'),
 PG(7,f'{G("We","bring:")}{G("the lab.","the Warehouse.","the people.","new work.",c="list")}{I("cast/lampstand","A film studio light on a stand","art pop corner")}','plain'),
 PG(8,f'<p class="cn">Chapter 3</p>{G("Brakes","off.")}{I("odd/llama","A llama in ski goggles","art pop")}','pb-pic green','ch3'),
 PG(9,f'<p class="cn">We don&rsquo;t teach AI. We ask one thing:</p>{G("What","could you","become","with us?")}{I("big/gothic","The stern farming couple from American Gothic, holding a pitchfork","art pop",x="loading=\"lazy\"")}','pb-pic yellow'),
 PG(10,f'<p class="cn">Chapter 4. Who we look for</p>{G("A real","business.","Already","on AI.","Room","to run.",c="list tight")}{I("cast/horse","A horse, ready to go","art pop corner")}','plain','ch4'),
 PG(11,f'{G("Famous?","Nice.","Not","needed.")}{I("odd/raccoon","A raccoon shouting into a megaphone","art pop corner")}','pb-pic lilac'),
 PG(12,f'<p class="cn">Chapter 5</p>{G("Say","hi.")}<p class="slip">An email is enough. Then we get to know each other: your work, your numbers. Ours too.</p>{I("cast/woodhand","A wooden artist&rsquo;s hand, waving","art pop mid")}','plain','ch5'),
 PG(13,f'{G("Two","weeks","to a term","sheet.*")}<p class="hand">*if we&rsquo;re impressed. Then we plug in the lab and you grow. Your name. Faster.</p>{I("cast/skate","A blue roller skate","art pop corner")}','pb-pic orange'),
 PG(14,f'<p class="cn">Chapter 6</p>{G("Yours.")}<form class="write"><label for="chT">Your chapter title</label><input id="chT" maxlength="60" placeholder="The studio that never sleeps" autocomplete="off"><label for="chB">What happens in it?</label><textarea id="chB" rows="3" maxlength="600" placeholder="A few lines is plenty."></textarea><button class="pb-send" type="submit">Send it to us</button></form>','plain write-pg','ch6'),
 PG(15,f'<p class="press">ShopOS Press</p>{G("Reviews:","pending.")}<p class="hand">*we only just started</p>','cover pb-back'),
]
mq=''.join(f'<a href="#{k}" data-go="{k}">{t.replace("|"," ")}</a><i>(chapter {i+1})</i>' for i,(k,t) in enumerate(CH))
bw=f'''<section class="sheet press-sheet" style="--g:var(--black)" id="top" aria-label="The ShopOS playbook, a book you can open"><div class="stage">
  <h1 class="vh">Build the playbook with us</h1>
  <div class="mq" aria-label="Chapters"><div class="mq-run">{mq}{mq}</div></div>
  <p class="pb-side l" aria-hidden="true">{F('Build it','',k='drop').replace('data-k','data-now data-k')}</p><p class="pb-side r" aria-hidden="true">{F('with us.','',k='drop').replace('data-k','data-now data-k')}</p>
  <div class="pb-desk"><div class="pb-book" data-state="shut"><div class="pages">{''.join(pages)}</div></div></div>
  <div class="ctl">
    <span class="when-shut"><button type="button" data-do="open">Open the book</button><button type="button" data-do="details" aria-expanded="false" aria-controls="det">Details</button></span>
    <span class="when-open"><button type="button" data-do="prev" aria-label="Previous pages">&larr;</button><b class="pb-at" aria-live="polite">1 of 8</b><button type="button" data-do="next" aria-label="Next pages">&rarr;</button><button type="button" data-do="close">Close</button></span>
  </div>
  <dl class="det" id="det" hidden><div><dt>Format</dt><dd>A partnership</dd></div><div><dt>Pages</dt><dd>Unfinished</dd></div><div><dt>Price</dt><dd>You keep your P&amp;L</dd></div><div><dt>Ships</dt><dd>About when it is ready</dd></div></dl>
</div></section>
'''
DAY=[('The name on your door','Nope','no'),('Who your clients ring','Nope','no'),('Who keeps your P&amp;L','Nope','no'),('Who does the boring bits','Robots','yes'),('How fast it goes out','Yup','yes')]
bw+=f'''<section class="sheet dayo" style="--g:var(--yellow)" id="dayone"><div class="stage">
  <h2>{F('Day one.','',k='slab').replace('data-k','data-now data-k')} {F('What changes?','',True,True,'stretch').replace('data-k','data-now data-k')}</h2>
  <ul class="dayo-list">{''.join(f'<li class="{c}" style="--i:{i}"><span>{t}</span><b>{a}</b></li>' for i,(t,a,c) in enumerate(DAY))}</ul>
  {I('big/lobster','A lobster answering a red telephone','dayo-pic','loading="lazy"')}
</div></section>
'''
bw+=last('lilac','Got a chapter','in you?',[('hi@shopos.ai','mailto:hi@shopos.ai?subject=I%27ve%20got%20a%20chapter'),('Why we do this','theory.html')])
page('build','Build with us | ShopOS','For founders of creative and marketing studios: open the ShopOS playbook, keep your business, your P&L and your name, and write the next chapter with us.',bw,'p-build',js=['press'],
 search='Build with us, the ShopOS page for studio founders, made as a book you open and turn: The Playbook, for studios that already build. Chapters: one brain, lots of studios (shared intelligence, your business stays yours); you keep the keys (P&L, clients, name, team, how you sell) and what ShopOS brings (the lab, the Warehouse, people, other studios, introductions); we take the brakes off (studios already on AI); who we look for (a real business, already on AI, room to run, a reason to fit, owners who run it); hi to handshake (say hi, get to know each other, a term sheet within two weeks, plug in the lab, grow); and chapter six, which the founder writes and sends to ShopOS.')

# ---------- experiments ----------
# round 20: Sai: "a lab shelf of the coolest experiments", one screen, no scroll, everything clicks through to GitHub.
# only public repos go on the shelf (checked 23 Dec 2026). private ones (Shell, the Warehouse UI, DIM, Kidoflix...) stay off until Sai says.
LAB=[('Presence','A ShopOS mark that breathes. No legs, usually.','saitec/shopos-presence','https://saitec.github.io/shopos-presence/','lab/disco','A disco ball with legs','black'),
 ('Roll-up|Sim','Buy studios. Try not to go broke.','saitec/ai-rollup-simulation','https://saitec.github.io/ai-rollup-simulation/','lab/joystick','A sparkly joystick','green'),
 ('Living|storefronts','Shops that move when you look.','saitec/living-storefronts','https://saitec.github.io/living-storefronts/','lab/croissant','A croissant on roller skates','sky'),
 ('Content|factory','Where new formats get cooked. Most of them are odd.','vedantvaibhav/content-factory','','lab/hotdog','A hot dog in a dinner jacket','orange'),
 ('Gibbon','A Mac app that recuts long videos.','saitec/gibbon','','lab/gnome','A garden gnome with a video camera','yellow'),
 ('January|drop','Next month&rsquo;s features. Already dripping.','saitec/sloosh-january-drop','','lab/cone','A melting ice cream with a cocktail umbrella','lilac'),
 ('This|website','Paper, rips and all. You&rsquo;re in it.','saitec/shopos-wild','https://saitec.github.io/shopos-wild/','lab/teeth','False teeth holding a rose','pink')]
MAIL='mailto:hi@shopos.ai?subject=An%20experiment%20for%20the%20shelf'
ones=''.join(f'''<article class="lx-one{' here' if n==0 else ''}{' dim' if g=='black' else ''}" data-it="{p.split('/')[1]}" style="--g:var(--{g})">
  <div class="lx-txt"><h2>{F(t,'',k='slab')}</h2><p>{d}</p><p class="lx-go">{f'<a class="btn" href="{u}" target="_blank" rel="noopener">Play with it &#8599;</a>' if u else ''}<a class="btn{' pale' if u else ''}" href="https://github.com/{r}" target="_blank" rel="noopener">See the code &#8599;</a></p></div>
  <a class="lx-big" href="https://github.com/{r}" target="_blank" rel="noopener" aria-label="{E(t.replace('|',' '))}: open the code on GitHub">{I(p,alt,'',x='fetchpriority="high"' if n==0 else 'decoding="async"')}</a></article>''' for n,(t,d,r,u,p,alt,g) in enumerate(LAB))
ones+=f'''<article class="lx-one" data-it="free" style="--g:var(--red)"><div class="lx-txt"><h2>{F('There is|room for yours.','',k='slab')}</h2><p>Got an experiment? Bring it. We have snacks.</p><p class="lx-go"><a class="btn" href="{MAIL}">Say hi &#8599;</a></p></div><a class="lx-big lx-q" href="{MAIL}" aria-label="Email us an experiment"><b>?</b></a></article>'''
rack=''.join(f'<li><a href="https://github.com/{r}" target="_blank" rel="noopener"{" class=lit" if n==0 else ""}>{I(p,"","",x="decoding=\"async\"")}<span>{t.replace("|"," ")}</span></a></li>' for n,(t,d,r,u,p,alt,g) in enumerate(LAB))+f'<li><a href="{MAIL}"><b>?</b><span>Yours</span></a></li>'
ex=f'''<section class="sheet lx" style="--g:var(--black)" id="top" data-it="disco"><div class="stage">
  <h1 class="lx-sign">The lab shelf.<small>Do touch. Everything opens its code.</small></h1>
  <div class="lx-room" aria-hidden="true"></div>
  {ones}
  <ul class="lx-rack" aria-label="All the experiments">{rack}</ul>
</div></section>'''
page('experiments','Experiments | ShopOS','The ShopOS lab shelf: our favourite experiments, each one a click away from its code.',ex,'p-experiments p-shelf',js=['shelf'],
 search='The ShopOS lab shelf: experiments you can open on GitHub. Presence (a ShopOS mark that breathes, in shaders), the AI Roll-up Simulation game, Living Storefronts, Content Factory, Gibbon (a Mac app that recuts long videos), the Sloosh January drop, and the code for this website, plus a free spot for your own experiment.')

# the old address still works
open('site/memory.html','w').write('<!DOCTYPE html>\n<html lang="en"><head><meta charset="utf-8"><title>The Warehouse | ShopOS</title><meta http-equiv="refresh" content="0;url=warehouse.html"><link rel="canonical" href="warehouse.html"><script>location.replace("warehouse.html"+location.hash)</script></head><body><a href="warehouse.html">The Warehouse has moved here.</a></body></html>\n')

# (the private changelog for Sid is kept out of this public copy)
