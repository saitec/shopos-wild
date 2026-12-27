/* The Hyperbrand. One number runs the page: p, how far you have come. Everything on the stage is worked out from it, so scrolling back plays it backwards. */
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], calm = matchMedia('(prefers-reduced-motion: reduce)');
  const c01 = t => Math.max(0, Math.min(1, t)), mix = (a, b, t) => a + (b - a) * t, ease = t => t * t * (3 - 2 * t), back = t => 1 + 2.4 * (t - 1) ** 3 + 1.4 * (t - 1) ** 2, seg = (p, a, b) => c01((p - a) / (b - a));
  let sd = 7; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
  const climb = $('#climb'), stage = $('#stage'), world = $('#world'), load = $('#load'), ant = $('#ant'), topbar = $('.top'), inp = $('#brand'), hint = $('#hint');
  const heap = $$('#heap li'), arms = $$('#hands .arm'), ads = $$('#ads .ad'), files = $$('#files li'), heard = $$('#heard li'), snake = $('#snake'), nameEl = $('#name');
  const layers = $$('.sc').map(el => ({ el, n: +el.dataset.n, fr: el.classList.contains('fr'), h2: $('h2', el) || $('.ln', el), card: $(':scope>.card', el) }));
  let W = 0, H = 0, phone = false, U = 0, p = 0, was = -1, beat = 0, keys = false;

  /* ---------- the running order: when each sheet has fully arrived ---------- */
  //            hello pile relay fell memory hands ear  no    loop  huge  doors
  const START = [0, 1.05, 2.95, 5.05, 6.3, 7.7, 9.1, 10.5, 12, 14.2, 15.7], REST = [0, 2.4, 3.1, 5.75, 7, 8.4, 9.6, 10.9, 12.2, 14.9, 16.3], END = 16.7, MOVE = .42, GAP = 1.05, PACE = .74;
  const GROUND = ['yellow', 'pink', 'kraft', 'sky', 'orange', 'lilac', 'green', 'red', 'yellow', 'black', 'sky'];
  const height = p => { let k = START.length - 1; while (k > 0 && p < START[k] - MOVE) k--; return k ? (k - 1 + ease(seg(p, START[k] - MOVE, START[k]))) * GAP : 0; };
  climb.style.height = `calc(100svh*${(END * PACE + 1).toFixed(3)})`;

  /* ---------- where the ant stands: [p, middle across, feet down, width of the ant as a share of the window's height] ---------- */
  const DESK = [[0, .49, .975, .84], [.6, .49, .975, .84], [1.05, .72, .95, .62], [2.45, .72, .95, .62], [2.95, .87, .95, .36], [4.6, .87, .95, .36], [5.05, .7, .93, .74], [5.85, .7, .93, .74], [6.3, .7, .95, .62], [7.25, .7, .95, .62], [7.7, .71, .9, .52], [8.65, .71, .9, .52], [9.1, .73, 1.33, .65], [10.05, .73, 1.33, .65], [10.5, .8, 1.8, .78], [11.55, .8, 1.8, .78], [12, .775, .95, .385], [13.75, .775, .95, .385], [14.2, .5, .955, .2], [15.25, .5, .955, .2], [15.7, .165, .96, .2], [17, .165, .96, .2]];
  const HAND = [[0, .5, .67, .43], [.6, .5, .67, .43], [1.05, .5, .76, .37], [2.45, .5, .76, .37], [2.95, .8, .83, .19], [4.6, .8, .83, .19], [5.05, .5, .74, .43], [5.85, .5, .74, .43], [6.3, .5, .78, .37], [7.25, .5, .78, .37], [7.7, .5, .72, .3], [8.65, .5, .72, .3], [9.1, .5, 1.04, .4], [10.05, .5, 1.04, .4], [10.5, .74, 1.6, .56], [11.55, .74, 1.6, .56], [12, .72, .8, .215], [13.75, .72, .8, .215], [14.2, .5, .7, .15], [15.25, .5, .7, .15], [15.7, .85, .235, .07], [17, .85, .235, .07]];
  const along = (p, i) => { const K = phone ? HAND : DESK; let k = 1; while (k < K.length - 1 && p > K[k][0]) k++; return mix(K[k - 1][i], K[k][i], ease(seg(p, K[k - 1][0], K[k][0]))); };
  const wide = () => phone ? Math.min(1, W / H / .46) : Math.min(1, W / H / 1.5), size = p => along(p, 3) * H * wide();
  const spot = (x, y, at) => { const u = size(at); return [W * along(at, 1) + x * u, H * along(at, 2) - y * u]; }; // a point on the pile, in ant widths from its feet

  function build() {
    W = stage.clientWidth; H = stage.clientHeight; phone = W / H <= 1; U = Math.max(...(phone ? HAND : DESK).map(k => k[3])) * H * wide(); load.style.setProperty('--u', U + 'px'); world.textContent = '';
    const poly = (T, off) => `polygon(${T.map(([x, y]) => `${x.toFixed(2)}% ${(y + off).toFixed(1)}px`).join(',')},100% 100%,0 100%)`, add = (c, css) => { const d = document.createElement('div'); d.className = c; d.style.cssText = css; world.append(d); };
    for (let i = GROUND.length - 1; i >= 0; i--) { sd = i * 97 + 11; const n = phone ? 22 : 54, T = Array.from({ length: n + 1 }, (_, k) => [k / n * 100, rnd() * 34]), y = i * GAP * H, last = i === GROUND.length - 1, h = GAP * H + (last ? H : 52); if (!last) add('lip', `bottom:${y}px;height:${h + 11}px;clip-path:${poly(T, 0)}`); add('band', `--c:var(--g-${GROUND[i]});bottom:${y}px;height:${h}px;${last ? '' : `clip-path:${poly(T, 2)}`}`); }
    // the heap of meetings: five along the bottom, one on top
    sd = 31; let k = 0; const C = ['--yellow', '--paper', '--sky', '--green', '--orange', '--lilac', '--red']; [6, 5, 4, 3, 3, 2, 1].forEach((n, r) => { for (let j = 0; j < n && k < heap.length; j++, k++) { const x = (j - (n - 1) / 2) * .19 + (rnd() - .5) * .05, el = heap[k]; el._x = x; el._y = .6 + r * .082 - Math.abs(x) * .22; el._r = (rnd() - .5) * 26; el._d = rnd(); el.style.setProperty('--c', `var(${C[(k * 3 + r) % C.length]})`); } });
    // tags beside the four drawers, and things people say round the ear
    const put = (els, at, spots) => els.forEach((el, i) => { const [x, y, side] = spots[i], [sx, sy] = spot(x, y, at), w = el.offsetWidth; el._x = Math.max(12, Math.min(W - w - 12, side < 0 ? sx - w : sx)); el._y = sy - el.offsetHeight / 2; el._r = [-3, 2.5, -1.5, 3][i]; });
    const g = phone ? .19 : .21; put(files, 7, [[-g, 1.19, -1], [g, 1.05, 1], [-g, .94, -1], [g, .8, 1]]);
    put(heard, 9.6, phone ? [[-.17, 1.74, -1], [.17, 1.6, 1], [-.17, 1.47, -1], [.2, .72, 1]] : [[-.2, 1.76, -1], [.2, 1.66, 1], [-.22, 1.5, -1], [.3, .66, 1]]);
    crew.size(); names(); draw(true);
  }

  /* ---------- your name, everywhere ---------- */
  const brand = () => inp.value.trim() || 'your brand', pen = document.createElement('canvas').getContext('2d');
  const wideAt100 = t => { pen.font = '700 100px Wiggle'; return pen.measureText(t.toUpperCase()).width || 1; };
  function fitName(el, room, most) { el.style.fontSize = Math.min(most, room / wideAt100(brand()) * 100) + 'px'; }
  function names() {
    const b = brand(); $$('.yb').forEach(e => { e.textContent = b; }); inp.style.setProperty('--sz', Math.min(.082, .335 / wideAt100(b) * 100).toFixed(4));
    ads.forEach(a => { const y = $('.yb', a); if (y) fitName(y, a.clientWidth * .88, H * (phone ? .075 : .105)); });
    // the biggest version: one line, or two if that makes the letters bigger
    const words = b.split(/\s+/), room = W * .93, tall = H * (phone ? .3 : .47); let best = null;
    for (let cut = 1; cut <= words.length; cut++) { const L = [words.slice(0, cut).join(' '), words.slice(cut).join(' ')].filter(Boolean), f = Math.min(tall / L.length / .84, ...L.map(l => room / wideAt100(l) * 100)); if (!best || f > best.f) best = { L, f }; }
    let k = 0; nameEl.textContent = ''; best.L.forEach(l => { const s = document.createElement('span'); [...l].forEach(ch => { const i = document.createElement('i'); i.textContent = ch === ' ' ? '\u00a0' : ch; i.style.setProperty('--k', k++); s.append(i); }); nameEl.append(s); });
    nameEl.style.fontSize = best.f + 'px'; const box = best.f * .84 * best.L.length; nameEl.style.top = Math.max(phone ? 72 : 20, spot(0, 2.16, 14.9)[1] - box - (phone ? 6 : 0)) + 'px';
    if (idea >= 0) showIdea(idea); if (round >= 0) showRound(round, false); print();
  }
  inp.addEventListener('input', () => { hint.classList.add('off'); names(); });
  inp.addEventListener('keydown', e => { if (e.key === 'Enter') inp.blur(); });

  /* ---------- the poster that gets passed along ---------- */
  const DESKS = [['Monday.', 'Somebody has a lovely idea.'], ['Strategy.', '\u201cDo people trust penguins?\u201d'], ['Somebody\u2019s boss.', '\u201cLove it. Say less.\u201d'], ['Legal.', '\u201cWorth what, exactly?\u201d'], ['Friday.', 'Nobody killed it. Everybody passed it along.']]; let desk = -1;

  /* ---------- the person who says no ---------- */
  const IDEAS = [[b => `${b}, the musical.`, 'No.'], [() => 'A mascot with abs.', 'No.'], [b => `${b} for dogs. The dog pays.`, 'No.'], [() => 'Half price, forever.', 'No.'], [() => 'The good one again, but braver.', 'Fine.']]; let idea = -1, ideaBy = 0;
  function showIdea(n) { const el = $('#idea'), fresh = n !== idea; idea = n; $('#ideaSay').textContent = IDEAS[n][0](brand()); $('#ideaStamp').textContent = IDEAS[n][1]; el.classList.toggle('yes', n === 4); if (fresh) { el.classList.remove('new'); void el.offsetWidth; el.classList.add('new'); const st = $('#ideaStamp'); st.style.animation = 'none'; void st.offsetWidth; st.style.animation = ''; } $('#ideaGo').textContent = n === 4 ? 'Start again' : 'Show her another'; }
  $('#ideaGo').addEventListener('click', () => { ideaBy = p; showIdea((idea + 1) % 5); });

  /* ---------- round and round: a pretend shop gets better at posters ---------- */
  const ROUNDS = [['Now open.', 'Nobody stopped.', 'Plain is invisible.'], ['Now on wheels.', 'People stopped. Nobody bought.', 'Wheels make them look.'], ['Open till late.', 'A queue at nine.', 'Late sells it.'], ['Last one. Run.', 'Gone by ten. One small argument.', 'Say when it runs out.'], ['Same time tomorrow?', 'They came back.', 'Regulars like to be asked.']]; let round = -1, roundBy = 0, turn = 0;
  function showRound(n, fresh = n !== round) {
    round = n; const el = $('#shop'), t = $('#shopSay'); el.dataset.v = n; t.textContent = ''; const y = document.createElement('b'); y.className = 'yb'; y.textContent = brand(); t.append(y, ROUNDS[n][0]); fitName(y, el.clientWidth * .82, H * .07); $('#shopHow').textContent = `Round ${n + 1}. ${ROUNDS[n][1]}`; $('#shopGo').textContent = n === 4 ? 'Start again' : 'Go round again';
    const ol = $('#notes'); while (ol.children.length > n + 1) ol.lastChild.remove(); while (ol.children.length < n + 1) { const li = document.createElement('li'); li.textContent = ROUNDS[ol.children.length][2]; ol.append(li); }
    if (fresh) { el.classList.remove('new'); void el.offsetWidth; el.classList.add('new'); }
  }
  $('#shopGo').addEventListener('click', () => { roundBy = p; hop = performance.now(); showRound((round + 1) % 5); });

  /* ---------- small things you can press ---------- */
  let hop = 0, extra = 0; ant.addEventListener('click', () => { hop = performance.now(); });
  $('#more').addEventListener('click', () => { extra++; hop = 0; squash = 1; heap.forEach(h => { h._kick = performance.now(); }); });
  let many = 0; const CREW = [[10, 'Ten agents.'], [60, 'Sixty agents.'], [160, 'Quite a few agents.'], [320, 'Somebody feed them.']];
  $('#crewMore').addEventListener('click', () => { many = (many + 1) % CREW.length; $('#crewSay').textContent = CREW[many][1]; $('#crewMore').textContent = many === 3 ? 'Send some home' : 'Add more agents'; });
  let squash = 0; stage.addEventListener('click', () => { was = -1; }); // with motion off nothing redraws by itself

  /* ---------- the crowd: small animals in outfits, drawn from one sheet ---------- */
  const sheet = new Image(), crew = { A: [], on: false,
    size() { const d = Math.min(2, devicePixelRatio || 1), c = $('#swarm'); c.width = W * d; c.height = H * d; this.d = d; if (!this.A.length) { sd = 5; this.A = Array.from({ length: 320 }, (_, i) => ({ s: i % 36, u: rnd(), r: i % 4, v: .5 + rnd() * .8, w: rnd() * 6.283, i })).sort((a, b) => a.r - b.r); } },
    frame() {
      const a = p > 7.55 && p < 9.05, w = p > 14 && p < 15.65, show = a || w, c = $('#swarm'); if (show !== this.on) { this.on = show; c.style.visibility = show ? 'visible' : 'hidden'; } if (!show || !sheet.naturalWidth) return;
      const g = c.getContext('2d'), d = this.d, S = phone ? 34 : Math.max(38, H * .07), up = height(p), dy = (up - (a ? 5 : 9) * GAP) * H, x0 = a && !phone ? W * .4 : -S, span = W + S - x0, t = calm.matches ? 0 : performance.now() / 1000, floor0 = a ? (phone ? $('#grow .card').offsetTop - 4 : H * .985) : phone ? H * .77 : H * .99, n = a ? CREW[many][0] : phone ? 90 : 170, rise = 1 - back(a ? seg(p, 7.75, 8.1) : seg(p, 14.3, 14.6));
      g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, W, H); for (const o of this.A) { if (o.i >= n) continue; const x = x0 + ((o.u + (a ? t * .035 * o.v : 0)) % 1) * span, hopY = Math.abs(Math.sin(t * (a ? 9 : 6.5) * o.v + o.w)) * S * (a ? .14 : .5); g.drawImage(sheet, o.s * 140, 0, 140, 140, x - S / 2, floor0 - (3 - o.r) * S * .3 - S - hopY + dy + rise * H * .3, S, S); }
    } };

  /* ---------- one frame ---------- */
  const FAN = [-78, 78, -46, 46, -104, 104, -128, 128], show = (el, on) => { if (el._on !== on) { el._on = on; el.style.visibility = on ? 'visible' : 'hidden'; } };
  function drop(el, a, b) { const t = calm.matches ? +(p >= a) : seg(p, a, b); show(el, t > 0); if (!t) return 0; const f = Math.min(1, t / .7), land = t > .7 ? Math.sin((t - .7) / .3 * Math.PI) * .1 : 0; el.style.transform = `translate3d(0,${(-(1 - f * f) * U * 2.6).toFixed(1)}px,0) rotate(${((1 - f) * 14).toFixed(1)}deg) scale(${(1 + land * .6).toFixed(3)},${(1 - land).toFixed(3)})`; return land; }
  function draw(force) {
    const now = performance.now(), b = calm.matches ? 0 : now / 83 | 0; if (!force && Math.abs(p - was) < .0004 && b === beat) return; beat = b; was = p; const up = height(p);
    world.style.transform = `translate3d(0,${(up * H).toFixed(1)}px,0)`;
    layers.forEach(s => {
      const d = up - s.n * GAP, vis = Math.abs(d) < 1.02; if (vis !== s.vis || keys) { s.vis = vis; s.el.style.visibility = vis || keys ? 'visible' : 'hidden'; } if (vis || keys) s.el.style.transform = `translate3d(0,${(d * H).toFixed(1)}px,0)`;
      if (s.fr) { const o = d > 0 ? 1 - (phone ? seg(d, .05, .17) : seg(d, .16, .36)) : 1; if (o !== s.o) { s.o = o; if (s.h2) s.h2.style.opacity = o; if (s.card) s.card.style.opacity = o < 1 ? o : ''; } }
      const on = d > -.5 && d < .62; if (on !== s.on) { s.on = on; s.el.classList.toggle('on', on); }
    });
    const night = p > START[9] - .05 && p < START[10] - .05; topbar.classList.toggle('night', night); topbar.classList.toggle('up', p > .5); hint.classList.toggle('off', p > .5 || !!inp.value);

    // meetings land on the ant one at a time, and one day they all slide off
    let n = 0; const off = p > 4.95; heap.forEach((el, i) => {
      const a = 1.12 + i * .052, t = calm.matches ? +(p >= 1.05) : seg(p, a, a + .1), f = calm.matches ? +(p >= START[3] - MOVE) : seg(p, 4.98 + el._d * .22, 5.3 + el._d * .22); if (t >= 1) n++; show(el, t > 0 && f < 1); if (!el._on) return;
      const kick = el._kick && !calm.matches ? Math.sin(c01((now - el._kick) / 320) * Math.PI) * .03 * (el._y * 2) : 0, side = el._x < 0 ? -1 : 1, x = el._x + side * f * (.5 + el._d * .7), y = el._y - squash * .03 + kick + (1 - t * t) * 1.7 + Math.sin(f * 2.4) * .22 - f * f * 1.5;
      el.style.transform = `translate3d(${(x * U).toFixed(1)}px,${(-y * U).toFixed(1)}px,0) rotate(${(el._r + (1 - t) * 40 * side + f * 200 * side).toFixed(1)}deg)`;
    });
    const met = $('#met'), shown = n + extra; if (met._n !== shown) { met._n = shown; met.textContent = shown; }

    // the four things worth carrying
    const l1 = drop($('#cab'), 6.28, 6.55), l2 = drop($('#ear'), 9.08, 9.34), l3 = drop($('#mum'), 10.48, 10.74);
    arms.forEach((el, i) => { const a = 7.68 + (i >> 1) * .1, t = calm.matches ? +(p >= START[5]) : seg(p, a, a + .18), g = back(t), s = i % 2 ? 1 : -1; show(el, t > 0); if (!t) return; const wob = calm.matches ? 0 : Math.sin(b * .45 + i * 1.7) * 2.4; el.style.transform = `translateX(${(s * U * .1).toFixed(1)}px) rotate(${(FAN[i] * mix(.4, 1, g) + wob).toFixed(1)}deg) scale(${mix(.6, 1, t).toFixed(3)},${mix(.05, 1, g).toFixed(3)})`; });
    const tag = (el, i, a, into, near) => { const t = calm.matches ? +(p >= a - .3) : back(seg(p, a + i * .1, a + i * .1 + .12)), f = into && !calm.matches ? ease(seg(p, into + i * .05, into + i * .05 + .16)) : 0; show(el, near && t > 0 && f < 1); if (!el._on) return; const [cx, cy] = f ? spot(0, 1.0, p) : [0, 0]; el.style.transform = `translate3d(${mix(el._x, cx - el.offsetWidth / 2, f).toFixed(1)}px,${mix(el._y, cy, f).toFixed(1)}px,0) rotate(${el._r}deg) scale(${(t * (1 - f * .8)).toFixed(3)})`; };
    files.forEach((el, i) => tag(el, i, 6.58, 7.12, s0(4))); heard.forEach((el, i) => tag(el, i, 9.3, 9.82, s0(6)));

    // the ant itself: it sags under meetings and springs up when they go
    const weight = off ? 0 : Math.min(1, n / 24), h = hop && !calm.matches ? c01((now - hop) / 420) : 1, spring = calm.matches ? 0 : Math.sin(seg(p, 5.12, 5.42) * Math.PI) * .16; squash *= .86; if (squash < .01) squash = 0;
    const flat = weight * .13 + l1 + l2 + l3 + squash * .08, sway = calm.matches ? 0 : Math.sin(b * .5) * .35, u = size(p);
    ant.style.transform = `scale(${(1 + flat * .35).toFixed(3)},${(1 - flat).toFixed(3)})`; load.style.setProperty('--sag', flat);
    const lift = (Math.sin(h * Math.PI) * .12 + spring) * u, x = W * along(p, 1), y = H * along(p, 2) - lift;
    load.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) rotate(${(sway + weight * Math.sin(b * .9) * (calm.matches ? 0 : .5)).toFixed(2)}deg) scale(${(u / U).toFixed(4)})`; $('.sign').style.translate = `0 ${(flat * .4 * U).toFixed(1)}px`;

    // the poster, desk by desk
    const at = Math.min(4, Math.floor(Math.max(0, p - 2.95) / .34)); ads.forEach((el, i) => { const t = i === 0 ? 1 : calm.matches ? +(at >= i) : ease(seg(p, 2.95 + i * .34 - .1, 2.95 + i * .34 + .04)); show(el, t > 0 && s0(2)); if (el._on) el.style.transform = `translate3d(${((1 - t) * W * .7).toFixed(1)}px,0,0) rotate(${([-2.5, 1.8, -1.2, 2.2, -1.6][i] + (1 - t) * 16).toFixed(1)}deg)`; });
    if (at !== desk) { desk = at; const el = $('#desk'); el.textContent = ''; const q = document.createElement('b'); q.textContent = DESKS[at][1]; el.append(DESKS[at][0], q); }

    if (p > 10 && p < 12) { const k = Math.min(4, Math.floor(seg(p, 10.7, 11.5) * 5)); if (idea < 0 || !ideaBy && k !== idea) showIdea(k); if (ideaBy && Math.abs(p - ideaBy) > .16) ideaBy = 0; }
    if (p > 11.5 && p < 14.2) { const k = Math.min(4, Math.floor(seg(p, 12.05, 13.6) * 5)); if (round < 0 || !roundBy && k !== round) showRound(k); if (roundBy && Math.abs(p - roundBy) > .2) roundBy = 0; }
    snake.classList.toggle('in', p > 11.95 && p < 13.85); const goal = Math.max(0, round) * 72 + (p > 12 && p < 13.8 ? (p - 12) * 60 : 0); turn = calm.matches ? 0 : turn + (goal - turn) * .2; snake.firstElementChild.style.transform = `rotate(${turn.toFixed(1)}deg)`;
    nameEl.classList.toggle('in', p > 14.12 && p < 15.35); crew.frame();
  }
  const s0 = n => Math.abs(height(p) - n * GAP) < 1.02;

  /* ---------- a poster to keep ---------- */
  function print() {
    const c = $('#print'), g = c.getContext('2d'), im = s => $(s + ' img'), bits = [im('#ant'), im('#cab'), im('#ear'), im('#mum'), ...arms.map(a => $('img', a))]; if (bits.some(i => !i.naturalWidth)) return;
    g.fillStyle = '#ffd21f'; g.fillRect(0, 0, 1080, 1350); const u = 440, cx = 540, fy = 1268, D = (i, l, b, w) => { const h = w * i.naturalHeight / i.naturalWidth; g.drawImage(i, cx + l * u, fy - b * u - h * u, w * u, h * u); };
    arms.forEach((a, i) => { const m = $('img', a), h = .56 * u, w = h * m.naturalWidth / m.naturalHeight; g.save(); g.translate(cx + (i % 2 ? 1 : -1) * u * .1, fy - .98 * u); g.rotate(FAN[i] * Math.PI / 180); g.drawImage(m, -w / 2, -h, w, h); g.restore(); });
    D(bits[1], -.15, .615, .3); D(bits[2], -.13, 1.3, .26); D(bits[3], -.21, 1.77, .36); D(bits[0], -.505, 0, 1);
    const b = brand().toUpperCase(), F = (t, room, most) => { let f = most; do { g.font = `700 ${f}px Wiggle`; f -= 2; } while (g.measureText(t).width > room && f > 8); return f; }; g.textAlign = 'center'; g.save(); g.translate(cx, fy - .41 * u); g.rotate(-.05); g.fillStyle = '#ff5a3c'; g.fillRect(-.2 * u, -.065 * u, .4 * u, .13 * u); g.fillStyle = '#fffdf8'; g.fillRect(-.19 * u, -.055 * u, .38 * u, .11 * u); g.fillStyle = '#14110f'; const f = F(b, .33 * u, 34); g.fillText(b, 0, f * .36); g.restore();
    g.fillStyle = '#14110f'; const f2 = F(b, 960, 270); g.fillText(b, 540, 60 + f2 * .72); g.font = '30px Bright'; g.textAlign = 'right'; g.fillText('shopos.ai', 1022, 1312); g.textAlign = 'left'; g.fillText('Small team. Huge brand.', 58, 1312);
  }
  $('#home').addEventListener('click', () => { print(); $('#print').toBlob(async b => { const f = new File([b], `${brand().toLowerCase().replace(/[^a-z0-9]+/g, '-')}-hyperbrand.png`, { type: 'image/png' }), bt = $('#home'); try { if (matchMedia('(pointer:coarse)').matches && navigator.canShare?.({ files: [f] })) { await navigator.share({ files: [f] }); return; } } catch { return; } const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = f.name; a.click(); bt.textContent = 'It\u2019s in your downloads'; setTimeout(() => { bt.textContent = 'Take my ant home'; URL.revokeObjectURL(a.href); }, 4000); }); });

  /* ---------- run ---------- */
  let auto = false, dir = 1, still = 0, sy = -1, held = false, done = false; const goTo = at => { auto = true; scrollTo({ top: climb.offsetTop + at * PACE * H, behavior: calm.matches ? 'auto' : 'smooth' }); };
  $('#go').addEventListener('click', e => { e.preventDefault(); goTo(REST[1]); });
  stage.addEventListener('focusin', e => { stage.scrollTop = 0; const s = layers.find(s => s.el.contains(e.target)); if (keys && s && Math.abs(height(p) - s.n * GAP) > .2) goTo(REST[s.n]); }); stage.addEventListener('scroll', () => { stage.scrollTop = stage.scrollLeft = 0; });
  addEventListener('keydown', e => { if (e.key === 'Tab' && !keys) { keys = true; draw(true); } });
  addEventListener('touchstart', () => { held = true; }, { passive: true }); for (const e of ['touchend', 'touchcancel']) addEventListener(e, () => { held = false; still = performance.now(); }, { passive: true }); for (const e of ['wheel', 'touchmove', 'keydown', 'pointerdown']) addEventListener(e, () => { done = auto = false; still = performance.now(); }, { passive: true });
  // stopped half way through a tear? Finish it, in the direction you were going
  function settle(now) { if (scrollY !== sy) { if (!auto && sy >= 0) { done = false; dir = scrollY > sy ? 1 : -1; } sy = scrollY; still = now; return; } if (auto && now - still > 200) auto = false; if (done || held || keys || calm.matches || now - still < 300) return; const k = START.findIndex((s, i) => i && p > s - MOVE + .03 && p < s - .03); if (k < 1) return; done = true; goTo(dir > 0 ? START[k] + .04 : START[k] - MOVE - .02); }
  let vis = true, q = 0, last = 0, ly = 0, rose = 0; new IntersectionObserver(es => { vis = es[0].isIntersecting; }).observe(climb); const io = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('on', e.isIntersecting)), { threshold: .12 }); io.observe($('#yours'));
  addEventListener('scroll', () => { const y = scrollY; if (Math.abs(y - ly) > 24) { rose = y < ly && !auto ? rose + ly - y : 0; topbar.classList.toggle('back', rose > 120 && y > innerHeight); ly = y; } }, { passive: true });
  function loop(now) { const dt = Math.min(.05, (now - last) / 1000 || .016); last = now; if (vis) { const goal = (scrollY - climb.offsetTop) / H / PACE; q = calm.matches || Math.abs(goal - q) > 2.5 ? goal : q + (goal - q) * (1 - Math.exp(-dt * 12)); if (Math.abs(goal - q) < .0006) q = goal; p = Math.max(0, Math.min(END + .3, q)); if (calm.matches) { const k = START.findIndex((s, i) => i && p >= s - MOVE && p < s); if (k > 0) p = START[k]; } draw(); settle(now); } topbar.classList.toggle('down', !vis || scrollY > climb.offsetTop + climb.offsetHeight - H + 30); requestAnimationFrame(loop); }
  let rw = 0, rh = 0; addEventListener('resize', () => { if (innerWidth === rw && (phone || innerHeight === rh)) return; const at = p, inside = vis; rw = innerWidth; rh = innerHeight; build(); if (inside) scrollTo(0, climb.offsetTop + at * PACE * H); });
  $$('#load img').forEach(i => { i.loading = 'eager'; if (!i.complete) i.addEventListener('load', print); }); sheet.onload = () => { was = -1; }; setTimeout(() => { sheet.src = 'img/crew.webp'; $$('#stage img[loading=lazy]').forEach(i => { i.loading = 'eager'; }); }, 200);
  rw = innerWidth; rh = innerHeight; build(); (document.fonts?.ready || Promise.resolve()).then(() => { build(); requestAnimationFrame(loop); });
  window.HY = { get p() { return p; }, REST, goTo };
})();
