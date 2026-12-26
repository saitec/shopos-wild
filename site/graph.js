/* The growth curve. One brand rides the tip of an exponential, and everybody working on it piles up underneath: first tens, then hundreds, then thousands.
   The crowd is the emoji already on your machine, printed once onto a small sheet and stamped from there. A column is only stamped again when it changes, on the stop-motion beat. */
window.Graph = class {
  constructor(stage, brand, calm) {
    const $ = s => stage.querySelector(s); Object.assign(this, { stage, brand, calm, c: $('#pile'), line: $('#curve polyline'), grid: $('#curve path'), p: 0, seen: false, on: false, N: [] }); this.x = this.c.getContext('2d');
    this.WHO = [...'🐝🎨🧪📸🛒🔍💡🧠🤖👀🌶🍕🦾📦💌🎯🪄🧵👟🎈🍩🥑🦄🐙🚀🎬🧃🍋🐸🧲📣🍿🪩🍓🦆🌵'];
    this.puffs = Array.from({ length: 7 }, (_, i) => { const e = document.createElement('i'); e.className = 'puff'; e.textContent = '☁️'; e.setAttribute('aria-hidden', 'true'); stage.append(e); return e; });
    new IntersectionObserver(es => { this.seen = es.at(-1).isIntersecting; if (calm.matches) this.draw(); else this.wake(); }, { rootMargin: '10%' }).observe(stage); addEventListener('resize', () => { this.w = 0; if (this.seen) this.draw(); });
  }
  set(p) { this.p = p; }
  wake() { if (this.on || !this.seen) return; this.on = true; let was; const go = () => { if (!this.seen) { this.on = false; return; } const b = Kit.beat(); if (b !== was) { was = b; this.draw(b); } requestAnimationFrame(go); }; go(); }
  size() {
    const w = this.stage.clientWidth, h = this.stage.clientHeight; if (w === this.w && h === this.h) return; const phone = w < 700, d = this.d = Math.min(2, devicePixelRatio || 1), n = this.n = phone ? 13 : Math.round(Math.min(44, Math.max(24, w / 38))), s = this.s = w / n;
    Object.assign(this, { w, h, end: phone ? .78 : .87, top: h * (phone ? .27 : .46), k: phone ? 3.1 : 5.6, bw: this.brand.offsetWidth, bh: this.brand.offsetHeight }); this.c.width = w * d; this.c.height = h * d;
    const a = this.sheet = document.createElement('canvas'), q = this.q = Math.ceil(s * 1.36 * d), g = a.getContext('2d'); a.width = q * this.WHO.length; a.height = q; g.font = `${Math.round(s * 1.02 * d)}px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; this.WHO.forEach((e, i) => g.fillText(e, (i + .5) * q, q * .54));
    this.cols = Array.from({ length: n }, (_, i) => { const H = this.at((i + .5) / n) - s * .22, m = Math.max(1, Math.min(Math.ceil(h / s) + 1, Math.round(H / s / .86))), step = Math.max(H, s * .5) / m; return { m, step, k: Math.min(1, step / s * 1.3), has: 0, wob: 0, who: Array.from({ length: m }, (_, j) => (i * 7 + j * 11 + (Math.random() * 5 | 0)) % this.WHO.length), t: Array.from({ length: m }, () => (Math.random() - .5) * .5) }; });
    this.grid.setAttribute('d', [1, 2, 3, 4, 5].map(i => `M0 ${(h - i * h * .16).toFixed(0)}H${w}`).join('')); this.line.closest('svg').setAttribute('viewBox', `0 0 ${w} ${h}`);
  }
  at(x) { const k = this.k; return this.h * .07 + this.top * (Math.exp(k * x) - 1) / (Math.exp(k * this.end) - 1); } // how high the curve is
  stamp(a, b) { // print columns a to b again, and nothing else
    const { x, d, s, h, q } = this; x.save(); x.setTransform(d, 0, 0, d, 0, 0); x.beginPath(); x.rect(a * s, 0, (b - a + 1) * s, h); x.clip(); x.clearRect(a * s, 0, (b - a + 1) * s, h);
    for (let i = Math.max(0, a - 1); i <= Math.min(this.n - 1, b + 1); i++) { const c = this.cols[i], z = s * 1.36 * c.k; for (let j = 0; j < c.has; j++) { const r = c.t[j] + (j % 2 ? c.wob : -c.wob), co = Math.cos(r) * d, si = Math.sin(r) * d; x.setTransform(co, si, -si, co, (i + .5) * s * d, (h - (j + .5) * c.step) * d); x.drawImage(this.sheet, c.who[j] * q, 0, q, q, -z / 2, -z / 2, z, z); } }
    x.restore();
  }
  draw(b = 0) {
    this.size(); const { w, h, n, end, cols, bw, bh } = this, c01 = v => Math.min(1, Math.max(0, v)), p = this.calm.matches ? .8 : this.p, up = c01((p - .8) / .17), tip = .1 + (end - .1) * c01((p + .02) / .8) ** .8 + (1.04 - end) * up;
    let a = n, z = -1; cols.forEach((c, i) => { const has = Math.round(c.m * c01((tip - (i + .3) / n) / .09)); if (has !== c.has) { c.has = has; a = Math.min(a, i); z = Math.max(z, i); } }); if (z >= a) this.stamp(a, z);
    if (!this.calm.matches) for (let k = 0; k < 3; k++) { const i = Math.random() * tip * n | 0; if (cols[i] && cols[i].has) { cols[i].wob = (Math.random() - .5) * .7; this.stamp(i, i); } } // three columns fidget
    const pts = []; for (let i = 0; i <= 60; i++) { const x = Math.min(1.04, tip) * i / 60; pts.push((x * w).toFixed(1) + ',' + (h - this.at(x) + Math.sin(i * 2.3 + b % 3 * 2) * 1.3).toFixed(1)); } this.line.setAttribute('points', pts.join(' '));
    const seat = Math.min(tip, end), dy = this.at(seat + .01) - this.at(seat - .01), lean = Math.min(17, Math.atan2(dy, w * .02) * 26), X = seat * w, Y = h - this.at(seat) + 3, fly = up * up * (h * 1.25), jog = up > 0 && up < 1 ? (b % 2 ? 1 : -1) * 2.5 : 0;
    this.brand.style.visibility = 'visible'; this.brand.style.transform = `translate(${(X - bw / 2 + up * up * w * .04 + jog).toFixed(1)}px,${(Y - bh - fly).toFixed(1)}px) rotate(${(lean * (1 - up * .6) + (b % 2 ? .8 : -.8)).toFixed(1)}deg) scale(${(w < 700 ? 1 : (innerHeight < 760 ? .8 : 1) * (.45 + .55 * c01((tip - .1) / (end - .1)))).toFixed(3)})`; // it grows as it climbs
    this.puffs.forEach((e, i) => { const t = c01(up * 1.7 - i * .09), side = (i - 3) * bw * .22; e.style.visibility = t > 0 && t < 1 ? 'visible' : 'hidden'; e.style.transform = `translate(${(X + side * (.4 + t)).toFixed(0)}px,${(Y - bh * .15 - (i % 3) * 16 - t * 40).toFixed(0)}px) translate(-50%,-50%) scale(${(.5 + t * 1.6 * (1 - t * .5)).toFixed(2)})`; });
  }
};
