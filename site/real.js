/* The raw shoot under your thumb: one film with both versions stacked in it, the torn edge decides which one you see. Drag it, or let it tear itself once. */
(() => {
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  document.querySelectorAll('.real').forEach(sec => {
    const box = sec.querySelector('.real-film'), v = box.querySelector('video'), c = box.querySelector('canvas'), g = c.getContext('2d'), r = box.querySelector('input'), poster = new Image(), J = [], K = [];
    let W = 0, H = 0, x = 1, goal = 1, mine = false, on = false, last = 0, drawn = -1, src = null, t0 = 0, sd = 5; const rnd = () => (sd = sd * 16807 % 2147483647) / 2147483647;
    for (let i = 0; i <= 44; i++) { J.push((rnd() - .5) * 16 + Math.sin(i * .5) * 7); K.push(9 + rnd() * 10); }
    const size = () => { const b = box.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1); W = c.width = Math.round(box.clientWidth * d); H = c.height = Math.round(box.clientHeight * d); drawn = -1; if (b.width) draw(); };
    function edge(off, k) { const s = W / 1000 + .35; for (let i = 0; i <= 44; i++) { const y = H * i / 44, lean = (.5 - i / 44) * W * .035; g.lineTo(x * W + lean + (J[i] + (k ? K[i] : 0)) * s + off, y); } }
    function draw() {
      if (!src || !W) return; const sw = src.videoWidth || src.naturalWidth, sh = (src.videoHeight || src.naturalHeight) / 2;
      g.clearRect(0, 0, W, H); g.drawImage(src, 0, sh + 1, sw, sh - 1, 0, 0, W, H);
      if (x > .005) {
        g.save(); g.shadowColor = 'rgb(20 10 5/.45)'; g.shadowBlur = W * .012; g.fillStyle = '#fffdf8'; g.beginPath(); g.moveTo(-40, 0); edge(0, 1); g.lineTo(-40, H); g.fill(); g.restore();
        g.save(); g.beginPath(); g.moveTo(0, 0); edge(0, 0); g.lineTo(0, H); g.clip(); g.drawImage(src, 0, 0, sw, sh - 1, 0, 0, W, H); g.restore();
      }
      box.style.setProperty('--x', x.toFixed(4)); drawn = x;
    }
    function loop(now) {
      if (!on) return; const dt = Math.min(.05, (now - last) / 1000 || .016); last = now;
      if (!mine) { const t = (now - t0) / 1000; goal = t < .5 ? .98 : t < 2.1 ? .98 - .86 * (1 - (1 - (t - .5) / 1.6) ** 3) : t < 3.2 ? .12 + .38 * (1 - (1 - (t - 2.1) / 1.1) ** 3) : .5; r.value = goal * 100; }
      x += (goal - x) * (1 - Math.exp(-dt * 16)); if (v.readyState >= 2) src = v; draw(); requestAnimationFrame(loop);
    }
    r.addEventListener('input', () => { mine = true; goal = r.value / 100; box.classList.add('held'); if (calm.matches) { x = goal; draw(); } });
    new IntersectionObserver(es => { const i = es.at(-1).isIntersecting; if (i && !poster.src) { poster.onload = () => { src = src || poster; size(); }; poster.src = v.poster; if (!calm.matches) { v.preload = 'auto'; v.load(); } } }, { rootMargin: '120% 0px' }).observe(box);
    new IntersectionObserver(es => { const i = es.at(-1).isIntersecting; if (calm.matches) { x = goal = .5; draw(); return; } if (i && !on) { on = true; t0 = last = performance.now(); if (!mine) x = .98; v.play().catch(() => {}); requestAnimationFrame(loop); } else if (!i) { on = false; v.pause(); } }, { threshold: .3 }).observe(box);
    addEventListener('resize', size); size();
  });
})();
