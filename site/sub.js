/* Every page except the front one: sheets tear and slide in, headlines move, the hand holds the lamp. */
(function () {
  const $$ = s => [...document.querySelectorAll(s)], { calm, isDark, lights, onLights } = Kit, c01 = t => Math.min(1, Math.max(0, t));
  const sheets = $$('main .sheet, .foot-sheet'), slides = sheets.slice(1); let queued = false;
  const ask = () => { if (!queued) { queued = true; requestAnimationFrame(tick); } };
  let tears = null; const type = new Type(ask); if (!calm.matches) try { tears = new Tears(slides, ask); } catch (e) { /* no graphics to spare: the sheets still slide, they just do not curl */ }
  function tick() {
    queued = false; const vh = innerHeight; if (calm.matches) return;
    slides.forEach(s => { const t = s.getBoundingClientRect().top; if (t < vh * 1.3 && t > -vh) { const v = Kit.arrive(s, c01((vh - t) / (vh * .92))); if (v < 1 && s._met) ask(); if (s._v !== v) s.style.setProperty('--in', (s._v = v).toFixed(3)); } });
    if (tears && tears.frame(vh)) ask(); if (type.frame(vh)) ask();
  }
  const fresh = () => { if (tears) tears.reset(); ask(); };
  Kit.onStill(ask); addEventListener('scroll', ask, { passive: true }); let wide = innerWidth; addEventListener('resize', () => { if (innerWidth !== wide) fresh(); else ask(); wide = innerWidth; }); addEventListener('load', () => { if (tears) tears.warm(); ask(); }); document.fonts.ready.then(ask);

  /* the big number counts itself up */
  $$('[data-count]').forEach(el => { const b = el.querySelector('b'), [, n, unit] = el.dataset.count.match(/^(\d+)(.*)$/) || []; if (!n || calm.matches) return; const t0 = performance.now() + 250, steps = Math.min(+n, 14); (function go(now) { const t = c01((now - t0) / 900); b.textContent = Math.max(1, Math.round(Math.round((1 - (1 - t) ** 2) * steps) / steps * n)) + unit; if (t < 1) requestAnimationFrame(go); })(t0); });

  /* the hand: waves, then holds the light switch */
  const maker = document.getElementById('maker'), hand = document.getElementById('makerBtn'), tag = document.getElementById('handTag');
  const say = () => { tag.textContent = maker.dataset.mode === 'wave' ? 'hi.' : isDark() ? 'lights on?' : 'lights off?'; hand.setAttribute('aria-label', isDark() ? 'Switch the lights on' : 'Switch the lights off'); };
  hand.addEventListener('click', () => { lights(); if (!calm.matches) hand.animate([{ rotate: '-12deg' }, { rotate: '10deg' }, { rotate: '4deg' }], { duration: 320 }); });
  onLights(() => { say(); fresh(); }); say(); setTimeout(() => maker.dataset.s = 'up', 700); setTimeout(() => { maker.dataset.s = 'off'; setTimeout(() => { maker.dataset.mode = 'bulb'; say(); maker.dataset.s = 'up'; setTimeout(() => maker.dataset.s = 'peek', innerWidth < 901 ? 1600 : 3800); }, calm.matches ? 0 : 380); }, calm.matches ? 800 : 3600);

  /* the email form, where there is one */
  const f = document.getElementById('order'); if (f) {
    const mail = document.getElementById('mail'), site = document.getElementById('site'), err = f.querySelector('.err'), b = f.querySelector('button');
    f.addEventListener('submit', async e => {
      e.preventDefault(); const m = mail.value.trim(), s = site.value.trim(); err.textContent = '';
      if (!Book.ok(m)) { err.textContent = 'That email tastes off.'; mail.setAttribute('aria-invalid', 'true'); mail.focus(); return; }
      mail.removeAttribute('aria-invalid'); b.disabled = true;
      try { await Book.save({ email: m, site: s, headline: 'Tasting page' }); f.reset(); err.textContent = 'Got it. Come hungry.'; }
      catch (x) { const a = document.createElement('a'); a.href = Book.mailto(m, s); a.textContent = 'hi@shopos.ai'; err.append('One more step: email ', a); }
      b.disabled = false;
    });
    document.getElementById('again').addEventListener('click', e => { e.preventDefault(); scrollTo({ top: 0, behavior: calm.matches ? 'auto' : 'smooth' }); setTimeout(() => mail.focus({ preventScroll: true }), calm.matches ? 0 : 900); });
  }
  /* a long story: mark where you are, and let the animal walk alongside */
  const long = document.querySelector('.long'); if (long) {
    const heads = [...long.querySelectorAll('.prose h2')], links = $$('.rail li a'), walk = long.querySelector('.walk'); let last = -1; const small = matchMedia('(max-width:900px)');
    const follow = () => { wait = false; if (small.matches) return; const r = long.getBoundingClientRect(), vh = innerHeight; if (walk) walk.style.setProperty('--p', c01(-r.top / (r.height - vh)).toFixed(4)); let k = 0; heads.forEach((h, i) => { if (h.getBoundingClientRect().top < vh * .4) k = i; }); if (k !== last) { last = k; links.forEach((a, i) => { a.classList.toggle('at', i === k); if (i === k) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); }); } };
    let wait = false; addEventListener('scroll', () => { if (!wait) { wait = true; requestAnimationFrame(follow); } }, { passive: true }); follow();
    $$('.toc a').forEach(a => a.addEventListener('click', () => a.closest('details').open = false));
    $$('.take').forEach(b => b.addEventListener('click', () => navigator.clipboard.writeText([...b.previousElementSibling.querySelectorAll('li')].map(l => '- ' + l.innerText).join('\n')).then(() => b.textContent = 'In your pocket.', () => b.textContent = 'Select it by hand, sorry.')));
  }
  /* sort the stories */
  const sift = $$('.sift button'), cards = $$('#cards .cd'), cook = document.querySelector('.cook'); cards.forEach(c => { c._big = c.classList.contains('big'); });
  sift.forEach(b => b.addEventListener('click', () => { sift.forEach(x => x.setAttribute('aria-pressed', x === b)); const f = b.dataset.f; if (cook) cook.hidden = !!f; const shown = cards.filter(c => { const on = !f || c.dataset.t.split(' ').includes(f); c.hidden = !on; c.classList.remove('big'); return on; }); const n = shown.length; shown.forEach((c, i) => { if ((!f && c._big) || (f && ((n % 3 === 2 && i === 0) || (n % 3 === 1 && (i === 0 || i === n - 1 && n > 1))))) c.classList.add('big'); if (!calm.matches) c.animate([{ transform: 'translateY(60px) rotate(8deg)', opacity: 0 }, { opacity: 1, offset: .4 }, { transform: 'none' }], { duration: 420, delay: i * 45, easing: 'cubic-bezier(.25,1.4,.4,1)', fill: 'backwards' }); }); if (tears) tears.reset(); ask(); }));
  ask();
})();
