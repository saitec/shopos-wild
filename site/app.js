/* The front page. One scroll engine (tick) drives every pinned scene; everything else is small and local.
   Shared parts: kit.js (lights, wipe), type.js (moving headlines), tear.js (the rip between sheets). */
(function () {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = document.documentElement, c01 = t => Math.min(1, Math.max(0, t)), ease = t => t * t * (3 - 2 * t), R = (a, b) => a + Math.random() * (b - a);
  const calm = matchMedia('(prefers-reduced-motion: reduce)'), small = matchMedia('(max-width: 900px), (max-aspect-ratio: 1/1)');
  const mix = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const CONTACT = { whatsapp: '', imessage: '' }; // numbers with country code, digits only. Until they are filled in, both links open an email
  const FILL = ['#ffd21f', '#ff5a3c', '#a6d2ff', '#ff9ec4', '#8fdda3', '#cbb5ff', '#2f5bff', '#ffa63d'];
  const src = n => 'img/' + n + '.webp';
  // a scissored outline: straight snips, never the same twice
  const snip = (d = 7) => { const p = []; [[0, 0, 1, 0], [1, 0, 0, 1], [1, 1, -1, 0], [0, 1, 0, -1]].forEach(([x, y, dx, dy]) => [0, R(.3, .7)].forEach(t => { const k = R(0, d); p.push(dx ? [(x + dx * t) * 100 + (t ? 0 : (x ? -1 : 1) * k), y ? 100 - k : k] : [x ? 100 - k : k, (y + dy * t) * 100 + (t ? 0 : (y ? -1 : 1) * k)]); })); return 'polygon(' + p.map(q => q.map(v => v.toFixed(1) + '%').join(' ')).join(',') + ')'; };

  /* ---------- lights: off makes every face go weird ---------- */
  const WILD = new Set(['pearl-puffer-gloss', 'gogh-bomber', 'mona-hood-puffer', 'nefertiti-trench', 'david-pants', 'venusmilo-maxi-dress', 'rosie', 'sam', 'ducreux', 'nefertiti', 'napalps', 'elephant', 'cheetah', 'duck', 'gran', 'sheep']);
  const { isDark, lights, near: soon } = Kit;
  const face = n => isDark() && WILD.has(n) ? 'img/night/' + n + '.webp' : src(n);
  function faces() { $$('img').forEach(i => { const n = (i.getAttribute('src') || '').match(/^img\/(?:night\/)?([\w-]+)\.webp$/)?.[1]; if (n && WILD.has(n) && i.getAttribute('src') !== face(n)) i.src = face(n); }); }
  Kit.onLights(() => { faces(); sayHand(); if (tears) tears.reset(); ask(); });

  /* ---------- keeping (the internet, your brand, good ideas) alive and tasty ---------- */
  const KEEP = ['the internet', 'your brand', 'good ideas'], flicks = $$('.flick'); let kept = 0;
  if (!calm.matches) setInterval(() => {
    if (document.hidden) return; kept = (kept + 1) % KEEP.length;
    flicks.forEach(f => f.animate([{ transform: 'none' }, { transform: 'translateY(-.5em) rotate(-16deg) scaleY(.1)' }], { duration: 130, easing: 'ease-in' }).finished.then(() => { f.textContent = KEEP[kept]; f.animate([{ transform: 'translateY(.5em) rotate(12deg) scaleY(.1)' }, { transform: 'translateY(-.06em) rotate(-3deg) scaleY(1.08)', offset: .6 }, { transform: 'none' }], { duration: 260, easing: 'ease-out' }); }));
  }, 3200);

  /* ---------- the wall: every ad the same, then every one different ---------- */
  const wall = $('#wall'), LIVE = mix(['samosa', 'ducky', 'croissant', 'disco', 'cassette', 'toaster', 'hotdog', 'bananaphone', 'lava', 'glove', 'boot', 'pineapple', 'tiffin', 'egg', 'joystick', 'pug', 'cat', 'flamingo', 'frog', 'raccoon', 'llama', 'crab', 'telly', 'gnome', 'lobster', 'pancakes', 'cone', 'lips', 'spoon'].map(n => 'odd/' + n).concat(['burger', 'donut', 'melon', 'nigiri', 'pretzel', 'chilli', 'chai', 'cheese', 'lolly', 'cactus'].map(n => 'cast/' + n)));
  function buildWall() {
    const cols = small.matches ? 4 : 8, rows = small.matches ? 7 : 5; if (wall.dataset.n == cols) return; wall.dataset.n = cols; wall.style.setProperty('--cols', cols); let k = 0;
    const bx = small.matches ? 3 : 6, by = small.matches ? 1 : 0, far = Math.hypot(cols, rows); // the black sheep: the wall wakes up outward from here
    wall.innerHTML = Array.from({ length: cols * rows }, (_, i) => { const x = i % cols, y = i / cols | 0, me = x === bx && y === by, at = me ? 0 : c01(.21 + Math.hypot(x - bx, y - by) / far * .85 + Math.random() * .06); return `<div class="tile${me ? ' me' : ''}" style="--i:${at.toFixed(3)};--c:${FILL[(x * 3 + y * 5) % 8]}"><div class="same">Elevate your everyday.</div><div class="live"><img src="${me ? 'img/tile-black.webp' : src(LIVE[k++])}" alt="" loading="lazy"></div></div>`; }).join('');
  }
  buildWall(); small.addEventListener('change', buildWall);

  /* ---------- the greats: scattered, then swallowed ---------- */
  const adsBox = $('#ads'), gob = $('#gob'), FRAMES = $$('.gob img'), feast = $('#taste');
  const ads = mix(ADS).map(([f, r], i) => { const el = document.createElement('div'); el.className = 'ad'; const cut = snip(6); el.style.setProperty('--cut', cut); el.innerHTML = `<span><img src="img/ads/${f}.webp" alt="" loading="lazy"></span>`; adsBox.append(el); return { el, r, i, cut, way: Math.random() < .5 ? -1 : 1, t: R(-13, 13), jx: R(-.5, .5), jy: R(-.5, .5), z: R(0, 1), go: i / 26 }; });
  let throat = [0, 0];
  function layAds() {
    const W = adsBox.clientWidth, H = adsBox.clientHeight, cols = small.matches ? 4 : 9, rows = Math.ceil(27 / cols), top = small.matches ? .4 : .42, a = Math.sqrt(W * H * (1 - top) / 27) * (small.matches ? 1.22 : 1.18);
    ads.forEach((o, i) => { const k = i + (i >= 13 ? 1 : 0), x = k % cols, y = k / cols | 0; o.w = a * Math.sqrt(o.r); o.h = o.w / o.r; o.x = (x + .5 + o.jx * .4) / cols * W; o.y = (top + (y + .5 + o.jy * .35) / rows * (1 - top)) * H; o.el.style.setProperty('--w', o.w.toFixed(0) + 'px'); });
    const gw = gob.offsetWidth, gh = gob.offsetHeight; throat = [W / 2, gob.offsetTop + gh * .5]; gob._h = gh;
  }
  const crumbs = ads.flatMap(o => [0, 1, 2].map(k => { const el = document.createElement('i'); el.className = 'crumb'; el.style.cssText = `--s:${R(9, 26).toFixed(0)}px;--c:${FILL[(o.i + k * 3) % 8]};clip-path:${snip(22)}`; adsBox.append(el); return { el, at: 0, o, a: R(-2.7, -.45), v: R(.5, 1.15), t: R(-500, 500) }; }));
  const chewBox = document.createElement('canvas'); chewBox.id = 'chew'; adsBox.append(chewBox); const chew = new Crumple(chewBox); let wet = false;
  // the mouth is three photographs, never a stretched one: open, chewing, shut
  function eat(p) {
    const IN = .13, A = .22, B = .84, H = adsBox.clientHeight, STEP = (B - A) * .76, BITE = (B - A) * .24; chew.size(adsBox.clientWidth, H); if (wet) chew.clear(); wet = false;
    ads.forEach(o => {
      const q = c01((p + .1 - o.go * IN) / .1), e = 1 - (1 - q) ** 3, g = c01((p - A - o.go * STEP) / BITE), eaten = g > 0; // slap on, wait, get scrunched, get swallowed
      o.el.style.visibility = q <= 0 || eaten ? 'hidden' : 'visible'; if (g >= 1 || q <= 0) return;
      if (eaten) {
        const img = o.img || (o.img = $('img', o.el)); if (!img.naturalWidth) return; if (!o.paper || o.paper.w !== Math.round(o.w * chew.d)) o.paper = chew.sheet(o, img, o.cut);
        const t = c01(g / .58), s = ease(c01((g - .34) / .66)), dx = o.x - throat[0], dy = o.y - throat[1], a = Math.atan2(dy, dx) + s * 1.5, d = Math.hypot(dx, dy) * (1 - s), hop = Math.sin(s * Math.PI) * H * .16; wet = true;
        chew.draw(o.paper, throat[0] + Math.cos(a) * d, throat[1] + Math.sin(a) * d - hop, (o.t + (s * 1.4 + t * .4) * o.way * 160) * Math.PI / 180, 1 + Math.sin(t * Math.PI) * .1 - ease(c01((g - .72) / .28)) * .72, t); return;
      }
      const y = o.y + (1 - e) * innerHeight; o.el.style.zIndex = 1 + (o.z * 20 | 0); o.el.style.transform = `translate(${(o.x - o.w / 2).toFixed(1)}px,${(y - o.h / 2).toFixed(1)}px) rotate(${(o.t + (1 - e) * 30).toFixed(1)}deg) scale(${(1.25 - .25 * e).toFixed(3)})`;
    });
    crumbs.forEach(c => { const t = (p - (A + c.o.go * STEP + BITE)) / .07, on = t > 0 && t < 1; c.el.style.visibility = on ? 'visible' : 'hidden'; if (on) c.el.style.transform = `translate(${(throat[0] + Math.cos(c.a) * c.v * H * .62 * t).toFixed(1)}px,${(throat[1] + Math.sin(c.a) * c.v * H * .7 * t + H * .75 * t * t).toFixed(1)}px) rotate(${(c.t * t).toFixed(0)}deg)`; });
    const first = A + BITE * .8, bites = (p - first) / (STEP / 13), chewing = p > first && p < .86, f = p >= .86 ? 2 : chewing && bites % 1 > .55 ? 1 : 0, up = c01((p + .05) / .2), full = ease(c01((p - .86) / .05));
    gob.dataset.f = f; gob.style.transform = `translateY(${((1 - ease(up)) * 70 - full * 3 + (f === 1 ? 1.5 : 0)).toFixed(1)}%) scale(${(1 + full * .12 + (p > .86 && p < .9 ? Math.sin((p - .86) * 157) * .05 : 0)).toFixed(3)})`;
  }

  /* ---------- the ball of studios ---------- */
  const im = (n, s = 1) => ({ src: src(n), s }), c = (n, s = 1) => im('cast/' + n, s);
  const STUFF = [c('knight', 1.2), c('moviecam', 1.15), im('role-pencil', .9), c('bday'), c('mandolin', 1.15), c('heel', .8), c('lampstand', 1.15), c('gumball'), c('spray', .75), im('role-clapper', .9), c('armchair', 1.2), c('swatch', .85), c('shopfront', 1.2), c('jockey', 1.1), c('mic', .8), im('role-megaphone'), c('teddy', .9), c('typewriter', 1.1), c('sneaker', .8), c('parrot', 1.1), c('roller', .9), c('director', 1.05), im('role-palette', .95), c('sunflower', .9), c('skate', .95), c('polaroid', .85), c('sarees', .85), c('lipstick', .6), c('horse', 1.25), c('mannequin'), im('role-computer'), c('kettle', .85), c('slipper', .8), c('scooter'), c('accordion', 1.1), c('fan', .9), c('perfume', .7), c('lamp'), c('raincoat', .95), im('role-bubble', .85), c('filmreel', .85), c('suitcase', .95), c('frog', .85), c('sewing', .95), c('strawhat', .75), c('jug', .9), c('woodhand', .85), c('brolly', 1.1), c('honey', .7), im('role-heart', .8), c('bucket', .8), c('lion', 1.15), c('surf', 1.1), c('phones', .9), c('turtle', .9), c('handbag', .85), im('role-book', .85), c('ewer', .9), c('fabric', .85), im('sig/tentacles', 1.05), c('tape', .75), c('lyre'), c('denim', .95), im('role-hand', .85), c('inkpot', .7), c('bottle', .8), c('watch', .65), c('stapler', .7)];
  const big = new Ball($('#bigball'), STUFF, 9), rollS = $('#rollup'); soon($('#rollup'), () => big.load()); big.turn(1, .3, 0, .6); big.vx = .005; big.vy = 0; let held = null, rolling = false, lastRoll = 0;
  const spot = () => { const W = big.c.clientWidth, H = big.c.clientHeight; return small.matches ? { x: W / 2, y: H * .47, r: Math.min(W * .36, H * .2) } : { x: W / 2, y: H * .53, r: Math.min(W * .2, H * .31) }; };
  big.c.addEventListener('pointerdown', e => { if (e.pointerType === 'touch') { big.vx += .12; return; } held = [e.clientX, e.clientY]; big.c.setPointerCapture(e.pointerId); });
  big.c.addEventListener('pointermove', e => { if (!held) return; const k = 3.2 / 700; big.vx = (e.clientX - held[0]) * k; big.vy = (e.clientY - held[1]) * k; held = [e.clientX, e.clientY]; });
  ['pointerup', 'pointercancel'].forEach(t => big.c.addEventListener(t, () => held = null));
  const rollLine = $('.lo', rollS);
  function rollUp(p) { type.drive(rollLine, c01(p / .3)); const g = calm.matches ? 1 : c01((p - .04) / .8), d = p - lastRoll; lastRoll = p; big.grown = g; if (!calm.matches) big.turn(.25, 1, .12, Math.max(-.5, Math.min(.5, d * 9))); if (!rolling) { rolling = true; requestAnimationFrame(spin); } }
  function spin() { const s = Math.hypot(big.vx, big.vy); if (!calm.matches && s > .0004) big.turn(-big.vy, big.vx, 0, s); if (held) { big.vx *= .7; big.vy *= .7; } else { big.vx += (.005 - big.vx) * .03; big.vy -= big.vy * .03; } big.draw(spot()); if (rollS._on && (!calm.matches || big.items.some(i => !i.pic))) requestAnimationFrame(spin); else rolling = false; }

  /* ---------- someone has to ...: the end of the line changes as you scroll ---------- */
  const some = $('#some'), ends = $('.ends'), lines = $$('.end'), binBox = $('#bin'), junk = Array.from({ length: 46 }, (_, i) => { const el = document.createElement('i'); binBox.append(el); return { el, x: R(-4, 98), d: R(0, .5), t: R(-60, 60), y: R(0, 1) }; });
  function someone(p, raw) {
    const n = raw < -.055 ? -1 : p < .3 ? 0 : p < .6 ? 1 : 2; ends.dataset.n = n; lines.forEach((l, i) => { l.classList.toggle('on', i === n); l.classList.toggle('gone', i < n); });
    const q = c01((p - .6) / .34); junk.forEach(j => { const t = c01((q - j.d) / .5), H = vh; j.el.style.visibility = t > 0 ? 'visible' : 'hidden'; j.el.style.transform = `translate(${(j.x / 100 * innerWidth).toFixed(0)}px,${(-H * .3 + t * t * H * (1.02 - j.y * .32)).toFixed(0)}px) rotate(${(j.t * (.3 + t)).toFixed(1)}deg)`; });
  }

  /* ---------- it still takes ... ---------- */
  const flip = $('#flip b'), mani = $('#needs'), hands = $('#flip'), WHO = [['good taste', '#ff9ec4'], ['good studios', '#8fdda3'], ['good ideas', '#a6d2ff'], ['good humans', '#fbf14f']];
  const spell = (el, from = 0) => { let i = from; $$('b', el).concat(el.matches('b') ? el : []).forEach(b => { b.innerHTML = [...b.textContent].map(c => c === ' ' ? ' ' : `<span class="ch" style="--i:${i};--w:${i++ % 2 ? 1 : -1}">${c}</span>`).join(''); }); return i; };
  // letters tip over one at a time like cards on a string, and the paper behind them changes colour
  function reword([w, c]) {
    const old = $$('.ch', flip), D = 70; old.forEach((l, i) => l.animate([{ transform: 'none', opacity: 1 }, { transform: `translateY(${i % 2 ? 40 : -40}%) rotate(${i % 2 ? 50 : -50}deg) scale(.6)`, opacity: 0 }], { duration: 420, delay: i * D * .6, easing: 'cubic-bezier(.6,0,.9,.4)', fill: 'forwards' }));
    setTimeout(() => { const was = flip.offsetWidth; flip.textContent = w; spell(flip); flip.style.setProperty('--c', c); const now = flip.offsetWidth; flip.animate([{ paddingInline: `calc(.22em + ${Math.max(0, (was - now) / 2)}px)` }, {}], { duration: 700, easing: 'cubic-bezier(.2,.9,.3,1)' }); $$('.ch', flip).forEach((l, i) => l.animate([{ transform: `translateY(${i % 2 ? -70 : 70}%) rotate(${i % 2 ? -70 : 70}deg) scale(.4)`, opacity: 0 }, { opacity: 1, offset: .4 }, { transform: 'none' }], { duration: 760, delay: i * D, easing: 'cubic-bezier(.2,1.3,.4,1)', fill: 'backwards' })); }, old.length * D * .6 + 380);
  }
  if (!calm.matches) { spell(flip); let i = 0, seen = false, timer; new IntersectionObserver(es => { seen = es.at(-1).isIntersecting; clearInterval(timer); if (seen) timer = setInterval(() => { if (!document.hidden) reword(WHO[i++ % WHO.length]); }, 4600); }, { threshold: .8 }).observe(flip); }
  // both hands flip over their own length as you scroll, palm up, palm down, two full turns, slowing each time they are the right way up
  function twirl(r) { const n = small.matches ? (vh / 2 - r.top - r.height / 2) / vh : -r.top / Math.max(1, r.height - vh), turn = 720 * (n - Math.sin(n * 12.5664) / 12.5664 * .7); hands.style.setProperty('--turn', turn.toFixed(1) + 'deg'); }

  /* ---------- compounding: 24 rounds, each 20% taller than the last. Honest maths: height = 1.2 to the power of the round ---------- */
  const N = 24, UNIT = .9, RATE = 1.2, barsBox = $('#bars'), rider = $('#rider'), times = $('#times'), round = $('#round'), steps = $$('#loop li');
  const bars = Array.from({ length: N }, (_, i) => { // dead cardboard, then cracked earth with shoots, then moss, then jungle
    const b = document.createElement('div'), k = i < 7 ? 'grey' : i < 13 ? 'sprout' : i < 18 ? 'moss' : 'leaf', g = c01((i - 8) / 15); b.className = 'bar'; b.dataset.b = k; b.style.cssText = `--x:${(i * 37) % 100}%;--z:${k === 'leaf' ? 34 : 15}vw;--tw:${(110 + g * 95).toFixed(0)}%;--f:${i % 2 ? -1 : 1};height:calc(${(UNIT * RATE ** (i + 1)).toFixed(2)}svh + 10px)`; b.innerHTML = '<s></s>' + (i > 8 ? '<img src="img/tex/tuft.webp" width="420" height="208" alt="" loading="lazy">' : ''); barsBox.append(b); return b; });
  soon($('#grow'), () => bars.forEach(b => b.style.setProperty('--b', `url(img/tex/bar-${b.dataset.b}.webp)`)));
  function climb(p) {
    const r = c01((p - .04) / .76) * N, off = ease(c01((p - .82) / .16)), W = barsBox.clientWidth, v = RATE ** r, rw = rider.offsetWidth, rh = rider.offsetHeight;
    bars.forEach((b, i) => { const t = c01(r - i), leafy = i > 8 ? 9 : 0; b.style.transform = `translateY(${((1 - ease(t)) * (101 + leafy * 6)).toFixed(2)}%)`; b.style.visibility = t ? 'visible' : 'hidden'; if (leafy) b.lastChild.style.scale = ease(c01(r - i - .4)).toFixed(3); });
    times.textContent = (v < 10 ? v.toFixed(1) : Math.round(v)) + 'x'; round.textContent = 'round ' + Math.max(1, Math.round(r)); const lit = r >= N ? 3 : Math.floor(r * 3 / 2) % 3; steps.forEach((s, i) => s.classList.toggle('lit', lit === 3 || lit === i));
    const x = Math.min(W - rw * .55, Math.max(rw * .5, r / N * W)) + off * rw * 1.6, y = vh - vh * UNIT / 100 * v - rh * .55 - off * vh * 1.1; // rides the top of the curve, then leaves the page
    rider.style.transform = `translate(${(x - rw / 2).toFixed(1)}px,${(y - rh / 2 + Math.sin(p * 60) * 5).toFixed(1)}px) rotate(${(-4 + r * .9 + off * 10).toFixed(1)}deg)`;
  }

  /* ---------- brands in orbit, each on its own snipped bit of paper ---------- */
  const LOGOS = [["6th-street",220,130],["aditya-birla-lifestyle-brands",156,152],["agilitas",303,113],["ajio",348,101],["amazon-basics",199,130],["apparel-group",360,68],["armani-exchange",360,166],["babyshop",360,78],["beco",358,81],["blackberrys",360,45],["calvin-klein",360,57],["campus-sutra",181,120],["celio",360,78],["country-bean",360,54],["cred",154,183],["dekor",327,183],["derby-jeans",312,116],["dressfolk",360,33],["french-connection",178,33],["gap",191,142],["gerber",212,183],["giva",348,101],["gudhgrams",360,117],["hamleys",261,140],["john-player-special",92,106],["juicy-chemistry",360,83],["landmark-group",360,79],["lee-cooper",205,118],["libas",181,135],["lifestyle",360,51],["max",350,89],["mothercare",360,55],["myntra",356,116],["narayana-health",341,135],["nautica",360,51],["necesera",360,82],["nothing-phone",360,48],["odd-giraffe",280,69],["one8",152,183],["perfora",360,110],["petsy",258,101],["phool",360,113],["r-and-b",265,108],["r-for-rabbit",272,183],["raid-london",360,76],["shein",360,76],["sleepy-owl",360,131],["sonic-lamb",360,98],["splash",302,118],["story-tv",278,77],["the-bear-house",360,100],["tommy-hilfiger",360,20],["van-heusen",360,67],["wakefit",340,108],["wellversed",360,100]];
  soon($('#brands'), () => new Orbit($('#brands .stage'), $('#orbit'), $('#keep'), mix(LOGOS.filter(l => !['dressfolk', 'odd-giraffe', 'necesera', 'petsy'].includes(l[0]))).map(([n, w, h]) => ['img/logos/' + n + '.webp', w, h, n.replace(/-/g, ' ')]), calm, snip));

  /* ---------- survival of the tastiest: one word at a time, slow while you read it, then the whole line lands ---------- */
  const cases = $('#cases'), words = calm.matches ? null : Type.words($$('.pass .fit')), lands = $$('h2 .fit', cases);
  function survive(p, raw) { if (!words) return; words.play(c01((raw + .06) / .69), vh); cases.classList.toggle('on', p > .6); lands.forEach((l, i) => type.drive(l, c01((p - .62 - i * .06) / .2))); }

  /* ---------- case studies: sideways, one creature at a time ---------- */
  const show = $('#show'), track = $('#track'), panels = $$('.panel'), heads = panels.map(b => $('.fit', b));
  const book = new Mix($('#mix'), calm.matches); let mixed = false; $('#shuffle').addEventListener('click', () => book.shuffle()); soon(show, () => book.warm());
  const HOLD = .3; // how much of the scroll each case stays put for, on either side of its resting point
  function parade(p) {
    const n = panels.length - 1, at = p * n, i = Math.min(n - 1, at | 0), x = i + ease(c01((at - i - HOLD) / (1 - HOLD * 2)));
    track.style.transform = `translateX(${(-x * innerWidth).toFixed(1)}px)`; panels.forEach((b, k) => { b.style.setProperty('--d', Math.max(-1.2, Math.min(1.2, k - x)).toFixed(3)); b.inert = Math.abs(k - x) > .5; if (k) type.drive(heads[k], c01(1.1 - (k - x) * 1.3)); }); if (n - x < .5 && !mixed) { mixed = true; book.shuffle(); } else if (n - x > .95) mixed = false;
  }
  // stop between two cases and the page finishes the turn for you
  const goCase = (k, how) => { scrollTo({ top: show.getBoundingClientRect().top + scrollY + (show.offsetHeight - vh) * k / (panels.length - 1), behavior: how || 'smooth' }); };
  let fingers = false, rest = 0;
  function settle() { clearTimeout(rest); if (calm.matches || fingers || !show._on || show._p <= 0 || show._p >= 1) return; rest = setTimeout(() => { const at = show._p * (panels.length - 1), k = Math.round(at); if (!fingers && show._p > 0 && show._p < 1 && Math.abs(at - k) > HOLD) goCase(k); }, 170); }
  addEventListener('scroll', settle, { passive: true }); addEventListener('touchstart', () => { fingers = true; clearTimeout(rest); }, { passive: true }); ['touchend', 'touchcancel'].forEach(e => addEventListener(e, ev => { fingers = ev.touches.length > 0; settle(); }, { passive: true }));
  ['load', 'hashchange'].forEach(t => addEventListener(t, () => { const k = panels.findIndex(b => '#case-' + b.dataset.case === location.hash); if (k > -1) setTimeout(() => goCase(k, 'instant'), 60); }));

  /* ---------- the film and its timeline ---------- */
  const reel = $('#reel'), reelBtn = $('#reelBtn'), tl = $('#tl'), tx = tl.getContext('2d'), strip = new Image(); soon($('#cut'), () => { strip.src = 'img/reel-strip.webp'; }); let stopped = calm.matches, reelSeen = false, drawing = false, grab = null;
  const LEN = REEL.frames / REEL.fps, INK = ['#a6d2ff', '#ffd21f', '#ff9ec4'], sayReel = () => { reelBtn.setAttribute('aria-label', stopped ? 'Play the film' : 'Pause the film'); reelBtn.classList.toggle('stopped', stopped); };
  function drawTl() {
    const dpr = Math.min(2, devicePixelRatio), w = tl.clientWidth, h = tl.clientHeight; if (!w) return; if (tl.width !== Math.round(w * dpr)) { tl.width = Math.round(w * dpr); tl.height = Math.round(h * dpr); }
    tx.setTransform(dpr, 0, 0, dpr, 0, 0); tx.fillStyle = '#14110f'; tx.fillRect(0, 0, w, h);
    const px = h / 24, f = reel.currentTime * REEL.fps, total = REEL.frames, y0 = h * .1, row = h * .405, mid = w / 2;
    tx.fillStyle = '#fffdf8'; const step = 5 * px, off = (f * px) % step; for (let x = -off + (mid % step) - step; x < w + step; x += step) { tx.fillRect(x, h * .03, step * .3, h * .035); tx.fillRect(x, h * .935, step * .3, h * .035); }
    const from = f - mid / px, to = f + mid / px;
    for (let lap = Math.floor(from / total); lap <= Math.floor(to / total); lap++) REEL.cuts.forEach(([a, n, k], i) => {
      const x = (a + lap * total - f) * px + mid, cw = n * px; if (x > w || x + cw < 0) return; const live = lap === 0 && f >= a && f < a + n, y = y0 + (k ? 0 : 1) * row + (live ? -h * .035 : 0), ch = row - h * .025 + (live ? h * .07 : 0);
      tx.save(); tx.translate(x + cw / 2, y + ch / 2); tx.rotate(((i * 37) % 7 - 3) * .006); tx.fillStyle = INK[k]; tx.fillRect(-cw / 2 + 1, -ch / 2, cw - 2, ch); const p = live ? 2 : 4; if (strip.naturalWidth) { const iw = cw - 2 - p * 2, ih = ch - p * 2, sr = Math.min(96, 64 * iw / ih), sh = Math.min(64, 96 * ih / iw); tx.drawImage(strip, i * 96 + (96 - sr) / 2, (64 - sh) / 2, sr, sh, -iw / 2, -ih / 2, iw, ih); } tx.restore();
    });
    tx.fillStyle = '#ff3a22'; tx.fillRect(mid - 2.5, 0, 5, h); tx.beginPath(); tx.moveTo(mid - 15, 0); tx.lineTo(mid + 15, 0); tx.lineTo(mid, 22); tx.fill();
  }
  const roll = () => { drawTl(); if (reelSeen && (!reel.paused || grab)) requestAnimationFrame(roll); else drawing = false; }, startRoll = () => { if (!drawing) { drawing = true; requestAnimationFrame(roll); } };
  let fetched = false; async function loadReel() { if (fetched) return; fetched = true; try { const b = await (await fetch('img/reel.mp4')).blob(); reel.src = URL.createObjectURL(b); } catch (e) { reel.load(); } }
  strip.onload = drawTl; ['play', 'seeked', 'loadeddata'].forEach(t => reel.addEventListener(t, startRoll)); addEventListener('resize', drawTl);
  function showReel(on) { if (on === reelSeen) return; reelSeen = on; if (on) loadReel().then(() => { if (reelSeen && !stopped) reel.play().catch(() => {}); startRoll(); }); else reel.pause(); }
  reelBtn.addEventListener('click', () => { stopped = !stopped; stopped ? reel.pause() : loadReel().then(() => reel.play().catch(() => {})); sayReel(); }); sayReel();
  const seek = t => { reel.currentTime = ((t % LEN) + LEN) % LEN; tl.setAttribute('aria-valuenow', Math.round(reel.currentTime)); startRoll(); };
  tl.addEventListener('pointerdown', e => { grab = { x: e.clientX, t: reel.currentTime }; tl.setPointerCapture(e.pointerId); reel.pause(); });
  tl.addEventListener('pointermove', e => { if (grab) seek(grab.t - (e.clientX - grab.x) / (tl.clientHeight / 24) / REEL.fps); });
  ['pointerup', 'pointercancel'].forEach(t => tl.addEventListener(t, () => { if (!grab) return; grab = null; if (!stopped) reel.play().catch(() => {}); }));
  tl.addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowLeft: -1, ArrowUp: 1, ArrowDown: -1 }[e.key]; if (d) { e.preventDefault(); seek(reel.currentTime + d * .5); } });

  /* ---------- cut loose: scissors run up one sheet of paper. The paper folds back along the cut, then both halves fall away ---------- */
  const cutS = $('#cut'), hl = $('.hl'), hr = $('.hr'), snipper = $('.snip'), jag = Array.from({ length: 40 }, () => R(-1, 1));
  function slice(p) {
    const W = innerWidth, H = vh, cx = W / 2, t = c01((p - .04) / .56), fall = ease(c01((p - .58) / .3)), tip = H * 1.02 - t * H * 1.14, len = Math.max(0, H - tip), open = Math.min(W * .3, len * .34), sh = snipper.offsetHeight;
    [[hl, -1], [hr, 1]].forEach(([el, s]) => {
      const over = s < 0 ? 1 : 0, bx = cx + s * open, far = s < 0 ? 0 : W, T = [cx, Math.max(tip, -H)];
      const top = tip > 0 ? [[far, 0], [cx + over, 0], [cx + over, tip]] : [[far, 0], [cx + s * open * (-tip / Math.max(1, H - tip)), 0]], j = []; for (let k = 1; k < 9; k++) { const y = tip + (H - tip) * k / 9; if (y > 0) j.push([cx + s * open * k / 9 + jag[k + (s > 0 ? 12 : 0)] * Math.min(5, open * .04), y]); }
      el.children[0].style.clipPath = 'polygon(' + [...top, ...j, [bx, H], [far, H]].map(q => q[0].toFixed(1) + 'px ' + q[1].toFixed(1) + 'px').join(',') + ')';
      const vx = bx - cx, vy = H - tip, L = vx * vx + vy * vy || 1, u = (H - tip) * vy / L, px = 2 * (cx + vx * u) - cx, py = 2 * (tip + vy * u) - H; // where the loose corner lands when it folds over the crease
      el.children[1].style.clipPath = open > 2 ? `polygon(${cx}px ${tip.toFixed(1)}px,${bx.toFixed(1)}px ${H}px,${px.toFixed(1)}px ${py.toFixed(1)}px)` : 'polygon(0 0,0 0,0 0)';
      el.style.transform = `translate(${(s * fall * W * .62).toFixed(1)}px,${(fall * fall * H * .5).toFixed(1)}px) rotate(${(s * fall * 24).toFixed(2)}deg)`; el.classList.toggle('loose', fall > 0); el.style.visibility = fall >= 1 ? 'hidden' : 'visible';
    });
    snipper.style.transform = `translateY(${(tip - sh * .2 + (1 - c01(p / .04)) * H * .3 - fall * H * .6).toFixed(1)}px)`; snipper.style.visibility = fall >= .8 ? 'hidden' : 'visible';
  }

  /* ---------- the scroll engine: pinned scenes get a 0 to 1 progress; posters get --in as they arrive ---------- */
  const tears = calm.matches ? null : new Tears($$('.sheet:not(.hero)'), () => ask()); if (tears) addEventListener('load', () => tears.warm());
  const type = new Type(() => ask());
  const pins = $$('[data-pin]'), posters = $$('.poster:not(.hero)'), story = $('#story'), wallStage = $('.stage', story), beats = $$('.beat').map(el => ({ el, s: +el.dataset.s, e: +el.dataset.e })), late = $('.late');
  let vh = innerHeight; const cut = cutS;
  function measure() { vh = $('.stage', cutS).offsetHeight || innerHeight; layAds(); if (words) words.measure(); }
  function tick() {
    queued = false;
    pins.forEach(s => { const r = s.getBoundingClientRect(), span = r.height - vh; s._p = span > 0 ? c01(-r.top / span) : 0; s._raw = r.top > 0 ? -r.top / vh * .1 : s._p; s._on = r.top < vh && r.bottom > 0; });
    if (story._on) {
      const p = story._p, f = p < .42 ? 0 : p < .47 ? .17 : .17 + .83 * c01((p - .47) / .13); wall.style.setProperty('--f', f.toFixed(3)); wallStage.classList.toggle('woke', f > .5);
      beats.forEach(b => { const on = p >= b.s && p < b.e; b.el.style.visibility = on || Math.abs(p - b.e) < .06 ? 'visible' : 'hidden'; b.el.classList.toggle('on', on && story.getBoundingClientRect().top < vh * .45); b.el.classList.toggle('gone', p >= b.e); }); late.classList.toggle('on', p >= +late.dataset.s);
    }
    if (some._on) someone(some._p, some._raw); if (feast._on) eat(feast._raw); if (rollS._on) rollUp(rollS._p); if (grow._on) climb(grow._p); if (show._on) parade(show._p); if (cut._on) slice(cut._p);
    showReel(cut._on && cut._p > .3);
    if (!calm.matches) posters.forEach(s => { const t = s.getBoundingClientRect().top; if (t < vh * 1.2) { const v = c01((vh - t) / (vh * .92)); s.style.setProperty('--in', v.toFixed(3)); s.classList.toggle('here', v > .9 || (v > .5 && s.classList.contains('here'))); } }); else posters.forEach(s => s.classList.add('here'));
    if (cases._on) survive(cases._p, cases._raw); if (tears && tears.frame(vh)) ask(); if (type.frame(vh)) ask(); { const r = mani.getBoundingClientRect(); if (!calm.matches && r.top < vh && r.bottom > 0) twirl(r); }
    where();
  }
  const grow = $('#grow'); let queued = false; const ask = () => { if (!queued) { queued = true; requestAnimationFrame(tick); } };
  addEventListener('scroll', ask, { passive: true }); let wide = innerWidth; addEventListener('resize', () => { measure(); if (tears && innerWidth !== wide) tears.reset(); wide = innerWidth; ask(); }); document.fonts.ready.then(() => { measure(); ask(); }); addEventListener('load', () => { measure(); ask(); });

  /* ---------- things that only move while you look ---------- */
  new IntersectionObserver(es => $('#cases').classList.toggle('go', es.at(-1).isIntersecting)).observe($('#cases'));

  /* ---------- the heap in the footer ---------- */
  const HEAP = mix([['sam', 1.1], ['milkmaid', 1.15], ['aldrin', 1.2], ['nefertiti', 1.05], ['mango', .75], ['fish', .9], ['pigeon', .8], ['boombox', .95], ['rickshaw', 1.15], ['cast/gander', 1], ['cast/lady', 1.05], ['cast/shade', .9], ['cast/helmet', .9], ['cast/monkey', .95], ['cast/cockatoo', .95], ['cast/chair', 1.05], ['cast/owl', .85], ['cast/hippo', .9], ['cast/bear', 1], ['cast/goat', .95], ['cast/sofa', 1.15], ['cast/mules', .85], ['cast/throne', 1.1]]);
  const bye = $('#bye'), yard = new Yard($('#yard'), $('#floor'), HEAP, face, calm); let dropped = 0;
  new IntersectionObserver(es => { const e = es.at(-1); if (e.isIntersecting) { if (!dropped) { yard.fill(); dropped = innerWidth; } yard.run(); } else yard.stop(); }, { threshold: .12 }).observe(bye);
  let rz; addEventListener('resize', () => { if (dropped && Math.abs(innerWidth - dropped) > 20) { clearTimeout(rz); rz = setTimeout(() => { dropped = innerWidth; yard.fill(); yard.wake(); }, 250); } });

  /* ---------- book a tasting: saved here if the page can save, otherwise a ready-made email ---------- */
  const { HI, ok: okMail } = Book, MSG = encodeURIComponent("Hi ShopOS, I'd like a tasting.");
  $('#wa').href = CONTACT.whatsapp ? `https://wa.me/${CONTACT.whatsapp}?text=${MSG}` : HI; $('#im').href = CONTACT.imessage ? `sms:+${CONTACT.imessage}&body=${MSG}` : HI;
  const tray = $('#tray'), slip = $('#card span'), mail2 = $('#mail2'), nap = ms => new Promise(r => setTimeout(r, ms));
  const write = t => { slip.textContent = t; slip.style.transform = 'none'; slip.style.transform = `scale(${Math.min(2.2, slip.parentElement.clientWidth * .82 / (slip.offsetWidth || 1)).toFixed(2)})`; };
  const fitMail = () => { mail2.style.fontSize = ''; if (!mail2.value) return; for (let s = parseFloat(getComputedStyle(mail2).fontSize); s > 18 && mail2.scrollWidth > mail2.clientWidth + 1; s *= .94) mail2.style.fontSize = s + 'px'; };
  mail2.addEventListener('input', () => { fitMail(); tray.classList.toggle('typed', !!mail2.value); if (mail2.value) write(mail2.value); }); // what you type is written on the card on the tray
  let booked = false;
  $$('form.ask').forEach(f => f.addEventListener('submit', async e => {
    e.preventDefault(); const inp = $('input', f), err = $('.err', f), m = inp.value.trim(), b = $('[type=submit]', f), big = f.id === 'order'; err.textContent = '';
    if (!okMail(m)) { err.textContent = 'That email tastes off.'; inp.setAttribute('aria-invalid', 'true'); inp.focus(); return; }
    inp.removeAttribute('aria-invalid'); b.disabled = true; if (big) { write(m); tray.classList.add('typed', 'shut'); if (small.matches) tray.scrollIntoView({ block: 'end', behavior: calm.matches ? 'auto' : 'smooth' }); }
    const wait = nap(big && !calm.matches ? 1400 : 0);
    try { await Book.save({ email: m, headline: $('#hello h1').innerText.replace(/\s+/g, ' ') }); await wait; booked = true; f.reset(); err.textContent = 'Got it. Come hungry.'; if (big) { write('See you soon!'); inp.blur(); } else { sprinkle(); setTimeout(() => setMaker('off'), 3200); } }
    catch (x) { await wait; const a = document.createElement('a'); a.href = Book.mailto(m); a.textContent = 'hi@shopos.ai'; err.append('One more step: email ', a); }
    if (big) tray.classList.remove('shut'); b.disabled = false;
  }));

  /* ---------- one hand. It waves, then holds the light, then, a few scenes down, the sachet ---------- */
  const maker = $('#maker'), makerBtn = $('#makerBtn'), tag = $('#handTag'), IDLE = +new URLSearchParams(location.search).get('idle') * 1000 || 12000; let nags = 0, quietSince = Date.now(), shut = false, waved = false, swapping = false;
  const state = () => maker.dataset.s, mode = () => maker.dataset.mode; function setMaker(s) { if (state() === s) return; maker.dataset.s = s; makerBtn.setAttribute('aria-expanded', s === 'open' || s === 'loud'); }
  function sayHand() { const m = mode(); tag.textContent = m === 'wave' ? 'hi.' : isDark() ? 'lights on?' : 'lights off?'; makerBtn.setAttribute('aria-label', m === 'taste' ? 'Book a tasting session' : isDark() ? 'Switch the lights on' : 'Switch the lights off'); }
  function setMode(m, s) { if (mode() === m || swapping) return; swapping = true; setMaker('off'); setTimeout(() => { maker.dataset.mode = m; sayHand(); swapping = false; setMaker(s); where(); }, calm.matches ? 0 : 380); }
  function sprinkle() { if (calm.matches) return; const r = makerBtn.getBoundingClientRect(); for (let i = 0; i < 26; i++) { const d = document.createElement('i'); d.className = 'speck'; d.style.cssText = `left:${r.left + r.width / 2}px;top:${r.top + 20}px;background:${FILL[i % 8]}`; document.body.append(d); d.animate([{ transform: 'none' }, { transform: `translate(${(Math.random() - .5) * 420}px,${-120 - Math.random() * 260}px) rotate(300deg)`, offset: .4, easing: 'ease-in' }, { transform: `translate(${(Math.random() - .5) * 560}px,${innerHeight * .4}px) rotate(900deg)`, opacity: 0 }], { duration: 1500 + Math.random() * 700, easing: 'ease-out' }).finished.then(() => d.remove()); } }
  const near = s => { const r = $(s).getBoundingClientRect(); return r.top < vh * .6 && r.bottom > 0; }, typing = () => maker.contains(document.activeElement) && document.activeElement.tagName === 'INPUT';
  function where() {
    if (typing() || booked || swapping || !waved) return;
    const early = story.getBoundingClientRect().bottom > vh * .5, away = near('#hi') || near('#bye') || [show, cut, grow, rollS, some].some(s => s._on && s.getBoundingClientRect().top < vh * .4);
    if (early) { mode() === 'bulb' ? setMaker('up') : setMode('bulb', 'up'); return; }
    if (mode() !== 'taste') { setMode('taste', away ? 'off' : 'peek'); return; }
    if (away && state() !== 'loud') setMaker('off'); else if (!away && state() === 'off') setMaker('peek');
  }
  makerBtn.addEventListener('click', () => {
    if (mode() !== 'taste') { lights(); if (!calm.matches) makerBtn.animate([{ rotate: '-12deg' }, { rotate: '10deg' }, { rotate: '4deg' }], { duration: 320 }); return; }
    const open = state() === 'open' || state() === 'loud'; setMaker(open ? 'peek' : 'open'); if (!open) { sprinkle(); setTimeout(() => $('#mail1').focus({ preventScroll: true }), 60); }
  });
  $('#makerShut').addEventListener('click', () => { shut = true; setMaker('peek'); makerBtn.focus({ preventScroll: true }); });
  ['pointermove', 'pointerdown', 'keydown', 'scroll'].forEach(t => addEventListener(t, () => { quietSince = Date.now(); if (t === 'scroll' && state() === 'loud' && !typing()) setMaker('peek'); }, { passive: true }));
  setInterval(() => { if (mode() !== 'taste' || swapping || booked || shut || typing() || document.hidden || nags >= 2 || Date.now() - quietSince < IDLE || near('#hi') || near('#bye') || [show, cut, grow].some(s => s._on)) return; if (state() === 'open' || state() === 'loud') return; nags++; setMaker('loud'); setTimeout(sprinkle, 300); }, 500);
  sayHand(); const late0 = root.classList.contains('intro') && !calm.matches && scrollY < 50 ? 3300 : 0; setTimeout(() => setMaker('up'), 500 + late0); setTimeout(() => { waved = true; where(); }, calm.matches ? 600 : 3300 + late0); setTimeout(() => root.classList.remove('intro'), 5200);

  const hello = $('#hello'); if (matchMedia('(hover: hover)').matches) hello.addEventListener('pointermove', e => { if (calm.matches) return; hello.style.setProperty('--mx', (e.clientX / innerWidth - .5).toFixed(3)); hello.style.setProperty('--my', (e.clientY / innerHeight - .5).toFixed(3)); });
  if (!calm.matches) $$('.poster:not(.hero):not(.p5) h2').forEach(h => { h.setAttribute('aria-label', h.textContent.replace(/\s+/g, ' ').trim()); let n = 0; $$('.up', h).forEach(u => n = spell(u, n)); if (h.closest('.p2')) spell($('.lo', h)); });

  /* ---------- everything else turns up one by one, in reading order ---------- */
  if (!calm.matches) {
    const queue = []; let busy = false; const next = () => { const e = queue.shift(); if (!e) { busy = false; return; } busy = true; e.classList.add('risen'); e.classList.remove('rise'); setTimeout(() => e.classList.remove('risen'), 560); setTimeout(next, 120); };
    const seen = new IntersectionObserver((es, io) => { es.filter(e => e.isIntersecting).forEach(e => { io.unobserve(e.target); queue.push(e.target); }); if (!busy) next(); }, { rootMargin: '0px 0px -9% 0px' });
    $$('.mani .m1,.mani .m2>.flip,.mani .clip,.studios .stage>.say,.order>*:not(.err)').forEach(e => { e.classList.add('rise'); seen.observe(e); });
    $$('.book li').forEach(e => { e.classList.add('rise'); seen.observe(e); });
  }
  faces(); measure(); tick();
})();
