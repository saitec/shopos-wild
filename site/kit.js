/* Shared by every page: the lights, the paper wipe on the way to a tasting, and pictures that wait until you are close. */
window.Kit = (function () {
  const root = document.documentElement, calm = matchMedia('(prefers-reduced-motion: reduce)'), dark = matchMedia('(prefers-color-scheme: dark)');
  const isDark = () => root.dataset.theme ? root.dataset.theme === 'dark' : dark.matches, heard = [];
  // the stop-motion clock: everything made of paper changes pose twelve times a second, on the same beat
  const beat = () => performance.now() / 83 | 0;
  const tell = () => heard.forEach(f => f()); dark.addEventListener('change', tell);
  function lights() { root.dataset.theme = isDark() ? 'light' : 'dark'; try { localStorage.setItem('shopos-lamp', root.dataset.theme); } catch (e) {} tell(); }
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
  return { root, calm, beat, isDark, lights, near, ahead, onLights: f => heard.push(f) };
})();
