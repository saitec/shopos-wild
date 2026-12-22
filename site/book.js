/* Booking a tasting, shared by the front page and tasting.html. Saved to the page's own store when it has one; otherwise it throws and the form offers a ready-made email. */
(function () {
  const HI = 'mailto:hi@shopos.ai?subject=' + encodeURIComponent('Book me a tasting');
  async function save(row) {
    if (!window.claude?.use) throw 0; const slow = new Promise(r => setTimeout(r, 6000, null)), [db, user] = await Promise.race([Promise.all([claude.use('db'), claude.use('user')]), slow.then(() => [])]); if (!db || !user) throw 0;
    const id = await Promise.race([user.id(), slow]); if (!id) throw 0; // one booking per person; only they and the owner can read it
    await Promise.race([db.doc('tastings/' + id).set({ ...row, at: new Date().toISOString() }), new Promise((_, no) => setTimeout(no, 8000))]);
  }
  const mailto = (m, site) => HI + '&body=' + encodeURIComponent(`Hi ShopOS, I'd like a tasting session. Reach me at ${m}.${site ? ' My brand: ' + site : ''}`);
  window.Book = { HI, save, mailto, ok: m => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(m) };
})();
