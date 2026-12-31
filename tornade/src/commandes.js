// Clavier, doigt et manettes (PS5, PS4, Xbox). Le dernier appareil touché prend la main.
export function commandes({K,S,sv,garde,pause,menu,son,tact,categorie,action,plan}){
const $=i=>document.getElementById(i),B=document.body;let src='',ps=0,nom='';
const TX={clav:['ZQSD ou flèches pour rouler · clic pour viser et tirer','ZQSD ou flèches pour rouler. Clique dans le jeu : la souris vise, clic gauche pour tirer, clic droit pour l’arme spéciale (ou X et V). Espace : frein à main, Maj : boost, C : regarder derrière, E : entrer dans le camion, M : carte, Échap : pause.'],
 ps:['R2 : gaz · R1 : tirer · L1 : arme spéciale','R2 pour accélérer, L2 pour freiner et reculer, stick droit pour viser, R1 pour tirer, L1 pour l’arme spéciale, ✕ pour le boost, ○ pour le frein à main, △ pour regarder derrière, □ pour entrer dans le camion, croix du haut pour la carte, Options pour la pause.'],
 xb:['RT : gaz · RB : tirer · LB : arme spéciale','RT pour accélérer, LT pour freiner et reculer, stick droit pour viser, RB pour tirer, LB pour l’arme spéciale, A pour le boost, B pour le frein à main, Y pour regarder derrière, X pour entrer dans le camion, croix du haut pour la carte, Menu pour la pause.'],
 tact:['Glisse à gauche pour tourner · Tir pour tirer','Glisse le pouce sur la moitié gauche pour tourner. À droite : gaz, frein, boost et arme spéciale. Mets l’ennemi devant toi et garde Tir appuyé. Pour le garage, monte dans le camion en roulant par la rampe. Touche la carte pour l’agrandir.'],
 bout:['Flèches à gauche pour tourner · Tir pour tirer','Les flèches à gauche font tourner. À droite : gaz, frein, boost et arme spéciale. Mets l’ennemi devant toi et garde Tir appuyé. Pour le garage, monte dans le camion en roulant par la rampe. Touche la carte pour l’agrandir.']};
const cle=()=>src==='pad'?(ps?'ps':'xb'):src==='tact'?(sv.di?'bout':'tact'):'clav';
const aide=()=>TX[cle()][0];
function maj(){B.dataset.in=src;B.classList.toggle('tact',src==='tact');B.classList.toggle('fleches',!!sv.di);B.classList.toggle('auto',!!sv.auto);B.classList.toggle('tauto',!!sv.tauto);for(const e of document.querySelectorAll('.cmd'))e.textContent=TX[cle()][1]}
let relache=()=>{};const zero=()=>Object.assign(K,{t1:0,t2:0,m:0,rx:0,ry:0,g:0,d:0,f:0,b:0,v:0,ar:0,ax:0,a:0});
function prend(s){S.src=s;if(src===s)return;src=s;zero();maj()}
let tn;function note(t){const n=$('nt');n.textContent=t;n.className='on';clearTimeout(tn);tn=setTimeout(()=>n.className='',2600)}
// ----- menus : flèches, croix ou stick
const pan=()=>document.querySelector('.pan.on');
const cibles=p=>[...p.querySelectorAll('button,select,a')].filter(e=>!e.disabled&&!e.hidden&&e.offsetParent!==null);
function defaut(p){if(p.id==='gar')return p.querySelector('#gl .eq')||cibles(p)[0];return p.querySelector('.pri:not([hidden])')||cibles(p)[0]}
function vise(e){if(!e)return;e.focus({preventScroll:true});e.scrollIntoView({block:'nearest'})}
const boucle=(e,s)=>{const n=e.options.length;e.selectedIndex=(e.selectedIndex+s+n)%n;e.dispatchEvent(new Event('change'))};
function navig(dx,dy){const p=pan();if(!p)return;const L=cibles(p),a=document.activeElement;if(!L.includes(a))return vise(defaut(p));if(dx&&a.tagName==='SELECT')return boucle(a,dx);
 const r=a.getBoundingClientRect();let m=1e9,q=null;for(const e of L){if(e===a)continue;const s=e.getBoundingClientRect();let av,ec;if(dy){av=dy>0?s.top-r.bottom:r.top-s.bottom;ec=Math.max(0,s.left-r.right,r.left-s.right)+Math.abs(s.left+s.width/2-r.left-r.width/2)*.1}else{av=dx>0?s.left-r.right:r.left-s.right;ec=Math.max(0,s.top-r.bottom,r.top-s.bottom)*4}if(av<-4)continue;const d=Math.max(0,av)+ec*2;if(dx&&ec>0)continue;if(d<m){m=d;q=e}}vise(q)}
function valide(){const p=pan();if(!p||performance.now()<tpan)return;const a=document.activeElement;if(!cibles(p).includes(a)){const d=defaut(p);d&&d.click();return}a.tagName==='SELECT'?boucle(a,1):a.click()}
function retour(){const p=pan();if(!p||p.id==='men')return;if(p.id==='pau')pause(0);else menu()}
const jeu=()=>S.mode==='jeu';
// un écran vient de changer : on ignore les appuis pendant un instant, pour ne pas relancer une partie sans le vouloir
let tpan=0,appui=0;addEventListener('pointerdown',e=>{appui=e.timeStamp},true);const ob=new MutationObserver(L=>{for(const m of L)if(m.target.classList.contains('on')&&!/\bon\b/.test(m.oldValue||'')){tpan=Infinity;requestAnimationFrame(()=>requestAnimationFrame(()=>{tpan=performance.now()+320}))}});for(const e of document.querySelectorAll('.pan'))ob.observe(e,{attributes:true,attributeFilter:['class'],attributeOldValue:true});
// et un deuxième appui au même endroit, juste après un changement d'écran, ne compte pas
let der=null,bas=null,fait=0;const refuse=(t,x,y,p)=>{if(t<tpan||der&&der.p!==p.id&&t-der.t<1200&&Math.hypot(x-der.x,y-der.y)<70){if(der)der.t=t;return true}der={p:p.id,t,x,y};return false};
addEventListener('pointerdown',e=>{const b=e.target.closest&&e.target.closest('.pan button,.pan a');bas=e.pointerType!=='mouse'&&b?{b,id:e.pointerId,x:e.clientX,y:e.clientY,t:e.timeStamp}:null},true);
addEventListener('pointerup',e=>{const d=bas;if(!d||d.id!==e.pointerId)return;bas=null;const p=d.b.closest('.pan');if(!p||!p.classList.contains('on')||Math.hypot(e.clientX-d.x,e.clientY-d.y)>14)return;if(!refuse(d.t,d.x,d.y,p)){fait=performance.now();d.b.click()}else fait=performance.now()},true);
addEventListener('click',e=>{if(!e.isTrusted||!e.clientX&&!e.clientY||!e.target.closest)return;const p=e.target.closest('.pan');if(!p)return;if(performance.now()-fait<700&&fait||e.pointerType!=='touch'&&refuse(Math.min(e.timeStamp,appui||1e15),e.clientX,e.clientY,p)){e.preventDefault();e.stopPropagation()}},true);
// ----- clavier
const TC={ArrowLeft:'g',KeyA:'g',ArrowRight:'d',KeyD:'d',ArrowDown:'f',KeyS:'f',Space:'m',KeyX:'t1',KeyV:'t2',ShiftLeft:'b',ShiftRight:'b',ArrowUp:'a',KeyW:'a',KeyC:'v'},DI={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]};
function plein(){const d=document,r=d.documentElement;if(d.fullscreenElement||d.webkitFullscreenElement)(d.exitFullscreen||d.webkitExitFullscreen).call(d);else{const f=r.requestFullscreen||r.webkitRequestFullscreen;if(f){const q=f.call(r);q&&q.catch&&q.catch(()=>{})}}}
addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey)return;prend('clav');const c=e.code;
 if(c==='Escape'||c==='KeyP'){if(!e.repeat){if(jeu())pause(1);else retour()}return}if(c==='KeyF'&&!e.repeat)return plein();if((c==='KeyE'||c==='Enter')&&jeu()&&!e.repeat)return action();if(c==='KeyM'&&jeu()&&!e.repeat)return plan();
 if(jeu()){const k=TC[c];if(k){K[k]=1;e.preventDefault()}return}
 if(DI[c]&&pan()){e.preventDefault();return navig(...DI[c])}if(c==='Enter'&&!e.repeat&&pan()){e.preventDefault();valide()}});
addEventListener('keyup',e=>{const k=TC[e.code];if(k&&src==='clav')K[k]=0});
addEventListener('blur',()=>{zero();if(jeu())pause(1)});
// ----- doigt et souris
addEventListener('pointerdown',e=>{if(e.pointerType==='touch'||e.pointerType==='pen')prend('tact');else prend('clav');if(jeu())son.pause(0)},true);
const LI=[];const lie=(i,k)=>{const b=$(i),D=new Set(),o={b,k,D,vide(){D.clear();K[k]=0;b.classList.remove('ap')}};LI.push(o);b.addEventListener('pointerdown',e=>{if(!jeu())return;e.preventDefault();try{b.setPointerCapture(e.pointerId)}catch(_){}D.add(e.pointerId);K[k]=1;b.classList.add('ap')})};
// un doigt levé n'importe où relâche son bouton, même si l'écran a changé entre-temps
const leve=e=>{for(const o of LI)if(o.D.delete(e.pointerId)&&!o.D.size)o.vide()};for(const x of['pointerup','pointercancel'])addEventListener(x,leve,true);for(const x of['touchend','touchcancel'])addEventListener(x,e=>{if(!e.touches.length)for(const o of LI)o.vide()},true);
lie('bf','f');lie('bb','b');lie('bgz','a');lie('bv','t2');lie('bt','t1');lie('bga','g');lie('bdr','d');
{const z=$('zo'),m=$('ma'),b=$('mb');let id=null,x0=0;const lache=()=>{id=null;K.ax=0;m.className='to';b.style.transform=''};z.addEventListener('pointerdown',e=>{if(id!==null)return;id=e.pointerId;try{z.setPointerCapture(id)}catch(_){}x0=e.clientX;m.style.left=x0+'px';m.style.top=e.clientY+'px';m.className='to on';e.preventDefault()});z.addEventListener('pointermove',e=>{if(e.pointerId!==id)return;let d=(e.clientX-x0)/52;if(Math.abs(d)>1){x0=e.clientX-Math.sign(d)*52;d=Math.sign(d);m.style.left=x0+'px'}K.ax=Math.abs(d)<.06?1e-6:d;b.style.transform=`translate(${d*40}px)`});for(const x of['pointerup','pointercancel'])addEventListener(x,e=>{if(e.pointerId===id)lache()},true);addEventListener('touchend',e=>{if(!e.touches.length&&id!==null)lache()},true);relache=()=>{lache();for(const o of LI)o.vide();zero()}}
for(const x of['gesturestart','dblclick'])document.addEventListener(x,e=>e.preventDefault());
document.addEventListener('touchmove',e=>{if(!e.target.closest||!e.target.closest('.pan')||e.touches.length>1)e.preventDefault()},{passive:false});
// souris : on capture le pointeur pour viser
const cn=$('c');S.sou=0;const capt=()=>{if(src==='clav'&&jeu()&&cn.requestPointerLock&&document.pointerLockElement!==cn){const q=cn.requestPointerLock();q&&q.catch&&q.catch(()=>{})}};
addEventListener('mousedown',e=>{if(!jeu()||src!=='clav'||e.target.closest('button,.pan,#mc'))return;if(document.pointerLockElement!==cn)return capt();if(e.button===0)K.t1=1;if(e.button===2)K.t2=1});addEventListener('mouseup',e=>{if(e.button===0)K.t1=0;if(e.button===2)K.t2=0});
document.addEventListener('pointerlockchange',()=>{S.sou=document.pointerLockElement===cn?1:0;if(!S.sou&&src==='clav'&&jeu())pause(1)});
addEventListener('mousemove',e=>{if(!S.sou||!jeu())return;S.cy-=cl_(e.movementX,120)*.0023;S.pi=Math.max(-.35,Math.min(.6,(S.pi||0)+cl_(e.movementY,120)*.0019));S.mt=0});const cl_=(v,m)=>Math.max(-m,Math.min(m,v||0));
const lib=()=>{if(document.pointerLockElement)document.exitPointerLock()};
let cu;addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;B.classList.remove('sans');clearTimeout(cu);cu=setTimeout(()=>B.classList.add('sans'),1800)});
// ----- manettes
const val=b=>b?typeof b==='number'?b:Math.max(b.value||0,b.pressed?1:0):0;
// ramène toute manette au plan standard : 0 bas,1 droite,2 gauche,3 haut,4-5 L1 R1,6-7 L2 R2,9 menu,12-15 croix
function lit(p){const b=[...p.buttons].map(val),x=[...p.axes];if(p.mapping==='standard')return[b,x[0]||0,x[1]||0,x[2]||0,x[3]||0];const r=b.slice();while(r.length<17)r.push(0);
 if(/054c|dualsense|dualshock|playstation/i.test(p.id)&&!/xbox/i.test(p.id)){r[0]=b[1];r[1]=b[2];r[2]=b[0];r[12]=r[13]=r[14]=r[15]=0;const h=x[9];if(h!==undefined&&h>=-1.01&&h<=1.01){const k=Math.round((h+1)*3.5);r[12]=+(k===7||k<2);r[15]=+(k>0&&k<4);r[13]=+(k>2&&k<6);r[14]=+(k>4)}}
 else if(b.length<=11&&x.length>=6){r[9]=b[7]||0;r[8]=b[6]||0;r[6]=x[2]>0?x[2]:0;r[7]=x[5]>0?x[5]:0;r[12]=+(x[7]<-.5);r[13]=+(x[7]>.5);r[14]=+(x[6]<-.5);r[15]=+(x[6]>.5)}
 return[r.map(v=>v||0),x[0]||0,x[1]||0,x[2]||0,(b.length<=11?x[4]:x[5])||0]}
let ix=-1,av=[],rep=0,sens='',fin0=0,dern='';
const pads=()=>{try{return[...(navigator.getGamepads?navigator.getGamepads():[])].filter(p=>p&&p.connected!==false)}catch(e){return[]}};
const quelle=p=>{ps=/xbox|xinput|045e/i.test(p.id)?0:/054c|dualsense|dualshock|playstation|wireless controller/i.test(p.id)?1:0;nom=ps?/0ce6|0df2|dualsense/i.test(p.id)?'Manette PS5':'Manette PlayStation':/xbox|xinput|045e/i.test(p.id)?'Manette Xbox':'Manette'};
function manette(dt){const L=pads();if(!L.length)return;const m=pan()?pan().id:S.mode;if(m!==dern){dern=m;fin0=performance.now();}
 let act=null;for(const p of L){const[b,x,y]=lit(p);if(Math.abs(x)>.3||Math.abs(y)>.3||b.some(v=>v>.4)){act=p;break}}
 if(act&&(src!=='pad'||act.index!==ix)){ix=act.index;quelle(act);av=lit(act)[0].map(v=>v>.4);src='';prend('pad')}
 if(src!=='pad')return;const p=L.find(q=>q.index===ix);if(!p)return;const[b,x,y,rx,ry]=lit(p),on=i=>b[i]>.4,neuf=i=>on(i)&&!av[i],calme=performance.now()-fin0>450;
 if(jeu()){const a=Math.abs(x);K.ax=a>.12?Math.sign(x)*Math.pow(Math.min(1,(a-.12)/.83),1.25):on(14)?-1:on(15)?1:0;K.f=b[6]>.2?1:0;K.a=!K.f&&b[7]>.12?1:0;K.b=!K.f&&on(0)?1:0;K.m=on(1)?1:0;K.t1=on(5)?1:0;K.t2=on(4)?1:0;K.rx=Math.abs(rx)>.12?rx:0;K.ry=Math.abs(ry)>.12?ry:0;if(neuf(2))action();if(neuf(12)||neuf(8))plan();K.v=on(3)?1:0;if(neuf(9))pause(1)}
 else{zero();const q=pan();if(q){if(!cibles(q).includes(document.activeElement))vise(defaut(q));
  const dx=on(14)||x<-.55?-1:on(15)||x>.55?1:0,dy=on(12)||y<-.55?-1:on(13)||y>.55?1:0,s=dy?'y'+dy:dx?'x'+dx:'';if(s!==sens){sens=s;rep=.38;if(s)navig(dy?0:dx,dy)}else if(s&&(rep-=dt)<0){rep=.13;navig(dy?0:dx,dy)}
  if(neuf(9)&&q.id==='pau')pause(0);else if(calme){if(neuf(0))valide();else if(neuf(1))retour();else if(q.id==='gar'&&(neuf(4)||neuf(5)))categorie(neuf(5)?1:-1)}}}
 av=b.map(v=>v>.4)}
function secoue(f,g,ms){if(src!=='pad'||sv.vi===0)return;const p=pads().find(q=>q.index===ix),a=p&&p.vibrationActuator;if(!a||!a.playEffect)return;try{const q=a.playEffect('dual-rumble',{startDelay:0,duration:ms,strongMagnitude:Math.min(1,f),weakMagnitude:Math.min(1,g)});q&&q.catch&&q.catch(()=>{})}catch(e){}}
const vib=n=>{if(sv.vi===0)return;try{src==='tact'&&navigator.vibrate&&navigator.vibrate(n)}catch(e){}Array.isArray(n)?secoue(1,1,700):secoue(.8,.6,180)};
let gr=0;const gronde=(dt,q,b)=>{gr-=dt;if(gr<0&&q+b>.08){gr=.16;secoue(q*.75,q*.35+b,200)}};
addEventListener('gamepadconnected',e=>{quelle(e.gamepad);note(nom+' prête')});
addEventListener('gamepaddisconnected',e=>{if(src==='pad'&&e.gamepad.index===ix){ix=-1;if(jeu())pause(1);prend(tact?'tact':'clav');note('Manette débranchée')}});
// ----- réglages
const di=$('bdi'),vi=$('bvi'),au=$('bau'),ta=$('bta'),mu=$('bmu'),mr=()=>{ta.textContent=sv.tauto?'Tir automatique':'Tir manuel';mu.textContent=sv.mu===0?'Musique coupée':'Musique activée';$('bpx').textContent=sv.px===0?'Image : nette':'Image : rétro (gros pixels)';au.textContent=sv.auto?'Accélération automatique':'Accélération manuelle';di.textContent=sv.di?'Direction au doigt : flèches':'Direction au doigt : glisser';vi.textContent=sv.vi===0?'Vibrations coupées':'Vibrations activées'};di.onclick=()=>{sv.di=sv.di?0:1;garde();mr();maj()};ta.onclick=()=>{sv.tauto=sv.tauto?0:1;garde();mr();maj()};mu.onclick=()=>{sv.mu=sv.mu===0?1:0;garde();mr()};au.onclick=()=>{sv.auto=sv.auto?0:1;garde();mr();maj()};vi.onclick=()=>{sv.vi=sv.vi===0?1:0;garde();mr();vib(60)};mr();
if(!tact&&!navigator.maxTouchPoints)di.hidden=true;$('bpl').onclick=plein;const R=document.documentElement;if(!R.requestFullscreen&&!R.webkitRequestFullscreen){$('bpl').hidden=true;if(!navigator.standalone&&/iP(hone|ad|od)/.test(navigator.userAgent))$('ios').hidden=false}
prend(tact?'tact':'clav');return{manette,vib,secoue,capt,lib,relache:()=>relache(),gronde,aide,get src(){return src}}}
