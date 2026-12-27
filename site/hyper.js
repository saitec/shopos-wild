/* The Hyperbrand page: two scenes that play as you scroll, a hen with rockets, and a bakery that learns.
   Both scenes work out every position from one number, how far through the scene you are, so they run backwards too. */
(function () {
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)], calm = Kit.calm, c01 = t => Math.min(1, Math.max(0, t)), pose = t => Math.round(t * 12) / 12;
  const relay = $('.hb-relay'), fall = $('.hb-fall'), posters = $$('.hb-posters li'), says = $$('.hb-say li'), slips = $$('.hb-wall li');
  const through = s => { const r = s.getBoundingClientRect(); return r.top > innerHeight || r.bottom < 0 ? null : c01(-r.top / (r.height - innerHeight)); };
  const put = (el, t) => { if (el._t !== t) el.style.transform = el._t = t; };

  function relayAt(p) { // each poster is slapped on top of the last one
    const t = p * (posters.length - 1) * 1.12; let now = 0;
    posters.forEach((li, i) => { const u = i ? pose(c01((t - i + .55) / .4)) : 1; if (u > .5) now = i; put(li, u >= 1 ? '' : `translate(${(1 - u) * 34}%,${(1 - u) * 135}%) rotate(${(1 - u) * 26}deg)`); });
    says.forEach((li, i) => li.classList.toggle('on', i === now)); relay.classList.toggle('done', p > .95);
  }
  // the bottom row goes first, then whatever was standing on it
  slips.forEach((li, i) => { const row = i / 5 | 0; li._at = .06 + (5 - row) * .085 + ((i * 53) % 17) / 17 * .13; li._spin = ((i * 29) % 13 - 6) * 11; li._side = ((i * 41) % 9 - 4) * 1.6; });
  function fallAt(p) {
    slips.forEach(li => { const u = pose(c01((p - li._at) / .24)); put(li, u ? `translate(${(li._side * u).toFixed(1)}vw,${(u * u * 135).toFixed(1)}svh) rotate(${(li._spin * u).toFixed(1)}deg)` : ''); const gone = u >= 1; if (li._gone !== gone) { li._gone = gone; li.style.visibility = gone ? 'hidden' : ''; } });
    fall.classList.toggle('done', p > .84);
  }
  let queued = false; function tick() { queued = false; let p; if ((p = through(relay)) !== null) relayAt(p); if ((p = through(fall)) !== null) fallAt(p); }
  const ask = () => { if (!queued) { queued = true; requestAnimationFrame(tick); } };
  if (calm.matches) { relay.classList.add('done'); fall.classList.add('done'); says.forEach((li, i) => li.classList.toggle('on', i === says.length - 1)); }
  else { addEventListener('scroll', ask, { passive: true }); addEventListener('resize', ask); ask(); }

  // off she goes, and back in from the other side
  const hen = $('.hb-hero .pp-pic'), go = $('#hbGo'); let flying = false;
  go.addEventListener('click', () => {
    if (flying) return; if (calm.matches) { go.textContent = 'Whoosh'; return; } flying = true; go.textContent = 'Hold on';
    const base = getComputedStyle(hen).transform, m = base === 'none' ? '' : base, at = (x, y, r) => ({ transform: `translate(${x}vw,${y}svh) ${m} rotate(${r}deg)` });
    hen.animate([at(0, 0, 0), { ...at(-5, 1, -7), offset: .16 }, { ...at(-4.5, .5, -9), offset: .24 }, { ...at(120, -28, -16), offset: .52 }, { ...at(-120, 10, 5), offset: .521 }, { ...at(4, 0, 4), offset: .86 }, at(0, 0, 0)], { duration: 2300, easing: 'steps(26)' }).finished.then(() => { flying = false; go.textContent = 'Again'; }, () => { flying = false; });
  });

  // the bakery. Every round starts from the notes of the one before
  const ROUNDS = [
    ['Bread.', 'beige', 'Nobody stopped.', 'Plain is invisible.'],
    ['Bread on wheels.', 'pink', 'People stopped. Nobody bought.', 'Wheels make them look.'],
    ['Warm at five.', 'yellow', 'A queue at five.', 'Warm sells it.'],
    ['Last one. Run.', 'orange', 'Gone by six. One small argument.', 'Say when it runs out.'],
    ['Same time tomorrow?', 'green', 'They came back.', 'Regulars like to be asked.']];
  const print = $('#hbPrint'), word = print.querySelector('b'), heard = $('#hbHeard'), notes = $('#hbNotes'), next = $('#hbNext'); let r = 0;
  const wipe = (el, k, o) => calm.matches || el.animate(k, o);
  next.addEventListener('click', () => {
    r = (r + 1) % ROUNDS.length; const [line, colour, said, note] = ROUNDS[r];
    word.textContent = line; print.dataset.r = r + 1; print.classList.toggle('long', line.length > 14); print.style.setProperty('--p', `var(--hb-${colour})`);
    heard.querySelector('b').textContent = 'Round ' + (r + 1); heard.querySelector('span').textContent = said;
    if (!r) notes.textContent = ''; const li = document.createElement('li'); li.textContent = note; notes.append(li);
    next.textContent = r === ROUNDS.length - 1 ? 'Start again' : 'Another round';
    wipe(print, [{ transform: 'translateY(-70svh) rotate(-14deg)' }, { transform: 'translateY(8px) rotate(2deg)', offset: .75 }, { transform: 'none' }], { duration: 420, easing: 'steps(6)' });
    wipe(li, [{ transform: 'translateX(-30vw) rotate(-16deg)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 420, delay: 180, fill: 'backwards', easing: 'cubic-bezier(.25,1.4,.4,1)' });
  });
})();
