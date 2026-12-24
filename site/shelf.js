/* round 20: the lab shelf. a lamp follows the pointer across the wall */
(() => {
  const lab = document.querySelector('.lb-lab'); if (!lab || matchMedia('(hover: none)').matches) return;
  let q = 0, x = 50, y = 30;
  lab.addEventListener('pointermove', e => { const r = lab.getBoundingClientRect(); x = (e.clientX - r.left) / r.width * 100; y = (e.clientY - r.top) / r.height * 100;
    if (!q) q = requestAnimationFrame(() => { q = 0; lab.style.setProperty('--mx', x.toFixed(1) + '%'); lab.style.setProperty('--my', y.toFixed(1) + '%'); }); });
})();
