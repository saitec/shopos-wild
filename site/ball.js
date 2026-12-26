/* The roll-up. One big canvas: a football stitched from torn paper turns in the middle, the studios' own marks on its patches,
   and things fly in from every side and stick to it as you scroll.
   Each thing has a place on a unit sphere and two edge directions, so it turns, tips and hides like the real thing. */
(function () {
  const norm = a => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const c01 = t => Math.min(1, Math.max(0, t));
  function spread(n) { const g = Math.PI * (3 - Math.sqrt(5)), out = []; for (let i = 0; i < n; i++) { const y = 1 - 2 * (i + .5) / n, r = Math.sqrt(1 - y * y), t = i * g; out.push([Math.cos(t) * r, y, Math.sin(t) * r]); } return out; }
  // the ball itself: twelve white patches (a studio's mark on each) and twenty coloured ones, like a football cut from paper with torn seams
  const INKS = ['#ff5a3c', '#ffd21f', '#2f5bff', '#ff9ec4', '#8fdda3'], G = (1 + Math.sqrt(5)) / 2;
  const TIPS = []; [-1, 1].forEach(a => [-G, G].forEach(b => TIPS.push([0, a, b], [a, b, 0], [b, 0, a]))); const V = TIPS.map(norm), dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const FACES = []; for (let i = 0; i < 12; i++) for (let j = i + 1; j < 12; j++) for (let k = j + 1; k < 12; k++) if (dot(V[i], V[j]) > .4 && dot(V[j], V[k]) > .4 && dot(V[i], V[k]) > .4) FACES.push([i, j, k]);
  const third = (a, b) => [0, 1, 2].map(k => a[k] * 2 + b[k]);
  function patch(n, pts, c, mark) { // corners go round the middle; every edge is walked in small steps on the sphere and torn a little
    const ref = Math.abs(n[1]) > .9 ? [1, 0, 0] : [0, 1, 0], u = norm(cross(ref, n)), v = cross(n, u); pts.sort((a, b) => Math.atan2(dot(a, v), dot(a, u)) - Math.atan2(dot(b, v), dot(b, u)));
    const ring = (inset, rough) => pts.flatMap((p, i) => { const q = pts[(i + 1) % pts.length]; return Array.from({ length: 7 }, (_, k) => { const t = k / 7, e = inset + (Math.random() - .5) * rough; return norm([0, 1, 2].map(j => (p[j] * (1 - t) + q[j] * t) * (1 - e) + n[j] * e * .8)); }); });
    return { n, u, v, c, mark, p: ring(.115, .055) };
  }
  const PATCH = [...V.map((n, i) => patch(n, V.filter(o => o !== n && dot(o, n) > .4).map(o => norm(third(n, o))), '#fffdf8', i)),
    ...FACES.map(([i, j, k], f) => { const t = [V[i], V[j], V[k]]; return patch(norm([0, 1, 2].map(q => t[0][q] + t[1][q] + t[2][q])), [[0, 1], [1, 0], [1, 2], [2, 1], [2, 0], [0, 2]].map(([a, b]) => norm(third(t[a], t[b]))), INKS[f * 3 % 5], -1); })];

  class Ball {
    constructor(canvas, items, start, marks = [], grain = '') {
      this.c = canvas; this.x = canvas.getContext('2d'); this.m = [1, 0, 0, 0, 1, 0, 0, 0, 1]; this.grown = 0; this.start = start; this.marks = []; this.markSrc = marks; this.grainSrc = grain;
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
    load() { this.items.forEach(i => i.go()); this.marks = this.markSrc.map(m => { const q = document.createElement('canvas'), im = new Image(); q.width = 0; im.onload = () => { const k = Math.min(1, 300 / im.naturalWidth); q.width = im.naturalWidth * k; q.height = im.naturalHeight * k; q.getContext('2d').drawImage(im, 0, 0, q.width, q.height); this.dirty = true; }; im.src = m; return q; });
      if (this.grainSrc) { const im = new Image(); im.onload = () => { const q = document.createElement('canvas'); q.width = q.height = 256; const y = q.getContext('2d'); y.drawImage(im, 0, 0, 256, 256); this.grain = q; }; im.src = this.grainSrc; } }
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
      x.setTransform(1, 0, 0, 1, CX, CY); x.beginPath(); x.arc(0, 0, R, 0, 7); x.fillStyle = '#e9e2d2'; x.fill(); x.save(); x.clip();
      PATCH.forEach(s => {
        const q = this.p(s.n); if (q[2] < -.42) return; x.setTransform(1, 0, 0, 1, CX, CY); x.beginPath();
        s.p.forEach((o, k) => { const w = this.p(o), l = w[2] < 0 ? 1 / Math.hypot(w[0], w[1]) : 1; k ? x.lineTo(w[0] * R * l, w[1] * R * l) : x.moveTo(w[0] * R * l, w[1] * R * l); }); x.closePath(); x.fillStyle = s.c; x.fill();
        if (q[2] < .05) return; const u = this.p(s.u), v = this.p(s.v), pic = s.mark < 0 ? null : this.marks[s.mark % this.marks.length], k = pic && pic.width ? .62 / Math.max(pic.width, pic.height * 1.1) : 0;
        if (k) { x.setTransform(u[0] * R * k, u[1] * R * k, v[0] * R * k, v[1] * R * k, CX + q[0] * R, CY + q[1] * R); x.drawImage(pic, -pic.width / 2, -pic.height / 2); }
        else if (this.grain && s.mark < 0) { const g = this.grain, m = 1.05 / g.width; x.save(); x.clip(); x.globalCompositeOperation = 'multiply'; x.setTransform(u[0] * R * m, u[1] * R * m, -v[0] * R * m, -v[1] * R * m, CX + q[0] * R, CY + q[1] * R); x.drawImage(g, -g.width / 2, -g.height / 2); x.restore(); }
      });
      x.setTransform(1, 0, 0, 1, CX, CY); x.beginPath(); x.arc(-R * .25, -R * .28, R * 1.12, 0, 7); x.rect(R * 1.5, -R * 1.5, -R * 3, R * 3); x.fillStyle = 'rgba(20,17,15,.25)'; x.fill('evenodd'); x.restore();
      front.forEach(put); fly.forEach(put); this.dirty = false;
    }
  }
  window.Ball = Ball;
})();
