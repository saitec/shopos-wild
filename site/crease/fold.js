/* The crease. Opens only on a phone that folds.
   Fold detection follows DuoKit's posture model (MIT, (c) 2026 DuoKit contributors), widened with WebKit's
   published iPhone Duo sizes and Android's fold APIs. */
const $=s=>document.querySelector(s),room=$('#room'),stage=$('#stage'),book=$('#book'),spread=$('#spread'),words=$('#words'),right=$('#right'),pic=$('#pic'),cap=$('#cap'),pile=$('#pile'),btn=$('#shuffle'),three=$('#three'),prev=$('#preview');
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,PREVIEW=!!window.FOLD_PREVIEW;
const store={get(k){try{return sessionStorage.getItem(k)}catch{return null}},set(k,v){try{sessionStorage.setItem(k,v)}catch{}}};
const wait=ms=>new Promise(r=>setTimeout(r,ms));

/* ---------- is this phone a folder, and is it open? ---------- */
let model='';
const FOLDS=/SM-(F9|F7|W2)\d|Pixel (\d+ Pro|10 Pro|11 Pro)? ?Fold|Pixel Fold|razr|Magic ?V|Find ?N|CPH2(499|671)|OPD\d|Mix Fold|Mix Flip|X Fold|X Flip|OnePlus Open/i;
export function classify({w,h,sw,sh,segments=0,posture=null,coarse=true,model=''}){
  const short=Math.min(sw,sh),long=Math.max(sw,sh),ratio=short?long/short:0;
  if(segments>1||posture==='folded')return{folds:true,open:true,why:'fold api'};
  if(!coarse)return{folds:false,open:false,why:'mouse'};
  if(FOLDS.test(model))return{folds:true,open:/SM-F7|flip|razr/i.test(model)?long>620:short>=560,why:'model'};
  /* iPhone Duo: both screens are about 1.4 to 1, every flat iPhone is about 2.2 to 1 */
  if(ratio>=1.25&&ratio<=1.7){if(short>=330&&short<560)return{folds:true,open:false,why:'cover shape'};if(short>=600&&short<=720&&ratio<=1.55)return{folds:true,open:true,why:'inner shape'}}
  /* WebKit's published iPhone Duo page widths; no flat iPhone shares them */
  if((w===382&&h<=625)||(w===594&&h<=410))return{folds:true,open:false,why:'cover width'};if((w===951&&h<=625)||(w===669&&h<=905))return{folds:true,open:true,why:'inner width'};
  /* Android books open out nearly square; tablets never do */
  if(ratio>1&&ratio<1.25&&short>=560&&short<=980)return{folds:true,open:true,why:'square inner'};
  return{folds:false,open:false,why:'flat'};
}
const segs=()=>window.viewport?.segments??window.visualViewport?.segments??null;
const read=()=>classify({w:innerWidth,h:innerHeight,sw:screen.width,sh:screen.height,segments:segs()?.length||0,posture:navigator.devicePosture?.type??null,coarse:matchMedia('(pointer:coarse)').matches,model});

/* ---------- cards ---------- */
let deck=[],cur=null,loaded=null,busy=false;
const script=src=>new Promise((y,n)=>{const s=document.createElement('script');s.src=src;s.onload=y;s.onerror=n;document.head.append(s)});
const load=()=>loaded??=(async()=>{await script('cards.js');await script('show.js');Show.mount(pic);Show.onpoke=squeak;await Promise.all([document.fonts.load('20px Wig'),document.fonts.load('20px Bri')]).catch(()=>{})})();
/* every card once before any card twice */
function draw(){if(!deck.length){deck=CARDS.map(c=>c.n);for(let i=deck.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[deck[i],deck[j]]=[deck[j],deck[i]]}
    let seen=[];try{seen=JSON.parse(localStorage.getItem('crease-seen')||'[]')}catch{}const fresh=deck.filter(n=>!seen.includes(n));if(fresh.length)deck=fresh;else try{localStorage.removeItem('crease-seen')}catch{}
    /* never the same picture shape twice running */
    for(let i=1;i<deck.length;i++)if(CARDS[deck[i]].pic[0]===CARDS[deck[i-1]].pic[0]){const j=deck.findIndex((n,k)=>k>i&&CARDS[n].pic[0]!==CARDS[deck[i]].pic[0]);if(j>0)[deck[i],deck[j]]=[deck[j],deck[i]]}}
  const n=deck.shift();try{const s=JSON.parse(localStorage.getItem('crease-seen')||'[]');s.push(n);localStorage.setItem('crease-seen',JSON.stringify(s))}catch{}return CARDS[n]}
const peek=()=>deck.length?CARDS[deck[0]]:null;
const seed=k=>{let a=k*9301+49297;return()=>((a=(a*9301+49297)%233280)/233280)};
const rag=(k,sx,sy,n=9)=>{const r=seed(k),P=[];for(let i=0;i<=n;i++)P.push([100*i/n,r()*sy]);for(let i=1;i<4;i++)P.push([100-r()*sx,25*i]);for(let i=n;i>=0;i--)P.push([100*i/n,100-r()*sy]);for(let i=3;i>0;i--)P.push([r()*sx,25*i]);return'polygon('+P.map(p=>p.map(v=>v.toFixed(1)+'%').join(' ')).join(',')+')'};
const esc=t=>t.replace(/&/g,'&amp;').replace(/</g,'&lt;'),im=(n,c='',a='')=>`<img class="${c}" src="img/${n}.webp" alt="${a}" draggable="false">`;
const BAND=[['What','#FFD21F','#FFF3BF','#C98A00','#14110f'],['How','#A6D2FF','#DCEDFF','#2F5BFF','#14110f'],['Why','#FF8A6B','#FFDCD0','#D8281C','#14110f']];
/* long lines become bullets, a sentence or two each; no word is dropped */
const bits=p=>{if(p[0]==='#'||p[0]==='~')return[p];const o=[];for(const q of p.split(/(?<=[.?!]["”]?)\s+(?=[A-Z"“'\d])/)){const l=o[o.length-1];if(l!==undefined&&l.length+q.length<58)o[o.length-1]=l+' '+q;else o.push(q)}return o};
const line=p=>p[0]==='#'?`<h4>${esc(p.slice(2))}</h4>`:p[0]==='~'?`<p class="num">${p.slice(1)}</p>`:`<p>${esc(p)}</p>`;
function setCard(c){cur=c;const s=book.style;s.setProperty('--bg',FOLD_BG(c.bg));
  words.innerHTML=`<div class="t">${im(c.hero)}<h2 class="boil">${esc(c.t)}</h2></div>`+BAND.map(([l,a,b,dot,dk],i)=>`<section style="--dot:${dot};--dk:${dk};rotate:${[-.35,.3,-.25][i]}deg"><i class="sheet" style="background-color:${b};clip-path:${rag(c.n*3+i,.5,1.4)}"></i><div class="lab"><i class="sheet" style="background-color:${a};clip-path:${rag(c.n+i*7+50,4,12,7)}"></i>${l}</div>${im(c.ic[i],'ic')}<h3><i class="sheet" style="background-color:#FFFDF8;clip-path:${rag(c.n*5+i,1.2,9,11)}"></i>${esc(c.b[i][0])}</h3><div class="b">${c.b[i][1].flatMap(bits).map(line).join('')}</div></section>`).join('');
  Show.set(c);pic.setAttribute('aria-label',c.cap);cap.innerHTML=`<i class="sheet" style="background-color:${c.bg==='Y'?'#FF5A3C':'#FFD21F'};clip-path:${rag(c.n+9,1,9,11)}"></i>${esc(c.cap)}`;
  document.querySelector('.back').innerHTML=im(c.hero);fit()}
/* how much wider the widest of the three drawings is than one em of this text */
const DRAW=['"calt" 1','"calt" 0','"calt" 0,"ss01" 1','"calt" 0,"ss02" 1'],probe=document.createElement('span');probe.style.cssText='position:absolute;visibility:hidden;white-space:nowrap;font:100px/1 Wig;text-transform:uppercase;left:0;top:0';
const wide=t=>{if(!probe.isConnected){/* boxed in, or a long title would widen the page on phones */const b=document.createElement('div');b.style.cssText='position:fixed;left:0;top:0;width:0;height:0;overflow:hidden;contain:strict';b.append(probe);document.body.append(b)}probe.textContent=t;return Math.max(...DRAW.map(f=>{probe.style.fontFeatureSettings=f;return probe.getBoundingClientRect().width}))/100};
function fitFaces(){for(const h of document.querySelectorAll('.face h1')){const sp=[...h.children].map(e=>wide(e.textContent)),W=stage.clientWidth,H=stage.clientHeight,row=W>=H,em=row?sp.reduce((a,b)=>a+b+.26,0):Math.max(...sp);h.style.setProperty('--fs',Math.min((W-52)/em*.97,H*(row?.2:.44/sp.length*(sp.length>2?1:.8)),150)+'px')}}
/* biggest type that still fits, measured on the real screen */
function fit(){if(!cur||book.hidden)return;const small=stage.classList.contains('small'),tall=stage.classList.contains('tall')&&!small,W=words.clientWidth,h2=words.querySelector('h2'),h3=[...words.querySelectorAll('h3')];
  const tw=wide(cur.t),set=u=>{words.style.setProperty('--u',u+'px');const inner=W-u*2.5,fs=Math.min(u*2.85,(inner-u*5.4)/tw*.985);h2.style.setProperty('--h2',fs+'px');h2.style.setProperty('--hw',Math.ceil(tw*fs)+'px');const hw=tall?inner*.40:inner-u*(1.9+(small?3.6:5));h3.forEach((e,i)=>e.style.setProperty('--h3',Math.min(u*1.5,hw/(cur.b[i][0].length*.468+.95))+'px'))};
  if(small)set(17);else{const big=Math.max(...cur.b.map(x=>x[0].length))*.468+.95;let a=8,b=tall?Math.min(26,W/20):Math.min(26,W/20,W/(1.24*big+9.4));for(let i=0;i<9;i++){const m=(a+b)/2;set(m);words.scrollHeight<=words.clientHeight+1&&words.scrollWidth<=W+1?a=m:b=m}set(a);words.dataset.u=a.toFixed(1)}
  /* a cutout never sits on the words */
  words.querySelectorAll('section').forEach(e=>{const ic=e.querySelector('.ic');ic.style.height='';for(const k of[3.3,2.7,2.1,1.6]){const a=ic.getBoundingClientRect(),r=document.createRange();r.selectNodeContents(e.querySelector('.b'));const hit=[...r.getClientRects(),e.querySelector('h3').getBoundingClientRect()].some(q=>q.right>a.left+2&&q.left<a.right&&q.top<a.bottom-3&&q.bottom>a.top+3);if(!hit)break;ic.style.height=k+'em'}});
  const cw=cap.parentElement.clientWidth-112;cap.style.setProperty('--cs',Math.max(13,Math.min(34,cw/(cur.cap.length*.47+1.3)))+'px')}

/* ---------- layout ---------- */
let sim=null;/* preview: 'closed' | 'open' */
function layout(open){let W=innerWidth,H=innerHeight,phone=Math.min(W,H)<560;room.classList.toggle('sim',!!sim);room.classList.toggle('phone',!!sim&&phone);
  let w=W,h=H,k=1;if(sim&&!phone){[w,h]=sim==='open'?[951,620]:[382,618];k=Math.min(1.25,(W-60)/w,(H-170)/h);Object.assign(stage.style,{width:w+'px',height:h+'px',scale:k})}else Object.assign(stage.style,{width:'',height:'',scale:''});
  const s=segs(),st=stage.style;let tall=w<h;st.setProperty('--gap','0px');st.setProperty('--f1','minmax(0,1fr)');st.setProperty('--f2','minmax(0,1fr)');
  if(!sim&&s?.length>1){const a=s[0],b=s[1];tall=Math.abs(a.x-b.x)<2;const g=tall?b.y-a.y-a.height:b.x-a.x-a.width;st.setProperty('--gap',Math.max(0,g)+'px');st.setProperty('--f1',(tall?a.height:a.width)+'px')}
  stage.classList.toggle('small',open&&Math.min(w,h)<520);stage.classList.toggle('tall',tall);fitFaces();fit()}

/* ---------- moving paper ---------- */
let ac;const rustle=()=>{try{ac??=new (window.AudioContext||webkitAudioContext)();ac.resume();for(let i=0;i<7;i++){const t=ac.currentTime+.24+i*.055,n=ac.createBufferSource(),b=ac.createBuffer(1,900,ac.sampleRate),d=b.getChannelData(0);for(let j=0;j<900;j++)d[j]=(Math.random()*2-1)*Math.exp(-j/150);n.buffer=b;const f=ac.createBiquadFilter(),g=ac.createGain();f.type='bandpass';f.frequency.value=1300+i*90;g.gain.value=.11;n.connect(f).connect(g).connect(ac.destination);n.start(t)}}catch{}};
const squeak=k=>{try{ac??=new (window.AudioContext||webkitAudioContext)();ac.resume();const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime;o.type='triangle';o.frequency.setValueAtTime(k===2?170:330+Math.random()*260,t);o.frequency.exponentialRampToValueAtTime(k===2?520:980,t+.09);o.frequency.exponentialRampToValueAtTime(200,t+.24);g.gain.setValueAtTime(.09,t);g.gain.exponentialRampToValueAtTime(.001,t+.26);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+.27);navigator.vibrate?.(6)}catch{}};
const go=(el,kf,o)=>{const a=el.animate(kf,{fill:'both',...o});return a.finished.then(()=>a).catch(()=>a)};
const images=c=>Promise.race([Promise.all([...stage.querySelectorAll('#words img,.back img')].map(i=>i.decode().catch(()=>{}))),wait(700)]);
async function shuffle(){if(busy||stage.dataset.state!=='card')return;busy=true;btn.disabled=true;navigator.vibrate?.(8);rustle();const next=draw();book.style.setProperty('--floor',[cur.bg,next.bg].includes('C')?'#14110F':FOLD_BG('C'));
  if(calm||stage.classList.contains('small')){if(calm){setCard(next);Show.still()}else{const a=await go(spread,[{transform:'none'},{transform:'translateX(-108%) rotate(-7deg)'}],{duration:260,easing:'cubic-bezier(.5,0,.9,.5)'});setCard(next);book.scrollTop=0;await images();deal();const b=await go(spread,[{transform:'translateX(108%) rotate(7deg)'},{transform:'none'}],{duration:420,easing:'cubic-bezier(.2,1.1,.3,1)'});a.cancel();b.cancel()}busy=false;btn.disabled=false;return}
  const tall=stage.classList.contains('tall'),R=tall?'rotateX':'rotateY',sg=tall?1:-1,T=tall?'translateY':'translateX',U=tall?'translateX':'translateY';
  const keep=[];stage.classList.remove('deal');
  /* the card folds shut into the middle */
  keep.push(...await Promise.all([go(right,[{transform:`${R}(0deg)`},{transform:`${R}(${180*sg}deg)`}],{duration:430,easing:'cubic-bezier(.55,.05,.4,1)'}),go(spread,[{transform:'none'},{transform:`${T}(25%) scale(.72)`}],{duration:430,easing:'cubic-bezier(.4,0,.3,1)'})]));
  /* a riffle of coloured backs */
  const tones=['K','B','O','L','R','Y'],faces=[...CARDS].sort(()=>Math.random()-.5).slice(0,6);pile.innerHTML=faces.map((c,i)=>`<i style="background-color:${FOLD_BG(tones[i])}">${im(c.hero)}</i>`).join('');
  const L=[...pile.children];
  const riff=L.map((e,i)=>{const d=i%2?1:-1,z=30+i*9;return go(e,[{opacity:1,transform:'scale(.72)'},{opacity:1,transform:`translate(${tall?d*z*.4:d*z}%,${tall?d*z*.7:-4+i*2}%) rotate(${d*(7+i*2)}deg) scale(.66)`,offset:.42},{opacity:1,transform:`scale(.72) rotate(${d*1.5}deg)`,offset:.86},{opacity:i==5?1:0,transform:'scale(.72)'}],{duration:560,delay:i*38,easing:'cubic-bezier(.3,.9,.4,1)'})});
  await wait(230);setCard(next);await Promise.all([images(),...riff]);
  /* the new one comes up and opens */
  stage.style.setProperty('--late','200ms');deal(260);L.forEach(e=>{e.getAnimations().forEach(a=>a.cancel())});pile.innerHTML='';
  const up=await Promise.all([go(right,[{transform:`${R}(${180*sg}deg)`},{transform:`${R}(${-5*sg}deg)`,offset:.82},{transform:`${R}(0deg)`}],{duration:620,easing:'cubic-bezier(.35,0,.25,1)'}),go(spread,[{transform:`${T}(25%) scale(.72)`},{transform:`${T}(25%) ${U}(-4%) scale(.78)`,offset:.16},{transform:'none'}],{duration:620,easing:'cubic-bezier(.35,0,.2,1)'})]);
  [...keep,...up].forEach(a=>a.cancel());busy=false;btn.disabled=false;
  const p=peek();if(p)[p.hero,...p.ic].forEach(n=>{new Image().src=`img/${n}.webp`})}
let dealT;function deal(late=0){Show.rewind(late);Show.play();stage.classList.remove('deal');void stage.offsetWidth;stage.classList.add('deal');clearTimeout(dealT);dealT=setTimeout(()=>stage.classList.remove('deal'),2600)}

/* ---------- the four states ---------- */
const show=s=>{if(s!=='card')window.Show?.stop();stage.dataset.state=s;$('#secret').hidden=s!=='secret';$('#closed').hidden=s!=='closed'&&s!=='already';three.hidden=s!=='unfolding';book.hidden=s!=='card'&&s!=='unfolding';btn.hidden=s!=='card'};
const say=a=>{$('#c1').innerHTML=a.map(w=>`<span>${w}</span>`).join('')};
let run=0,engine=null;
async function closed(){run++;busy=false;stopAnim();show('closed');say(['Fold','me','open']);$('#c2').textContent=cur?'Next one is waiting.':'Go on. Both hands.';layout(false);bar();await load();engine??=import('./unfold3d.js').catch(()=>null)}
const stopAnim=()=>{stage.classList.remove('deal');[right,spread].forEach(e=>e.getAnimations().forEach(a=>a.cancel()));pile.innerHTML='';btn.disabled=false};
async function opened(){const me=++run;stopAnim();await load();if(me!==run)return;const c=draw();show('unfolding');book.style.visibility='hidden';layout(true);setCard(c);if(calm)Show.still();bar();
  let ok=false;if(!calm){engine??=import('./unfold3d.js').catch(()=>null);const e=await engine;if(me!==run)return;if(e)try{ok=await e.playUnfold(three,{inner:`shots/${c.n}.webp`,cover:'shots/cover.webp',room:getComputedStyle(document.documentElement).getPropertyValue('--shut').trim(),floor:FOLD_BG(c.bg),alive:()=>me===run})}catch(x){console.warn('3D skipped:',x.message)}}
  if(me!==run)return;book.style.visibility='';btn.hidden=false;stage.style.setProperty('--late','60ms');
  if(ok){show('card');Show.rewind(-900);Show.play();three.hidden=false;await go(three,[{opacity:1},{opacity:0}],{duration:260}).then(a=>{three.hidden=true;a.cancel()})}
  else{show('card');if(!calm&&!stage.classList.contains('small')){const t=stage.classList.contains('tall');deal();const a=await go(right,[{transform:t?'rotateX(180deg)':'rotateY(-180deg)'},{transform:'none'}],{duration:800,easing:'cubic-bezier(.4,0,.2,1)'});a.cancel()}else deal()}
  fit()}
function secret(){run++;show('secret');sim=null;layout(false);bar()}
function already(){run++;show('already');say(['Shut','me','first']);$('#c2').textContent='Fold it closed. Now open it again. Or just tap.';layout(true);bar();load();engine??=import('./unfold3d.js').catch(()=>null)}

/* ---------- preview, only while this lives in the artifact ---------- */
const ICON={fold:'<path d="M12 3v18M4 5l8-2v18l-8-2zM20 5l-8-2v18l8-2z"/>',shut:'<path d="M7 4h10v16H7zM12 17h.01"/>'};
function bar(){if(!PREVIEW||(lastFold&&!sim))return prev.hidden=true;prev.hidden=false;const s=stage.dataset.state,b=(id,t,i)=>`<button class="btn" type="button" data-do="${id}"><svg viewBox="0 0 24 24" aria-hidden="true">${ICON[i]}</svg>${t}</button>`;
  prev.innerHTML=s==='secret'?b('pretend','Pretend mine folds','fold'):s==='closed'?b('open','Unfold it','fold'):b('shut',room.classList.contains('phone')?'Shut':'Fold it shut','shut')}
prev.addEventListener('click',e=>{const d=e.target.closest('[data-do]')?.dataset.do;if(d==='pretend'||d==='shut'){sim='closed';closed()}else if(d==='open'){sim='open';opened()}});

/* ---------- listen ---------- */
let lastFold=false,lastOpen=null,big=0;
function update(first){if(sim){layout(sim==='open');return}
  const r=read();
  /* a touch screen that suddenly gets much wider and stays upright just unfolded */
  const sh=Math.min(screen.width,screen.height);if(big&&matchMedia('(pointer:coarse)').matches&&Math.abs(sh-big)>120&&!r.folds){r.folds=true;r.open=sh>big;store.set('crease-folds','1')}big=sh;
  if(!r.folds){lastFold=false;if(first||stage.dataset.state!=='secret')secret();else layout(false);return}
  lastFold=true;if(r.open===lastOpen)return layout(r.open);const was=lastOpen;lastOpen=r.open;
  if(!r.open)closed();else if(was===null)already();else opened()}
let raf=0;const soon=()=>{cancelAnimationFrame(raf);raf=requestAnimationFrame(()=>update(false))};
addEventListener('resize',soon);addEventListener('orientationchange',soon);navigator.devicePosture?.addEventListener('change',soon);
['(horizontal-viewport-segments:2)','(vertical-viewport-segments:2)','(device-posture:folded)'].forEach(q=>matchMedia(q).addEventListener('change',soon));
$('#closed').addEventListener('click',()=>{if(stage.dataset.state==='already')opened();else if(sim==='closed'){sim='open';opened()}});
btn.addEventListener('click',shuffle);addEventListener('keydown',e=>{if((e.key==='ArrowRight'||e.key===' ')&&stage.dataset.state==='card'&&e.target===document.body){e.preventDefault();shuffle()}});
let tx=0;book.addEventListener('touchstart',e=>{tx=e.touches[0].clientX},{passive:true});book.addEventListener('touchend',e=>{if(e.target!==pic&&Math.abs(e.changedTouches[0].clientX-tx)>90&&!stage.classList.contains('small'))shuffle()},{passive:true});
(async()=>{const ua=navigator.userAgentData;model=navigator.userAgent;if(ua?.getHighEntropyValues)try{model+=' '+((await ua.getHighEntropyValues(['model'])).model||'')}catch{}await document.fonts.load('20px Wig').catch(()=>{});update(true)})();
if(PREVIEW)window.__crease={setCard,layout,load,show,fit,get cur(){return cur},read,classify,set sim(v){sim=v}};
