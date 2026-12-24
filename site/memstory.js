/* Brand Memory, round 18: the scroll story. One pinned stage, nine beats.
   Ten things get made each round, the hits go into a jar as notes, the next round reads the jar,
   then the jar starts fixing its own notes (recursive self-improvement) and the curve bends up.
   Scroll position picks the beat; the curve is scrubbed with the scroll. Pretend numbers. */
(function () {
  const box = document.querySelector('.story'); if (!box) return;
  const $ = (s, r = box) => r.querySelector(s), $$ = (s, r = box) => [...r.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const beats = $$('.beats li'), tiles = $$('.things li'), notes = $('.notes'), roundEl = $('.round b');
  const N = beats.length;

  // what each beat shows
  const ROUND = [1, 1, 1, 2, 3, 3, 3, 10, 10];
  const HITS = [-1, 2, 2, 4, 5, 5, 5, 9, 9];      // -1: just made, nothing judged yet
  const JAR = [0, 0, 2, 4, 6, 6, 6, 11, 11];
  // which of the ten things work, per round (fixed, so scrolling back looks the same)
  const PICK = { 1: [3, 7], 2: [0, 3, 6, 7], 3: [0, 2, 3, 6, 7], 10: [0, 1, 2, 3, 4, 6, 7, 8, 9] };
  const NOTE = ['feet sell', 'short lines win', 'mornings beat nights', 'no puns', 'bundles of three', 'gift week', 'mango, not lemon',
    'faces flop', 'one joke max', 'nobody reads size charts', 'green tests well'];
  const FIX = { 3: 'puns flop twice', 7: 'faces flop on ads only', 5: 'gift week = 5 days before' };

  // the curve: what the jar knows after each round (pretend), drawn up to the current round
  const K = [0, 2, 6, 11, 17, 24, 32, 41, 51, 62, 74];
  const X = r => 14 + (r - 1) / 9 * 200, Y = v => 101 - v / 74 * 92;
  const ours = $('.curve .ours'), tip = $('.curve .tip');
  const at = r => { const a = Math.max(1, Math.min(10, r)), i = Math.floor(a), f = a - i; return K[i] + (i < 10 ? (K[i + 1] - K[i]) * f : 0); };
  const draw = r => {
    let d = ''; for (let q = 1; q <= r + 1e-6; q += .1) d += (d ? 'L' : 'M') + X(q).toFixed(1) + ' ' + Y(at(q)).toFixed(1);
    ours.setAttribute('d', d || `M${X(1)} ${Y(2)}`); tip.setAttribute('cx', X(r)); tip.setAttribute('cy', Y(at(r)));
  };

  let shownRound = 0, shownJar = 0, beat = -1;
  const deal = r => { // a fresh round: every thing pops back in, nothing judged
    tiles.forEach(t => { t.classList.remove('won', 'flop'); if (!calm) { t.classList.remove('popin'); void t.offsetWidth; } t.classList.add('popin'); });
    roundEl.textContent = r; shownRound = r;
  };
  const judge = n => { const set = PICK[shownRound] || []; tiles.forEach((t, i) => { const h = n > 0 && set.includes(i); t.classList.toggle('won', h); t.classList.toggle('flop', n > 0 && !h); }); };
  const fill = n => {
    while (shownJar < n) { const li = document.createElement('li'); li.textContent = NOTE[shownJar % NOTE.length]; li.style.setProperty('--r', ((shownJar * 37) % 11 - 5) + 'deg'); li.dataset.i = shownJar; notes.append(li); shownJar++; }
    while (shownJar > n) { notes.lastElementChild.remove(); shownJar--; }
  };
  const fix = on => $$('.notes li').forEach(li => { const f = FIX[li.dataset.i]; if (!f) return; li.classList.toggle('fixed', on); li.textContent = on ? f : NOTE[li.dataset.i]; });

  const show = b => {
    if (b === beat) return; beat = b;
    beats.forEach((l, i) => { l.classList.toggle('on', i === b); l.classList.toggle('gone', i < b); });
    box.dataset.beat = b;
    if (ROUND[b] !== shownRound) deal(ROUND[b]);
    judge(HITS[b]); fill(JAR[b]); fix(b >= 6);
  };

  let ticking = false;
  const tick = () => {
    ticking = false;
    const r = box.getBoundingClientRect(), run = r.height - innerHeight;
    const p = Math.min(1, Math.max(0, -r.top / Math.max(1, run))), f = p * N, b = Math.min(N - 1, Math.floor(f)), sub = f - b;
    show(b);
    // the curve moves with your thumb: round 1 to 3 early, then 3 to 6 while the jar fixes itself, then up to 10
    const rr = b < 3 ? 1 : b === 3 ? 1 + sub : b < 6 ? 2 + Math.min(1, b - 4 + sub) : b === 6 ? 3 + 3 * sub : b === 7 ? 6 + 4 * sub : 10;
    draw(rr);
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(tick); } }, { passive: true });
  addEventListener('resize', tick);
  tick();
})();
