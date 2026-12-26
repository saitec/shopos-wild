/* The lab: pull the tiffin apart, spin the snake. One turn is one round, and each quarter is one step of the job. */
(function () {
  const $$ = s => [...document.querySelectorAll(s)], tiers = $$('.tier'), calm = Kit.calm;
  tiers.forEach(t => t.firstElementChild.addEventListener('click', () => { const on = t.classList.contains('on'); tiers.forEach(x => x.classList.remove('on')); t.classList.toggle('on', !on); tiers.forEach(x => x.firstElementChild.setAttribute('aria-expanded', x.classList.contains('on'))); }));
  const wheel = document.getElementById('wheel'); if (!wheel) return;
  const pic = wheel.querySelector('img'), hub = document.querySelector('.hub'), num = hub.querySelector('b'), say = hub.querySelector('p');
  const STEPS = ['Find something new.', 'Try it in a studio.', 'See what it did.', 'Keep the good bits.'], ROUND = ['', 'Pretty rough.', 'Less rough.', 'Hey, not bad.', 'Now we&rsquo;re talking.', 'OK, show-off.'];
  let a = 0, v = 0, held = false, last = 0, raf = 0, shown = '', far = 0;
  const centre = () => { const r = wheel.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }, at = e => { const [x, y] = centre(); return Math.atan2(e.clientY - y, e.clientX - x) * 180 / Math.PI; };
  function paint() {
    if (a < 0) { a = 0; v = 0; } far = Math.max(far, a); pic.style.setProperty('--turn', a.toFixed(1) + 'deg');
    const n = Math.floor(a / 360) + 1, q = Math.floor(a % 360 / 90), key = n + '.' + q; if (key === shown) return; shown = key;
    num.textContent = 'Round ' + n; say.innerHTML = q === 0 && n > 1 ? ROUND[Math.min(n - 1, 5)] : STEPS[q]; wheel.setAttribute('aria-valuenow', n); wheel.setAttribute('aria-valuetext', `Round ${n}. ${say.textContent}`);
    if (!calm.matches && last) hub.animate([{ scale: 1.12, rotate: '-3deg' }, { scale: 1, rotate: '0deg' }], { duration: 260, easing: 'steps(3)' });
  }
  function coast(now) { raf = 0; const dt = Math.min(40, now - last || 16); last = now; if (held) return; a += v * dt; v *= Math.exp(-dt / 900); paint(); if (Math.abs(v) > .008) raf = requestAnimationFrame(coast); }
  const go = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(coast); } };
  // keys: one press is one quarter turn, exactly
  let goal = null, gr = 0;
  const turn = d => { v = 0; cancelAnimationFrame(raf); raf = 0; goal = Math.max(0, (goal ?? Math.round(a / 90) * 90) + d); if (calm.matches) { a = goal; goal = null; last = 1; paint(); return; } if (!gr) { last = performance.now(); gr = requestAnimationFrame(walk); } };
  function walk() { gr = 0; if (held || goal === null) { goal = null; return; } a += (goal - a) * .22; if (Math.abs(goal - a) < .6) { a = goal; goal = null; } paint(); if (goal !== null) gr = requestAnimationFrame(walk); }
  let from = 0, t = 0;
  wheel.addEventListener('pointerdown', e => { held = true; from = at(e); t = performance.now(); v = 0; wheel.setPointerCapture(e.pointerId); });
  wheel.addEventListener('pointermove', e => { if (!held) return; const b = at(e); let d = b - from; if (d > 180) d -= 360; if (d < -180) d += 360; from = b; const now = performance.now(), dt = Math.max(8, now - t); t = now; last = now; a += d; v = v * .6 + d / dt * .4; paint(); });
  const drop = e => { if (!held) return; held = false; if (Math.abs(v) < .02) v = 0; v = Math.max(-1.6, Math.min(1.6, v)); if (calm.matches) v = 0; go(); };
  wheel.addEventListener('pointerup', drop); wheel.addEventListener('pointercancel', drop);
  wheel.addEventListener('keydown', e => { const d = { ArrowRight: 90, ArrowUp: 90, ArrowLeft: -90, ArrowDown: -90, Enter: 360, ' ': 360 }[e.key]; if (!d) return; e.preventDefault(); turn(d); });
  // it gives itself one push when you arrive, so you know it turns
  if (!calm.matches) new IntersectionObserver((es, o) => { if (es.at(-1).isIntersecting) { o.disconnect(); setTimeout(() => { if (!far) { v = .22; go(); } }, 500); } }, { threshold: .75 }).observe(wheel);
  paint();
})();
