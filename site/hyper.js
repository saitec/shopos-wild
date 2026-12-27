/* The Hyperbrand. Each level is a long strip that slides sideways while you scroll. Everything is worked out from how far along you are, so scrolling back plays it backwards. */
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], calm = matchMedia('(prefers-reduced-motion: reduce)');
  const c01 = t => Math.max(0, Math.min(1, t)), mix = (a, b, t) => a + (b - a) * t, ease = t => t * t * (3 - 2 * t), seg = (p, a, b) => c01((p - a) / (b - a)), read = id => JSON.parse($(id).textContent);
  const inp = $('#brand'), in2 = $('#b2'), hud = $('#hud'), topbar = $('.top'); let W = 0, H = 0, S = 0, phone = false, catX = 0;

  /* ---------- the levels. n: how many steps of ground go by. size: [step, height of the cat as a share of the window] ---------- */
  const SPEC = {
    start: { n: 8.6, size: [[0, .17]], grow: [4.35, .5] },
    lev1: { n: 10.15, size: [[0, .19]] },
    lev2: { n: 6.6, size: [[0, .2]] },
    lev3: { n: 8.5, size: [[0, .17]] },
    lev4: { n: 7.5 }, lev5: { n: 7.55, size: [[0, .3]] }, lev6: { n: 5.1, size: [[0, .36]] }, lev7: { n: 4 }, lev8: { n: 2.75, hand: 3.1, size: [[0, .42]] },
  }, FLOOR = .843, RATIO = 764 / 616;
  const melt = $('#melt'), MSG = 'MAKE THEM LAUGH';
  const levels = $$('.lev').map(el => { const id = el.id, s = SPEC[id]; return { id, el, s, n: +el.dataset.n, n0: s.n, pin: $('.pin', el), strip: $('.strip', el), cat: $('.pin>.cat', el), c: -1, near: false, hits: $$('.coin,.box,.power', el).map(e => ({ e, x: +e.dataset.x, kind: e.classList.contains('coin') ? 'coin' : e.classList.contains('box') ? 'box' : 'power', got: false })) }; });
  const by = Object.fromEntries(levels.map(l => [l.id, l]));
  // put each picture down once its place on the strip is known
  function build() {
    W = document.documentElement.clientWidth; H = innerHeight; phone = W / H <= 1; S = phone ? W * .92 : Math.min(W * .5, H * .98); catX = W * (phone ? .25 : .27); document.body.style.setProperty('--S', S + 'px');
    levels.forEach(l => { l.s.n = phone && l.s.hand ? l.s.hand : l.n0; l.pace = l.id === 'lev4' || l.id === 'lev7' ? H * .55 : S * (phone ? 1 : .74); l.el.style.height = l.s.n * l.pace + H + 'px'; l.c = -1; }); const d = $('.dog'), im = $('img', d); by.lev2.dog = { x: +d.dataset.x, w: im.offsetWidth / S, h: im.offsetHeight / H };
    names(); ladder(); melt.style.fontSize = Math.min(150, $('.melt').offsetWidth * .97 / em(MSG)) + 'px'; requestAnimationFrame(tick);
  }

  /* ---------- the cat ---------- */
  let flip = 1;
  function pose(el, h, x, y, dist, still, lean = 0) { // h height in px, x middle, y feet
    const f = still ? 3 : ((Math.floor(dist / (h * .42)) % 4) + 4) % 4; if (el._f !== f) { el.classList.remove('f0', 'f1', 'f2', 'f3'); el.classList.add('f' + f); el._f = f; } const w = h * RATIO; if (el._w !== w) { el._w = w; el.style.setProperty('--cw', w.toFixed(1) + 'px'); }
    el.style.transform = `translate3d(${(x - w / 2).toFixed(1)}px,${(y - h).toFixed(1)}px,0) rotate(${lean.toFixed(1)}deg) scaleX(${flip})`;
  }
  const FLICK = [0, .35, 0, .7, .3, 1]; // it grows the way they do in games: big, small, big
  function run(l, c, still) {
    const s = l.s, at = c + catX / S; let h = s.size[0][1], x = catX, y = FLOOR, lean = 0, hide = false;
    if (s.grow) { const g = seg(at, s.grow[0], s.grow[0] + .5), k = calm.matches ? +(g > 0) : g >= 1 ? 1 : g > 0 ? FLICK[Math.floor(g * 6)] : 0; h = mix(h, s.grow[1], k); x = mix(catX, phone ? W * .5 : W * .36, ease(g)); }
    if (l.id === 'lev3') { const got = l.hits.filter(o => at >= o.x); h += got.length * .036; const last = got[got.length - 1]; if (last && !calm.matches) { const t = seg(at, last.x, last.x + .3); if (t < 1) h -= .036 * (1 - FLICK[Math.floor(t * 6)]); } }
    const max = W * (phone ? .92 : .6) / RATIO / H; if (phone && h > .24) h = .24 + (h - .24) * .5; h = Math.min(h, max); if (l.id !== 'lev8') x = Math.max(x, h * H * RATIO * .46);
    // hop up to every cardboard box
    if (!calm.matches) l.hits.forEach(o => { if (o.kind === 'box') { const t = Math.abs(at - o.x) / .34; if (t < 1) { const top = .505, need = Math.max(0, FLOOR - h * .93 - top); y -= need * (1 - t * t); lean = (at - o.x) * 26; } } });
    if (l.dog) { // along the dog's back, over its head and down again
      const d = l.dog, a = d.x + .02, b = d.x + d.w * .8, up = .854 - d.h * .625, over = .854 - d.h * 1.0, e = d.x + d.w; if (calm.matches) { if (at > a && at < e) y = up; } else if (at > a - .35 && at < a + .12) { const t = seg(at, a - .35, a + .12); y = mix(FLOOR, up, ease(t)) - Math.sin(t * Math.PI) * .1; lean = mix(-16, 0, t); } else if (at >= a + .12 && at < b) y = up; else if (at >= b && at < e + .3) { const t = seg(at, b, e + .3), tip = .36; y = t < tip ? mix(up, over, Math.sin(t / tip * Math.PI / 2)) : mix(over, FLOOR, ((t - tip) / (1 - tip)) ** 2); lean = mix(-18, 22, t); }
      $$('.brief', l.el).forEach((b, i) => b.classList.toggle('on', at > d.x + d.w * (.13 + i * .134) - .06));
    }
    if (l.id === 'lev5') { const dot = $('#dot'), t = at * 2.3, dx = Math.min(W * .94, x + h * H * .95 + Math.sin(t * 1.3) * S * .1), dy = FLOOR - .1 - Math.abs(Math.sin(t)) * .26 - seg(at, 4.6, 5.6) * .1; const gone = at > 7.3; dot.style.transform = `translate3d(${dx.toFixed(1)}px,${(dy * H).toFixed(1)}px,0)`; dot.style.visibility = gone ? 'hidden' : 'visible'; if (!calm.matches && !gone) { y -= Math.abs(Math.sin(t - .35)) * .13; lean = -Math.cos(t - .35) * 9 * Math.sign(Math.sin(t - .35)); } hide = at > 7.85; }
    if (l.id === 'lev6') $$('.tick', l.el).forEach(k => { const sp = +getComputedStyle(k).getPropertyValue('--sp'), a = (at - +k.dataset.x + 2) * sp; $('.mn', k).style.transform = `rotate(${a.toFixed(1)}deg)`; $('.hr', k).style.transform = `rotate(${(a / 12 + 40).toFixed(1)}deg)`; });
    if (l.id === 'lev8') { const t = seg(at, 2.6, 3.05), px = (+$('.pole').dataset.x - c) * S; if (t > 0) { x = mix(catX, px - h * H * .3, ease(t)); y = FLOOR - (calm.matches ? 0 : Math.sin(Math.min(1, t) * Math.PI) * .22); lean = calm.matches ? 0 : Math.sin(t * Math.PI * 2) * -9; } const up = ease(seg(at, 2.75, 3.2)); $('#flag').style.transform = `translate3d(0,${((1 - up) * (phone ? 30 : 34)).toFixed(2)}svh,0)`; }
    l.cat.style.visibility = hide ? 'hidden' : 'visible'; pose(l.cat, h * H, x, y * H, at * S, still, lean);
    let ch = false; l.hits.forEach(o => { const g = at >= o.x - (o.kind === 'box' ? .02 : .1); if (g !== o.got) { o.got = g; ch = true; o.e.classList.toggle(o.kind === 'box' ? 'hit' : 'got', g); } }); if (ch) score();
  }

  /* ---------- round and round ---------- */
  const LAP = read('#lapD'), wheel = $('#wheel'), wcat = $('.cat', wheel), spin = $('.spin', wheel), rim = $$('#wheel li'); let stop = -1;
  function turn(c, still) {
    const k = Math.min(14, Math.floor(c * 2)), i = k % 5, lap = Math.floor(k / 5) + 1, D = wheel.offsetWidth, h = D * [.3, .4, .5][lap - 1]; if (k !== stop) { stop = k; rim.forEach((r, j) => r.classList.toggle('on', j === i)); const b = document.createElement('b'); b.textContent = rim[i].textContent[0] + rim[i].textContent.slice(1).toLowerCase() + '. '; $('#lapSay').replaceChildren(b, LAP[i]); $('#lapN').textContent = lap; $('#lapK').textContent = Math.floor((k + 1) / 5); }
    const a = calm.matches ? 0 : c * 144; spin.style.transform = `rotate(${(-a).toFixed(1)}deg)`; pose(wcat, h, h * RATIO / 2, h, c * D * 1.2, still); wcat.style.transform = `scaleX(${flip})`;
  }

  /* ---------- the water comes up ---------- */
  const sea = $('#sea'), sink = $$('.sk li');
  function flood(c) { const t = calm.matches ? Math.round(c / 4 * 3) / 3 : seg(c, .3, 3.4), low = H * .93, box = $('.sk').getBoundingClientRect(), pin = by.lev7.pin.getBoundingClientRect(), high = box.top - pin.top - 14, y = mix(low, high, t); sea.style.transform = `translate3d(0,${(y - H).toFixed(1)}px,0)`; sink.forEach(li => { const under = li.offsetTop + li.offsetParent.offsetTop + li.offsetHeight * .3 > y; li.style.rotate = under ? '9deg' : ''; }); $('#tide').textContent = t > .97 ? 'Drain it' : 'Release a new model'; }
  $('#tide').addEventListener('click', () => { const l = by.lev7, t = seg(l.c, .3, 3.4); jump(l, t > .97 ? .1 : Math.min(3.9, .3 + 3.1 * (Math.floor(t * 3 + .05) + 1) / 3 + .02)); });

  /* ---------- score ---------- */
  const slots = $$('.slots i'); let onLevel = 0;
  function score() { let n = 0, pw = 0; levels.forEach(l => { const past = l.el.getBoundingClientRect().bottom < H; l.hits.forEach(o => { if (o.got || past) o.kind === 'power' ? pw++ : n++; }); }); $('#purse').textContent = n; slots.forEach((s, i) => s.classList.toggle('on', i < pw)); }

  /* ---------- one frame ---------- */
  const goal = l => c01((scrollY - l.top) / Math.max(1, l.el.offsetHeight - H)) * l.s.n; let last = 0, moved = 0, ly = -1;
  const place = () => levels.forEach(l => { l.top = l.el.getBoundingClientRect().top + scrollY; });
  function tick(now = 0, all) {
    let live = null; levels.forEach(l => { const r = l.el.getBoundingClientRect(); l.top = r.top + scrollY; if (r.top > H || r.bottom < 0) { if (!all && l.c >= 0) { const end = r.bottom < 0 ? l.s.n : 0; if (l.c !== end) { l.c = l.q = end; frame(l, end, true); } return; } if (!all) return; } if (r.top < H * .55 && r.bottom > H * .55) live = l;
      const g = goal(l); l.q = calm.matches || l.q == null || Math.abs(g - l.q) > 2 ? g : l.q + (g - l.q) * .24; if (Math.abs(g - l.q) < .0015) l.q = g; const c = !calm.matches ? l.q : l.q > l.s.n - .3 ? l.s.n : Math.round(l.q * 2) / 2, still = calm.matches || (now - moved > 130 && Math.abs(g - l.q) < .004); if (Math.abs(c - l.c) > .002 && l.c >= 0) flip = c < l.c - .003 ? -1 : c > l.c + .003 ? 1 : flip; if (c === l.c && still === l.still && !all) return; l.c = c; l.still = still; frame(l, c, still); });
    if (live !== tick.live) { tick.live = live; gone(); hud.classList.toggle('off', !live); if (live) $('#hudN').textContent = live.n ? 'Level ' + live.n : 'Start'; score(); } const dark = live && live.id === 'lev5'; topbar.style.setProperty('--now', dark ? 'var(--paper)' : ''); if (dark !== tick.dark) { tick.dark = dark; topbar.classList.toggle('night', !!dark); }
  }
  function frame(l, c, still) { l.strip.style.transform = `translate3d(${(-c * S).toFixed(1)}px,0,0)`; if (l.cat) run(l, c, still); else if (l.id === 'lev4') turn(c, still); else flood(c); }
  function loop(now) { if (scrollY !== ly) { ly = scrollY; moved = now; } tick(now); requestAnimationFrame(loop); }
  function jump(l, c) { scrollTo({ top: l.el.getBoundingClientRect().top + scrollY + c / l.s.n * (l.el.offsetHeight - H), behavior: calm.matches ? 'auto' : 'smooth' }); }
  $('#go').addEventListener('click', () => jump(by.start, 3));
  $$('.pin').forEach(p => p.addEventListener('scroll', () => { p.scrollLeft = p.scrollTop = 0; }));
  function gone() { topbar.classList.toggle('gone', !tick.live && scrollY > 40); }
  let was = 0; addEventListener('scroll', () => { const y = scrollY; if (Math.abs(y - was) > 12) { topbar.classList.toggle('up', y > was && y > H * .3); was = y; gone(); } if (y < 40) topbar.classList.remove('up'); }, { passive: true });

  /* ---------- things to pull and press in the chapters ---------- */
  melt.textContent = ''; [...MSG].forEach(ch => { const i = document.createElement('i'); i.textContent = ch === ' ' ? '\u00a0' : ch; i.style.cssText = 'display:inline-block;font-style:normal;transition:transform .3s,opacity .3s'; melt.append(i); });
  const ORDER = [6, 2, 12, 9, 0, 14, 4, 10, 7, 1, 13, 5, 11, 3, 8], desks = $('#desks');
  function pass() { const n = +desks.value, k = .9 ** n, left = Math.round(MSG.length * k), pc = Math.round(k * 100); [...melt.children].forEach((e, i) => { const gone = ORDER.indexOf(i) >= left; e.style.opacity = gone ? 0 : 1; e.style.transform = gone ? 'translateY(.7em) rotate(24deg)' : ''; }); $('#deskOut').textContent = pc + '%'; $('#deskSay').textContent = `is left after ${n} ${n === 1 ? 'desk' : 'desks'}. ${n === 1 ? 'Nearly the idea you had.' : n < 5 ? 'You can still tell what it was.' : n < 9 ? 'About half the idea has gone, and everybody did a good job.' : n < 15 ? 'It is a different idea now. It has a logo on it.' : 'It says 10% off.'}`; } desks.addEventListener('input', pass); pass();

  const RH = [4, 12, 52, 250], svg = $('#curve'), NS = 'http://www.w3.org/2000/svg', picks = $$('#turns button');
  function rhythm(n) { svg.textContent = ''; const top = 1.01 ** 250, X = t => 14 + t * 770, Y = v => 350 - (v - 1) / (top - 1) * 310, add = (tag, a, t) => { const e = document.createElementNS(NS, tag); for (const k in a) e.setAttribute(k, a[k]); if (t) e.textContent = t; svg.append(e); }; const line = m => 'M' + Array.from({ length: 61 }, (_, i) => `${X(i / 60).toFixed(1)} ${Y(1.01 ** (m * i / 60)).toFixed(1)}`).join(' L'); RH.forEach(m => add('path', { d: line(m) })); add('path', { d: line(n), class: 'me' }); add('text', { x: 14, y: 377 }, 'January'); add('text', { x: 784, y: 377, 'text-anchor': 'end' }, 'December'); const v = 1.01 ** n; add('text', { x: 798, y: Math.min(346, Y(v) + 8) }, v < 2 ? '+' + Math.round((v - 1) * 100) + '%' : v.toFixed(0) + ' times'); $('#turnOut').textContent = v < 2 ? '+' + Math.round((v - 1) * 100) + '%' : v.toFixed(0) + ' times better'; $('#turnSay').textContent = `after ${n} turns of 1% each.`; picks.forEach(b => b.setAttribute('aria-pressed', +b.dataset.n === n)); }
  picks.forEach(b => b.addEventListener('click', () => rhythm(+b.dataset.n))); rhythm(250);

  const MD = read('#machD'), mb = $$('#mach button'); mb.forEach((b, i) => b.addEventListener('click', () => { mb.forEach(o => o.setAttribute('aria-pressed', o === b)); $('#machSay').textContent = MD[i]; }));
  const LD = read('#ladD'), rung = $('#rung'), steps = $$('.stairs li'), lc = $('#ladcat');
  function ladder() { const i = +rung.value, li = steps[i], b = $('#lad').getBoundingClientRect(); steps.forEach((s, j) => s.classList.toggle('on', j === i)); $('#ladSay').textContent = `${LD[i][1]} ${LD[i][2]}`; const hh = Math.min(li.offsetWidth * .8, H * .1 + i * 7), par = li.offsetParent === $('#lad') ? 0 : 0, was = flip; flip = 1; pose(lc, hh, li.offsetLeft + li.offsetWidth / 2 + par, li.offsetTop + 4, 0, true); flip = was; void b; }
  rung.addEventListener('input', ladder); steps.forEach((s, i) => s.addEventListener('click', () => { rung.value = i; ladder(); }));

  /* ---------- your name, and the card you take home ---------- */
  const brand = () => inp.value.trim() || 'your brand', pen = document.createElement('canvas').getContext('2d'), em = t => { pen.font = '700 100px Wiggle'; return pen.measureText(t.toUpperCase()).width / 100 || 1; };
  function names() { const b = brand(), f = $('#flag'); $$('.yb').forEach(e => { e.textContent = b; }); $('b', f).style.fontSize = Math.min(H * (phone ? .075 : .125), f.offsetWidth * .84 / em(b)) + 'px'; inp.style.fontSize = document.activeElement === inp && phone ? '16px' : Math.min(phone ? 1.05 : 1.45, (phone ? 5.6 : 12.4) / em(inp.value.trim() || inp.placeholder)) + 'em'; print(); }
  inp.addEventListener('input', () => { in2.value = inp.value; names(); }); in2.addEventListener('input', () => { inp.value = in2.value; names(); }); $$('#maker select,#f5').forEach(e => e.addEventListener('input', print)); for (const e of ['focus', 'blur']) inp.addEventListener(e, names); for (const e of [inp, in2]) e.addEventListener('keydown', k => { if (k.key === 'Enter') e.blur(); });
  const champ = new Image(); champ.onload = () => print();
  function print() {
    const c = $('#print'), g = c.getContext('2d'); if (!champ.naturalWidth) return; const v = i => $('#f' + i).value, b = brand().toUpperCase();
    g.fillStyle = '#ffd21f'; g.fillRect(0, 0, 1080, 1350); g.fillStyle = '#14110f'; const f = Math.min(270, 960 / em(b)); g.font = `700 ${f}px Wiggle`; g.textAlign = 'center'; g.fillText(b, 540, 62 + f * .72); const y0 = 62 + f * .86, room = 1290 - y0, ch = Math.min(1010, room), cw = ch * champ.naturalWidth / champ.naturalHeight; g.drawImage(champ, 1060 - cw, 1320 - ch, cw, ch);
    const rows = [['IT CHASES', v(0)], ['IT TURNS EVERY', v(1)], ['QUICK JUDGE', v(2)], ['SLOW TRUTH', v(3)], ['IT CAN NEVER', v(4)], ['WHEN UNSURE, ASK', v(5).trim() || 'a person']]; g.textAlign = 'left'; let y = y0 + 46; const wide = Math.max(440, 1000 - cw), gap = Math.min(150, (1260 - y) / 6);
    rows.forEach(([k, t], i) => { let z = Math.min(44, gap * .32); do { g.font = `${z}px Bright`; z -= 1; } while (g.measureText(t).width > wide && z > 20); const w = Math.max(g.measureText(t).width, 200) + 44, hh = z * 1.75; g.save(); g.translate(48, y); g.rotate((i % 2 ? .6 : -.7) * Math.PI / 180); g.font = `700 ${Math.min(38, gap * .27)}px Wiggle`; g.fillStyle = '#14110f'; g.fillText(k, 4, 24); g.fillStyle = ['#fffdf8', '#ff9ec4', '#a6d2ff', '#8fdda3', '#ff5a3c', '#fffdf8'][i]; g.fillRect(0, 36, w, hh); g.fillStyle = '#14110f'; g.font = `${z}px Bright`; g.fillText(t, 20, 36 + hh * .66); g.restore(); y += gap; });
    g.font = '28px Bright'; g.fillStyle = '#14110f'; g.fillText('My first loop. shopos.ai', 50, 1318);
  }
  $('#home').addEventListener('click', () => { print(); $('#print').toBlob(async b => { const f = new File([b], `${brand().toLowerCase().replace(/[^a-z0-9]+/g, '-')}-first-loop.png`, { type: 'image/png' }), bt = $('#home'); try { if (matchMedia('(pointer:coarse)').matches && navigator.canShare?.({ files: [f] })) { await navigator.share({ files: [f] }); return; } } catch { return; } const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = f.name; a.click(); bt.textContent = 'It\u2019s in your downloads'; setTimeout(() => { bt.textContent = 'Take my card home'; URL.revokeObjectURL(a.href); }, 4000); }); });

  let rw = innerWidth, rh = innerHeight; addEventListener('resize', () => { if (innerWidth === rw && (phone || innerHeight === rh)) return; const l = tick.live, c = l && l.c; rw = innerWidth; rh = innerHeight; build(); if (l) scrollTo(0, l.el.getBoundingClientRect().top + scrollY + c / l.s.n * (l.el.offsetHeight - H)); });
  $$('.lev img').forEach(i => { i.loading = 'eager'; }); champ.src = 'img/hyper/champ.webp'; build(); const im = $('.dog img'); if (!im.complete) im.addEventListener('load', build);
  // someone arrived on a link to a chapter: the levels only got their height just now
  (document.fonts?.ready || Promise.resolve()).then(() => { build(); if (location.hash) { const t = document.getElementById(location.hash.slice(1)); if (t) t.scrollIntoView(); } requestAnimationFrame(loop); });
  // letters pop up as a headline comes in
  const io = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('on', e.isIntersecting)), { threshold: .05 }); $$('.hl,.side').forEach(e => io.observe(e));
  window.HY = { by, jump, get live() { return tick.live; } };
})();
