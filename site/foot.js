// the footer tabs. Press one and it opens its page; point at it (or tab to it) and it throws up slips for the rest. On touch screens the slips are always out.
(() => {
  const ds = [...document.querySelectorAll('.drawers .drawer')]; if (!ds.length) return;
  const hover = matchMedia('(hover:hover) and (pointer:fine)');
  const set = (d, on) => { clearTimeout(d._t); d.classList.toggle('open', on); };
  const others = d => ds.forEach(x => x !== d && set(x, false));
  for (const d of ds) {
    d.addEventListener('pointerenter', () => { if (hover.matches) { others(d); set(d, true); } });
    d.addEventListener('pointerleave', () => { if (hover.matches) d._t = setTimeout(() => set(d, false), 260); });
    d.addEventListener('focusin', () => { others(d); set(d, true); });
    d.addEventListener('focusout', e => { if (!d.contains(e.relatedTarget)) set(d, false); });
  }
  addEventListener('keydown', e => { if (e.key === 'Escape') others(null); });
})();
