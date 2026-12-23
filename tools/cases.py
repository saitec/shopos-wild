# writes site/stories.html and one long story per stories/<id>.md as site/case-<id>.html. Edit the words in stories/.
# PUBLIC=1 leaves out what may not go public yet: stories in HOLD (none now), and empty picture frames
import os,re,html as X
exec(open('tools/shell.py').read())
PUBLIC=os.environ.get('PUBLIC')=='1';HOLD=set()
# id: creature, its alt, paper colour, side it stands on, logo file, tags
Z=dict(cosmix=('pea','A pea pod with huge arms lifting a barbell made of protein scoops','green','l','cosmix.svg','ads'),
derby=('denim','A horse in a full denim suit with a clover behind its ear','sky','r','derby-jeans.webp','ads film catalog'),
vanheusen=('ant','An ant carrying a whole clothes shop on its back','pink','l','van-heusen.webp','film'),
dressfolk=('camel','A camel wearing a silk saree and marigolds','orange','r','dressfolk.webp','ads'),
shein=('centipede','A centipede in sunglasses with a different shoe on every foot','lilac','l','shein.webp','catalog'),
oddgiraffe=('giraffe','A giraffe in a cardigan balancing a tower of notebooks','yellow','l','odd-giraffe.webp','ads'),
holydrip=('goatshoes','A goat in four neon sneakers and a gold chain, standing on shoe boxes','cobalt','r','','catalog'),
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
pointtaken=('porcupine','A porcupine with a sticky note on nearly every quill','yellow','l','','cro'),
hometown=('hermit','A hermit crab with a whole living room for a shell','sky','r','hometown.webp','workshop'),
eustress=('capybara','A calm capybara with a kettlebell on its head and three alarm clocks around it','orange','l','eustress-life.webp','workshop'),
confluxe=('pelican','A pelican with a beak full of handbags, shoes and scarves','lilac','r','confluxe.webp','workshop'),
opptra=('inky','An octopus with a different product in every arm','cobalt','l','opptra.webp','workshop'))
ORDER=[k for k in 'cosmix derby redchief vanheusen hometown dressfolk bummer shein oddgiraffe opptra holydrip lukson necesera cred eustress bearhouse shoemart petsy confluxe celio pointtaken myavni popclub'.split() if not(PUBLIC and k in HOLD)]
ILL='Made up by us, on Sloosh. The rest of the page is true.'
# pictures we have. slot number -> files, caption. The rest stay as empty frames that say what belongs there
M={'cosmix':{1:(['pea-kitchen'],ILL)},'dressfolk':{1:(['camel-calendar'],ILL)},'necesera':{1:(['sloth-button'],ILL)},'oddgiraffe':{1:(['giraffe-desk'],ILL)},'petsy':{1:(['corgi-crowd'],ILL)},
'cred':{1:(['watch-split'],'The same watch on grey, then on peach. An example, made on Sloosh.')},'bearhouse':{1:(['bear-bus'],ILL)},'holydrip':{1:(['sneaker-flip'],'One of these stars is upside down. That is the whole problem. An example, made on Sloosh.')},
'popclub':{1:(['roo-market'],ILL)},
'derby':{1:(['derby-1','derby-2','derby-3','derby-4'],'One Derby T-shirt, four pictures, no photographer waiting for the sun.'),2:(['derby-film'],'Two men, one old car, a race track. Derby\'s own film.')},
'celio':{1:(['celio-paris'],'Celio at the Eiffel Tower. Everybody else is in a hurry.'),3:(['celio-window'],'A shop window that performs.')},
'shein':{1:(['shein-in','shein-out'],'In: trousers on a mannequin. Out: trousers with a life.')},
**{k:{1:(['scene-'+k],ILL)} for k in 'redchief bummer shoemart lukson pointtaken hometown eustress confluxe opptra'.split()},
'vanheusen':{2:(['vh-cover'],'Watch the film on YouTube: This Onam, Bring an Upgrade Home.')}}
# extra pictures, after section n
EX={'cosmix':{2:(['../story-cosmix'],'Cosmix plant protein, in person.')},'dressfolk':{5:(['../story-dressfolk'],'A Dressfolk saree, sitting well.')},'necesera':{5:(['../story-necesera'],'NeceSera, dressed for nothing in particular.')},'oddgiraffe':{5:(['../story-oddgiraffe'],'An Odd Giraffe wallet among the flowers.')},'petsy':{6:(['../story-petsy'],'Petsy, waiting for a train.')},'myavni':{1:(['polar-parcel'],ILL),5:(['../story-myavni'],'My Avni cotton pads.')},
'derby':{4:(['derby-5','derby-6','derby-7'],'Catalog pictures. Same brand, three moods.'),5:(['horse-chair'],ILL)},'celio':{4:(['celio-1','celio-2','celio-3'],'Three places, one wardrobe.'),1:(['penguin-rack'],ILL)},
'shein':{4:(['shein-1','shein-2','shein-3'],'Three finished pictures from three different products.'),2:(['centipede-pile'],ILL)},'vanheusen':{4:(['ants-march'],ILL)}}
def fields(t):
    h,b=open(t).read().split('\n---\n',1);d=dict(re.match(r'(\w+): ?(.*)',l).groups() for l in h.split('\n') if l.strip());return d,b
def pairs(s): return [tuple(x.strip() for x in p.split('|',1)) for p in s.split(';;') if '|' in p]
E=lambda s:re.sub(r'\*\*(.+?)\*\*',r'<strong>\1</strong>',X.escape(s,quote=False))
def pic(n,alt):
    W,H=Image.open(f'site/img/stories/{n}.webp').size;return f'<img src="img/{("stories/"+n).replace("stories/../","")}.webp" width="{W}" height="{H}" alt="{X.escape(alt)}" loading="lazy">'
def figure(files,cap,alts):
    if files[0].endswith('-film') or files[0].endswith('-window'):
        f=files[0];W,H=Image.open(f'site/img/stories/{f}.webp').size;inner=f'<video controls playsinline preload="none" poster="img/stories/{f}.webp" width="{W}" height="{H}" aria-label="{X.escape(alts[0])}"><source src="img/stories/{f}.mp4" type="video/mp4"></video>'
    else: inner=''.join(pic(n,alts[min(i,len(alts)-1)]) for i,n in enumerate(files))
    if files==['vh-cover']: inner=f'<a href="https://youtu.be/-4x20TuTdmA" class="yt">{inner}<span class="btn">Play it on YouTube</span></a>'
    return f'<figure class="fig n{len(files)}"><div>{inner}</div><figcaption>{E(cap)}</figcaption></figure>'
def frame(kind,descs): # a space kept for a real picture
    if PUBLIC: return ''
    return f'<figure class="fig n{len(descs)} wait {kind}"><div>'+''.join(f'<p><b>{"Film" if kind=="video" else "Picture"} goes here</b>{E(d[0].upper()+d[1:])}.</p>' for d in descs)+'</div></figure>'
def body(sid,b):
    out=[];n=sec=0;heads=[];ul=[]
    def flush():
        if ul: out.append('<ul>'+''.join(f'<li>{E(x)}</li>' for x in ul)+'</ul>');ul.clear()
    def extra():
        if sec in EX.get(sid,{}): f,c=EX[sid][sec];out.append(figure(f,c,[c]))
    for l in b.strip().split('\n'):
        l=l.strip()
        if l.startswith('- '): ul.append(l[2:]);continue
        flush()
        if not l: continue
        if l.startswith('## '):
            extra();sec+=1;t=l[3:];steal=' class="steal"' if t.lower().startswith('steal') else '';heads.append(t);out.append(f'<h2 id="s{sec}"{steal} data-k="{"wave drop roll sprout swing spread".split()[(sec+len(sid))%6]}">{E(t)}</h2>');continue
        m=re.match(r'\[(\w+): ?(.*)\]$',l)
        if not m: out.append(f'<p>{E(l)}</p>');continue
        k,v=m.groups();P=[x.strip() for x in v.split('|')]
        if k=='pull': out.append(f'<p class="pull"><span>{E(v)}</span></p>')
        elif k=='quote': out.append(f'<figure class="said"><blockquote>{E(P[0])}</blockquote><figcaption>{E(P[1])}</figcaption></figure>')
        else:
            n+=1;D=P[1:] if k=='image' else P[:1]
            if n in M.get(sid,{}): f,c=M[sid][n];out.append(figure(f,c,D))
            else: out.append(frame(k,D))
    flush();extra();return '\n'.join(out),heads
def brand(sid,name):
    f=Z[sid][4]
    if not f: return f'<b class="client word">{name}</b>'
    W,H=(160,30) if f.endswith('svg') else Image.open('site/img/logos/'+f).size;k=min(1,(W/H/3.4)**.5 if W/H<3.4 else 1);return f'<img class="client" src="img/logos/{f}" width="{W}" height="{H}" alt="{name}" style="--lk:{k:.2f}">'
SB={s[0]:s for s in STUDIOS};ALL={k:fields(f'stories/{k}.md') for k in ORDER}
def card(sid,i=0,big=False):
    d=ALL[sid][0];c,alt,g,side=Z[sid][:4];st=pairs(d['stats']);num=f'<b class="n">{st[0][0]}</b>' if st else ''
    return f'<li class="cd{" big" if big else ""}" data-t="{Z[sid][5]}" style="--g:var(--{g})"><a href="case-{sid}.html"><div class="lg">{brand(sid,d["brand"])}</div>{I("cast/"+c,"")}<h3>{E(d["headline"])}</h3><p>{E(d["card"])}</p></a></li>'
words=lambda b:len(re.sub(r'\[.*?\]','',b).split())
for i,sid in enumerate(ORDER):
    d,b=ALL[sid];c,alt,g,side=Z[sid][:4];art,heads=body(sid,b);st=pairs(d['stats']);S=[SB[x.strip()] for x in d['studio'].split(',')]
    nums='<ul class="nums">'+''.join(f'<li><b data-tick>{E(a)}</b><span>{E(t)}</span></li>' for a,t in st)+'</ul>' if st else f'<p class="nonum">No big number here. The story owns up to why.</p>'
    facts='<dl>'+''.join(f'<div><dt>{E(a)}</dt><dd>{E(t)}</dd></div>' for a,t in pairs(d['facts']))+'</dl>'
    power=''.join(f'<{("a href="+chr(34)+s[3]+chr(34)) if s[3] else "div"} class="pw">{I(s[1],s[2])}<span>{s[5]}</span></{"a" if s[3] else "div"}>' for s in S)
    keep=f'<p class="keep"><b>{E(st[0][0])}</b> {E(st[0][1])}</p>' if st else ''
    if 'class="steal"' in art: a,z=art.split('class="steal"',1);art=a+'class="steal"'+z.replace('</ul>','</ul><button class="btn take" type="button">Take the list</button>',1)
    others=[ORDER[(i+k)%len(ORDER)] for k in (1,4,7)]
    page('case-'+sid,f'{d["headline"]} | {d["brand"]} and ShopOS',X.escape(d['card']),f'''<section class="sheet st-top {side}" style="--g:var(--{g})"><div class="stage">
  <div class="hl"><a class="back" href="stories.html">All the stories</a><h1{" class=lng" if len(d["headline"])>44 else ""} data-now data-k="{HOWS[i%len(HOWS)] if (HOWS:=['drop','spread','swing','sprout','wave']) else ''}">{E(d["headline"])}</h1>
  <div class="tale"><div>{brand(sid,d["brand"])}</div><p>{E(d["dek"])}</p></div></div>
  {I("cast/"+c,alt,"star "+c,'fetchpriority="high"')}
</div></section>
<section class="sheet st-num"><div class="stage">{nums}{facts}</div></section>
<section class="sheet long" id="read"><div class="stage">
  <aside class="rail"><nav aria-label="In this story"><ol>{''.join(f'<li><a href="#s{k+1}">{E(h)}</a></li>' for k,h in enumerate(heads))}</ol></nav>{keep}<div class="power"><p>Powered by</p>{power}</div></aside>
  <article class="prose"><details class="toc"><summary>In this story</summary><ol>{''.join(f'<li><a href="#s{k+1}">{E(h)}</a></li>' for k,h in enumerate(heads))}</ol></details>
{art}
  </article>
  <i class="walk" aria-hidden="true">{I("cast/"+c)}</i>
</div></section>
<section class="sheet st-more" style="--g:var(--{'yellow' if g!='yellow' else 'orange'})"><div class="stage">
  <h2>{F("More odd|animals.",k='tumble')}</h2>
  <ul class="cards three">{''.join(card(o) for o in others)}</ul>
  <p class="btns"><a class="btn" href="tasting.html">Do this for my brand</a><a class="btn pale" href="stories.html">All the stories</a></p>
</div></section>''','tall')
    print('   words',words(b))
feat=ORDER[:]
page('stories','Customer stories | ShopOS','What happened to the brands that let us in: long, true and a bit odd.',f'''<section class="sheet st-hero" style="--g:var(--lilac)"><div class="stage">
  <h1>{F('Customer','',boil=True,k='wave').replace('data-k','data-now data-k')} {F('stories.','',True,True,k='drop').replace('data-k','data-now data-k')}</h1>
  <p class="lead">Long, true, and told by whoever stayed latest.</p>
  <div class="troupe" aria-hidden="true">{''.join(I("cast/"+Z[k][0],'','t'+str(n)) for n,k in enumerate(['derby','celio','bearhouse','shein','cred']) if k in Z)}</div>
</div></section>
<section class="sheet st-list"><div class="stage">
  <div class="sift" role="group" aria-label="Show stories about"><button type="button" aria-pressed="true" data-f="">Everything</button><button type="button" aria-pressed="false" data-f="ads">Ads that sell</button><button type="button" aria-pressed="false" data-f="catalog">Catalogs</button><button type="button" aria-pressed="false" data-f="film">Films</button><button type="button" aria-pressed="false" data-f="cro">Agentic CRO</button><button type="button" aria-pressed="false" data-f="workshop">Workshops</button></div>
  <ul class="cards" id="cards">{''.join(card(k,n,n in(0,5,10,15,20)) for n,k in enumerate(feat))}</ul>
</div></section>
<section class="sheet last" style="--g:var(--pink)"><div class="stage">
  <h2>{F("Your story|next?",k='stretch')}</h2>
  <a class="btn" href="tasting.html">Do this for my brand</a>
</div></section>''','stories')
