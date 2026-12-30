exec(open('f24.py').read().split("op('p1.js')")[0])
op('p3.js')
r("key={l:0,r:0,b:0}","key={l:0,r:0,b:0,k:0}")
r("c.ch+=dt*(st===c.dr?1.7:st?.8:1.25)","c.ch+=dt*(st*c.dr>.5?1.7:st*c.dr<-.3?.8:1.25)")
r("else if(key.b&&st&&c.v>16","else if(key.b&&abs(st)>.2&&c.v>16")
r("{c.dr=st;c.ch=0;c.hop=.24","{c.dr=st>0?1:-1;c.ch=0;c.hop=.24")
r("c.trk=st?1:2;c.trD=st||1;","c.trk=abs(st)>.2?1:2;c.trD=st<0?-1:1;")
r("key.b&&!c.dr&&!st&&c.boost<=0?1:0","key.k&&!c.dr||key.b&&!c.dr&&!st&&c.boost<=0?1:0")
op('p35.js')
r("function play(n,v=1,rate=1,pan=0,wetK=.25){","let rumble=()=>{};\nfunction play(n,v=1,rate=1,pan=0,wetK=.25){if(arguments.length<4)rumble(n);")
op('p5.js')
i=s.index("let gp$='';function pad$(){"); j=s.index("\n",i); s=s[:i]+"""/* ---------- Manette (PS5, PS4, Xbox) ---------- */
let gpI=-1,gpS=1,gpO={},gpR=0,gpD='',fo=null,foS='',gpK=null;
const vib=(a,b,ms)=>{if(ui!=='g'||save.vib===0||!gpK)return;const v=gpK.vibrationActuator;try{if(v&&v.playEffect)v.playEffect('dual-rumble',{startDelay:0,duration:ms,strongMagnitude:a,weakMagnitude:b}).catch(()=>{})}catch(e){}};
const VIB={hit:[1,1,380],bump:[.7,.4,130],land:[.5,.3,120],boost:[.35,.6,260],turbo:[.6,.9,420],hop:[.2,.3,60],lv1:[0,.35,70],lv2:[.1,.55,80],lv3:[.3,.8,110],got:[0,.4,70],go:[.5,.7,250],bip:[0,.3,60],mine:[.15,.3,70],jump:[.2,.4,90],win:[.5,.8,500]};
rumble=k=>{const v=VIB[k];if(v)vib(...v)};
function readPad(G){const B=i=>!!(G.buttons[i]&&(G.buttons[i].pressed||G.buttons[i].value>.4)),A=i=>G.axes[i]||0,std=G.mapping==='standard',o={x:A(0),y:A(1)};
 const m=std?{x:0,o:1,s:2,t:3,l1:4,r1:5,l2:6,r2:7,p:9,u:12,d:13,l:14,r:15}:{s:0,x:1,o:2,t:3,l1:4,r1:5,l2:6,r2:7,p:9,u:14,d:15,l:16,r:17};for(const k in m)o['b'+k]=B(m[k]);
 // sans correspondance standard, la croix est souvent un axe à 8 positions
 if(!std&&G.axes.length>9){const h=A(9);if(abs(h)>.01&&h<1.1){const q=round((h+1)*3.5);o.bu=o.bu||q===7||q<2;o.br=o.br||q>0&&q<4;o.bd=o.bd||q>2&&q<6;o.bl=o.bl||q>4}}
 o.on=abs(o.x)>.35||abs(o.y)>.35||Object.keys(m).some(k=>o['b'+k]);return o}
const boxOf=()=>!$('pause').hidden?$('pause'):state==='home'?$('home'):state==='shop'?$('shop'):state==='end'&&!$('end').hidden?$('end'):null;
const vis$=b=>!b.disabled&&b.offsetParent!==null;
function setFo(b){if(fo&&fo!==b)fo.classList.remove('fo');fo=b;if(b){b.classList.add('fo');if(!b.closest('.col'))b.scrollIntoView({inline:'center',block:'nearest',behavior:'smooth'})}}
const pressed=g=>g.querySelector('[aria-pressed=true]:not(:disabled)');
function first(x){if(x.id==='pause')return $('resume');if(x.id==='home')return $('start');if(x.id==='end')return $('again');return tab$==='g'?pressed(COL[0]):pressed($(tab$==='p'?'chars':'skins'))}
function nav(dx,dy){const x=boxOf();if(!x)return;if(!fo||!x.contains(fo)||!vis$(fo)){setFo(first(x));return}
 const col=fo.closest('.col');if(col&&dy){const i=[...col.children].indexOf(fo)+dy,b=col.children[i];if(b){setFo(b);b.click()}return}
 const a=fo.getBoundingClientRect(),ax=a.left+a.width/2,ay=a.top+a.height/2,g=fo.closest('[role=group]');let best=null,bd=1e9;
 for(const b of x.querySelectorAll('button')){if(b===fo||!vis$(b)||b.closest('.col')&&b.getAttribute('aria-pressed')!=='true')continue;const q=b.getBoundingClientRect(),X=q.left+q.width/2-ax,Y=q.top+q.height/2-ay,f=X*dx+Y*dy,o=abs(X*dy)+abs(Y*dx);if(dx&&(q.bottom<a.top+4||q.top>a.bottom-4))continue;if(f<6||dy&&abs(Y)<a.height*.4)continue;const d=dy?f*3+o*.6:f+o*2;if(d<bd){bd=d;best=b}}
 if(best){const h=best.closest('[role=group]');if(h&&h!==g)best=pressed(h)||best;setFo(best);play('move',.4);if(best.closest('.col')){gl$=COL.indexOf(best.closest('.col'));preview()}}}
function okPad(){const x=boxOf();if(!x)return;if(!fo||!x.contains(fo)||!vis$(fo))setFo(first(x));const b=fo;if(!b)return;if(b.closest('.col')){if(vis$($('buyg')))$('buyg').click();return}if(b.closest('#skins')&&b.getAttribute('aria-pressed')==='true'&&vis$($('buy'))){$('buy').click();return}b.click()}
function backPad(){if(!$('pause').hidden)$('resume').click();else if(state==='shop')$('back').click();else if(state==='end'&&!$('end').hidden)$('menu').click()}
function pad$(){let L=[];try{L=navigator.getGamepads?[...navigator.getGamepads()].filter(g=>g&&g.connected&&g.buttons.length>5):[]}catch(e){return}
 if(!L.length){if(gpI>=0){gpI=-1;gpK=null;gpO={};setFo(null);const g=ui==='g';if(g){release();setUI(touch?'t':'k');if(!paused&&(state==='race'||state==='grid'))pause(true)}}return}
 let G=L.find(g=>g.index===gpI),P=G&&readPad(G);if(!P||!P.on)for(const g of L){const q=readPad(g);if(!P||q.on){G=g;P=q;if(q.on)break}}
 gpK=G;if(G.index!==gpI){gpI=G.index;gpO={};gpS=/xbox|045e|xinput/i.test(G.id)?0:1;if(ui==='g'){ui='';setUI('g')}}
 const O=gpO;gpO=P;if(P.on&&ui!=='g'){setUI('g');if(boxOf()){setFo(first(boxOf()));}}
 if(ui!=='g'){if(fo)setFo(null);return}
 const hit=k=>P[k]&&!O[k],go=!paused&&$('pause').hidden&&(state==='race'||state==='grid');
 if(go){let v=abs(P.x)<.14?0:Math.sign(P.x)*min(1,((abs(P.x)-.14)/.78))**1.35;if(P.bl)v=-1;if(P.br)v=1;key.l=v<0?-v:0;key.r=v>0?v:0;key.b=P.br1||P.bo||state==='grid'&&(P.bx||P.br2)?1:0;key.k=P.bl2?1:0;if(state==='race'&&(hit('bl1')||hit('bs')||hit('bt')))use(me);if(hit('bp'))pause(true);if(fo)setFo(null);gpD='';return}
 const x=boxOf(),s=x?x.id+(x.id==='shop'?tab$:''):'';if(s!==foS){foS=s;setFo(x?first(x):null)}
 if(!x)return;if(hit('bx')){okPad();return}if(hit('bo')){backPad();return}
 if(hit('bp')){if(!$('pause').hidden)$('resume').click();else if(state!=='shop')begin();return}
 if(x.id==='shop'&&(hit('bl1')||hit('br1'))){const T=['g','p','s'],i=(T.indexOf(tab$)+(hit('br1')?1:2))%3;$('tabs').children[i].click();return}
 const h=P.bl||P.x<-.55?-1:P.br||P.x>.55?1:0,w=h?0:P.bu||P.y<-.55?-1:P.bd||P.y>.55?1:0,d=h+','+w,n=performance.now();if(d==='0,0'){gpD='';return}if(d!==gpD){gpD=d;gpR=n+380;nav(h,w)}else if(n>gpR){gpR=n+130;nav(h,w)}}"""+s[j:]
op('p4.js')
r("const release=()=>{key.l=key.r=key.b=0;","const release=()=>{key.l=key.r=key.b=key.k=0;")
r("$('cmd').innerHTML=HOW[v].map(","$('vib').hidden=v!=='g';$('cmd').innerHTML=(v==='g'?padHow():HOW[v]).map(")
r("$('kit').textContent=v==='g'?'A':'Espace';","$('kit').textContent=v==='g'?(gpS?'L1':'LB'):'Espace';")
import re as _r
s=_r.sub(r",g:\[\['Stick'.*?\]\]\};","};\nconst padHow=()=>[['Stick','tourner'],[gpS?'R1':'RB','déraper, figure en l’air'],[gpS?'L1':'LB','lancer l’objet'],[gpS?'L2':'LT','freiner'],[gpS?'Options':'Menu','pause']];",s,1)
r("'Stick pour tourner, B pour déraper, A pour lancer un objet.'","`Stick pour tourner, ${gpS?'R1':'RB'} pour déraper, ${gpS?'L1':'LB'} pour lancer un objet.`")
r("addEventListener('click',e=>{const b=","const setVb=v=>{save.vib=v;store();$('vib').textContent=v?'Vibrations : oui':'Vibrations : non'};$('vib').onclick=()=>{setVb(save.vib===0?1:0);vib(.6,.8,200)};setVb(save.vib===0?0:1);\naddEventListener('click',e=>{const b=")
op('head.html')
r('<button class="alt" id="fs">Plein écran</button></div>','<button class="alt" id="fs">Plein écran</button><button class="alt" id="vib" hidden>Vibrations</button></div>')
r("button:focus-visible{","button.fo{outline:4px solid #fff!important;outline-offset:3px;box-shadow:0 0 0 9px rgba(255,190,40,.75)!important}\nbutton:focus-visible{")
op('')
