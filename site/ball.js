/* The roll-up. One big canvas: a paper planet turns in the middle, and things fly in from every side and stick to it as you scroll.
   Each thing has a place on a unit sphere and two edge directions, so it turns, tips and hides like the real thing. */
(function () {
  const norm = a => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const c01 = t => Math.min(1, Math.max(0, t));
  function spread(n) { const g = Math.PI * (3 - Math.sqrt(5)), out = []; for (let i = 0; i < n; i++) { const y = 1 - 2 * (i + .5) / n, r = Math.sqrt(1 - y * y), t = i * g; out.push([Math.cos(t) * r, y, Math.sin(t) * r]); } return out; }
  const INKS = ['#ff5a3c', '#ffd21f', '#2f5bff', '#ff9ec4', '#8fdda3', '#cbb5ff', '#fffdf8', '#a6d2ff'];
  // the planet's skin: scraps of coloured paper, each with its own ragged outline
  const SKIN = spread(150).map((n, i) => ({ n, c: INKS[(i * 5 + (i / 7 | 0)) % 8], p: Array.from({ length: 7 }, (_, k) => { const a = k / 7 * 6.283 + Math.random() * .5, r = .75 + Math.random() * .45; return [Math.cos(a) * r, Math.sin(a) * r]; }) }));

  class Ball {
    constructor(canvas, items, start) {
      this.c = canvas; this.x = canvas.getContext('2d'); this.m = [1, 0, 0, 0, 1, 0, 0, 0, 1]; this.grown = 0; this.start = start;
      const at = spread(items.length), N = items.length, step = 29, order = at.map((_, i) => i * step % N); // jump about, so early things are not all on one side
      this.items = items.map((s, i) => {
        const n = at[order[i]], ref = Math.abs(n[1]) > .9 ? [1, 0, 0] : [0, 1, 0], u = norm(cross(ref, n)), w = cross(n, u), a = (i * 2.4) % 6.28, ca = Math.cos(a), sa = Math.sin(a);
        const u2 = [0, 1, 2].map(k => u[k] * ca + w[k] * sa), w2 = cross(n, u2), lean = .7, v = norm([0, 1, 2].map(k => w2[k] * (1 - lean) + n[k] * lean)); // they stand up off the surface, like houses on a small planet
        const it = { n, u: u2, v, s: s.s || 1, a: i * 2.399 + .4, spin: (i % 2 ? 1 : -1) * (2 + i % 3), pic: null }, im = new Image(); im.decoding = 'async';
        im.onload = () => { // shrink once and bake the shadow in, so every frame is cheap
          const k = Math.min(1, 340 / Math.max(im.naturalWidth, im.naturalHeight)), p = 14, q = document.createElement('canvas'); q.width = im.naturalWidth * k + p * 2; q.height = im.naturalHeight * k + p * 2; const y = q.getContext('2d'); y.imageSmoothingQuality = 'high'; y.shadowColor = 'rgba(20,10,5,.45)'; y.shadowBlur = 9; y.shadowOffsetY = 5; y.drawImage(im, p, p, q.width - p * 2, q.height - p * 2); it.pic = q; this.dirty = true;
        };
        it.go = () => im.src = s.src; return it;
      });
    }
    load() { this.items.forEach(i => i.go()); }
    size() { const d = Math.min(1.75, devicePixelRatio || 1), W = this.c.clientWidth, H = this.c.clientHeight; this.d = d; if (this.c.width !== Math.round(W * d) || this.c.height !== Math.round(H * d)) { this.c.width = Math.round(W * d); this.c.height = Math.round(H * d); } }
    turn(ax, ay, az, t) {
      const [x, y, z] = norm([ax, ay, az]), c = Math.cos(t), s = Math.sin(t), k = 1 - c, m = this.m, r = [c + x * x * k, x * y * k - z * s, x * z * k + y * s, y * x * k + z * s, c + y * y * k, y * z * k - x * s, z * x * k - y * s, z * y * k + x * s, c + z * z * k], o = new Array(9);
      for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) o[i * 3 + j] = r[i * 3] * m[j] + r[i * 3 + 1] * m[3 + j] + r[i * 3 + 2] * m[6 + j]; this.m = o;
    }
    p(a) { const m = this.m; return [m[0] * a[0] + m[1] * a[1] + m[2] * a[2], m[3] * a[0] + m[4] * a[1] + m[5] * a[2], m[6] * a[0] + m[7] * a[1] + m[8] * a[2]]; }
    draw(at) { // at: {x, y, r} in css pixels, r is the planet's full size
      this.size(); const { x, d } = this, W = this.c.width, H = this.c.height, g = this.grown, R = at.r * d * (.6 + .4 * g), CX = at.x * d, CY = at.y * d + at.r * d * .22 * (1 - g), N = this.items.length;
      x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, W, H); x.imageSmoothingQuality = 'medium';
      const back = [], front = [], fly = [];
      this.items.forEach((it, i) => {
        if (!it.pic) return; const t = i < this.start ? 1 : c01((g * (N - this.start + 7) - (i - this.start)) / 7); if (t <= 0) return;
        const l = { it, t, n: this.p(it.n), u: this.p(it.u), v: this.p(it.v) }; (t < 1 ? fly : l.n[2] < -.05 ? back : front).push(l);
      });
      back.sort((a, b) => a.n[2] - b.n[2]); front.sort((a, b) => a.n[2] - b.n[2]);
      const put = ({ it, t, n, u, v }) => {
        const iw = it.pic.width, ih = it.pic.height, e = 1 - (1 - t) ** 2.4, k = R * .84 * it.s / Math.sqrt(iw * ih) * (1 + (1 - e) * .8), lim = a => { const l = Math.hypot(a[0], a[1]), f = l < .66 ? .66 / Math.max(l, .06) : 1; return [a[0] * f, a[1] * f]; };
        u = lim(u); v = lim(v); let px = CX + n[0] * R * .96, py = CY + n[1] * R * .96;
        if (t < 1) { const far = Math.hypot(W, H) * .62, q = (1 - e) * it.spin, c = Math.cos(q), s = Math.sin(q), rot = a => [a[0] * c - a[1] * s, a[0] * s + a[1] * c]; px += (CX + Math.cos(it.a) * far - px) * (1 - e); py += (CY + Math.sin(it.a) * far - py) * (1 - e); u = rot(u); v = rot(v); }
        x.setTransform(u[0] * k, u[1] * k, -v[0] * k, -v[1] * k, px, py); x.drawImage(it.pic, -iw / 2, -ih * .82);
      };
      back.forEach(put);
      x.setTransform(1, 0, 0, 1, CX, CY); x.beginPath(); x.arc(0, 0, R, 0, 7); x.fillStyle = '#14110f'; x.fill(); x.save(); x.clip();
      SKIN.forEach(s => {
        const q = this.p(s.n); if (q[2] < -.05) return; const a = Math.atan2(q[1], q[0]), f = Math.max(.14, q[2]);
        x.setTransform(1, 0, 0, 1, CX + q[0] * R, CY + q[1] * R); x.rotate(a); x.scale(R * .17 * f, R * .17); x.rotate(-a); x.beginPath(); s.p.forEach((o, k) => k ? x.lineTo(o[0], o[1]) : x.moveTo(o[0], o[1])); x.closePath(); x.fillStyle = s.c; x.fill();
      });
      x.setTransform(1, 0, 0, 1, CX, CY); x.beginPath(); x.arc(-R * .25, -R * .28, R * 1.12, 0, 7); x.rect(R * 1.5, -R * 1.5, -R * 3, R * 3); x.fillStyle = 'rgba(20,17,15,.25)'; x.fill('evenodd'); x.restore();
      front.forEach(put); fly.forEach(put); this.dirty = false;
    }
  }
  window.Ball = Ball;
})();
