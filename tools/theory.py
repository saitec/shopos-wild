# writes site/theory.html, the long read. Edit the words here
exec(open('tools/shell.py').read())
P=lambda a,b='':f'<p class="lead">{a}</p>'+(f'<p>{b}</p>' if b else '')
TS='<div class="ts-in"><h3>Timesheet</h3><ol><li><i>9.00</i><span>Opened laptop</span><b>0.5</b></li><li><i>9.30</i><span>Meeting about the meeting</span><b>1.0</b></li><li><i>10.30</i><span>Made logo bigger</span><b>2.0</b></li><li><i>12.30</i><span>Lunch (thinking)</span><b>1.0</b></li><li><i>1.30</i><span>Made logo smaller</span><b>2.0</b></li><li><i>3.30</i><span>FINAL_v7</span><b>1.5</b></li><li><i>5.00</i><span>FINAL_v7_final</span><b>3.0</b></li></ol><p><span>Total</span><b>11.0 hours</b></p></div>'
WON=[('7x','Shopify revenue at Cosmix','cosmix'),('3x','back on festive ads for Dressfolk','dressfolk'),('40%','better retention at My Avni','myavni')]
HOURS=f'''<section class="sheet ts-sheet" style="--g:var(--yellow)" id="part-8"><div class="stage">
  <h2>{F('Hours|are a|silly|unit.',k='swing')}</h2>
  <p class="tell"><b>Nobody ever framed a timesheet.</b> So we count sales, revenue and traffic instead. Rip it.</p>
  <ul class="ts-won">{''.join(f'<li><a href="case-{k}.html"><b>{n}</b><span>{t}</span></a></li>' for n,t,k in WON)}</ul>
  <div class="ts" id="ts"><div class="ts-h ts-a">{TS}</div><div class="ts-h ts-b" aria-hidden="true">{TS}</div></div>
  <button type="button" class="btn" id="tsBtn">Rip it up</button>
</div></section>
'''
C=[
big('beige','Is anyone','big/mother','Whistler\'s mother sitting alone in her chair, waiting','home?',P('Scroll for ten minutes. How much of it did a person actually mean?','A forum post from 2021, <a href="https://en.wikipedia.org/wiki/Dead_Internet_theory">Dead Internet Theory</a>, says nobody real is left online. It goes too far. But you have felt it: the same post, the same face, the same ad, a thousand times.'),'edge',('scatter','stretch'),anchor='part-1'),
big('sky','Making stuff','big/trolley','A shopping trolley full of clouds','costs nothing.',P('Anyone can make a thousand ads before lunch. So a thousand ads is worth about one sandwich.','When making gets cheap, choosing gets expensive. Which one is good? Which one is you? Which one should never leave the building?')+'<p class="mk"><button type="button" class="btn" id="mkBtn">Make an ad</button> <span id="mkSay" role="status">Go on. It\'s free.</span></p>','l mint',('tumble','drop'),'ink','part-3',extra='<div class="mk-pile" id="mkPile" aria-hidden="true"></div>'),
big('pink','AI flattens.','big/roller','An old iron steamroller','Taste doesn\'t.',P('Models learn from what already worked. Left alone, they iron everything into the average.','It takes a person with odd opinions to push a machine somewhere new. We collect those people.')+'<p class="mk"><button type="button" class="btn" id="flBtn">Flatten something</button> <span id="flSay" role="status"></span></p>','wide flat',('slab','sprout'),'sun','part-4',extra='<div class="mk-pile fl-pit" id="flPit" aria-hidden="true"></div>'),
big('orange','Studios have taste.','pick','A hand with red nails and gold bangles, about to pick one','Labs have machines.',P('A great studio can only take so many brands. A great lab can take thousands, and make them all look the same.','So we roll up studios and put a lab underneath. The studios bring the eye. The lab brings the engine. You meet one team.'),'hand l',('roll','stretch'),'','part-5'),
big('red','A jetpack','spanner','Two gloved hands tightening a small rocket engine with a big spanner','is a system.',P('It\'s the AI we build around your brand. It knows your products, your voice, your customers and your numbers.','It makes the catalog, the ads and the pages. It stays with your brand and keeps working between meetings.'),'wide bleed',('sprout','tumble'),'ink','part-6'),
big('green','Every week','big/wave','The Great Wave off Kanagawa, rolling across the page','beats the last.',P('Make it. Ship it. Watch what people do. Keep what worked. Go again.','That\'s what we mean by a brand that improves itself. People set the goal, people judge the work, and people can pull the plug.')+'<p class="mk"><button type="button" class="btn" id="wkBtn">Next week</button> <span id="wkSay" role="status">Week 1. A ripple.</span></p>','sea',('wave','slab'),'','part-7'),
HOURS]
def odds(a,xs): return f'<div class="half-{a[0]}"><h2>{F(a[1],k=a[2])}</h2><ul>'+''.join(f'<li><b>{x}</b> {y}</li>' for x,y in xs)+'</ul></div>'
page('theory','Why we bother with the internet | ShopOS','Why an AI lab is rolling up creative studios: the whole thesis.',f'''<section class="sheet open" style="--g:var(--lilac)" id="top"><div class="stage">
  <h1>{F('Why we|bother',boil=True,k='wave').replace('data-k','data-now data-k')} {F('with the|internet.','two',boil=True,k='wave').replace('data-k','data-now data-k')}</h1>
  {I('world','The world as a cake on a stand, with a lighthouse, a cow and a pool on top','cake','fetchpriority="high"')}
  <p class="lead">The internet is filling up with things nobody meant. We think the brands that win will be the ones that feel alive.</p>
</div></section>
{"".join(C)}
<section class="sheet odds" style="--g:var(--cobalt)" id="bets"><div class="stage">
  {odds(('l','What has|to be true.','sprout'),[('People still notice.','Shoppers can tell cared-for from churned-out, and buy the first one.'),('Studios want engines.','The best ones would rather direct ten machines than chase fifty invoices.'),('Results compound.','What we learn on Monday makes Tuesday cheaper and better.')])}
  {odds(('r','What could|kill us.','scatter'),[('Machines grow taste.','Then we would be a very well dressed museum.'),('We get big and bland.','Roll-ups often sand off the odd bits. The odd bits are the product.'),('We chase the number.','A brand can win the week and lose its soul. Both go on our scoreboard.')])}
  {I('lab/duck','A rubber duck with a mouthful of gold teeth','odds-pic','loading="lazy"')}
</div></section>
{fin('pink','That was the thinking.','Want the filling?',[('Come in for a tasting','tasting.html')],'big/twinkie','A sponge cake with a bite of cream showing')}''',cls='p-theory',js=['make','flat'],search='Keeping the internet alive and tasty: the ShopOS thesis as a short illustrated read. Why the web is filling with bots, why taste matters more once making things is free, why an AI lab rolls up creative studios, what a jetpack is, how a brand improves itself, what has to be true and what could go wrong.')
