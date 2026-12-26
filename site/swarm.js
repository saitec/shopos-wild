/* stories: a number, drawn to scale in animals. Two buttons, two crowds. They get out of the way of your mouse. */
(() => {
  const c = document.getElementById('swarm'), calm = Kit.calm.matches; if (!c) return;
  const sheet = c.closest('.sheet'), kind = sheet.dataset.kind, say = document.getElementById('swSay'), btns = [...sheet.querySelectorAll('.mk button')], x = c.getContext('2d'), img = new Image();
  let S = [], W = 0, H = 0, d = 1, size = 0, spr = null, dim = null, raf = 0, shown = 0, now = null, mouse = null, last = null, rand = 1;
  const rnd = () => (rand = rand * 16807 % 2147483647) / 2147483647, fmt = n => n.toLocaleString('en-US');
  function stamp(px, a) { const k = document.createElement('canvas'), r = img.naturalWidth / img.naturalHeight; k.width = Math.ceil(r > 1 ? px : px * r); k.height = Math.ceil(r > 1 ? px / r : px); const g = k.getContext('2d'); g.imageSmoothingQuality = 'high'; g.globalAlpha = a; g.drawImage(img, 0, 0, k.width, k.height); return k; }
  function put(s) { let px = s.x, py = s.y; if (mouse) { const dx = px - mouse[0], dy = py - mouse[1], q = Math.hypot(dx, dy) || 1, R = Math.max(70, size * 1.4); if (q < R) { const m = (R - q) * .75; px += dx / q * m; py += dy / q * m; } } const i = s.dim ? dim : spr, co = Math.cos(s.r) * d, si = Math.sin(s.r) * d; x.setTransform(co, si, -si, co, px * d, py * d); x.drawImage(i, -i.width / d / 2, -i.height / d / 2, i.width / d, i.height / d); }
  function lay(n, keep) {
    rand = 4242 + n; d = Math.min(2, devicePixelRatio || 1); W = sheet.clientWidth; H = c.offsetHeight; c.width = W * d; c.height = H * d;
    const ar = Math.min(1.6, Math.max(.55, img.naturalWidth / img.naturalHeight)), cell = Math.sqrt(W * H / n * ar), cols = Math.max(1, Math.round(W / cell)), rows = Math.ceil(n / cols), cw = W / cols, ch = H / rows; size = Math.min(Math.max(cw, ch) * (n > 900 ? 1.75 : n > 60 ? 1.9 : n > 12 ? 1.15 : .95), H * .62, 460); spr = stamp(size * d, 1); dim = stamp(size * d, .2);
    S = [];
    if (n <= 5) { const big = W > 900, bx = big ? [W * .05, H * .3, W * .53, H * .58] : [W * .02, H * .2, W * .96, H * .27], r = img.naturalWidth / img.naturalHeight, cw1 = bx[2] / n; size = Math.min(cw1 * 1.12, r > 1 ? bx[3] * r : bx[3]); spr = stamp(size * d, 1); for (let i = 0; i < n; i++) S.push({ x: bx[0] + cw1 * (i + .5), y: bx[1] + bx[3] / 2 + (i % 2 ? 1 : -1) * H * .03, r: (i % 2 ? .08 : -.08), dim: false, odd: false }); return; }
    for (let i = 0; i < n; i++) S.push({ x: (i % cols + .5 + ((i / cols | 0) % 2 ? .25 : -.25) + (rnd() - .5) * .7) * cw, y: ((i / cols | 0) + .5 + (rnd() - .5) * .7) * ch, r: (rnd() - .5) * .4, dim: false, odd: false });
    if (keep) S.forEach((s, i) => { s.dim = i % keep !== 0; });
    S.sort((a, b) => (b.dim - a.dim) || a.y - b.y);
    // the odd one stands where you can see it, never behind the card
    if (kind === 'odd') { const w = W > 900 ? [.34, .56] : [.42, .42], o = S.reduce((a, s) => Math.hypot(s.x - W * w[0], s.y - H * w[1]) < Math.hypot(a.x - W * w[0], a.y - H * w[1]) ? s : a); o.odd = true; o.r = Math.PI; }
  }
  function fill() { const t0 = performance.now(), T = calm ? 1 : Math.min(1700, 500 + S.length * .8); cancelAnimationFrame(raf); shown = 0; last = null; x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, c.width, c.height);
    const step = t => { const to = Math.ceil(S.length * Math.min(1, Math.max(0, (t - t0) / T))); for (; shown < to; shown++) put(S[shown]); count(shown); if (shown < S.length) raf = requestAnimationFrame(step); else raf = 0; }; raf = requestAnimationFrame(step); }
  function count(n) { const k = +now.dataset.keep, big = t => { const b = document.createElement('b'); b.textContent = t; return b; }; say.replaceChildren(big(fmt(n)), k ? ` tries, ${fmt(Math.ceil(n / k))} used.` : kind === 'odd' && n === S.length ? ' Find the upside-down one.' : ''); }
  function go(b) { now = b; btns.forEach(o => o.setAttribute('aria-pressed', o === b)); lay(+b.dataset.n, +b.dataset.keep); fill(); }
  // only the patch under the mouse is drawn again, so ten thousand of them stay quick
  let q = 0; function patch() { q = 0; if (raf || !S.length) return; const R = Math.max(70, size * 1.4) * 1.8 + size, pts = [last, mouse].filter(Boolean); if (!pts.length) return; const a = Math.min(...pts.map(p => p[0])) - R, b = Math.max(...pts.map(p => p[0])) + R, e = Math.min(...pts.map(p => p[1])) - R, f = Math.max(...pts.map(p => p[1])) + R;
    x.save(); x.setTransform(d, 0, 0, d, 0, 0); x.beginPath(); x.rect(a, e, b - a, f - e); x.clip(); x.clearRect(a, e, b - a, f - e); const m = size + R; for (const s of S) if (s.x > a - m && s.x < b + m && s.y > e - m && s.y < f + m) put(s); x.restore(); last = mouse; }
  const at = e => { const r = c.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  if (!calm) { c.addEventListener('pointermove', e => { mouse = at(e); if (!q) q = requestAnimationFrame(patch); }); c.addEventListener('pointerleave', () => { last = mouse || last; mouse = null; if (!q) q = requestAnimationFrame(patch); }); }
  c.addEventListener('click', e => { if (kind !== 'odd') return; const p = at(e), o = S.find(s => s.odd); say.textContent = o && Math.hypot(o.x - p[0], o.y - p[1]) < size * 1.3 ? (S.length > 100 ? 'Found it, in all of that? Come and work here.' : 'Found it. See how much easier that was?') : 'Not that one. That one is fine.'; });
  btns.forEach(b => b.addEventListener('click', () => go(b)));
  let w0 = 0; new ResizeObserver(() => { if (now && Math.abs(sheet.clientWidth - w0) > 4) { w0 = sheet.clientWidth; go(now); } }).observe(sheet);
  img.src = c.dataset.src; img.decode().then(() => new IntersectionObserver((es, o) => { if (es.at(-1).isIntersecting) { o.disconnect(); w0 = sheet.clientWidth; go(btns[0]); if (kind !== 'odd') setTimeout(() => { if (now === btns[0]) go(btns[1]); }, 1700); } }, { threshold: .45 }).observe(sheet)).catch(() => {});
})();
/* HomeTown: measure the door */
(() => {
  const r = document.getElementById('ftR'); if (!r) return; const w = document.getElementById('ftW'), out = document.getElementById('ftOut'), crab = document.querySelector('.ft-crab'), door = document.querySelector('.ft-door'), b = document.getElementById('ftPush'), D = Kit.calm.matches ? 1 : 900; let busy = false, tries = 0;
  const set = () => { w.textContent = r.value; crab.style.setProperty('--w', r.value / 90); }; r.addEventListener('input', () => { crab.style.visibility = ''; door.classList.remove('full'); out.textContent = ''; set(); }); set();
  const NO = ['Stuck. There is a cousin behind it.', 'Still stuck. The cousin would like some water.', 'It is the same door. Measure it.'];
  b.addEventListener('click', async () => { if (busy || door.classList.contains('full')) return; busy = true; const c = crab.getBoundingClientRect(), o = door.getBoundingClientRect(), fit = +r.value <= 90, gap = o.left - c.right;
    if (fit) { await crab.animate({ translate: ['0 0', `${o.left - c.left + o.width * .5}px 0`], scale: ['1', '.86'], opacity: [1, 1, 0], offset: [0, .86, 1] }, { duration: D * 1.3, easing: 'ease-in-out' }).finished; crab.style.visibility = 'hidden'; door.classList.add('full'); out.textContent = 'In it goes. All you had to do was measure.'; }
    else { await crab.animate({ translate: ['0 0', `${gap + 26}px 0`, `${gap}px 0`, `${gap + 22}px 0`, `${gap}px 0`, `${gap + 18}px 0`, '0 0'], rotate: ['0deg', '6deg', '-5deg', '9deg', '-4deg', '5deg', '0deg'], offset: [0, .35, .45, .55, .65, .75, 1] }, { duration: D * 1.6, easing: 'ease-in-out' }).finished; out.textContent = NO[Math.min(tries++, 2)]; } busy = false; });
})();
/* Celio: one picture, seven frames */
(() => {
  const g = document.getElementById('j7'); if (!g) return; const box = document.querySelector('.j7'), t = box.querySelector('.j7-t'), say = document.getElementById('j7Say'), B = [...g.children];
  const T = [['', 'An arm away. They want to see the collar.'], ['', 'Surrounded by rivals. Keep it plain and close.'], ['', 'One thumb, half a second.'], ['celio*', 'Seen from across the road. Big shirt, few words.'], ['', 'Someone walking past, late for lunch.'], ['Hello, collar.', 'Between a bank and a dentist. Be nicer than both.'], ['Happy Diwali', 'It has your name in it, so it has to be polite.']];
  const go = i => { box.dataset.j = i; t.textContent = T[i][0]; say.textContent = T[i][1]; B.forEach((b, k) => b.setAttribute('aria-pressed', k === i)); }; B.forEach((b, i) => b.addEventListener('click', () => go(i))); go(0);
})();
