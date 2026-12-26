/* Shared by every page: the lights, the paper wipe on the way to a tasting, and pictures that wait until you are close. */
window.Kit = (function () {
  const root = document.documentElement, calm = matchMedia('(prefers-reduced-motion: reduce)'), dark = matchMedia('(prefers-color-scheme: dark)');
  const isDark = () => root.dataset.theme ? root.dataset.theme === 'dark' : dark.matches, heard = [];
  // the stop-motion clock: everything made of paper changes pose twelve times a second, on the same beat
  const beat = () => performance.now() / 83 | 0;
  const tell = () => heard.forEach(f => f()); dark.addEventListener('change', tell);
  function lights() { root.dataset.theme = isDark() ? 'light' : 'dark'; try { localStorage.setItem('shopos-lamp', root.dataset.theme); } catch (e) {} tell(); }
  // the page has stopped moving: whatever was half way in finishes by itself, so every place you stop is a finished poster
  let moved = 0, stop = 0; const woken = []; addEventListener('scroll', () => { moved = performance.now(); clearTimeout(stop); stop = setTimeout(() => woken.forEach(f => f()), 190); }, { passive: true });
  const still = () => performance.now() - moved > 170;
  // v is how far a sheet has come up. Follows the scroll exactly, until you stop with it well on its way
  function arrive(o, v, at = .3) { const now = performance.now(), dt = Math.min(60, now - (o._t || now) || 16); o._t = now; if (v < .04) o._met = false; else if (!o._met && v > at && v < 1 && still()) o._met = true; if (!o._met) return o._a = v; const a = o._a ?? v; return o._a = 1 - a < .004 ? 1 : a + (1 - a) * (1 - Math.exp(-dt / 130)); }
  // run once, a screen and a half before el turns up
  const near = (el, f, m = '150%') => { const io = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { io.disconnect(); f(); } }, { rootMargin: m + ' 0px' }); io.observe(el); };
  // once the page is up: bring in every waiting picture, four at a time, top to bottom. extra() lists what the scripts will want later
  function ahead(extra) {
    const net = navigator.connection; if (net && (net.saveData || /2g/.test(net.effectiveType))) return;
    const start = () => setTimeout(() => {
      const top = scrollY - innerHeight, late = [...document.querySelectorAll('img[loading=lazy]')].map(i => [i, i.getBoundingClientRect().top + scrollY]).sort((a, b) => (a[1] < top) - (b[1] < top) || a[1] - b[1]).map(a => a[0]), list = [...late, ...(extra ? extra() : [])];
      const next = () => {
        const i = list.shift(); if (!i) return; if (typeof i === 'function') { i(); return next(); } const p = typeof i === 'string' ? new Image() : i, go = () => setTimeout(next, 0); if (p.src && p.complete && p.naturalWidth) return go();
        p.addEventListener('load', go, { once: true }); p.addEventListener('error', go, { once: true }); p.fetchPriority = 'low'; if (p === i) p.loading = 'eager'; else p.src = i;
      }; for (let n = 0; n < 4; n++) next();
    }, 250); if (document.readyState === 'complete') start(); else addEventListener('load', start);
  }
  // a picture that fails on a weak connection gets one more go
  document.addEventListener('error', e => { const i = e.target; if (i.tagName !== 'IMG' || i.dataset.again) return; i.dataset.again = 1; setTimeout(() => { const s = i.getAttribute('src'); i.src = s + (s.includes('?') ? '&' : '?') + 'again'; }, 1200); }, true);
  // the next page starts loading when you point at its link
  const met = new Set(), peek = e => { const a = e.target.closest?.('a[href*=".html"]'); if (!a || a.origin !== location.origin || met.has(a.pathname)) return; met.add(a.pathname); const l = document.createElement('link'); l.rel = 'prefetch'; l.href = a.pathname; document.head.append(l); }; ['pointerover', 'touchstart', 'focusin'].forEach(t => document.addEventListener(t, peek, { passive: true }));
  // boiling letters only boil while you look
  const boil = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('on', e.isIntersecting)), { rootMargin: '-8%' }); document.querySelectorAll('.boil').forEach(b => boil.observe(b));
  // shadows off for sheets nobody can see
  const far = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('far', !e.isIntersecting)), { rootMargin: '40% 0px' }); document.querySelectorAll('.sheet').forEach(s => far.observe(s));
  // the squeegee
  const mop = new Image(); mop.alt = ''; let wiping = null; const wet = () => { if (!mop.src) mop.src = 'img/cast/squee.webp'; };
  const link = e => e.target.closest?.('a[href="tasting.html"]'); ['pointerover', 'focusin', 'touchstart'].forEach(t => document.addEventListener(t, e => { if (link(e)) wet(); }, { passive: true })); addEventListener('load', () => setTimeout(wet, 6000));
  document.addEventListener('click', e => {
    const a = link(e); if (!a || calm.matches || e.metaKey || e.ctrlKey || e.shiftKey || e.button || wiping) return; e.preventDefault(); wet();
    wiping = document.createElement('div'); wiping.className = 'wipe'; wiping.innerHTML = '<div class="clean"></div>'; wiping.append(mop); document.body.append(wiping);
    const clean = wiping.firstChild, W = innerWidth, w = mop.offsetWidth || W * .8, edge = w * .09, t0 = performance.now(), T = 1050;
    (function step(now) { const t = Math.min(1, (now - t0) / T), q = t < .5 ? 2 * t * t : 1 - (2 - 2 * t) ** 2 / 2, x = -w * .5 + q * (W + w * .62); mop.style.transform = `translate(${x.toFixed(1)}px,${(Math.sin(t * 9) * 8).toFixed(1)}px) rotate(${(Math.sin(t * 7) * 1.2).toFixed(2)}deg)`; clean.style.clipPath = `inset(0 ${Math.max(0, W - x - edge).toFixed(1)}px 0 0)`; if (t < 1) requestAnimationFrame(step); else location.href = a.href; })(t0);
  });
  addEventListener('pageshow', e => { if (e.persisted && wiping) { wiping.remove(); wiping = null; } });
  addEventListener('pageswap', e => { if (wiping && e.viewTransition) e.viewTransition.skipTransition(); });
  // tab into a sheet and it comes to rest, so nothing else is lying on top of what you are using
  let byTab = false; addEventListener('keydown', e => { byTab = e.key === 'Tab'; }, true); addEventListener('pointerdown', () => { byTab = false; }, true);
  document.addEventListener('focusin', e => {
    const s = byTab && e.target.closest('main .sheet'); if (!s || s.matches('.pin,.bw-story,.long') || s.offsetHeight > innerHeight * 1.35) return;
    requestAnimationFrame(() => { const r = e.target.getBoundingClientRect(), was = s.style.position; s.style.position = 'relative'; const top = s.getBoundingClientRect().top + scrollY; s.style.position = was; if (Math.abs(scrollY - top) > 4) scrollTo({ top, behavior: 'instant' }); });
  });
  // the menu: scroll up and it slides back in. On phones a Menu tab opens the same sheet
  const bar = document.querySelector('header.top');
  if (bar) {
    const tab = document.createElement('div'); tab.className = 'peek'; tab.inert = true; const nav = bar.querySelector('nav').cloneNode(true), home = bar.querySelector('.logo').cloneNode(true); nav.setAttribute('aria-label', 'Menu'); nav.id = 'peekNav'; tab.append(home, nav); document.body.append(tab);
    const more = document.createElement('button'); more.type = 'button'; more.className = 'more'; more.textContent = 'Menu'; more.setAttribute('aria-expanded', 'false'); more.setAttribute('aria-controls', 'peekNav'); bar.querySelector('nav').prepend(more);
    let y0 = scrollY, up = 0, on = false; const show = v => { if (v === on) return; on = v; tab.classList.toggle('on', v); tab.inert = !v; more.setAttribute('aria-expanded', v); };
    more.addEventListener('click', e => { e.stopPropagation(); show(!on); if (on) nav.querySelector('a').focus({ preventScroll: true }); });
    addEventListener('scroll', () => { const y = scrollY, d = y - y0; y0 = y; up = d < 0 && performance.now() - asked < 500 ? up - d : 0; if (d > 2 || y < innerHeight * .5) show(false); else if (up > 60) show(true); }, { passive: true });
    // only when a person scrolls up, not when a sheet settles itself
    let asked = -1e4, ty = 0; const ask = () => { asked = performance.now(); }; addEventListener('wheel', e => { if (e.deltaY < 0) ask(); }, { passive: true }); addEventListener('touchstart', e => { ty = e.touches[0].clientY; }, { passive: true }); addEventListener('touchmove', e => { const y = e.touches[0].clientY; if (y > ty) ask(); ty = y; }, { passive: true });
    addEventListener('keydown', e => { if (['ArrowUp', 'PageUp', 'Home'].includes(e.key)) ask(); });
    addEventListener('keydown', e => { if (e.key === 'Escape') show(false); }); document.addEventListener('click', e => { if (on && !tab.contains(e.target)) show(false); });
  }
  // the hand in the corner gets out of the way when there is something to read under it
  const maker = document.getElementById('maker'), paw = document.getElementById('makerBtn'), rg = document.createRange(), WORDS = 'h1,h2,h3,p,li,a,button,label,input,textarea,figure,dt,dd,td,.tell,.slab,.fit b,.ltr';
  const hits = (r, b) => Math.max(0, Math.min(r.right, b.r) - Math.max(r.left, b.l)) * Math.max(0, Math.min(r.bottom, b.b) - Math.max(r.top, b.t));
  function duck() {
    if (!maker || !paw) return; const s = maker.dataset.s; if (s === 'open' || s === 'loud') { delete maker.dataset.duck; return; }
    const W = paw.offsetWidth, H = paw.offsetHeight, R = document.documentElement.clientWidth - parseFloat(getComputedStyle(maker).right || 0), up = s === 'up', b = { l: R - W * (up ? 1.1 : 1), r: R, b: innerHeight, t: innerHeight - H * (up ? .74 : .58) - (up ? 34 : 0) }, area = (b.r - b.l) * (b.b - b.t);
    const top = (x, y) => document.elementsFromPoint(x, y).find(e => !maker.contains(e))?.closest('.sheet');
    let bad = false; for (const e of document.querySelectorAll(WORDS)) {
      if (bad) break; if (maker.contains(e)) continue; const q = e.getBoundingClientRect(); if (!q.width || q.bottom < b.t || q.top > b.b || q.right < b.l || q.left > b.r) continue;
      let rs = [q]; if (!e.matches('input,textarea,figure,.tell,.slab,button,.btn')) { rg.selectNodeContents(e); rs = [...rg.getClientRects()]; }
      bad = rs.some(r => { if (hits(r, b) < 60) return false; const x = Math.min(innerWidth - 2, (Math.max(r.left, b.l) + Math.min(r.right, b.r)) / 2), y = Math.min(innerHeight - 2, (Math.max(r.top, b.t) + Math.min(r.bottom, b.b)) / 2), sh = e.closest('.sheet'); return sh && top(x, y) === sh && getComputedStyle(e).visibility !== 'hidden'; });
    }
    if (!bad) for (const i of document.querySelectorAll('main img')) { const q = i.getBoundingClientRect(); if (q.height > 60 && hits(q, b) > area * .22 && !i.closest('.wall,.tile') && top(Math.min(innerWidth - 2, (Math.max(q.left, b.l) + Math.min(q.right, b.r)) / 2), Math.min(innerHeight - 2, (Math.max(q.top, b.t) + Math.min(q.bottom, b.b)) / 2)) === i.closest('.sheet')) { bad = true; break; } }
    if (bad) maker.dataset.duck = ''; else delete maker.dataset.duck;
  }
  if (maker) { woken.push(() => setTimeout(duck, 60), () => setTimeout(duck, 700)); [700, 1500, 3000, 4600, 6200].forEach(t => setTimeout(duck, t)); new MutationObserver(() => setTimeout(duck, 80)).observe(maker, { attributes: true, attributeFilter: ['data-s', 'data-mode'] }); addEventListener('resize', () => setTimeout(duck, 200)); }
  return { root, calm, beat, isDark, lights, near, ahead, still, arrive, duck, onStill: f => woken.push(f), onLights: f => heard.push(f) };
})();
