/* round 20: the lab shelf. a lamp follows the pointer across the wall */
(() => {
  const lab = document.querySelector('.lb-lab'); if (!lab || matchMedia('(hover: none)').matches) return;
  let q = 0, x = 50, y = 30;
  lab.addEventListener('pointermove', e => { const r = lab.getBoundingClientRect(); x = (e.clientX - r.left) / r.width * 100; y = (e.clientY - r.top) / r.height * 100;
    if (!q) q = requestAnimationFrame(() => { q = 0; lab.style.setProperty('--mx', x.toFixed(1) + '%'); lab.style.setProperty('--my', y.toFixed(1) + '%'); }); });
})();

/* every object does its own trick when you point at it. On a phone they take turns by themselves. Clicking still opens the code. */
(() => {
  const lab = document.querySelector('.lb-lab'), its = [...document.querySelectorAll('.lb-it')]; if (!lab || !its.length || Kit.calm.matches) return;
  const R = (a, b) => a + Math.random() * (b - a), INK = ['#ff5c9a', '#ffd21f', '#2f5bff', '#ff5a3c', '#fffdf8', '#c9b6ff'], pic = i => its[i].querySelector('.lb-obj img'), busy = new Set();
  const dot = (host, x, y, s, c) => { const e = document.createElement('i'); e.className = 'lb-fx'; e.style.cssText = `left:${x}px;top:${y}px;width:${s}px;height:${s}px;background:${c}`; host.append(e); return e; };
  const spot = (i, fx, fy) => { const o = its[i].getBoundingClientRect(), r = pic(i).getBoundingClientRect(); return [r.left - o.left + r.width * fx, r.top - o.top + r.height * fy, r.width, r.height]; };
  const WALL = ['#ffb03b', '#ff9ec4', '#a6d2ff', '#cbb5ff', '#8fe3a4']; let wall = 0, odd = 0;
  const TRICK = [
    // disco: throws light all over the wall
    () => { const [x, y, w] = spot(0, .5, .3); pic(0).animate({ rotate: ['0deg', '-9deg', '9deg', '-9deg', '0deg'] }, { duration: 1200 }); for (let k = 0; k < 26; k++) { const a = k / 26 * 6.283, d = w * R(1, 4.6), e = dot(its[0], x, y, R(8, 20), INK[k % 6]); e.animate({ translate: ['0 0', `${Math.cos(a) * d}px ${Math.sin(a) * d * .7}px`], opacity: [0, .95, 0] }, { duration: R(900, 1500), easing: 'cubic-bezier(.1,.7,.4,1)' }).onfinish = () => e.remove(); } },
    // gumball: loses its gumballs
    () => { const [x, y, w, h] = spot(1, .5, .86); pic(1).animate({ rotate: ['0deg', '3deg', '-3deg', '3deg', '0deg'] }, { duration: 420 }); for (let k = 0; k < 7; k++) { const s = w * .13, e = dot(its[1], x - s / 2, y - s / 2, s, INK[k % 6]), dx = R(-1.3, 1.3) * w, down = h * .14 - s / 2; e.animate({ translate: ['0 0', `${dx * .3}px ${-h * .2}px`, `${dx * .55}px ${down}px`, `${dx * .75}px ${-h * .07}px`, `${dx}px ${down}px`, `${dx * 1.3}px ${h * 1.6}px`], opacity: [1, 1, 1, 1, 1, 0] }, { duration: 1500, delay: k * 90, fill: 'backwards', easing: 'linear' }).onfinish = () => e.remove(); } },
    // sunflower: turns right round to have a look at you
    () => pic(2).animate({ rotate: ['0deg', '-16deg', '-16deg', '16deg', '16deg', '0deg'], scale: ['1', '1.08', '1.08', '1.08', '1.08', '1'] }, { duration: 1500, easing: 'ease-in-out' }),
    // sewing machine: sews a line across its own label
    () => { pic(3).animate({ translate: ['0 0', '0 -3px', '0 0'] }, { duration: 80, iterations: 14 }); const t = its[3].querySelector('.lb-tag'), e = document.createElement('i'); e.className = 'lb-stitch'; t.append(e); e.animate({ clipPath: ['inset(0 100% 0 0)', 'inset(0 0 0 0)'] }, { duration: 1100, easing: 'steps(16)' }); setTimeout(() => e.remove(), 2400); },
    // headphones: thump
    () => { pic(4).animate({ scale: ['1', '1.13', '1'] }, { duration: 300, iterations: 5, easing: 'ease-out' }); its[4].querySelector('.lb-tag').animate({ translate: ['0 0', '0 -5px', '0 0'] }, { duration: 300, iterations: 5 }); },
    // scooter: goes for a ride along the shelf and comes back
    () => { const w = its[5].offsetWidth; pic(5).animate([{ translate: '0 0', rotate: '0deg' }, { translate: `${-w * .1}px 0`, rotate: '-6deg', offset: .12 }, { translate: `${w * .95}px 0`, rotate: '4deg', offset: .5 }, { translate: `${w * .95}px 0`, scale: '-1 1', offset: .56 }, { translate: '0 0', scale: '-1 1', offset: .94 }, { translate: '0 0', scale: '1 1' }], { duration: 2100, easing: 'ease-in-out' }); },
    // roller: paints the whole wall
    () => { const c = WALL[wall++ % WALL.length], e = document.createElement('i'); e.className = 'lb-paint'; e.style.setProperty('--c', Kit.isDark && Kit.isDark() ? `color-mix(in srgb,${c} 38%,#14110f)` : c); lab.querySelector('.stage').prepend(e); lab.querySelectorAll('.lb-paint').length > 2 && lab.querySelector('.lb-paint:last-of-type').remove(); pic(6).animate({ rotate: ['0deg', '-22deg', '18deg', '-14deg', '0deg'], translate: ['0 0', '-14px -10px', '14px -4px', '-6px -8px', '0 0'] }, { duration: 1000 }); e.animate({ clipPath: ['polygon(0 0,0 0,0 100%,0 100%)', 'polygon(0 0,60% 0,48% 100%,0 100%)', 'polygon(0 0,112% 0,100% 100%,0 100%)'] }, { duration: 1000, easing: 'steps(14)' }).onfinish = () => { lab.querySelectorAll('.lb-paint').forEach(p => p !== e && p.remove()); }; },
    // free spot: tries a few things on for size
    () => { const i = its[7].querySelector('.lb-obj i'); let n = 0; const T = ['frog', 'gnome', 'crab', 'cat', 'cone'], NAMES = { frog: 'img/odd/frog.webp', gnome: 'img/odd/gnome.webp', crab: 'img/odd/crab.webp', cat: 'img/odd/cat.webp', cone: 'img/odd/cone.webp' }; const go = () => { if (n++ < 4) { i.innerHTML = `<img src="${NAMES[T[odd++ % 5]]}" alt="">`; setTimeout(go, 330); } else i.textContent = '?'; }; go(); }
  ];
  const HOLD = [1500, 2200, 1500, 2500, 1500, 2100, 1100, 1700];
  const act = i => { if (busy.has(i)) return; busy.add(i); TRICK[i](); setTimeout(() => busy.delete(i), HOLD[i]); };
  its.forEach((t, i) => { t.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') act(i); }); t.addEventListener('focusin', () => act(i)); });
  // nobody touching? they show off in turn, only while you can see them
  let last = 0, n = 0; lab.addEventListener('pointermove', () => { last = performance.now(); }, { passive: true });
  setInterval(() => { if (document.hidden || performance.now() - last < 2200) return; const seen = its.map((t, i) => [i, t.getBoundingClientRect()]).filter(([i, r]) => i !== 6 && r.top > 0 && r.bottom < innerHeight + 40); if (seen.length) act(seen[n++ % seen.length][0]); }, 1900);
})();
