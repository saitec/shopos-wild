/* The heap at the bottom: every cutout is a stick with a round head and round feet, dropped on the logo.
   Throw them, poke them, or push through them with the mouse. */
(function () {
  const G = 1500, SAY = {
    sam: 'I want you. For lunch.', milkmaid: 'One flat white.', aldrin: 'One small splash.', nefertiti: 'My good side is both.', mango: 'I am the disco.', fish: 'Fresh in.', pigeon: 'I took nothing.', boombox: 'Louder?', rickshaw: 'The cat drives.',
    'cast/gander': 'Honk if you ship.', 'cast/lady': 'Charmed.', 'cast/shade': 'Lights off?', 'cast/helmet': 'Nobody home.', 'cast/monkey': 'I direct now.', 'cast/cockatoo': 'Say it again.', 'cast/chair': 'Sit with that.', 'cast/owl': 'Who?',
    'cast/hippo': 'Lightly glazed.', 'cast/bear': 'Bear with me.', 'cast/goat': 'Greatest of all.', 'cast/sofa': 'Long meeting?', 'cast/mules': 'Mind the heel.', 'cast/throne': 'Taken.', 'cast/tankard': 'Cheers.', 'cast/pony': 'One trick. A good one.'
  };
  class Yard {
    constructor(el, floor, names, face, calm) { Object.assign(this, { el, floor, face, calm, b: [], names, m: { x: -999, y: -999, vx: 0, vy: 0 } }); this.wire(); }
    size() { const r = this.el.getBoundingClientRect(); this.W = r.width; this.H = this.floor.getBoundingClientRect().top - r.top + 6; }
    fill() {
      this.size(); this.el.textContent = ''; this.b = []; const base = Math.min(210, Math.max(92, this.W * .135));
      const list = this.W < 700 ? this.names.slice(0, 13) : this.names;
      list.forEach(([n, s], i) => {
        const img = new Image(); img.className = 'thing'; img.draggable = false; img.alt = ''; img.dataset.n = n; img.src = this.face(n);
        const o = { n, img, ready: false }; this.b.push(o); this.el.append(img);
        const go = () => {
          if (o.ready) return; const k = base * s / Math.sqrt(img.naturalWidth * img.naturalHeight); o.w = img.naturalWidth * k; o.h = img.naturalHeight * k; img.style.width = o.w + 'px';
          o.wide = o.w > o.h; const lo = Math.min(o.w, o.h), hi = Math.max(o.w, o.h); o.r = lo * .4; o.L = Math.max(hi - 2 * o.r * 1.06, lo * .16);
          const x = o.r + Math.random() * (this.W - 2 * o.r), y = -200 - i * base * .75, a = o.wide ? 0 : Math.PI / 2 + (Math.random() - .5) * .9;
          const p = d => ({ x: x + Math.cos(a) * o.L * d, y: y + Math.sin(a) * o.L * d }); o.a = p(-.5); o.c = p(.5); [o.a, o.c].forEach(q => { q.px = q.x; q.py = q.y; }); o.ready = true; o.img.style.visibility = 'visible';
          if (this.calm.matches) this.settle();
        };
        img.complete && img.naturalWidth ? go() : img.addEventListener('load', go, { once: true });
      });
    }
    settle() { clearTimeout(this.st); this.st = setTimeout(() => { for (let i = 0; i < 700; i++) this.step(1 / 60); this.paint(); }, 200); }
    step(dt) {
      const B = this.b.filter(o => o.ready), W = this.W, H = this.H; let e = 0;
      B.forEach(o => [o.a, o.c].forEach(q => { const vx = (q.x - q.px) * .992, vy = (q.y - q.py) * .992; e += Math.abs(vx) + Math.abs(vy); q.px = q.x; q.py = q.y; q.x += vx; q.y += vy + G * dt * dt; }));
      if (this.held) { const h = this.held; h.q.x += (this.m.x - h.q.x) * .35; h.q.y += (this.m.y - h.q.y) * .35; }
      for (let k = 0; k < 6; k++) {
        B.forEach(o => { const dx = o.c.x - o.a.x, dy = o.c.y - o.a.y, d = Math.hypot(dx, dy) || 1, f = (d - o.L) / d / 2; o.a.x += dx * f; o.a.y += dy * f; o.c.x -= dx * f; o.c.y -= dy * f; });
        for (let i = 0; i < B.length; i++) for (let j = i + 1; j < B.length; j++) {
          const A = B[i], C = B[j], R = A.r + C.r;
          for (const p of [A.a, A.c]) for (const q of [C.a, C.c]) { const dx = q.x - p.x, dy = q.y - p.y, d2 = dx * dx + dy * dy; if (d2 < R * R && d2 > .01) { const d = Math.sqrt(d2), f = (R - d) / d * .42; p.x -= dx * f; p.y -= dy * f; q.x += dx * f; q.y += dy * f; } }
        }
        B.forEach(o => [o.a, o.c].forEach(q => {
          if (!this.held && Math.hypot(this.m.vx, this.m.vy) > 1) { const dx = q.x - this.m.x, dy = q.y - this.m.y, d = Math.hypot(dx, dy), R = o.r + 26; if (d < R && d > 1) { const f = (R - d) / d * .12; q.x += dx * f; q.y += dy * f; } }
          if (q.x < o.r) q.x = o.r; if (q.x > W - o.r) q.x = W - o.r;
          if (q.y > H - o.r) { q.y = H - o.r; q.px = q.x - (q.x - q.px) * .8; }
        }));
      }
      this.m.vx *= .8; this.m.vy *= .8; this.quiet = e < B.length * .09 ? (this.quiet || 0) + 1 : 0;
    }
    paint() { this.b.forEach(o => { if (!o.ready) return; const x = (o.a.x + o.c.x) / 2, y = (o.a.y + o.c.y) / 2, t = Math.atan2(o.c.y - o.a.y, o.c.x - o.a.x) - (o.wide ? 0 : Math.PI / 2); o.x = x; o.y = y; o.img.style.transform = `translate(${(x - o.w / 2).toFixed(1)}px,${(y - o.h / 2).toFixed(1)}px) rotate(${t.toFixed(3)}rad)`; }); if (this.tip) this.tip.style.transform = this.tipAt(); }
    run() { if (this.on || this.calm.matches) return; this.on = true; let last = performance.now(), acc = 0; const f = t => { if (!this.on) return; acc = Math.min(.05, acc + (t - last) / 1000); last = t; while (acc > 1 / 60) { this.step(1 / 60); acc -= 1 / 60; } this.paint(); if (this.quiet > 50 && !this.held) { this.on = false; return; } requestAnimationFrame(f); }; requestAnimationFrame(f); }
    stop() { this.on = false; }
    wake() { this.quiet = 0; this.run(); }
    tipAt() { const o = this.said; return `translate(${Math.min(this.W - this.tip.offsetWidth - 8, Math.max(8, o.x - this.tip.offsetWidth / 2)).toFixed(0)}px,${Math.max(4, o.y - o.h * .5 - 52).toFixed(0)}px)`; }
    poke(o) { this.kick(o, (Math.random() - .5) * 14, -15); this.said = o; if (!this.tip) { this.tip = document.createElement('p'); this.tip.className = 'tip'; this.el.append(this.tip); } this.tip.hidden = false; this.tip.textContent = SAY[o.n] || '...'; this.tip.style.transform = this.tipAt(); clearTimeout(this.tt); this.tt = setTimeout(() => this.tip.hidden = true, 2400); }
    kick(o, x, y) { [o.a, o.c].forEach((q, i) => { q.px = q.x - x * (i ? 1 : .6); q.py = q.y - y; }); this.wake(); }
    shake() { if (this.calm.matches) return this.fill(); this.b.forEach(o => o.ready && this.kick(o, (Math.random() - .5) * 26, -14 - Math.random() * 14)); }
    wire() {
      const at = e => { const r = this.el.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }; let moved = 0, who = null;
      this.el.addEventListener('pointerdown', e => { const o = this.b.find(o => o.img === e.target); if (!o) return; who = o; moved = 0; [this.m.x, this.m.y] = at(e); if (e.pointerType !== 'touch' && !this.calm.matches) { const d = q => Math.hypot(q.x - this.m.x, q.y - this.m.y); this.held = { o, q: d(o.a) < d(o.c) ? o.a : o.c }; o.img.style.zIndex = 3; this.wake(); } });
      addEventListener('pointermove', e => { if (e.pointerType === 'touch' || (!this.on && !this.quiet && !this.held)) return; const [x, y] = at(e); this.m.vx = x - this.m.x; this.m.vy = y - this.m.y; moved += Math.abs(this.m.vx) + Math.abs(this.m.vy); this.m.x = x; this.m.y = y; if (y > 0 && y < this.H && !this.on) this.wake(); });
      ['pointerup', 'pointercancel'].forEach(t => addEventListener(t, () => { if (this.held) this.held.o.img.style.zIndex = ''; this.held = null; if (who && t === 'pointerup' && moved < 8) this.poke(who); who = null; }));
    }
  }
  window.Yard = Yard;
})();
