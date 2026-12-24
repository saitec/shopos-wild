# round 15: the pages that came out of Sid's brand book (V3, Dec 2026).
# writes site/lab.html, memory.html, build.html and experiments.html
# (the private changelog for Sid is kept out of this public copy)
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
LAYERS=[('Marketing tools','The catalog, the ads, the films, the pages. What the studios use every day.',''),
('Brand Memory&trade;','What every brand teaches us, kept and put to use. This is the part that is ours.','ours'),
('The lab','People who find what is new, build what is missing and plug in what already works.',''),
('Frontier models','The best models anyone makes. We use them, swap them when better ones land, and marry none.','')]
lab=opening('sky','Own the|advantage,','not every|tool.','aldrin','Buzz Aldrin on the Moon, cut out of paper',
 'We don&rsquo;t build models. We build what sits on top of them, and use it every day in real studios, on real brands.')
lab+=chap(0,('pink','r','An AI lab.|Not an agency with one.','odd/telly','An old television wearing a brown wig',
 'An agency with a lab starts from its services and bolts the tech on. We start from what AI can do for marketing, then own the studios where it gets done.',
 'Tech is where the money goes first. The studios are where it gets proven: if they don&rsquo;t grow, the lab was wrong.'),'lab')
lab+=f'''<section class="sheet stackx" style="--g:var(--yellow)" id="stack"><div class="stage">
  <h2>{F('What sits|on what.',k='slab')}</h2>
  <ol class="layers">{''.join(f'<li class="{c}"><b>{a}</b><span>{b}</span>{"<em>ours</em>" if c else ""}</li>' for a,b,c in LAYERS)}</ol>
  {I('cast/bday','A birthday cake with candles, three layers high','prop')}
  <p class="aside">Models are inputs. They get better every month, and so do we.</p>
</div></section>
'''
lab+=steps('green','The lab makes the|studios better.||The studios make|the lab smarter.','cast/filmreel','A film reel',
 [('Discover','Find what is new and worth using.'),('Deploy','Put it into a studio&rsquo;s real work.'),('Learn','See what it did to the work and the numbers.'),('Improve','Keep what worked, fix the rest. Then go again.')],
 'People turn the wheel. Nothing here trains itself.','loop')
lab+=bets('cobalt','What AI|changes.',[('Application.','Deeper research, more ideas tried, work that used to be too expensive to make.'),
 ('Frequency.','Learn and act every week, not every quarter. The brand itself doesn&rsquo;t change every week.'),
 ('Force.','More hands on one problem. More output is never the goal; more effect is.'),
 ('Continuity.','What we learnt today is there for tomorrow&rsquo;s brief. That&rsquo;s <a href="memory.html">Brand Memory&trade;</a>.')],'n4',k='scatter',anchor='changes')
lab+=chap(4,('orange','l','A faster film|is a capability.','cast/moviecam','An old film camera on a tripod',
 'An idea you could never afford, made affordable: that&rsquo;s the reason to use it.',
 'Reading more data is a capability. A better decision is the reason. We start from the reason, and let machines free people up for judgement and craft.'),'why')
lab+=chap(5,('lilac','r','People and machines.|Judged by the work.','cast/woodhand','A wooden artist&rsquo;s hand, fingers up',
 'We don&rsquo;t defend old job titles, and we don&rsquo;t think machines are better than people.',
 'We use whatever mix of taste, judgement, engineering and models does the best work. Then we judge it the only way that counts: what it did for the brand.'),'people')
lab+=bets('red','How we&rsquo;ll know|it&rsquo;s working.',[('Revenue growth.','Against where each studio started, agreed up front.'),
 ('Revenue per person.','Growth that doesn&rsquo;t need the same growth in headcount.'),('Margins.','The business gets better as well as bigger.'),
 ('Bigger briefs.','Work clients wouldn&rsquo;t have trusted us with before.'),('Clients who stay.','And spend more each year.'),
 ('Memory that gets used.','What we learn shows up in the next job.')],'',
 'Growth that needs as many new hires, at worse margins, doesn&rsquo;t count.','wave','measures')
lab+=last('pink','Want it on','your brand?',[('Book a tasting','tasting.html'),('Building a studio?','build.html')])
page('lab','The lab | ShopOS','How ShopOS accelerates studios: the AI stack, Brand Memory, the loop between lab and studios, and how we will know it works.',lab,'p-lab',
 search='The ShopOS lab page: an AI lab that owns marketing studios, the four layers from frontier models to marketing tools with Brand Memory as the part ShopOS owns, the discover-deploy-learn-improve loop, what AI changes (application, frequency, force, continuity), and the measures used to judge growth.')

# ---------- Brand Memory ----------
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
 'Most agencies forget you the day the job ends. We keep everything in a Warehouse. Then it gets smarter on its own.')

# 1. the Warehouse story: one pinned stage, eight beats
MESS=[('sales call &middot; 42 min',0),('WhatsApp: &ldquo;XL kab aayega?&rdquo;',1),('brand_book_FINAL_v7.pdf',0),('400 product photos',0),
 ('Diwali numbers, 2025',2),('a 1-star review',1),('founder voice note, 2am',1),('Slack: &ldquo;not THAT yellow&rdquo;',2),
 ('Figma comments (88)',0),('the ad that worked',3),('returns sheet',1),('the old tagline',2)]
SPOT=[(8,8,-6),(58,4,4),(30,22,-3),(80,18,7),(6,44,5),(70,40,-5),(36,56,3),(84,62,-4),(14,76,-2),(54,80,6),(76,86,-7),(28,92,2)]
mess=''.join(f'<li style="--x:{x}%;--y:{y}%;--r:{r}deg;--i:{i}">{t}</li>' for i,((t,_),(x,y,r)) in enumerate(zip(MESS,SPOT)))
SHELF=[('rules','Rules','how you look and sound'),('context','Context','what you know but never wrote'),('receipts','Receipts','what you chose, when, why'),('tests','Tests','what good looks like')]
shelves=''.join(f'<li data-s="{k}"><b>{n}</b><i class="bw-dots"></i><em>0</em></li>' for k,n,_ in SHELF)
SKILLS=['Diwali email','kurta on white','sorry for the late order']
ROUTINES=['every Monday: read the ads','every call: update the notes','every launch: run the tests']
TOOLS=['Shopify','Meta','Google','Figma','Canva','Claude','ChatGPT','WhatsApp','Email']
TPOS=[(8,6),(30,2),(52,2),(74,2),(94,8),(10,95),(36,98),(64,98),(90,95)]
tools=''.join(f'<li style="--x:{x}%;--y:{y}%">{t}</li>' for t,(x,y) in zip(TOOLS,TPOS))
wires=''.join(f'<line x1="50" y1="50" x2="{x}" y2="{y}"/>' for x,y in TPOS)
BEATS=[('This is your brand.','Calls. Chats. A PDF called FINAL_v7. All of it, everywhere.'),
 ('Pour it all in.','No sorting. No templates. Just dump it.'),
 ('The Warehouse sorts it.','Four shelves. Rules. Context. Receipts. Tests.'),
 ('It writes skills.','Your Diwali email. A kurta on white. Saying sorry for a late order.'),
 ('It sets routines.','Every Monday it reads the ads. Every call, it updates the notes.'),
 ('Then it plugs in everywhere.','Shopify, Meta, Figma, Canva, Claude, WhatsApp. One brand. Every tool.'),
 ('Every job comes back in.','What sold. What flopped. What the founder said no to. Back on a shelf.'),
 ('So it compounds.','Week one it knows a bit. Week fifty-two it knows a lot. Fancy name: recursive self-improvement.')]
beats=''.join(f'<li data-b="{i}"><h3>{a}</h3><p>{b}</p></li>' for i,(a,b) in enumerate(BEATS))
mem+=f'''<section class="sheet bw-story" style="--g:var(--yellow)" id="how" data-beat="0" aria-label="How the Warehouse works, in eight steps"><div class="bw-pin">
  <ol class="bw-beats">{beats}</ol>
  <div class="bw-scene" aria-hidden="true">
    <svg class="bw-wires" viewBox="0 0 100 100" preserveAspectRatio="none">{wires}<path class="bw-back" d="M64 92 C 98 92, 98 30, 70 24"/></svg>
    <div class="bw-wh"><p class="bw-roof">The Warehouse</p><ol class="bw-shelves">{shelves}</ol></div>
    <ul class="bw-mess">{mess}</ul>
    <ul class="bw-skills">{''.join(f'<li style="--i:{i}"><small>skill</small>{t}</li>' for i,t in enumerate(SKILLS))}</ul>
    <ul class="bw-routines">{''.join(f'<li style="--i:{i}">{t}</li>' for i,t in enumerate(ROUTINES))}</ul>
    <ul class="bw-tools">{tools}</ul>
    <ul class="bw-jobs"><li>what sold</li><li>what flopped</li><li>a founder no</li></ul>
    <figure class="bw-mini"><svg viewBox="0 0 320 200"><path class="bw-ax" d="M20 10V180H310"/><path class="bw-flat" d="M20 166H310"/><path class="bw-ours"/></svg>
      <figcaption><span class="bw-k1">your Warehouse</span><span class="bw-k2">no Warehouse</span></figcaption></figure>
  </div>
  <p class="bw-foot">*Pretend brand. Real shape.</p>
  <p class="scrollme" aria-hidden="true">keep scrolling</p>
</div></section>
'''

# 2. the curve, big and yours to play with
MILES=[(4,'knows your yellow'),(15,'knows May sells socks'),(27,'writes its own tests'),(38,'stops a bad ad'),(48,'briefs land first time')]
miles=''.join(f'<g class="bw-ms" data-w="{w}"><circle r="5"/><text>{t}</text></g>' for w,t in MILES)
mem+=f'''<section class="sheet bw-curve" style="--g:var(--cobalt)" id="grow"><div class="stage">
  <h2>{H('Same team.|Same budget.|Steeper curve.','slab')}</h2>
  <figure class="bw-chart"><svg viewBox="0 0 640 380" role="img" aria-label="Three lines over a year: a brand book PDF slowly goes stale, a brand kit creeps up, the Warehouse bends upward">
    <g class="bw-grid"></g><path class="bw-ax" d="M50 20V330H620"/>
    <path class="p-pdf"/><path class="p-kit"/><path class="p-wh"/>
    <circle class="t-pdf" r="6"/><circle class="t-kit" r="6"/><circle class="t-wh" r="8"/>{miles}
    <text class="bw-lab" x="50" y="356">week 0</text><text class="bw-lab bw-end" x="620" y="356">week 52</text>
  </svg></figure>
  <ul class="bw-read" role="status" aria-live="polite">
    <li class="bw-rwh"><b>&times;2.8</b><span>The Warehouse</span></li>
    <li class="bw-rkit"><b>&times;1.5</b><span>A brand kit in some tool</span></li>
    <li class="bw-rpdf"><b>&times;0.8</b><span>A brand book PDF, going stale</span></li></ul>
  <div class="bw-dials">
    <label><span>How much each week teaches it <output class="o-r">2%</output></span><input class="i-r" type="range" min="0.5" max="5" step="0.5" value="2"></label>
    <label><span>Week <output class="o-w">52</output></span><input class="i-w" type="range" min="0" max="52" step="1" value="52"></label>
    <button class="btn" type="button">Play a year</button></div>
  <p class="aside">*1% better a week is 1.7&times; in a year. 3% is 4.7&times;. That&rsquo;s maths, not a promise.</p>
</div></section>
'''

# 2b. round 22: the Warehouse inside the Warehouse, forever (memworld.js builds the levels)
mem+=f'''<section class="sheet bw-deep" style="--g:var(--black)" id="deep"><div class="stage">
  <h2>{H('It gets better|at getting better.','roll')}</h2>
  <p class="bw-lead">Every week the Warehouse writes a better version of itself. That one writes the next one. Look in the door.</p>
  <div class="bw-abyss" role="img" aria-label="A Warehouse with a smaller, tilted Warehouse in its door, which has a smaller one in its door, forever"><div class="bw-cam"></div></div>
  <p class="aside">*Grown-up name: recursive self-improvement. Our name: Warehouses all the way down.</p>
</div></section>
'''

# 3. the rulebook toy (memlab.js)
RULES=[('voice','Voice','Be fun.'),('pics','Pictures','Show the socks.'),('offer','Offers','Discount on Fridays.'),('who','Who buys','Everyone likes socks.')]
rules=''.join(f'<li data-rule="{k}"><b>{n}</b><span class="now">{t}</span><s class="was"></s><i class="v">v1</i></li>' for k,n,t in RULES)
mem+=f'''<section class="sheet rsi" style="--g:var(--sky)" id="rsi"><div class="stage">
  <h2>{H('Press it.|Watch it get|less dumb.','wave')}</h2>
  <p class="rsi-lead">That curve, one round at a time. A pretend sock brand with a pretty dumb rulebook. Every press rewrites one rule.</p>
  <div class="spiral" aria-hidden="true"><svg viewBox="-110 -110 220 220"><path class="track"/><path class="done"/><g class="stops"></g><circle class="head" r="4.5"/></svg><p class="lap"><b>0</b><span>rounds</span></p></div>
  <div class="rulebook"><h3>The rulebook <small>Mango Sock Co. Made up.</small></h3><ol>{rules}</ol>
    <div class="meter"><span>Briefs that land</span><i></i><b>8%</b></div><ul class="bars" aria-hidden="true"></ul>
    <p class="log" role="status" aria-live="polite">Round 0. Knows nothing.</p></div>
  <div class="rsi-go"><button class="btn" type="button" data-n="1">One more round</button><button class="btn pale" type="button" data-n="10">Ten more</button><button class="btn pale" type="button" data-n="0">Start over</button></div>
  <p class="aside">*Still pretend numbers. You get the idea.</p>
</div></section>
'''

# 4. the four shelves
SH=[('rules','Rules','How you look and sound.',['Mango yellow. Never lemon.','Say &ldquo;hey&rdquo;. Never &ldquo;dear customer&rdquo;.','Logo never smaller than a thumb.','Three good examples of everything.'],'Your brand book. The bit most kits stop at.'),
 ('context','Context','What you know but never wrote down.',['Buyers call them &ldquo;the happy socks&rdquo;.','Shops ask about minimums first.','May is feet-on-grass season.','The founder hates puns.'],'Calls, chats, reviews, Slack, Figma comments.'),
 ('receipts','Receipts','What you chose, when, and why.',['14 Feb: no stock photos.','2 Apr: the pun campaign is dead.','30 Oct: lemon yellow is out.','Who said yes to each.'],'Every decision, with a date on it.'),
 ('tests','Tests','What good looks like, as checks.',['Right yellow?','Any made-up claims?','Fits on a phone?','Leads with the right thing for this reader?'],'Your taste, written down so a machine can check it.')]
mem+=f'''<section class="sheet bw-shelf" style="--g:var(--orange)" id="shelves"><div class="stage">
  <h2>{H('What&rsquo;s on|the shelves?','tumble')}</h2>
  {pick('The four shelves of the Warehouse',[(k,f'<b>{n}</b><span>{t}</span>') for k,n,t,_,__ in SH],'bw-tiers')}
  <div class="bw-read2">{panes([(k,f'<h3>{n}</h3><ul>{"".join(f"<li>{x}</li>" for x in xs)}</ul><p><b>Fed by</b> {f}</p>') for k,n,t,xs,f in SH])}</div>
  {I('odd/tiffin','A steel tiffin with stacked tiers','bw-pic')}
  <p class="aside">*A tiffin, basically. Four tiers, one lunch. Made-up brand.</p>
</div></section>
'''

# 4b. round 22: throw it in the pot yourself (memworld.js)
FEED=[('WhatsApp: &ldquo;XL kab aayega?&rdquo;',1,'People keep asking for XL. Stock more XL.'),
 ('brand_book_FINAL_v7.pdf',0,'Mango yellow. Never lemon.'),
 ('a 1-star review: &ldquo;socks shrank&rdquo;',3,'Check: the wash claim matches the fabric.'),
 ('founder voice note, 2am',2,'12 March: no discounts on the core range.'),
 ('the ad that worked',3,'Good looks like: one sock, one joke, no price.'),
 ('Slack: &ldquo;not THAT yellow&rdquo;',0,'Yellow is #FFB000. Ask before changing it.'),
 ('returns sheet',1,'Most returns are size, not quality.'),
 ('Diwali numbers, 2025',2,'Gift boxes beat singles. Do it again.')]
SH=['Rules','Context','Receipts','Tests']
pile=''.join(f'<li style="--i:{i}"><button type="button" class="bw-slip" data-s="{k}" data-out="{o}" aria-label="Throw {t} in the pot">{t}</button></li>' for i,(t,k,o) in enumerate(FEED))
tally=''.join(f'<li data-s="{i}"><b>{n}</b><em>0</em></li>' for i,n in enumerate(SH))
mem+=f'''<section class="sheet bw-feed" style="--g:var(--cobalt)" id="feed"><div class="stage">
  <h2>{H('Go on.|Throw it in.','slab')}</h2>
  <ul class="bw-pile" aria-label="Brand stuff to throw in">{pile}</ul>
  <div class="bw-pot">{I('cast/pot','A white pot with a tiny world living in it: a band, a boat, a lizard and a disco ball','bw-pic')}<p class="bw-nom" aria-hidden="true">nom</p></div>
  <div class="bw-out" aria-live="polite"><ol class="bw-tally3">{tally}</ol><ol class="bw-sorted"></ol><p class="bw-said">Drag one into the pot. Or just tap it.</p><button type="button" class="bw-again" hidden>Tip it all back out</button></div>
  <p class="aside">*A stew, basically. A very organised stew.</p>
</div></section>
'''

# 5. connect once
SW=[('mango','#ffb000','Mango'),('berry','#d6246e','Berry'),('sea','#1f8a8a','Sea'),('ink','#14110f','Ink')]
sw=''.join(f'<button type="button" data-c="{c}" style="--c:{c}" aria-pressed="{"true" if i==0 else "false"}"><i></i>{n}</button>' for i,(k,c,n) in enumerate(SW))
tiles=''.join(f'<li style="--i:{i}"><small>{t}</small><span class="bw-ad"><b>Mango Sock Co.</b><i>happy feet</i></span><em>upload logo.png</em></li>' for i,t in enumerate(TOOLS))
mem+=f'''<section class="sheet bw-plug" style="--g:var(--pink)" id="plug" data-pick="now"><div class="stage">
  <h2>{H('Connect once.|Not nine times.','scatter')}</h2>
  {pick('Old way or new way',[('now','Now: plug in the Warehouse'),('then','Then: upload it everywhere')],'bw-mode')}
  <div class="bw-sw" role="group" aria-label="Change the brand colour"><span>Change the brand colour</span>{sw}</div>
  <div class="bw-board"><ul class="bw-apps">{tiles}</ul><p class="bw-hub">Warehouse</p></div>
  <p class="bw-tally" role="status" aria-live="polite">Pick a colour. Watch nine tools change.</p>
  {I('odd/toaster','A toaster with a love letter popping out','bw-pic')}
</div></section>
'''

# 6. reads the room
ROOM=[('new','First-time buyer','Socks that make feet happy.','Try one pair. Free returns.','Loved by people who hate boring socks.','Try a pair'),
 ('loyal','Five years loyal','Hey, it&rsquo;s you again.','Your size is back: XL in mango.','You get it before everyone else. Till Sunday.','Grab them first'),
 ('shop','A shop buying 200','Socks your shelf will sell.','Minimum 50 pairs. Margin sheet inside.','Ships in five days. Display stand free.','Get the price list')]
mem+=f'''<section class="sheet bw-room" style="--g:var(--green)" id="room"><div class="stage">
  <h2>{H('Who&rsquo;s reading?|It knows.','roll')}</h2>
  {pick('Who is reading',[(k,n) for k,n,*_ in ROOM])}
  <div class="bw-phone">{panes([(k,f'<p class="bw-url">mangosock.co</p><h3>{a}</h3><p>{b}</p><p class="bw-proof">{c}</p><b class="bw-cta">{d}</b>') for k,n,a,b,c,d in ROOM])}</div>
  <p class="bw-say">Same voice. Same yellow. Different job. Brand rules alone can&rsquo;t tell who&rsquo;s reading. Context can.</p>
  {I('odd/spoon','An eyeball sitting on a silver spoon','bw-pic')}
  <p class="aside">*Made-up brand. Real trick.</p>
</div></section>
'''

# 7. multiplayer, multi-tier
CREW=[('intern','odd/ducky','A rubber duck with teeth','The intern','Monday, 10am','a story for Friday',(1,0,0)),
 ('designer','odd/cat','A cat in a bow tie','The designer','Tuesday, in Figma','three new ad ideas',(1,1,0)),
 ('founder','odd/frog','A frog wearing a crown','The founder','Wednesday, 2am','a new tagline, approved',(1,1,1)),
 ('agent','cast/knight','A knight&rsquo;s steel helmet','The night shift','every night, an agent','40 resized banners by 6am',(1,0,0))]
LV=['Use it','Make new stuff','Change the rules']
crew=pick('Pick a person',[(k,f'{I(p,alt)}<b>{n}</b><span>{w}</span>') for k,p,alt,n,w,a,lv in CREW],'bw-people')
grid='<div class="bw-lv bw-hd"><b></b>'+''.join(f'<i data-who="{k}">{k}</i>' for k,*_ in CREW)+'</div>'+''.join(f'<div class="bw-lv"><b>{l}</b>'+''.join(f'<i data-who="{k}" class="{"bw-y" if lv[j] else "bw-n"}"></i>' for k,p,alt,n,w,a,lv in CREW)+'</div>' for j,l in enumerate(LV))
mem+=f'''<section class="sheet bw-crew" style="--g:var(--lilac)" id="crew" data-pick="intern"><div class="stage">
  <h2>{H('One Warehouse.|Whole team.','swing')}</h2>
  {crew}
  <div class="bw-access" role="img" aria-label="Who can do what">{grid}</div>
  <div class="bw-ask">{panes([(k,f'<p><b>{n}</b> asks for {a}. Gets it on-brand.</p>') for k,p,alt,n,w,a,lv in CREW])}</div>
  <p class="aside">*Most people never open it. They ask from Claude, Canva or Slack.</p>
</div></section>
'''

# 8. pond and river
POND=['brand book, 2023','tagline v2','&ldquo;use lemon yellow&rdquo;','old price list']
NEW=[('new','call with a stockist'),('new','3 new reviews'),('yes','summer tagline, approved'),('new','what sold in May'),('out','lemon yellow'),('new','a WhatsApp complaint'),('yes','new hero photo'),('out','the pun campaign')]
river=''.join(f'<li class="bw-{c}" style="--i:{i}"><small>{"retired" if c=="out" else "approved" if c=="yes" else "new"}</small>{t}</li>' for i,(c,t) in enumerate(NEW))
mem+=f'''<section class="sheet bw-water" style="--g:var(--sky)" id="river"><div class="stage">
  <h2>{H('A brand book is a pond.','drop')} {H('The Warehouse is a river.','wave')}</h2>
  <div class="bw-pond"><ul>{''.join(f'<li style="--i:{i}">{t}</li>' for i,t in enumerate(POND))}</ul>{I('cast/turtle','A tortoise','bw-pic')}<p>Froze the day it shipped.</p></div>
  <div class="bw-river"><ul aria-label="What flows in and out">{river}</ul>{I('cast/surf','A painted surfboard','bw-pic')}<p>New stuff in every week. Old stuff out.</p></div>
  <p class="aside">*Nothing joins or leaves without a yes from someone on your team.</p>
</div></section>
'''

# 9. receipts
RC=[('14 Feb 2026','No more stock photos.','We looked like everyone else.','ads, the site'),
 ('2 Apr 2026','The pun campaign is dead.','Flopped twice. The founder winced.','everything'),
 ('19 May 2026','Feet on grass in summer.','Sold best, two Mays in a row.','May to July'),
 ('8 Aug 2026','No price on Instagram posts.','People tapped through to find it.','Instagram only'),
 ('30 Oct 2026','Mango yellow. Never lemon.','Lemon looked cheap on phones.','everything')]
rc=''.join(f'<li style="--r:{r}deg"><button type="button" aria-pressed="false"><span class="bw-f"><small>{d}</small><b>Decided</b>{c}</span><span class="bw-b"><small>{d}</small><b>Why</b>{w}<b>Where</b>{x}</span></button></li>' for (d,c,w,x),r in zip(RC,(-2,1.5,-1,2,-1.5)))
mem+=f'''<section class="sheet bw-rcpt" style="--g:var(--yellow)" id="receipts"><div class="stage">
  <h2>{H('Every choice,|dated.','slab')}</h2>
  <ul class="bw-slips">{rc}</ul>
  {I('cast/stapler','A black stapler','bw-pic')}
  <p class="aside">*Tap one. No dates means five years of rules arguing with each other.</p>
</div></section>
'''

# 10. tests and judges
CHK=[('Right yellow',1),('No made-up claims',1),('Fits on a phone',1),('Sounds like us',1),('Leads with the right thing',0)]
mem+=f'''<section class="sheet bw-judge" style="--g:var(--red)" id="tests" data-pick="any"><div class="stage">
  <h2>{H('Who&rsquo;s|judging?','tumble')}</h2>
  {pick('Which judge',[('any','Any judge'),('yours','Your judge')])}
  <figure class="bw-field" aria-hidden="true"><svg viewBox="0 0 300 220"><g class="bw-dotg"></g><text class="bw-a1" x="150" y="166">average</text><text class="bw-a2" x="290" y="92">you</text></svg></figure>
  <div class="bw-checks"><h3>Before anything ships</h3><ul>{''.join(f'<li class="{"bw-ok" if o else "bw-hu"}"><span>{t}</span><b>{"pass" if o else "a person checks"}</b></li>' for t,o in CHK)}</ul>
    <p class="bw-bars"><span><i style="--w:92%"></i>Everyday work: strict</span><span><i style="--w:45%"></i>New ideas: loose</span></p></div>
  {I('cast/swatch','A fan of colour swatches','bw-pic')}
  <p class="aside">*Any judge passes anything decent. Yours pulls the work toward you.</p>
</div></section>
'''

# 11. know the rules, then break them
mem+=f'''<section class="sheet bw-break" style="--g:var(--orange)" id="break" data-pick="book"><div class="stage">
  <h2>{H('Know the rules.|Then break them.','scatter')}</h2>
  <div class="bw-split"><span style="--w:80%"><b>80%</b> Resizes, decks, another banner. The Warehouse does it.</span><span style="--w:20%"><b>20%</b> The new idea. People lead.</span></div>
  {pick('Poster mode',[('book','By the book'),('break','Break it')])}
  <div class="bw-poster">{panes([('book','<b>Happy feet.</b><span>Mango Sock Co.</span>'),('break',f'{I("odd/lobster","A lobster holding a red telephone")}<b>Happy feet, louder.</b><span>Mango Sock Co.</span>')])}</div>
  <p class="bw-say">If a new hire could make it from the rules, the Warehouse makes it. If not, a person leads. Then the Warehouse learns from what they made.</p>
  <p class="aside">*Same yellow. Same voice. Very different poster.</p>
</div></section>
'''

# 12. the cards, the terminal (memlab.js)
CARDS=[('mix/elephant0','An elephant in round glasses and a red turtleneck','An elephant.','Never forgets. Holds a grudge against what flopped.'),
 ('odd/croissant','A croissant on roller skates','A sourdough starter.','Feed it every week and it bubbles. Skip a month and it goes flat.'),
 ('odd/joystick','A sparkly joystick','A game that saves.','Lose on level three. Come back on level three. Already know where the trap is.'),
 ('cast/inkpot','An inkpot and a brush','A diary that edits itself.','Rereads the day every night. Crosses out the wrong bits.')]
cards=''.join(f'<li style="--r:{r}deg"><button type="button" aria-pressed="false">{I(n,alt)}<b>{h}</b><span>{t}</span></button></li>' for (n,alt,h,t),r in zip(CARDS,(-3,2,-2,3)))
mem+=f'''<section class="sheet likes" style="--g:var(--pink)" id="like"><div class="stage">
  <h2>{H('So what&rsquo;s|it like?','scatter')}</h2>
  <ul class="cardz">{cards}</ul>
  <p class="aside">Tap one. They all mean the same thing.</p>
</div></section>
'''
CHIPS=['help','ls','recall feet','remember "people hate lemon yellow"','brief "winter drop"','rsi','forget lemon','whoami']
chips=''.join(f'<button type="button" data-c="{_h.escape(c)}">{_h.escape(c)}</button>' for c in CHIPS)
mem+=f'''<section class="sheet term" style="--g:var(--green)" id="talk"><div class="stage">
  <h2>{H('Go on.|Teach it something.','slab')}</h2>
  <div class="tbox"><p class="tbar"><span>warehouse</span><span>mango-sock-co &middot; made up</span></p>
    <div class="tout" role="log" aria-live="polite" tabindex="0"></div>
    <form class="tin"><label for="tcmd">memory&gt;</label><input id="tcmd" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="go" placeholder="type help"></form></div>
  <div class="jar"><h3>On the shelves <b>0</b></h3><ul aria-label="What the Warehouse holds"></ul><p class="aside">One slip, one thing the brand taught us.</p></div>
  <div class="chips" aria-label="Try a command">{chips}</div>
</div></section>
'''
mem+=chap(0,('sky','r','A brand book|says how you look.','cast/typewriter','A mint green typewriter',
 'The Warehouse knows what sold.',
 'Rules, the reasons behind them, what customers said, every piece of work and how it did. A brand book can feed it. So can a shared drive. Neither of them is it.'),'book')
mem+=chap(2,('red','l','Keeping stuff|is easy.','odd/gnome','A garden gnome filming everything with a camcorder',
 'Knowing what&rsquo;s still true is the job.',
 'Where did this come from? Is it from this year? Was it right? Who gets to see it? We ask before anything goes on a shelf.'),'true')
mem+=bets('cobalt','Your Warehouse.|Your keys.',[('Nothing goes in without your yes.','Your call, every time.'),
 ('Other brands never peek.','We share methods between studios. Never your shelves.'),
 ('Locks, not just promises.','Access controls and contracts back every rule.')],'',k='scatter',anchor='yours')
mem+=last('pink','So what should your','brand never forget?',[('Book a tasting','tasting.html'),('How the lab works','lab.html')])
page('memory','Brand Memory | ShopOS','Brand Memory lives in the Warehouse: everything your brand knows, sorted, put to work in every tool, and smarter every week.',mem,'p-memory',js=['film','memlab','memworld'],
 search='Brand Memory by ShopOS, kept in the Warehouse: a scroll story where a brand pours in its mess (calls, chats, PDFs, photos, numbers, reviews), the Warehouse sorts it onto four shelves (rules, context, receipts, tests), writes skills and routines, plugs into every tool (Shopify, Meta, Google, Figma, Canva, Claude, ChatGPT, WhatsApp, email) and takes every job back in, so it compounds; an exponential curve you can play with against a brand kit and a brand book PDF; a rulebook that rewrites itself; the four shelves; connect once instead of uploading to nine tools; reading who the reader is; one Warehouse for the whole team with different access; a pond versus a river; dated receipts for every decision; tests and whose judge you use; knowing the rules then breaking them; what it is like; a terminal to teach it; and the rules that keep each brand&rsquo;s Warehouse its own.')

# ---------- build with us: for founders ----------
# round 19: the playbook. Build with us is a book you open and turn (site/press.js), after stripe.press
CH=[('ch1','One brain.|Lots of studios.'),('ch2','You keep the keys.'),('ch3','We take the|brakes off.'),('ch4','Who we look for.'),('ch5','Hi to handshake.'),('ch6','Chapter 6 is yours.')]
def PG(n,body,cls='',ch=''):
    body=body.replace('loading="lazy"','decoding="async"')
    return f'<article class="pb-pg {cls}"{f' id="{ch}"' if ch else ''} aria-label="Page {n}">{body}<i class="no">{n if n else ""}</i></article>'
toc=''.join(f'<li><a href="#{k}" data-go="{k}"><b>{i+1}.</b> {t.replace("|"," ")}</a></li>' for i,(k,t) in enumerate(CH))
def G(*L,c=''):  # one giant line per span, each sized to fill the page width (w() is the Wiggle width in em)
    return f'<p class="gx {c}">'+''.join(f'<span style="--w:{w(re.sub("<[^>]+>|&[a-z]+;","x",x)):.2f}">{x}</span>' for x in L)+'</p>'
pages=[
 PG(0,f'<p class="press">ShopOS Press</p>{G("The","Play","book.")}{I("cast/director","A folding director&rsquo;s chair","cov",x="fetchpriority=\"high\"")}<p class="stamp">Unfinished<br>on purpose</p>','cover'),
 PG(1,f'{G("Please","write","in this","book.")}<p class="colo">ShopOS Press &middot; hi@shopos.ai &middot; First edition, 2027. Still being written by the studios in it.</p>','plain'),
 PG(2,f'{G("We had","a <s>deck</s>","book.")}<p class="hand">*a book felt more honest</p>','pb-pic yellow'),
 PG(3,f'<h4>Contents</h4><ol class="pb-toc">{toc}</ol>','plain'),
 PG(4,f'<p class="cn">Chapter 1</p>{G("One","brain.")}{I("cast/lamp","A Tiffany lamp, one light through many coloured panes","art pop")}','pb-pic sky','ch1'),
 PG(5,f'{G("Lots","of","studios.")}<p class="slip">The brains are shared. The businesses stay yours. You run it. We make it faster.</p>','plain'),
 PG(6,f'<p class="cn">Chapter 2</p>{G("You","keep:")}{G("your P&amp;L.","your clients.","your name.","your taste.",c="list")}{I("cast/throne","A carved wooden throne","art pop corner")}','pb-pic pink','ch2'),
 PG(7,f'{G("We","bring:")}{G("the lab.","the memory.","the people.","new work.",c="list")}{I("cast/lampstand","A film studio light on a stand","art pop corner")}','plain'),
 PG(8,f'<p class="cn">Chapter 3</p>{G("Brakes","off.")}{I("odd/llama","A llama in ski goggles","art pop")}','pb-pic green','ch3'),
 PG(9,f'<p class="cn">We don&rsquo;t teach AI. We ask one thing:</p>{G("What","could you","become","with us?")}','pb-pic yellow'),
 PG(10,f'<p class="cn">Chapter 4. Who we look for</p>{G("A real","business.","Already","on AI.","Room","to run.",c="list tight")}','plain','ch4'),
 PG(11,f'{G("Famous?","Nice.","Not","needed.")}{I("odd/raccoon","A raccoon shouting into a megaphone","art pop corner")}','pb-pic lilac'),
 PG(12,f'<p class="cn">Chapter 5</p>{G("Say","hi.")}<p class="slip">An email is enough. Then we get to know each other: your work, your numbers. Ours too.</p>','plain','ch5'),
 PG(13,f'{G("Two","weeks","to a term","sheet.*")}<p class="hand">*if we&rsquo;re impressed. Then we plug in the lab and you grow. Your name. Faster.</p>{I("cast/skate","A blue roller skate","art pop corner")}','pb-pic orange'),
 PG(14,f'<p class="cn">Chapter 6</p>{G("Yours.")}<form class="write"><label for="chT">Your chapter title</label><input id="chT" maxlength="60" placeholder="The studio that never sleeps" autocomplete="off"><label for="chB">What happens in it?</label><textarea id="chB" rows="3" maxlength="600" placeholder="A few lines is plenty."></textarea><button class="pb-send" type="submit">[ Send it to us &rarr; ]</button></form>','plain write-pg','ch6'),
 PG(15,f'<p class="press">ShopOS Press</p>{G("Reviews:","pending.")}<p class="hand">*we only just started</p>','cover pb-back'),
]
mq=''.join(f'<a href="#{k}" data-go="{k}">{t.replace("|"," ")}</a><i>(chapter {i+1})</i>' for i,(k,t) in enumerate(CH))
bw=f'''<section class="sheet press-sheet" style="--g:var(--black)" id="top" aria-label="The ShopOS playbook, a book you can open"><div class="stage">
  <h1 class="vh">Build the playbook with us</h1>
  <div class="mq" aria-label="Chapters"><div class="mq-run">{mq}{mq}</div></div>
  <div class="pb-desk"><div class="pb-book" data-state="shut"><div class="pages">{''.join(pages)}</div></div></div>
  <div class="ctl">
    <span class="when-shut"><button type="button" data-do="open">[ Open book + ]</button><button type="button" data-do="details" aria-expanded="false" aria-controls="det">[ Details + ]</button></span>
    <span class="when-open"><button type="button" data-do="prev" aria-label="Previous pages">[ &larr; ]</button><b class="pb-at" aria-live="polite">1 of 8</b><button type="button" data-do="next" aria-label="Next pages">[ &rarr; ]</button><button type="button" data-do="close">[ Close &times; ]</button></span>
  </div>
  <dl class="det" id="det" hidden><div><dt>Format</dt><dd>A partnership</dd></div><div><dt>Pages</dt><dd>Unfinished</dd></div><div><dt>Price</dt><dd>You keep your P&amp;L</dd></div><div><dt>Ships</dt><dd>Two weeks after hello</dd></div></dl>
  <p class="tag">Build the playbook with us.</p>
</div></section>
'''
bw+=last('lilac','Got a chapter','in you?',[('hi@shopos.ai','mailto:hi@shopos.ai?subject=I%27ve%20got%20a%20chapter'),('Why we do this','theory.html')])
page('build','Build with us | ShopOS','For founders of creative and marketing studios: open the ShopOS playbook, keep your business, your P&L and your name, and write the next chapter with us.',bw,'p-build',js=['press'],
 search='Build with us, the ShopOS page for studio founders, made as a book you open and turn: The Playbook, for studios that already build. Chapters: one brain, lots of studios (shared intelligence, your business stays yours); you keep the keys (P&L, clients, name, team, how you sell) and what ShopOS brings (the lab, Brand Memory, people, other studios, introductions); we take the brakes off (studios already on AI); who we look for (a real business, already on AI, room to run, a reason to fit, owners who run it); hi to handshake (say hi, get to know each other, a term sheet within two weeks, plug in the lab, grow); and chapter six, which the founder writes and sends to ShopOS.')

# ---------- experiments ----------
# round 20: Sai: "a lab shelf of the coolest experiments", one screen, no scroll, everything clicks through to GitHub.
# only public repos go on the shelf (checked 23 Dec 2026). private ones (Shell, the Warehouse UI, DIM, Kidoflix...) stay off until Sai says.
LAB=[('Presence','A ShopOS mark that breathes, in shaders.','saitec/shopos-presence','https://saitec.github.io/shopos-presence/','odd/disco','A disco ball with legs'),
 ('Roll-up Sim','Buy studios. Try not to go broke.','saitec/ai-rollup-simulation','https://saitec.github.io/ai-rollup-simulation/','cast/gumball','A gumball machine'),
 ('Living Storefronts','Shops that move when you look.','saitec/living-storefronts','https://saitec.github.io/living-storefronts/','cast/sunflower','A sunflower in a pot'),
 ('Content Factory','Where new content formats get tested.','vedantvaibhav/content-factory','','cast/sewing','A sewing machine'),
 ('Gibbon','A Mac app that recuts long videos.','saitec/gibbon','','cast/phones','A pair of old headphones'),
 ('January Drop','Next month&rsquo;s features, a folder each.','saitec/sloosh-january-drop','','cast/scooter','A blue kick scooter'),
 ('This website','Paper, rips and all. You&rsquo;re in it.','saitec/shopos-wild','https://saitec.github.io/shopos-wild/','cast/roller','A paint roller dripping yellow')]
items=''.join(f'''<li class="lb-it" style="--i:{n}"><a class="lb-obj" href="https://github.com/{r}" target="_blank" rel="noopener" aria-label="{E(t)}: open the code on GitHub">{I(p,alt)}</a>
  <div class="lb-tag"><small>No. {n+1:02d}</small><b>{t}</b><span>{d}</span><p><a href="https://github.com/{r}" target="_blank" rel="noopener">code &#8599;</a>{f'<a href="{u}" target="_blank" rel="noopener">live &#8599;</a>' if u else ''}</p></div></li>''' for n,(t,d,r,u,p,alt) in enumerate(LAB))
items+='<li class="lb-it lb-free" style="--i:7"><a class="lb-obj" href="mailto:hi@shopos.ai?subject=An%20experiment%20for%20the%20shelf" aria-label="This spot is free: email us an experiment"><i>?</i></a><div class="lb-tag"><small>No. 08</small><b>This spot&rsquo;s free.</b><span>Got an experiment? Bring it.</span><p><a href="mailto:hi@shopos.ai?subject=An%20experiment%20for%20the%20shelf">say hi &#8599;</a></p></div></li>'
ex=f'''<section class="sheet lb-lab" style="--g:var(--green)" id="top"><div class="stage">
  <h1 class="lb-h">{F('The lab|shelf.',boil=True,k='wave').replace('data-k','data-now data-k')}</h1>
  <p class="lb-sign">Do touch.<small>Everything opens its code.</small></p>
  <ul class="lb-shelf">{items}</ul>
  <p class="lb-note">*Some of our experiments are private. These are the ones anyone can open. The client ones live in <a href="stories.html">stories</a>.</p>
</div></section>'''
page('experiments','Experiments | ShopOS','The ShopOS lab shelf: our favourite experiments, each one a click away from its code.',ex,'p-experiments p-shelf',js=['shelf'],
 search='The ShopOS lab shelf: experiments you can open on GitHub. Presence (a ShopOS mark that breathes, in shaders), the AI Roll-up Simulation game, Living Storefronts, Content Factory, Gibbon (a Mac app that recuts long videos), the Sloosh January drop, and the code for this website, plus a free spot for your own experiment.')

# (the private changelog for Sid is kept out of this public copy)
