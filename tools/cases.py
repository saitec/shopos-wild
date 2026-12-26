# writes site/stories.html and one long story per stories/<id>.md as site/case-<id>.html. Edit the words in stories/.
# PUBLIC=1 leaves out what may not go public yet: stories in HOLD (none now), and empty picture frames
import os,re,html as X
# round 24: every story says goodbye in its own way
END={'cosmix': 'Still|hungry?', 'derby': 'Ride|on.', 'myavni': 'Another|hug?', 'oddgiraffe': 'Reading|ahead?', 'necesera': 'Just five|more minutes.', 'vanheusen': 'The ants|march on.', 'dressfolk': 'Next|oasis.', 'holydrip': 'Got a|spare goat?', 'shein': 'More|legs.', 'cred': 'Ooh.|Shiny.', 'bearhouse': 'Bear|with us.', 'redchief': 'Charge|on.', 'hometown': 'Next|room.', 'bummer': 'Monkey|see more.', 'opptra': 'Plenty of|arms free.', 'lukson': 'Dig|deeper.', 'eustress': 'Breathe.|Carry on.', 'shoemart': 'Another|pair?', 'petsy': "Who's a|good read?", 'confluxe': 'Next on|the belt.', 'celio': 'Waddle|on.', 'pointtaken': 'A last|point.'}
exec(open('tools/shell.py').read())
PUBLIC=os.environ.get('PUBLIC')=='1';HOLD={'popclub'}
# id: creature, its alt, paper colour, side it stands on, logo file, tags
Z=dict(cosmix=('pea','A pea pod with huge arms lifting a barbell made of protein scoops','green','l','cosmix.svg','ads'),
derby=('denim','A horse in a full denim suit with a clover behind its ear','sky','r','derby-jeans.webp','ads film catalog'),
vanheusen=('ant','An ant carrying a whole clothes shop on its back','pink','l','van-heusen.webp','film'),
dressfolk=('camel','A camel wearing a silk saree and marigolds','orange','r','dressfolk.webp','ads'),
shein=('centipede','A centipede in sunglasses with a different shoe on every foot','lilac','l','shein.webp','catalog'),
oddgiraffe=('giraffe','A giraffe in a cardigan balancing a tower of notebooks','yellow','l','odd-giraffe.webp','ads'),
holydrip=('goatshoes','A goat in four neon sneakers and a gold chain, standing on shoe boxes','cobalt','r','holydrip.webp','catalog'),
necesera=('sloth','A sloth in satin pyjamas on a beanbag','lilac','r','necesera.webp','ads'),
cred=('magpie','A magpie in a dinner jacket and white gloves, holding a gold watch on a cushion','red','l','cred.webp','catalog'),
bearhouse=('bigbear','A brown bear flexing in an olive camp collar shirt','yellow','r','the-bear-house.webp','film catalog'),
petsy=('corgi','A corgi in a cape and sunglasses on a skateboard','sky','r','petsy.webp','ads'),
celio=('penguin','A king penguin in a linen shirt and straw hat with a baguette','green','l','celio.webp','catalog film'),
myavni=('polar','A polar bear hugging a hot water bottle','pink','r','my-avni.webp','ads'),
popclub=('roo','A kangaroo mid-jump, its pouch spilling shopping and popcorn','orange','l','','catalog'),
redchief=('buffalo','A water buffalo in four polished leather boots, a shoe brush behind its ear','sky','l','red-chief.webp','cro'),
bummer=('baboon','A baboon looking over its shoulder in pineapple boxer shorts','pink','r','bummer.webp','cro'),
shoemart=('ostrich','An ostrich wearing one trainer and one gold heel','lilac','l','shoemart.webp','cro'),
lukson=('mole','A mole in a lab coat and diamonds, inspecting a stone with tweezers','green','r','lukson-jewels.webp','cro'),
pointtaken=('porcupine','A porcupine with a sticky note on nearly every quill','yellow','l','point-taken.webp','cro'),
hometown=('hermit','A hermit crab with a whole living room for a shell','sky','r','hometown.webp','workshop'),
eustress=('capybara','A calm capybara with a kettlebell on its head and three alarm clocks around it','orange','l','eustress-life.webp','workshop'),
confluxe=('pelican','A pelican with a beak full of handbags, shoes and scarves','lilac','r','confluxe.webp','workshop'),
opptra=('inky','An octopus with a different product in every arm','cobalt','l','opptra.webp','workshop'))
ORDER=[k for k in 'cosmix derby myavni oddgiraffe necesera vanheusen dressfolk holydrip shein cred bearhouse redchief hometown bummer opptra lukson eustress shoemart petsy confluxe celio pointtaken popclub'.split() if k not in HOLD]
ILL='Made up by us, on Sloosh. The rest of the page is true.'
# pictures we have. slot number -> files, caption. The rest stay as empty frames that say what belongs there
M={'cosmix':{1:(['pea-kitchen'],ILL)},'dressfolk':{1:(['camel-calendar'],ILL)},'necesera':{1:(['sloth-button'],ILL)},'oddgiraffe':{1:(['giraffe-desk'],ILL)},'petsy':{1:(['corgi-crowd'],ILL)},
'cred':{1:(['watch-split'],'The same watch on grey, then on peach. An example, made on Sloosh.')},'bearhouse':{1:(['bear-bus'],ILL)},'holydrip':{1:(['sneaker-flip'],'A star here is upside down. That is the whole problem. An example, made on Sloosh.')},
'popclub':{1:(['roo-market'],ILL)},
'derby':{1:(['derby-1','derby-2','derby-3','derby-4'],'The same Derby T-shirt, in four pictures, with no photographer waiting for the sun.'),2:(['derby-film'],'An old car, a race track and two men. Derby\'s own film.')},
'celio':{1:(['celio-paris'],'Celio at the Eiffel Tower. Everybody else is in a hurry.'),3:(['celio-window'],'A shop window that performs.')},
'shein':{1:(['shein-in','shein-out'],'In: trousers on a mannequin. Out: trousers with a life.')},
**{k:{1:(['scene-'+k],ILL)} for k in 'redchief bummer shoemart lukson pointtaken hometown eustress confluxe opptra'.split()},
'vanheusen':{2:(['vh-cover'],'Watch the film on YouTube: This Onam, Bring an Upgrade Home.')}}
# extra pictures, after section n
EX={'cosmix':{2:(['../story-cosmix'],'Cosmix plant protein, in person.'),4:(['cosmix-mango'],'The mango one. A limited edition, and it says so on the bag.'),5:(['cosmix-cacao'],'The cacao one. Read the label, everybody else does.')},'dressfolk':{5:(['../story-dressfolk'],'A Dressfolk saree, sitting well.')},'necesera':{5:(['../story-necesera'],'NeceSera, dressed for nothing in particular.')},'oddgiraffe':{5:(['../story-oddgiraffe'],'An Odd Giraffe wallet among the flowers.')},'petsy':{6:(['../story-petsy'],'Petsy, waiting for a train.')},'myavni':{1:(['polar-parcel'],ILL),5:(['../story-myavni'],'My Avni cotton pads.')},
'derby':{4:(['derby-5','derby-6','derby-7'],'Catalog pictures. Same brand, three moods.'),5:(['horse-chair'],ILL)},'celio':{4:(['celio-1','celio-2','celio-3'],'The same wardrobe in three places.'),1:(['penguin-rack'],ILL)},
'shein':{4:(['shein-1','shein-2','shein-3'],'Finished pictures from three different products.'),2:(['centipede-pile'],ILL)},'vanheusen':{4:(['ants-march'],ILL)}}
GONE=set() # pictures already shown bigger, higher up the page
def fields(t):
    h,b=open(t).read().split('\n---\n',1);d=dict(re.match(r'(\w+): ?(.*)',l).groups() for l in h.split('\n') if l.strip());return d,b
def pairs(s): return [tuple(x.strip() for x in p.split('|',1)) for p in s.split(';;') if '|' in p]
E=lambda s:re.sub(r'\*\*(.+?)\*\*',r'<strong>\1</strong>',X.escape(s,quote=False))
def pic(n,alt):
    W,H=Image.open(f'site/img/stories/{n}.webp').size;return f'<img src="img/{("stories/"+n).replace("stories/../","")}.webp" width="{W}" height="{H}" alt="{X.escape(alt)}" loading="lazy">'
def figure(files,cap,alts):
    files=[f for f in files if f not in GONE]
    if not files: return ''
    if files[0].endswith('-film') or files[0].endswith('-window'):
        f=files[0];W,H=Image.open(f'site/img/stories/{f}.webp').size;inner=f'<video controls playsinline preload="none" poster="img/stories/{f}.webp" width="{W}" height="{H}" aria-label="{X.escape(alts[0])}"><source src="img/stories/{f}.mp4" type="video/mp4"></video>'
    else: inner=''.join(pic(n,alts[min(i,len(alts)-1)]) for i,n in enumerate(files))
    if files==['vh-cover']: inner=f'<a href="https://youtu.be/-4x20TuTdmA" class="yt">{inner}<span class="btn">Play it on YouTube</span></a>'
    return f'<figure class="fig n{len(files)}"><div>{inner}</div><figcaption>{E(cap)}</figcaption></figure>'
def frame(kind,descs): # a space kept for a real picture
    if PUBLIC: return ''
    return ''   # no picture yet: the page reads on without a hole. The list is in notes/case-media-needed.md
def body(sid,b):
    global GONE;GONE=used(sid)
    out=[];n=sec=0;heads=[];ul=[];inb=False
    def flush():
        if ul:
            if inb: out.append(f'<ul class="ticks" data-n="{len(ul)}">'+''.join(f'<li><label><input type="checkbox"><span>{E(x)}</span></label></li>' for x in ul)+'</ul><p class="score" role="status">Tick what you already do. Be honest.</p>')
            else: out.append('<ul>'+''.join(f'<li>{E(x)}</li>' for x in ul)+'</ul>')
            ul.clear()
    def extra():
        if sec in EX.get(sid,{}): f,c=EX[sid][sec];out.append(figure(f,c,[c]))
    for l in b.strip().split('\n'):
        l=l.strip()
        if l.startswith('- '): ul.append(l[2:]);continue
        flush()
        if not l: continue
        if l.startswith('## '):
            extra();out.append('</div><!--/band-->' if inb else '');inb=l[3:].lower().startswith('steal');out.append('<!--band--><div class="band">' if inb else '');sec+=1;t=l[3:];steal=' class="steal"' if t.lower().startswith('steal') else '';heads.append(t);out.append(f'<h2 id="s{sec}"{steal} data-k="{"wave drop roll sprout swing spread".split()[(sec+len(sid))%6]}">{E(t)}</h2>');continue
        m=re.match(r'\[(\w+): ?(.*)\]$',l)
        if not m: out.append(f'<p>{E(l)}</p>');continue
        k,v=m.groups();P=[x.strip() for x in v.split('|')]
        if k=='pull': out.append(f'<p class="pull"><span>{E(v)}</span></p>')
        elif k=='quote': out.append(f'<figure class="said"><blockquote>{E(P[0])}</blockquote><figcaption>{E(P[1])}</figcaption></figure>')
        else:
            n+=1;D=P[1:] if k=='image' else P[:1]
            if n in M.get(sid,{}): f,c=M[sid][n];out.append(figure(f,c,D))
            else: out.append(frame(k,D))
    flush();extra();out.append('</div><!--/band-->' if inb else '');return '\n'.join(x for x in out if x),heads
def brand(sid,name):
    f=Z[sid][4]
    if not f: return f'<b class="client word">{name}</b>'
    W,H=(160,30) if f.endswith('svg') else Image.open('site/img/logos/'+f).size;k=min(1,(W/H/3.4)**.5 if W/H<3.4 else 1);return f'<img class="client" src="img/logos/{f}" width="{W}" height="{H}" alt="{name}" style="--lk:{k:.2f}">'
exec(open('tools/short.py').read())
exec(open('tools/jobs.py').read())
SB={s[0]:s for s in STUDIOS};ALL={k:fields(f'stories/{k}.md') for k in ORDER}
def card(sid,i=0,big=False):
    d=ALL[sid][0];c,alt,g,side=Z[sid][:4];st=pairs(d['stats']);top=st[1 if sid=='holydrip' else 0] if st else 0;num=f'<span class="nl">{E(top[1])}</span><b class="n" style="--w:{w(top[0]):.2f}">{E(top[0])}</b>' if st else ''
    return f'<li class="cd{" big" if big else ""}{" blue" if g=="cobalt" else ""}{" hasn" if st else ""}" data-t="{Z[sid][5]}{" num" if st else ""}" style="--g:var(--{g})"><a href="case-{sid}.html">{I("cast/"+c,"")}{num}<h3>{E(d["headline"])}</h3><p>{E(d["card"])}</p><div class="lg">{brand(sid,d["brand"])}</div></a></li>'
NONUM=dict(redchief='No number yet. Here is a buffalo in good boots.',hometown='No number. A crab with a sofa, though.',bummer='No number yet. The baboon is working on it.',opptra='No number. The arms are all busy.',lukson='No number yet. The mole is still looking.',eustress='No number. Everybody was very relaxed about it.',shoemart='No number yet. The other shoe has to drop.',petsy='No number. The corgi says it went well.',confluxe='No number yet. The pelican has its mouth full.',celio='No number. We looked. The penguin looked too.',pointtaken='No number yet. It is on a sticky note somewhere.',popclub='No number yet. It may be in the pouch.')
# HolyDrip: be the quality check for a minute (site/spot.js)
WALL='''<section class="sheet spot" style="--g:var(--orange)" id="spot"><div class="stage">
  <h2>{0}</h2>
  <p class="tell" id="spotSay" role="status">Find the shoe with the upside-down star. Go.</p>
  <div class="spot-wall" id="spotWall" role="group" aria-label="A wall of the same sneaker. There is a star upside down"></div>
</div></section>'''.format(F("Somebody has made|a mistake.",k='drop'))
# one moment of its own per story. The crowds are drawn to scale from the published numbers (site/swarm.js)
SW=dict(vanheusen=('All these ants|carry a shop.','After a few days of shooting, every shop here got its own ad with its own name in it.',[('Shoot days',3),('What came out',10000)],0,'pink'),
 cred=('A magpie here|is wrong.','Show somebody all of them and they see wallpaper. Show them fourteen and they see the odd one.',[('All 1,730',1730),('A batch',14)],'odd','red'),
 shein=('Every centipede|is a try.','The bright ones got used. It took about 17 tries to get one good picture. Now it takes about two.',[('A year ago',1700,17),('Today',1700,2)],'kept','lilac'),
 dressfolk=('Put a camel in.|Get a herd back.','Every camel is a rupee. That is sales, before you pay for the cloth and the postage.',[('Into the ads',150),('Back in sales',450)],0,'orange'),
 cosmix=('Plant a little.|Pick a lot.','Every pea pod is the same slice of Shopify sales. There were seven times as many within months.',[('Before',120),('Months later',840)],0,'green'),
 necesera=('Twice the sloths.|Same hurry.','Every sloth is the same slice of revenue. It took a few months. They would not be rushed.',[('Before',200),('A few months on',400)],0,'lilac'),
 oddgiraffe=('More giraffes|than before.','A hundred before, two hundred and twenty after. Every giraffe is the same slice of revenue.',[('Before',100),('After',220)],0,'yellow'),
 derby=('Same money in.|More horses out.','Every horse is a rupee the ads brought back. They brought back 114% more, for the same spend.',[('Before',100),('After',214)],0,'sky'),
 myavni=('These bears|came back.','For every hundred who used to come back, a hundred and forty do now. That is what 40% looks like in bears.',[('Before',100),('After',140)],0,'pink'))
def moment(sid):
    if sid in SW:
        h,t,m,kind,g=SW[sid]
        return f'''<section class="sheet swarm" style="--g:var(--{g})" id="crowd" data-kind="{kind or ''}"><div class="stage"><canvas id="swarm" data-src="img/cast/{Z[sid][0]}.webp" role="img" aria-label="{X.escape(h.replace('|',' '))}"></canvas>
  <h2>{F(h,'',True,k='drop')}</h2>
  <div class="tell"><p>{t}</p><p class="mk" role="group" aria-label="Compare">{''.join(f'<button type="button" class="btn" data-n="{x[1]}" data-keep="{x[2] if len(x)>2 else 0}" aria-pressed="false">{x[0]}</button>' for x in m)}</p><p id="swSay" role="status"></p></div>
</div></section>'''
    if sid=='hometown': return f'''<section class="sheet fits" style="--g:var(--orange)" id="crowd"><div class="stage">
  <h2>{F('Will it|fit?',k='drop')}</h2>
  <div class="ft-hall" aria-hidden="true"><i class="ft-door"></i>{I('cast/hermit','','ft-crab')}</div>
  <div class="tell"><p>The door is 90 cm wide. Pick a sofa, then push.</p><label><span>Sofa, <output id="ftW">210</output> cm</span><input id="ftR" type="range" min="60" max="240" step="10" value="210"></label><p class="mk"><button type="button" class="btn" id="ftPush">Push</button></p><p id="ftOut" role="status"></p></div>
</div></section>'''
    if sid=='celio': return f'''<section class="sheet jobs7" style="--g:var(--pink)" id="crowd"><div class="stage">
  <h2>{F('Give this|shirt|more|jobs.',k='drop')}</h2>
  <div class="j7" data-j="0"><div class="j7-f">{pic('celio-1','A man in a Celio shirt').replace('loading="lazy"','decoding="async"')}<span class="j7-t"></span></div></div>
  <div class="tell"><p>It is the same picture every time. Give it a job.</p><p class="mk" id="j7">{''.join(f'<button type="button" class="btn" aria-pressed="{"true" if i==0 else "false"}">{t}</button>' for i,t in enumerate(['Website','Marketplace','Social','Poster','Shop window','Email','Diwali card']))}</p><p id="j7Say" role="status"></p></div>
</div></section>'''
    return ''
COOK='<li class="cook" aria-hidden="false"><b>Still cooking.</b><p>No numbers on these yet. Some are workshops, some are new. The animals are ready, though.</p></li>'
words=lambda b:len(re.sub(r'\[.*?\]','',b).split())
for i,sid in enumerate(ORDER):
    d,b=ALL[sid];c,alt,g,side=Z[sid][:4];art,heads=body(sid,b);st=pairs(d['stats']);S=[SB[x.strip()] for x in d['studio'].split(',')]
    nums='<ul class="nums">'+''.join(f'<li><span>{E(t)}</span><b data-tick>{E(a)}</b></li>' for a,t in st)+'</ul>' if st else f'<p class="nonum">{NONUM.get(sid,"No number for this one. The story owns up to why.")}</p>'
    facts='<dl>'+''.join(f'<div><dt>{E(a)}</dt><dd>{E(t)}</dd></div>' for a,t in pairs(d['facts']))+'</dl>'
    power=''.join(f'<{("a href="+chr(34)+s[3]+chr(34)) if s[3] else "div"} class="pw">{I(s[1],s[2])}<span>{s[5]}</span></{"a" if s[3] else "div"}>' for s in S)
    keep=f'<p class="keep">{E(st[0][1])} <b>{E(st[0][0])}</b></p>' if st else ''
    if 'class="steal"' in art: a,z=art.split('class="steal"',1);art=a+'class="steal"'+z.replace('Be honest.</p>','Be honest.</p><button class="btn take" type="button">Take the list</button>',1)
    m=re.search(r'<!--band-->(.*?)<!--/band-->',art,re.S);steal=m.group(1) if m else '';art=art.replace(m.group(0),'') if m else art;rest=[(k,h) for k,h in enumerate(heads) if not h.lower().startswith('steal')]
    others=[ORDER[(i+k)%len(ORDER)] for k in (1,4,7)]
    page('case-'+sid,f'{d["headline"]} | {d["brand"]} and ShopOS',X.escape(d['card']),f'''<section class="sheet st-top {side}" style="--g:var(--{g})"><div class="stage">
  <div class="hl"><a class="back" href="stories.html">All the stories</a><h1{" class=lng" if len(d["headline"])>44 else ""} data-now data-k="{HOWS[i%len(HOWS)] if (HOWS:=['drop','spread','swing','sprout','wave']) else ''}">{E(d["headline"])}</h1>
  <div class="tale"><div>{brand(sid,d["brand"])}</div><p>{E(d["dek"])}</p></div></div>
  {I("cast/"+c,alt,"star "+c,'fetchpriority="high"')}
</div></section>
<section class="sheet st-num"><div class="stage">{nums}{facts}</div></section>
{scene(sid)}{WALL if sid=="holydrip" else ""}{moment(sid)}{job(sid)}{"" if sid=="dressfolk" else outw(sid)}<section class="sheet stealing" style="--g:var(--yellow)" id="steal"><div class="stage prose">{steal[:steal.rindex("</div>")] if steal.rstrip().endswith("</div>") else steal}<p class="folded"><button class="btn" type="button" id="more" aria-expanded="false" aria-controls="read">Read all of it</button><span>The long version takes about {round(words(b)/240)} minutes. Bring tea.</span></p>{"</div>" if steal.rstrip().endswith("</div>") else ""}</div></section>
<section class="sheet long" id="read" hidden="until-found"><div class="stage">
  <aside class="rail"><nav aria-label="In this story"><ol>{''.join(f'<li><a href="#s{k+1}">{E(h)}</a></li>' for k,h in rest)}</ol></nav>{keep}<div class="power"><p>Powered by</p>{power}</div></aside>
  <article class="prose"><details class="toc"><summary>In this story</summary><ol>{''.join(f'<li><a href="#s{k+1}">{E(h)}</a></li>' for k,h in rest)}</ol></details>
{art}
  </article>
  <i class="walk" aria-hidden="true">{I("cast/"+c)}</i>
</div></section>
<section class="sheet st-more" style="--g:var(--{[c for c in ('orange','green','pink','sky','lilac','red') if c!=g][sum(map(ord,sid))%5]})"><div class="stage">
  <h2>{F(END.get(sid,'More odd|animals.'),k=('tumble','drop','swing','scatter','roll','slab')[len(sid)%6])}</h2>
  <ol class="nexts">{''.join(f'<li><a href="case-{o}.html" style="--g:var(--{Z[o][2]})"><span>{E(ALL[o][0]["headline"])}</span><i class="lg">{brand(o,ALL[o][0]["brand"])}</i></a></li>' for o in others)}</ol>
  <p class="btns"><a class="btn" href="tasting.html">Do this for my brand</a><a class="btn pale" href="stories.html">All the stories</a></p>
</div></section>''','tall',js=['ticks','jobs']+(['spot'] if sid=='holydrip' else ['swarm'] if sid in SW or sid in('hometown','celio') else []))
    print('   words',words(b))
feat=ORDER[:];SPAN=6-(2+sum(4 if n in(0,5,10,11,16,21) else 2 for n in range(len(feat))))%6
yours=f'<li class="cd yours{" big" if SPAN>3 else ""}" data-t="" style="--g:var(--black);--sp:{SPAN}"><a href="tasting.html"><div class="lg"><span class="client word">You?</span></div>{I("big/empty","")}<h3>Your story goes here</h3><p>We work with select brands whose ambition is as crazy as ours. Come in for a tasting.</p><span class="btn">Do this for my brand</span></a></li>'
page('stories','Customer stories | ShopOS','What happened to the brands that let us in: short, true and a bit odd.',f'''<section class="sheet st-hero" style="--g:var(--lilac)"><div class="stage">
  <h1>{F('Customer','',boil=True,k='wave').replace('data-k','data-now data-k')} {F('stories.','',True,True,k='drop').replace('data-k','data-now data-k')}</h1>
  <p class="lead">Short, true, and told by whoever stayed latest.</p>
  <div class="troupe" aria-hidden="true">{''.join(I("cast/"+Z[k][0],'','t'+str(n)) for n,k in enumerate(['derby','celio','bearhouse','shein','cred']) if k in Z)}</div>
</div></section>
{real('party','green','The party was','one sofa.','Van Heusen wanted a mansion, a crowd and fireworks. The sofa is real. So is the jump.','720/434','Slide between the green screen shoot and the finished Van Heusen film')}
<section class="sheet st-list"><div class="stage">
  <div class="sift" role="group" aria-label="Show stories about"><button type="button" aria-pressed="true" data-f="">Everything</button><button type="button" aria-pressed="false" data-f="num">Has a number</button><button type="button" aria-pressed="false" data-f="ads">Ads that sell</button><button type="button" aria-pressed="false" data-f="catalog">Catalogs</button><button type="button" aria-pressed="false" data-f="film">Films</button><button type="button" aria-pressed="false" data-f="cro">Pages that sell</button><button type="button" aria-pressed="false" data-f="workshop">Workshops</button></div>
  <ul class="cards" id="cards">{''.join(card(k,n,n in(0,5,10,11,16,21))+(COOK if n==10 else '') for n,k in enumerate(feat))}{yours}</ul>
</div></section>''','stories',js=['real'])
