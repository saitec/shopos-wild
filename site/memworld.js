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
  if (cv) {
    const X0 = 50, X1 = 620, Y0 = 330, Y1 = 24;
    const iR = $('.i-r', cv), iW = $('.i-w', cv), oR = $('.o-r', cv), oW = $('.o-w', cv), go = $('.bw-dials .btn', cv), grid = $('.bw-grid', cv);
    const F = { pdf: w => Math.pow(.995, w), kit: w => 1 + .01 * w, wh: (w, r) => Math.pow(1 + r, w) };
    const ms = $$('.bw-ms', cv);
    const fmt = v => '\u00d7' + (v >= 10 ? Math.round(v) : v.toFixed(1));
    let gridKey = '';
    const draw = W => {   // W: weeks, fractional while the film plays
      const r = +iR.value / 100, top = Math.max(2, F.wh(52, r)) * 1.06;
      const x = w => X0 + (X1 - X0) * w / 52, y = v => Y0 - (Y0 - Y1) * v / top;
      if (gridKey !== iR.value) {   // the grid only changes with the rate
        gridKey = iR.value;
        const step = top < 4 ? 1 : top < 9 ? 2 : 5;
        let g = '';
        for (let v = step; v < top; v += step) g += `<line x1="${X0}" x2="${X1}" y1="${y(v)}" y2="${y(v)}"/><text x="${X0 - 8}" y="${y(v) + 4}">\u00d7${v}</text>`;
        grid.innerHTML = g + `<text x="${X0 - 8}" y="${Y0 + 4}">0</text>`;
      }
      for (const k of ['pdf', 'kit', 'wh']) {
        const d = []; for (let w = 0; w < W; w += .5) d.push(`${x(w).toFixed(1)} ${y(F[k](w, r)).toFixed(1)}`);
        d.push(`${x(W).toFixed(1)} ${y(F[k](W, r)).toFixed(1)}`);
        $('.p-' + k, cv).setAttribute('d', 'M' + d.join('L'));
        const t = $('.t-' + k, cv); t.setAttribute('cx', x(W).toFixed(1)); t.setAttribute('cy', y(F[k](W, r)).toFixed(1));
      }
      ms.forEach((m, i) => {
        const w = +m.dataset.w, px = x(w), py = y(F.wh(w, r)), right = px > 470;
        const u = Film.clamp((W - w) / 2.4), k = Film.ease.land(u);   // round 22: milestones stamp on as the line reaches them
        m.setAttribute('transform', `translate(${px.toFixed(1)} ${py.toFixed(1)}) scale(${Film.lerp(2.6, 1, k).toFixed(3)}) rotate(${((1 - k) * -14).toFixed(1)})`);
        m.style.opacity = Film.clamp(u * 4).toFixed(3);
        const tx = $('text', m); tx.setAttribute('x', right ? -16 : 0); tx.setAttribute('y', -16); tx.setAttribute('text-anchor', right ? 'end' : 'start');
        m.classList.toggle('bw-on', W >= w); m.classList.toggle('bw-old', !!ms[i + 1] && W >= +ms[i + 1].dataset.w);
        m.classList.toggle('bw-just', u > 0 && u < 1);
      });
      const wk = Math.round(W);
      iW.value = wk; oR.textContent = iR.value + '%'; oW.textContent = wk;
      $('.bw-rwh b', cv).textContent = fmt(F.wh(W, r));
      $('.bw-rkit b', cv).textContent = fmt(F.kit(W));
      $('.bw-rpdf b', cv).textContent = fmt(F.pdf(W));
    };
    // the year: a beat at week 0, then the weeks draw on
    const year = { name: 'curve', END: 4.2, REST: 4.2, renderAt: t => draw(52 * Film.seg(t, .3, 4.2, Film.ease.draw)) };
    Film.run(cv, year, { auto: true, threshold: .55 });
    iR.addEventListener('input', () => { if (!year.playing) draw(+iW.value); });
    iW.addEventListener('input', () => { Film.stop(year); draw(+iW.value); });
    go.addEventListener('click', () => Film.play(year));
  }

  /* 2b. round 22: Warehouses all the way down. Levels nest by percentages: each sits tilted in the door of the one
     around it. The camera zooms into the one point that "the next level in" leaves where it is, so after three
     levels (the paper colours repeat every three) the frame is exactly the first frame again. */
  const dp = $('.bw-deep');
  if (dp) {
    const cam = $('.bw-cam', dp), K = .3, TH = 12 * Math.PI / 180, DX = .54, DY = .5, LEVELS = 9, CYCLE = 3;
    const PAPER = ['#fbf14f', '#ff9ec4', '#a6d2ff'];
    // every level is laid out full size and carries its own zoom (nesting tiny layouts then blowing them up blurs
    // the lines); level n sits at zoom (K·R)^(n - 3s) about the fixed point, so s = 1 lands exactly on s = 0
    let h = '';
    for (let n = 0; n < LEVELS; n++) h += `<div class="bw-lvl" style="--p:${PAPER[n % 3]};z-index:${n}"><p class="bw-hroof">The Warehouse</p><div class="bw-hbody"><ol>${'<li><i></i><i></i><i></i></li>'.repeat(4)}</ol></div><div class="bw-door"></div></div>`;
    cam.innerHTML = h;
    const lv = $$('.bw-lvl', cam);
    $$('.bw-door', cam).forEach(d => { d.style.cssText = `left:${DX * 100}%;top:${DY * 100}%;width:${K * 100}%;height:${K * 100}%;transform:rotate(${TH}rad)`; });
    const co = Math.cos(TH), si = Math.sin(TH);
    const A = [DX + K * (.5 - (.5 * co - .5 * si)), DY + K * (.5 - (.5 * si + .5 * co))];
    const D = [1 - K * co, -K * si], dd = D[0] * D[0] + D[1] * D[1];
    const f = [(A[0] * D[0] + A[1] * D[1]) / dd, (A[1] * D[0] - A[0] * D[1]) / dd];   // the point that never moves
    lv.forEach(l => { l.style.transformOrigin = `${(f[0] * 100).toFixed(3)}% ${(f[1] * 100).toFixed(3)}%`; });
    const fall = { name: 'deep', loop: true, END: 21, REST: 0, renderAt: t => {
      const s3 = CYCLE * t / 21;
      lv.forEach((l, n) => {
        const e = n - s3;
        if (e < -1 || e > 6) { l.style.visibility = 'hidden'; return; }
        l.style.visibility = '';
        l.style.transform = `rotate(${(TH * e).toFixed(5)}rad) scale(${Math.pow(K, e).toFixed(6)})`;
      });
    } };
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

  /* 5. connect once: one colour, nine tools. each colour change is a short film */
  const pl = $('.bw-plug');
  if (pl) {
    const apps = $$('.bw-apps li', pl), tally = $('.bw-tally', pl), sw = $$('.bw-sw button', pl);
    const ink = c => c === '#ffb000' ? '#14110f' : '#fff';
    const POP = .45, NOW = .045, THEN = .38;
    let from = '#d62818', to = '#d62818', mode = 'now', when = apps.map(() => 0), lastText = '';
    const say = s => { if (s !== lastText) tally.textContent = lastText = s; };
    const change = { name: 'plug', END: 1, REST: 1, renderAt: t => {
      let n = 0;
      apps.forEach((li, i) => {
        const u = (t - when[i]) / POP, on = u >= 0, c = on ? to : from;
        if (on) n++;
        li.style.setProperty('--bc', c); li.style.setProperty('--bt', ink(c));
        li.style.scale = on && u < 1 ? Film.lerp(.82, 1, Film.ease.land(u)).toFixed(3) : '';
      });
      if (from === to) return;
      if (mode === 'now') say('One change. Nine tools. Zero uploads.');
      else say(n < 8 ? `Uploading. ${n} of 9 done.` : '8 uploads later, Canva still has the old one.');
    } };
    const plan = () => {   // when each tile changes. then: one upload at a time, and Canva gets forgotten. it always does
      let j = 0;
      when = apps.map((_, i) => mode === 'now' ? NOW * i : i === 4 ? Infinity : THEN * ++j);
      change.END = change.REST = Math.max(...when.filter(isFinite)) + POP;
    };
    plan(); Film.run(pl, change);
    sw.forEach(b => b.addEventListener('click', () => {
      sw.forEach(x => x.setAttribute('aria-pressed', x === b));
      from = to; to = b.dataset.c; plan(); Film.play(change);
    }));
    pl.addEventListener('bw:pick', e => {
      mode = e.detail === 'then' ? 'then' : 'now';
      from = to; plan(); Film.stop(change); change.renderAt(change.END);
      say(mode === 'then' ? 'Now pick a colour. Watch the uploads.' : 'Pick a colour. Watch nine tools change.');
    });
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
