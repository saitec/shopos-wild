/* Build with us, round 19: the playbook, after stripe.press.
   Wide screens: the pages are bound into leaves and turn in 3D (a spread is the back of one leaf and the front of the next).
   Narrow screens and no script: the pages sit in a strip you swipe. Chapter 6 is a form the visitor fills in and mails to us. */
(function () {
  const sheet = document.querySelector('.press-sheet'); if (!sheet) return;
  const book = sheet.querySelector('.pb-book'), wrap = book.querySelector('.pages'), at = sheet.querySelector('.pb-at');
  const P = [...wrap.querySelectorAll('.pb-pg')], L = P.length / 2;
  const calm = matchMedia('(prefers-reduced-motion:reduce)'), wide = matchMedia('(min-width:901px) and (min-aspect-ratio:1/1)'), fine = matchMedia('(pointer:fine)');
  let t = 0, spread = false, leaves = [];

  /* ---------- the 3D book ---------- */
  const bind = () => {
    leaves = [];
    for (let k = 0; k < L; k++) { const f = document.createElement('div'); f.className = 'leaf'; f.append(P[2 * k], P[2 * k + 1]); wrap.append(f); leaves.push(f); }
    book.classList.add('spread'); spread = true; turn(t, true);
  };
  const unbind = () => { P.forEach(p => wrap.append(p)); leaves.forEach(f => f.remove()); leaves = []; book.classList.remove('spread'); spread = false; book.style.cssText = ''; };
  const turn = (n, now) => {
    n = Math.max(0, Math.min(L, n)); const from = t; t = n;
    leaves.forEach((f, k) => {
      const on = k < t; f.classList.toggle('turned', on);
      const moving = (k >= Math.min(from, t) && k < Math.max(from, t));
      f.style.zIndex = moving ? 100 + (t > from ? k : L - k) : on ? k + 1 : L - k;
      if (moving && !now) setTimeout(() => { f.style.zIndex = k < t ? k + 1 : L - k; }, calm.matches ? 0 : 950);
      f.inert = !(k === t || k === t - 1); // only the open spread takes clicks and focus
    });
    book.dataset.state = t === 0 ? 'shut' : t === L ? 'back' : 'open';
    at.textContent = t === 0 ? 'cover' : t === L ? 'back cover' : `pages ${2 * t - 1}-${2 * t} of ${P.length - 2}`;
  };

  /* ---------- the strip (phones) ---------- */
  const stripAt = () => { const w = P[0].offsetWidth + 12, i = Math.round(wrap.scrollLeft / w); at.textContent = i === 0 ? 'cover' : `page ${i} of ${P.length - 1}`; book.dataset.state = i === 0 ? 'shut' : 'open'; return i; };
  const stripGo = i => { const w = P[0].offsetWidth + 12; wrap.scrollTo({ left: Math.max(0, Math.min(P.length - 1, i)) * w, behavior: calm.matches ? 'auto' : 'smooth' }); };
  wrap.addEventListener('scroll', () => { if (!spread) stripAt(); }, { passive: true });

  const mode = () => { if (wide.matches && !spread) bind(); else if (!wide.matches && spread) { unbind(); stripAt(); } };
  mode(); wide.addEventListener('change', mode); if (!spread) stripAt();

  const step = d => spread ? turn(t + d) : stripGo(stripAt() + d);
  const goPage = i => { if (spread) turn(i % 2 ? (i + 1) / 2 : i / 2); else stripGo(i); };
  const go = id => { const i = P.findIndex(p => p.id === id); if (i < 0) return; sheet.scrollIntoView({ behavior: calm.matches ? 'auto' : 'smooth', block: 'start' }); goPage(i); };

  let dragged = -1e3;
  /* ---------- controls ---------- */
  sheet.addEventListener('click', e => {
    if (performance.now() - dragged < 80) return;
    const b = e.target.closest('[data-do],[data-go]'); if (!b) {
      // a click on the right page turns forward, on the left page back
      const pg = spread && e.target.closest('.leaf'); if (!pg || e.target.closest('a,button,input,textarea,label')) return;
      const k = leaves.indexOf(pg); step(k < t ? -1 : 1); return;
    }
    if (b.dataset.go) { e.preventDefault(); go(b.dataset.go); return; }
    const d = b.dataset.do;
    if (d === 'open') step(1);
    else if (d === 'next') step(1);
    else if (d === 'prev') step(-1);
    else if (d === 'close') spread ? turn(0) : stripGo(0);
    else if (d === 'details') { const det = sheet.querySelector('.det'), open = det.hidden; det.hidden = !open; b.setAttribute('aria-expanded', open); b.textContent = open ? 'Fewer details' : 'Details'; }
  });
  let seen = false;
  new IntersectionObserver(es => { seen = es.at(-1).isIntersecting; }, { threshold: .5 }).observe(sheet);
  addEventListener('keydown', e => {
    if (!seen || e.target.closest('input,textarea')) return;
    if (e.key === 'ArrowRight') { step(1); e.preventDefault(); } else if (e.key === 'ArrowLeft') { step(-1); e.preventDefault(); }
    else if (e.key === 'Escape') spread ? turn(0) : stripGo(0);
  });
  // drag across the book to turn
  let x0 = null;
  book.addEventListener('pointerdown', e => { if (spread && !e.target.closest('input,textarea,button,a')) x0 = e.clientX; });
  addEventListener('pointerup', e => { if (x0 === null) return; const dx = e.clientX - x0; x0 = null; if (Math.abs(dx) > 50) dragged = performance.now(), step(dx < 0 ? 1 : -1); });

  // the shut book leans toward the mouse, like a book on a table you're about to pick up
  sheet.querySelector('.pb-desk').addEventListener('pointermove', e => {
    if (!spread || !fine.matches || calm.matches || t !== 0) return;
    const r = e.currentTarget.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    book.style.setProperty('--ry', (-22 + x * 18).toFixed(1) + 'deg'); book.style.setProperty('--rx', (8 - y * 10).toFixed(1) + 'deg');
  });

  /* ---------- chapter 6: theirs ---------- */
  const form = sheet.querySelector('.write'), title = form && form.querySelector('#chT'), body = form && form.querySelector('#chB');
  if (form) {
    const mine = [...sheet.querySelectorAll('[data-go="ch6"]')], was = mine.map(a => a.innerHTML);
    const esc = v => v.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
    title.addEventListener('input', () => { const v = title.value.trim(); mine.forEach((a, i) => { a.innerHTML = !v ? was[i] : a.closest('.pb-toc') ? '<b>6.</b> ' + esc(v) : esc(v); }); });
    form.addEventListener('submit', e => {
      e.preventDefault();
      const T = title.value.trim() || 'Untitled', B = body.value.trim();
      location.href = 'mailto:hi@shopos.ai?subject=' + encodeURIComponent('Chapter 6: ' + T) + '&body=' + encodeURIComponent((B ? B + '\n\n' : '') + 'Sent from the ShopOS playbook.');
    });
  }
  /* day one: five stamps, one at a time */
  const d1 = document.querySelector('.dayo'); if (d1 && !calm.matches) { d1.classList.add('wait'); new IntersectionObserver((es, io) => { if (es.at(-1).isIntersecting) { d1.classList.remove('wait'); io.disconnect(); } }, { threshold: .1 }).observe(d1.querySelector('.dayo-list')); }
})();
