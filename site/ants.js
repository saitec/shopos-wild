/* The colony. One paper brand, and first tens, then hundreds, then thousands of agents walking to it and back.
   Everything is one canvas. Each ant only knows its own trail; where it is comes from the clock, how many there are comes from the scroll. */
window.Ants = class {
  constructor(box, brand, calm) {
    Object.assign(this, { box, brand, calm, c: box.getContext('2d'), p: 0, seen: false, on: false }); this.pic = new Image(); this.pic.onload = () => this.draw();
    const r = Math.random; this.all = Array.from({ length: 2600 }, (_, i) => ({ side: r(), at: r(), gx: r() + r() - 1, gy: r(), t: r(), v: .75 + r() * .5, bend: r() - .5, wob: r() * 6.28, hat: i % 9 < 2 ? i % 9 : i % 9 === 4 ? 3 : 2, load: r() < .55 ? 4 + (r() * 3 | 0) : 0, back: i % 2 }));
    new IntersectionObserver(es => { this.seen = es.at(-1).isIntersecting; this.wake(); }, { rootMargin: '10%' }).observe(box); addEventListener('resize', () => { this.w = 0; this.draw(); });
  }
  warm() { if (!this.pic.src) this.pic.src = 'img/ants.webp'; }
  size() { const d = this.d = Math.min(2, devicePixelRatio || 1), w = this.box.clientWidth, h = this.box.clientHeight; if (w === this.w && h === this.h) return; this.w = w; this.h = h; this.box.width = w * d; this.box.height = h * d; }
  set(p) { this.p = p; if (this.calm.matches) this.draw(); }
  wake() { if (this.on || !this.seen || this.calm.matches) return; this.on = true; const go = () => { if (!this.seen) { this.on = false; return; } this.draw(); requestAnimationFrame(go); }; requestAnimationFrame(go); }
  draw() {
    if (!this.pic.naturalWidth) return; this.size(); const { c, d, w, h, p } = this, now = this.calm.matches ? 9 : performance.now() / 1000, phone = w < 700, most = phone ? 1100 : 2600;
    const q = Math.min(1, Math.max(0, (p - .02) / .8)), n = Math.min(most, 14 * (most / 14) ** q), size = (phone ? 62 : 92) * (1 - q) ** 1.15 + (phone ? 20 : 27), cx = w / 2, top = h * (phone ? .5 : .5);
    c.setTransform(d, 0, 0, d, 0, 0); c.clearRect(0, 0, w, h); const bw = this.brand.offsetWidth * .3, base = h * .9;
    for (let i = 0; i < n; i++) {
      const a = this.all[i], lane = a.side * 3, x0 = lane < 1 ? -size : lane < 2 ? w + size : a.at * w, y0 = lane < 2 ? top + a.at * (h - top + size) : h + size, x1 = cx + a.gx * bw, y1 = base - a.gy * h * .16; // from an edge of the page to somewhere on the doorstep
      const dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy) || 1; let t = (a.t + now * a.v * (phone ? 62 : 95) / L) % 1; if (a.back) t = 1 - t;
      const s = Math.sin(t * 3.1416), side = a.bend * 190 * s + Math.sin(t * L / 46 + a.wob) * 7, slope = (a.bend * 190 * 3.1416 * Math.cos(t * 3.1416)) / L + Math.cos(t * L / 46 + a.wob) * 7 / 46, x = x0 + dx * t - dy / L * side, y = Math.max(top - 10, y0 + dy * t + dx / L * side);
      const ang = Math.atan2(dy, dx) + Math.atan(slope) + 1.5708 + (a.back ? 3.1416 : 0), born = Math.min(1, n - i), k = size * Math.min(1, (1 - t) * 9) * born, co = Math.cos(ang) * d, si = Math.sin(ang) * d, sk = Math.sin(now * 17 * a.v + a.wob) * .2; if (k < 2) continue; // legs: the whole ant leans one way, then the other
      c.setTransform(co - si * sk, si + co * sk, -si, co, x * d, y * d); c.drawImage(this.pic, a.hat * 150, 0, 150, 150, -k / 2, -k / 2, k, k);
      if (a.load && !a.back) { const m = k * .62; c.drawImage(this.pic, a.load * 150, 0, 150, 150, -m / 2, -k * .5 - m * .62, m, m); }
    }
  }
};
