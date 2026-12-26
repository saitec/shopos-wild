/* The lab: the astronaut goes out, tries something new, and says whether we keep it. */
(() => {
  const btn = document.getElementById('ftBtn'), say = document.getElementById('ftSay'), pit = document.getElementById('ftPit'), pic = document.querySelector('#top .pp-pic'); if (!btn || !pic) return;
  const FOUND = [['frog', 'A frog with a crown. Lovely. No use. Binned.', 0], ['bananaphone', 'A phone that is a banana. It works! Keeping it.', 1], ['gnome', 'A gnome who films. Hired.', 1], ['flamingo', 'A flamingo in wellies. We tried. Binned.', 0], ['cone', 'An ice cream. That was his lunch.', 1]];
  let k = 0, kept = 0, busy = false; const calm = Kit.calm.matches, T = n => calm ? 1 : n, wait = n => new Promise(r => setTimeout(r, calm ? 0 : n)), run = (e, f, o) => e.animate(f, { ...o, duration: T(o.duration) }).finished.catch(() => {});
  btn.addEventListener('click', async () => {
    if (busy) return; busy = true; if (k >= FOUND.length) { k = kept = 0; pit.innerHTML = ''; } const [name, line, keep] = FOUND[k]; say.textContent = 'Off he goes...';
    const p = pit.getBoundingClientRect(), up = -(innerHeight * 1.1); await run(pic, { translate: ['0 0', '0 3%', `0 ${up}px`], rotate: ['0deg', '-3deg', '14deg'] }, { duration: 620, easing: 'cubic-bezier(.6,0,.9,.5)', fill: 'forwards' }); await wait(260);
    const back = pic.animate({ translate: [`0 ${up}px`, '0 0'], rotate: ['-12deg', '0deg'] }, { duration: T(560), easing: 'cubic-bezier(.2,.9,.3,1.1)', fill: 'forwards' }); await back.finished.catch(() => {}); pic.getAnimations().filter(a => a.effect.getTiming().fill === 'forwards').forEach(a => a.cancel());
    const r = pic.getBoundingClientRect(), nr = pic.naturalWidth / pic.naturalHeight, w = Math.min(r.width, r.height * nr), size = Math.max(74, Math.min(w * .5, 210)), x0 = r.left + r.width / 2 - p.left, y0 = r.top + r.height * .42 - p.top;
    const e = document.createElement('img'); e.src = `img/odd/${name}.webp`; e.alt = ''; e.className = 'ft'; e.style.cssText = `width:${size}px;left:${x0 - size / 2}px;top:${y0 - size / 2}px`; pit.append(e); try { await e.decode(); } catch (_) {}
    await run(e, { scale: ['0', '1.25', '1'], rotate: ['-30deg', '8deg', '0deg'] }, { duration: 380, easing: 'ease-out' }); say.textContent = line; await wait(620);
    if (keep) { const side = pit.clientWidth > 900 ? [.2, .3, .1][kept % 3] : [.14, .84, .5][kept % 3], tx = pit.clientWidth * side - x0, ty = pit.clientWidth > 900 ? pit.clientHeight * (kept % 3 === 2 ? .34 : .4) - y0 : -y0 + pit.clientHeight * (kept % 3 === 2 ? .1 : .26); kept++; await run(e, { translate: ['0 0', `${tx}px ${ty}px`], scale: ['1', '.8'], rotate: ['0deg', `${kept % 2 ? -8 : 9}deg`] }, { duration: 460, easing: 'cubic-bezier(.3,1.3,.5,1)', fill: 'forwards' }); }
    else { await run(e, { translate: ['0 0', '12vw -8vh', '40vw 110vh'], rotate: ['0deg', '90deg', '380deg'] }, { duration: 720, easing: 'cubic-bezier(.4,0,.8,.6)', fill: 'forwards' }); e.remove(); }
    k++; btn.textContent = k >= FOUND.length ? 'Start again' : 'Send him again'; busy = false;
  });
})();
