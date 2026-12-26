/* HolyDrip: one shoe on the wall has its star upside down. Find it, then the wall gets bigger. */
(() => {
  const wall = document.getElementById('spotWall'), say = document.getElementById('spotSay'); if (!wall) return;
  const N = [15, 28, 45], R = n => Math.random() * n | 0; let round = 0, bad = 0, t0 = 0, done = false, wrong = 0;
  const NO = ['That one is fine.', 'Nope. Perfectly good shoe.', 'Still fine. Look at the star.', 'You are now rejecting good work.'];
  function deal() {
    const n = N[Math.min(round, 2)]; bad = R(n); done = false; wrong = 0; t0 = 0; wall.dataset.n = n; wall.innerHTML = '';
    for (let i = 0; i < n; i++) { const b = document.createElement('button'); b.type = 'button'; b.style.setProperty('--i', i); b.style.setProperty('--r', (Math.random() * 3 - 1.5).toFixed(1) + 'deg'); b.setAttribute('aria-label', i === bad ? 'Sneaker ' + (i + 1) + ', star pointing down' : 'Sneaker ' + (i + 1) + ', star pointing up'); b.innerHTML = '<img src="img/stories/' + (i === bad ? 'shoe-bad.webp' : 'shoe-ok.webp') + '" width="420" height="300" alt="">'; b.addEventListener('click', () => pick(b, i)); wall.append(b); }
  }
  function pick(b, i) {
    if (done) return deal2(); if (!t0) t0 = seen;
    if (i !== bad) { say.textContent = NO[Math.min(wrong++, 3)]; b.classList.remove('no'); void b.offsetWidth; b.classList.add('no'); return; }
    done = true; const s = Math.max(.6, (performance.now() - t0) / 1000); b.classList.add('got'); wall.classList.add('over'); round++;
    say.innerHTML = `Got it in ${s.toFixed(1)} seconds. ${['Lovely. Now do 1,400. Every day. For a month.', 'Good eye. Your lunch is cold.', 'You are hired. Bring glasses.'][Math.min(round - 1, 2)]} <button type="button" class="btn">${round < 3 ? 'Bigger wall' : 'Again'}</button>`;
    say.querySelector('button').addEventListener('click', deal2);
  }
  const deal2 = () => { wall.classList.remove('over'); say.textContent = 'Same again. One star is upside down.'; seen = performance.now(); deal(); };
  let seen = performance.now(); new IntersectionObserver((es, o) => { if (es.at(-1).isIntersecting) { seen = performance.now(); o.disconnect(); } }, { threshold: .5 }).observe(wall); deal();
})();
