/* round 21: films. technique from the littleplains teardown (notes/littleplains-teardown.md), our own code.
   A film is {END, REST, loop, renderAt(t)}: the whole picture as a pure function of time. Nothing animates by itself.
   Film.run(el, film, {auto, threshold, delay}) plays it while el is on screen, pauses it off screen and when the tab hides,
   and resumes where it held. Reduced motion shows REST (the frame that makes the point).
   ?t=2.5 in the address freezes every film at that second, ?t=rest at its rest frame: for screenshots and checks. */
window.Film = (() => {
  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), lerp = (a, b, p) => a + (b - a) * p;
  const bez = (x1, y1, x2, y2) => {   // a CSS cubic-bezier as a function, solved by Newton steps
    const cx = 3 * x1, bx = 3 * (x2 - x1) - cx, ax = 1 - cx - bx, cy = 3 * y1, by = 3 * (y2 - y1) - cy, ay = 1 - cy - by;
    const X = t => ((ax * t + bx) * t + cx) * t, Y = t => ((ay * t + by) * t + cy) * t, D = t => (3 * ax * t + 2 * bx) * t + cx;
    return x => { if (x <= 0) return 0; if (x >= 1) return 1; let t = x; for (let i = 0; i < 8; i++) { const d = D(t); if (Math.abs(d) < 1e-6) break; t -= (X(t) - x) / d; } return Y(clamp(t)); };
  };
  // one set of eases for the whole site, named by job
  const ease = {
    draw: bez(.33, 0, .25, 1),     // a line being drawn
    land: bez(.2, 1.35, .4, 1),    // paper landing: arrives fast, overshoots a touch, settles
    push: bez(.55, 0, .9, .45),    // speeding up, ends at speed
    calm: bez(.65, 0, .35, 1),     // in and out
    linear: x => clamp(x),
  };
  const seg = (t, a, b, e = ease.calm) => e(clamp((t - a) / (b - a)));   // progress through [a, b] seconds
  const frac = x => x - Math.floor(x);

  const q = new URLSearchParams(location.search).get('t');
  const fixed = q === null ? null : q;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const all = new Set();
  let raf = 0, last = null;

  const frame = now => {
    raf = 0;
    const dt = last === null ? 0 : Math.min(.1, (now - last) / 1000);   // a long gap (tab asleep) never jumps the film
    last = now;
    let any = false;
    for (const f of all) {
      if (!f.playing) continue;
      f.t += dt;
      if (f.loop) f.t = f.t % f.END;
      else if (f.t >= f.END) { f.t = f.END; f.playing = f.wanted = false; }
      f.renderAt(Math.max(0, f.t));
      if (f.playing) any = true;
    }
    if (any) raf = requestAnimationFrame(frame); else last = null;
  };
  const sync = f => {
    f.playing = !f.frozen && f.wanted && f.seen && !document.hidden;
    if (f.playing && !raf) { last = null; raf = requestAnimationFrame(frame); }
  };
  document.addEventListener('visibilitychange', () => all.forEach(sync));

  const rest = f => f.REST ?? f.END;
  function run(el, f, o = {}) {
    Object.assign(f, { el, t: 0, seen: false, wanted: !!f.loop, playing: false, started: false, delay: o.delay || 0 });
    all.add(f);
    if (fixed !== null) { f.frozen = true; f.renderAt(fixed === 'rest' ? rest(f) : clamp(+fixed, 0, f.END)); return f; }
    if (still) { f.frozen = true; f.renderAt(rest(f)); return f; }
    f.renderAt(0);
    const th = o.threshold || 0;
    new IntersectionObserver(es => es.forEach(e => {
      f.seen = e.isIntersecting;
      if (o.auto && !f.started && e.intersectionRatio >= th && e.isIntersecting) play(f, -f.delay);
      sync(f);
    }), { threshold: [0, th] }).observe(el);
    return f;
  }
  // start a film from the top (from < 0 holds the first frame that long)
  function play(f, from = 0) {
    f.started = true;
    if (f.frozen) { f.renderAt(rest(f)); return; }
    f.t = from; f.wanted = true; f.renderAt(Math.max(0, from)); sync(f);
  }
  function stop(f) { f.wanted = false; sync(f); }
  return { clamp, lerp, bez, ease, seg, frac, run, play, stop, all, still, get frozen() { return fixed !== null || still; } };
})();
