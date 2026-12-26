// the footer tabs: three throw up their link slips (hover, click or keys), "Get lost" jumps to a random page
(() => {
  const ds = [...document.querySelectorAll('.drawers .drawer')]; if (!ds.length) return;
  const hover = matchMedia('(hover:hover) and (pointer:fine)'), calm = matchMedia('(prefers-reduced-motion:reduce)');
  const set = (d, on) => { if (!d.querySelector('.fan')) return; clearTimeout(d._t); d.classList.toggle('open', on); d.querySelector('.tab').setAttribute('aria-expanded', on); };
  const others = d => ds.forEach(x => x !== d && set(x, false));
  for (const d of ds) {
    const b = d.querySelector('.tab');
    if (b.classList.contains('lost')) { b.addEventListener('click', () => lost(b)); continue; }
    b.addEventListener('click', () => { const on = !d.classList.contains('open') || d._over === 1; d._over = on ? 2 : 0; others(d); set(d, on); }); // a hover opened it: the first click keeps it, the next one shuts it
    d.addEventListener('pointerenter', () => { if (hover.matches) { if (!d.classList.contains('open')) d._over = 1; others(d); set(d, true); } });
    d.addEventListener('pointerleave', () => { if (hover.matches) d._t = setTimeout(() => set(d, false), 260); });
    d.addEventListener('focusout', e => { if (!d.contains(e.relatedTarget)) set(d, false); });
  }
  addEventListener('keydown', e => { if (e.key !== 'Escape') return; const o = ds.find(d => d.classList.contains('open')); if (o) { set(o, false); o.querySelector('.tab').focus(); } });
  addEventListener('click', e => { if (!e.target.closest('.drawers')) others(null); });
  const WORDS = ['Wheee', 'Hold on', 'Left?', 'No, right', 'Somewhere', 'Off we go'];
  function lost(b) {
    const here = location.pathname.split('/').pop() || 'index.html', pages = b.dataset.pages.split(' ').filter(p => p !== here);
    const go = pages[Math.floor(Math.random() * pages.length)], s = b.querySelector('span');
    if (calm.matches) { location.href = go; return; }
    b.classList.add('rolling'); let k = 0;
    const t = setInterval(() => { s.textContent = WORDS[k++]; if (k === WORDS.length) { clearInterval(t); location.href = go; } }, 120);
  }
  addEventListener('pageshow', () => { const b = document.querySelector('.tab.lost'); if (b) { b.classList.remove('rolling'); b.querySelector('span').textContent = 'Get lost'; } });
})();
