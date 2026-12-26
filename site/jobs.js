/* stories: one toy per story, and the toy is the job we did */
(() => {
  const $ = i => document.getElementById(i), press = (B, k) => B.forEach((b, i) => { b.setAttribute('aria-pressed', i === k); b.classList.toggle('pale', i !== k); });
  /* Cosmix: a pack with two sides */
  const bag = $('pkBag'); if (bag) {
    const turn = () => { const on = bag.getAttribute('aria-pressed') !== 'true'; bag.setAttribute('aria-pressed', on); $('pkBtn').textContent = on ? 'Back to the front' : 'Turn it round'; $('pkSay').textContent = on ? 'This side answers you. So we put this side in the ads.' : 'This side says buy me. Nobody reads this side.'; };
    bag.addEventListener('click', turn); $('pkBtn').addEventListener('click', turn);
  }
  /* Van Heusen: type a shop, the shutter goes up, and it says the name */
  const f = $('shForm'); if (f) {
    const shop = f.parentNode.querySelector('.sh-shop'), box = $('shIn'), name = () => box.value.trim() || 'Your uncle\u2019s shop', fit = (e, t) => { e.textContent = t; e.style.setProperty('--len', Math.max(8, t.length)); };
    const LINES = ['Now do that 10,000 times.', 'Did it breathe before the name? You do.', 'He would put that on the counter.']; let n = 0;
    box.addEventListener('input', () => { shop.classList.remove('up'); fit($('shSign'), name()); });
    f.addEventListener('submit', e => { e.preventDefault(); fit($('shSign'), name()); fit($('shName'), name()); shop.classList.add('up'); $('shSay').textContent = LINES[n++ % LINES.length];
      if (window.speechSynthesis) { speechSynthesis.cancel(); const a = new SpeechSynthesisUtterance('Happy Onam, from all of us at'), b = new SpeechSynthesisUtterance(name()), v = speechSynthesis.getVoices().find(v => /en.IN/i.test(v.lang)); [a, b].forEach(u => { if (v) u.voice = v; u.rate = .92; }); speechSynthesis.speak(a); speechSynthesis.speak(b); } });
    fit($('shSign'), name()); fit($('shName'), name());
  }
  /* CRED: three rules, in any order */
  const rl = $('rlBox'); if (rl) {
    const B = [...$('rlBtns').children], SAY = ['A perfectly good watch, having a bad day.', 'Better. Two to go.', 'Nearly. One more.', 'Now you want it. It is the same watch.'];
    B.forEach((b, i) => b.addEventListener('click', () => { const on = rl.classList.toggle('r' + i); b.setAttribute('aria-pressed', on); b.classList.toggle('pale', !on); $('rlSay').textContent = SAY[B.filter(x => x.getAttribute('aria-pressed') === 'true').length]; }));
  }
  /* Dressfolk: the border, the pallu, then all of it. Straight cuts, like cards in a feed */
  const s3 = $('sw3'); if (s3) {
    const B = [...$('sw3Btns').children], SAY = ['Stop on the border.', 'Then the pallu. Slowly.', 'Then the whole evening. The ads brought back 3x what went in, before you pay for the cloth.'];
    const go = k => { s3.dataset.s = k; press(B, k); $('sw3Say').textContent = SAY[k]; }; B.forEach((b, i) => b.addEventListener('click', () => go(i))); s3.addEventListener('click', () => go((+s3.dataset.s + 1) % 3));
  }
  /* HolyDrip: six doors */
  document.querySelectorAll('.doors button').forEach(b => b.addEventListener('click', () => b.setAttribute('aria-expanded', b.getAttribute('aria-expanded') !== 'true')));
})();
