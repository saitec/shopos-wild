/* Why: making is free, so you get a pile. One, two, four, eight... then somebody has to pick. */
(() => {
  const btn = document.getElementById('mkBtn'), say = document.getElementById('mkSay'), pile = document.getElementById('mkPile'); if (!btn) return;
  const LINES = ['Cost: nothing.', 'Two. Still free.', 'Four. Nobody blinked.', 'Eight. All fine. All the same.', 'Sixteen before lunch.', 'Thirty-two. Which one is good?']; let k = 0, n = 0, good = null;
  const R = (a, b) => a + Math.random() * (b - a);
  function one(i, d) { const e = document.createElement('i'); e.className = 'mk-ad'; e.innerHTML = '<b></b><span>Elevate your everyday</span><em>Shop now</em>'; e.style.cssText = `left:${R(2, 88).toFixed(1)}%;top:${R(4, 74).toFixed(1)}%;--r:${R(-14, 14).toFixed(1)}deg;--d:${d}ms`; pile.append(e); return e; }
  btn.addEventListener('click', () => {
    if (btn.dataset.pick) {
      pile.classList.add('gone'); good = document.createElement('i'); good.className = 'mk-good'; good.innerHTML = '<img src="img/zubbo/toast.webp" alt="" width="820" height="820">'; pile.append(good); say.textContent = 'That took a person. That is the job.'; btn.textContent = 'Again'; delete btn.dataset.pick; btn.dataset.again = 1; return;
    }
    if (btn.dataset.again) { pile.innerHTML = ''; pile.classList.remove('gone'); delete btn.dataset.again; k = 0; n = 0; }
    const add = k ? n : 1; for (let i = 0; i < add; i++) one(n + i, i * 18); n += add; say.textContent = LINES[k]; k++; btn.textContent = k < 6 ? 'Make ' + (n === 1 ? 'another' : n + ' more') : 'Pick the good one'; if (k === 6) btn.dataset.pick = 1;
  });
})();

/* Why: every week beats the last, so the wave keeps growing until it eats the headline. */
(() => {
  const btn = document.getElementById('wkBtn'), say = document.getElementById('wkSay'), pic = document.querySelector('.pp.sea .pp-pic'); if (!btn || !pic) return;
  const W = ['Week 1. A ripple.', 'Week 2. A bit better.', 'Week 5. Somebody noticed.', 'Week 12. Hold my bag.', 'Week 26. Bigger boat, please.', 'Week 52. Surf\'s up.']; let k = 0;
  btn.addEventListener('click', () => { k = (k + 1) % W.length; say.textContent = W[k]; pic.style.setProperty('--wk', (1 + .085 * k * (k + 1) / 2).toFixed(3)); btn.textContent = k === W.length - 1 ? 'Back to week 1' : 'Next week'; });
})();

/* Why: a timesheet you can rip in half. The results were underneath the whole time. */
(() => {
  const ts = document.getElementById('ts'), btn = document.getElementById('tsBtn'); if (!ts) return; const sh = ts.closest('.sheet');
  const pts = [], N = 16; for (let i = 0; i <= N; i++) pts.push([50 + (i % 2 ? 3 : -3) + Math.sin(i * 1.7) * 2.5, i / N * 100].map(v => v.toFixed(1) + '%').join(' '));
  ts.style.setProperty('--ca', `polygon(0 0,${pts.join(',')},0 100%)`); ts.style.setProperty('--cb', `polygon(100% 0,${pts.join(',')},100% 100%)`);
  const rip = () => { const r = sh.classList.toggle('ripped'); btn.textContent = r ? 'Tape it back' : 'Rip it up'; };
  btn.addEventListener('click', rip); ts.addEventListener('click', rip);
})();
