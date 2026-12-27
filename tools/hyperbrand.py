# writes site/hyperbrand.html: what a brand, a marketing team and a studio look like when machines do the making.
# Words and pictures here, looks in site/hyper.css, behaviour in site/hyper.js
exec(open('tools/shell.py').read())
P=lambda a,b='':f'<p class="lead">{a}</p>'+(f'<p>{b}</p>' if b else '')
Z='loading="lazy"'

# 1. hello, and 2. the whole idea in one picture
top=big('yellow','Hyper','cast/hen','A hen in a crash helmet, crouched in a shopping trolley with rockets strapped to it','brand.',
 P('The Hyperbrand is how brands, marketing teams and creative studios get built from now on.','It is small, and it learns from everything it does.')+'<p class="mk"><button type="button" class="btn" id="hbGo">Light the rockets</button></p>','hb-hero',first=True,anchor='top')
top+=big('sky','Small team.','cast/ant','An ant carrying a whole market stall on its back','Huge brand.',
 P('One ant, one whole shop.','That is the idea in one picture. The rest of this page is how the ant does it.'),'wide',('drop','stretch'),'ink','idea')

# 3. an idea goes from desk to desk. One bakery poster, changed by everybody who touches it
PEN=lambda c:I('cast/penguin','',c)
RELAY=[('Monday','Somebody has a lovely idea.','pink',PEN('a')+'<b>Worth<br>the<br>waddle.</b>'),
 ('Strategy','&ldquo;Do people trust penguins?&rdquo;','sky',PEN('b')+'<b>Worth the<br>walk.</b>'),
 ('Somebody\'s boss','&ldquo;Love it. Can he be less penguin?&rdquo;','beige',PEN('c')+'<b>Worth it.</b>'),
 ('Legal','&ldquo;Worth is a claim.&rdquo;','paper','<b>Bread.</b>'),
 ('Friday','&ldquo;Pop the offer on and we\'re done.&rdquo;','grey','<b>Bread.<br>10% off.</b>')]
relay=f'''<section class="sheet hb-pin hb-relay" style="--g:var(--beige);--n:{len(RELAY)}" id="relay"><div class="hb-stage">
  <h2>{F('How a good idea|used to die.',k='slab')}</h2>
  <ol class="hb-say">{''.join(f'<li{" class=on" if i==0 else ""}><b>{a}</b><span>{b}</span></li>' for i,(a,b,_,_) in enumerate(RELAY))}</ol>
  <ol class="hb-posters" aria-label="The same poster after each desk">{''.join(f'<li class="hb-{g}" style="--i:{i}">{x}</li>' for i,(_,_,g,x) in enumerate(RELAY))}</ol>
  <p class="hb-end">Nobody killed it. Everybody just passed it along.</p>
</div></section>
'''

# 4. the wall of passing-along comes down
SLIPS=['Quick sync','Re: Re: Re: final','Meeting about the meeting','Can you resend the deck?','Looping in Dave','Who is Dave?','Circling back','Status update','Status of the status','Resize it for Tuesday',
 'Waiting on Dave','Make a copy of the copy','Chase the approval','Deck about the deck','Which version is this?','Dave is on leave','FINAL_v9','Move it to next week','Notes on the notes','Export it again',
 'Can everyone see my screen?','You are on mute','Add it to the tracker','Where is the tracker?','Forwarding this to you','See below','See above','Pre-meeting','Post-meeting','Per my last email']
COL=['yellow','pink','sky','paper','orange','green','lilac','red']
slips=''.join(f'<li style="--c:{i%5};--r:{i//5};--t:{(i*37%11-5)*.55:.2f}deg;--s:var(--hb-{COL[(i*5+i//5)%8]})">{t}</li>' for i,t in enumerate(SLIPS))
fall=f'''<section class="sheet hb-pin hb-fall" style="--g:var(--black)" id="middle"><div class="hb-stage">
  <h2>{F('Then the middle','up')} {F('fell out.','lo',True)}</h2>
  <ul class="hb-wall" aria-hidden="true">{slips}</ul>
  <p class="hb-end">Most of the work was passing work along. A machine can hold the whole job in its head, so nothing needs passing.</p>
</div></section>
'''

# 5. what is left, as a body
body=big('orange','Taste','big/spoon','An eyeball served on a silver spoon','up top.',
 P('A few people who can tell good from nearly good.','They choose what the brand does next. They also say no, which is most of the job.'),'wide',('scatter','stretch'),'','taste')
body+=big('red','Memory','elephant','An elephant in round glasses and a red turtleneck','in the middle.',
 P('It remembers everything the brand ever learnt.','What sold. What flopped. Which red is your red. <a href="warehouse.html">Ours is called the Warehouse.</a>'),'l',('drop','stretch'),'sun','memory')
body+=big('green','Hands','cast/inky','An octopus holding a different thing in every arm','everywhere.',
 P('AI agents do the making. Ten of them, or ten thousand.','The film, the product page, the reply at midnight. Every one of them reads the same memory first.'),'',('spread','stretch'),'ink','hands')
body+=big('lilac','Ears','cast/ear','A giant ear standing in red cowboy boots','to the ground.',
 P('It hears what people do, as well as what they say.','They stopped. They laughed. They left it in the basket. All of that goes straight back into the memory.'),'l',('sprout','stretch'),'','ears')

# 6. press it: a pretend bakery gets better at posters. hyper.js holds the rounds
loop=f'''<section class="sheet hb-loop" style="--g:var(--sky)" id="loop"><div class="stage">
  <h2>{F('Then it goes round.',k='roll')}</h2>
  <div class="hb-print" id="hbPrint" data-r="1">{I('lab/croissant','','','loading="lazy"')}<b>Bread.</b></div>
  <div class="hb-side"><p class="hb-heard" id="hbHeard" role="status"><b>Round 1</b> <span>Nobody stopped.</span></p>
    <button type="button" class="btn" id="hbNext">Another round</button></div>
  <div class="hb-notes"><h3>What it knows now</h3><ol id="hbNotes"><li>Plain is invisible.</li></ol></div>
  <p class="hb-foot">*The bakery is pretend. The loop is how it works.</p>
</div></section>
'''

# 7. what to rent and what to own
def half(a,xs): return f'<div class="half-{a[0]}"><h2>{F(a[1],k=a[2])}</h2><ul>'+''.join(f'<li><b>{x}</b> {y}</li>' for x,y in xs)+'</ul></div>'
keep=f'''<section class="sheet odds hb-keep" style="--g:var(--cobalt)" id="own"><div class="stage">
  {half(('l','Some things|go off.','swing'),[('This month\'s best AI.','There is a better one next month. Rent it.'),('The clever prompt.','Everybody has it by Thursday.'),('The trend with the dance.','You were late. So was everyone.')])}
  {half(('r','Some things|keep rising.','sprout'),[('What you know.','Every customer teaches you something nobody else was told.'),('What you would never do.','Good taste is mostly a list of these.'),('Whether people trust you.','Slow to make. Very hard to copy.')])}
  {I('cast/starter','A jar of sourdough starter, bubbling over','odds-pic')}
</div></section>
'''

# 8. brands, teams, studios
who=big('pink','Brands','cast/hermit','A hermit crab carrying a furnished living room as its shell','take home with them.',
 P('A brand used to live in a PDF that nobody opened.','Now it is a memory that travels. New shop, new country, new tool: it walks in already knowing who it is.'),'wide',('tumble','stretch'),'','hb-brands')
who+=big('orange','Marketing teams','cast/pot','A yoghurt pot with a tiny marching band and a party on top','become a band.',
 P('A handful of people, each with their own instrument.','One person can run a whole launch, from the first idea to the last sale. The agents carry the amps.'),'l',('wave','stretch'),'ink','hb-teams')
who+=big('lilac','Studios','cast/trench','Several animals stacked inside one trench coat, passing as a detective','fill a bigger coat.',
 P('A small studio can turn up as a very big one.','Films, ads, pages and the catalog, all with the same eye on them. You charge for what happened. Nobody asks how long it took.'),'',('slab','stretch'),'sun','hb-studios')

# 9. the jobs people keep
JOBS=[('sky','cast/monkey','A carved wooden monkey, thinking hard','Pick the bet.','Somebody has to want something.'),
 ('pink','odd/llama','A llama in ski goggles','Make the odd call.','When the rules run out, a person decides. Then it becomes a rule.'),
 ('green','cast/magpie','A magpie in a dinner jacket presenting a gold watch','Keep the promise.','People like a name, and a face to be cross with.'),
 ('red','cast/mole','A mole in a miner\'s helmet and a lab coat, looking closely','Go and look.','Dashboards are polite. Visit the shop. Eat the bread.')]
jobs=f'''<section class="sheet hb-jobs" style="--g:var(--yellow)" id="people"><div class="stage">
  <h2>{F('Four jobs stay human.',k='scatter')}</h2>
  <ul>{''.join(f'<li style="--c:var(--hb-{g})">{I(p,a)}<h3>{h}</h3><p>{t}</p></li>' for g,p,a,h,t in JOBS)}</ul>
</div></section>
'''

# 10. brakes, full bleed
brake=f'''<section class="sheet hb-brake" style="--g:var(--beige)" id="brakes"><div class="stage">
  {I('stories/sloth-button','A sloth in pyjamas on a beanbag, reaching slowly for a big red button','hb-bleed')}
  <h2>{F('Fast things need brakes.','',True,k='drop')}</h2>
  <ul><li>Agents get pocket money, never the credit card.</li><li>Nobody marks their own homework.</li><li>Any person can press stop.</li></ul>
</div></section>
'''

# 11. the recipe: the whole page again on one card
rec=f'''<section class="sheet hb-recipe" style="--g:var(--green)" id="recipe"><div class="stage">
  <h2>{F('The whole thing,|on one card.',k='swing')}</h2>
  {I('big/pancakes','A stack of pancakes with an eye on top','hb-cake')}
  <div class="hb-card"><h3>Hyperbrand</h3><p>Serves everyone</p>
    <ul><li><b>A few</b> people with taste</li><li><b>1</b> long memory</li><li><b>Plenty</b> of agents</li><li><b>Fresh</b> customers, daily</li></ul>
    <ol><li>Make something.</li><li>Show it to people.</li><li>Listen.</li><li>Write down what you learnt.</li><li>Go again, from there.</li></ol></div>
</div></section>
'''
page('hyperbrand','The Hyperbrand | ShopOS','How brands, marketing teams and creative studios get built from now on, explained with an ant, a penguin and some bread.',
 top+relay+fall+body+loop+keep+who+jobs+brake+rec+fin('red','Hungry?','Let\'s build yours.',[('Book a tasting','tasting.html'),('Building a studio?','build.html')],'cast/corgi','A corgi in goggles and a tartan cape, flying along on a skateboard'),
 cls='p-hyper',pre='<link rel="stylesheet" href="hyper.css">\n',js=['hyper'],
 search='The Hyperbrand, explained simply: a paper-cutout scroll story about how brands, marketing teams and creative studios are built once machines do the making. A hen on rockets, a penguin poster ruined desk by desk, a wall of meetings that falls down, a brand drawn as taste, memory, hands and ears, a pretend bakery you can improve round by round, and the whole idea on one recipe card.')
