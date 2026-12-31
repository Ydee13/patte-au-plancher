
// ---------- une seule carte, sans fin : zones de 2 km, chacune son paysage, son danger et sa violence
const ZL=3000,ORD=[0,1,3,4,2],NOM=['Les Grandes Plaines','La Côte Grise','Le Mont Cendre','La Ville Morte','Le Col Blanc'],DAN=['tornade','tsunami','volcan','séisme','avalanche'];
const hz_=i=>{const x=Math.sin(i*91.7+3.1)*43758.5453;return x-Math.floor(x)},sm_=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)};
const zone=z=>Math.floor((z+ZL/2)/ZL),biome=i=>ORD[((i%5)+5)%5],violence=i=>i?cl(Math.floor(1+Math.abs(i)*.55+hz_(i)*1.3),1,5):1,bord=z=>{const u=((z+ZL/2)%ZL+ZL)%ZL;return Math.min(u,ZL-u)};
// le camion-garage : tiré au sort à chaque lancement du jeu (place et côté de la route)
const CAM=1300,GR=Math.random()*1000,al_=k=>{const x=Math.sin(k*47.3+GR)*43758.5453;return x-Math.floor(x)},zc=k=>{let z=k*CAM+(al_(k)-.5)*900;const u=((z+ZL/2)%ZL+ZL)%ZL;if(u<240)z+=240-u;else if(u>ZL-240)z-=u-(ZL-240);return z},cot=k=>al_(k+.37)<.5?1:-1,kc=z=>{const a=Math.round(z/CAM);let b=a,m=1e9;for(const k of[a-1,a,a+1]){const d=Math.abs(zc(k)-z);if(d<m){m=d;b=k}}return b};let CG=null;const poC=k=>CG.poser(k,U,zc(k),cot(k));
const vol_=zi=>{CT.vz={x:R(zi*ZL)+1050,z:zi*ZL+1500}};
function placer(k=sv.k){vider();cel.clear();S.nv=sv.eq.slice();if(PC)PC.installe(S.nv);mF.uniforms.no.value=0;E.fin.x=1e9;const z=zc(k)-26;Object.assign(P,{x:route(z),z,a:Math.atan(dR(z)),vx:0,vz:0,v:0,st:0,sante:100,boost:100,bo:0,h:0,vy:0,air:0,rx:0,rz:0,inv:0,capt:0,cp:null,saut:0,lev:0});P.y=sol(P.x,P.z);pk.G.visible=true;pk.G.scale.setScalar(1);
 calme(rn(30,22));poC(k);S.zi=zone(z);S.cap=Math.atan(dR(z));S.ma=0;S.gain=[];D.tombe.clear();D.pots.forEach(p=>p.i=-1);semer(1)}
// ---------- contenu de la carte : toujours le même au même endroit
const CE=64,cel=new Map(),pris=new Set();const graine=a=>()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
function piece(id,z,d,k,t){if(pris.has(id))return;S.pq=[k,t-1];const o=objet('piece',z,d);o.slot=k;o.tier=t;o.id=id;return o}
function cellule(c){const r=graine(c*7919+13),z=(c+.5)*CE,L=[];cel.set(c,L);if(Math.abs(z-zc(kc(z)))<46||bord(z)<30)return;const zi=zone(z),b=biome(zi),v=violence(zi),n0=objs.length;const tier=()=>{const q=r();return cl(Math.round(.75+v*.45+(q-.5)*1.5),1,3)};
 if(r()<.30+.05*v){const PL=POSE[b],k=PL[Math.floor(r()*PL.length)],s=r()<.5?1:-1;objet(k,z+r()*20-10,k==='arbre'?s*2.6:LONG[k]?s*(2.1+r()*.7):s*(.6+r()*2.1))}
 if(r()<.34)objet('jerry',z+r()*24+8,r()*4.8-2.4);
 if(r()<.30){const loin=r()<.5,s=r()<.5?1:-1;piece(c+'a',z-r()*24,loin?s*(16+r()*(b===3?14:120)):r()*5-2.5,Math.floor(r()*5),loin?Math.min(3,tier()+(r()<.3?1:0)):tier())}
 if(b!==3&&r()<.03+.014*v){const s=r()<.5?1:-1,d=s*(17+r()*45),o=objet('avion',z,d);o.ry=o.m.rotation.y=r()*6.28;for(const q of[0,1])piece(c+'v'+q,z+(q?7:-6),d-s*6.5,Math.floor(r()*5),Math.min(3,Math.max(2,tier()+1)))}
 for(let i=n0;i<objs.length;i++){objs[i].c=c;L.push(objs[i])}}
function semer(tout){const av=Math.cos(P.a)>=0,i0=Math.floor((P.z-(av?300:430))/CE),i1=Math.floor((P.z+(av?430:300))/CE);for(let c=i0;c<=i1;c++)if(!cel.has(c)){cellule(c);if(!tout)break}
 if(tout||S.zv===undefined||Math.abs(P.z-S.zv)>40){S.zv=P.z;for(const c of cel.keys())if(Math.abs((c+.5)*CE-P.z)>520)cel.delete(c);objs=objs.filter(o=>{const v=(o.c===undefined?Math.abs(o.z-P.z)<200:cel.has(o.c))&&!o.pris&&o.y<170&&o.y>-55;if(!v)scene.remove(o.m);return v});
  if(cat===0)for(let q=0;q<2;q++){const k=Math.round(P.z/420+(q?.5:-.5)),i=((k%2)+2)%2,g=D.granges[i],z=k*420+130;if(g.k!==k&&bord(z)>60&&Math.abs(z-zc(kc(z)))>70){g.k=k;g.poser(z,(hz_(k)<.5?1:-1)*(27+hz_(k+9)*14),hz_(k+3)*1.2-.6+(hz_(k)<.5?Math.PI:0))}}}
 const k=kc(P.z);if(k!==CG.k)poC(k)}
// ---------- catastrophes : calme, alerte, poursuite, fin
const SEUIL=8,EVO=['La tornade grossit !','La vague grandit !','La nuée gonfle !','La faille s’élargit !','L’avalanche grossit !'],ACC=['La tornade accélère !','La vague accélère !','La nuée accélère !','Le sol s’ouvre plus vite !','L’avalanche accélère !'],FI=['La tornade s’évapore','La vague retombe','La nuée se dissipe','La terre se calme','L’avalanche s’arrête'],LA=['La tornade est là','La vague est là','La nuée est là','Le sol s’ouvre','L’avalanche est là'];
function avale(o){if(o.av||o.pris||S.mode!=='jeu'||S.ph!=='actif')return;o.av=1;S.nb++;S.av+=/piece|avion|conteneur|voiture|barque|arbre/.test(o.k)?2:1;const n=Math.min(5,Math.floor(S.av/SEUIL));if(n>S.ev){S.ev=n;dire(EVO[cat],`Force ${n+1} · elle a avalé ${S.nb} objets`,2,'al');son.sirene(2);sec2=Math.max(sec2,.3)}}
function calme(t){S.ph='calme';$('al').className='';S.tA=t;S.hz=0;S.te=0;S.pal=S.av=S.ev=S.es=S.nb=0;S.dz=0;S.fz=[];S.fi=0;S.zf=undefined;S.G=900;S.cr=0;S.as=0;proch=0;E.gouf=U.gouf.value=-1e6;for(const f of E.fiss)f.set(-1e6,2.4,1,0);tor.ph='suit';tor.t=0}
const viole=()=>violence(S.zi),sens=()=>Math.cos(P.a-Math.atan(dR(P.z)))>=0?1:-1;
// violence de 0 à 4 : taille, vent, brume
const vio=()=>S.mode==='menu'?1:viole()-1;
function alerte(){const v=viole();calme(0);S.ph='alerte';S.TE=S.te=13-v;S.dir=sens();S.bip=0;S.G=520;const a=S.cap=Math.atan(dR(P.z));E.gd=U.gd.value=S.dir;tor.x=P.x-S.dir*Math.sin(a)*620;tor.z=P.z-S.dir*Math.cos(a)*620;tor.vx=tor.vz=0;$('al').className='on ale'}
function finEv(gagne,t){if(S.ph==='calme')return;const act=S.ph==='actif';S.ph='fin';S.te=6;$('al').className='';if(gagne&&act){const n=viole()*2+S.ev;sv.fe+=n;sv.su++;S.ma++;P.sante=Math.min(100,P.sante+30);garde();dire(t||FI[cat],`Tu as survécu · +${n} ferraille`,3);son.bip(520,.2,.16)}}
function evMaj(dt){if(S.mode==='panne'&&S.ph!=='actif'){fin('Véhicule détruit');return}if(S.mode==='menu'){S.hz=1;return}if(S.mode!=='jeu'&&S.mode!=='panne')return;const v=viole();
 if(S.ph==='calme'){S.tA-=dt*(Math.abs(P.v)>3?1:.35);if(S.tA<0&&bord(P.z)>300&&S.mode==='jeu')alerte()}
 else if(S.ph==='alerte'){S.te-=dt;S.bip-=dt;if(S.bip<0){S.bip=2.6;son.sirene(2.4);C.secoue(.35,.35,220)}const u=cl(1-S.te/S.TE);S.hz=cl(u*1.4);S.G=mix(520,170-v*8,u);if(cat===3&&Math.random()<dt*2){sec2=Math.max(sec2,.12+u*.2);son.coup(.4,60)}if(S.te<=0){S.ph='actif';S.TE=S.te=42+v*8;S.hz=1;dire(LA[cat],'Elle est derrière toi. Fuis !',2.6,'al');son.tonnerre(.1);sec2=.5;if(cat<3)eclat=1}}
 else if(S.ph==='actif'){S.te-=dt;S.dz+=Math.max(0,S.dir*(P.vx*Math.sin(S.cap)+P.vz*Math.cos(S.cap)))*dt;const q=Math.floor(S.dz/650);if(q>S.pal){S.pal=q;dire(ACC[cat],'Garde ton boost',1.9,'al');son.sirene(2);son.tonnerre(.1);sec2=Math.max(sec2,.35);if(!cat&&tor.ph==='calme'){tor.ph='suit';tor.t=0}}if(S.te<=0&&S.mode==='jeu')finEv(1)}
 else{S.te-=dt;S.hz=Math.max(0,S.hz-dt/4.5);S.G+=dt*32;if(S.te<=0&&S.mode==='jeu')calme(Math.max(16,rn(52,34)-v*4))}}
function torMaj(dt){const e=vio(),av=Math.hypot(tor.x-P.x,tor.z-P.z);tor.t+=dt;tor.w=(11+e*4.6)*(1+.075*S.es);let gx=tor.x,gz=tor.z,vm=0,acc=1.4;const O=T.u.opa;
 if(S.mode==='menu'){gx=route(P.z-150)+5+Math.sin(S.t*.2)*9;gz=P.z-165+Math.sin(S.t*.13)*14;vm=9;O.value=1}
 else if(S.mode==='jeu'||S.mode==='fin'){const a=S.cap;
  if(S.ph==='calme'){O.value=0;gx=tor.x=mix(tor.x,P.x-Math.sin(P.a)*1500,am(.3,dt));gz=tor.z=mix(tor.z,P.z-Math.cos(P.a)*1500,am(.3,dt))}
  else if(S.ph==='alerte'){O.value=S.hz;gx=P.x-S.dir*Math.sin(a)*S.G;gz=P.z-S.dir*Math.cos(a)*S.G;vm=70;acc=3}
  else if(S.ph==='actif'){gx=P.x+(av>tor.w*5?Math.sin(S.t*.6)*8:0);gz=P.z;const b=25.4+e*1.05+S.pal*.6+S.es*.14;if(tor.ph==='suit'){vm=av>175?Math.max(46,Math.abs(P.v)+9):b+(av>115?3.5:0);acc=2.2;O.value=mix(O.value,1,am(2,dt));if(tor.t>10+e){tor.t=0;tor.ph='calme';dire('Elle faiblit','Prends de l’avance !',1.6)}}
   else{vm=av>150?Math.abs(P.v):b-4.6;O.value=mix(O.value,.62,am(1,dt));if(tor.t>Math.max(2.4,5.2-e*.5)){tor.ph='suit';tor.t=0;dire('Elle repart sur toi !','',1.4,'al');son.sirene(3)}}}
  else{O.value=Math.min(O.value,S.hz);vm=6;gx=tor.x-10}}
 else if(S.mode==='garage'||S.mode==='entree'||S.mode==='sortie')O.value=Math.max(0,O.value-dt*.4);
 const dx=gx-tor.x,dz=gz-tor.z,l=Math.hypot(dx,dz)+.01,vv=Math.min(vm,l*1.2);tor.vx+=(dx/l*vv-tor.vx)*am(acc,dt);tor.vz+=(dz/l*vv-tor.vz)*am(acc,dt);tor.x+=tor.vx*dt;tor.z+=tor.vz*dt;U.tor.value.set(tor.x,tor.z,300,tor.w*(1+.06*Math.sin(S.t*.8))*(.35+.65*O.value));T.u.force.value=.9+e*.12;T.m.visible=T.deb.visible=O.value>.01;
 for(const g of D.granges)if(!g.etat&&g.im.visible&&S.mode==='jeu'&&O.value>.5&&Math.hypot(g.x-tor.x,g.z-tor.z)<tor.w*3+45){g.eclate();son.bois(26);avale({k:'avion',x:g.x,z:g.z});dire('La grange s’envole !','',1.4)}
 if(S.ph==='actif'&&S.mode==='jeu'&&e>0){sec-=dt;if(sec<0){sec=rn(6.5,3.6)-e*.6;tombe(['paille','caisse','tole','arbre','paille'][Math.floor(rn(5))],44)}}}
// un objet tombe du ciel devant le pick-up, là où il va passer
function tombe(k,h,ec=2.8,t=2.1){const f=P.v*t+rn(30,14),z=P.z+Math.cos(P.a)*f,x=P.x+Math.sin(P.a)*f+rn(ec,-ec),o=objet(k,z,x-R(z),h);o.x=x;o.z=z;o.m.position.set(x,o.y,z);return o}
function frontMaj(dt){const e=vio(),F=U.front.value,J=S.mode==='jeu',ax=S.dir*Math.sin(S.cap),az=S.dir*Math.cos(S.cap);
 if(S.mode==='menu'){S.G=[0,46,62,15,52][cat]+Math.sin(S.t*.23)*7;S.dir=1;E.gd=U.gd.value=1}
 else if((J||S.mode==='panne')&&S.ph==='actif'){const n=P.vx*ax+P.vz*az,ref=25.3+e*1.0-[0,0,.4,-.2,.5][cat]+S.pal*.72+S.es*.13+(S.G>120?6:0)+(S.G>85?1.4:0);S.G=Math.min(170,S.G+(n-(S.mode==='panne'?26:ref))*dt*.9);if(S.G<34&&!S.cr){S.cr=1;dire(CATS[cat].cri,'Boost !',1.8,'al')}if(S.G>60)S.cr=0;if(S.G<(cat===3?2:3.2))attrape()}
 else if(S.mode==='pris')S.G-=dt*7;
 S.cap=S.mode==='menu'?Math.atan(dR(P.z)):mix(S.cap,Math.atan(dR(P.z)),am(1.6,dt));
 if(cat!==3)F.w=[0,28,74,0,58][cat]*(1+.10*S.es)*(1+.09*e)*Math.max(.001,S.hz);
 if(S.mode!=='pris'&&S.mode!=='fin'){proch=cl(1-(S.G-6)/62)*(S.ph==='actif'||S.mode==='menu'?1:0);
  if(cat===3){if(S.mode==='menu')E.gouf=P.z-S.G;else if(S.ph==='actif'){const g=P.z*S.dir-S.G;E.gouf=E.gouf<-1e5?g:Math.max(E.gouf,g)}else if(S.ph==='fin')E.gouf-=dt*30;else E.gouf=-1e6}
  else if(S.hz<=0)F.z=-1e6;else{F.x=S.dir*Math.sin(S.cap);F.y=S.dir*Math.cos(S.cap);F.z=P.x*F.x+P.z*F.y-S.G}}
 else if(cat!==3)F.z+=dt*(S.mode==='pris'?15:0);
 const act=S.ph==='actif'||S.mode==='menu';
 if(cat===3){U.gouf.value=E.gouf;
  if(act&&E.gouf>-1e5&&Math.random()<dt*26){const g=E.gouf*E.gd,x=route(g)+rn(26,-26),z=g+rn(4,-1)*E.gd;CT.tomber(x,z);if(Math.random()<.45)D.nuage(x,sol0(x,z)+rn(2),z,rn(9,4),rn(3,-3),rn(5,2),2,2.4,.42)}
  if(J&&S.ph==='actif'){const y=P.z*S.dir;if(S.zf===undefined)S.zf=y+120;if(y+110>S.zf){S.cf=rn()<.35?S.cf||1:-(S.cf||1);const z=S.zf*S.dir;if(Math.abs(z-zc(kc(z)))>40)S.fz.push({z,c:S.cf,l:rn(5.4,4.0)});S.zf+=Math.max(92,rn(240,165)-e*20)}}
  for(const f of S.fz){const d=(f.z-P.z)*S.dir;if(!f.o&&d<96){f.o=1;f.k=S.fi++%6;E.fiss[f.k].set(f.z,f.l,f.c,0)}if(f.o===1&&d<72){f.o=2;son.coup(1.1,70);son.tonnerre(0);sec2=Math.max(sec2,.55);dire(f.c*S.dir>0?'Fissure ! Passe à droite':'Fissure ! Passe à gauche','',1.6);for(let i=0;i<9;i++){const x=route(f.z)+f.c*rn(9);D.nuage(x,sol0(x,f.z)+.6,f.z+rn(2,-2),3,rn(2,-2),rn(6,2),rn(2,-2),1.7,.5)}}if(f.o===2)E.fiss[f.k].w=S.ph==='fin'?Math.max(0,E.fiss[f.k].w-dt*.4):Math.min(1,E.fiss[f.k].w+dt*1.6)}
  if(act&&Math.random()<dt*(.10+e*.05)&&S.mode!=='menu'){sec2=Math.max(sec2,.22);son.coup(.5,60)}}
 else if(S.hz>.2){const a=cam.position.x*F.y-cam.position.z*F.x;if(Math.random()<dt*(cat===1?30:16)&&S.G<130){const u=a+rn(70,-70),b=rn(4,-7),x=F.x*(F.z-b)+F.y*u,z=F.y*(F.z-b)-F.x*u,h=cat===1&&Math.random()<.5?F.w*rn(1,.8):rn(3);D.nuage(x,sol(x,z)+h,z,rn(cat===1?8:15,4),F.x*9,rn(4),F.y*9,1.9,cat===1?.42:.36)}}
 if(J&&S.ph==='actif'){sec-=dt;if(sec<0){if(cat===2){sec=Math.max(1.3,rn(3.4,2.2)-e*.25);tombe('bombe',52,3);for(let i=0;i<2;i++){const z=P.z+rn(110,-30);objet('bombe',z,P.x-R(z)+(rn()<.5?1:-1)*rn(46,12),rn(90,50))}}else if(cat===4){sec=rn(6.2,4.2)-e*.55;tombe('rocher',42)}else sec=9}}}
