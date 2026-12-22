/* The mix and match book: six animals cut across the neck and the waist, three strips of pages on one wire.
   Click a strip to turn it, or shuffle the lot. The name is made from the three animals you end up with. */
window.Mix = class {
  constructor(el, calm) {
    this.WHO = [['elephant', '#a6d2ff', 'Ele', 'pha', 'nt'], ['flamingo', '#ffd21f', 'Fla', 'min', 'go'], ['pug', '#ff5a3c', 'Pu', 'mbi', 'ster'], ['llama', '#cbb5ff', 'Lla', 'ma', 'rama'], ['frog', '#ff9ec4', 'Fro', 'gga', 'roo'], ['tiger', '#8fdda3', 'Ti', 'ge', 'rino']];
    this.el = el; this.calm = calm; this.dub = el.querySelector('.dub'); this.now = [0, 1, 4];
    this.strips = [...el.querySelectorAll('.strip')]; this.strips.forEach((s, i) => { s.append(this.page(i, this.now[i])); s.addEventListener('click', () => this.turn(i, this.other(this.now[i]))); }); this.call();
  }
  page(i, k) {
    const [n, c] = this.WHO[k], p = document.createElement('span'); p.className = 'pg'; p.style.setProperty('--c', c);
    p.innerHTML = `<span class="on"><img src="img/mix/${n}${i}.webp" alt="" draggable="false"></span><span class="off"></span>`; return p;
  }
  warm() { this.WHO.forEach(w => [0, 1, 2].forEach(i => { new Image().src = `img/mix/${w[0]}${i}.webp`; })); }
  other(k) { return (k + 1 + (Math.random() * (this.WHO.length - 1) | 0)) % this.WHO.length; }
  call() { const [a, b, c] = this.now, name = this.WHO[a][2] + this.WHO[b][3] + this.WHO[c][4]; this.dub.querySelector('b').textContent = name; this.dub.classList.remove('new'); void this.dub.offsetWidth; this.dub.classList.add('new'); }
  // lift the top page over the wire; the next one is already lying under it
  turn(i, k, ms = 520) {
    const s = this.strips[i]; this.now[i] = k; const next = this.page(i, k); const top = s.firstChild; // older pages may still be on their way over
    if (this.calm) { s.replaceChildren(next); this.call(); return Promise.resolve(); }
    s.insertBefore(next, s.firstChild); clearTimeout(this.wait); this.wait = setTimeout(() => this.call(), ms + 60);
    return top.animate([{ transform: 'rotateY(0deg)' }, { transform: 'rotateY(-125deg)', opacity: 1, offset: .75 }, { transform: 'rotateY(-178deg)', opacity: 0 }], { duration: ms, easing: 'cubic-bezier(.45,.05,.5,1)', fill: 'forwards' }).finished.then(() => top.remove());
  }
  shuffle() { this.strips.forEach((_, i) => { const n = 4 + i * 2; for (let t = 0; t < n; t++) setTimeout(() => this.turn(i, this.other(this.now[i]), t === n - 1 ? 620 : 330), t * 120 + t * t * 9); }); }
};
