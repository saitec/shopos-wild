/* Sliced bread. Every brand has the same tools, so every brand makes the same slice. The middle one drops dead, goes in the toaster, and what pops out is never the same twice.
   Scrolling drives everything up to the pop; the pop itself is thrown, not scrolled. */
window.Toast = class {
  constructor(sec, { calm, small, pool, src }) {
    const $ = s => sec.querySelector(s); Object.assign(this, { sec, calm, small, pool, src, stage: $('.stage'), box: $('.tst'), it: $('.tst-in'), pal: $('.tst-pal'), knob: $('.tst-knob'), lever: $('.tst-lever'), say: $('.tst-say'), p: 0, on: false, up: false, shots: [], n: 0, clock: 0, conv: 0, palT: -1, dip: 0 });
    this.lever.addEventListener('click', () => { if (this.up) this.press(); else { const r = sec.getBoundingClientRect(); scrollTo({ top: r.top + scrollY + (r.height - innerHeight) * .76, behavior: calm.matches ? 'instant' : 'smooth' }); } });
    this.lay();
  }
  lay() {
    const ph = this.small.matches, S = this.stage; this.W = S.clientWidth; this.H = S.clientHeight; this.bw = this.box.offsetWidth; this.bh = this.box.offsetHeight; this.bx = this.box.offsetLeft - this.bw / 2; this.by = this.box.offsetTop; this.rh = parseFloat(getComputedStyle(S).getPropertyValue('--rhp')) || this.W * .0625;
    this.sh = ph ? Math.min(this.H * .4, this.W * .92) : Math.min(this.H * .6, this.W * .42); this.sw = this.sh * 640 / 710; this.gap = this.sw * .74;
    const k = Math.ceil(this.W / this.gap / 2) + 2; if (this.k !== k) { this.k = k; this.it.querySelectorAll('.sl').forEach(e => e.remove()); this.sl = []; for (let i = -k; i <= k; i++) { const e = document.createElement('img'); e.src = 'img/toast/slice.webp'; e.alt = ''; e.className = 'sl'; e.style.zIndex = 40 - i; this.it.append(e); this.sl.push({ e, i }); } }
    this.sl.forEach(s => { s.e.style.width = this.sw + 'px'; s.e.style.height = this.sh + 'px'; }); this.base = this.H - (ph ? this.H * .13 : this.H * .1); // where the loaf stands
    // where thrown things come down, as shares of the stage; the headline and the toaster are left alone
    this.spots = ph ? [[.12, .44], [.89, .41], [.11, .56], [.9, .54], [.89, .87]] : [[.95, .36], [.07, .86], [.88, .12], [.2, .83], [.955, .62], [.33, .87], [.45, .84]];
    this.draw(this.p);
  }
  put(e, x, y, w, h, r, s = 1) { e.style.transform = `translate(${(x - w / 2 - this.bx).toFixed(1)}px,${(y - h / 2 - this.by).toFixed(1)}px) rotate(${r.toFixed(2)}deg) scale(${s.toFixed(3)})`; }
  run(on) { if (on === this.on) return; this.on = on; if (on) { this.last = performance.now(); requestAnimationFrame(t => this.loop(t)); } }
  loop(t) {
    if (!this.on) return; const d = Math.min(50, t - this.last); this.last = t; const c = !this.calm.matches;
    if (c && this.p < .3) { this.conv = (this.conv + d * .00035) % 1; this.bread(); }
    if (this.up) this.fly(t); if (c) { const hot = this.hot && !this.up; this.box.style.setProperty('--jx', hot ? (Math.sin(t * .09) * 2.2).toFixed(1) + 'px' : '0px'); }
    requestAnimationFrame(q => this.loop(q));
  }
  bread() {
    const c = (a, b) => Math.min(1, Math.max(0, (this.p - a) / (b - a))), e = t => t * t * (3 - 2 * t), stop = e(c(.2, .26)), part = c(.26, .36) ** 2, cx = this.W / 2, cy = this.base - this.sh / 2;
    const off = this.conv * (1 - stop), B = c(.35, .42), fall = B < .6 ? (B / .6) ** 2 : 1 - .07 * Math.sin((B - .6) / .4 * Math.PI);
    const lift = e(c(.5, .58)), drop = c(.6, .65) ** 2, k = this.bw * .44 / this.sw, slot = this.by + this.bh * .125, sx = this.bx + this.bw * .49;
    for (const s of this.sl) {
      if (s.i) { const x = cx + (s.i - off) * this.gap + Math.sign(s.i) * part * this.W * .95; s.e.style.visibility = part >= 1 ? 'hidden' : 'visible'; if (part < 1) this.put(s.e, x, cy, this.sw, this.sh, Math.sign(s.i) * part * 16); continue; }
      const dead = [cx, cy + fall * (this.sh - this.sw) / 2, -88 * fall], top = slot - this.sh * k * .62, x = dead[0] + (sx - dead[0]) * lift, y = dead[1] + (top - dead[1]) * lift + drop * this.sh * k * .86;
      this.put(s.e, x - off * this.gap, y, this.sw, this.sh, dead[2] * (1 - lift), 1 + (k - 1) * lift); s.e.style.visibility = this.up || drop >= 1 ? 'hidden' : 'visible';
    }
  }
  draw(p) {
    this.p = p; const c = (a, b) => Math.min(1, Math.max(0, (p - a) / (b - a))), rise = 1 - (1 - c(.475, .56)) ** 3, turn = c(.57, .615), low = c(.62, .655), B = this.box.style;
    B.setProperty('--rise', ((1 - rise) * (this.H - this.by + 80)).toFixed(1) + 'px'); this.hot = p > .645; B.setProperty('--hot', c(.645, .68).toFixed(2)); this.box.style.visibility = 'visible';
    this.knob.style.setProperty('--turn', (-62 + 124 * Math.round(turn * 8) / 8) + 'deg'); if (!this.up) this.setLever(low);
    const up = p >= .7; if (up !== this.up) { this.up = up; up ? this.pop() : this.calmDown(); } this.bread();
  }
  setLever(v) { this.lever.style.setProperty('--dn', v.toFixed(3)); }
  pop() { this.t0 = performance.now(); this.palT = 0; this.setLever(0); this.pal.style.visibility = 'visible'; this.spots.forEach((s, i) => this.shoot(i * 55, i)); this.n = 0; if (this.calm.matches) { this.shots.forEach(s => { s.t0 = -1e6; }); this.t0 = -1e6; this.fly(performance.now()); } }
  calmDown() { this.pal.style.visibility = 'hidden'; this.shots.forEach(s => s.e.remove()); this.shots = []; this.say.textContent = 'Go on. Press the lever.'; }
  press() { this.hop = this.dip = performance.now(); this.setLever(1); setTimeout(() => this.setLever(this.up ? 0 : 1), 170); const i = this.n++ % this.spots.length, old = this.shots.find(s => s.i === i && !s.gone); if (old) { old.gone = performance.now() + 420; } this.shoot(150, i); if (this.calm.matches) this.fly(performance.now() + 2e3); const L = ['Nope, not that one either.', 'Who ordered this?', 'Still not bread.', 'Weird. Keep it.', 'Your turn to clean up.']; this.say.textContent = L[(this.n - 1) % L.length]; }
  shoot(wait, i) {
    const n = this.pool[this.at = ((this.at ?? -1) + 1) % this.pool.length], e = new Image(); e.src = this.src(n); e.alt = ''; e.className = 'shot'; e.style.visibility = 'hidden'; this.it.append(e);
    this.shots.push({ e, i, t0: performance.now() + wait, r: Math.random() * 34 - 17, spin: (Math.random() < .5 ? -1 : 1) * (300 + Math.random() * 240), x0: this.bx + this.bw * (.33 + Math.random() * .34), hi: .5 + Math.random() * .25 });
  }
  fly(t) {
    const s0 = this.by + this.bh * .13, q = Math.min(1, (t - this.t0) / 620), b = 1 + 2.4 * (q - 1) ** 3 + 1.4 * (q - 1) ** 2, ph = this.small.matches, h = this.pal.offsetHeight, w = this.pal.offsetWidth, jig = q < 1 || this.calm.matches ? 0 : Math.floor(t / 250) % 2, hop = this.hop ? Math.max(0, 1 - (t - this.hop) / 420) : 0, air = Math.sin(hop * Math.PI) * h * .16;
    this.put(this.pal, this.bx + this.bw * .49, s0 + h * .06 - h * .5 * b + (1 - Math.min(1, b)) * h * .02 - jig * h * .02 - air, w, h, jig ? -5 : 2, .5 + .5 * Math.min(1, q * 2)); this.pal.style.visibility = 'visible';
    const sz = ph ? Math.min(this.W * .21, this.H * .115) : Math.min(this.W * .108, this.H * .19);
    for (const s of this.shots) {
      const u = Math.min(1, (t - s.t0) / 980); if (u <= 0) continue; const [fx, fy] = this.spots[s.i % this.spots.length], X = fx * this.W, Y = fy * this.H; const im = s.e; if (!im.naturalWidth) continue; const m = Math.max(im.naturalWidth, im.naturalHeight), W = im.naturalWidth / m * sz * 1.12, H = im.naturalHeight / m * sz * 1.12;
      if (s.w !== W) { s.w = W; im.style.width = W + 'px'; im.style.height = H + 'px'; }
      const g = s.gone && t > s.gone ? (t - s.gone) / 700 : 0, x = s.x0 + (X - s.x0) * u, y = s0 + sz * .3 + (Y - s0 - sz * .3) * u - 4 * s.hi * this.H * u * (1 - u) + g * g * this.H * 1.3, land = u === 1 ? Math.max(0, 1 - (t - s.t0 - 980) / 200) : 0;
      this.put(im, x, y, W, H, s.r + s.spin * (1 - u) + g * 90, (.45 + .55 * Math.min(1, u * 2.2)) * (1 + land * .14)); im.style.visibility = 'visible'; im.style.zIndex = u < .2 ? 5 : 60; if (g > 1) s.dead = true;
    }
    if (this.shots.some(s => s.dead)) this.shots = this.shots.filter(s => s.dead ? (s.e.remove(), false) : true);
  }
};
