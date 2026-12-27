/* Hyperbrand. You are the small hero. Your poster travels through every level; every level hands you a power-up. */
(() => {
const $ = (q, r = document) => r.querySelector(q), $$ = (q, r = document) => [...r.querySelectorAll(q)];
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const wait = ms => new Promise(r => setTimeout(r, calm ? 0 : ms));
const G = {name:'', sell:'saree', open:false, got:new Set()};
const SELL = {saree:['Sarees', 'P'], snack:['Snacks', 'R'], shoes:['Shoes', 'B'], cream:['Skincare', 'L']};
const POW = ['horn', 'book', 'wheel', 'stamp', 'bricks', 'boat', 'key'];
const NAMES = ['Megaphone', 'Book', 'Wheel', 'Stamp', 'Wall', 'Boat', 'Keys'];
const label = () => (G.name.trim() || 'Your brand');
/* torn edges, different on every sheet */
$$('.lv,.over').forEach((s, i) => { let p = []; for (let x = 0; x <= 100; x += 2.5) { const n = Math.sin((x + 1) * 12.9 + i * 78.2) * 43758.5; p.push(`${x}% ${((n - Math.floor(n)) * 17).toFixed(1)}px`); } s.style.setProperty('--torn', `polygon(${p},100% 100%,0 100%)`); });
$$('.lv,.fin,.more').forEach((s, i) => { const r = (x, k) => { const n = Math.sin((x + k) * 7.31 + i * 41.7) * 43758.5; return n - Math.floor(n); }, a = [], h = []; for (let x = 0; x <= 100; x += 1.25) a.push(`${x}% ${(r(x, 3) * 11).toFixed(1)}px`);
  for (let x = 0; x <= 100; x += 2) h.push(`${x}% ${(26 + 22 * Math.sin(x / 13 + i * 1.7) + 11 * Math.sin(x / 5.3 + i) + r(x, 9) * 3).toFixed(1)}%`); s.style.setProperty('--rip', `polygon(${a},100% 100%,0 100%)`); s.style.setProperty('--hill', `polygon(${h},100% 100%,0 100%)`); });

/* ---- the poster: your name, your product, made of squares, so it can lose them ---- */
const CW = 20, CH = 25, K = 14;
function poster(cv, o = {}) {
  const {lost = 0, zoom = 1, tint, bg = '#ffd21f', sell = G.sell, text = label(), foot = ''} = o;
  const s = document.createElement('canvas'), g = s.getContext('2d'); s.width = CW * K; s.height = CH * K;
  g.fillStyle = bg; g.fillRect(0, 0, s.width, s.height);
  const rows = Prop.rows(sell), w = Math.max(...rows.map(r => r.length)), u = Math.min(15.5 * K / w, (foot ? 12.6 : 16) * K / rows.length) * zoom;
  const ox = (s.width - w * u) / 2, oy = (foot ? 14 : 15.2) * K - rows.length * u / 2;
  const cell = (f) => rows.forEach((r, y) => { for (let x = 0; x < r.length; x++) if (r[x] !== '.') f(x, y, r[x]); });
  g.fillStyle = '#fffdf8'; cell((x, y) => g.fillRect(ox + x * u - 4, oy + y * u - 4, u + 8, u + 8));
  cell((x, y, c) => { g.fillStyle = (tint && tint[c]) || Hero.C[c]; g.fillRect(ox + x * u - .4, oy + y * u - .4, u + .8, u + .8); });
  const put = (t, y, max, col) => { g.fillStyle = col; g.textAlign = 'center'; let f = max; g.font = `700 ${f}px Wiggle,Impact`; const m = g.measureText(t).width; f = Math.min(max, max * (s.width - 22) / m); g.font = `700 ${f}px Wiggle,Impact`; g.fillText(t, s.width / 2, y + f * .36); };
  put(text.toUpperCase(), 3.7 * K, 5 * K, '#14110f'); if (foot) put(foot.toUpperCase(), 22.8 * K, 3 * K, '#14110f');
  const c = cv.getContext('2d'), e = 7; cv.width = s.width + e * 2; cv.height = s.height + e * 2;
  const r = (x, y, k) => { const n = Math.sin(x * 91.7 + y * 47.3 + k * 13.1) * 43758.5; return n - Math.floor(n); };
  const each = f => { for (let y = 0; y < CH; y++) for (let x = 0; x < CW; x++) { const edge = Math.max(Math.abs(x - 9.5) / 10, Math.abs(y - 12) / 12.5); if (r(x, y, 1) * .75 + (1 - edge) * .5 > lost * .92) f(x, y); } };
  c.fillStyle = '#fffdf8'; each((x, y) => c.fillRect(x * K, y * K, K + e * 2, K + e * 2));
  if (lost) c.filter = `grayscale(${Math.min(1, lost * 1.3)}) brightness(${1 - lost * .2})`;
  each((x, y) => c.drawImage(s, x * K, y * K, K, K, e + x * K, e + y * K, K + .5, K + .5)); c.filter = 'none';
  return cv;
}
const posters = [];  /* every poster on the page redraws when you change your name */
const mk = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
const at = (e, o) => { for (const k in o) e.style.setProperty('--' + k, o[k]); return e; };
function add(stage, thing, o, cls = '', tag = 'div') { const e = mk(tag, 'o ' + cls); if (tag === 'button') e.type = 'button'; else e.setAttribute('aria-hidden', 'true'); e.append(thing); at(e, o); stage.append(e); return e; }
function ad(stage, o, how = {}, cls = '') { const e = add(stage, document.createElement('canvas'), o, 'ad ' + cls), p = {cv:e.firstChild, how}; posters.push(p); e.ad = h => { Object.assign(p.how, h); poster(p.cv, p.how); }; poster(p.cv, how); return e; }
const say = (stage, t, o, cls = '') => { const e = mk('p', 'say off ' + cls); e.textContent = t; at(e, o); stage.append(e); e.on = v => { if (v) e.textContent = v; e.classList.remove('off'); return e; }; e.off = () => e.classList.add('off'); return e; };
const heroes = [];
const pic = (k, px = 9, tint) => Prop.make(k, px, tint);
function hero(stage, o) { const e = add(stage, document.createElement('canvas'), {z:4, ...o}, 'hero'); heroes.push(e); e.pose = p => { e.p = p; draw(e); }; draw(e); return e; }
function draw(e) { const big = G.open, cv = e.firstChild; Hero.paint(cv, Hero.sprite(big ? 'big' : 'small', e.p || 'stand'), 9); if (!e.fix) at(e, {w:big ? 15 + G.got.size * 1.9 : 13}); }
const hop = h => { h.classList.remove('hop'); void h.offsetWidth; h.classList.add('hop'); };
function burst(stage, x, b, n = 26) { if (calm) return; const cs = ['#ff5a3c', '#2f5bff', '#ffd21f', '#8fdda3', '#ff9ec4', '#fffdf8'];
  for (let i = 0; i < n; i++) { const e = mk('i', 'bit'); e.style.cssText = `left:${x}%;bottom:${b}%;background:${cs[i % 6]}`; stage.append(e); const a = i / n * 6.28, d = 70 + (i * 37 % 90);
    e.animate([{transform:'none'}, {transform:`translate(${Math.cos(a) * d}px,${Math.sin(a) * d - 60}px) rotate(200deg)`, offset:.5}, {transform:`translate(${Math.cos(a) * d * 1.4}px,${Math.sin(a) * d + 190}px) rotate(420deg)`, opacity:0}], {duration:900 + i * 12, easing:'cubic-bezier(.2,.7,.5,1)'}).onfinish = () => e.remove(); } }

/* ---- the bag of power-ups ---- */
const bag = $('#bag');
POW.forEach((k, i) => { const b = mk('button'); b.type = 'button'; b.append(pic(k, 5)); b.title = NAMES[i]; b.setAttribute('aria-label', NAMES[i] + ', not collected yet'); b.onclick = () => goto(i + 1); bag.append(b); });
async function win(i, stage, x, b) {
  const slot = bag.children[i - 1], cv = pic(POW[i - 1], 9), r = stage.getBoundingClientRect(), t = slot.getBoundingClientRect(), z = Math.min(r.width, r.height) * .24;
  burst(stage, x, b);
  if (!calm) { cv.className = 'fly'; cv.style.cssText = `width:${z}px;left:${r.left + r.width * x / 100 - z / 2}px;top:${r.bottom - r.height * b / 100 - z / 2}px`; document.body.append(cv);
    const dx = t.left + t.width / 2 - (r.left + r.width * x / 100), dy = t.top + t.height / 2 - (r.bottom - r.height * b / 100);
    await cv.animate([{transform:'scale(.2)'}, {transform:'scale(1.25) rotate(-6deg)', offset:.25}, {transform:'scale(1.15) rotate(4deg)', offset:.6}, {transform:`translate(${dx}px,${dy}px) scale(${t.width / z})`}], {duration:1350, easing:'ease-in-out', fill:'forwards'}).finished; cv.remove(); }
  G.got.add(i); slot.classList.add('got'); slot.setAttribute('aria-label', NAMES[i - 1] + ', collected'); heroes.forEach(draw); $$('.hero', stage).forEach(e => e.firstChild && hop(e)); won(i, stage); ending(); }
const PROPER = ['zero layers', 'a context layer', 'a closed loop', 'an evaluator', 'a spend cap', 'a moat', 'human in the loop'];
function won(i, stage) { const w = mk('p', 'won', `<b>You won the ${NAMES[i - 1]}.</b> <span>Engineers call ${i === 6 ? 'staying afloat' : 'it'} ${PROPER[i - 1]}.</span>`); $('.ctl', stage.parentNode).append(w); }
const line = (s, t) => { $('.line', s).textContent = t; };
const nextBtn = (s, b) => { b.disabled = false; b.className = 'btn pale'; b.textContent = 'Next'; s.done = true; cool = performance.now() + 450; b.onclick = () => goto(S.indexOf(s) + 1); cue(); };
/* drag sideways or any way, or just tap; never steals an up-and-down swipe */
function drag(e, hit, ok) { let sx, sy, on = false, moved = 0, r, done = false; const fin = () => { if (done) return; done = true; e.classList.remove('nudge'); ok(); };
  e.addEventListener('pointerdown', v => { if (done) return; on = true; moved = 0; sx = v.clientX; sy = v.clientY; r = e.parentNode.getBoundingClientRect(); e.setPointerCapture(v.pointerId); e.classList.remove('nudge'); e.classList.add('held'); });
  e.addEventListener('pointermove', v => { if (!on) return; const x = v.clientX - sx, y = v.clientY - sy; moved = Math.max(moved, Math.hypot(x, y)); e.style.transform = `translate(${x}px,${y}px)`; });
  const up = v => { if (!on) return; on = false; e.classList.remove('held'); const x = (v.clientX - r.left) / r.width * 100; e.style.transform = ''; if (v.type === 'pointerup' && moved > 8 && hit(x, v.clientX - sx)) fin(); };
  e.addEventListener('pointerup', up); e.addEventListener('pointercancel', up); e.addEventListener('click', () => { if (moved < 8 || !moved) fin(); }); return fin; }

/* ---- levels ---- */
const L = [];
L[0] = (s, st, b) => {
  const h = hero(st, {x:50, b:0}), crate = add(st, pic('box', 10), {x:50, b:50, w:31}, 'nudge', 'button'); crate.setAttribute('aria-label', 'Open the crate');
  const p = ad(st, {x:27, b:2, w:36, z:3}, {bg:'#fffdf8'}, 'off'), q = $('#name'), pk = $('.pick', s);
  q.oninput = () => { G.name = q.value; renew(); };
  q.onkeydown = e => { if (e.key === 'Enter') { q.blur(); go(); } };
  Object.keys(SELL).forEach(k => { const c = mk('button'); c.type = 'button'; c.append(pic(k, 4), mk('span', '', SELL[k][0])); c.setAttribute('aria-label', SELL[k][0]); c.setAttribute('aria-pressed', k === G.sell); c.onclick = () => { G.sell = k; $$('button', pk).forEach(x => x.setAttribute('aria-pressed', x === c)); renew(); }; pk.append(c); });
  let once = false;
  async function go() { if (once) return; once = true; b.disabled = true; crate.classList.remove('nudge'); hop(h); await wait(230); burst(st, 50, 66, 40); crate.classList.add('off'); G.open = true; heroes.forEach(draw); h.pose('up'); at(h, {x:70}); p.classList.remove('off'); hop(h); await wait(800); h.pose('stand'); line(s, 'Good start. Win a power-up on every screen and keep growing.'); nextBtn(s, b); ending(); }
  crate.onclick = b.onclick = go;
};
L[1] = (s, st, b) => {
  const xs = [30, 52, 74]; hero(st, {x:11, b:0});
  const cl = [...xs.map(x => add(st, pic('clerk', 8), {x, b:5, w:16, t:'.5s'})), ...xs.map(x => add(st, pic('desk', 8), {x, b:0, w:19, t:'.5s', z:3}))], hn = add(st, pic('horn', 8), {x:23, b:12, w:14, z:6}, 'off'), sc = xs.map(x => add(st, pic('scissors', 6), {x, b:32, w:8, z:7}, 'off'));
  const sh = add(st, pic('shopper', 8), {x:92, b:0, w:17}), p = ad(st, {x:17, b:46, w:30, z:5}), t = say(st, '', {x:80, b:33});
  b.onclick = async () => { b.disabled = true;
    for (let i = 0; i < 3; i++) { at(p, {x:xs[i]}); await wait(620); sc[i].classList.remove('off'); p.ad({lost:[.42, .66, .86][i]}); burst(st, xs[i], 62, 9); await wait(420); sc[i].classList.add('off'); }
    at(p, {x:84}); await wait(600); t.on('Is that a potato?'); line(s, 'Everyone kept a little bit. Now take it to the shopper yourself.'); b.disabled = false; b.textContent = 'Send it straight';
    b.onclick = async () => { b.disabled = true; t.off(); at(p, {t:'0s', x:17}); p.ad({lost:0}); cl.forEach(c => { at(c, {b:-70}); setTimeout(() => c.classList.add('off'), 420); }); hn.classList.remove('off'); await wait(520); at(p, {t:'.45s', x:76}); await wait(520); t.on('I want that.'); sh.replaceChildren(pic('happy', 8)); hop(sh); line(s, 'It got there whole. The big company is still in a meeting.'); await win(1, st, 50, 40); nextBtn(s, b); }; };
};
L[2] = (s, st, b) => {
  let right = false; const wrong = () => ({saree:'shoes', snack:'cream', shoes:'snack', cream:'saree'})[G.sell];
  const bk = add(st, pic('book', 10), {x:46, b:0, w:27}), hp = add(st, pic('helper', 9), {x:88, b:0, w:21}), p = ad(st, {x:70, b:32, w:32, z:3}, {get sell() { return right ? G.sell : wrong(); }, get text() { return right ? label() : 'Some brand'; }, bg:'#d9c3a0'});
  const nt = ['Our colour', 'Our words', 'Never do this'].map((t, i) => { const e = mk('button', 'chip drag' + (i ? '' : ' nudge')); e.type = 'button'; e.textContent = t; at(e, {x:21, b:74 - i * 15, z:8, c:['var(--pink)', 'var(--yellow)', 'var(--paper)'][i], gx:46}); st.append(e); return e; });
  hero(st, {x:14, b:0}); const t = say(st, 'Like this?', {x:72, b:88}); setTimeout(() => t.on(), 400);
  let once = false; const go = async () => { if (once) return; once = true; b.disabled = true; t.off();
    for (const n of nt) { n.style.zIndex = 1; n.classList.remove('nudge'); n.style.bottom = '12%'; n.classList.add('gone'); await wait(320); bk.style.scale = '1.12'; await wait(130); bk.style.scale = ''; }
    const pg = add(st, pic('paper', 7), {x:46, b:14, w:12, z:8}); await wait(60); at(pg, {x:86, b:16}); await wait(620); pg.classList.add('off'); right = true; p.ad({bg:'#ffd21f'}); burst(st, 70, 60, 14); t.on('Oh. Like this.'); line(s, 'Now it knows your colours, your words and your rules.'); await wait(1700);
    t.off(); at(hp, {b:-60}); await wait(650); hp.replaceChildren(pic('helper', 9, {T:'#ff9ec4', B:'#8a6be0'})); at(hp, {b:0}); await wait(700); t.on('New here. Read the book.'); line(s, 'Helpers come and go. The book stays yours.'); await win(2, st, 46, 26); nextBtn(s, b); };
  nt.forEach(n => drag(n, x => x > 30, go)); b.onclick = go;
};
L[3] = (s, st, b) => {
  const PUR = {P:'#8a6be0', R:'#8a6be0', B:'#8a6be0', L:'#b79cff', E:'#ff9ec4'};
  const w = add(st, pic('wheel', 12), {x:35, b:2, w:60, z:1}), hp = add(st, pic('helper', 8), {x:35, b:'calc(2% + 21*var(--q))', w:17, z:3}); hp.style.bottom = 'calc(2% + 21*var(--q))';
  const cs = ['#ffa63d', '#2f5bff', '#ff5a3c'], fk = [70, 82, 94].map((x, i) => add(st, pic('shopper', 8, {A:cs[i]}), {x, b:0, w:15, z:5}));
  const p = ad(st, {x:35, b:0, w:22, z:4}, {bg:'#d9c3a0', foot:'Buy now'}), t = say(st, '', {x:74, b:36}); at(p, {t:'0s'}); w.style.transition = 'none'; const put = a => { p.style.left = `calc(35% + ${(Math.sin(a) * 23).toFixed(2)}*var(--q))`; p.style.bottom = `calc(2% + ${(17 + Math.cos(a) * 25).toFixed(2)}*var(--q))`; }; put(0); p.style.transition = 'none';
  const V = [{bg:'#d9c3a0', foot:'Buy now'}, {bg:'#8fdda3', foot:'In purple too', tint:PUR}, {bg:'#ffd21f', foot:'Look closer', tint:PUR, zoom:1.18}], Q = ['Got it in purple?', 'Can I see it closer?', 'I want that.'];
  const M = ['Someone asked for purple. The next ad has purple.', 'Someone wanted a closer look. In we go.', 'Every lap is better, and quicker. Every sale teaches the next ad.'];
  const spin = () => new Promise(done => { if (calm) return done(); const t0 = performance.now(), D = [1900, 1300, 800][lap]; (function f(n) { const k = Math.min(1, (n - t0) / D), e = k < .5 ? 2 * k * k : 1 - (2 - 2 * k) ** 2 / 2, a = e * 6.283; put(a); w.style.rotate = e * 360 + 'deg'; k < 1 ? requestAnimationFrame(f) : done(); })(t0); });
  let lap = 0; b.onclick = async () => { b.disabled = true; t.off(); p.ad(V[lap]); burst(st, 35, 70, 8); await wait(250); await spin();  for (let i = 0; i <= lap; i++) { fk[i].replaceChildren(pic('happy', 8, {A:cs[i]})); hop2(fk[i]); const c = add(st, pic('coin', 6), {x:70 + i * 12, b:30, w:8, z:8}); await wait(120); at(c, {b:52}); setTimeout(() => c.classList.add('off'), 700); }
    t.on(Q[lap]); line(s, M[lap]); lap++; await wait(500);
    if (lap < 3) { b.disabled = false; b.textContent = lap === 1 ? 'Run it again' : 'Once more'; } else { await wait(700); await win(3, st, 35, 35); nextBtn(s, b); } };
  const hop2 = e => { e.classList.remove('hero', 'hop'); void e.offsetWidth; e.classList.add('hero', 'hop'); };
  };
L[4] = (s, st, b) => {
  const hp = add(st, pic('helper', 9), {x:16, b:0, w:22}), WR = {P:'#8a6be0', R:'#2f5bff', B:'#ff5a3c', L:'#ff9ec4', E:'#ffa63d'}, hue = {saree:['purple', 'pink'], snack:['blue', 'red'], shoes:['red', 'blue'], cream:['pink', 'green']}, p = ad(st, {x:45, b:8, w:40, z:3}, {tint:WR}), cr = add(st, pic('cross', 9), {x:45, b:0, w:22, z:4}, 'off');
  const star = add(st, pic('star', 11), {x:45, b:13, w:37, z:6}, 'drag nudge', 'button'); star.setAttribute('aria-label', 'Peel the star'); const jd = add(st, pic('judge', 9), {x:84, b:0, w:27, z:3}), t = say(st, 'I did great!', {x:15, b:42}), c = say(st, '', {x:62, b:44}), v = say(st, '', {x:84, b:52}, 'r'); setTimeout(() => t.on(), 400);
  
  let once = false; const go = async () => { if (once) return; once = true; b.disabled = true; t.off(); at(star, {x:12, b:75}); star.style.rotate = '-70deg'; await wait(350); star.classList.add('off'); cr.classList.remove('off'); at(cr, {x:62}); c.on(`The ad was ${hue[G.sell][0]}. Mine is ${hue[G.sell][1]}!`); line(s, 'Oops. The ad shows the wrong colour, and a customer is upset.'); await wait(2000);
    v.on('Again!'); hop(jd); await wait(1200); c.off(); await wait(300); p.ad({tint:null}); cr.replaceChildren(pic('happy', 9, {A:'#ff5a3c'})); burst(st, 45, 45, 14); t.on('Fixed it.'); await wait(1000); v.className = 'say r y2'; v.on('Yes!'); line(s, 'One makes it. Another marks it. Then you ask a real customer.'); cr.classList.add('off'); await win(4, st, 84, 30); nextBtn(s, b); };
  drag(star, (x, d) => Math.abs(d) > 40, go); b.onclick = go;
};
L[5] = (s, st, b) => {
  const sg = add(st, mk('span', 'plate', 'Please stop'), {x:46, b:0, w:25, z:2}, 'sgn knock'), ct = add(st, pic('cart', 9), {x:36, b:0, w:26, z:4}, 'cart roll'), hp = add(st, pic('helper', 9), {x:36, b:0, w:19, z:3}, 'cart roll push'); ct.prepend(mk('span', 'plate mon', 'Ad money'));
  const wl = add(st, pic('brick', 9), {x:80, b:52, w:25, z:5}, 'drag nudge free', 'button'); wl.setAttribute('aria-label', 'Drop the wall'); const bl = mk('div', 'bill'); st.append(bl); const be = add(st, pic('bell', 8), {x:50, b:60, w:17, z:6}, 'off'), t = say(st, '', {x:30, b:44}); const h5 = hero(st, {x:11, b:0, z:2}); const p = ad(st, {x:20, b:58, w:22, z:1}, {}); 
  let once = false; const go = async () => { if (once) return; once = true; b.disabled = true; wl.classList.remove('nudge'); at(wl, {x:78, b:0, t:'.25s'}); await wait(260); burst(st, 74, 6, 12); sg.classList.remove('knock'); sg.classList.add('off'); [ct, hp].forEach(e => { e.classList.remove('roll'); e.classList.add('stop'); }); line(s, 'The limit is built in. Nobody has to be polite.'); await wait(900);
    bl.innerHTML = '<b>The bill</b><span>Limit: 500</span><span>Spent: 500</span><span class="yes">You said: ?</span>'; bl.classList.add('out'); await wait(1300); at(p, {b:100}); p.classList.add('off'); be.classList.remove('off'); be.classList.add('nudge'); t.on('Can I spend a bit more?'); line(s, 'It hit your limit, so it rings and waits for you.');
    s.asks = true; cue(); const c = $('.ctl', s), y = mk('button', 'btn pale', 'Yes, a bit'), n = mk('button', 'btn', 'No'); b.hidden = true; b.style.display = 'none'; c.append(y, n); const ans = a => async () => { s.asks = false; cue(); y.remove(); n.remove(); b.style.display = ''; b.hidden = false; b.disabled = true; be.classList.remove('nudge'); t.on(a ? 'Got it. A bit.' : 'Got it. No.'); bl.innerHTML = a ? '<b>The bill</b><span>Limit: 550</span><span>Spent: 500</span><span>You said: a bit</span>' : '<b>The bill</b><span>Limit: 500</span><span>Spent: 500</span><span>You said: no</span>'; if (a) { at(wl, {x:88}); [ct, hp].forEach(e => e.classList.add('bit2')); } line(s, 'Your answer goes in the book. Next time it knows.'); await wait(500); await win(5, st, 78, 28); nextBtn(s, b); }; y.onclick = ans(1); n.onclick = ans(0); };
  drag(wl, () => true, go); b.onclick = go;
};
L[6] = (s, st, b) => {
  [[26, 60, 40, '#e9d9ff', 0], [68, 78, 70, '#fffdf8', 1]].forEach(([x, wd, h, c, f]) => { const e = mk('i', f ? 'hill flat' : 'hill'); at(e, {x, wd, h, c}); st.append(e); });
  add(st, pic('shop', 8), {x:54, b:64, w:21, z:3}); const h = hero(st, {x:86, b:64, z:3}), bo = add(st, pic('boat', 9), {x:15, b:-1, w:25, z:7, t:'.12s'}), hp = add(st, pic('helper', 9), {x:14, b:6, w:13, z:6, t:'.12s'}), p = ad(st, {x:68, b:64, w:14, z:4}, {});
  const low = [['The same ads', 16, 24], ['Free templates', 42, 3], ['Old tools', 76, 5], ['Copied captions', 42, 14], ['Clever prompts', 74, 17]].map(([t, x, bt], i) => { const e = mk('span', 'chip', t); at(e, {x, b:bt, c:['#d9c3a0', '#fffdf8'][i % 2], z:4}); e.bt = bt; st.append(e); return e; });
  const hi = [['Your name', 55, 55, 'var(--yellow)'], ['Your customers', 82, 54, 'var(--pink)'], ['Your recipe', 54, 45, 'var(--green)'], ['Their trust', 82, 44, 'var(--orange)']].map(([t, x, bt, c]) => { const e = mk('span', 'chip', t); at(e, {x, b:bt, c, z:4}); st.append(e); return e; });
  const wt = mk('i', 'tide'); at(wt, {lv:0}); st.append(wt); const r = $('#tide'); let once = false;
  const set = async v => { at(wt, {lv:v}); const top = v * .46 - 2; at(bo, {b:Math.max(-1, top - 4)}); at(hp, {b:Math.max(6, top + 3)}); low.forEach(e => e.classList.toggle('sunk', top > e.bt + 6)); if (v >= 88 && !once) { once = true; r.disabled = true; b.disabled = true; hi.forEach(e => e.classList.add('nudge')); line(s, 'Everyone can rent the same tools. Nobody can rent your name.'); await wait(500); await win(6, st, 15, 45); nextBtn(s, b); } };
  r.oninput = () => set(+r.value); b.onclick = async () => { b.disabled = true; for (let v = +r.value; v <= 90; v += calm ? 90 : 1.5) { r.value = v; set(v); await wait(16); } r.value = 90; set(90); };
};
L[7] = (s, st, b) => {
  const h = hero(st, {x:50, b:0}), K = ['Money', 'Hard calls', 'Promises', 'The facts'].map((t, i) => { const e = add(st, pic('key', 7, {Y:['#ffd21f', '#8fdda3', '#a6d2ff', '#fffdf8'][i]}), {x:[13, 28, 72, 87][i], b:[25, 43, 43, 25][i], w:17, z:3, t:'.5s'}); e.append(mk('span', 'keyt', t)); return e; });
  add(st, pic('helper', 8), {x:14, b:0, w:16}); add(st, pic('helper', 8, {T:'#ff9ec4', B:'#8a6be0'}), {x:86, b:0, w:16}); 
  let tm, once = false; const go = async () => { if (once) return; once = true; b.disabled = true; h.pose('up'); for (const [i, k] of K.entries()) { at(k, {x:[22, 38, 62, 78][i], b:[54, 72, 72, 54][i], w:19}); await wait(230); } hop(h); line(s, 'The helpers ask. You decide the money, the hard calls, the promises and the facts.'); await wait(700); b.classList.remove('hold', 'in'); await win(7, st, 50, 45); h.pose('stand'); nextBtn(s, b); };
  const dn = () => { if (once) return; b.classList.add('in'); tm = setTimeout(go, calm ? 0 : 700); }, up = () => { clearTimeout(tm); if (!once) b.classList.remove('in'); };
  b.onpointerdown = dn; ['pointerup', 'pointerleave', 'pointercancel'].forEach(k => b.addEventListener(k, up)); b.oncontextmenu = e => e.preventDefault(); b.onclick = e => { if (!e.detail) go(); };
};
/* ---- the ending ---- */
const fin = $('#end .stage'); let eh;
function ending() { if (!eh) return; at(eh, {w:(G.open ? 40 + G.got.size * 5 : 30) * (innerWidth < innerHeight ? .8 : .86)}); bt.style.cssText = G.got.has(6) ? '' : 'filter:brightness(0);opacity:.25'; $('#big').textContent = label(); $('#got').textContent = G.open ? 'GOT BIG.' : 'COULD BE BIG.'; $('#end .line').textContent = G.open ? 'That is a Hyperbrand. A small team, AI helpers, and you as the boss.' : 'Go back up and open the crate.';  $$('.hand', fin).forEach((h, i) => { $('canvas', h).style.cssText = G.got.has(h.n + 1) ? '' : 'filter:brightness(0);opacity:.25'; }); tag.textContent = label(); fit(); }
let tag, bt;
function buildEnd() { const ph = innerWidth < innerHeight; (ph ? [13, 27, 37, 63, 73, 87] : [7, 19, 31, 69, 81, 93]).forEach((x, i) => { const n = [0, 1, 2, 3, 4, 6][i], h = mk('div', 'hand'); h.setAttribute('aria-hidden', 'true'); at(h, {x}); h.style.bottom = (innerWidth < innerHeight ? [-6, 16, 40, 40, 16, -6] : [-26, -4, -34, -34, -4, -26])[i] + '%'; const c = pic(POW[n], 8); h.append(c, Object.assign(new Image(), {src:`img/b/grip-${i}.webp`, alt:'', loading:'lazy'})); h.n = n; fin.append(h); });
  eh = add(fin, Hero.make('big', 'up', 10), {x:50, b:0, w:74, z:3}); eh.classList.add('giant'); tag = mk('span', 'nametag'); bt = pic('boat', 8); bt.classList.add('hat'); eh.append(bt, tag); }
/* ---- fit headlines to their column ---- */
function fit() { const ph = innerWidth <= innerHeight; $$('.lv .hd,.fin .hd').forEach(h => { const F = h.closest('.fin'), box = F ? innerWidth * (ph ? .9 : .7) : ph ? innerWidth * .9 : h.clientWidth, cap = F ? innerHeight * (ph ? .11 : .125) : ph ? Math.min(innerHeight * .1, 96) : innerHeight * .19; $$('span', h).forEach((e, i) => { e.style.setProperty('--fs', '100px'); const w = e.getBoundingClientRect().width; e.style.setProperty('--fs', Math.min(cap, 97 * box / w).toFixed(1) + 'px'); }); });
  if (ph) $$('.lv').forEach(s => { const a = $('.line', s), c = $('.ctl', s); s.style.setProperty('--wh', a.offsetHeight + c.offsetHeight - 2 + 'px'); }); else $$('.lv').forEach(s => s.style.removeProperty('--wh')); }
function renew() { posters.forEach(p => poster(p.cv, p.how)); ending(); }

/* ---- after the game ---- */
const CARDS = [['book', 'Unilever', 'Keeps one master 3D copy of each product, so every ad starts from the same truth.', 'https://www.unilever.com/news/press-and-media/press-releases/2025/unilever-reinvents-product-shoots-with-digital-twins-and-ai/', 'var(--yellow)'],
['wheel', 'Stitch Fix', 'AI drafts the ad headlines. Copywriters fix them, and what they know tunes the tool.', 'https://multithreaded.stitchfix.com/blog/2023/03/06/expert-in-the-loop-generative-ai-at-stitch-fix/', 'var(--pink)'],
['stamp', 'Zalando', 'An AI judge checks the shop search before a new country opens. People fix what it finds.', 'https://engineering.zalando.com/posts/2026/03/search-quality-assurance-with-llm-judge.html', 'var(--green)'],
['sign', 'L\u2019Oreal', 'Has a written rule: no made-up AI faces, skin or hair to sell what a product does.', 'https://www.loreal.com/en/articles/science-and-technology/loreals-creaitech/', 'var(--orange)']];
CARDS.forEach(([k, n, t, u, c], i) => { const l = mk('li'); at(l, {c, r:[-1.2, .8, -.6, 1.2][i] + 'deg'}); l.append(pic(k, 8)); l.insertAdjacentHTML('beforeend', `<h3>${n}</h3><p>${t}</p><a href="${u}">See for yourself</a>`); $('.cards').append(l); });
const TILES = [['clerk', 'Lossy handoff', 'Each person who passes an idea on loses a bit of it.'], ['horn', 'Zero layers', 'The owner tells the helpers directly.'], ['book', 'Context layer', 'What your brand knows, written down. Swap the AI, keep this.'], ['paper', 'Retrieval', 'Hand over only the pages this job needs.'], ['helper', 'Agent', 'Software with a goal, some tools and permission to try.'], ['cart', 'Harness', 'The tools around the AI. They get rebuilt when the AI gets better.'],
['wheel', 'Closed loop', 'What happened last time changes what you do next.'], ['ear', 'Telemetry', 'Hearing what shoppers do, as they do it.'], ['hammer', 'Self-improvement', 'Better work helps you build better tools.'], ['judge', 'Evaluator', 'Whoever checks the work did not make it.'], ['star', 'Reward hacking', 'Chasing the score and forgetting the customer.'], ['cross', 'Reality audit', 'Ring a real customer. Ask how it went.'],
['bricks', 'Spend cap', 'A limit in the code that nobody can talk round.'], ['key', 'Least privilege', 'Each helper gets the one key it needs.'], ['roll', 'Audit log', 'A bill for everything. Nobody can edit it.'], ['bell', 'Exception halt', 'When a job hits a limit, it stops and asks you.'], ['wave', 'Commoditisation', 'What everyone can copy gets cheap.'], ['clock', 'Three clocks', 'AI moves fast. Shoppers move slowly. You choose your speed.']];
TILES.forEach(([k, n, t]) => { const l = mk('li'), b = mk('button'); b.type = 'button'; b.setAttribute('aria-expanded', 'false'); b.append(pic(k, 7), mk('span', '', n), mk('span', 'bk', t)); b.onclick = () => b.setAttribute('aria-expanded', b.getAttribute('aria-expanded') !== 'true'); l.append(b); $('.tiles').append(l); });
/* ---- one screen at a time. A scroll plays the whole scene; when it has finished, the next scroll brings the next sheet ---- */
$$('.lv').forEach((s, i) => { const f = mk('i', 'far'); f.style.setProperty('--n', i); s.prepend(f); }); $$('.lv,.fin,.more').forEach((s, i) => { if (i) s.append(mk('i', 'edge')); });
const S = [...$$('.lv'), $('#end')], root = document.documentElement, main = $('#game'), bar = $('#cue');
let cur = 0, moving = false, cool = 0, locked = false;
const top = i => main.offsetTop + i * S[0].offsetHeight, now = () => performance.now();
const spot = () => Math.max(0, Math.min(8, Math.round((scrollY - main.offsetTop) / S[0].offsetHeight)));
const inGame = () => scrollY < top(8) - 2;
function mode() { locked = !calm && innerHeight >= 520; root.classList.toggle('lock', locked); }
function cue() { const s = S[cur], g = cur < 8 && inGame() || moving && cur < 8; bar.classList.toggle('on', g); root.dataset.at = scrollY > top(8) + innerHeight * .5 ? 'after' : cur; if (!g) return;
  const b = $('[data-go]', s), busy = b.disabled && !s.done && !s.asks; bar.dataset.s = s.done ? 'done' : busy || s.playing && !s.asks ? 'busy' : 'wait';
  bar.children[1].textContent = s.done ? 'Scroll for the next one' : s.asks ? 'Scroll to say yes' : bar.dataset.s === 'busy' ? 'Playing' : 'Scroll to play'; bar.children[2].hidden = !!s.done; }
function goto(i) { i = Math.max(0, Math.min(8, i)); const a = scrollY, z = top(i), far = Math.abs(i - cur) > 1; cur = i; if (document.activeElement && document.activeElement.closest('.lv') && document.activeElement.closest('.lv') !== S[i]) document.activeElement.blur();
  if (calm || far) { scrollTo({top:z, behavior:'instant'}); cool = now() + 500; cue(); return; }
  moving = true; cue(); const t0 = now(), D = 720; (function f() { const k = Math.min(1, (now() - t0) / D), e = k < .5 ? 4 * k ** 3 : 1 - (2 - 2 * k) ** 3 / 2; scrollTo({top:a + (z - a) * e, behavior:'instant'}); if (k < 1) requestAnimationFrame(f); else { moving = false; cool = now() + 250; cue(); } })(); }
async function play(s) { if (s.playing || s.done) return; s.playing = true; const b = $('[data-go]', s); cue();
  while (!s.done) { if (s.stop) break; if (!b.disabled && !b.hidden) { b.click(); cue(); await wait(350); } await wait(120); if (!s.done && !b.disabled && !b.hidden) await wait(650); } s.playing = false; cue(); }
function gesture(d) { if (moving || now() < cool) return false; const s = S[cur]; if (d < 0) { if (!cur) return false; goto(cur - 1); return true; }
  if (cur > 7) return false; if (s.done) { goto(cur + 1); return true; }
  if (s.asks) { const y = $('.ctl .pale', s); if (y) y.click(); cool = now() + 500; return true; }
  if (s.playing || $('[data-go]', s).disabled) return false; play(s); cool = now() + 500; return true; }
let last = 0, size = 0, held = 0;
addEventListener('wheel', e => { if (locked && !e.ctrlKey && cur === 8 && now() < cool + 350 && e.deltaY > 0) { cool = Math.max(cool, now() - 200); e.preventDefault(); return; } if (!locked || e.ctrlKey || !inGame() && !moving && !(e.deltaY < 0 && scrollY <= top(8) + 2)) return; e.preventDefault(); if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
  const d = Math.abs(e.deltaY) * (e.deltaMode === 1 ? 30 : 1), t = now(), fresh = t - last > 150 || d > size * 1.6 + 6 || t - held > 1100 && d >= 40; last = t; size = size * .6 + d * .4;
  if (d > 3 && fresh && gesture(Math.sign(e.deltaY))) held = t; }, {passive:false});
let ty = null, tx = 0; addEventListener('touchstart', e => { const t = e.touches[0]; ty = locked && inGame() && e.touches.length === 1 && !e.target.closest('input[type=range],.free,#bag,.top,.peek') ? t.clientY : null; tx = t.clientX; }, {passive:true});
addEventListener('touchmove', e => { if (ty === null) return; const t = e.touches[0], y = ty - t.clientY; if (Math.abs(y) > 34 && Math.abs(y) > Math.abs(t.clientX - tx) * 1.2) { ty = null; gesture(Math.sign(y)); } }, {passive:true});
addEventListener('keydown', e => { if (!locked || !inGame() || e.metaKey || e.ctrlKey || e.altKey) return; const on = e.target.closest('input,textarea,select'), press = e.target.closest('button,a'), d = {ArrowDown:1, PageDown:1, ArrowUp:-1, PageUp:-1, ' ':e.shiftKey ? -1 : 1}[e.key]; if (!d || on || e.key === ' ' && press) return; e.preventDefault(); if (!e.repeat) gesture(d); });
let rest, was = 0; addEventListener('scroll', () => { if (moving) { was = cur; return; } if (!inGame()) was = 8; clearTimeout(rest); const c = spot(); if (c !== cur) cur = c; cue(); if (locked) rest = setTimeout(() => { if (!moving && inGame() && Math.abs(scrollY - top(spot())) > 2) { cur = was === 8 && scrollY < top(8) - 50 ? Math.min(7, spot()) : spot(); was = cur; const z = top(cur); scrollTo({top:z, behavior:'smooth'}); } }, 220); }, {passive:true});
addEventListener('focusin', e => { const s = e.target.closest('.lv'); if (locked && s && !moving && S.indexOf(s) !== cur) goto(S.indexOf(s)); });
const seeBtn = new MutationObserver(cue); $$('.lv [data-go]').forEach(b => seeBtn.observe(b, {attributes:true, attributeFilter:['disabled']}));
bar.children[2].onclick = () => goto(cur + 1);
/* the menu on a phone */
const mb = mk('button', 'menu', 'Menu'), mp = mk('div', 'slip'); mb.type = 'button'; mb.setAttribute('aria-expanded', 'false'); mp.hidden = true; $$('.top nav a').forEach(a => mp.append(a.cloneNode(true))); $('.top nav').prepend(mb); $('.top').append(mp); mb.onclick = () => { mp.hidden = !mp.hidden; mb.setAttribute('aria-expanded', !mp.hidden); };
$('#again').onclick = () => { scrollTo({top:0, behavior:'instant'}); location.reload(); };
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
const io = new IntersectionObserver(v => v.forEach(e => e.target.classList.toggle('see', e.isIntersecting)));
const start = () => { $$('.lv').forEach((s, i) => { L[i](s, $('.stage', s), $('[data-go]', s)); io.observe(s); }); buildEnd(); renew(); fit(); mode(); cue(); };
Promise.race([document.fonts.load('700 40px Wiggle'), new Promise(r => setTimeout(r, 1500))]).then(start, start);
document.fonts.ready.then(() => { if (eh) { renew(); fit(); } }); let rz; addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => { fit(); mode(); if (locked && inGame()) scrollTo({top:top(cur), behavior:'instant'}); cue(); }, 120); });
window.HB = {G, goto};
})();
