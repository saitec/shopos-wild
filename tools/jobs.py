# round 25: the middle of a story is the job itself, not three cards. Facts come from stories/<id>.md and tools/short.py only
def _sh(cls,g,body,anchor='did'): return f'''<section class="sheet job {cls}" style="--g:var(--{g})" id="{anchor}"><div class="stage">
{body}
</div></section>
'''
def moves(sid): return ST[sid][1][3]
def job_cosmix():
    L=moves('cosmix')
    return _sh('pk','sky',f'''  <h2>{F('Teach first.|Then sell.',k='swing')}</h2>
  <button type="button" class="pk-bag" id="pkBag" aria-pressed="false" aria-label="A made-up pack. Turn it round">
    <span class="pk-f"><b>Trust<br>me</b><i>powder</i><em>Now with more!</em></span>
    <span class="pk-b"><b>What&rsquo;s in it</b>{''.join(f'<span class="pk-r"><strong>{E(a)}</strong><span>{E(b)}</span></span>' for a,b in L)}</span>
  </button>
  <p class="tell"><span id="pkSay" role="status">This side says buy me. Nobody reads this side.</span></p>
  <p class="mk"><button type="button" class="btn" id="pkBtn">Turn it round</button></p>''')
def job_vanheusen():
    return _sh('shutr','orange',f'''  <h2>{F('Say his|name properly.',k='swing')}</h2>
  <div class="sh-shop"><p class="sh-sign" id="shSign" aria-live="polite">Your uncle&rsquo;s shop</p><div class="sh-door"><div class="sh-in"><p>Happy Onam<br>from all of us at</p><b id="shName">Your uncle&rsquo;s shop</b></div><i class="sh-roll" aria-hidden="true"></i></div></div>
  <form class="tell" id="shForm"><label for="shIn">Type a shop you know</label><input id="shIn" maxlength="26" autocomplete="off" placeholder="Raju Garments"><button class="btn" type="submit">Open up</button><p id="shSay" role="status">A day of filming each for Onam, Durga Puja and Diwali. Then a film, a call and a poster for every shop, in its own script.</p></form>''')
def job_cred():
    return _sh('relit','green',f'''  <h2>{F('The magpie&rsquo;s|house rules.',k='swing')}</h2>
  <div class="rl-box" id="rlBox" data-n="0" aria-hidden="true"><span class="rl-junk">NEW!</span><span class="rl-junk j2">50% off</span>{I('cast/watch','','rl-w')}</div>
  <div class="tell"><p id="rlSay" role="status">A perfectly good watch, having a bad day.</p><p class="mk" id="rlBtns">{''.join(f'<button type="button" class="btn pale" aria-pressed="false">{E(a)}</button>' for a,_ in moves('cred'))}</p></div>''')
def job_dressfolk():
    return _sh('swipe','pink',f'''  <h2>{F('Let the|cloth talk.','',True,k='drop')}</h2>
  <div class="sw3" id="sw3" data-s="0">{pic('../story-dressfolk','Dressfolk: a woman in a blue and gold saree on a cane sofa').replace('loading="lazy"','decoding="async"')}</div>
  <div class="tell"><p id="sw3Say" role="status">Stop on the border.</p><p class="mk" id="sw3Btns"><button type="button" class="btn" aria-pressed="true">The border</button><button type="button" class="btn pale" aria-pressed="false">The pallu</button><button type="button" class="btn pale" aria-pressed="false">All of it</button></p></div>''')
def job_holydrip():
    D=[('Make','It looks fine. They all look fine.'),('A machine looks','It does not get bored.'),('A person looks','That sleeve is a bit odd.'),('Photoshop','For anything a new try would only make worse.'),('Look again','Because of last time.'),('The client looks','They know the shoe better than we do.')]
    return _sh('doors','black',f'''  <h2>{F('So many doors|before the shop.',k='swing')}</h2>
  <ol>{''.join(f'<li><button type="button" aria-expanded="false"><span class="dr-in">{E(b)}</span><span class="dorr"><i>{i+1}</i><b>{E(a)}</b></span></button></li>' for i,(a,b) in enumerate(D))}</ol>''')
def job_celio():
    return _sh('boss','yellow',f'''  <h2>{F('The boss|wrote in.',k='drop')}</h2>
  <figure class="bs"><blockquote>Their AI solutions helped us streamline operations and improve efficiency across the board.</blockquote><figcaption>Satyen Momaya, CEO, Celio</figcaption></figure>
  <p class="tell">The penguin would have put it differently. The penguin mostly talks about fish.</p>''')
JOB=dict(cosmix=job_cosmix,vanheusen=job_vanheusen,cred=job_cred,dressfolk=job_dressfolk,holydrip=job_holydrip,celio=job_celio)
PROP=dict(petsy='cast/paw',shoemart='cast/bracket',redchief='cast/scent',eustress='big/lava')
def job(sid):
    if sid in JOB: return JOB[sid]()
    how,g,t,L=ST[sid][1];g='black' if g=='yellow' else g
    rows=f'<ol>{"".join(f"<li style=--n:{i}><b>{E(a)}</b><p>{E(b)}</p></li>" for i,(a,b) in enumerate(L))}</ol>'
    if sid=='petsy': return _sh('did rows paws',g,f'''  <div class="pw-sign">{I('cast/paw','A dog paw holding up a pink sign')}<h2>{F(t,k='swing')}</h2></div>
  {rows}''')
    return _sh('did rows'+(' has' if sid in PROP else ''),g,f'''  <h2>{F(t,k='swing')}</h2>
  {rows}{I(PROP[sid],'','prop') if sid in PROP else ''}''')
