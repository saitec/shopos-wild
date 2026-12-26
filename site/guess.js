/* Brand Memory: three real brands, two ads each. Pick the one that did the job. */
(() => {
  const all = [...document.querySelectorAll('.gs')], end = document.getElementById('gsEnd'); let done = 0, right = 0;
  all.forEach(c => { const two = [...c.querySelectorAll('.gs-two button')], out = c.querySelector('.gs-ans'), t = c.querySelector('template');
    two.forEach(b => b.addEventListener('click', () => {
      if (c.dataset.done) return; const ok = b.dataset.ok === '1'; c.dataset.done = 1; done++; right += ok;
      two.forEach(x => { x.classList.add(x.dataset.ok === '1' ? 'yes' : 'no'); x.setAttribute('aria-disabled', 'true'); }); out.append(t.content.cloneNode(true)); out.prepend(ok ? 'Yes. ' : 'Not that one. ');
      if (done === all.length) end.textContent = right === 3 ? 'Three out of three. Are you looking for a job?' : right ? `${right} out of three. Now you know the rest. So will the next brief.` : 'None out of three. Good. You will never forget them now.';
    })); });
})();
