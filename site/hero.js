/* The shopkeeper. Our own character, drawn as little squares of paper. Each letter is a colour. */
(() => {
const C = {R:'#ff5a3c',W:'#fffdf8',K:'#14110f',S:'#b06a3f',D:'#8d4f2c',B:'#2f5bff',C:'#1f41c4',Y:'#ffd21f',G:'#3fae5f',L:'#8fdda3',P:'#ff9ec4',O:'#ffa63d',V:'#8a6be0',E:'#6f50c6',N:'#6b3a1f',T:'#a6d2ff'};
const hat = ['...................','.KKKKKKKKKKKKKKKKK.','.GGGWWWGGGWWWGGGWW.','GGGGWWWGGGWWWGGGWWW','GGGGWWWGGGWWWGGGWWW','GGG.WWW.GGG.WWW.GGG','.G...W...G...W...G.'].slice(1);
const face = ['...SSSSSSSSSSSS...','...SSSSSSKSSSKS...','...SSSSSSKSSSKS...','...DSSSSSSSSSSSS..','...DDSSSSSKKKSS...','....DDSSSSSSSS....'];
const small = [...hat, ...face, '...PPPPPPPPPPP....','..SPPYYYYYYPPPS...','..SPPYYKKYYPPPS...','...VVYYYYYYVV.....'];
const smallLegs = {
  stand:['....KKK...KKK.....','....KKKK..KKKK....'],
  a:['..KKKK.....KKK....','..KK........KKKK..'],
  b:['.....KKKKKK.......','.....KKK.KKK......'],
  jump:['..KKKK...KKKK.....','.........KK.......']};
const bigTop = ['..KKKKKKKKKKKKKKKKKKKK..','..GGGGWWWWGGGGWWWWGGGG..','..GGGGWWWWGGGGWWWWGGGG..','.GGGGGWWWWGGGGWWWWGGGGG.','.GGGGGWWWWGGGGWWWWGGGGG.','GGGGGGWWWWGGGGWWWWGGGGGG','GGGGG.WWWW.GGG.WWWW.GGGG','.GGG...WW..GGG..WW..GGG.','.....SSSSSSSSSSSSSS.....','.....SSSSSSSKKSSSKKS....','.....SSSSSSSKKSSSKKS....','....DSSSSSSSKKSSSKKS....','....DSSSSSSSSSSSSSSSS...','....DDSSSSSSKSSSSSKS....','.....DDSSSSSSKKKKKS.....','......DDSSSSSSSSSS......'];
const body = {
  stand:['...PPPPPPPPPPPPPPPP.....','..PPPPPYYYYYYYYPPPPP....','.PPPPPPYYYYYYYYPPPPPP...','.PPP.PPYYKKKKYYPP.PPP...','.PPP.PPYYKKKKYYPP.PPP...','.SSS.PPYYYYYYYYPP.SSS...','.SSS.VVYYYYYYYYPP.SSS...','.....VVVPPPPPPPPP.......'],
  up:['.SSS.PPPPPPPPPPPPP.SSS..','.PPPPPPYYYYYYYYPPPPPPP..','..PPPPPYYYYYYYYPPPPPP...','....VPPYYKKKKYYPPP......','....VPPYYKKKKYYPPP......','.....PPYYYYYYYYPP.......','.....VVYYYYYYYYPP.......','.....VVVPPPPPPPPP.......']};
const bigLegs = {
  stand:['.....EEEE...VVVV........','.....EEEE...VVVV........','.....KKKK...KKKK........','.....KKKKK..KKKKK.......'],
  a:['...EEEEE....VVVV........','..KKEEE......VVVV.......','..KKK.........KKKK......','..KK..........KKKKK.....'],
  b:['......EEVVVVV...........','......EEEVVV............','......KKKKKK............','......KKKKKKK...........'],
  jump:['..KEEEEE...VVVVVK.......','..KKEEE.....VVVKK.......','..KK..........KK........','........................']};
const dim = r => [Math.max(...r.map(s => s.length)), r.length];
/* paint a sprite: white paper edge first, then every square with a hair of wobble, so it looks cut by hand */
function paint(cv, rows, px, tint) {
  const [w, h] = dim(rows), e = Math.max(3, px * .55), g = cv.getContext('2d');
  cv.width = w * px + e * 4; cv.height = h * px + e * 4; g.translate(e * 2, e * 2);
  const each = f => rows.forEach((r, y) => { for (let x = 0; x < r.length; x++) if (r[x] !== '.') f(x, y, r[x]); });
  const j = (x, y, k) => { const n = Math.sin(x * 127.1 + y * 311.7 + k * 74.7) * 43758.5; return n - Math.floor(n); };
  g.fillStyle = C.W; each((x, y) => { const o = e * (1 + j(x, y, 1) * .45); g.fillRect(x * px - o, y * px - o, px + o * 2, px + o * 2); });
  each((x, y, c) => { g.fillStyle = (tint && tint[c]) || C[c]; g.fillRect(x * px - .4, y * px - .4, px + .8, px + .8);
    g.fillStyle = j(x, y, 2) > .5 ? 'rgba(255,255,255,.10)' : 'rgba(20,10,5,.07)'; g.fillRect(x * px, y * px, px, px);
    g.fillStyle = 'rgba(20,10,5,.13)'; g.fillRect(x * px, (y + 1) * px - Math.max(1, px * .07), px, Math.max(1, px * .07)); });
  return cv;
}
const sprite = (size, pose) => size === 'small' ? [...small, ...smallLegs[pose === 'up' ? 'stand' : pose]]
  : [...bigTop, ...body[pose === 'up' || pose === 'jump' ? 'up' : 'stand'], ...bigLegs[pose === 'up' ? 'stand' : pose]];
window.Hero = {paint, sprite, C, make(size, pose, px, tint) { return paint(document.createElement('canvas'), sprite(size, pose), px, tint); }};
})();
