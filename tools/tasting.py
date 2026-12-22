# writes site/tasting.html: how a workshop runs, with the email box on the first screen
exec(open('tools/shell.py').read())
def step(n,pic,alt,h,p,g,k): return f'''<section class="sheet way {"r" if n%2 else "l"}" style="--g:var(--{g})"><div class="stage">
  <h2>{F(h,k=k)}</h2>
  {I("cast/"+pic,alt,"who")}
  <p class="tell">{p}</p>
</div></section>
'''
page('tasting','How workshops run, by ShopOS','How a ShopOS workshop runs: leave your email, get your AI systems set up with your team in the room, and get going.',f'''<section class="sheet door" id="door"><div class="stage">
  <h1>{F('How|workshops run.','',boil=True,k='drop').replace('data-k','data-now data-k')}</h1>
  {I('cast/otter','An otter in a white dinner jacket carrying a stack of boxes and an old computer, ringing a bell','waiter','fetchpriority="high"')}
  <div class="desk">
    <p class="lead">One workshop with your team. Your AI systems get set up in the room, and everything gets going from there.</p>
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
{step(0,'postbox','A red postbox with big lips, eating an envelope','Drop your|email.','An email is enough. A person writes back.','pink','tumble')}
{step(1,'bulldog','A bulldog electrician plugging a huge yellow plug into an old computer in a party hat','Your AI gets|plugged in.','Systems that know your products, your voice and your numbers, set up around your brand with your team in the room.','sky','stretch')}
{step(2,'hen','A hen in a racing helmet riding a shopping trolley with rockets strapped to it','Then it all|gets going.','Catalog, ads, pages, campaigns. Every round starts from what worked in the last one.','green','slab')}
<section class="sheet last" style="--g:var(--yellow)"><div class="stage"><h2>{F('Hungry?','',True,True,'sprout')}</h2><a class="btn" href="#door" id="again">Book my tasting</a><p class="or">or write to <a href="mailto:hi@shopos.ai">hi@shopos.ai</a></p></div></section>
''',book=True)
