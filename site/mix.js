/* The mix and match book: six animals cut across the neck and the waist, three strips of pages on one wire.
   Click a strip and its top page swings over the wire, all the way round, and tucks in behind the book. */
window.Mix = class {
  constructor(el, calm) {
    this.WHO = [['elephant', '#a6d2ff', 'Ele', 'pha', 'nt'], ['flamingo', '#ffd21f', 'Fla', 'min', 'go'], ['pug', '#ff5a3c', 'Pu', 'mbi', 'ster'], ['llama', '#cbb5ff', 'Lla', 'ma', 'rama'], ['frog', '#ff9ec4', 'Fro', 'gga', 'roo'], ['tiger', '#8fdda3', 'Ti', 'ge', 'rino']];
    this.el = el; this.calm = calm; this.dub = el.querySelector('.dub'); this.now = [0, 1, 4]; this.strips = [...el.querySelectorAll('.strip')];
    // every page is in the book from the start, so nothing has to load in the middle of a turn
    this.pages = this.strips.map((s, i) => this.WHO.map((w, k) => { const p = document.createElement('span'); p.className = 'pg'; p.style.setProperty('--c', w[1]); p.innerHTML = `<span class="on"><img alt="" draggable="false" decoding="sync"></span><span class="off"></span>`; s.append(p); p.hidden = k !== this.now[i]; return p; }));
    this.strips.forEach((s, i) => s.addEventListener('click', () => this.turn(i))); this.call();
  }
  warm() { this.WHO.forEach((w, k) => [0, 1, 2].forEach(i => { this.pages[i][k].querySelector('img').src = `img/mix/${w[0]}${i}.webp`; })); }
  call() { const [a, b, c] = this.now, name = this.WHO[a][2] + this.WHO[b][3] + this.WHO[c][4]; this.dub.querySelector('b').textContent = name; this.dub.classList.remove('new'); void this.dub.offsetWidth; this.dub.classList.add('new'); }
  turn(i) {
    const P = this.pages[i], was = this.now[i], k = (was + 1) % P.length, top = P[was], next = P[k]; if (next.busy) return; this.now[i] = k; next.hidden = false; next.style.zIndex = 0;
    if (this.calm) { top.hidden = true; this.call(); return; }
    top.busy = true; top.style.zIndex = this.z = (this.z || 1) + 1; clearTimeout(this.wait); this.wait = setTimeout(() => this.call(), 380);
    top.animate([{ transform: 'rotateY(0deg)', easing: 'cubic-bezier(.5,0,.75,.6)' }, { transform: 'rotateY(-90deg)', offset: .3, easing: 'cubic-bezier(.2,.5,.4,1)' }, { transform: 'rotateY(-180deg)', offset: .62, easing: 'cubic-bezier(.55,0,.8,.5)' }, { transform: 'rotateY(-270deg)', offset: .87, easing: 'cubic-bezier(.2,.5,.5,1)' }, { transform: 'rotateY(-360deg)' }], { duration: 950 }).finished.then(() => { top.busy = false; top.hidden = this.now[i] !== was; top.style.zIndex = 0; });
    setTimeout(() => { if (top.busy) top.style.zIndex = -1; }, 950 * .62); // past the wire it goes behind everything
  }
};
