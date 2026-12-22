/* Sticker Orbit, ported from the React component to plain JS, with brand logos as the stickers.
   They float in a ring, slide with the mouse, get shoved by it, and a click bursts, swarms or shuffles them. */
(function () {
  const rand = n => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  const out4 = t => 1 - (1 - t) ** 4, io3 = t => t < .5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2, c01 = t => Math.min(1, Math.max(0, t));
  const MOVES = ['burst', 'swarm', 'shuffle'];
  window.Orbit = class {
    constructor(host, layer, keep, pics, calm, cut) { // pics: [src, w, h, name]
      Object.assign(this, { host, layer, keep, pics, calm, p: { x: 0, y: 0, nx: 0, ny: 0, sx: 0, sy: 0, in: false }, born: -1, turn: 0 });
      const n = this.n = host.clientWidth < 700 ? 12 : 20;
      this.ring = Array.from({ length: n }, (_, i) => {
        const li = document.createElement('li'), img = new Image(); img.draggable = false; const bit = document.createElement('span'); bit.className = 'bit'; bit.style.setProperty('--cut', cut(9)); bit.append(img); li.append(bit); layer.append(li);
        const s = { li, img, pic: i % pics.length, angle: i / n * 6.283 + (rand(i) - .5) * .3, ring: .74 + rand(i + 50) * .5, depth: .7 + rand(i + 100) * .5, tilt: (rand(i + 150) - .5) * 34, ph: rand(i + 200) * 6.28, delay: rand(i + 250) * .5, off: [0, 0], vel: [0, 0], spin: 0, sv: 0, clear: [0, 0], pop: 0, pv: 0, at: [0, 0], kickAt: -1, swarmAt: -1, flipAt: -1 };
        this.dress(s); return s;
      });
      this.size(); this.wire();
    }
    dress(s) { const [src, w, h, name] = this.pics[s.pic], k = Math.sqrt(8000 / (w * h)) * (this.host.clientWidth < 700 ? .6 : 1); s.img.src = src; s.img.alt = name; s.img.width = Math.round(Math.min(184 * (this.host.clientWidth < 700 ? .6 : 1), w * k)); s.img.height = Math.round(s.img.width * h / w); s.w = 0; }
    size() { this.W = this.host.clientWidth; this.H = this.host.clientHeight; this.ring.forEach(s => s.w = 0); }
    wire() {
      const { host, p } = this, at = e => { const b = host.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top]; };
      host.addEventListener('pointermove', e => { [p.x, p.y] = at(e); p.nx = p.x / this.W * 2 - 1; p.ny = p.y / this.H * 2 - 1; p.in = e.pointerType === 'mouse'; this.wake(); });
      host.addEventListener('pointerleave', () => { p.in = false; p.nx = p.ny = 0; });
      host.addEventListener('click', e => this.go(...at(e)));
      addEventListener('resize', () => { this.size(); this.wake(); });
      new IntersectionObserver(es => { this.seen = es.at(-1).isIntersecting; if (this.seen) { if (this.born < 0) this.born = performance.now(); this.wake(); } }, { rootMargin: '60px' }).observe(host);
    }
    go(x, y) {
      if (this.born < 0) return; const calm = this.calm.matches, move = calm ? 'shuffle' : MOVES[this.turn++ % 3], now = performance.now(), far = Math.hypot(this.W, this.H), sz = this.W < 700 ? 70 : 120;
      const px = Math.min(this.W - sz * 1.4, Math.max(sz * 1.4, x)), py = Math.min(this.H - sz, Math.max(sz, y));
      this.ring.map((s, i) => ({ s, i, d: Math.hypot(s.at[0] - x, s.at[1] - y) })).sort((a, b) => a.d - b.d).forEach(({ s, i, d }, rank) => {
        const dx = (s.at[0] - x) / (d || 1), dy = (s.at[1] - y) / (d || 1);
        if (move === 'burst') { const f = 2100 * (.35 + .65 * (1 - d / far)); s.kickAt = now + d / 1.6; s.kick = [dx * f, dy * f, (dx >= 0 ? 1 : -1) * (300 + rand(i + this.turn) * 400)]; }
        else if (move === 'swarm') { const r = sz * .42 * Math.sqrt(rank + .5), a = rank * 2.39996; s.swarmAt = now + rank * 14; s.swarmEnd = now + 1350; s.to = [px + Math.cos(a) * r, py + Math.sin(a) * r * .7]; s.out = [Math.cos(a), Math.sin(a)]; s.ss = (i % 2 ? 1 : -1) * (120 + rand(i + 300) * 120); }
        else { s.flipAt = now + d / 1.3; s.swapped = false; }
      });
      this.wake();
    }
    wake() { this.quiet = performance.now() + 1500; if (this.on || !this.seen) return; this.on = true; this.last = performance.now(); requestAnimationFrame(t => this.tick(t)); }
    tick(now) {
      if (!this.seen || (this.calm.matches && now > this.quiet)) { this.on = false; return; } requestAnimationFrame(t => this.tick(t));
      const dt = Math.min(.05, Math.max(0, now - this.last) / 1000), calm = this.calm.matches, { p, W: w, H: h } = this; this.last = now;
      const b = this.host.getBoundingClientRect(), r = this.keep.getBoundingClientRect(), K = { l: r.left - b.left, t: r.top - b.top, r: r.right - b.left, b: r.bottom - b.top };
      const t = (now - this.born) / 1000, e = 1 - Math.exp(-dt * 3), bob = calm ? 0 : 1, scr = Math.max(-1, Math.min(1, -b.top / h)); p.sx += (p.nx - p.sx) * e; p.sy += (p.ny - p.sy) * e;
      const phone = w < 700;
      this.ring.forEach((s, i) => {
        if (!s.w) { s.w = s.li.offsetWidth; s.h = s.li.offsetHeight; }
        const a = s.angle + (calm ? 0 : t * .03) * (.6 + s.depth * .5);
        let x = w / 2 + Math.cos(a) * w * (phone ? .36 : .42) * s.ring + Math.sin(t * .55 + s.ph) * 7 * bob, y = h / 2 + Math.sin(a) * h * .4 * s.ring + Math.cos(t * .72 + s.ph * 1.3) * 10 * bob;
        let rot = s.tilt + Math.sin(t * .5 + s.ph) * 6 * bob; x += p.sx * (s.depth - .8) * 90; y += p.sy * (s.depth - .8) * 60 + (calm ? 0 : scr * (s.depth - .7) * h * .3);
        const px = x + s.off[0] - p.x, py = y + s.off[1] - p.y, d = Math.hypot(px, py), reach = phone ? 80 : 150;
        if (p.in && d < reach && !calm && s.swarmAt < 0) { const f = (1 - d / reach) ** 2 * 3000; s.vel[0] += px / (d || 1) * f * dt; s.vel[1] += py / (d || 1) * f * dt; s.sv += Math.sign(px || 1) * f * dt * .3; }
        if (s.kickAt >= 0 && now >= s.kickAt) { s.vel[0] += s.kick[0]; s.vel[1] += s.kick[1]; s.sv += s.kick[2]; s.pv += 7; s.kickAt = -1; }
        for (const k of [0, 1]) { s.vel[k] += (-s.off[k] * 22 - s.vel[k] * 6.5) * dt; s.off[k] += s.vel[k] * dt; }
        s.sv += (-s.spin * 18 - s.sv * 5) * dt; s.spin += s.sv * dt; s.pv += (-s.pop * 120 - s.pv * 9) * dt; s.pop += s.pv * dt;
        // keep off the headline: ease out past its nearest edge
        const hw = s.w * s.depth / 2 + 4, hh = s.h * s.depth / 2 + 4; let cx = 0, cy = 0;
        if (x > K.l - hw && x < K.r + hw && y > K.t - hh && y < K.b + hh) { const o = [K.l - hw - x, K.r + hw - x, K.t - hh - y, K.b + hh - y], ok = j => j < 2 ? x + o[j] > hw * .5 && x + o[j] < w - hw * .5 : true, q = [0, 1, 2, 3].filter(ok).reduce((m, j) => m < 0 || Math.abs(o[j]) < Math.abs(o[m]) ? j : m, -1); if (q >= 0) q < 2 ? cx = o[q] : cy = o[q]; }
        const ce = t < .1 ? 1 : e; s.clear[0] += (cx - s.clear[0]) * ce; s.clear[1] += (cy - s.clear[1]) * ce; x += s.off[0] + s.clear[0]; y += s.off[1] + s.clear[1]; rot += s.spin; let sc = s.depth * (1 + s.pop);
        x = Math.min(w - s.w * .5, Math.max(s.w * .5, x));
        if (s.swarmAt >= 0 && now >= s.swarmAt) {
          const g = io3(c01((now - s.swarmAt) / 550)), nx = x + (s.to[0] + Math.sin(t * 19 + s.ph) * g * 2.5 - x) * g, ny = y + (s.to[1] + Math.cos(t * 23 + s.ph) * g * 2.5 - y) * g;
          if (now >= s.swarmEnd) { s.off[0] += nx - x; s.off[1] += ny - y; s.spin += s.ss * g; s.vel = [s.out[0] * 700, s.out[1] * 700]; s.sv = -s.ss * 2; s.pv = 4; s.swarmAt = -1; }
          x = nx; y = ny; rot += s.ss * g;
        }
        let flip = 0;
        if (s.flipAt >= 0 && now >= s.flipAt) { const f = calm ? 1 : c01((now - s.flipAt) / 480); if (f >= .5 && !s.swapped) { s.pic = (s.pic + this.n) % this.pics.length; this.dress(s); s.swapped = true; } flip = f < .5 ? f * 180 : (f - 1) * 180; y -= Math.sin(f * Math.PI) * 30; if (f >= 1) s.flipAt = -1; }
        const q = calm ? 1 : c01((t - s.delay) / 1.4); let al = 1; if (q < 1) { const k = out4(q); x = w / 2 + (x - w / 2) * (2.6 - 1.6 * k); y = h / 2 + (y - h / 2) * (2.6 - 1.6 * k); sc *= 2.6 - 1.6 * k; rot += (1 - k) * 160 * (i % 2 ? 1 : -1); al = Math.min(1, q * 3); }
        s.at = [x, y]; s.li.style.transform = `translate3d(${(x - s.w / 2).toFixed(1)}px,${(y - s.h / 2).toFixed(1)}px,0) perspective(700px) rotateY(${flip.toFixed(1)}deg) rotate(${rot.toFixed(2)}deg) scale(${sc.toFixed(3)})`; s.li.style.opacity = al.toFixed(2);
      });
    }
  };
})();
