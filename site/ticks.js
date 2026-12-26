/* stories: tick what you already do, and the page tells you how you did */
(() => {
  document.querySelectorAll('.ticks').forEach(u => { const out = u.nextElementSibling, b = [...u.querySelectorAll('input')], n = b.length;
    u.addEventListener('change', () => { const k = b.filter(x => x.checked).length; out.textContent = k === 0 ? 'Tick what you already do. Be honest.' : k === n ? `${k} out of ${n}. Do you want a job?` : k / n > .6 ? `${k} out of ${n}. Annoyingly good.` : k === 1 ? `One out of ${n}. Everybody starts somewhere.` : `${k} out of ${n}. Monday is going to be fun.`; }); });
})();
