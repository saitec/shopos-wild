# writes site/theory.html, the long read. Edit the words here
exec(open('tools/shell.py').read())
C=[ # paper, side, heading, picture, alt, text
('beige','r','Is anyone|home?','cast/robot','A tin toy robot',
 'Scroll for ten minutes. How much of it did a person actually mean?',
 'There is a forum post from 2021, <a href="https://en.wikipedia.org/wiki/Dead_Internet_theory">Dead Internet Theory</a>, that says nobody real is left online. It goes too far. But you have felt it: the same post, the same face, the same ad, a thousand times.'),
('lilac','l','Marketing isn\'t being|reinvented.','cast/lyre','An old wooden lyre',
 'People, markets, brands, demand. The rules haven\'t moved. What AI changes is how far, how often and how hard you can play them.',
 'Research used to happen once a quarter. Good ideas died on the budget sheet. What one team learnt walked out with them. Those are the limits we\'re taking off.'),
('sky','r','Making things|is free now.','odd/trolley','A shopping trolley full of clouds',
 'Anyone can make a thousand ads before lunch. So a thousand ads is worth roughly one sandwich.',
 'When making gets cheap, choosing gets expensive. Which one is good? Which one is you? Which one should never leave the building? Machines should free people up for that, not flood your feed.'),
('pink','l','Taste is|the moat.','cast/scent','A small bottle of golden scent',
 'Models learn from what already worked. Left alone, they give you the average of everything.',
 'Average is invisible. It takes a person with odd opinions to push a machine somewhere new. We collect those people.'),
('orange','r','Studios have taste.|Labs have machines.','pick','A hand with red nails and gold bangles, about to pick one',
 'A great small studio can only take so many brands. A great lab can take thousands, and make them all look the same.',
 'So we roll up studios and put a lab underneath. The studios bring the eye: brand, film, fashion, catalog, content. The lab brings the engine. The lab makes the studios better. The studios make the lab smarter. You meet one team.'),
('red','l','A jetpack|is a system.','spanner','Two gloved hands tightening a small rocket engine with a big spanner',
 'It is the AI we build around your brand: one that knows your products, your voice, your customers and your numbers.',
 'It makes the catalog, the ads, the pages and the answers AI assistants give about you. It stays with your brand and keeps working between meetings.'),
('green','r','Every week|beats the last.','cast/trophy','A silver trophy',
 'Make it. Ship it. Watch what people do. Keep what worked, and start the next round from there.',
 'That is what we mean by a brand that improves itself. The results of one round write the brief for the next. People set the goal, people judge the work, and people can pull the plug.'),
('yellow','l','Hours are|a silly unit.','cast/bracket','An ornate gilded clock',
 'Agencies sell hours. Software sells logins. You wanted sales.',
 'We manage outcomes: sales, revenue, traffic. So far that looks like 7x revenue growth at Cosmix, 3x ad returns for Dressfolk in festive season, and 40% more regulars at My Avni.'),
]
HOW=['scatter','wave','tumble','roll','slab','drop','sprout','swing']
def chap(i,c):
    g,side,h,pic,alt,a,b=c
    return f'''<section class="sheet way chap {side}" style="--g:var(--{g})" id="part-{i}"><div class="stage">
  <h2>{F(h,k=HOW[i-1])}</h2>
  {I(pic,alt,'who')}
  <div class="tell"><p class="lead">{a}</p><p>{b}</p></div>
</div></section>
'''
page('theory','Keeping the internet alive and tasty, by ShopOS','Why an AI lab is rolling up creative studios: the whole thesis.',f'''<section class="sheet open" style="--g:var(--lilac)" id="top"><div class="stage">
  <h1>{F('Keeping the|internet',boil=True,k='wave').replace('data-k','data-now data-k')} {F('alive and|tasty.','two',boil=True,k='wave').replace('data-k','data-now data-k')}</h1>
  {I('world','The world as a cake on a stand, with a lighthouse, a cow and a pool on top','cake','fetchpriority="high"')}
  <p class="lead">The internet is filling up with things nobody meant. We think the brands that win will be the ones that feel alive.</p>
</div></section>
{"".join(chap(i+1,c) for i,c in enumerate(C))}
<section class="sheet bets why5" style="--g:var(--green)" id="why-marketing"><div class="stage">
  <h2>{F('Why|marketing?',k='roll')}</h2>
  <ul><li><b>There's a lot to know.</b> Customers, categories, brands, numbers. It can be kept and found again.</li><li><b>It runs on ideas.</b> More of them can be tried, and the big ones get affordable.</li><li><b>It's in pieces.</b> Strategy, creative, production, media and measurement can talk without becoming one agency.</li><li><b>It repeats.</b> Every job can feed the next one instead of starting over.</li><li><b>It gets measured.</b> Decisions can be tested against what happened, knowing a brand also lives longer than a campaign.</li></ul>
</div></section>
<section class="sheet bets" style="--g:var(--cobalt)" id="bets"><div class="stage">
  <h2>{F('What has|to be true.',k='sprout')}</h2>
  <ul><li><b>People still notice.</b> Shoppers can tell cared-for from churned-out, and buy the first one.</li><li><b>Studios want engines.</b> The best ones would rather direct ten machines than chase fifty invoices.</li><li><b>Results compound.</b> What we learn on Monday makes Tuesday cheaper and better.</li></ul>
  <h2>{F('What could|kill us.',k='scatter')}</h2>
  <ul><li><b>Machines grow taste.</b> Then we would be a very well dressed museum.</li><li><b>We get big and bland.</b> Roll-ups often sand off the odd bits. The odd bits are the product.</li><li><b>We chase the number.</b> A brand can win the week and lose its soul. Both go on our scoreboard.</li></ul>
</div></section>
<section class="sheet last" style="--g:var(--pink)" id="end"><div class="stage">
  <h2>{F('Hungry for',k='drop')} {F('more?','',True,True,'stretch')}</h2>
  <a class="btn" href="tasting.html">Come in for a tasting</a>
</div></section>''',search='Keeping the internet alive and tasty: the ShopOS thesis as a short illustrated read. Why the web is filling with bots, why taste matters more once making things is free, why an AI lab rolls up creative studios, what a jetpack is, how a brand improves itself, what has to be true and what could go wrong.')
