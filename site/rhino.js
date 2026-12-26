/* Lab: the rhino goes blank, you scribble, and your scribble turns out to be a Duerer. */
(() => {
  const btn = document.getElementById('drBtn'), say = document.getElementById('drSay'), pic = document.querySelector('#why .pp-pic'); if (!btn || !pic) return;
  const box = pic.parentElement; let c = null, x = null, on = false, last = null, t0 = 0, cells = null, hit = 0, all = 1, raf = 0; const GX = 18, GY = 11, eye = new ResizeObserver(() => { if (c) place(); });
  function place() { const a = getComputedStyle(pic); c.style.cssText = `position:absolute;left:${pic.offsetLeft}px;top:${pic.offsetTop}px;width:${pic.offsetWidth}px;height:${pic.offsetHeight}px;transform:${a.transform};rotate:${a.rotate};translate:${a.translate};object-fit:${a.objectFit};object-position:${a.objectPosition};z-index:5`; }
  function start() {
    stop(); const w = pic.naturalWidth, h = pic.naturalHeight; if (!w) return; c = document.createElement('canvas'); c.width = w; c.height = h; c.className = 'dr-paper'; c.style.position = 'absolute'; box.append(c); place(); x = c.getContext('2d', { willReadFrequently: false });
    const t = document.createElement('canvas'); t.width = GX; t.height = GY; const g = t.getContext('2d'); g.drawImage(pic, 0, 0, GX, GY); const d = g.getImageData(0, 0, GX, GY).data; cells = new Uint8Array(GX * GY); all = 0; hit = 0; for (let i = 0; i < cells.length; i++) if (d[i * 4 + 3] > 200) { cells[i] = 1; all++; }
    x.strokeStyle = x.createPattern(pic, 'no-repeat'); x.lineCap = x.lineJoin = 'round'; x.lineWidth = w * .105; on = true; last = null; t0 = 0; pic.classList.add('blank'); say.textContent = 'Scribble on the paper.'; btn.textContent = 'Draw it for me'; place(); eye.observe(pic);
    c.addEventListener('pointerdown', e => { c.setPointerCapture(e.pointerId); last = at(e); dab(last, last); e.preventDefault(); });
    c.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse' && !last) return; const p = at(e); if (last) (e.getCoalescedEvents?.() || []).concat(e).forEach(q => { if (!on) return; const p2 = at(q); dab(last, p2); last = p2; }); else last = p; });
    c.addEventListener('pointerleave', () => { last = null; }); ['pointerup', 'pointercancel'].forEach(n => c.addEventListener(n, e => { if (e.pointerType !== 'mouse') last = null; }));
  }
  // where the pointer is, in the picture's own pixels, whatever the fit and tilt
  function at(e) { const cw = c.offsetWidth, ch = c.offsetHeight, s = getComputedStyle(c).objectFit === 'contain' ? Math.min(cw / c.width, ch / c.height) : cw / c.width, r = c.getBoundingClientRect(), mx = r.left + r.width / 2, my = r.top + r.height / 2, bottom = getComputedStyle(c).objectFit === 'contain' ? (ch - c.height * s) / 2 : 0; return [(e.clientX - mx) / s + c.width / 2, (e.clientY - my - bottom) / s + c.height / 2]; }
  function dab(a, b) {
    if (!on || !c) return; if (!t0) t0 = performance.now(); x.beginPath(); x.moveTo(a[0], a[1]); x.lineTo(b[0] + .1, b[1]); x.stroke();
    const n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 20) + 1; for (let i = 0; i <= n; i++) { const X = (a[0] + (b[0] - a[0]) * i / n) / c.width * GX | 0, Y = (a[1] + (b[1] - a[1]) * i / n) / c.height * GY | 0, k = Y * GX + X; if (X >= 0 && Y >= 0 && X < GX && Y < GY && cells[k] === 1) { cells[k] = 2; hit++; } }
    if (hit / all > .62) done();
  }
  function done(auto) { const s = Math.max(1, Math.round((performance.now() - t0) / 1000)); stop(); say.textContent = auto || robot ? 'Done. You held the pencil.' : `Done in ${s} second${s > 1 ? 's' : ''}. You have not seen one either.`; robot = false; btn.textContent = 'Once more'; }
  function stop() { on = false; eye.disconnect(); cancelAnimationFrame(raf); if (c) c.remove(); c = null; pic.classList.remove('blank'); }
  let robot = false;
  function auto() { robot = true; if (Kit.calm.matches) return done(true); let i = 0, p = [0, c.height * .1]; const go = () => { for (let k = 0; k < 2 && on; k++) { i++; const u = i / 58, q = [c.width * (i % 2 ? 1 : 0), c.height * (.06 + u * .94)]; dab(p, q); p = q; } if (on) raf = i < 60 ? requestAnimationFrame(() => setTimeout(go, 28)) : (done(true), 0); }; go(); }
  btn.addEventListener('click', () => on ? auto() : start()); addEventListener('resize', () => { if (on) { stop(); say.textContent = ''; btn.textContent = 'Your turn'; } });
})();
