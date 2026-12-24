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

  /* 1. the story, round 22: one continuous film scrubbed by scroll. T runs 0 to 8, one unit a beat.
     Everything on the stage is a pure function of T, so scrolling back plays it backwards exactly. */
  const st = $('.bw-story');
  if (st) {
    const { clamp, lerp, seg, ease, frac } = Film;
    const N = 8, scene = $('.bw-scene', st), wh = $('.bw-wh', st);
    const slips = $$('.bw-mess li', st), shelves = $$('.bw-shelves li', st), beats = $$('.bw-beats li', st);
    const skills = $$('.bw-skills li', st), routines = $$('.bw-routines li', st), tools = $$('.bw-tools li', st);
    const lines = $$('.bw-wires line', st), wires = $('.bw-wires', st), back = $('.bw-back', st);
    const jobs = $$('.bw-jobs li', st), mini = $('.bw-mini', st), line = $('.bw-ours', st), foot = $('.bw-foot', st);
    const SHELF_OF = [0, 1, 0, 0, 2, 1, 1, 2, 0, 3, 1, 2];   // which shelf each slip lands on
    const ARRIVE = slips.map((_, i) => .42 + i * .075), FLY = .55;
    // after the pour, the shelves keep filling: [T, counts]
    const KEYS = [[2.4, [4, 4, 3, 1]], [3.5, [5, 5, 3, 2]], [5, [6, 7, 4, 4]], [6.05, [6, 7, 4, 4]], [7, [14, 19, 13, 10]]];
    const pts = [];
    for (let i = 0; i <= 48; i++) { const t = i / 48, v = (Math.pow(1.07, t * 52) - 1) / (Math.pow(1.07, 52) - 1); pts.push(`${(20 + t * 290).toFixed(1)} ${(166 - v * 152).toFixed(1)}`); }
    line.setAttribute('d', 'M' + pts.join('L'));
    const LEN = line.getTotalLength(); line.style.strokeDasharray = LEN;
    const BACK = back.getTotalLength();
    st.classList.add('bw-scrub');

    let S = { w: 1, h: 1 }, home = [], door = [0, 0], whc = [0, 0], spot = [];
    const measure = () => {
      const keep = st.dataset.beat; st.dataset.beat = 0;
      slips.forEach(li => { li.style.left = li.style.top = li.style.translate = li.style.scale = li.style.rotate = ''; });
      tools.forEach(li => { li.style.translate = ''; });
      const r = scene.getBoundingClientRect(); S = { w: r.width, h: r.height };
      home = slips.map(li => { const b = li.getBoundingClientRect(); return [b.left + b.width / 2 - r.left, b.top + b.height / 2 - r.top]; });
      const w = wh.getBoundingClientRect();
      door = [w.left + w.width / 2 - r.left, w.top + w.height * .14 - r.top];
      whc = [w.left + w.width / 2 - r.left, w.top + w.height / 2 - r.top];
      spot = tools.map(li => { const b = li.getBoundingClientRect(); return [b.left + b.width / 2 - r.left, b.top + b.height / 2 - r.top]; });
      st.dataset.beat = keep;
    };
    const bump = (x, w) => x > 0 && x < w ? Math.sin(Math.PI * x / w) : 0;
    let shown = [-1, -1, -1, -1], was = -1;
    const counts = T => {
      if (T < KEYS[0][0]) { const c = [0, 0, 0, 0]; ARRIVE.forEach((a, i) => { if (T >= a + FLY) c[SHELF_OF[i]]++; }); return c; }
      for (let k = 1; k < KEYS.length; k++) if (T < KEYS[k][0]) {
        const [t0, a] = KEYS[k - 1], [t1, b] = KEYS[k], p = seg(T, t0, t1, ease.calm);
        return a.map((v, i) => Math.round(lerp(v, b[i], p)));
      }
      return KEYS[KEYS.length - 1][1];
    };
    const render = T => {
      const b = Math.min(N - 1, Math.floor(T));
      if (b !== was) { was = b; st.dataset.beat = b; beats.forEach(li => li.classList.toggle('bw-on', +li.dataset.b === b)); }
      const out = 1 - seg(T, 6.85, 7.2);   // the whole machine steps back for the curve
      // the pour: each slip sways while you read, then takes its own arc into the roof
      slips.forEach((li, i) => {
        const [hx, hy] = home[i], u = seg(T, ARRIVE[i], ARRIVE[i] + FLY, ease.push), r = +li.style.getPropertyValue('--r').replace('deg', '') || 0;
        const tx = door[0] - hx, ty = door[1] - hy, cx = tx * .15, cy = Math.min(0, ty) - S.h * .22;
        const x = 2 * (1 - u) * u * cx + u * u * tx, y = 2 * (1 - u) * u * cy + u * u * ty;
        const sway = Math.sin(T * 7 + i * 1.7) * 2.5 * (1 - u);
        li.style.left = hx + 'px'; li.style.top = hy + 'px';
        li.style.translate = `calc(-50% + ${x.toFixed(1)}px) calc(-50% + ${y.toFixed(1)}px)`;
        li.style.rotate = (r + sway + (i % 2 ? 1 : -1) * 220 * u * u).toFixed(1) + 'deg';
        li.style.scale = lerp(1, .16, Math.pow(u, 1.4)).toFixed(3);
        li.style.opacity = u < .86 ? 1 : (1 - (u - .86) / .14).toFixed(3);
      });
      // the Warehouse wakes up, gulps each slip, bobs while jobs come home
      let gulp = 0; ARRIVE.forEach(a => { gulp += bump(T - a - FLY, .16) * .05; });
      const wake = seg(T, .3, 1.3);
      wh.style.opacity = (lerp(.3, 1, wake) * out).toFixed(3);
      wh.style.scale = (lerp(.9, 1, wake) + gulp).toFixed(3);
      wh.style.translate = `0 ${(T > 6 && T < 7 ? -5 * Math.abs(Math.sin(Math.PI * (T - 6) * 5)) : 0).toFixed(1)}px`;
      const c = counts(T);
      shelves.forEach((li, i) => {
        if (c[i] === shown[i]) return; shown[i] = c[i];
        const d = $('.bw-dots', li), want = Math.min(c[i], 9);
        $('em', li).textContent = c[i];
        while (d.children.length < want) d.insertAdjacentHTML('beforeend', '<i></i>');
        while (d.children.length > want) d.lastChild.remove();
      });
      // skills slide out of the building, routines stamp on (and step back while jobs ride the loop)
      const dim = out * lerp(1, .22, seg(T, 5.85, 6.15)) ;
      skills.forEach((li, i) => { const u = seg(T, 2.5 + i * .2, 2.95 + i * .2, ease.land); li.style.opacity = (clamp(u * 3) * dim).toFixed(3); li.style.translate = `${lerp(115, 0, u).toFixed(1)}% 0`; });
      routines.forEach((li, i) => { const u = seg(T, 3.5 + i * .2, 3.85 + i * .2, ease.land); li.style.opacity = (clamp(u * 4) * dim).toFixed(3); li.style.translate = '0 0'; li.style.scale = lerp(1.7, 1, u).toFixed(3); });
      // tools fly out along their wires, and the wires grow with them
      const wOn = seg(T, 4.4, 4.55);
      wires.style.opacity = (wOn * out).toFixed(3);
      tools.forEach((li, i) => {
        const u = seg(T, 4.5 + i * .06, 4.9 + i * .06, ease.land), [sx, sy] = spot[i] || [0, 0];
        li.style.opacity = (clamp(u * 3) * out).toFixed(3); li.style.scale = lerp(.4, 1, u).toFixed(3);
        li.style.translate = `calc(-50% + ${((whc[0] - sx) * (1 - u)).toFixed(1)}px) calc(-50% + ${((whc[1] - sy) * (1 - u)).toFixed(1)}px)`;
        const ln = lines[i]; if (ln) { const k = Math.min(1, u); ln.setAttribute('x2', lerp(50, sx / S.w * 100, k).toFixed(2)); ln.setAttribute('y2', lerp(50, sy / S.h * 100, k).toFixed(2)); }
      });
      // every job comes back in, riding the red loop
      const loopOn = seg(T, 5.9, 6.1) * out;
      back.style.opacity = loopOn.toFixed(3);
      jobs.forEach((li, k) => {
        const q = frac((T - 6) * 1.4 + k / 3), p = back.getPointAtLength(q * BACK);
        li.style.left = (p.x / 100 * S.w).toFixed(1) + 'px'; li.style.top = (p.y / 100 * S.h).toFixed(1) + 'px';
        li.style.opacity = (loopOn * clamp(q / .12) * clamp((1 - q) / .15)).toFixed(3);
        li.style.scale = lerp(.6, 1, clamp(q / .12) * clamp((1 - q) / .15)).toFixed(3);
      });
      // so it compounds: the card lands, the curve draws
      const m = seg(T, 6.9, 7.25, ease.land);
      mini.style.opacity = clamp(m * 2).toFixed(3); mini.style.scale = lerp(.9, 1, m).toFixed(3);
      line.style.strokeDashoffset = (LEN * (1 - seg(T, 7.05, 7.85, ease.draw))).toFixed(1);
      foot.style.opacity = (seg(T, 7.4, 7.7) * .85).toFixed(3);
    };
    let q = 0, T = 0;
    const tick = () => {
      q = 0;
      const r = st.getBoundingClientRect(), p = clamp(-r.top / (r.height - innerHeight), 0, .99999);
      T = p * N; render(T);
    };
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
        const tx = $('text', m); tx.setAttribute('x', right ? -12 : 10); tx.setAttribute('y', i === ms.length - 1 ? 28 : i % 2 ? -30 : -12); tx.setAttribute('text-anchor', right ? 'end' : 'start');
        m.classList.toggle('bw-on', W >= w);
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
    const SH = ['Rules', 'Context', 'Receipts', 'Tests'], SKILL = { 3: 'answering the XL question', 6: 'a Diwali email that sounds like you' };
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
    let from = '#ffb000', to = '#ffb000', mode = 'now', when = apps.map(() => 0), lastText = '';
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
