/* round 20: Brand Memory, the Warehouse. the scroll story, the curve, and the pick-one toys */
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* pick one: buttons [data-pick] in a .bw-pick, panes [data-for] in the same section */
  $$('.bw-pick').forEach(g => {
    const sec = g.closest('section');
    g.addEventListener('click', e => {
      const b = e.target.closest('button[data-pick]'); if (!b) return;
      const v = b.dataset.pick;
      $$('button', g).forEach(x => x.setAttribute('aria-pressed', x === b));
      $$('.bw-pane', sec).forEach(p => { p.hidden = p.dataset.for !== v; });
      sec.dataset.pick = v;
      sec.dispatchEvent(new CustomEvent('bw:pick', { detail: v }));
    });
  });

  /* 1. the story: one film scrubbed by scroll, T runs 0 to 4, one unit a beat. Everything is a pure function of T,
     so scrolling back plays it backwards exactly. A mess tips into a cardboard cupboard; the cupboard sends work out;
     the work comes home with a result on it. */
  const st = $('.bw-story');
  if (st) {
    const { clamp, lerp, seg, ease } = Film;
    const N = 4, scene = $('.bw-scene', st), cb = $('.cb', st), boots = $('.cb-boots', st), slips = $$('.bw-mess li', st), beats = $$('.bw-beats li', st);
    const drawers = $$('.cb-drawers li', st), nums = drawers.map(d => $('em', d)), jobs = $$('.cb-jobs li', st), foot = $('.bw-foot', st);
    const IN = slips.map((_, i) => .92 + i * .07), FLY = .3, OUT = jobs.map((_, i) => 2.02 + i * .075), HOME = jobs.map((_, i) => 3.3 + i * .055), D = i => i % 4;
    st.classList.add('bw-scrub');
    let S = { w: 1, h: 1 }, from = [], to = [], mouth = [];
    const mid = (el, r) => { const b = el.getBoundingClientRect(); return [b.left + b.width / 2 - r.left, b.top + b.height / 2 - r.top]; };
    const measure = () => {
      cb.style.transform = ''; slips.concat(jobs).forEach(li => { li.style.transform = ''; });
      const r = scene.getBoundingClientRect(); S = { w: r.width, h: r.height };
      from = slips.map(li => mid(li, r)); to = jobs.map(li => mid(li, r)); mouth = drawers.map(li => mid(li, r));
    };
    const bump = (x, w) => x > 0 && x < w ? Math.sin(Math.PI * x / w) : 0;
    const arc = (li, [x0, y0], [x1, y1], u, r0, r1, s0, s1, lift) => {   // from a to b over the top, u 0..1
      const cx = (x0 + x1) / 2, cy = Math.min(y0, y1) - lift, x = (1 - u) * (1 - u) * x0 + 2 * (1 - u) * u * cx + u * u * x1, y = (1 - u) * (1 - u) * y0 + 2 * (1 - u) * u * cy + u * u * y1;
      return [x, y, lerp(r0, r1, u), lerp(s0, s1, u)];
    };
    const put = (li, home, [x, y, r, s]) => { li.style.transform = `translate(-50%,-50%) translate(${(x - home[0]).toFixed(1)}px,${(y - home[1]).toFixed(1)}px) rotate(${r.toFixed(1)}deg) scale(${s.toFixed(3)})`; };
    let was = -1;
    const render = T => {
      const b = Math.min(N - 1, Math.floor(T));
      if (b !== was) { was = b; st.dataset.beat = b; beats.forEach(li => li.classList.toggle('bw-on', +li.dataset.b === b)); }
      const open = [0, 0, 0, 0], got = [0, 0, 0, 0];
      let gulp = 0;
      slips.forEach((li, i) => {
        const k = +li.dataset.s, u = seg(T, IN[i], IN[i] + FLY, ease.push), r = parseFloat(li.style.getPropertyValue('--r')) || 0;
        open[k] = Math.max(open[k], bump(T - IN[i] + .06, FLY + .2)); if (u >= 1) got[k]++; gulp += bump(T - IN[i] - FLY, .1);
        put(li, from[i], arc(li, from[i], mouth[k], u, r + Math.sin(T * 7 + i * 1.7) * 2.5 * (1 - u), r + (i % 2 ? 200 : -200), 1, .2, S.h * .2));
        li.style.opacity = u < .9 ? 1 : ((1 - u) / .1).toFixed(3);
      });
      let back = 0;
      jobs.forEach((li, i) => {
        const k = D(i), o = seg(T, OUT[i], OUT[i] + .3, ease.land), h = seg(T, HOME[i], HOME[i] + .26, ease.push), r = parseFloat(li.style.getPropertyValue('--r')) || 0;
        open[k] = Math.max(open[k], bump(T - OUT[i] + .08, .34), bump(T - HOME[i] + .02, .4)); if (h >= 1) back++; gulp += bump(T - HOME[i] - .26, .1);
        put(li, to[i], h > 0 ? arc(li, to[i], mouth[k], h, r, r + 160, 1, .1, S.h * .16) : arc(li, mouth[k], to[i], Math.min(1.06, o), r - 90, r, .1, 1, S.h * .1));
        li.style.opacity = o <= 0 || h >= 1 ? 0 : h > .9 ? ((1 - h) / .1).toFixed(3) : 1;
        const e = li.lastElementChild, m = seg(T, 2.92 + i * .035, 3.02 + i * .035, ease.land); e.style.opacity = clamp(m * 3).toFixed(2); e.style.scale = lerp(2, 1, m).toFixed(3);
      });
      const fed = seg(T, 3.35, 3.95, ease.calm), last = seg(T, 3.7, 3.98, ease.land);
      drawers.forEach((d, k) => {
        const o = Math.max(open[k], last * [.55, .85, .4, .7][k]); d.style.setProperty('--o', o.toFixed(3));
        d.style.setProperty('--full', clamp(got[k] / 4 + fed * .5).toFixed(3)); const n = got[k] + Math.round(fed * [14, 19, 13, 10][k]); if (nums[k].textContent !== '' + n) nums[k].textContent = n;
      });
      const walk = T > 1 && T < 3.9 ? Math.abs(Math.sin(T * 15)) : 0, sway = Math.sin(T * 7.5) * (T > .9 ? 1.6 : .5);
      cb.style.transform = `translateY(${(-walk * S.h * .012).toFixed(1)}px) rotate(${sway.toFixed(2)}deg) scale(${(1 + Math.min(1, gulp) * .035 + last * .07).toFixed(3)},${(1 - Math.min(1, gulp) * .02 + last * .05).toFixed(3)})`;
      foot.style.opacity = (seg(T, 2.1, 2.4) * .85).toFixed(3);
    };
    let q = 0;
    const tick = () => { q = 0; const r = st.getBoundingClientRect(); render(clamp(-r.top / (r.height - innerHeight), 0, .99999) * N); };
    addEventListener('scroll', () => { if (!q) q = requestAnimationFrame(tick); }, { passive: true });
    addEventListener('resize', () => { measure(); tick(); });
    measure(); tick();
    document.fonts && document.fonts.ready.then(() => { measure(); tick(); });
    window.bwStory = { render, measure };   // for checks: bwStory.render(3.2)
  }

  /* 2. the curve: three lines over a year, yours to push. "Play a year" is a film (see film.js) */
  const cv = $('.bw-curve');
  if (cv) {   // round 24: a race across the whole sheet. Same maths, no chart
    const iR = $('.i-r', cv), iW = $('.i-w', cv), oR = $('.o-r', cv), oW = $('.o-w', cv), go = $('.bw-dials .btn', cv);
    const st = $('.stage', cv), sky = $('.rc-sky', cv), KS = ['pdf', 'kit', 'wh'], ms = $$('.bw-ms', cv), rc = {};
    const F = { pdf: w => Math.pow(.995, w), kit: w => 1 + .01 * w, wh: (w, r) => Math.pow(1 + r, w) };
    KS.forEach(k => { const e = $('.rc-' + k, cv); rc[k] = { e, im: $('img', e), n: $('b', e), l: $('p', e), p: $('.p-' + k, cv) }; });
    let S = null;
    const measure = () => {
      const w = st.clientWidth, h = st.clientHeight, ph = w < 901 || w < h;
      S = { w, h, ph, x0: w * (ph ? .12 : .07), x1: w * (ph ? .5 : .7), y1: h * (ph ? .68 : h < 760 ? .64 : .6), yT: h * (ph ? .41 : .21) };
      sky.setAttribute('viewBox', `0 0 ${w} ${h}`);
      KS.forEach(k => { rc[k].iw = rc[k].im.offsetWidth; rc[k].ih = rc[k].im.offsetHeight; });
    };
    const draw = W => {   // W: weeks, fractional while the film plays
      if (!S) measure();
      const r = +iR.value / 100, top = F.wh(52, r), x = w => S.x0 + (S.x1 - S.x0) * w / 52, y = v => S.y1 - (S.y1 - S.yT) * (v - 1) / (top - 1), b = Math.floor(W * 1.3) % 2;
      for (const k of KS) {
        const f = F[k], d = [], o = rc[k], X = x(W), Y = y(f(W, r));
        for (let w = 0; w < W; w += .5) d.push(`${x(w).toFixed(1)} ${y(f(w, r)).toFixed(1)}`);
        d.push(`${X.toFixed(1)} ${Y.toFixed(1)}`); o.p.setAttribute('d', 'M' + d.join('L'));
        const lean = k === 'wh' ? 16 + 14 * W / 52 : k === 'kit' ? -4 : 6 + W * .25;
        o.e.style.transform = `translate(${(X - o.iw / 2).toFixed(1)}px,${(Y - o.ih * (k === 'wh' ? .62 : .55)).toFixed(1)}px)`;
        o.im.style.rotate = (lean + (W < 52 ? (b ? 2 : -2) : 0)).toFixed(1) + 'deg';
        o.l.style.opacity = Film.clamp((W - 24) / 4).toFixed(2); o.n.textContent = '\u00d7' + f(W, r).toFixed(1);
      }
      ms.forEach((m, i) => {
        const w = +m.dataset.w, px = x(w), py = y(F.wh(w, r)), u = Film.clamp((W - w) / 2.4), k = Film.ease.land(u), left = !S.ph && px > S.w * .3, t = $('text', m);
        m.setAttribute('transform', `translate(${px.toFixed(1)} ${py.toFixed(1)}) scale(${Film.lerp(2.6, 1, k).toFixed(3)}) rotate(${((1 - k) * -14).toFixed(1)})`);
        m.style.opacity = Film.clamp(u * 4).toFixed(3);
        t.setAttribute('x', left ? -20 : S.ph ? 18 : 0); t.setAttribute('y', left ? -14 : S.ph ? 10 : -30); t.setAttribute('text-anchor', left ? 'end' : 'start');
        m.classList.toggle('bw-old', !!ms[i + 1] && W >= +ms[i + 1].dataset.w);
      });
      const wk = Math.round(W); iW.value = wk; oR.textContent = iR.value + '%'; oW.textContent = wk;
    };
    const year = { name: 'curve', END: 4.2, REST: 4.2, renderAt: t => draw(6 + 46 * Film.seg(t, 0, 4.2, Film.ease.draw)) };
    draw(6); Film.run(cv, year, { auto: true, threshold: .3 });
    const again = () => { S = null; if (!year.playing) draw(+iW.value); };
    addEventListener('resize', again); KS.forEach(k => rc[k].im.addEventListener('load', again));
    iR.addEventListener('input', () => { if (!year.playing) draw(+iW.value); });
    iW.addEventListener('input', () => { Film.stop(year); draw(+iW.value); });
    go.addEventListener('click', () => Film.play(year));
  }

  /* 2b. round 25: Warehouses all the way down, in cardboard. Each stands, a bit crooked, inside the open doors of the
     one around it. The camera falls toward the one point the next level leaves where it is, so after one level the
     frame is exactly the first frame again. Units: the picture is A wide and 1 tall. */
  const dp = $('.bw-deep');
  if (dp) {
    const cam = $('.bw-cam', dp), A = +cam.dataset.a, K = .5, TH = -5 * Math.PI / 180, LEVELS = 10, FROM = 2;
    cam.innerHTML = '<img src="img/big/door.webp" alt="" decoding="async">'.repeat(LEVELS);
    const lv = $$('img', cam), co = K * Math.cos(TH), si = K * Math.sin(TH), m = [A / 2, .5], c = [A * .5, .76 - K / 2];
    const q = [c[0] - (co * m[0] - si * m[1]), c[1] - (si * m[0] + co * m[1])], D = 1 - co, dd = D * D + si * si;
    const f = [(q[0] * D - q[1] * si) / dd, (q[1] * D + q[0] * si) / dd];   // the point that never moves
    lv.forEach((l, n) => { l.style.transformOrigin = `${(f[0] / A * 100).toFixed(3)}% ${(f[1] * 100).toFixed(3)}%`; l.style.zIndex = n; });
    const fall = { name: 'deep', loop: true, END: 6, REST: 2.4, renderAt: t => lv.forEach((l, n) => {
      const e = n - t / 6 - FROM;
      if (e < -2.6 || e > 6.4) { l.style.visibility = 'hidden'; return; }
      l.style.visibility = ''; l.style.transform = `rotate(${(TH * e).toFixed(5)}rad) scale(${Math.pow(K, e).toFixed(5)})`;
    }) };
    Film.run(dp, fall);
  }

  /* 4b. round 22: throw it in the pot. drag a slip in (or tap it), it flies, the pot gulps, and it lands on a shelf */
  const fd = $('.bw-feed');
  if (fd) {
    const stage = $('.stage', fd), pot = $('.bw-pot', fd), potImg = $('.bw-pic', pot), nom = $('.bw-nom', fd);
    const sorted = $('.bw-sorted', fd), said = $('.bw-said', fd), again = $('.bw-again', fd), tallies = $$('.bw-tally3 li', fd), slips = $$('.bw-slip', fd);
    const SH = ['Rules', 'Context', 'Receipts', 'Tests'], SKILL = { 3: 'answering &ldquo;how hot?&rdquo;', 6: 'a Diwali email that sounds like you' };
    const FIRST = said.textContent;
    let fed = 0, cnt = [0, 0, 0, 0];
    const gulp = { name: 'pot', END: .5, REST: .5, renderAt: t => {
      const b = t < .5 ? Math.sin(Math.PI * t / .5) : 0;
      potImg.style.transform = `scale(${(1 + .08 * b).toFixed(3)},${(1 - .06 * b).toFixed(3)})`;
      nom.style.opacity = b.toFixed(3); nom.style.translate = `-50% ${(-26 * t / .5).toFixed(1)}px`;
    } };
    Film.run(pot, gulp);
    const land = btn => {
      const k = +btn.dataset.s; cnt[k]++; fed++;
      $('em', tallies[k]).textContent = cnt[k];
      tallies[k].classList.remove('bw-hit'); void tallies[k].offsetWidth; tallies[k].classList.add('bw-hit');
      sorted.insertAdjacentHTML('afterbegin', `<li data-s="${k}"><small>${SH[k]}</small>${btn.dataset.out}</li>`);
      if (SKILL[fed]) sorted.insertAdjacentHTML('afterbegin', `<li class="bw-sk"><small>new skill</small>${SKILL[fed]}</li>`);
      said.textContent = fed === 8 ? 'Eight in. Four shelves. Two new skills. It does this all day.' : SKILL[fed] ? 'It just learned a skill. Keep going.' : `${fed} in. Keep going.`;
      if (fed === 8) again.hidden = false;
      Film.play(gulp);
    };
    const fly = (btn, from, i) => {
      btn.disabled = true; btn.classList.add('bw-gone');
      const S = stage.getBoundingClientRect(), P = pot.getBoundingClientRect();
      const ghost = btn.cloneNode(true);
      ghost.className = 'bw-slip bw-ghost'; ghost.removeAttribute('aria-label'); ghost.setAttribute('aria-hidden', 'true'); ghost.tabIndex = -1;
      Object.assign(ghost.style, { left: from.left - S.left + 'px', top: from.top - S.top + 'px', width: from.width + 'px' });
      stage.appendChild(ghost);
      const tx = P.left + P.width * .5 - (from.left + from.width / 2), ty = P.top + P.height * .28 - (from.top + from.height / 2);
      const cx = tx * .45, cy = Math.min(0, ty) - Math.min(160, S.height * .2), spin = (i % 2 ? 1 : -1) * (220 + 40 * (i % 3));
      let done = false;
      const f = { name: 'throw', END: .72, REST: .72, renderAt: t => {
        const u = Film.ease.push(Film.clamp(t / .62)), x = 2 * (1 - u) * u * cx + u * u * tx, y = 2 * (1 - u) * u * cy + u * u * ty;
        ghost.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) rotate(${(spin * u).toFixed(1)}deg) scale(${Film.lerp(1, .22, u).toFixed(3)})`;
        ghost.style.opacity = u < .85 ? 1 : (1 - (u - .85) / .15).toFixed(3);
        if (t >= .62 && !done) { done = true; land(btn); }
        if (t >= .72) { ghost.remove(); Film.all.delete(f); }
      } };
      Film.run(ghost, f); Film.play(f);
    };
    const over = e => { const P = pot.getBoundingClientRect(); return e.clientX > P.left - 40 && e.clientX < P.right + 40 && e.clientY > P.top - 40 && e.clientY < P.bottom + 40; };
    slips.forEach((btn, i) => {
      let sx = 0, sy = 0, dx = 0, dy = 0, drag = false, id = null, skip = false;
      btn.addEventListener('pointerdown', e => { if (btn.disabled || e.button > 0) return; id = e.pointerId; sx = e.clientX; sy = e.clientY; drag = false; btn.setPointerCapture(id); });
      btn.addEventListener('pointermove', e => {
        if (e.pointerId !== id) return;
        dx = e.clientX - sx; dy = e.clientY - sy;
        if (!drag && Math.hypot(dx, dy) > 6) { drag = true; btn.classList.add('bw-drag'); }
        if (drag) { btn.style.transform = `translate(${dx}px,${dy}px) rotate(${(dx * .04).toFixed(1)}deg)`; pot.classList.toggle('bw-open', over(e)); }
      });
      const end = e => {
        if (e.pointerId !== id) return; id = null;
        if (!drag) return;
        skip = true; btn.classList.remove('bw-drag'); pot.classList.remove('bw-open');
        if (over(e)) { const r = btn.getBoundingClientRect(); btn.style.transform = ''; fly(btn, r, i); return; }
        const x0 = dx, y0 = dy, back = { name: 'back', END: .45, REST: .45, renderAt: t => {   // missed: it springs home
          const u = Film.ease.land(Film.clamp(t / .45));
          btn.style.transform = u >= 1 ? '' : `translate(${(x0 * (1 - u)).toFixed(1)}px,${(y0 * (1 - u)).toFixed(1)}px)`;
          if (u >= 1) Film.all.delete(back);
        } };
        Film.run(btn, back); Film.play(back);
      };
      btn.addEventListener('pointerup', end); btn.addEventListener('pointercancel', end);
      btn.addEventListener('click', () => { if (skip) { skip = false; return; } if (!btn.disabled) fly(btn, btn.getBoundingClientRect(), i); });
    });
    again.addEventListener('click', () => {
      fed = 0; cnt = [0, 0, 0, 0]; sorted.innerHTML = ''; said.textContent = FIRST; again.hidden = true;
      tallies.forEach(li => { $('em', li).textContent = 0; });
      slips.forEach(b => { b.disabled = false; b.classList.remove('bw-gone'); b.style.transform = ''; });
      slips[0].focus();
    });
  }

  /* 5. connect once. The plug flies in, the wire follows, and nine faces wake up one after another */
  const pl = $('.bw-plug');
  if (pl) {
    const box = $('.plugg', pl), plug = $('.pg-plug', pl), inn = $('.pg-in', pl), house = $('.pg-house', pl), wire = $('.pg-wire', pl), path = $('path', wire), apps = $$('.pg-set li:not(.pg-in)', pl), tally = $('.bw-tally', pl), sw = $$('.bw-sw button', pl);
    const ink = c => c === '#ffb000' ? '#14110f' : '#fffdf8', ON = .42, GAP = .085;
    let S = null, col = '#d62818', was = col, touched = false;
    const measure = () => {
      const r = box.getBoundingClientRect(), a = house.getBoundingClientRect(), b = inn.getBoundingClientRect(), pw = plug.offsetWidth, ph = plug.offsetHeight, tall = r.width < r.height * 1.1;
      S = { a: [a.left - r.left + a.width * .86, a.top - r.top + a.height * .5], hit: [b.left - r.left + b.width / 2 - pw / 2, b.top - r.top + b.height / 2 - ph / 2] };
      S.off = tall ? [S.hit[0] + r.width * .06, S.hit[1] - ph * 1.35] : [S.hit[0] - pw * .8, S.hit[1] + ph * 1.2]; S.pw = pw; S.ph = ph;
      wire.setAttribute('viewBox', `0 0 ${r.width} ${r.height}`);
    };
    const pose = u => {
      if (!S) measure();
      const x = Film.lerp(S.off[0], S.hit[0], u), y = Film.lerp(S.off[1], S.hit[1], u), r = Film.lerp(-14, 0, u), ex = x + S.pw * .08, ey = y + S.ph * .5, sag = Film.lerp(.34, .16, u) * S.ph + 40;
      plug.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) rotate(${r.toFixed(1)}deg)`;
      path.setAttribute('d', `M${S.a[0].toFixed(1)} ${S.a[1].toFixed(1)}C${(S.a[0] + 60).toFixed(1)} ${(S.a[1] + sag * 2).toFixed(1)} ${(ex - 70).toFixed(1)} ${(ey + sag).toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}`);
    };
    const paint = (li, c, u) => { li.style.setProperty('--bc', c); li.style.setProperty('--bt', ink(c)); $('.fc', li).style.scale = u > 0 && u < 1 ? Film.lerp(.7, 1, Film.ease.land(u)).toFixed(3) : ''; };
    const say = s => { if (tally.textContent !== s) tally.textContent = s; };
    const plugIn = { name: 'plug', END: ON + GAP * 9 + .4, REST: ON + GAP * 9 + .4, renderAt: t => {
      pose(Film.ease.push(Film.clamp(t / ON))); const kick = t > ON && t < ON + .12 ? 6 : 0; box.style.translate = kick ? `${kick}px 0` : '';
      apps.forEach((li, i) => { const u = (t - ON - GAP * i) / .4; li.classList.toggle('on', u >= 0); paint(li, col, u); });
      say(t < ON + GAP * 8 ? 'Nine tools. None of them have met you.' : 'One plug. Now they all know you.');
      const on = t >= ON; if ((plug.getAttribute('aria-pressed') === 'true') !== on) { plug.setAttribute('aria-pressed', on); $('b', plug).textContent = on ? 'Pull it out' : 'Plug it in'; }
    } };
    const recol = { name: 'colour', END: GAP * 9 + .4, REST: GAP * 9 + .4, renderAt: t => { if (was === col) return; apps.forEach((li, i) => { const u = (t - GAP * i) / .4; paint(li, u >= 0 ? col : was, u); }); say('One change. Nine tools. Zero uploads.'); } };
    Film.run(pl, plugIn); Film.run(pl, recol);
    const go = () => { Film.play(plugIn); }, out = () => { Film.stop(plugIn); plugIn.t = 0; plugIn.renderAt(0); };
    plug.addEventListener('click', () => { touched = true; plug.getAttribute('aria-pressed') === 'true' ? out() : go(); });
    sw.forEach(b => b.addEventListener('click', () => { touched = true; sw.forEach(x => x.setAttribute('aria-pressed', x === b)); was = col; col = b.dataset.c; if (plug.getAttribute('aria-pressed') !== 'true') { was = col; go(); } else Film.play(recol); }));
    new IntersectionObserver((es, io) => { if (es.at(-1).isIntersecting) { io.disconnect(); setTimeout(() => { if (!touched && !Film.still) go(); }, 1300); } }, { threshold: .6 }).observe(box);
    const again = () => { S = null; pose(plug.getAttribute('aria-pressed') === 'true' ? 1 : 0); };
    addEventListener('resize', again); house.addEventListener('load', again); document.fonts && document.fonts.ready.then(again);
  }

  /* 9. receipts flip over */
  $$('.bw-slips button').forEach(b => b.addEventListener('click', () => b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true')));

  /* 10. two judges pull the drafts different ways: a film from where the dots are to where this judge wants them */
  const jd = $('.bw-judge');
  if (jd) {
    const g = $('.bw-dotg', jd); let s = 7;
    const rnd = () => (s = (s * 9301 + 49297) % 233280) / 233280;
    const home = Array.from({ length: 30 }, () => [20 + rnd() * 260, 20 + rnd() * 180]);
    g.innerHTML = '<circle class="bw-rg" cx="150" cy="112" r="34"/><circle class="bw-rg bw-rg2" cx="262" cy="40" r="34"/>' + home.map(() => '<circle class="bw-d" r="5"/>').join('');
    const cs = $$('.bw-d', g);
    const aim = v => { const [ax, ay, k] = v === 'yours' ? [262, 40, .74] : [150, 112, .78]; return home.map(([x, y]) => [x + (ax - x) * k, y + (ay - y) * k]); };
    let from = home, to = aim('any'), now = home.map(p => p.slice());
    const STAG = .014, MOVE = .9;
    const pull = { name: 'judge', END: MOVE + STAG * 30, REST: MOVE + STAG * 30, renderAt: t => cs.forEach((c, i) => {
      const u = Film.ease.land(Film.clamp((t - i * STAG) / MOVE));
      const x = Film.lerp(from[i][0], to[i][0], u), y = Film.lerp(from[i][1], to[i][1], u);
      now[i] = [x, y]; c.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)})`);
    }) };
    Film.run(jd, pull, { auto: true, threshold: .5, delay: .25 });
    jd.addEventListener('bw:pick', e => { from = now.map(p => p.slice()); to = aim(e.detail); Film.play(pull); });
  }

  /* 7. the river: eight slips riding four lanes, a loop that joins up exactly. two slips share a lane, half a lap apart,
     so they never touch; every lane makes whole laps per loop, so the last frame is the first */
  const rv = $('.bw-river');
  if (rv && !Film.still) {
    const ul = $('ul', rv), slips = $$('li', ul), board = $('.bw-pic', rv);
    const LAPS = [2, 3, 2, 3], PH = [0, .27, .61, .12], END = 24, GAP = 24;
    let W = 0, ws = [];
    const measure = () => { W = ul.clientWidth; ws = slips.map(li => li.offsetWidth); };
    rv.closest('section').classList.add('bw-film');
    const river = { name: 'river', loop: true, END, REST: 9.3, renderAt: t => {
      slips.forEach((li, i) => {
        const lane = i % 4, span = W + ws[i] + 2 * GAP;
        const x = Film.frac(PH[lane] + (i >= 4 ? .5 : 0) + LAPS[lane] * t / END) * span - ws[i] - GAP;
        li.style.transform = `translate3d(${x.toFixed(1)}px,0,0)`;
      });
      if (board) board.style.translate = `0 ${(-4 * Math.sin(2 * Math.PI * 12 * t / END)).toFixed(2)}px`;   // twelve bobs a loop
    } };
    measure();
    addEventListener('resize', () => { measure(); river.renderAt(river.t || 0); });
    Film.run(rv, river);
  }
})();
