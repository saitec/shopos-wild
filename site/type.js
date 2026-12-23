/* Headlines that move with the scroll. No library: every letter's place is worked out from one number, how far its headline has come up the page.
   Mark a headline with data-k="wave" (or any name in KINDS). Scroll back and it plays backwards.
   Moves after codrops/OnScrollTypographyAnimations; the slow-in-the-middle words after Codrops, "Choreographing Kinetic Typography on Scroll". */
(function () {
  const c01 = t => Math.min(1, Math.max(0, t)), back = t => 1 + 2.7 * (t - 1) ** 3 + 1.7 * (t - 1) ** 2, out = t => 1 - (1 - t) ** 3, calm = matchMedia('(prefers-reduced-motion: reduce)');
  // each kind: how letters queue up, the ease, the pivot, and where a letter is at u (1 far away, 0 in place). i: centred place in the line, w: -1 or 1, a and b: its own random numbers
  const KINDS = {
    wave: { ease: back, from: '50% 0', at: u => `translateY(${u * 120}%) scale(${1 - u * .3},${1 + u * 1.3})` },
    drop: { ease: back, at: (u, l) => `translateY(${u * -5}em) rotate(${u * l.w * 30}deg) scale(${1 + Math.max(0, u) * 1.6})` },
    spread: { ease: out, at: (u, l) => `translateX(${u * l.i * .9}em) rotate(${u * l.i * 6}deg)` },
    scatter: { queue: 'random', ease: out, at: (u, l) => `translate(${u * l.a * 3}em,${u * l.b * 1.8}em) rotate(${u * l.a * 200}deg)` },
    roll: { ease: out, from: '50% 50% -.7em', at: u => `perspective(6em) rotateX(${u * -360}deg)` },
    swing: { queue: 'last', ease: back, at: u => `perspective(6em) translate(${u * -40}%,${u * 60}%) rotateY(${u * 180}deg)` },
    sprout: { ease: back, from: '50% 100%', at: (u, l) => `scale(${1 - u * .5},${1 - u}) skewX(${u * l.w * 30}deg)` },
    tumble: { ease: out, at: u => `translateX(${u * 9}em) rotate(${u * 540}deg)` },
    slab: { queue: 'last', ease: out, from: '100% 50%', at: u => `translateX(${u * -220}%) rotate(${u * 45}deg) scaleX(${1 + u * 4})` },
    stretch: { queue: 'middle', ease: back, at: u => `scale(${1 - u},${1 + u * .6})` }
  };
  // wrap every letter, keep words whole, and give screen readers the plain sentence
  function split(el) {
    const h = el.closest('h1,h2,h3'), L = []; if (h && !h.hasAttribute('aria-label') && !h.querySelector('.sr')) h.setAttribute('aria-label', h.textContent.replace(/\s+/g, ' ').trim());
    const walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), texts = []; while (walk.nextNode()) texts.push(walk.currentNode);
    texts.forEach(t => { const f = document.createDocumentFragment(); t.data.split(/(\s+)/).forEach(w => { if (!w) return; if (!w.trim()) { f.append(' '); return; } const s = document.createElement('span'); s.className = 'word'; [...w].forEach(c => { const l = document.createElement('span'); l.className = 'ltr'; l.textContent = c; s.append(l); L.push(l); }); f.append(s); }); t.replaceWith(f); });
    return L;
  }
  class Type {
    constructor(ask) {
      this.ask = ask; this.all = []; this.lean = 0; this.y = scrollY; this.t = 0; if (calm.matches) return;
      this.io = new IntersectionObserver(es => { es.forEach(e => { const o = this.all.find(o => o.el === e.target); if (o) o.near = e.isIntersecting; }); ask(); }, { rootMargin: '30% 0px' });
      document.querySelectorAll('[data-k]').forEach(el => this.add(el)); this.swayers = [...document.querySelectorAll('.fit')]; this.pins(); addEventListener('resize', () => this.pins());
    }
    add(el) {
      const k = KINDS[el.dataset.k], L = split(el), n = L.length, order = L.map((_, i) => k.queue === 'last' ? n - 1 - i : k.queue === 'middle' ? Math.abs(i - (n - 1) / 2) * 2 : k.queue === 'random' ? (i * 7 + 3) % n : i);
      const o = { el, k, v: -1, goal: null, near: false, now: 'now' in el.dataset, L: L.map((s, i) => { if (k.from) s.style.transformOrigin = k.from; return { s, q: order[i] / Math.max(1, n - 1), i: i - (n - 1) / 2, w: i % 2 ? 1 : -1, a: Math.random() * 2 - 1, b: Math.random() * 2 - 1 }; }) };
      this.all.push(o); this.io.observe(el); return o;
    }
    // how far a headline has come up. On a sheet that stops at the top it must be done by the time the sheet stops, however low it sits
    up(o, vh) { const top = o.el.getBoundingClientRect().top; let len = vh * .55; if (o.pin) len = Math.max(vh * .14, Math.min(len, vh * .95 - (top - o.pin.getBoundingClientRect().top))); return c01((vh * .98 - top) / len); }
    pins() { this.all.forEach(o => { const st = o.el.closest('.stage'), stuck = e => e && getComputedStyle(e).position === 'sticky'; o.pin = stuck(st) ? st : stuck(st?.parentElement) ? st.parentElement : null; }); }
    drive(el, v) { const o = this.all.find(o => o.el === el); if (o) o.goal = v; } // a pinned scene sets the number itself
    put(o, v) { o.v = v; o.L.forEach(l => { const t = c01(v * 2.4 - l.q * 1.4), st = l.s.style; if (l.t === t) return; l.t = t; st.transform = t >= 1 ? '' : o.k.at(1 - o.k.ease(t), l); st.opacity = t >= 1 ? '' : Math.min(1, t * 5).toFixed(2); }); }
    frame(vh) { // true while something is still settling
      if (!this.io) return false; const b = Kit.beat(); if (b === this.beat) return this.busy; this.beat = b; // letters change pose with the paper
      const now = performance.now(), dt = Math.min(90, now - this.t || 16), k = 1 - Math.exp(-dt / 85), y = scrollY, end = y + innerHeight > document.documentElement.scrollHeight - 4; let busy = false; this.t = now;
      this.all.forEach(o => {
        if (!o.near && o.v !== -1) return; const goal = o.now ? 1 : o.goal ?? (end ? 1 : this.up(o, vh));
        if (o.v === -1) return this.put(o, o.now ? 0 : goal), busy = busy || o.now; if (o.v === goal) return;
        const d = goal - o.v; this.put(o, Math.abs(d) < .002 ? goal : o.now ? Math.min(1, o.v + dt / 1300) : o.v + d * k); busy = true;
      });
      // lean into the scroll: the faster you go, the more the big words slant
      const v = Math.max(-1, Math.min(1, (y - this.y) / dt / 4)); this.y = y; this.lean += (v - this.lean) * k; if (Math.abs(this.lean) < .004) this.lean = 0; const s = this.lean ? `skewX(${(-this.lean * 11).toFixed(2)}deg)` : '';
      if (s !== this.was) { this.was = s; this.swayers.forEach(e => { const r = e.getBoundingClientRect(); e.style.transform = r.top < vh && r.bottom > 0 ? s : ''; }); busy = busy || !!s; }
      return this.busy = busy;
    }
  }
  // one word at a time: up from below, slow while you read it, then away. Letters follow each other in a wave and grow out of the middle of the word
  Type.words = els => {
    const W = els.map(el => ({ el, L: split(el) }));
    const measure = () => W.forEach(w => { w.L.forEach(l => l.style.transform = ''); const r = w.el.getBoundingClientRect(), mid = r.left + r.width / 2; w.h = r.height; w.x = w.L.map(l => { const q = l.getBoundingClientRect(); return mid - q.left - q.width / 2; }); });
    return { measure, play(p, vh) { const n = W.length, len = 1 / (n * .72 + .28); W.forEach((w, k) => { const t = (p - k * len * .72) / len; w.el.style.visibility = t > 0 && t < 1 ? 'visible' : 'hidden'; if (t <= 0 || t >= 1) return; w.L.forEach((l, i) => { const q = c01(t * 1.3 - i / w.L.length * .3), u = q * 2 - 1, y = -(u ** 3 * .92 + u * .08) * (vh * .5 + w.h * .8), s = .3 + .7 * back(c01(q / .55)); l.style.transform = `translate(${((1 - s) * w.x[i]).toFixed(1)}px,${y.toFixed(1)}px) scale(${s.toFixed(3)})`; }); }); } };
  };
  window.Type = Type;
})();
