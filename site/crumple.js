/* Scrunching paper. A flat picture is cut into triangles, then folded over seven random creases, one after another, until it is a ball.
   Idea from the Paper Crumple micro-interaction on reactbits.dev; this is our own small version on a 2D canvas, so no 3D library is loaded. */
(function () {
  const c01 = t => Math.min(1, Math.max(0, t)), ease = t => t * t * (3 - 2 * t), R = (a, b) => a + Math.random() * (b - a), PAD = .045;
  class Crumple {
    constructor(canvas) { this.c = canvas; this.x = canvas.getContext('2d'); this.paper = Object.assign(new Image(), { src: 'img/tex/cotton.webp' }); }
    size(W, H) { const d = this.d = Math.min(1.5, devicePixelRatio || 1), w = Math.round(W * d), h = Math.round(H * d); if (this.c.width !== w || this.c.height !== h) { this.c.width = w; this.c.height = h; } }
    clear() { this.x.setTransform(1, 0, 0, 1, 0, 0); this.x.clearRect(0, 0, this.c.width, this.c.height); }
    sheet(o, img, cut) { // the ad as printed: white border, scissored outline
      const d = this.d, p = document.createElement('canvas'), w = p.width = Math.max(2, Math.round(o.w * d)), h = p.height = Math.max(2, Math.round(o.h * d + o.w * PAD * d)), x = p.getContext('2d'), b = w * PAD; x.fillStyle = '#fffdf8';
      const pts = (cut.match(/-?[\d.]+%/g) || []).map(parseFloat); if (pts.length > 5) { x.beginPath(); for (let i = 0; i < pts.length; i += 2) x[i ? 'lineTo' : 'moveTo'](pts[i] / 100 * w, pts[i + 1] / 100 * h); x.closePath(); x.clip(); } x.fillRect(0, 0, w, h); x.drawImage(img, b, b, w - b * 2, h - b * 2);
      const nx = 7, ny = Math.max(5, Math.min(10, Math.round(7 * h / w))), P = [], T = []; for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) P.push([(i + (i && i < nx ? R(-.3, .3) : 0)) / nx * w, (j + (j && j < ny ? R(-.3, .3) : 0)) / ny * h]);
      for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const a = j * (nx + 1) + i, q = a + nx + 1; Math.random() < .5 ? T.push([a, a + 1, q], [a + 1, q + 1, q]) : T.push([a, a + 1, q + 1], [a, q + 1, q]); }
      const m = Math.sqrt(w * h); return { p, w, h, P, T, m, pat: this.x.createPattern(p, 'no-repeat'), folds: Array.from({ length: 7 }, (_, k) => { const a = k * 2.4 + R(-.5, .5), r = k < 2 ? .2 : .1; return { nx: Math.cos(a), ny: Math.sin(a), at: R(.02, r) * m, turn: (k % 2 ? 1 : -1) * R(1.9, 2.7), t0: k * .1 }; }), n: P.map(() => [R(-1, 1), R(-1, 1), R(-1, 1)]), spin: [R(-1, 1), R(-1, 1)] };
    }
    draw(q, X, Y, rot, k, t) { // t: 0 flat, 1 a ball. X, Y in css px, k scale
      const { x, d } = this, { w, h, m } = q, V = q.P.map(([u, v]) => [u - w / 2, v - h / 2, 0]);
      q.folds.forEach(f => { const g = ease(c01((t - f.t0) / .38)); if (!g) return; const c = Math.cos(f.turn * g), s = Math.sin(f.turn * g); V.forEach(p => { const D = p[0] * f.nx + p[1] * f.ny - f.at; if (D <= 0) return; const z = p[2], nd = D * c - z * s, dx = nd - D; p[0] += dx * f.nx; p[1] += dx * f.ny; p[2] = D * s + z * c; }); });
      const big = m * .26, a = q.spin[0] * t * 1.6, b = q.spin[1] * t * 1.6, ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b), cr = Math.cos(rot), sr = Math.sin(rot), W = V.map((p, i) => {
        let [px, py, pz] = p; const l = Math.hypot(px, py, pz) || 1, r = l > big ? 1 - t * .92 * (1 - big / l) : 1, n = q.n[i], j = m * .05 * t; px = px * r + n[0] * j; py = py * r + n[1] * j; pz = pz * r + n[2] * j; // gather the loose corners in, and dent it
        const y1 = py * ca - pz * sa, z1 = py * sa + pz * ca, x1 = px * cb + z1 * sb, z2 = -px * sb + z1 * cb; return [(x1 * cr - y1 * sr) * k + X * d, (x1 * sr + y1 * cr) * k + Y * d, z2];
      });
      const T = q.T.map((f, i) => ({ f, i, z: W[f[0]][2] + W[f[1]][2] + W[f[2]][2] })).sort((a, b) => a.z - b.z);
      x.setTransform(1, 0, 0, 1, 0, 0); x.lineJoin = 'round';
      if (t > .02) { const o = 9 * d * Math.min(1, t * 4); x.beginPath(); T.forEach(({ f }) => { let [A, B, C] = f.map(i => W[i]); if ((B[0] - A[0]) * (C[1] - A[1]) - (B[1] - A[1]) * (C[0] - A[0]) < 0) [B, C] = [C, B]; x.moveTo(A[0] + o * .5, A[1] + o); x.lineTo(B[0] + o * .5, B[1] + o); x.lineTo(C[0] + o * .5, C[1] + o); x.closePath(); }); x.fillStyle = 'rgba(20,10,5,.2)'; x.fill(); } // its own outline as a shadow
      T.forEach(({ f, i }) => {
        const A = W[f[0]], B = W[f[1]], C = W[f[2]], a = q.P[f[0]], b = q.P[f[1]], c = q.P[f[2]], ux = B[0] - A[0], uy = B[1] - A[1], uz = (B[2] - A[2]) * k, vx = C[0] - A[0], vy = C[1] - A[1], vz = (C[2] - A[2]) * k; let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx; const l = Math.hypot(nx, ny, nz) || 1, back = nz < 0; nx /= l; ny /= l; nz /= l; if (back) { nx = -nx; ny = -ny; nz = -nz; }
        x.beginPath(); x.moveTo(A[0], A[1]); x.lineTo(B[0], B[1]); x.lineTo(C[0], C[1]); x.closePath();
        if (back && i % 5 > 2) x.fillStyle = x.strokeStyle = '#f1eadb'; else { const e = (b[0] - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (b[1] - a[1]) || 1, m11 = (ux * (c[1] - a[1]) - vx * (b[1] - a[1])) / e, m21 = (vx * (b[0] - a[0]) - ux * (c[0] - a[0])) / e, m12 = (uy * (c[1] - a[1]) - vy * (b[1] - a[1])) / e, m22 = (vy * (b[0] - a[0]) - uy * (c[0] - a[0])) / e; q.pat.setTransform(new DOMMatrix([m11, m12, m21, m22, A[0] - m11 * a[0] - m21 * a[1], A[1] - m12 * a[0] - m22 * a[1]])); x.fillStyle = x.strokeStyle = q.pat; }
        x.lineWidth = .9; x.fill(); if (t > .02 || back) x.stroke();
        const L = nx * -.45 + ny * -.6 + nz * .66, g = Math.min(1, t * 5); if (L < .62) { x.fillStyle = `rgba(28,16,8,${(Math.min(.5, (.62 - L) * .5) * g).toFixed(3)})`; x.fill(); } else if (L > .8) { x.fillStyle = `rgba(255,253,245,${((L - .8) * 1.5 * g).toFixed(3)})`; x.fill(); }
      });
    }
  }
  window.Crumple = Crumple;
})();
