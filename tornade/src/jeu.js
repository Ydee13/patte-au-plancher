import * as THREE from 'three';
import {U,E,W,R,dR,H,sol,sol0,creu,monde} from './monde.js';
import {tornade} from './tornade.js';
import {pickup,decor,surRoute} from './decor.js';
import {cata,AMB} from './cata.js';
import {son} from './son.js';
const $=i=>document.getElementById(i),V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z),cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),rn=(a=1,b=0)=>b+Math.random()*(a-b),mix=(a,b,k)=>a+(b-a)*k,am=(k,dt)=>1-Math.exp(-k*dt);
const LS='avantlimpact';let sv={q:0,son:1,cat:0,pr:{}};try{Object.assign(sv,JSON.parse(localStorage.getItem(LS)||'{}'));sv.pr=sv.pr||{}}catch(e){}const garde=()=>{try{localStorage.setItem(LS,JSON.stringify(sv))}catch(e){}};
const qp=new URLSearchParams(location.search),tact=matchMedia('(pointer:coarse)').matches;
export const TOR=[
 {n:'EF1',t:'Premier signe',L:1900,w:11,kmh:150,vt:27,pl:4,ch:0,dg:'Le vent se lève. Rejoins l’abri.'},
 {n:'EF2',t:'Terre arrachée',L:2300,w:15,kmh:200,vt:28.5,pl:6,ch:1,dg:'Des débris tombent du ciel.'},
 {n:'EF3',t:'La ferme s’envole',L:2700,w:19,kmh:265,vt:30,pl:8,ch:2,dg:'Elle traverse la route. Garde du boost.'},
 {n:'EF4',t:'Mur de poussière',L:3100,w:24,kmh:330,vt:31,pl:10,ch:3,dg:'On ne voit plus l’horizon.'},
 {n:'EF5',t:'Fin du monde',L:3600,w:30,kmh:480,vt:32,pl:12,ch:4,dg:'Personne n’en est jamais revenu.'}];
const L4=(noms,dg,v)=>noms.map((t,i)=>({n:'Niveau '+(i+1),t,L:1900+i*450,vt:27.4+i*.95,pl:5+i*2,dg:dg[i],val:v[i]}));
export const CATS=[
 {id:'tornade',n:'Tornade',p:'La tornade est derrière toi. L’abri est devant.',mort:'Emporté',but:'l’abri',niv:TOR},
 {id:'tsunami',n:'Tsunami',p:'La mer arrive. Monte à l’abri avant elle.',mort:'Englouti',cri:'La vague te rattrape !',vu:v=>v+' m de haut',
  niv:L4(['La mer se retire','Marée noire','La côte disparaît','Mégatsunami'],['Prends la route de la colline.','Des conteneurs barrent la route.','Elle est plus rapide que prévu.','Trente mètres d’eau derrière toi.'],[14,19,24,31])},
 {id:'volcan',n:'Volcan',p:'La montagne explose. La nuée brûle tout.',mort:'Brûlé par la nuée',cri:'La nuée te rattrape !',vu:v=>v+' °C',
  niv:L4(['Le réveil','Pluie de feu','Nuée ardente','Super-éruption'],['Évite les roches en feu.','Regarde le ciel.','La nuée descend du volcan.','Tout le ciel s’enflamme.'],[420,610,820,1080])},
 {id:'seisme',n:'Séisme',p:'La ville s’ouvre en deux sous tes roues.',mort:'Tombé dans la faille',cri:'Le sol s’effondre !',vu:v=>'Magnitude '+String(v).replace('.',','),
  niv:L4(['Première secousse','La rue se fend','Tout s’écroule','La grande faille'],['Contourne les fissures.','En boost, tu peux sauter les fissures.','Les immeubles tombent sur la route.','Il ne restera rien de la ville.'],[6.4,7.2,8.1,9.3])},
 {id:'avalanche',n:'Avalanche',p:'Toute la montagne se décroche.',mort:'Enseveli',cri:'La neige te rattrape !',vu:v=>v+' km/h',
  niv:L4(['La plaque se détache','Blocs de glace','Mur blanc','La montagne s’effondre'],['Descends vers l’abri.','Des blocs traversent la route.','Garde du boost.','Plus rien ne l’arrête.'],[160,220,290,370])}];
let cat=0,NIV=CATS[0].niv,CT=null;if(sv.et&&!sv.pr.tornade){sv.pr.tornade={n:sv.n||1,et:sv.et};delete sv.n;delete sv.et}const PR=(c=cat)=>sv.pr[CATS[c].id]||(sv.pr[CATS[c].id]={n:1,et:{}});
// ---------- rendu
const cv=$('c'),rd=new THREE.WebGLRenderer({canvas:cv,antialias:false,powerPreference:'high-performance',stencil:false});
let gpu='';try{const g=rd.getContext(),e=g.getExtension('WEBGL_debug_renderer_info');gpu=e?g.getParameter(e.UNMASKED_RENDERER_WEBGL):''}catch(e){}
const faible=/Mali-(4|T|G3|G5[12])|Adreno.*\b[2-5]\d\d\b|PowerVR|Intel.*HD/i.test(gpu)||(navigator.deviceMemory||8)<=3;
const Q=+qp.get('q')||sv.q||(faible?1:tact?2:3);
rd.toneMapping=THREE.NoToneMapping;rd.shadowMap.enabled=Q>1;rd.shadowMap.type=THREE.PCFShadowMap;
const scene=new THREE.Scene();scene.fog=new THREE.FogExp2(0x8a6a48,.002);const cam=new THREE.PerspectiveCamera(58,1,.15,2600);
const soleil=new THREE.DirectionalLight(0xffc27a,4.6);scene.add(soleil,soleil.target);if(Q>1){soleil.castShadow=true;soleil.shadow.mapSize.set(Q>2?2048:1024,Q>2?2048:1024);const s=soleil.shadow.camera;s.left=s.bottom=-34;s.right=s.top=34;s.near=1;s.far=160;soleil.shadow.bias=-.0006;soleil.shadow.normalBias=.05}
const hemi=new THREE.HemisphereLight(0x9a8578,0x5a3c22,1.05);scene.add(hemi);const flash=new THREE.DirectionalLight(0xbcc8ff,0);flash.position.set(-.3,1,.5);scene.add(flash);
// image finale : halo, étalonnage cinéma, grain
const opt={type:THREE.HalfFloatType,samples:Q>1?4:0},rt=new THREE.WebGLRenderTarget(4,4,opt),b1=new THREE.WebGLRenderTarget(4,4,{type:THREE.HalfFloatType,depthBuffer:false}),b2=b1.clone(),b3=b1.clone();
const fsC=new THREE.OrthographicCamera(-1,1,1,-1,0,1),fsM=new THREE.Mesh(new THREE.PlaneGeometry(2,2)),fsS=new THREE.Scene();fsM.frustumCulled=false;fsS.add(fsM);const vs='varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}';
const passe=(m,t)=>{fsM.material=m;rd.setRenderTarget(t);rd.render(fsS,fsC)};
const mB=new THREE.ShaderMaterial({uniforms:{a:{value:null},p:{value:new THREE.Vector2()},s:{value:1}},vertexShader:vs,depthTest:false,fragmentShader:'varying vec2 u;uniform sampler2D a;uniform vec2 p;uniform float s;void main(){vec3 c=vec3(0.);float w=0.;for(int i=-5;i<=5;i++){float k=exp(-float(i*i)/9.);vec3 q=texture2D(a,u+p*float(i)).rgb;if(s>.5){float l=max(q.r,max(q.g,q.b));q*=smoothstep(1.0,2.4,l);q=min(q,vec3(9.));}c+=q*k;w+=k;}gl_FragColor=vec4(c/w,1.);}'});
const mF=new THREE.ShaderMaterial({uniforms:{a:{value:null},b:{value:null},t:U.t,ex:{value:1},vi:{value:0},no:{value:0},px:{value:new THREE.Vector2()},bl:{value:Q>1?1:0},de:{value:0}},vertexShader:vs,depthTest:false,fragmentShader:`varying vec2 u;uniform sampler2D a,b;uniform float t,ex,vi,no,bl,de;uniform vec2 px;float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
 void main(){vec2 q=u-.5;vec3 c;if(vi>.01){c=vec3(0.);for(int i=0;i<6;i++)c+=texture2D(a,u-q*vi*.018*float(i)*dot(q,q)*4.).rgb;c/=6.;}else c=texture2D(a,u).rgb;c+=texture2D(b,u).rgb*.55*bl;c*=ex;
 c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14);float l=dot(c,vec3(.2126,.7152,.0722));
 c=mix(vec3(l),c,.90);c=mix(c*vec3(.97,.98,.99)+vec3(.002,.002,.003),c*vec3(1.06,1.0,.90),smoothstep(.04,.55,l));c=pow(max(c,0.),vec3(1./2.2));c=mix(c,c*c*(3.-2.*c),.42);
 float r=dot(q,q);c*=1.-smoothstep(.10,.62,r)*.62;c=mix(c,c*vec3(.75,.30,.22),de*smoothstep(.12,.5,r));c+=(h(u*px+fract(t)*91.)-.5)*.034;c*=1.-no;gl_FragColor=vec4(c,1.);}`});
let dpr=1,lar=1,hau=1,ech=Q>2?1.5:Q>1?1.25:.8;
function taille(){lar=innerWidth;hau=innerHeight;dpr=Math.min(devicePixelRatio||1,ech);const w=Math.round(lar*dpr),h=Math.round(hau*dpr);rd.setPixelRatio(1);rd.setSize(w,h,false);rt.setSize(w,h);const a=Math.max(2,w>>2),b=Math.max(2,h>>2);b1.setSize(a,b);b2.setSize(a,b);b3.setSize(a,b);mF.uniforms.px.value.set(w,h);cam.aspect=lar/hau;cam.fov=cam.aspect<1?66:54;cam.updateProjectionMatrix()}
addEventListener('resize',taille);
const rtM=new THREE.WebGLRenderTarget(320,96,{type:THREE.HalfFloatType}),camR=new THREE.PerspectiveCamera(34,3.4,.5,2000),mM=new THREE.ShaderMaterial({uniforms:{a:{value:rtM.texture}},vertexShader:vs,depthTest:false,fragmentShader:'varying vec2 u;uniform sampler2D a;void main(){vec3 c=texture2D(a,vec2(1.-u.x,u.y)).rgb*1.15;c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14);c=pow(c,vec3(1./2.2));gl_FragColor=vec4(c,1.);}'});
// ---------- état
const S={mode:'charge',niv:0,t:0,tm:0},P={x:0,y:0,z:0,a:0,vx:0,vz:0,v:0,st:0,gaz:1,sante:100,boost:50,bo:0,rx:0,rz:0,vy:0,h:0,air:0,inv:0,champ:0};
const K={g:0,d:0,f:0,b:0,ar:0},tor={x:0,z:260,vx:0,vz:0,ph:'suit',t:0,cote:1,gap:150,w:18};
let D,T,M,pk,phG=[],objs=[],eclat=0,sec=0,camP=V(0,3,-9),camL=V(0,1,10),proch=0,dernier='',eT=3,fps=60,nF=0,spot;
const route=z=>{const[x,zz]=surRoute(z,0);return x};
function dire(t,s='',d=2.6,c=''){const m=$('msg');m.innerHTML=`<b>${t}</b>${s?`<span>${s}</span>`:''}`;m.className='on '+c;clearTimeout(dire.k);dire.k=setTimeout(()=>m.className=c,d*1000)}
function vider(){for(const o of objs)scene.remove(o.m);objs=[]}
const LONG={arbre:[3,1.0],conteneur:[2.7,2.0],barque:[2.3,1.75],voiture:[2.0,1.75]},POSE=[['paille','paille','arbre','caisse','tole'],['conteneur','barque','voiture','arbre','caisse','barque'],['arbre','bloc','arbre','voiture','bloc'],['voiture','bloc','caisse','bloc','voiture'],['rocher','arbre','rocher','voiture','arbre']];
function objet(k,z,d,ciel=0){const m=D.types[k](),[x,zz]=surRoute(z,d);const o={k,m,x,z:zz,r:{paille:1.0,arbre:2.6,tole:1.0,jerry:.9,caisse:.8,bombe:1.1,bloc:1.1,rocher:1.2,conteneur:2.8,barque:2.4,voiture:2.2}[k],h:{paille:.83,arbre:.32,tole:.12,jerry:.12,caisse:.5,bombe:.7,bloc:.6,rocher:1.0,conteneur:1.22,barque:.5,voiture:0}[k],y:0,vx:0,vz:0,vy:0,vol:0,ry:rn(6.28),w:rn(3,-3)};o.y=sol(x,zz)+o.h;if(ciel){o.vol=1;o.y+=ciel;o.vy=-2;const l=rn(1);o.w=rn(6,3)}if(k==='arbre')o.ry=Math.atan(dR(zz))+rn(.5,-.5);if(LONG[k]&&k!=='arbre')o.ry=Math.atan(dR(zz))+Math.PI/2+rn(.35,-.35);if(k==='paille')o.ry=rn(.6,-.6);if(k==='tole')m.rotation.x=-1.5;m.position.set(x,o.y,zz);m.rotation.y=o.ry;scene.add(m);objs.push(o);return o}
function placer(n){S.niv=n;const N=NIV[n];vider();S.G=150;S.phi=.45;S.fz=[];S.fi=0;P.saut=0;mF.uniforms.no.value=0;E.fin.x=N.L;D.tombe.clear();D.pots.forEach(p=>p.i=-1);Object.assign(P,{x:route(0),z:0,a:Math.atan(dR(0)),vx:0,vz:0,v:0,st:0,sante:100,boost:50,bo:0,h:0,vy:0,air:0,rx:0,rz:0,inv:0,capt:0});P.y=sol(P.x,P.z);pk.G.visible=true;pk.G.scale.setScalar(1);
 Object.assign(tor,{x:route(-190)+30,z:-215,vx:0,vz:0,ph:'suit',t:0,gap:170,w:N.w||18,cote:Math.random()<.5?1:-1,n:0});U.vent.value=cat?[0,1.1,.7,.35,1.2][cat]+n*.08:1.0+n*.16;U.dens.value=cat?[0,.0021,.0026,.0030,.0024][cat]+n*.0003:.0017+n*.00042;if(cat){U.tor.value.set(1e5,1e5,300,1);tor.x=tor.z=1e5}T.m.visible=T.deb.visible=!cat;T.u.opa.value=1;
 if(cat===3){for(const f of E.fiss)f.set(-1e6,2.4,1,0);let z=300,c=1;while(z<N.L-170){S.fz.push({z,c:rn()<.35?c:c=-c,l:rn(5.4,4.0)});z+=rn(250,170)-n*18}}E.gouf=U.gouf.value=-1e6;
 if(!cat){ D.granges[0].poser(-62,-25,Math.PI*.0+.25);D.granges[0].im.visible=true;D.gz=[420+rn(120),0].concat([]);D.granges[1].poser(D.gz[0],rn()<.5?27:-25,rn(.6,-.6)+Math.PI);D.gp=1}
 const[ax,az]=surRoute(N.L,0);D.abri.position.set(ax,H(ax,az)-.05,az);D.abri.rotation.y=Math.atan(dR(N.L));U.pads.value[2].set(ax,az+13,24);U.pads.value[3].set(0,0,0);
 // jerricans, obstacles posés
 for(let z=160;z<N.L-120;z+=rn(210,150))objet('jerry',z,rn(2.4,-2.4));let z=230;const pas=(N.L-420)/(N.pl+6);for(let i=0;i<N.pl+6;i++){z+=pas*rn(1.25,.75);if(z>N.L-140)break;const PL=POSE[cat],k=PL[Math.floor(rn(PL.length))];const c=rn()<.5?1:-1;if(cat===3&&S.fz.some(f=>Math.abs(f.z-z)<26))continue;objet(k,z,k==='arbre'?c*2.6:LONG[k]?c*rn(2.7,2.0):c*rn(2.7,.6))}}
// ---------- tornade : suit, double, coupe la route
function torMaj(dt){const N=NIV[S.niv];tor.t+=dt;let gx,gz,vm=26,acc=.9;const av=tor.z-P.z;
 if(S.mode==='intro'||S.mode==='menu'){gx=route(P.z-150)+25+Math.sin(S.t*.2)*20;gz=P.z-165+Math.sin(S.t*.13)*14;vm=9}
 else if(S.mode==='gagne'){gx=tor.x+4;gz=D.abri.position.z+60;vm=22}
 else if(S.mode==='jeu'){
  const O=T.u.opa;
  if(tor.ph==='suit'){/* elle poursuit : aussi vite que toi, elle gagne du terrain dès que tu ralentis */gx=route(tor.z+20)+Math.sin(S.t*.6)*5;const l=Math.hypot(tor.x-P.x,av);if(l<tor.w*5){gx=P.x;gz=P.z}else gz=tor.z+60;vm=av<-170?48:27.5+S.niv*.55+(av<-110?4:0);acc=2.2;O.value=Math.min(1,O.value+dt*.8);
   if(tor.t>13+S.niv&&l>tor.w*3.4&&P.z<N.L-520){tor.ph='leve';tor.t=0;dire('Elle se soulève…','',1.8)}}
  else if(tor.ph==='leve'){/* elle quitte le sol puis retouche terre devant */gx=tor.x;gz=tor.z+20;vm=16;O.value=Math.max(0,O.value-dt*.6);if(O.value<=0){tor.ph='touche';tor.t=0;tor.cote=rn()<.5?1:-1;const z=P.z+250+P.v*2.2;tor.x=route(z)+tor.cote*(150+rn(35));tor.z=z;tor.vx=tor.vz=0;dire('Elle retouche le sol devant toi !','Passe avant qu’elle arrive !',3,'al');son.sirene(5);son.tonnerre(.1);eclat=1;gx=tor.x;gz=tor.z}}
  else{/* elle vient droit sur toi */O.value=Math.min(1,O.value+dt*.75);const l=Math.hypot(tor.x-P.x,av);const T1=Math.min(4,Math.abs(av)/Math.max(8,P.v));gx=l<tor.w*5?P.x:route(tor.z);gz=l<tor.w*5?P.z:P.z+P.v*T1;vm=tor.t<1.2?3:10.5+S.niv*1.2;acc=1.6;if(av<-tor.w*.5){tor.ph='suit';tor.t=0}}}
 else{gx=tor.x;gz=tor.z}
 const dx=gx-tor.x,dz=gz-tor.z,l=Math.hypot(dx,dz)+.01,v=Math.min(vm,l*1.2);tor.vx+=(dx/l*v-tor.vx)*am(acc,dt);tor.vz+=(dz/l*v-tor.vz)*am(acc,dt);tor.x+=tor.vx*dt;tor.z+=tor.vz*dt;const w=tor.w*(1+.06*Math.sin(S.t*.8));U.tor.value.set(tor.x,tor.z,300,w*(.35+.65*T.u.opa.value));T.u.force.value=.9+S.niv*.12;
 for(const g of D.granges)if(!g.etat&&g.im.visible&&S.mode==='jeu'){const d=Math.hypot(g.x-tor.x,g.z-tor.z);if(T.u.opa.value>.5&&d<tor.w*3+55||g===D.granges[1]&&S.mode==='jeu'&&g.z-P.z<95&&g.z>P.z&&D.gp<9&&S.niv>0){g.eclate();son.bois(26);dire('La grange s’envole !','',1.8)}}
 if(D.granges[1].z<P.z-60&&S.mode==='jeu'){const z=P.z+rn(420,320);if(z<N.L-160){D.gp++;D.granges[1].poser(z,rn()<.5?27:-25,rn(.6,-.6)+Math.PI)}else U.pads.value[1].z=0}
 // débris qui tombent devant
 if(S.mode==='jeu'&&S.niv>0){sec-=dt;if(sec<0){sec=rn(6.5,3.6)-S.niv*.55;const z=P.z+P.v*2.1+rn(34,18);if(z<N.L-60){objet(['paille','caisse','tole','arbre','paille'][Math.floor(rn(5))],z,rn(2.8,-2.8),44)}}}}
// ---------- les fronts : vague, nuée, avalanche, et le gouffre du séisme
function frontMaj(dt){const N=NIV[S.niv],F=U.front.value,J=S.mode==='jeu';
 if(S.mode==='menu'){S.G=[0,46,62,15,52][cat]+Math.sin(S.t*.23)*7;S.phi=.30}
 else if(S.mode==='intro'){S.G=mix(150,[0,74,86,40,80][cat],cl(S.tm/4.6));S.phi=.30}
 else if(J){const v=Math.max(-6,P.v),ref=N.vt-[0,0,.5,0,.6][cat]+(S.G>120?5:0)+(S.G>85?1.2:0);S.G=Math.min(165,S.G+(v-ref)*dt*.85);S.phi=mix(S.phi,cat===3?0:1.02,am(.35,dt));if(S.G<34&&!S.cr){S.cr=1;dire(CATS[cat].cri,'Boost !',1.8,'al')}if(S.G>60)S.cr=0;if(S.G<(cat===3?2:3.2))attrape()}
 else if(S.mode==='gagne'||S.mode==='fin'&&S.et)S.G=Math.max(cat===1?34:20,S.G-dt*9);else if(S.mode==='panne')S.G-=dt*26;else if(S.mode==='pris')S.G-=dt*7;
 if(S.mode==='panne'&&S.G<3)attrape();
 if(S.mode!=='pris'&&S.mode!=='fin'){proch=cl(1-(S.G-6)/62);
  if(cat===3){const g=P.z-S.G;E.gouf=E.gouf<-1e5?g:Math.max(E.gouf,g)}
  else{const c=cat===1?1:-1,x=c*Math.sin(S.phi),z=Math.cos(S.phi);F.x=x;F.y=z;F.z=P.x*x+P.z*z-S.G}}
 else if(cat!==3)F.z+=dt*(S.mode==='pris'?15:0);
 if(cat===3){if(S.mode==='menu')E.gouf=P.z-S.G;U.gouf.value=E.gouf;
  if(Math.random()<dt*26){const x=route(E.gouf)+rn(26,-26),z=E.gouf+rn(4,-1);CT.tomber(x,z);if(Math.random()<.45)D.nuage(x,sol0(x,z)+rn(2),z,rn(9,4),rn(3,-3),rn(5,2),2,2.4,.42)}
  if(J||S.mode==='panne')for(const f of S.fz){const d=f.z-P.z;if(!f.o&&d<96){f.o=1;f.k=S.fi++%6;E.fiss[f.k].set(f.z,f.l,f.c,0)}if(f.o===1&&d<70){f.o=2;son.coup(1.1,70);son.tonnerre(0);sec2=Math.max(sec2,.55);dire(f.c>0?'Fissure ! Passe à droite':'Fissure ! Passe à gauche','',1.6);for(let i=0;i<9;i++){const x=route(f.z)+f.c*rn(9);D.nuage(x,sol0(x,f.z)+.6,f.z+rn(2,-2),3,rn(2,-2),rn(6,2),rn(2,-2),1.7,.5)}}if(f.o===2)E.fiss[f.k].w=Math.min(1,E.fiss[f.k].w+dt*1.6)}
  if(Math.random()<dt*(.10+S.niv*.05)&&S.mode!=='menu'){sec2=Math.max(sec2,.22);son.coup(.5,60)}}
 else{/* embruns, cendres, poudreuse au pied du front */const T={x:F.y,z:-F.x},a=cam.position.x*F.y-cam.position.z*F.x;if(Math.random()<dt*(cat===1?30:16)&&S.G<130){const u=a+rn(70,-70),b=rn(4,-7),x=F.x*(F.z-b)+F.y*u,z=F.y*(F.z-b)-F.x*u,h=cat===1&&Math.random()<.5?U.front.value.w*rn(1,.8):rn(3);D.nuage(x,sol(x,z)+h,z,rn(cat===1?8:15,4),F.x*9,rn(4),F.y*9,1.9,cat===1?.42:.36)}}
 // dangers du lieu
 if(J){sec-=dt;if(sec<0){const z=P.z+P.v*2.2+rn(30,16),ok=z<N.L-70;
  if(cat===2){sec=rn(3.2,1.9)-S.niv*.3;if(ok)objet('bombe',z,rn(3,-3),52);for(let i=0;i<2;i++)objet('bombe',P.z+rn(120,30),(rn()<.5?1:-1)*rn(46,9),rn(90,50))}
  else if(cat===4){sec=rn(6.2,4.2)-S.niv*.55;if(ok){const o=objet('rocher',P.z+P.v*2.6+rn(30,5),25);o.rou=1;o.vx=-9.6*Math.cos(dR(o.z));o.vz=0}}
  else sec=9}}
}
// ---------- pick-up
function camion(dt){const N=NIV[S.niv],auto=S.mode==='jeu'||S.mode==='gagne',dir=cl(K.g-K.d,-1,1);if(K.ax)P.st=mix(P.st,cl(-K.ax,-1,1),am(12,dt));else P.st=mix(P.st,dir,am(dir?7:10,dt));
 const d=(P.x-R(P.z))/Math.hypot(1,dR(P.z));P.d=d;P.champ=cl((Math.abs(d)-3.3)/1.2);P.bo=K.b&&P.boost>0&&!K.f&&S.mode==='jeu'?1:0;if(P.bo)P.boost=Math.max(0,P.boost-dt*24);
 const sa=.80+.20*P.sante/100;let vmax=(29+P.bo*13)*sa*(1-.46*P.champ);const sn=Math.sin(P.a),cs=Math.cos(P.a);let vf=P.vx*sn+P.vz*cs,vl=P.vx*cs-P.vz*sn;
 // vent
 const rx=tor.x-P.x,rz=tor.z-P.z,l=Math.hypot(rx,rz)+.1,op=cat?0:T.u.opa.value,k=op*cl((tor.w*8-l)/(tor.w*8));if(!cat)proch=op*cl(1-(l-tor.w)/(tor.w*7));const ix=rx/l,iz=rz/l,F=Math.pow(k,2.4)*(25+S.niv*2);const wx=(ix*.92+iz*.42)*F-(cat?0:.45*U.vent.value*(.5+.5*Math.sin(S.t*1.7))),wz=(iz*.92-ix*.42)*F;P.asp=F;if(F>8&&S.mode==='jeu'){if(!S.as){S.as=1;dire('Elle t’aspire !','Boost pour t’arracher',1.7,'al')}/* la poussière et la paille filent vers elle */if(Math.random()<dt*26)D.nuage(P.x+rn(4,-4),P.y+rn(1.5,.2),P.z+rn(4,-4),rn(3,1.4),ix*(14+F)+iz*6,rn(5,1),iz*(14+F)-ix*6,1.1,.42)}else if(F<3)S.as=0;
 if(S.mode==='jeu'||S.mode==='gagne'){let g=K.f?-26:vf<vmax?(P.bo?15:8.5)*(1-.55*vf/vmax):-(vf-vmax)*1.6;if(K.f&&vf<.3)g=0;if(K.ar)g=vf>-7?-9:0;if(S.mode==='gagne')g=-vf*1.1;vf+=g*dt;if(K.f&&vf<0&&!K.ar)vf=0;vf+=(wx*sn+wz*cs)*dt*.62;vl+=(wx*cs-wz*sn)*dt*1.05;const gr=P.champ?3.4:5.2;const vl0=vl;vl*=Math.exp(-gr*dt);const tour=P.st*cl(Math.abs(vf)/7)*(1.18-.36*cl(vf/40))*Math.sign(vf+.01);P.a+=tour*dt;const s2=Math.sin(P.a),c2=Math.cos(P.a);
  P.vx=vf*s2+vl*c2;P.vz=vf*c2-vl*s2;P.x+=P.vx*dt;P.z+=P.vz*dt;P.v=vf;P.vl=vl}
 // suspension : on lit le sol sous les quatre roues
 P.saut=cat===3&&P.v>33.5?.35:Math.max(0,(P.saut||0)-dt);const so=P.saut>0?sol0:sol;const h=(a,b)=>so(P.x+a*Math.cos(P.a)+b*Math.sin(P.a),P.z-a*Math.sin(P.a)+b*Math.cos(P.a)),av=(h(.75,1.4)+h(-.75,1.4))/2,ar=(h(.75,-1.4)+h(-.75,-1.4))/2,ga=(h(.75,1.4)+h(.75,-1.4))/2,dr=(h(-.75,1.4)+h(-.75,-1.4))/2;const cah=(Math.random()-.5)*Math.abs(P.v)*(.0009+.0035*P.champ);
 const y=(av+ar)/2;P.vy+=((y-P.y)*160-P.vy*15)*dt;P.y+=P.vy*dt+cah;P.y=Math.max(P.y,y-.10);if(P.lev>.05)P.y+=P.lev*dt*3;const ac=cl((P.v-(P.v0||0))/dt*.0045,-.07,.05);P.v0=P.v;const lev=cl((F-9)/22)*.30;P.lev=mix(P.lev||0,lev,am(5,dt));P.rx=mix(P.rx,Math.atan2(ar-av,2.8)-ac+P.lev*(iz*cs+ix*sn<0?1:-1)*(.8+.2*Math.sin(S.t*13)),am(9,dt));P.rz=mix(P.rz,Math.atan2(ga-dr,1.5)+P.st*.05*cl(P.v/25)+cl((wx*cs-wz*sn)*.010,-.22,.22)+Math.sin(S.t*7)*.012*proch,am(8,dt));
 const G=pk.G;G.position.set(P.x,P.y,P.z);G.rotation.set(P.rx,P.a,P.rz,'YXZ');pk.rot=(pk.rot||0)+P.v*dt/.4;for(const r of pk.rs){r.r.rotation.x=pk.rot;if(r.av)r.rotation.y=P.st*.45}
 U.camion.value.set(P.x,P.z,P.champ>.3?1:0,0);pk.mats._feu.emissiveIntensity=K.f?7:1.6;
 if(P.v>4&&Math.random()<dt*(14+P.v*.7)){const s=Math.random()<.5?.8:-.8;D.nuage(P.x-sn*1.8+cs*s,P.y+.35,P.z-cs*1.8-sn*s,1.5+P.v*.05,wx*.4+rn(1,-1),.9,wz*.4,1.25,.30*(P.champ?.5:1))}
 if(P.sante<45&&Math.random()<dt*14)D.nuage(P.x+sn*1.6,P.y+1.2,P.z+cs*1.6,.8,wx*.3,1.6,wz*.3,1.2,.4);
 P.inv-=dt;if(S.mode==='jeu'&&P.sante>0)P.sante=Math.min(100,P.sante+dt*.5);
 if(S.mode==='jeu'){// objets
  for(const o of objs){const dx=o.x-P.x,dz=o.z-P.z;if(o.vol||Math.abs(dz)>12)continue;const lo=dx*sn+dz*cs,la=dx*cs-dz*sn;const ho=o.k==='arbre'?.6:o.r*.8;if(o.k==='jerry'){if(Math.abs(lo)<2.6&&Math.abs(la)<1.75&&!o.pris){o.pris=1;o.m.visible=false;P.boost=Math.min(100,P.boost+34);S.j=(S.j||0)+1;son.bip(620);dire('+ Boost','',.9)}continue}
   if(Math.abs(lo)<2.1+(LONG[o.k]?LONG[o.k][0]+.6:ho)){let touche=Math.abs(la)<.85+(o.k==='arbre'?0:o.r*.8);if(LONG[o.k]){const c=Math.cos(o.ry),s=Math.sin(o.ry),[qm,qr]=LONG[o.k];touche=0;for(let q=-qm;q<=qm;q+=.6){const X=o.x+c*q-P.x,Z=o.z-s*q-P.z,a=X*sn+Z*cs,b=X*cs-Z*sn;if(Math.abs(a)<2.0+qr*.4&&Math.abs(b)<qr){touche=1;break}}}
    if(touche&&P.inv<0){const f=cl(Math.abs(P.v)/30),deg={paille:13,arbre:24,tole:8,caisse:12,bombe:18,bloc:18,rocher:15,conteneur:28,barque:17,voiture:25}[o.k]*(.2+.6*f);P.sante-=deg;P.inv=.7;const r={paille:.55,arbre:.28,tole:.8,caisse:.62,bombe:.6,bloc:.5,rocher:.62,conteneur:.18,barque:.45,voiture:.32}[o.k];const lourd=/conteneur|voiture|arbre/.test(o.k);P.vx*=r;P.vz*=r;P.vy+=o.k==='tole'?1:2.4;son.coup(.5+f,o.k==='tole'?420:150);if(o.k==='caisse')son.bois(8);sec2=.35*(.4+f);o.vx=lourd?(la>0?1:-1)*cs*4:sn*P.v*1.1+rn(3,-3);o.vz=lourd?-(la>0?1:-1)*sn*4+2:cs*P.v*1.1;o.vy=lourd?.5:3+f*4;o.lib=1;o.rou=0;if(lourd){P.vx-=(la>0?1:-1)*cs*5;P.vz+=(la>0?1:-1)*sn*5}for(let i=0;i<5;i++)D.nuage(P.x+sn*2.4,P.y+.8,P.z+cs*2.4,1.6,rn(4,-4),rn(3),rn(4,-4),1,.5);vib(60)}}}
  if(!cat&&T.u.opa.value>.45&&l<tor.w*1.6+2)attrape();else if(cat===3&&P.saut<=0&&creu(P.x+sn*.6,P.z+cs*.6)>7)attrape();else if(P.sante<=0){P.sante=0;S.mode='panne';S.tm=0;dire('Moteur mort','La tornade arrive',2.5,'al')}
  if(P.z>N.L+2)gagne()}}
let sec2=0;const vib=n=>{try{navigator.vibrate&&navigator.vibrate(n)}catch(e){}};
function objMaj(dt){for(const o of objs){if(o.rou){o.x+=o.vx*dt;o.z+=o.vz*dt;o.y=mix(o.y,sol(o.x,o.z)+o.h+Math.abs(Math.sin(S.t*5+o.z))*.25,am(14,dt));o.m.rotation.z-=o.vx*dt/1.1;o.m.position.set(o.x,o.y,o.z);if(Math.random()<dt*9)D.nuage(o.x+1,o.y-.5,o.z,1.8,3,1,0,1,.4);if(o.x-R(o.z)<-34)o.rou=0,o.pris=1;continue}if(cat===3&&o.z<E.gouf-1&&!o.vol){o.vy-=14*dt;o.y+=o.vy*dt;o.m.position.y=o.y;o.m.rotation.x+=dt;o.m.visible=o.y>-60;continue}if(o.k==='bombe'&&o.vol&&Math.abs(o.z-P.z)<130&&Math.random()<dt*24)D.nuage(o.x,o.y+1.5,o.z,2.6,0,1.5,0,1.5,.5);const dx=tor.x-o.x,dz=tor.z-o.z,l=Math.hypot(dx,dz)+.1;if(!cat&&o.k!=='jerry'&&T.u.opa.value>.5&&l<tor.w*2.6&&!o.asp){o.asp=1}
  if(o.asp){o.vx+=(-dz/l*28+dx/l*18-o.vx)*dt*1.6;o.vz+=(dx/l*28+dz/l*18-o.vz)*dt*1.6;o.vy+=(12-o.vy)*dt;o.x+=o.vx*dt;o.z+=o.vz*dt;o.y+=o.vy*dt;o.m.rotation.x+=dt*4;o.m.rotation.z+=dt*3}
  else if(o.vol){o.vy-=16*dt;o.y+=o.vy*dt;o.m.rotation.x+=o.w*dt;o.m.rotation.z+=o.w*.6*dt;const g=sol(o.x,o.z)+o.h;if(!o.om){o.om=1}if(o.y<=g){o.y=g;if(Math.abs(o.vy)>7&&!o.reb){o.reb=1;o.vy=-o.vy*.22;const f=cl(1-Math.hypot(o.x-P.x,o.z-P.z)/70);son.coup(.9*f+.05,110);sec2=Math.max(sec2,.3*f);for(let i=0;i<7;i++)D.nuage(o.x+rn(1,-1),g,o.z+rn(1,-1),2.4,rn(5,-5),rn(3,.5),rn(5,-5),1.3,.5)}else{o.vol=0;o.m.rotation.set(o.k==='tole'?-1.5:0,o.ry,0)}}}
  else if(o.lib){o.vy-=14*dt;o.x+=o.vx*dt;o.z+=o.vz*dt;o.y+=o.vy*dt;o.m.rotation.x+=o.vz*dt*.8;const g=sol(o.x,o.z)+o.h;if(o.y<g){o.y=g;o.vy=-o.vy*.3;o.vx*=.8;o.vz*=.8;if(Math.hypot(o.vx,o.vz)<1)o.lib=0}}
  else if(o.k==='jerry'){o.m.rotation.y+=dt*1.8;o.y=sol(o.x,o.z)+.28+Math.sin(S.t*3+o.z)*.08}
  o.m.position.set(o.x,o.y,o.z);o.m.visible=!o.pris&&o.y<160&&Math.abs(o.z-P.z)<420}}
// ---------- fins de partie
function attrape(){if(S.mode==='pris')return;S.mode='pris';S.tm=0;P.an=Math.atan2(P.z-tor.z,P.x-tor.x);P.ra=Math.hypot(P.x-tor.x,P.z-tor.z);P.hh=Math.max(0,P.y-H(P.x,P.z));P.cp=null;P.vc=[P.vx,P.vz];$('hud').className='';dire(CATS[cat].mort,'',2.4,'al');son.coup(1.2,90);vib([80,60,200])}
function gagne(){S.mode='gagne';S.tm=0;$('hud').className='';const s=1+(P.sante>=60?1:0)+((S.j||0)>=6||P.sante>=95?1:0);S.et=s;const pr=PR(),c=pr.et[S.niv]||0;if(s>c)pr.et[S.niv]=s;if(pr.n<S.niv+2)pr.n=Math.min(NIV.length,S.niv+2);garde();dire('À l’abri','',2.2);son.bip(520,.2,.16)}
function fin(ok){if(!ok)S.et=0;$('msg').className='';S.mode='fin';$('fin').className='pan on';const N=NIV[S.niv];$('ft').textContent=ok?'Tu as survécu':CATS[cat].mort;$('fs').innerHTML=ok?`${CATS[cat].n} · ${N.n} · ${N.t}`:`Il restait ${Math.max(0,Math.round((N.L-P.z)/10)*10)} m jusqu’à l’abri`;$('fe').innerHTML=ok?[1,2,3].map(i=>`<i class="${i<=S.et?'on':''}"></i>`).join(''):'';$('fd').textContent=ok?(S.et<3?'Arrive avec moins de dégâts et plus de jerricans pour les 3 médailles.':'Parcours parfait.'):'';const su=ok&&S.niv<NIV.length-1;$('bs').hidden=!su;$('bs').textContent=su?`Continuer vers ${NIV[S.niv+1].n}`:'';$('br').className=su?'':'pri'}
async function theme(c){cat=c;NIV=CATS[c].niv;sv.cat=c;garde();if(CT.th===c&&S.pret)return;S.pret=1;D.theme(c);await CT.choisir(c,M);const A=AMB[c];soleil.color.setHex(A.sol);soleil.intensity=A.si;hemi.color.setHex(A.hs);hemi.groundColor.setHex(A.hg);hemi.intensity=A.hi;mF.uniforms.ex.value=A.ex;envi();scene.environmentIntensity=A.env;if(spot)spot.intensity=c===2?260:90}
const cacher=()=>{for(const i of['men','fin','cho','pau','reg'])$(i).className='pan'};
async function menu(c=sv.cat){cacher();await theme(c);S.mode='menu';document.body.dataset.e='menu';$('men').className='pan on';$('hud').className='';$('msg').className='';$('sp').textContent=CATS[c].p;$('bj').textContent=CATS[c].n==='Tornade'?'Fuir la tornade':{tsunami:'Fuir le tsunami',volcan:'Fuir le volcan',seisme:'Fuir le séisme',avalanche:'Fuir l’avalanche'}[CATS[c].id];placer(Math.min(PR().n,NIV.length)-1);if(!cat){tor.x=route(-150)+22;tor.z=-165;D.granges[0].poser(-52,-24,.25)}cam.position.set(0,0,0)}
async function lancer(n,c=cat){son.init();cacher();await theme(c);S.j=0;placer(n);S.mode='intro';S.tm=0;document.body.dataset.e='jeu';const N=NIV[n];if(!cat){tor.x=route(-150)+22;tor.z=-165;D.granges[0].poser(-52,-24,.25)}S.ex=0;S.as=0;S.cr=0;dire(cat?N.t:`${N.n} — ${N.t}`,N.dg,3);son.sirene(6);sec=5}
function pause(p){if(p&&S.mode!=='jeu'||!p&&S.mode!=='pause')return;if(p){S.av=S.mode;S.mode='pause';$('pau').className='pan on';son.pause(1)}else{S.mode='jeu';$('pau').className='pan';son.pause(0)}}
// ---------- caméra
const c0=V(),c1=V(),tP=V(),tL=V();
function camera(dt){const sn=Math.sin(P.a),cs=Math.cos(P.a),pt=cam.aspect<1;let k=6,kl=9;
 if(S.mode==='menu'||S.mode==='intro'&&S.tm<4.4){// plan de la vidéo : devant le pick-up, tornade derrière
  const u=S.mode==='menu'?S.t*.05:0,a=P.a+(pt?.02:.16)+Math.sin(u)*.05,di=S.mode==='menu'?(pt?9.6:7.6):mix(pt?14:12,pt?8.2:7.2,cl(S.tm/4.4));tP.set(P.x+Math.sin(a)*di+cs*(pt?0:-1.2),0,P.z+Math.cos(a)*di-sn*(pt?0:-1.2));tP.y=sol(tP.x,tP.z)+(pt?1.75:1.35)+(cat===3?1.9:0);tL.set(P.x-sn*30+cs*(pt?0:-5),P.y+(cat?(pt?[0,9,13,4.5,12][cat]:[0,7,10,3.4,9][cat]):pt?9.6:7.4),P.z-cs*30-sn*(pt?0:-5));if(S.mode==='menu'){if(cam.position.lengthSq()<1){camP.copy(tP);camL.copy(tL)}k=2;kl=2}else{k=30;kl=30}}
 else if(S.mode==='pris'&&cat){tP.copy(P.cp||cam.position);tL.set(P.x,Math.max(P.y+1,cat===3?P.cp?P.cp.y-15:0:-99),P.z);k=5;kl=7}
 else if(S.mode==='pris'){tP.set(tor.x+Math.cos(P.an0||0)*tor.w*7,0,tor.z+Math.sin(P.an0||0)*tor.w*7);tP.copy(P.cp||cam.position);tL.set(P.x,P.y,P.z);k=1.5;kl=5}
 else if(S.mode==='gagne'||S.mode==='fin'&&S.et){const A=D.abri;tP.set(A.position.x+Math.sin(P.a+2.75)*17,0,A.position.z+Math.cos(P.a+2.75)*17-4);tP.y=sol(tP.x,tP.z)+3.2;tL.set(A.position.x,A.position.y+5+S.tm*.8,A.position.z+6);k=1.6;kl=2}
 else if(S.mode==='panne'){tP.set(P.x+sn*8+cs*3,P.y+1.6,P.z+cs*8-sn*3);tL.set(P.x-sn*20,P.y+6,P.z-cs*20);k=2.2;kl=3}
 else if(K.v){tP.set(P.x+sn*7.6,P.y+2.4,P.z+cs*7.6);tL.set(P.x-sn*16,P.y+4,P.z-cs*16);k=14;kl=14}
 else{const di=(pt?8.6:7.2)+P.bo*1.1,va=Math.atan2(P.vx,P.vz),aa=P.v>3?P.a*.55+(P.a+Math.atan2(Math.sin(va-P.a),Math.cos(va-P.a)))*.45:P.a;tP.set(P.x-Math.sin(aa)*di,0,P.z-Math.cos(aa)*di);tP.y=Math.max(P.y+(pt?3.5:2.65),sol(tP.x,tP.z)+1.3);tL.set(P.x+Math.sin(P.a)*11,P.y+(pt?2.2:2.0),P.z+Math.cos(P.a)*11);k=S.mode==='intro'?3.2:9;kl=S.mode==='intro'?4:11}
 if(S.mode==='jeu'&&!K.v){/* suit exactement la vitesse, lisse seulement l'écart */camP.x+=P.vx*dt;camP.z+=P.vz*dt;camL.x+=P.vx*dt;camL.z+=P.vz*dt}
 if(K.v!==camera.v){camera.v=K.v;k=kl=999}camP.lerp(tP,am(k,dt));camL.lerp(tL,am(kl,dt));sec2=Math.max(0,sec2-dt*1.3);const q=(sec2*.5+proch*proch*.16+P.champ*Math.abs(P.v)*.0012+.006*U.vent.value)*(S.mode==='menu'?.4:1),t=S.t;cam.position.copy(camP);cam.position.x+=q*(Math.sin(t*31)+Math.sin(t*17.3));cam.position.y+=q*(Math.sin(t*27.1)+Math.cos(t*13.7));cam.position.y=Math.max(cam.position.y,sol(cam.position.x,cam.position.z)+.5);c0.copy(camL);cam.lookAt(c0);cam.rotateZ(q*.12*Math.sin(t*9.1)-P.st*.012*cl(P.v/25)*(S.mode==='jeu'?1:0));
 const fv=(pt?68:56)+(S.mode==='jeu'?cl(P.v/42)*9+P.bo*6:0);if(Math.abs(cam.fov-fv)>.05){cam.fov=mix(cam.fov,fv,am(5,dt));cam.updateProjectionMatrix()}}
// ---------- affichage
const seg=$('seg');seg.innerHTML='<i></i>'.repeat(14);const segs=[...seg.children];
function hud(){const N=NIV[S.niv];let l,n,an;
 if(!cat){l=Math.hypot(tor.x-P.x,tor.z-P.z);const op=T.u.opa.value,w=Math.round(Math.min(N.kmh,38+N.kmh*op*Math.pow(cl(1.25-l/(tor.w*16)),1.5)+Math.sin(S.t*2)*3));n=Math.round(w/480*14);$('kw').textContent=w+' km/h';$('ef').textContent=w>322?'EF5':w>267?'EF4':w>218?'EF3':w>178?'EF2':w>138?'EF1':'EF0';an=Math.atan2(tor.x-P.x,tor.z-P.z);l-=tor.w;S.voit=op>.3}
 else{l=S.G;n=Math.round(3+11*proch);const F=U.front.value,v=N.val;$('kw').textContent=cat===1?Math.round(v*(.75+.25*proch))+' m':cat===2?Math.round(v*(.45+.55*proch)+Math.sin(S.t*3)*4)+' °C':cat===3?(v-.4+.4*proch+.05*Math.sin(S.t*2)).toFixed(1).replace('.',','):Math.round(v*(.8+.2*proch)+Math.sin(S.t*2)*3)+' km/h';$('ef').textContent=['','Vague','Nuée','Séisme','Neige'][cat];an=cat===3?Math.PI:Math.atan2(-F.x,-F.y);S.voit=1}
 segs.forEach((s,i)=>s.className=i<n?(i>10?'r':i>6?'o':'b'):'');
 $('km').textContent=Math.round(Math.abs(P.v)*3.6);const re=Math.max(0,N.L-P.z);$('di').textContent=re>=1000?(re/1000).toFixed(1).replace('.',',')+' km':Math.round(re/10)*10+' m';$('pr').style.width=cl(P.z/N.L)*100+'%';$('pt').style.left=cl((cat?P.z-S.G:tor.z)/N.L)*100+'%';$('sa').style.width=P.sante+'%';$('sa').className=P.sante<35?'r':'';$('bo').style.width=P.boost+'%';
 an-=Math.atan2(camL.x-camP.x,camL.z-camP.z);$('rad').style.visibility=S.voit?'':'hidden';$('fl').style.transform=`rotate(${-an}rad)`;$('fm').textContent=Math.max(0,Math.round(l))+' m';$('rad').className=l<(cat?34:tor.w*4)?'r':'';const der=(Math.cos(an)<.2||cat)&&l<330&&!K.v&&Q>1&&S.voit;$('mir').hidden=!der;S.mir=der}
// ---------- boucle
let last=performance.now(),acc=0;
function pas(dt){S.t+=dt;S.tm+=dt;U.t.value=S.t;
 if(S.mode==='intro'){P.v=mix(P.v,S.tm>1?15:3,am(1.2,dt));const z=P.z+P.v*dt;P.z=z;P.x=route(z);P.a=Math.atan(dR(z));P.vx=Math.sin(P.a)*P.v;P.vz=Math.cos(P.a)*P.v;if(S.tm>1.7&&!S.ex){S.ex=1;if(!cat){D.granges[0].eclate();son.bois(40)}else{son.coup(1.3,60);sec2=.5}son.tonnerre(.1);if(cat<3)eclat=1}if(S.tm>5.4){S.mode='jeu';tor.t=0;tor.ph='suit';if(!cat){tor.z=P.z-Math.max(115,tor.w*5);tor.x=route(tor.z)}S.G=Math.max(S.G,78-S.niv*4);$('hud').className='on';dire('Fonce !',tact?'Glisse à gauche pour tourner':'Flèches pour tourner · Espace : boost · Bas : freiner',2.6);const e=$('aide');e&&(e.className='')}}
 if(S.mode==='pris'&&cat){const F=U.front.value,sn=Math.sin(P.a),cs=Math.cos(P.a);if(!P.cp){const q=cat===3?15:27,ax=cat===3?sn:F.x,az=cat===3?cs:F.y;P.cp=V(P.x+ax*q+az*4,0,P.z+az*q-ax*4);P.cp.y=sol0(P.cp.x,P.cp.z)+(cat===3?5.4:3.2);P.g0=E.gouf};const u=S.tm;
  if(cat===3){P.vc[0]*=Math.exp(-3*dt);P.vc[1]*=Math.exp(-3*dt);P.x+=P.vc[0]*dt*.5;P.z+=P.vc[1]*dt*.5;E.gouf=Math.min(P.z+5.5,Math.max(E.gouf,P.g0)+dt*13);if(u>.35){P.vy=Math.min(P.vy,0)-11*dt;P.y+=P.vy*dt;P.rx-=dt*.75;P.rz+=dt*.28}}
  else{const w=15-7*cl((u-1.3)/1.2);P.cp.x+=F.x*dt*w;P.cp.z+=F.y*dt*w;P.cp.y=Math.max(P.cp.y,sol(P.cp.x,P.cp.z)+2.6);P.x+=F.x*dt*14;P.z+=F.y*dt*14;P.hh=mix(P.hh,cat===1?7*Math.min(1,u*.9)+Math.sin(u*3)*1.6:3.2,am(2,dt));P.y=H(P.x,P.z)+P.hh;P.rx+=dt*(cat===1?1.7:2.6);P.rz+=dt*1.2}
  pk.G.position.set(P.x,P.y,P.z);pk.G.rotation.set(P.rx,P.a+u*.5,P.rz,'YXZ');mF.uniforms.no.value=cl((u-1.9)/1.3);if(u>3.6){P.cp=null;P.z=S.zm;pk.G.visible=false;fin(0);mF.uniforms.no.value=.0}}
 else if(S.mode==='pris'){P.an+=dt*(3.0-.25*S.tm);P.ra=mix(P.ra,tor.w*(1.35+S.tm*.22),am(1.8,dt));P.hh+=dt*(3+S.tm*5);if(!P.cp){const a=Math.atan2(cam.position.z-tor.z,cam.position.x-tor.x);P.cp=V(tor.x+Math.cos(a)*tor.w*6.2,0,tor.z+Math.sin(a)*tor.w*6.2);P.cp.y=sol(P.cp.x,P.cp.z)+3}P.x=tor.x+Math.cos(P.an)*P.ra;P.z=tor.z+Math.sin(P.an)*P.ra;P.y=H(P.x,P.z)+P.hh;pk.G.position.set(P.x,P.y,P.z);pk.G.rotation.x+=dt*2.3;pk.G.rotation.z+=dt*1.7;pk.G.rotation.y+=dt*2;if(S.tm>5){P.cp=null;P.z=S.zm;fin(0)}}
 else if(S.mode==='panne'){P.vx*=Math.exp(-1.2*dt);P.vz*=Math.exp(-1.2*dt);P.v*=Math.exp(-1.2*dt);P.x+=P.vx*dt;P.z+=P.vz*dt;if(!cat){const dx=P.x-tor.x,dz=P.z-tor.z,l=Math.hypot(dx,dz);T.u.opa.value=Math.min(1,T.u.opa.value+dt);tor.x+=dx/l*dt*46;tor.z+=dz/l*dt*46;if(l<tor.w*1.7)attrape()}if(S.mode==='panne')camion(dt)}
 else if(S.mode!=='fin'){camion(dt);if(S.mode==='jeu')S.zm=P.z}
 if(S.mode==='gagne'&&S.tm>5.2)fin(1);if(cat)frontMaj(dt);else torMaj(dt);objMaj(dt);CT.pas(dt,Math.min(cam.position.z,P.z)-(S.mode==='menu'||S.mode==='intro'?150:0),S.mode==='jeu'||S.mode==='panne'?P.z:S.mode==='menu'||S.mode==='intro'?-2:-1,b=>{const f=cl(1-Math.abs(b.z-P.z)/90);son.coup(.9*f,70);son.bois(10);sec2=Math.max(sec2,.35*f);for(let i=0;i<8;i++)D.nuage(b.x-b.c*rn(8),b.y+rn(7),b.z+rn(6,-6),rn(12,6),-b.c*rn(8,2),rn(4),rn(3,-3),3,.5);if(b.z>P.z+22&&b.z<NIV[S.niv].L-60&&S.niv>0&&Math.random()<.4+.15*S.niv)objet('bloc',b.z+rn(5,-5),b.c*rn(2.6,-.6),20)});
 // éclairs
 eT-=dt;if(eT<0){eT=cat>2?1e9:rn(9,3)-S.niv*.5;eclat=rn(1,.5);U.eclair.value.set(rn(1,-1),rn(.5,.12),rn(1,-1),0);if(S.mode!=='menu'&&cat<3)son.tonnerre(rn(2,.3))}eclat=Math.max(0,eclat-dt*2.4);const e=eclat*(.55+.45*Math.sin(S.t*60))*(eclat>.35&&eclat<.5?.1:1);U.eclair.value.w=e*.8;flash.intensity=e*2.2;if(cat>2)eT=2;
 const d=cam.position;D.maj(dt,{x:d.x,z:Math.min(d.z,P.z)},S.t);
 // poussière qui roule sur la route
 if(Math.random()<dt*(2+U.vent.value*3)*(cat===1?.35:cat===3?.5:1)){const f=V();cam.getWorldDirection(f);const z=d.z+f.z*rn(55,10),x=d.x+f.x*rn(50,10)+rn(24,-24),F=U.front.value;D.nuage(x,sol0(x,z)+rn(1.6,.3),z,rn(11,6),(cat?F.x*6:-7)*U.vent.value,.3,cat?F.y*5:-2,3,(cat===1?.08:.16)+.05*S.niv)}
 $('abr');D.abri.visible=D.abri.position.z-d.z<700;for(const h of D.abri.gy)h.material.opacity=.35+.65*Math.pow(Math.max(0,Math.sin(S.t*5)),3);
 son.maj({pres:proch,vent:U.vent.value,v:Math.abs(P.v),gaz:K.f?0:1,rpm:cl(((Math.abs(P.v)%11)/11)*.6+P.v/60+.1),jeu:S.mode==='jeu'||S.mode==='intro'?1:0,champ:P.champ})}
const camF=V();
function image(dt){camera(dt);U.cam.value.copy(cam.position);M.maj(cam.position);if(!cat)T.maj(cam);CT.maj(cam,dt,S.t,P);const f=pk.G.position;soleil.target.position.set(f.x+Math.sin(P.a)*(S.mode==='jeu'?14:-6),f.y,f.z+Math.cos(P.a)*(S.mode==='jeu'?14:-6));soleil.position.copy(soleil.target.position).addScaledVector(U.sun.value,80);
 for(const[p,g]of phG){p.getWorldPosition(c0);c1.copy(cam.position).sub(c0).normalize();const a=c1.x*Math.sin(P.a)+c1.z*Math.cos(P.a);g.position.copy(c0).addScaledVector(c1,.3);g.material.opacity=cl(a*1.5-.2)*.95;g.visible=a>.13}
 if(spot){spot.position.set(P.x+Math.sin(P.a)*2.1,P.y+1.1,P.z+Math.cos(P.a)*2.1);spot.target.position.set(P.x+Math.sin(P.a)*20,P.y+.3,P.z+Math.cos(P.a)*20)}
 rd.setRenderTarget(rt);rd.render(scene,cam);
 if(Q>1){mB.uniforms.a.value=rt.texture;mB.uniforms.s.value=1;mB.uniforms.p.value.set(2.2/b1.width,0);passe(mB,b1);mB.uniforms.s.value=0;mB.uniforms.a.value=b1.texture;mB.uniforms.p.value.set(0,2.2/b1.height);passe(mB,b2);mF.uniforms.b.value=b2.texture}
 const q=mF.uniforms;q.a.value=rt.texture;q.vi.value=S.mode==='jeu'?P.bo*2.4+cl(P.v/45)*.32:0;q.de.value=S.mode==='jeu'?cl(proch*1.3-.75):0;passe(mF,null);
 if(S.mir&&S.mode==='jeu'){if(++nF%2===0){camR.position.set(P.x,P.y+2,P.z);{const F=U.front.value,m=cat&&cat!==3?.55:0;camR.lookAt(P.x-Math.sin(P.a)*20*(1-m)-F.x*20*m,P.y+4.6,P.z-Math.cos(P.a)*20*(1-m)-F.y*20*m)}camR.updateMatrixWorld();if(!cat)T.maj(camR);else CT.maj(camR,0,S.t,P);pk.G.visible=false;rd.shadowMap.autoUpdate=false;rd.setRenderTarget(rtM);rd.render(scene,camR);if(!cat)T.maj(cam);else CT.maj(cam,0,S.t,P);rd.shadowMap.autoUpdate=true;pk.G.visible=true}const w=cv.width,h=cv.height,mw=Math.round(Math.min(w*.52,h*.6,520*dpr)),mh=Math.round(mw/3.4);rd.setRenderTarget(null);rd.autoClear=false;rd.setViewport((w-mw)/2,h-mh-Math.round((parseFloat(getComputedStyle($('mir')).top)||70)*dpr),mw,mh);passe(mM,null);rd.setViewport(0,0,w,h);rd.autoClear=true;$('mir').style.width=mw/dpr+'px';$('mir').style.height=mh/dpr+'px'}}
let lent=0;
function boucle(n){requestAnimationFrame(boucle);const dt=Math.min(.05,(n-last)/1000);last=n;if(S.mode==='pause'||S.gel)return;manette();const m=Math.ceil(dt/.0168);for(let i=0;i<m;i++)pas(dt/m);image(dt);if(S.mode==='jeu')hud();
 if(!qp.has('q')&&dt>0){fps+=(1/dt-fps)*.03;if(S.mode==='jeu'){if(fps<40){if(++lent>50){lent=0;if(ech>.55){ech=Math.max(.5,ech*.86);taille()}else if(!S.al||S.al<4){S.al=(S.al||0)+1;M.alleger()}}}else lent=Math.max(0,lent-1)}}}
// ---------- commandes
const TC={ArrowLeft:'g',KeyA:'g',KeyQ:'g',ArrowRight:'d',KeyD:'d',ArrowDown:'f',KeyS:'f',Space:'b',ShiftLeft:'b',ArrowUp:'b',KeyC:'v',KeyR:'ar'};
addEventListener('keydown',e=>{if(e.code==='Escape'||e.code==='KeyP')return S.mode==='pause'?pause(0):pause(1);const k=TC[e.code];if(k&&S.mode==='jeu'){K[k]=1;e.preventDefault()}if(e.code==='Enter'&&!/BUTTON/.test(document.activeElement.tagName)){const b=document.querySelector('.pan.on .pri');b&&b.click()}});addEventListener('keyup',e=>{const k=TC[e.code];if(k)K[k]=0});
const lie=(i,k)=>{const b=$(i);b.addEventListener('pointerdown',e=>{e.preventDefault();b.setPointerCapture(e.pointerId);K[k]=1;b.classList.add('ap')});for(const x of['pointerup','pointercancel','lostpointercapture'])b.addEventListener(x,()=>{K[k]=0;b.classList.remove('ap')})};lie('bf','f');lie('bb','b');lie('bv','v');
{const z=$('zo'),m=$('ma'),b=$('mb');let id=null,x0=0;z.addEventListener('pointerdown',e=>{if(id!==null)return;id=e.pointerId;z.setPointerCapture(id);x0=e.clientX;m.style.left=x0+'px';m.style.top=e.clientY+'px';m.className='on';e.preventDefault()});z.addEventListener('pointermove',e=>{if(e.pointerId!==id)return;let d=(e.clientX-x0)/52;if(Math.abs(d)>1){x0=e.clientX-Math.sign(d)*52;d=Math.sign(d);m.style.left=x0+'px'}K.ax=Math.abs(d)<.06?1e-6:d;b.style.transform=`translate(${d*40}px)`});for(const x of['pointerup','pointercancel'])z.addEventListener(x,e=>{if(e.pointerId===id){id=null;K.ax=0;m.className='';b.style.transform=''}})}
let mp={};function manette(){const p=navigator.getGamepads&&[...navigator.getGamepads()].find(Boolean);if(!p){return}const x=p.axes[0]||0,bt=i=>p.buttons[i]&&p.buttons[i].pressed,act=Math.abs(x)>.12||p.buttons.some(b=>b.pressed);if(act)mp.u=1;if(!mp.u)return;K.ax=Math.abs(x)>.12?x:bt(14)?-1:bt(15)?1:0;K.f=bt(6)||bt(1)?1:0;K.b=bt(0)||bt(7)||bt(5)?1:0;K.v=bt(3)||bt(4)?1:0;const h=(i,f)=>{if(bt(i)&&!mp[i])f();mp[i]=bt(i)};h(9,()=>S.mode==='pause'?pause(0):pause(1));if(S.mode!=='jeu')h(0,()=>{const b=document.querySelector('.pan.on .pri');b&&b.click()})}
document.addEventListener('visibilitychange',()=>{if(document.hidden){pause(1);son.pause(1)}else if(S.mode!=='pause')son.pause(0)});document.addEventListener('contextmenu',e=>e.preventDefault());
// ---------- menus
let ch=0;function choix(c=cat){ch=c;$('men').className='pan';$('cho').className='pan on';$('ca').innerHTML=CATS.map((q,i)=>`<button data-c="${i}" aria-pressed="${i===c}" style="background-image:linear-gradient(transparent 35%,rgba(12,8,6,.85)),url(ui/c_${q.id}.jpg)"><b>${q.n}</b></button>`).join('');const A=CATS[c],pr=PR(c);$('li').innerHTML=A.niv.map((N,i)=>`<button data-n="${i}" ${i+1>pr.n?'disabled':''}><b>${c?i+1:N.n}</b><span>${N.t}<small>${i+1>pr.n?'Termine le niveau d’avant':(N.L/1000).toFixed(1).replace('.',',')+' km · '+(c?A.vu(N.val):N.kmh+' km/h')}</small></span><em>${[1,2,3].map(k=>`<i class="${k<=(pr.et[i]||0)?'on':''}"></i>`).join('')}</em></button>`).join('')}
$('ca').onclick=e=>{const b=e.target.closest('button');if(b){const c=+b.dataset.c;choix(c);theme(c).then(()=>{if(S.mode==='menu'){placer(0);if(!cat){tor.x=route(-150)+22;tor.z=-165;D.granges[0].poser(-52,-24,.25)}cam.position.set(0,0,0)}})}};
$('li').onclick=e=>{const b=e.target.closest('button');b&&!b.disabled&&lancer(+b.dataset.n,ch)};
$('bj').onclick=()=>lancer(Math.min(PR().n,NIV.length)-1);$('bn').onclick=()=>choix();for(const b of document.querySelectorAll('[data-m]'))b.onclick=()=>menu();$('br').onclick=()=>lancer(S.niv);$('bs').onclick=()=>lancer(S.niv+1);$('bp').onclick=()=>pause(1);$('pc').onclick=()=>pause(0);$('pr2').onclick=()=>{son.pause(0);lancer(S.niv)};$('pq').onclick=()=>{son.pause(0);menu()};
const maS=()=>{for(const b of document.querySelectorAll('[data-son]'))b.textContent=sv.son?'Son activé':'Son coupé';son.muet(!sv.son)};for(const b of document.querySelectorAll('[data-son]'))b.onclick=()=>{sv.son=sv.son?0:1;garde();maS()};
const qs=$('qs');qs.value=sv.q;qs.onchange=()=>{sv.q=+qs.value;garde();location.reload()};$('bg').onclick=()=>{$('men').className='pan';$('reg').className='pan on'};$('bpl').onclick=()=>{const d=document;if(d.fullscreenElement)d.exitFullscreen();else{const r=d.documentElement.requestFullscreen;r&&r.call(d.documentElement).catch(()=>{})}};if(!document.documentElement.requestFullscreen)$('bpl').hidden=true;
// ---------- départ
let pm=null;function envi(){pm=pm||new THREE.PMREMGenerator(rd);const sE=new THREE.Scene(),o=U.cam.value.clone(),v=U.tor.value.clone();U.cam.value.set(0,2,0);if(!cat)U.tor.value.set(20,-160,300,18);const par=M.ciel.parent;sE.add(M.ciel);const a=scene.environment;scene.environment=pm.fromScene(sE,0,.1,2000).texture;a&&a.dispose();par.add(M.ciel);U.cam.value.copy(o);U.tor.value.copy(v);rd.setRenderTarget(null)}
(async()=>{taille();if(tact)document.body.classList.add('tact');maS();M=await monde(scene,Q);D=await decor(scene,Q);T=tornade(scene,Q,D.bois);pk=await pickup();scene.add(pk.G);
 {const lg=D.lueur(256,2.6);for(const x of[.60,-.60]){const p=new THREE.Object3D();p.position.set(x,.98,2.06);pk.G.add(p);const g=new THREE.Sprite(new THREE.SpriteMaterial({map:lg,color:new THREE.Color(3.2,2.3,1.3),blending:THREE.AdditiveBlending,depthWrite:false,fog:false,transparent:true}));g.scale.setScalar(.8);g.renderOrder=24;scene.add(g);phG.push([p,g])}if(Q>1){spot=new THREE.SpotLight(0xffd9a0,90,60,.40,.9,1.3);scene.add(spot,spot.target)}}
 D.types.voiture=()=>{const g=new THREE.Group(),e=pk.epave();const c=new THREE.Color().setHSL(rn(),.35,.55);e.traverse(o=>{if(o.isMesh){const m=o.material;o.material=W(m.clone(),{k:'std'});if(m.emissiveIntensity>1)o.material.emissiveIntensity=0;o.material.color.multiply(c).multiplyScalar(1.7)}});e.rotation.y=Math.PI/2;g.add(e);return g};
 CT=await cata(scene,Q,D);await menu(CATS[sv.cat]?sv.cat:0);image(.016);$('ch').className='off';requestAnimationFrame(n=>{last=n;boucle(n)});window.jeu={CATS,theme,E,creu,get cat(){return cat},get CT(){return CT},camMaj:camera,objs:()=>objs,S,P,K,tor,U,D,T,get NIV(){return NIV},sv,lancer,menu,pas,image,cam,rd,hud,scene,soleil,hemi,mF,taille,get fps(){return fps},get ech(){return ech}}})().catch(e=>{console.error(e);$('ct').textContent='Le jeu n’a pas pu démarrer. Recharge la page.'});
