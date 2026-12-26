/* stories: tick what you already do, and the page tells you how you did */
(() => {
  document.querySelectorAll('.ticks').forEach(u => { const out = u.nextElementSibling, b = [...u.querySelectorAll('input')], n = b.length;
    u.addEventListener('change', () => { const k = b.filter(x => x.checked).length; out.textContent = k === 0 ? 'Tick what you already do. Be honest.' : k === n ? `${k} out of ${n}. Do you want a job?` : k / n > .6 ? `${k} out of ${n}. Annoyingly good.` : k === 1 ? `One out of ${n}. Everybody starts somewhere.` : `${k} out of ${n}. Monday is going to be fun.`; }); });
})();
/* stories: the long version stays folded until you ask, or until a link or a page search lands in it */
(() => {
  const b = document.getElementById('more'), r = document.getElementById('read'); if (!b || !r) return;
  const open = on => { if (on) r.removeAttribute('hidden'); else r.setAttribute('hidden', 'until-found'); b.setAttribute('aria-expanded', on); b.textContent = on ? 'Fold it away' : 'Read all of it'; dispatchEvent(new Event('resize')); };
  b.addEventListener('click', () => { const on = r.hasAttribute('hidden'); open(on); if (on) r.scrollIntoView({ behavior: Kit.calm.matches ? 'auto' : 'smooth', block: 'start' }); });
  r.addEventListener('beforematch', () => open(true));
  const hash = () => { const t = /^#s\d+$/.test(location.hash) && document.querySelector(location.hash); if (t) { open(true); t.scrollIntoView(); } }; hash(); addEventListener('hashchange', hash);
})();

/* the films: our own button first, the browser's bar once it is rolling */
document.querySelectorAll('.prints .roll').forEach(b => b.addEventListener('click', () => { const v = b.parentNode.querySelector('video'); v.controls = true; b.hidden = true; v.play().catch(() => {}); }));
