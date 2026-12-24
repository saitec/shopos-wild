/* Brand Memory, round 17: a made-up brand (Mango Sock Co.) you can push through rounds of
   recursive self-improvement, and a small terminal that talks to its memory. Pretend data only. */
(function () {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const nap = ms => new Promise(r => setTimeout(r, calm ? 0 : ms));

  /* ---------- the rulebook: each round rewrites one rule ---------- */
  const RULES = {
    voice: ['Be fun.', 'Be fun. Short lines.', 'Short lines. One joke, never two.', 'Short lines. One joke. Never say "premium".'],
    pics: ['Show the socks.', 'Show socks on feet.', 'Feet, mid-step, outdoors.', 'Feet mid-step, outdoors, morning light.'],
    offer: ['Discount on Fridays.', 'Bundles beat discounts.', 'Bundles of three beat discounts.', 'Bundles of three. No discount after week two.'],
    who: ['Everyone likes socks.', 'Gift buyers, mostly.', 'Gift buyers, the week before a birthday.', 'Gift buyers, five days before a birthday.']
  };
  const KEYS = Object.keys(RULES), NAMES = { voice: 'Voice', pics: 'Pictures', offer: 'Offers', who: 'Who buys' };
  const M = window.MEM = { round: 0, v: { voice: 0, pics: 0, offer: 0, who: 0 } };
  const land = n => 8 + 34 * (1 - Math.pow(.82, n)); // pretend: briefs that land, rising with diminishing returns
  const rule = k => RULES[k][M.v[k]];

  /* ---------- the spiral: one lap a round ---------- */
  const sp = $('.spiral'), svg = sp && $('svg', sp);
  const STOPS = ['Make', 'Ship', 'Watch', 'Learn', 'Rewrite'];
  let laps = 5, theta = 0;
  const pt = (t, L) => { const b = 66 / (L * 2 * Math.PI), r = 28 + b * t, a = t - Math.PI / 2; return [r * Math.cos(a), r * Math.sin(a)]; };
  const path = (t1, L) => { let d = ''; for (let t = 0; t <= t1 + 1e-6; t += .08) { const [x, y] = pt(Math.min(t, t1), L); d += (d ? 'L' : 'M') + x.toFixed(2) + ' ' + y.toFixed(2); } return d || 'M0 -28'; };
  const drawSpiral = () => {
    if (!svg) return;
    $('.track', svg).setAttribute('d', path(laps * 2 * Math.PI, laps));
    $('.done', svg).setAttribute('d', path(theta, laps));
    const [hx, hy] = pt(theta, laps); const h = $('.head', svg); h.setAttribute('cx', hx); h.setAttribute('cy', hy);
    $('.lap b', sp).textContent = M.round;
  };
  if (svg) {
    const g = $('.stops', svg);
    g.innerHTML = STOPS.map((s, i) => { const a = i / STOPS.length * 2 * Math.PI - Math.PI / 2, r = 104; return `<text x="${(r * Math.cos(a)).toFixed(1)}" y="${(r * Math.sin(a)).toFixed(1)}" text-anchor="middle" dominant-baseline="middle">${s}</text>`; }).join('');
    drawSpiral();
  }
  const spin = (to, ms) => new Promise(done => {
    if (calm || !svg) { theta = to; drawSpiral(); return done(); }
    const from = theta, t0 = performance.now();
    const step = now => { const k = Math.min(1, (now - t0) / ms), e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; theta = from + (to - from) * e; drawSpiral(); k < 1 ? requestAnimationFrame(step) : done(); };
    requestAnimationFrame(step);
  });

  /* ---------- the rulebook card ---------- */
  const book = $('.rulebook'), log = book && $('.log', book), bars = book && $('.bars', book);
  const meter = () => {
    if (!book) return; const p = land(M.round);
    $('.meter i', book).style.setProperty('--p', (p / 50).toFixed(3)); $('.meter b', book).textContent = Math.round(p) + '%';
    bars.innerHTML = Array.from({ length: Math.min(M.round, 24) }, (_, i) => `<li style="--h:${(land(M.round - Math.min(M.round, 24) + i + 1) / 50).toFixed(3)}"></li>`).join('');
  };
  const paint = (k, old) => {
    const li = book && $(`li[data-rule="${k}"]`, book); if (!li) return;
    $('.now', li).textContent = rule(k); $('.was', li).textContent = old || ''; $('.v', li).textContent = 'v' + (M.v[k] + 1);
    li.classList.remove('fresh', 'kept'); void li.offsetWidth; li.classList.add(old ? 'fresh' : 'kept');
  };
  let busy = false;
  async function round(fast) {
    M.round++; laps = Math.max(5, M.round + 1);
    const k = KEYS[(M.round - 1) % 4], made = 12 + M.round * 2, hits = Math.max(1, Math.round(made * land(M.round - 1) / 100));
    await spin(M.round * 2 * Math.PI, fast ? 260 : 900);
    let said;
    if (M.v[k] < RULES[k].length - 1) { const old = rule(k); M.v[k]++; paint(k, old); said = `rewrote ${NAMES[k]}`; }
    else { paint(k); said = `checked ${NAMES[k]} again, still true`; }
    meter();
    const line = `Round ${M.round}: made ${made} things, ${hits} worked, ${said}.`;
    if (log) log.textContent = line;
    return line;
  }
  M.run = async n => { if (busy) return []; busy = true; const out = []; try { for (let i = 0; i < n; i++) out.push(await round(n > 1)); } finally { busy = false; } return out; };
  M.reset = () => { M.round = 0; KEYS.forEach(k => { M.v[k] = 0; paint(k); }); laps = 5; theta = 0; drawSpiral(); meter(); if (log) log.textContent = 'Round 0. Nothing learnt yet.'; $$('li', book).forEach(l => l.classList.remove('kept', 'fresh')); };
  if (book) {
    meter();
    $$('.rsi-go button').forEach(b => b.addEventListener('click', () => { const n = +b.dataset.n; n ? M.run(n) : M.reset(); }));
    let shown = false; // the first round plays by itself when you get there
    new IntersectionObserver(es => { if (!shown && es.at(-1).isIntersecting) { shown = true; setTimeout(() => M.round || M.run(1), 600); } }, { threshold: .5 }).observe($('#rsi'));
  }

  /* ---------- the jar ---------- */
  const DOORS = { consumer: '#ff9ec4', strategy: '#a6d2ff', creative: '#fbf14f', performance: '#8fdda3' };
  const SEED = [['consumer', 'Buyers call them "the happy socks".'], ['performance', 'Feet-on-grass photos sold best in May.'], ['creative', 'The pun campaign flopped. Twice.'],
    ['strategy', 'Gift boxes outsell singles in December.'], ['creative', 'Mango yellow, never lemon yellow.'], ['consumer', 'Nobody reads the size chart.']];
  const jar = $('.jar'), pile = jar && $('ul', jar), count = jar && $('h3 b', jar);
  M.slips = [];
  const door = t => /sold|sale|click|ran|flop|roas|ads?\b|convert|bought/i.test(t) ? 'performance' : /customer|buyer|people|they|fans|mum|kids|nobody|everyone/i.test(t) ? 'consumer' : /price|bundle|plan|market|gift|launch|season|stock/i.test(t) ? 'strategy' : 'creative';
  const addSlip = (d, t, quiet) => {
    const s = { d, t }; M.slips.push(s);
    if (pile) { const li = document.createElement('li'); li.textContent = t; li.style.setProperty('--c', DOORS[d]); li.style.setProperty('--r', ((Math.random() * 10 - 5)).toFixed(1) + 'deg'); if (!quiet && !calm) li.classList.add('drop'); s.el = li; pile.prepend(li); count.textContent = M.slips.length; }
    return s;
  };
  const dropSlips = test => { const gone = M.slips.filter(s => test(s.t)); M.slips = M.slips.filter(s => !gone.includes(s)); gone.forEach(s => { if (!s.el) return; if (calm) s.el.remove(); else { s.el.classList.add('out'); setTimeout(() => s.el.remove(), 500); } }); if (count) count.textContent = M.slips.length; return gone; };
  SEED.forEach(([d, t]) => addSlip(d, t, true));

  /* ---------- the terminal ---------- */
  const tb = $('.tbox'); if (!tb) return;
  const out = $('.tout', tb), inp = $('#tcmd'), form = $('.tin', tb);
  let queue = Promise.resolve();
  const print = (text, cls = '') => queue = queue.then(async () => {
    const p = document.createElement('p'); if (cls) p.className = cls; out.append(p);
    if (calm || text.length > 160) p.textContent = text; else for (let i = 0; i <= text.length; i += 2) { p.textContent = text.slice(0, i); out.scrollTop = out.scrollHeight; await nap(9); }
    p.textContent = text; out.scrollTop = out.scrollHeight;
  });
  const words = s => (s.toLowerCase().match(/[a-z0-9]+/g) || []).map(w => w.length > 3 ? w.replace(/(es|s)$/, '') : w);
  const unq = s => s.trim().replace(/^["'“]|["'”]$/g, '').trim();
  const CMDS = {
    help: () => ['ls                 what the memory holds', 'recall <word>      find what it knows about something', 'remember "<thing>"  teach it something', 'forget <word>      take something out. your call', 'brief "<thing>"    write a brief from what it knows', 'rsi [n]            run n rounds of the loop up the page', 'whoami             who you are, to the memory', 'clear              tidy up'],
    ls: () => M.slips.length ? M.slips.map(s => `[${s.d}] ${s.t}`) : ['The shelves are empty. remember something.'],
    recall: a => { const w = words(a); if (!w.length) return ['recall what? try: recall feet']; const hit = M.slips.filter(s => w.some(x => s.t.toLowerCase().includes(x))); const r = KEYS.filter(k => w.some(x => rule(k).toLowerCase().includes(x) || NAMES[k].toLowerCase().includes(x))); return hit.length || r.length ? [...hit.map(s => `memory [${s.d}]: ${s.t}`), ...r.map(k => `rule ${NAMES[k]} (v${M.v[k] + 1}): ${rule(k)}`)] : [`Nothing on "${a.trim()}" yet. That's a gap worth a test.`]; },
    remember: a => { const t = unq(a); if (!t) return ['remember what? try: remember "people hate lemon yellow"']; const s = addSlip(door(t), t); return [`Kept, filed under ${s.d}. ${M.slips.length} things on the shelves.`, 'Next brief reads it.']; },
    forget: a => { const w = words(a); if (!w.length) return ['forget what?']; const g = dropSlips(t => w.some(x => t.toLowerCase().includes(x))); return g.length ? [`Gone: ${g.length} ${g.length > 1 ? 'memories' : 'memory'}. Your brand, your call.`] : ['Nothing matched. Nothing gone.']; },
    brief: a => { const t = unq(a) || 'something new'; const w = words(t); const use = M.slips.filter(s => w.some(x => s.t.toLowerCase().includes(x))).concat(M.slips.slice(-2)).filter((s, i, l) => l.indexOf(s) === i).slice(0, 3);
      return [`BRIEF: ${t}`, `Built from rulebook round ${M.round}:`, ...KEYS.map(k => `  ${NAMES[k]}: ${rule(k)}`), ...(use.length ? ['Pulled from the Warehouse:', ...use.map(s => '  ' + s.t)] : []),
        M.round ? `Briefs like this land about ${Math.round(land(M.round))}% of the time now (pretend).` : 'Round 0, so this brief is a guess. Type rsi, then ask again.']; },
    rsi: async a => { const n = Math.min(20, Math.max(1, parseInt(a) || 1)); const lines = await M.run(n); return lines.length ? [...lines.slice(-5), `Rulebook is on round ${M.round}. Scroll up to watch it.`] : ['Busy spinning. One moment.']; },
    improve: a => CMDS.rsi(a),
    whoami: () => ['A visitor. You can see Mango Sock Co. because it is made up.', "Nobody can see another brand's memory from its own. Not even us without a yes."],
    clear: () => { out.textContent = ''; return []; },
    sudo: () => ['Nice try.'],
    hi: () => ['Hi. Type help.'], hello: () => ['Hi. Type help.']
  };
  const run = async raw => {
    const line = raw.trim(); if (!line) return;
    print('memory> ' + line, 'me');
    const [c, ...rest] = line.split(/\s+/), f = CMDS[c.toLowerCase()];
    const res = f ? await f(rest.join(' ')) : [`"${c}" isn't a thing I know. Type help.`];
    for (const r of res) print(r);
  };
  form.addEventListener('submit', e => { e.preventDefault(); const v = inp.value; inp.value = ''; run(v); });
  $$('.chips button').forEach(b => b.addEventListener('click', () => { run(b.dataset.c); inp.focus({ preventScroll: true }); }));
  const hist = []; let hi = 0;
  inp.addEventListener('keydown', e => {
    if (e.key === 'Enter' && inp.value.trim()) { hist.push(inp.value); hi = hist.length; }
    if (e.key === 'ArrowUp' && hist.length) { e.preventDefault(); hi = Math.max(0, hi - 1); inp.value = hist[hi] || ''; }
    if (e.key === 'ArrowDown' && hist.length) { e.preventDefault(); hi = Math.min(hist.length, hi + 1); inp.value = hist[hi] || ''; }
  });
  let booted = false; // boots like a machine the first time you get there
  new IntersectionObserver(async es => {
    if (booted || !es.at(-1).isIntersecting) return; booted = true;
    for (const p of [7, 38, 71, 100]) { print(`loading memory ${p}%`, 'dim'); await nap(140); }
    print(`mango-sock-co: ${M.slips.length} memories, rulebook round ${M.round}.`);
    print('Type help, or tap a command below.');
  }, { threshold: .4 }).observe($('#talk'));
})();
/* round 18: the "what's it like" cards open on tap */
document.querySelectorAll('.cardz button').forEach(b => b.addEventListener('click', () => b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true')));
