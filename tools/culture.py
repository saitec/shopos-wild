# writes site/culture.html: contains live cultures
exec(open('tools/shell.py').read())
FACTS=[('Taste','Plenty'),('Opinions','High in'),('Jargon','0g'),('Meetings','Traces'),('Snacks','See Taste'),('Egos','May contain')]
page('culture','Culture | ShopOS','Contains live cultures. What it is like in here, what we will ask of you, and where to post a weird idea.',f'''<section class="sheet petri"><div class="stage">
  <div class="dishbox">{I('cast/dish','A house party inside a giant petri dish, seen from above: a band, a long dinner, a dog on a sofa and someone asleep under the coats','dish','fetchpriority="high"')}</div>
  <h1>{F('Contains','',True,boil=True,k='roll').replace('data-k','data-now data-k')} {F('live cultures.','',True,k='wave').replace('data-k','data-now data-k')}</h1>
</div></section>
<section class="sheet lab" id="lab"><div class="stage">
  <h2>{F('Please feed','',k='sprout')} {F('the culture.','two',k='drop')}</h2>
  <div class="bugs" id="bugs" aria-hidden="true">{''.join(I(f'cast/bug{i}','','bug') for i in range(1,9))}</div>
  <div class="menu" role="group" aria-label="Things to feed it"><button type="button" class="btn" data-f="idea">A weird idea</button><button type="button" class="btn pale" data-f="brief">A good brief</button><button type="button" class="btn pale" data-f="meet">Another meeting</button></div>
  <p class="tell" id="labSay" role="status">It's hungry. Go on.</p>
</div></section>
<section class="sheet fable"><div class="stage">
  {I('cast/starter','A jar of sourdough starter bubbling over','jar')}
  <div class="tale2">
    <p>once there was a jar of flour and water that everybody walked past.</p>
    <p>one person fed it. it burped. they fed it again.</p>
    <p>someone said, shouldn't we measure this? so they measured it, and it died a little.</p>
    <p>so they went back to feeding it. odd things, mostly. a joke. an argument about blue. half an idea from a taxi.</p>
    <p>by spring it had lifted the lid off, and there was enough bread for the whole street.</p>
    <p>people asked for the recipe. it was flour and water.</p>
    <p>it was also somebody, every single day, remembering to feed the jar.</p>
  </div>
</div></section>
<section class="sheet label"><div class="stage">
  <div class="pack"><h2>Culture facts</h2><p class="srv">Serving size: one person<br>Servings per studio: enough for a good row</p>
  <dl>{''.join(f'<div><dt>{a}</dt><dd>{b}</dd></div>' for a,b in FACTS)}</dl>
  <p class="ing"><b>Ingredients:</b> painters, coders, one former butcher of headlines, film people, spreadsheet people, tea. May settle in transit.</p></div>
  <div class="rules"><h2>{F('House|rules.',k='scatter')}</h2><ol><li>Say the odd thing out loud. Someone will finish it.</li><li>Show it ugly, show it early.</li><li>Whoever finds the mistake gets thanked, then fed.</li><li>If a machine can do it, let it. Go and look at something.</li><li>The customer's sale is the review.</li></ol></div>
</div></section>
<section class="sheet duo"><div class="stage">
  <div class="side you"><h2>{F('You',k='swing')}</h2><ul><li>notice kerning on ambulances</li><li>have a folder called "weird"</li><li>can say why something is good, in one sentence</li><li>ask what happened after the ad ran</li><li>would rather fix it than forward it</li></ul>{I('cast/raccoon','A hopeful raccoon on one roller skate, hugging a folder of odd scraps','yf')}</div>
  <div class="side us"><h2>{F('Us',k='swing')}</h2><ul><li>a stable of odd studios under one roof</li><li>real brands, real shelves, real numbers</li><li>machines for the boring half of your day</li><li>people who will argue about a comma, kindly</li><li>lunch, taken seriously</li></ul>{I('cast/trench','Four animals stacked inside one trench coat, pretending to be a person','uh')}</div>
</div></section>
<section class="sheet crease"><div class="stage">
  <a class="flip" href="crease/" aria-label="Open the crease"><i class="lp"></i><i class="rp"><b class="in"></b><b class="out">{I('cast/lips','')}</b></i></a>
  <div class="cr-say"><h2>{F('Mind','',k='drop')} {F('the crease.','two',k='swing')}</h2>
  <p>Some things only open if you do. Bring a phone that folds.</p>
  <a class="btn" href="crease/">Peek in the crease</a></div>
</div></section>
<section class="sheet postit"><div class="stage">
  <h2>{F('Keep the CV.',k='spread')} {F('Send an idea.','two',k='roll')}</h2>
  {I('cast/postbox','A red postbox','pbox')}
  <form id="odd" class="letter" novalidate><label for="ideaText">My weird idea is</label><textarea id="ideaText" rows="4" maxlength="600" placeholder="a shop that only opens when it rains"></textarea><button class="btn" type="submit">Post it</button><p class="err" role="status"></p></form>
  <p class="open">Rather see a list? <a href="https://www.linkedin.com/company/shopos-ai/jobs/">Open jobs are on LinkedIn.</a></p>
</div></section>''','culture',js=['play'])
