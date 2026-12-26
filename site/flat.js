/* Why: AI flattens. Things drop in front of the steamroller and come out as content. The crab does not. */
(() => {
  const btn = document.getElementById('flBtn'), say = document.getElementById('flSay'), pit = document.getElementById('flPit'), pic = document.querySelector('#part-4 .pp-pic'); if (!btn || !pic) return;
  const THINGS = [['hotdog', 'A hot dog in a tuxedo. Now a banner.'], ['croissant', 'A croissant on wheels. Now a carousel.'], ['joystick', 'A disco joystick. Now a webinar.'], ['boot', 'A cactus boot. Now a newsletter.'], ['crab', 'The crab said no. That is taste.']];
  let k = 0, busy = false, moves = []; const calm = Kit.calm.matches, D = calm ? 1 : 1000, wait = ms => new Promise(r => setTimeout(r, calm ? 0 : ms));
  // where the roller is really drawn, whatever the screen did to its box
  function where() { const p = pit.getBoundingClientRect(), nr = pic.naturalWidth / pic.naturalHeight, bw = pic.offsetWidth, bh = pic.offsetHeight, w = getComputedStyle(pic).objectFit === 'contain' ? Math.min(bw, bh * nr) : bw, r = pic.getBoundingClientRect(), mid = r.left + r.width / 2 - at, strip = document.querySelector('#part-4 .lo i') || document.querySelector('#part-4 .lo'), foot = Math.min(r.top + r.height, strip.getBoundingClientRect().top + strip.offsetHeight * .16); return { w, h: w / nr, left: mid - w / 2 - p.left, foot: foot - p.top }; }
  let at = 0;
  function roll(to, ms, ease, tilt = 0) { const a = pic.animate({ translate: [`${at}px 0`, `${to}px 0`], rotate: ['0deg', `${tilt}deg`, '0deg'] }, { duration: calm ? 1 : ms, easing: ease, fill: 'forwards' }); moves.push(a); at = to; return a.finished.catch(() => {}); }
  function reset() { moves.forEach(a => a.cancel()); moves = []; at = 0; k = 0; pit.innerHTML = ''; say.textContent = ''; }
  // what comes out: the same four dull things, whatever went in
  const CARD = { hotdog: ['banner', '<b></b><span>Shop now</span>'], croissant: ['carousel', '<b></b><b></b><b></b><i></i>'], joystick: ['webinar', '<b></b><span>Register</span>'], boot: ['letter', '<b></b><i></i><i></i><i></i><span>Read more</span>'] };
  const press = on => pit.querySelectorAll('.fl-card').forEach(c => c.classList.toggle('sat', on));
  async function go() {
    if (k >= THINGS.length) reset();
    const g = where(), [name, line] = THINGS[k], crab = name === 'crab', size = g.w * (crab ? .3 : .26), spot = Math.min(g.left + g.w * .62, pit.clientWidth * .66), back = Math.min(0, spot - size * .5 - (g.left + g.w)), floor = pit.clientHeight - g.foot;
    if (at !== back) await roll(back, 300, 'cubic-bezier(.4,0,.2,1)');
    const e = document.createElement('img'); e.src = `img/odd/${name}.webp`; e.alt = ''; e.className = 'fl'; e.style.cssText = `width:${size}px;left:${spot - size / 2}px;bottom:${floor + (crab ? size * .3 : 0)}px`; pit.append(e); try { await e.decode(); } catch (_) {}
    e.animate({ translate: ['0 -70vh', '0 0'], scale: ['1', '1.12 .84', '1'] }, { duration: 320 * D / 1000, easing: 'cubic-bezier(.5,0,.8,.6)' }); await wait(380);
    if (crab) {
      await roll(back + size * .22, 340, 'cubic-bezier(.5,0,.9,.6)'); e.animate({ rotate: ['0deg', '-14deg', '10deg', '-6deg', '0deg'], scale: ['1', '1.3', '1.15', '1.22', '1.2'] }, { duration: calm ? 1 : 620, fill: 'forwards', easing: 'ease-out' }); say.textContent = line; btn.textContent = 'Again'; await roll(back - g.w * .16, 520, 'cubic-bezier(.1,.8,.3,1)', -7);
    } else {
      const over = roll(back + size * 1.05, 380, 'cubic-bezier(.45,0,.55,1)', 1.5); await wait(110); e.classList.add('done'); press(true); say.textContent = line; btn.textContent = k === THINGS.length - 2 ? 'One more' : 'Next'; await over;
      const c = document.createElement('div'), [kind, html] = CARD[name]; c.className = 'fl-card sat ' + kind; c.innerHTML = html; c.style.cssText = `width:${size * 1.1}px;left:${spot - size * .55 + (k % 2 ? 1 : -1) * size * .09}px;bottom:${floor}px;--r:${[-5, 4, -3, 6][k]}deg;font-size:${size * .075}px`; pit.append(c); e.remove();
      await roll(back, 320, 'cubic-bezier(.4,0,.2,1)'); press(false);
      // hold it up, so everybody can see how dull it is
      const cr = c.getBoundingClientRect(), up = Math.max(1.6, Math.min(3, innerWidth * (innerWidth > 900 ? .36 : .78) / cr.width)), cx = innerWidth * (innerWidth > 900 ? .46 : .5) - cr.left - cr.width / 2; c.style.zIndex = 9;
      await c.animate({ translate: ['0 0', `${cx}px ${-innerHeight * .2}px`, `${cx}px ${-innerHeight * .2}px`, '0 0'], scale: ['1', `${up}`, `${up}`, '1'], rotate: ['0deg', '-4deg', '-3deg', 'var(--r)'], offset: [0, .2, .8, 1] }, { duration: calm ? 1 : 1700, easing: 'cubic-bezier(.3,1.2,.5,1)' }).finished.catch(() => {}); c.style.zIndex = '';
    }
    k++;
  }
  // press it as fast as you like, it keeps count
  let queue = 0; btn.addEventListener('click', async () => { queue = Math.min(queue + 1, 4); if (busy) return; busy = true; while (queue > 0) { queue--; await go(); if (k >= THINGS.length) queue = 0; } busy = false; });
  addEventListener('resize', () => { if (!busy && at) { reset(); btn.textContent = 'Flatten something'; } });
})();
