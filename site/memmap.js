/* Brand Memory: pick one of four doors, its line lights up and its card shows */
(function () {
  const box = document.querySelector('.mm'); if (!box) return;
  const btns = [...box.querySelectorAll('button')], says = [...document.querySelectorAll('.mmsay')];
  const pick = b => {
    btns.forEach((x, i) => { const on = x === b; x.setAttribute('aria-pressed', on); box.querySelector('.l' + (i + 1)).classList.toggle('on', on); });
    says.forEach(s => s.hidden = s.dataset.n !== b.dataset.n);
  };
  btns.forEach(b => b.addEventListener('click', () => pick(b)));
  pick(btns[0]);
})();
