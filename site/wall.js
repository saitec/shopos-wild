/* The brand wall. Every logo we have, each on its own snipped tag, laid like bricks round the headline so nothing is hidden or cut off.
   One picture (img/logos.webp) and one canvas. Tags shove away from the mouse; a click bursts, swarms or reshuffles them. */
window.Wall = class {
  constructor(host, box, keep, calm) {
    Object.assign(this, { host, box, keep, calm, c: box.getContext('2d'), m: null, born: 0, move: 0 }); this.pic = new Image(); this.cot = new Image(); let left = 2; this.pic.onload = this.cot.onload = () => { if (!--left) { this.lay(); this.wake(); } }; this.cot.src = 'img/tex/cotton.webp'; this.pic.src = 'img/logos.webp';
    const r = Math.random; this.tags = LOGOS.map(([name, sx, sy, w, h], i) => ({ name, sx, sy, w, h, ink: i % 6 === 1 ? '#fbf14f' : i % 7 === 3 ? '#d3e8ff' : '#fffdf8', cut: Array.from({ length: 8 }, r), tilt: (r() - .5) * .13, ph: r() * 6.28, wait: r() * .7, x: 0, y: 0, a: 0, vx: 0, vy: 0, va: 0 }));
    const at = e => { const b = box.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top]; };
    host.addEventListener('pointermove', e => { this.m = e.pointerType === 'mouse' ? at(e) : null; this.wake(); }); host.addEventListener('pointerleave', () => { this.m = null; }); host.addEventListener('click', e => this.go(...at(e)));
    addEventListener('resize', () => { if (this.ready && (this.W !== box.clientWidth || Math.abs(this.H - box.clientHeight) > 90)) this.lay(); this.wake(); });
    new IntersectionObserver(es => { this.seen = es.at(-1).isIntersecting; this.wake(); }).observe(box);
  }
  // find the biggest size at which all of them fit, then share the space out evenly
  lay() {
    const W = this.W = this.box.clientWidth, H = this.H = this.box.clientHeight, d = this.d = Math.min(2, devicePixelRatio || 1), phone = W < 700; if (!W) return; this.box.width = W * d; this.box.height = H * d;
    const k = this.keep, K = { l: k.offsetLeft - 14, r: k.offsetLeft + k.offsetWidth + 14, t: k.offsetTop - 4, b: k.offsetTop + k.offsetHeight }, mx = phone ? 8 : W * .018, top = phone ? 26 : H * .045, end = H - (phone ? 40 : H * .1); let got = null;
    const key = this.tags.map(t => [t, t.w * (.82 + Math.random() * .36)]).sort((a, b) => b[1] - a[1]).map(a => a[0]);
    for (let s = 1; s > .2 && !got; s -= .02) {
      const px = 15 * s + 3, py = 11 * s + 3, gap = phone ? 5 : 9 * s, th = Math.min(112, 74) * s + py * 2, rows = Math.floor((end - top + gap) / (th + gap)); if (!rows) continue; const step = (end - top - th) / Math.max(1, rows - 1), spans = [];
      for (let i = 0; i < rows; i++) { const y = top + i * step, hit = y + th > K.t && y < K.b; (hit ? [[mx, K.l], [K.r, W - mx]] : [[mx, W - mx]]).forEach(([a, b]) => { if (b - a > 40) spans.push({ a, b: !phone && y + th > H - 290 ? Math.min(b, W - 150) : b, y: y + th / 2, th, left: (!phone && y + th > H - 290 ? Math.min(b, W - 150) : b) - a + gap, in: [] }); }); }
      const ok = key.every(t => { const z = Math.min(s * .74, (th - py * 2) / t.h), tw = t.w * z + px * 2, sp = spans.reduce((m, o) => o.left / (o.b - o.a) > m.left / (m.b - m.a) && o.left >= tw + gap || m.left < tw + gap ? o : m); if (sp.left < tw + gap) return false; sp.left -= tw + gap; sp.in.push([t, tw, t.h * z + py * 2, z]); return true; });
      if (ok) got = { spans, gap };
    }
    if (!got) return; got.spans.forEach(sp => { const n = sp.in.length, air = (sp.left - got.gap) / n + got.gap; let x = sp.a + (air - got.gap) / 2; sp.in.sort(() => Math.random() - .5).forEach(([t, tw, th, z]) => { t.hx = x + tw / 2; t.hy = sp.y + (Math.random() - .5) * Math.max(0, sp.th - th) * .6; x += tw + air; this.bake(t, tw, th, z); }); });
    if (!this.ready) this.tags.forEach(t => { const a = Math.atan2(t.hy - H / 2, t.hx - W / 2); t.x = W / 2 + Math.cos(a) * W; t.y = H / 2 + Math.sin(a) * W; t.a = (Math.random() - .5) * 6; }); this.ready = true;
  }
  bake(t, w, h, z) {
    const d = this.d, b = t.b || (t.b = document.createElement('canvas')), g = b.getContext('2d'), P = 10, q = t.cut, e = Math.min(5, h * .1); t.tw = w; t.th = h; b.width = (w + P * 2) * d; b.height = (h + P * 2) * d; g.setTransform(d, 0, 0, d, P * d, P * d);
    g.beginPath(); [[q[0] * e, q[1] * e], [w * (.3 + q[2] * .4), q[3] * e * .5], [w - q[4] * e, q[5] * e], [w - q[6] * e * .6, h - q[7] * e], [w * (.3 + q[1] * .4), h - q[0] * e * .5], [q[3] * e, h - q[2] * e]].forEach(p => g.lineTo(...p)); g.closePath();
    g.save(); g.shadowColor = 'rgb(0 0 0/.34)'; g.shadowBlur = 7 * d; g.shadowOffsetY = 3 * d; g.fillStyle = t.ink; g.fill(); g.restore(); g.save(); g.clip(); g.globalAlpha = .55; g.drawImage(this.cot, 0, 0, 400, 400 * h / w, 0, 0, w, h); g.restore();
    g.imageSmoothingQuality = 'high'; g.drawImage(this.pic, t.sx, t.sy, t.w, t.h, (w - t.w * z) / 2, (h - t.h * z) / 2, t.w * z, t.h * z);
  }
  go(x, y) {
    if (!this.ready) return; const how = this.calm.matches ? 2 : this.move++ % 3, now = performance.now() / 1000;
    if (how === 2) { this.lay(); this.tags.forEach(t => { t.va += (Math.random() - .5) * 14; }); } // new places for everyone
    else this.tags.map(t => [t, Math.hypot(t.x - x, t.y - y)]).sort((a, b) => a[1] - b[1]).forEach(([t, r], i) => { if (how) { const a = i * 2.4, s = Math.sqrt(i + .5) * this.tags[0].th * .42; t.to = [x + Math.cos(a) * s, y + Math.sin(a) * s * .7, now + i * .004, now + 1.15]; } else { const f = 2600 * Math.exp(-r / 420); t.vx += (t.x - x) / (r || 1) * f; t.vy += (t.y - y) / (r || 1) * f; t.va += (Math.random() - .5) * f * .012; } });
    this.wake();
  }
  wake() { if (this.on || !this.seen || !this.ready) return; this.on = true; this.last = performance.now(); if (!this.born) this.born = this.last / 1000; requestAnimationFrame(t => this.tick(t)); }
  tick(ms) {
    if (!this.seen) { this.on = false; return; } const now = ms / 1000, dt = Math.min(.033, Math.max(.001, (ms - this.last) / 1000)), { c, d, W, H, m } = this, calm = this.calm.matches; this.last = ms; c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, W * d, H * d);
    this.tags.forEach(t => {
      if (calm) { t.x = t.hx; t.y = t.hy; t.a = t.tilt; } else if (now - this.born > t.wait) {
        let gx = t.hx + Math.sin(now * .7 + t.ph) * 2.5, gy = t.hy + Math.cos(now * .9 + t.ph) * 2.5, k = 60, f = 11; if (t.to) { if (now > t.to[3]) { t.to = null; const a = Math.random() * 6.28; t.vx += Math.cos(a) * 900; t.vy += Math.sin(a) * 900; t.va += (Math.random() - .5) * 20; } else if (now > t.to[2]) { gx = t.to[0]; gy = t.to[1]; k = 130; f = 16; } }
        if (m) { const x = t.x - m[0], y = t.y - m[1], r = Math.hypot(x, y); if (r < 130) { const s = (1 - r / 130) ** 2 * 5200 * dt; t.vx += x / (r || 1) * s; t.vy += y / (r || 1) * s; t.va += Math.sign(x) * s * .008; } }
        t.vx += ((gx - t.x) * k - t.vx * f) * dt; t.vy += ((gy - t.y) * k - t.vy * f) * dt; t.va += ((t.tilt - t.a) * 50 - t.va * 8) * dt; t.x += t.vx * dt; t.y += t.vy * dt; t.a += t.va * dt;
        if (now - this.born > 2.2) { t.x = Math.min(W - t.tw / 2 - 3, Math.max(t.tw / 2 + 3, t.x)); t.y = Math.min(H - t.th / 2 - 6, Math.max(t.th / 2 + 6, t.y)); } // nobody leaves the page
      }
      const co = Math.cos(t.a) * d, si = Math.sin(t.a) * d; c.setTransform(co, si, -si, co, t.x * d, t.y * d); c.drawImage(t.b, -t.tw / 2 - 10, -t.th / 2 - 10, t.tw + 20, t.th + 20);
    });
    if (calm) { this.on = false; return; } requestAnimationFrame(t => this.tick(t));
  }
};
