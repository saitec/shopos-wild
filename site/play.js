/* The toys on "Tell me more" and "Culture". */
(function () {
  const $ = id => document.getElementById(id), $$ = s => [...document.querySelectorAll(s)], calm = Kit.calm;
  const seen = (el, on, off) => new IntersectionObserver(es => es.forEach(e => e.isIntersecting ? on() : off && off()), { threshold: .15 }).observe(el);
  const wobble = (el, d = 14) => { if (!calm.matches) el.animate([{ rotate: '0deg' }, { rotate: d + 'deg' }, { rotate: -d * .7 + 'deg' }, { rotate: d * .3 + 'deg' }, { rotate: '0deg' }], { duration: 420, easing: 'ease-out' }); };

  /* the runway: tap a model and they stop and tell you what the shop learned */
  $$('.mo').forEach(b => b.addEventListener('click', () => { const on = b.classList.contains('pose'); $$('.mo').forEach(x => x.classList.remove('pose')); b.classList.toggle('pose', !on); b.parentElement.classList.toggle('held', !on); wobble(b.querySelector('img'), 6); }));

  /* the high striker: every hit is one more go at the same ad */
  const tower = $('tower'); if (tower) {
    const said = ['New first line. People stopped scrolling.', 'Better picture. People clicked.', 'A page that answers the question. Into the basket it went.', 'One honest review next to the button. Sold.', 'Now do it again with the next one. That is the job.'], b = $('hit'), arm = b.querySelector('img'), say = $('hitSay'); let n = 0, busy = false;
    b.addEventListener('click', () => {
      if (busy) return; busy = true; if (n === 4) n = -1; n++; const quick = calm.matches;
      if (!quick) arm.animate([{ rotate: '0deg' }, { rotate: '34deg', offset: .45, easing: 'cubic-bezier(.6,0,1,.6)' }, { rotate: '-58deg', offset: .7 }, { rotate: '0deg' }], { duration: 520 });
      setTimeout(() => { tower.dataset.n = n; tower.style.setProperty('--n', n); say.textContent = n === 0 ? said[4] : said[n - 1]; b.querySelector('b').textContent = n === 4 ? 'Again' : n === 0 ? 'Hit it' : 'Harder'; if (n === 4) setTimeout(() => { wobble(tower.querySelector('.ding'), 26); document.querySelector('.striker').classList.add('sold'); }, quick ? 0 : 420); else document.querySelector('.striker').classList.remove('sold'); busy = false; }, quick ? 0 : 350);
    });
  }

  /* the phone: it rings, then the answer comes out letter by letter */
  const answer = $('answer'); if (answer) {
    const tel = document.querySelector('.tel'), out = answer.firstElementChild; let run = 0;
    $$('.calls button').forEach(b => b.addEventListener('click', () => {
      const me = ++run, a = b.dataset.a; $$('.calls button').forEach(x => x.classList.toggle('on', x === b)); if (calm.matches) { out.textContent = a; return; }
      out.textContent = 'Ring ring.'; tel.animate(Array.from({ length: 15 }, (_, i) => ({ transform: `translate(${i % 2 ? 7 : -7}px,${i % 3 ? -5 : 0}px) rotate(${i % 2 ? 2.5 : -2.5}deg)` })).concat({ transform: 'none' }), { duration: 640 });
      setTimeout(() => { let i = 0; (function type() { if (me !== run) return; out.textContent = a.slice(0, i += 2); if (i < a.length) setTimeout(type, 26); })(); }, 700);
    }));
  }

  /* films play only while you can see them */
  $$('video.tv').forEach(v => { if (!calm.matches) seen(v, () => { if (!v.src) v.src = v.dataset.src; v.play().catch(() => {}); }, () => v.pause()); });

  /* the culture: eight microbes with a mind each. Feed them and see */
  const lab = $('lab'); if (lab) {
    const box = $('bugs'), says = { idea: ['Oh, they like that one.', 'It is multiplying. We are so sorry.', 'Look at them go.'], brief: ['A good brief. Everybody knows where to stand.', 'Look, a queue. Voluntarily.'], meet: ['And they are asleep.', 'This could have been an email.'] }, turn = {}; let bugs = [], W = 0, H = 0, mood = 'roam', until = 0, going = false, target = null, last = 0;
    const size = () => { W = box.clientWidth; H = box.clientHeight; };
    const add = (img, x, y) => { const b = { el: img, x, y, a: Math.random() * 6.3, v: 46 + Math.random() * 50, r: 0, s: 1, k: Math.random() * 9 }; bugs.push(b); return b; };
    const place = () => { size(); $$('.bug').forEach((img, i) => add(img, W * (.1 + .115 * i), H * (.24 + .5 * ((i * .37) % 1)))); draw(0); };
    function draw(t) { bugs.forEach((b, i) => { const hop = mood === 'idea' ? Math.abs(Math.sin(t / 130 + b.k)) * 46 : mood === 'meet' ? 0 : Math.abs(Math.sin(t / 190 + b.k)) * 9, tilt = mood === 'meet' ? (i % 2 ? 88 : -88) : Math.sin(t / 190 + b.k) * (mood === 'idea' ? 16 : 6); b.r += (tilt - b.r) * .16; b.s += (1 - b.s) * .08; b.el.style.transform = `translate(${b.x}px,${b.y - hop}px) translate(-50%,-50%) rotate(${b.r.toFixed(1)}deg) scale(${b.s.toFixed(3)})`; }); }
    function step(t) {
      if (!going) return; const dt = Math.min(.05, (t - last) / 1000 || 0); last = t; if (mood !== 'roam' && t > until) { mood = 'roam'; target = null; }
      bugs.forEach((b, i) => {
        let tx = null, ty; if (mood === 'brief') { tx = W * (.5 + (i - (bugs.length - 1) / 2) * Math.min(.1, .86 / bugs.length)); ty = H * .42; } else if (target) { const q = i / bugs.length * 6.28; tx = target.x + Math.cos(q) * 110; ty = target.y + Math.sin(q) * 74; }
        if (mood === 'meet') return; if (tx !== null) { b.x += (tx - b.x) * Math.min(1, dt * 4); b.y += (ty - b.y) * Math.min(1, dt * 4); return; }
        b.a += (Math.random() - .5) * 2.4 * dt * 3; b.x += Math.cos(b.a) * b.v * dt; b.y += Math.sin(b.a) * b.v * dt * .6; const m = 50; if (b.x < m || b.x > W - m) { b.a = Math.PI - b.a; b.x = Math.min(W - m, Math.max(m, b.x)); } if (b.y < H * .1 || b.y > H * .92) { b.a = -b.a; b.y = Math.min(H * .92, Math.max(H * .1, b.y)); }
      }); draw(t); requestAnimationFrame(step);
    }
    const feed = (f, at) => {
      const now = performance.now(), k = turn[f] = (turn[f] ?? -1) + 1; mood = f; until = now + (f === 'meet' ? 3400 : 3000); target = at || null; $('labSay').textContent = says[f][k % says[f].length]; bugs.forEach(b => b.s = f === 'idea' ? 1.35 : 1);
      if (f === 'idea' && bugs.length < 14 && !at) bugs.slice().sort(() => Math.random() - .5).slice(0, 3).forEach(b => { const c = b.el.cloneNode(); c.classList.add('kid'); box.append(c); add(c, b.x + 30, b.y).s = .1; });
      if (calm.matches) { if (f === 'brief') bugs.forEach((b, i) => { b.x = W * (.5 + (i - (bugs.length - 1) / 2) * Math.min(.1, .86 / bugs.length)); b.y = H * .42; }); if (f === 'meet') bugs.forEach((b, i) => b.r = i % 2 ? 88 : -88); draw(0); }
    };
    const dishes = $$('.menu button'), lit = f => dishes.forEach(x => { x.classList.toggle('pale', x.dataset.f !== f); x.setAttribute('aria-pressed', x.dataset.f === f); }); dishes.forEach(b => b.addEventListener('click', () => { lit(b.dataset.f); feed(b.dataset.f); }));
    box.addEventListener('click', e => { const r = box.getBoundingClientRect(); lit('idea'); feed('idea', { x: e.clientX - r.left, y: e.clientY - r.top }); });
    addEventListener('resize', () => { const w = W, h = H; size(); bugs.forEach(b => { b.x *= W / w || 1; b.y *= H / h || 1; }); draw(0); });
    place(); seen(lab, () => { if (!going && !calm.matches) { going = true; last = performance.now(); requestAnimationFrame(step); } }, () => going = false);
  }

  /* a weird idea becomes a letter, ready to send from their own email */
  const odd = $('odd'); if (odd) odd.addEventListener('submit', e => { e.preventDefault(); const t = $('ideaText'), v = t.value.trim(), err = odd.querySelector('.err'); if (!v) { err.textContent = 'The postbox is still hungry.'; t.setAttribute('aria-invalid', 'true'); t.focus(); return; } t.removeAttribute('aria-invalid'); const go = () => { const a = document.createElement('a'); a.href = 'mailto:hi@shopos.ai?subject=' + encodeURIComponent('A weird idea') + '&body=' + encodeURIComponent('My weird idea is ' + v); a.textContent = 'hi@shopos.ai'; err.textContent = 'Your email has it. If nothing opened: '; err.append(a); a.click(); }; if (calm.matches) return go(); wobble(document.querySelector('.pbox'), 9); setTimeout(go, 420); });
})();
/* the jar: one line at a time, and it grows when somebody feeds it. It shrinks the once, when somebody measures it */
(function () {
  const s = document.getElementById('jarup'); if (!s || Kit.calm.matches) return;
  const li = [...s.querySelectorAll('li')], jar = s.querySelector('.jarup-jar'), SIZE = [.5, .66, .4, .82, 1]; let at = -1, wait = false;
  const go = () => { wait = false; const r = s.getBoundingClientRect(), p = Math.min(.999, Math.max(0, -r.top / (r.height - innerHeight))), k = Math.floor(p * li.length); if (k === at) return; at = k; li.forEach((l, i) => l.classList.toggle('on', i === k)); jar.style.setProperty('--s', SIZE[k]); jar.style.rotate = [0, -4, 5, -3, 2, 0, 0][k] + 'deg'; };
  addEventListener('scroll', () => { if (!wait) { wait = true; requestAnimationFrame(go); } }, { passive: true }); go();
})();
