# writes site/tasting.html: how a workshop runs, with the email box on the first screen
exec(open('tools/shell.py').read())
def step(n,pic,alt,h,p,g,k): return f'''<section class="sheet way {"r" if n%2 else "l"}" style="--g:var(--{g})"><div class="stage">
  <h2>{F(h,k=k)}</h2>
  {I("cast/"+pic,alt,"who")}
  <p class="tell">{p}</p>
</div></section>
'''
page('tasting','Come in for a tasting | ShopOS','A tasting is free: we go through your brand and tell you, kindly, what is bland. If you like us, we run a workshop with your team.',f'''<section class="sheet door" id="door"><div class="stage">
  <h1>{F('Come in|for a tasting.','',boil=True,k='drop').replace('data-k','data-now data-k')}</h1>
  {I('cast/otter','An otter in a white dinner jacket carrying a stack of boxes and an old computer, ringing a bell','waiter','fetchpriority="high"')}
  <div class="desk">
    <p class="lead">We taste your brand: the site, the ads, the lot. You hear, kindly, what's bland. It's free.</p>
    <form class="ask order" id="order" novalidate>
      <label for="mail">Your email</label>
      <input id="mail" name="email" type="email" autocomplete="email" autocapitalize="none" spellcheck="false" placeholder="you@brand.com">
      <label for="site">Your website, if it's handy</label>
      <input id="site" name="site" type="text" inputmode="url" autocomplete="url" autocapitalize="none" spellcheck="false" placeholder="brand.com">
      <button class="btn" type="submit">Book my tasting</button>
      <p class="err" role="status"></p>
    </form>
  </div>
</div></section>
{big('pink','Drop your email.','cast/postbox','A red postbox with big lips, eating an envelope','A person writes back.','<p class="lead">Not a bot. A person with opinions.</p><p>They\'ll have looked at your site first.</p>','',('tumble','slab'))}
{big('green','We say','cast/hen','A hen in a racing helmet riding a shopping trolley with rockets strapped to it','what\'s bland.','<p class="lead">Kindly. With examples.</p><p>And what we\'d do about it on Monday. You keep the notes either way.</p>','l',('drop','sprout'),'sun')}
{big('sky','Like us? Then','cast/bulldog','A bulldog electrician plugging a huge yellow plug into an old computer in a party hat','we plug you in.','<p class="lead">One workshop, your team in the room.</p><p>We set up AI systems that know your products, your voice and your numbers. Then it all gets going.</p>','',('slab','stretch'),'ink')}
{fin('yellow','Hungry?','',[('Book my tasting','#door',' id="again"')],'big/pancakes','A stack of pancakes with one big blue eye','','<p class="or">or write to <a href="mailto:hi@shopos.ai">hi@shopos.ai</a></p>')}
''',book=True)
