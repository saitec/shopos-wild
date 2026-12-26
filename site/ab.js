/* The A/B switch. A is index.html, B is b.html. New visitors are split down the middle and always get the same one again.
   ?v=a or ?v=b forces a side. It counts nothing by itself: every event goes to window.dataLayer, for whichever counter gets plugged in. */
(() => {
  const me = document.currentScript, here = me.dataset.v, split = 'split' in me.dataset, ask = new URLSearchParams(location.search).get('v'), KEY = 'shopos-ab';
  let v = null; try { v = localStorage.getItem(KEY); } catch (e) {}
  if (ask === 'a' || ask === 'b') v = ask; else if (split && v !== 'a' && v !== 'b') v = Math.random() < .5 ? 'a' : 'b';
  try { if (v) localStorage.setItem(KEY, v); } catch (e) {}
  if (split && v && v !== here) { location.replace((v === 'b' ? 'b.html' : 'index.html') + (ask ? '?v=' + v : '') + location.hash); return; }
  const say = what => { (window.dataLayer = window.dataLayer || []).push({ event: 'ab_' + what, version: here }); };
  window.AB = { version: here, say }; say('view');
  document.addEventListener('click', e => { const a = e.target.closest?.('a[href]'); if (!a) return; const h = a.getAttribute('href'); if (/tasting\.html/.test(h)) say('tasting'); else if (/^mailto:|wa\.me/.test(h)) say('contact'); else if (/case-|stories\.html/.test(h)) say('work'); }, true);
})();
