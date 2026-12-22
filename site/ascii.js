/* Typing behind the cutouts. One slow tide of characters runs across the whole wall, each card showing its own piece of it in a tone of its own colour.
   Characters scramble under the cursor. Only the ones that change are drawn again, twelve times a second. */
window.Ascii = class {
  constructor(wall, calm) {
    Object.assign(this, { wall, calm, cards: [], m: null, on: false, SET: ' .·:-~=+*oSHOP#' }); const box = wall.parentElement;
    box.addEventListener('pointermove', e => { this.m = e.pointerType === 'mouse' ? [e.clientX, e.clientY] : null; }); box.addEventListener('pointerleave', () => { this.m = null; });
  }
  // cards: [{ el, ink }]
  lay(cards) {
    const d = this.d = Math.min(2, devicePixelRatio || 1), small = innerWidth < 700, w = this.w = small ? 8 : 10, h = this.h = small ? 11 : 14, inks = {};
    const letters = ink => { const a = document.createElement('canvas'), g = a.getContext('2d'), n = this.SET.length; a.width = n * w * d; a.height = h * d; g.scale(d, d); g.fillStyle = ink; g.font = `700 ${h - 2}px ui-monospace,Menlo,Consolas,monospace`; g.textAlign = 'center'; g.textBaseline = 'middle'; [...this.SET].forEach((s, i) => { g.globalAlpha = .42 + .58 * i / n; g.fillText(s, (i + .5) * w, h / 2); }); return a; };
    this.cards = cards.map(({ el, ink }) => {
      const W = el.offsetWidth, H = el.offsetHeight, c = el.querySelector('canvas'), nx = Math.ceil(W / w), ny = Math.ceil(H / h); c.width = W * d; c.height = H * d;
      return { g: c.getContext('2d'), a: inks[ink] || (inks[ink] = letters(ink)), x: el.offsetLeft, y: el.offsetTop, nx, ny, was: new Uint8Array(nx * ny) };
    }); this.frame(this.calm.matches ? 4 : performance.now() / 1000);
  }
  run(on) { if (on === this.on) return; this.on = on; if (!on || this.calm.matches) return; let last = 0; const go = t => { if (!this.on) return; if (t - last > 82) { last = t; this.frame(t / 1000); } requestAnimationFrame(go); }; requestAnimationFrame(go); }
  frame(t) {
    const { w, h, d } = this, n = this.SET.length - 1, W = innerWidth, H = innerHeight, cw = w * d, ch = h * d, B = this.wall.getBoundingClientRect(), mx = this.m ? this.m[0] - B.left : -999, my = this.m ? this.m[1] - B.top : -999;
    const S = [[.5 + .42 * Math.sin(t * .23), .5 + .4 * Math.cos(t * .31), .3], [.5 + .45 * Math.cos(t * .19 + 2), .5 + .42 * Math.sin(t * .27 + 1), .26], [.5 + .4 * Math.sin(t * .29 + 4), .5 + .45 * Math.cos(t * .21 + 3), .22]].map(([x, y, r]) => [x * W, y * H, 1 / (r * W) ** 2]); // three slow swells
    this.cards.forEach(({ g, a, was, nx, ny, x: X, y: Y }) => {
      for (let j = 0, i = 0; j < ny; j++) for (let q = 0; q < nx; q++, i++) {
        const x = X + q * w, y = Y + j * h; let v = .13 + .11 * Math.sin(x * .011 + t * .7 + Math.sin(y * .008 - t * .4) * 2) + .1 * Math.sin(y * .017 - t * .9 + x * .004);
        for (const s of S) v += .62 * Math.exp(-((x - s[0]) ** 2 + (y - s[1]) ** 2) * s[2]);
        let c = Math.max(0, Math.min(n, v * n | 0)); if ((x - mx) ** 2 + (y - my) ** 2 < 16900) c = 4 + Math.random() * (n - 3) | 0;
        if (c === was[i]) continue; was[i] = c; g.clearRect(q * cw, j * ch, cw, ch); if (c) g.drawImage(a, c * cw, 0, cw, ch, q * cw, j * ch, cw, ch);
      }
    });
  }
};
