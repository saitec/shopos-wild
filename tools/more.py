# writes site/more.html: the long answer, one toy per claim
exec(open('tools/shell.py').read())
def loop(n,alt,c=''):
    W,H=Image.open(f'site/img/loops/{n}.webp').size;return f'<video class="tv {c}" muted loop playsinline preload="none" poster="img/loops/{n}.webp" width="{W}" height="{H}" aria-label="{alt}" data-src="img/loops/{n}.mp4"></video>'
RUNGS=['Scrolled past','Stopped','Clicked','In the basket','Sold']
Q=[("What's a good sunscreen for oily skin?","Yours. It has a page that answers exactly this."),("Which saree won't slip at a wedding?","Yours. Forty people said so, and the assistant can read."),("What do you feed a fussy corgi?","Yours. The corgi was consulted.")]
page('more','Tell me more | ShopOS','The long answer: catalogs that learn, ads that get hit until they sell, and brands that AI brings up at dinner.',f'''<section class="sheet ears"><div class="stage">
  <h1>{F('Tell me','',boil=True,k='stretch').replace('data-k','data-now data-k')} {F('more.','',k='slab').replace('data-k','data-now data-k')}</h1>
  {I('cast/ear','A giant ear wearing cowboy boots','earboy','fetchpriority="high"')}
  <p class="lead">Finally, somebody who reads the small print. Sit. We made toys.</p>
</div></section>
<section class="sheet runway"><div class="stage">
  <h2>{F('A catalog that',k='drop')} {F('keeps getting|better.','two',k='sprout')}</h2>
  <div class="walkway" role="group" aria-label="A fashion show of old art in new clothes"><div class="models">{''.join(f'<button type="button" class="mo" aria-label="{a}">{I(n)}<span>{t}</span></button>' for n,a,t in [('gogh-bomber','Van Gogh in a bomber jacket','Learned: he sells more bombers looking away.'),('nefertiti-trench','Nefertiti in a trench coat','Learned: show the belt.'),('mona-hood-puffer','Mona Lisa in a hooded puffer','Learned: hood up. She was right.'),('david-pants','David in snake print trousers','Learned: people do want the back view.'),('venusmilo-maxi-dress','Venus de Milo in a blue dress','Learned: size chart before shipping cost.')])}</div></div>
  {I('snail','A snail carrying a whole photo studio on its back','slow')}
  <p class="tell">Every product gets its picture, its words and its size chart. Then the shop watches what people stop for, and dresses for that next time. <b>Tap a model.</b></p>
</div></section>
<section class="sheet striker"><div class="stage">
  <h2>{F('We can','',k='swing')} {F('ROAS it!','two',k='spread')}</h2>
  <div class="tower" id="tower" data-n="0"><ol>{''.join(f'<li><span>{r}</span></li>' for r in reversed(RUNGS))}</ol>{I('cast/donut','','puck')}{I('cast/bell','','ding')}</div>
  <div class="hit"><button type="button" id="hit" aria-describedby="hitSay">{I('cast/mallet','')}<b class="btn">Hit it</b></button><p class="tell" id="hitSay" role="status">This is an ad. Nobody has noticed it yet.</p></div>
  {I('rosie','Rosie the Riveter flexing her arm','ros')}
</div></section>
<section class="sheet ring"><div class="stage">
  <h2>{F('AI gets asked.',k='tumble')} {F('You get named.','two',k='drop')}</h2>
  {I('phone','A black rotary telephone','tel')}
  <div class="calls" role="group" aria-label="Ring it with a question">{''.join(f'<button type="button" data-a="{a}">{q}</button>' for q,a in Q)}</div>
  <p class="answer" id="answer" role="status"><span>Pick a question. It rings.</span></p>
  <p class="tell">People ask an assistant what to buy, and it names three brands. We write the pages, facts and answers it learns from, and check who it brings up.</p>
</div></section>
<section class="sheet telly"><div class="stage">
  <h2>{F('Campaigns','',k='scatter')} {F('tastier than ever.','two',k='wave')}</h2>
  {loop('homecoming','A festival street in a Kerala village','v1')}{loop('wwv-3','A white horse rearing in a fantasy drama','v2')}{loop('fizzy','A palace in the mountains','v3')}{loop('earbuds','A dart flying past a man in a dark club','v4')}
  {I('napalps','Napoleon on a rearing horse','nap')}
  <p class="tell">The kind people send to a friend, then steal for their own wall.</p>
</div></section>
<section class="sheet last" style="--g:var(--orange)"><div class="stage">
  <h2>{F("Enough talk.",k='roll')}</h2>
  <p class="btns"><a class="btn" href="tasting.html">Book a tasting</a><a class="btn pale" href="stories.html">Read a true one</a></p>
</div></section>''','more',js=['play'])
