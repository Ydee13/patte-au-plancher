exec(open('f24.py').read().split("op('p1.js')")[0])
op('p3.js')
r("metalnessFactor=vM.x;').replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\\nroughnessFactor=vM.y;')};mBody.","metalnessFactor=min(vM.x,1.);if(vM.x>1.5)totalEmissiveRadiance+=vColor*2.2;').replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\\nroughnessFactor=vM.y;')};mBody.")
r(" kd(KG.paint,paint).receiveShadow=true;kd(KG.body,mBody);kd(KG.glow,glowM).castShadow=false;kd(KG.red,red).castShadow=false;kd(KG.lamp,mLamp).castShadow=false;"," const km={paint:kd(KG.paint,paint),body:kd(KG.body,mBody),glow:kd(KG.glow,glowM),red:kd(KG.red,red),lamp:kd(KG.lamp,mLamp)};km.paint.receiveShadow=true;km.glow.castShadow=km.red.castShadow=km.lamp.castShadow=false;let kp;")
r("q.position.set(0,.62,-1.475);q.rotation.set(.12,PI,0);bk.add(q)}","q.position.set(0,.62,-1.475);q.rotation.set(.12,PI,0);bk.add(q);kp=q}")
r("h.position.set(p[0],.34,p[1]);ti.add(h);return{h,s}});","h.position.set(p[0],.34,p[1]);ti.add(h);return{h,s,t}});")
r("gl.visible=false;h.add(gl);return{h,s,gl,r:.34/p[2]}});","gl.visible=false;h.add(gl);return{h,s,t,gl,r0:p[2],r:.34/p[2]}});")
r("return{...d,i,g,b,tk,","return{...d,km,kp,eq:{v:'kart',w:'sport',g:'voile'},fs:1,mv:1,ma:1,mh:1,i,g,b,tk,")
i=s.index("function setVeh(v){");j=s.index("\n",i)
s=s[:i]+"""/* garage : véhicules, roues et voiles, tous modélisés sous Blender. st : vitesse, accélération, maniabilité */
const VEH=[{id:'kart',n:'Kart',px:0,st:[3,3,3],w:[[.8,1,.3,.32],[.86,-.98,.38,.44]],pl:[.62,-1.475,.12],fl:[.27,.9,-1.92,-2.07]},
{id:'rallye',n:'Rallye',px:0,st:[3,3,3]},
{id:'buggy',n:'Buggy',px:200,st:[2,4,4],w:[[.95,1.02,.42,.36],[.96,-.98,.46,.44]],pl:[.56,-1.665,0],fl:[.34,1.08,-1.74,-2.2]},
{id:'retro',n:'Vieux bolide',px:300,st:[4,2,3],w:[[.88,1.12,.42,.24],[.88,-1.05,.42,.28]],pl:[.72,-1.722,.3],fl:[.49,.43,-1.78,-1.8]},
{id:'bolide',n:'Formule',px:500,st:[5,3,2],w:[[.94,1.15,.36,.4],[.94,-1.05,.4,.52]],pl:[.86,-1.805,0],fl:[.13,.5,-1.5,-1.8]},
{id:'fusee',n:'Fusée',px:700,st:[5,4,1],w:[[.9,1.02,.34,.32],[.93,-.98,.38,.42]],pl:[1.02,-1.505,.28],fl:[.02,.54,-1.62,-1.7,2.3]},
{id:'requin',n:'Requin',px:900,st:[4,4,3],w:[[.9,1,.34,.3],[.92,-.98,.38,.4]],pl:[.98,-1.405,0],fl:[.3,.46,-1.6,-1.8]}],
WHE=[{id:'sport',n:'Sport',px:0,st:[0,0,0]},{id:'boue',n:'Tout-terrain',px:100,st:[-1,1,0]},{id:'rayons',n:'Rayons',px:150,st:[0,-1,1]},{id:'bois',n:'Charrette',px:200,st:[-1,0,1]},{id:'neon',n:'Néon',px:350,st:[1,0,-1]},{id:'donut',n:'Donut',px:450,st:[-1,1,1]},{id:'or',n:'Étoile d’or',px:800,st:[1,1,0]}],
GLI=[{id:'voile',n:'Parapente',px:0,m:'glider',st:[0,0,0]},{id:'rond',n:'Parachute',px:100,m:'v_rond',st:[-1,1,0]},{id:'delta',n:'Deltaplane',px:200,m:'v_delta',st:[1,-1,0]},{id:'ballons',n:'Ballons',px:300,m:'v_ballons',st:[-1,0,1]},{id:'papillon',n:'Papillon',px:400,m:'v_papillon',st:[0,0,1],f:1},{id:'biplan',n:'Biplan',px:500,m:'v_biplan',st:[1,0,0]},{id:'dragon',n:'Ailes de dragon',px:700,m:'v_dragon',st:[1,1,-1],f:1}];
const PARTS=[VEH,WHE,GLI],KIT=[['buggy','boue','rond'],['retro','rayons','papillon'],['fusee','sport','biplan'],['kart','donut','voile'],['requin','or','dragon'],['bolide','neon','delta']];
if(!VEH.some(v=>v.id===save.veh))save.veh='kart';if(!WHE.some(v=>v.id===save.wh))save.wh='sport';if(!GLI.some(v=>v.id===save.gl))save.gl='voile';if(!Array.isArray(save.ownG))save.ownG=['kart','rallye','sport','voile'];
const cgOf=k=>CG[k]||(CARS[k]?CG[k]=carSet(k):null),wingC={voile:gWing};let garOK=false;
function equip(c,v,w,g){let V=VEH.find(q=>q.id===v),G=GLI.find(q=>q.id===g);const lo=c.me?'':'L';if(!garOK){if(v!=='rallye')V=VEH[0];w='sport';G=GLI[0]}c.eq={v:V.id,w,g:G.id};const R=V.id==='rallye';c.bk.visible=!R;c.br.visible=R;for(const q of c.wk)q.h.visible=!R;for(const q of c.wh)q.h.visible=R;c.lods=[];
 const WG=cgOf(w==='sport'?'wheel'+lo:'w_'+w+lo).body,wf=!c.me&&w==='sport'?CG.wheelF.body:null;for(const q of[...c.wk,...c.wh]){q.t.geometry=WG;if(wf)c.lods.push([q.t,WG,wf])}
 if(!R){const S=cgOf(V.id+lo),F=!c.me&&V.id==='kart'?CG.kartF:null;for(const k in c.km){c.km[k].geometry=S[k]||c.km[k].geometry;c.km[k].visible=!!S[k];if(F&&F[k])c.lods.push([c.km[k],S[k],F[k]])}
  c.wk.forEach((q,i)=>{const p=V.w[i>>1];q.h.position.set(i%2?-p[0]:p[0],p[2],p[1]);q.t.scale.set(p[3],p[2],p[2]);q.gl.scale.setScalar(p[2]/q.r0);q.r=.34/p[2]});
  c.kp.position.set(0,V.pl[0],V.pl[1]-.004);c.kp.rotation.set(V.pl[2],PI,0);const f=V.fl;c.fs=f[4]||1;c.fl.children.forEach((q,i)=>{q.position.set(i?-f[0]:f[0],f[1],f[2]);q.rotation.x=f[3]})}
 c.wing.geometry=wingC[G.id]||(wingC[G.id]=wGeo(G.m));c.flap=G.f||0;c.far=false}
const statOf=(v,w,g)=>[0,1,2].map(i=>clamp(VEH.find(q=>q.id===v).st[i]+WHE.find(q=>q.id===w).st[i]*.5+GLI.find(q=>q.id===g).st[i]*.5,.5,6));
function outfit(v=save.veh,w=save.wh,g=save.gl){equip(me,v,w,g);const s=statOf(v,w,g);me.mv=1+(s[0]-3)*.007;me.ma=1+(s[1]-3)*.06;me.mh=1+(s[2]-3)*.045;for(const c of cars)if(c!==me)equip(c,...KIT[c.ch0]);if(M)U0.da.value=dirtA()}
function loadGarage(){const s=document.createElement('script');s.src='garage.js';s.onload=()=>{Object.assign(CARS,GAR.cars);Object.assign(WLD,GAR.wld);garOK=true;if(state==='home')outfit();else if(state==='shop')preview();else garLate=true};document.head.append(s)}
let garLate=false;"""+s[j:]
r("(save.veh==='kart'?c.wk:c.wh).forEach(","(c.eq.v!=='rallye'?c.wk:c.wh).forEach(")
r("for(const w of save.veh==='kart'?c.wk:c.wh)w.h.position.x;","")
r("const wg=c.air&&c.at>.12&&c.trT<=0?1:0;","const wg=c.show||c.air&&c.at>.12&&c.trT<=0?1:0;")
r("c.wing.scale.set(w*w*o,.35+.65*w,(.4+.6*w)*o);const q=time*2.3+c.i;","const tn=time$.value,q=tn*2.3+c.i;c.wing.scale.set(w*w*o*(c.flap?.9+.1*sin(tn*9+c.i):1),.35+.65*w,(.4+.6*w)*o);")
r("c.fl.children.forEach(f=>f.scale.set(1,z,1))","c.fl.children.forEach(f=>f.scale.set(c.fs,z*c.fs*.8+.2*z,c.fs))")
r("const dirtA=()=>save.veh==='kart'?.9:M.da;","const dirtA=()=>me.eq.v!=='rallye'?.9:M.da;")
i=s.index("const FARM=new Map()");j=s.index("function lodCars()");s=s[:i]+"for(const c of cars){c.lods=[];c.far=false}\n"+s[j:]
r("*ss(0,14,v)*(1-.18*ss(30,55,v));c.yaw=yaw;","*ss(0,14,v)*(1-.18*ss(30,55,v))*c.mh;c.yaw=yaw;")
r("const mx=vm+(bo?13:0);let acc=brk?-21:max(-14,(bo?34:17)*(1-(vf/mx)**2));","const mx=vm*c.mv+(bo?13:0);let acc=brk?-21:max(-14,(bo?34:17)*c.ma*(1-(vf/mx)**2));")
op('p4.js')
r("function home(){state='home';","function home(){me.show=0;state='home';if(garLate)garLate=false;outfit();")
r("function begin(){if(busy)return;","function begin(){if(busy)return;me.show=0;garLate=false;outfit();")
r("$('skins').querySelector(`[data-k=${sel}]`).scrollIntoView({inline:'center',block:'nearest'});tab('p')}","$('skins').querySelector(`[data-k=${sel}]`).scrollIntoView({inline:'center',block:'nearest'});gs=[save.veh,save.wh,save.gl];gl$=0;tab('g')}")
i=s.index("function tab(t){");j=s.index("\n",i)
s=s[:i]+"""/* garage : trois colonnes à faire défiler, la pièce du milieu est choisie */
let gs=['kart','sport','voile'],gl$=0,tab$='g';const COL=['g0','g1','g2'].map($);
COL.forEach((el,c)=>{el.innerHTML=PARTS[c].map(p=>`<button data-g="${p.id}" aria-label="${p.n}"><img src="ui/g_${p.id==='rallye'?'rally':p.id==='sport'?'wheel':c===2?p.m:p.id}.webp" alt="" loading="lazy" draggable="false"><small></small></button>`).join('');
 for(const b of el.children)b.onclick=()=>{const i=[...el.children].indexOf(b);el.scrollTo({top:b.offsetTop-(el.clientHeight-b.offsetHeight)/2,behavior:'smooth'});choose(c,i)};
 let to=0;el.addEventListener('scroll',()=>{if(tab$!=='g'||state!=='shop')return;clearTimeout(to);to=setTimeout(()=>{const m=el.scrollTop+el.clientHeight/2;let b=0,d=1e9;[...el.children].forEach((x,i)=>{const q=abs(x.offsetTop+x.offsetHeight/2-m);if(q<d){d=q;b=i}});choose(c,b)},90)},{passive:true})});
const place=()=>COL.forEach((el,c)=>{const b=el.querySelector(`[data-g="${gs[c]}"]`);el.scrollTop=b.offsetTop-(el.clientHeight-b.offsetHeight)/2});
function choose(c,i){const id=PARTS[c][i].id;if(gs[c]===id){if(gl$!==c){gl$=c;preview()}return}gs[c]=id;gl$=c;sound();beep(560+c*110,.04,.06);preview()}
const locked=()=>PARTS.map((P,c)=>P.find(p=>p.id===gs[c])).filter(p=>!save.ownG.includes(p.id));
function preview(){outfit(...gs);me.show=tab$==='g'&&gl$===2&&gs[0]!=='rallye'?1:0;if(M)U0.da.value=max(dirtA(),.3);const L=locked();if(!L.length){save.veh=gs[0];save.wh=gs[1];save.gl=gs[2]}
 COL.forEach((el,c)=>{for(const b of el.children){const p=PARTS[c].find(q=>q.id===b.dataset.g),o=save.ownG.includes(p.id);b.setAttribute('aria-pressed',p.id===gs[c]);b.classList.toggle('no',!o);b.lastChild.innerHTML=o?'':`<i class="coin"></i>${p.px}`}});
 if(tab$==='g'){const p=PARTS[gl$].find(q=>q.id===gs[gl$]);$('sn').textContent=p.n;const s=statOf(...gs);$('st').innerHTML=['Vitesse','Accélération','Maniabilité'].map((n,i)=>`<span>${n}<b><i style="width:${round(s[i]/6*100)}%"></i></b></span>`).join('');
  const b=$('buyg'),x=L.find(q=>q===p)||L[0];b.disabled=!x||save.coins<x.px;b.textContent=!x?'Équipé':save.coins<x.px?`Il manque ${x.px-save.coins}`:`Acheter ${x.px}`}store()}
const round=Math.round;$('buyg').onclick=()=>{const p=PARTS[gl$].find(q=>q.id===gs[gl$]),L=locked(),x=L.find(q=>q===p)||L[0];if(!x||save.coins<x.px)return;save.coins-=x.px;save.ownG.push(x.id);sound();ding();preview()};
function tab(t){tab$=t;press('tabs',b=>b.dataset.t===t);const P=t==='p',G=t==='g';$('chars').hidden=!P;$('gar').hidden=$('st').hidden=$('buyg').hidden=!G;$('skins').hidden=$('buy').hidden=t!=='s';preview();if(G)place();else $('sn').textContent=P?CHR[save.chr].n:SKINS.find(k=>k.id===sel).n}"""+s[j:]
r("save.chr=+b.dataset.c;cast();store();","save.chr=+b.dataset.c;cast();preview();store();")
i=s.index("const syncV=()=>");j=s.index("$('back').onclick=home;",i);s=s[:i]+s[j:]
op('p5.js')
r("const R$=save.veh==='kart'?0:2.5;r$=r+R$","const R$=(me.eq.v!=='rallye'?({bolide:1.1,fusee:.8,requin:.7,buggy:.6,retro:.5}[me.eq.v]||0):2.5)+(me.show?2.2:0);r$+=(r+R$-r$)*(snap||!dt?1:1-exp(-6*dt));up$+=((me.show?1.05:me.eq.v==='buggy'?.35:0)-up$)*(1-exp(-6*dt))")
r("P.y+(S?2.3:2.1),P.z+cos(b)*r$);look.set(P.x,P.y+(portrait?(S?.1:.55):S?.5:.7),P.z)","P.y+(S?2.3:2.1)+up$*.5,P.z+cos(b)*r$);look.set(P.x,P.y+(portrait?(S?-.35:.55):S?.5:.7)+up$,P.z)")
r("let r$=7,","let up$=0,r$=7,")
r("cast();setVeh(save.veh);","cast();outfit();")
r("()=>requestAnimationFrame(frame));\n","()=>{requestAnimationFrame(frame);setTimeout(loadGarage,300)});\n")
r("window.game={","window.game={equip,outfit,get gar(){return garOK},choose,tab,")
op('head.html')
r('<button data-t="p">Pilotes</button><button data-t="s">Skins</button>','<button data-t="g">Garage</button><button data-t="p">Pilotes</button><button data-t="s">Peinture</button>')
r(' <div id="veh" class="sg" role="group" aria-label="Véhicule"><button data-v="kart">Kart</button><button data-v="rallye">Rallye</button></div>\n',' <div id="gar"><div class="col" id="g0" role="group" aria-label="Véhicule"></div><div class="col" id="g1" role="group" aria-label="Roues"></div><div class="col" id="g2" role="group" aria-label="Parachute"></div></div>\n <div id="st"></div>\n')
r('<button class="go" id="buy"></button>','<button class="go" id="buy"></button><button class="go" id="buyg"></button>')
r("#shop .btns{margin-top:14px}","""#gar{position:relative;display:grid;grid-template-columns:repeat(3,1fr);gap:8px;width:min(94%,430px);height:216px;padding:8px;border-radius:20px;background:linear-gradient(#3a4560,#1a2236 50%,#273150);box-shadow:inset 0 1px 0 rgba(255,255,255,.45),0 0 0 2px #0b0f1a,0 0 0 4px #9aa5ba,0 8px 16px rgba(0,0,0,.45)}
#gar[hidden]{display:none}
.col{height:200px;overflow-y:auto;overscroll-behavior:contain;touch-action:pan-y;scroll-snap-type:y mandatory;scrollbar-width:none;border-radius:13px;padding:62px 0;background:linear-gradient(#6f86b4,#dfe8f8 34%,#f4f8ff 50%,#dfe8f8 66%,#6f86b4);box-shadow:inset 0 5px 12px rgba(10,16,36,.65),inset 0 -5px 12px rgba(10,16,36,.65)}
.col::-webkit-scrollbar{display:none}.col *{touch-action:pan-y}
.col button{position:relative;display:block;width:100%;height:76px;padding:0;background:none;scroll-snap-align:center;opacity:.62;transform:scale(.78);transition:transform .16s,opacity .16s}
.col button[aria-pressed=true]{opacity:1;transform:scale(1.06)}.col img{width:100%;height:100%;object-fit:contain;pointer-events:none;filter:drop-shadow(0 3px 3px rgba(10,20,50,.4))}
.col .no img{filter:brightness(.55) saturate(.5) drop-shadow(0 3px 3px rgba(10,20,50,.4))}.col .no[aria-pressed=true] img{filter:brightness(.9) drop-shadow(0 3px 3px rgba(10,20,50,.4))}
.col small{position:absolute;right:3px;bottom:3px;font:400 14px 'Lilita One',Inter,sans-serif;padding:1px 7px 1px 3px;border-radius:9px;background:rgba(20,27,48,.86);text-shadow:none}.col small:empty{display:none}.col .coin{width:15px;height:15px;margin-right:3px;vertical-align:-2px}
#gar::after{content:'';position:absolute;left:4px;right:4px;top:50%;height:82px;transform:translateY(-50%);border:4px solid #ffc92e;border-radius:15px;box-shadow:0 0 0 2px #6a3b00,0 0 14px rgba(255,190,40,.6),inset 0 0 0 1.5px rgba(255,255,255,.7);pointer-events:none}
#st{display:flex;gap:12px;width:min(92%,420px);margin-top:10px;font-size:12.5px;font-weight:700}#st[hidden]{display:none}#st span{flex:1;text-align:left}#st b{display:block;height:9px;margin-top:3px;border-radius:6px;background:#0f1526;box-shadow:0 0 0 1.5px #9aa5ba;overflow:hidden}#st i{display:block;height:100%;border-radius:6px;background:linear-gradient(#ffe07a,#ff9a1c);transition:width .25s}
#tabs button{padding:0 14px}
#shop .btns{margin-top:14px}""")
r(" #tb{margin:8px 0}#tb td{padding:4px 8px!important}"," #gar{height:146px;width:92%}.col{height:130px;padding:36px 0}.col button{height:58px}#gar::after{height:62px}#st{margin-top:6px;font-size:11px}#shop #sn{margin:0 0 2px}\n #tb{margin:8px 0}#tb td{padding:4px 8px!important}")
r(" #tools{left:28px;top:248px}"," #gar{width:min(96%,560px);height:316px}.col{height:300px;padding:102px 0}.col button{height:96px}#gar::after{height:104px}#st{width:min(94%,540px);font-size:15px}#st b{height:12px}\n #tools{left:28px;top:248px}")
op('')
