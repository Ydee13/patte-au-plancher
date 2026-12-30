exec(open('f24.py').read().split("op('p1.js')")[0])
op('p3.js')
r("const shots=[],traps=[],ITEMS=['turbo','comete','piege','bulle','onde'];","""/* pouvoirs : nom, chances d'en trouver un quand on est premier / 2e-3e / derrière, explication */
const POUV={turbo:['Turbo',6,14,12,'Un grand coup d’accélérateur.'],turbo3:['Triple turbo',0,5,10,'Trois turbos à lancer quand tu veux.'],comete:['Comète',0,14,8,'Fonce sur la voiture de devant.'],comete3:['Triple comète',0,6,8,'Trois comètes de suite.'],glace:['Boule de glace',0,10,8,'Gèle la voiture de devant dans un bloc de glace.'],pelote:['Pelote de laine',6,8,4,'Roule, rebondit sur les bords et renverse tout le monde.'],poisson:['Poisson-bombe',4,9,6,'Saute loin devant et explose.'],piege:['Piège à piquants',18,8,2,'Se pose derrière toi.'],lait:['Flaque de lait',18,8,2,'Tous ceux qui roulent dessus glissent.'],bulle:['Bouclier',16,6,4,'Te protège du prochain coup.'],fantome:['Fantôme',8,6,4,'Rien ne te touche, et tu voles l’objet d’un autre.'],aimant:['Aimant',12,8,4,'Attire les pièces et te tire vers la voiture de devant.'],ressort:['Ressort',12,6,4,'Un grand saut par-dessus les pièges.'],grappin:['Grappin',0,8,10,'Accroche la voiture de devant et te tire jusqu’à elle.'],geant:['Croquettes géantes',0,4,8,'Tu deviens énorme et tu écrases les autres.'],dore:['Chat doré',0,2,8,'Rapide et intouchable, tu renverses ceux que tu touches.'],creme:['Tarte à la crème',0,4,8,'De la crème plein la vue pour tous ceux de devant.'],orage:['Nuage d’orage',0,1,6,'La foudre ralentit tous ceux de devant.'],onde:['Onde de choc',0,0,6,'Fait tourner tous ceux de devant.'],pilote:['Souris-fusée',0,0,9,'Elle conduit pour toi, à toute vitesse.']};
const shots=[],traps=[],ITEMS=Object.keys(POUV),TRI={turbo3:'turbo',comete3:'comete'},DEVANT=new Set(['comete','comete3','glace','pelote','poisson','grappin']);
const pick3=p=>{const i=p===0?1:p<3?2:3;let t=0;for(const k of ITEMS)t+=POUV[k][i];t*=rnd();for(const k of ITEMS){t-=POUV[k][i];if(t<0)return k}return'turbo'},give=(c,k)=>{c.it=k;c.ct=TRI[k]?3:0;c.ut=1.2+rnd()*4};
const fort=c=>c.geant>0||c.dore>0||c.pil>0,sauf=c=>fort(c)||c.fan>0;""")
r("const shM=[0,1,2,3,4,5].map(","const SG={comete:kcG,glace:wGeo('px_glace'),pelote:wGeo('px_pelote'),poisson:wGeo('px_poisson')},TG={piege:kmG,lait:wGeo('px_lait')};\nconst shM=[0,1,2,3,4,5,6,7].map(")
r("function hit(c,t=1.1){if(c.inv>0||c.loop||c.done)return;","function hit(c,t=1.1){if(c.inv>0||c.loop||c.done||sauf(c))return;")
r("c.spT=t;c.inv=3;","c.spT=t;c.inv=3;c.gra=null;")
r("function use(c){const k=c.it;if(!k||c.loop||c.spT>0)return;c.it=null;fired(c,k);act(c,k)}","""function use(c){let k=c.it;if(!k||c.loop||c.spT>0||c.gel>0||c.pil>0)return;if(TRI[k]){if(--c.ct<=0)c.it=null;k=TRI[k]}else c.it=null;fired(c,k);act(c,k)}
/* effets reçus : chaque joueur ne décide que pour ses propres voitures, les autres ne voient que l'image */
const bad=c=>{if(c.inv>0||c.loop||c.done||sauf(c))return false;if(c.net)return true;if(c.sh>0){c.sh=0;c.inv=1;ding();return false}return true};
function gele(c){if(!bad(c))return;c.gel=1.7;playAt('glace',c.x,c.z,.9);for(let i=0;i<22;i++)spark(c.x,c.y+.8,c.z,rnd()*14-7,2+rnd()*6,rnd()*14-7,[1.2,2.8,4.5]);if(c.net)return;c.inv=3.4;c.dr=c.ch=c.boost=0;c.gra=null;if(c===me){say('Gelé !','',800);shake=.6;speak('aie')}}
function foudre(c){if(!bad(c))return;c.ora=3.2;for(let i=0;i<18;i++)spark(c.x,c.y+3-i*.15,c.z,rnd()*8-4,rnd()*4,rnd()*8-4,[5,4,.8]);if(c.net)return;c.inv=1.2;c.dr=c.ch=c.boost=0;if(c===me){say('Orage !','',800);shake=.7;speak('aie')}}
function glisse(c){if(c.gla>0||c.air||!bad(c))return;c.gla=2.2;playAt('splat',c.x,c.z,.7);if(c.net)return;c.dr=c.ch=0;c.wz=(rnd()<.5?-1:1)*2.5;c.stun=1.3;for(let i=0;i<14;i++)emit(c.x,c.y+.2,c.z,c.vx*.6+rnd()*8-4,1+rnd()*4,c.vz*.6+rnd()*8-4,.12,.95,0);if(c===me)say('Ça glisse !','',700)}
function boum(h){playAt('boum',h.x,h.z,1);const d=hypot(h.x-me.x,h.z-me.z);if(d<45)shake=max(shake,.9-d/60);for(let i=0;i<46;i++){const a=rnd()*6.28,v=5+rnd()*13;spark(h.x,h.y+.4,h.z,cos(a)*v,2+rnd()*10,sin(a)*v,i%3?[5,1.6,.2]:[5,4,1])}for(let i=0;i<22;i++){const a=i/22*6.28;emit(h.x+cos(a),h.y+.3,h.z+sin(a),cos(a)*8,1+rnd()*5,sin(a)*8,.9,.6)}bm$={x:h.x,y:h.y,z:h.z,t:0};for(const c of cars)if(c!==h.own&&abs(c.y-h.y)<5&&(c.x-h.x)**2+(c.z-h.z)**2<46){hit(c);if(h.own===me)say('Boum !','',700)}}
let bm$=null;""")
r("else if(k==='comete'){if(shots.length<6)shots.push({s:c.s+3.5,o:c.o,v:max(c.v,30)+28,own:c,t:3.2});playAt('comet',c.x,c.z,.7)}","""else if(SG[k]){const pe=k==='pelote',po=k==='poisson';if(shots.length<8)shots.push({k,s:c.s+3.5,o:c.o,v:max(c.v,30)+(pe?16:po?30:28),vo:pe?(c.steer<-.1?-7:c.steer>.1?7:c.o>0?-7:7):0,own:c,t:pe?5:po?1.15:3.2,hs:new Set()});playAt(pe?'pelote':po?'hop':'comet',c.x,c.z,.7)}
 else if(k==='lait'){if(traps.length>7)traps.shift();const p=at(c.s-4.4,c.o);traps.push({k,x:p.x,y:gh(c.s-4.4,c.o,p.x,p.z),z:p.z,own:c,t:.7,l:24});playAt('splat',c.x,c.z,.6)}
 else if(k==='geant'){c.geant=7;playAt('geant',c.x,c.z,.8);if(mine)speak('gagne')}
 else if(k==='dore'){c.dore=6.5;playAt('dore',c.x,c.z,.8);if(mine)speak('joie')}
 else if(k==='pilote'){c.pil=4;c.dr=c.ch=0;c.spT=0;c.to=c.o;c.hold=0;playAt('turbo',c.x,c.z,.9);for(let i=0;i<18;i++)emit(c.x,c.y+.8,c.z,rnd()*12-6,rnd()*6,rnd()*12-6,.7,.6);if(mine)speak('gagne')}
 else if(k==='aimant'){c.aim=8;playAt('aimant',c.x,c.z,.7)}
 else if(k==='ressort'){if(!c.air){c.air=1;c.at=0;c.trk=0;c.vy=15.5}else c.vy=max(c.vy,11);c.boost=max(c.boost,.6);playAt('ressort',c.x,c.z,.8)}
 else if(k==='fantome'){c.fan=6;playAt('fantome',c.x,c.z,.7);if(!c.net){const o=order(),n=o.indexOf(c),d=[...o.slice(0,n).reverse(),...o.slice(n+1)].find(d=>!d.net&&d.it),g=d?d.it:['turbo','comete','glace','bulle','lait'][floor(rnd()*5)];if(d){d.it=null;d.rl=0;if(d===me)say('Un fantôme t’a volé ton objet !','',1100)}give(c,g);if(mine&&d)say('Objet volé !','',700)}}
 else if(k==='grappin'){const d=cars.filter(d=>d!==c&&!d.done&&d.s-c.s>4&&d.s-c.s<130).sort((a,b)=>a.s-b.s)[0];if(d){c.gra=d;c.grT=2.6}else c.boost=1.3;playAt('grappin',c.x,c.z,.8)}
 else if(k==='creme'||k==='orage'){const o=order(),n=o.indexOf(c),or=k==='orage';playAt(or?'tonnerre':'splat',or?me.x:c.x,or?me.z:c.z,.9);for(const d of o.slice(0,n))if(or)foudre(d);else if(!d.net&&bad(d)){d.flou=4.5;if(d===me){speak('aie');play('splat',.8)}}if(mine)say(or?'Orage sur les autres !':'Tarte à la crème !','',800)}""")
r("c.it=p===0?(r<.5?'piege':r<.85?'bulle':'turbo'):p<3?(r<.35?'comete':r<.6?'turbo':r<.8?'piege':'bulle'):(r<.42?'turbo':r<.72?'comete':r<.84?'bulle':r<.9?'piege':'onde');c.ut=1.2+rnd()*4;}}","give(c,pick3(p))}}\n  for(const k of PT)if(c[k]>0)c[k]-=dt;")
r("const p=o.indexOf(c),r=rnd();give","const p=o.indexOf(c);give")
r("if(c.it==='comete'&&!a||c.it==='piege'&&!b)c.ut=.6;else if(!(c.it==='onde'&&level===0))use(c)}","if(DEVANT.has(c.it)&&!a||(c.it==='piege'||c.it==='lait')&&!b)c.ut=.6;else if(!((c.it==='onde'||c.it==='orage')&&level===0)){use(c);c.ut=1+rnd()*1.5}}")
r("function items(dt){","""const PT=['geant','dore','pil','fan','gel','ora','aim','flou','gla'];
/* effets qui durent */
function pouvoirs(dt){for(const c of cars){if((c.dore>0||c.pil>0)&&!c.net)c.boost=max(c.boost,.12);const nr=(c.x-cam.position.x)**2+(c.z-cam.position.z)**2<8100;
  if(nr&&c.dore>0)for(let i=0;i<2;i++)spark(c.x+rnd()*2.4-1.2,c.y+rnd()*1.8,c.z+rnd()*2.4-1.2,c.vx*.6+rnd()*3-1.5,1+rnd()*3,c.vz*.6+rnd()*3-1.5,rnd()<.6?[5,3.4,.5]:[5,5,3]);
  if(nr&&c.pil>0)for(let i=0;i<3;i++)spark(c.x-sin(c.a)*2.6+rnd()-.5,c.y+.9+rnd()*.6,c.z-cos(c.a)*2.6+rnd()-.5,-sin(c.a)*6+rnd()*3-1.5,rnd()*3,-cos(c.a)*6+rnd()*3-1.5,[5,1.5+rnd()*2,.2]);
  if(c.ora>0&&nr&&rnd()<.3)spark(c.x+rnd()-.5,c.y+2.6,c.z+rnd()-.5,rnd()*4-2,-6,rnd()*4-2,[5,4.5,1.5]);
  if(c.gra){const d=c.gra,g=d.s-c.s;c.grT-=dt;if(c.grT<=0||g<5||g>150||d.done||c.loop||d.loop){if(g<5&&!c.net){c.boost=max(c.boost,.8);if(!d.net&&bad(d))d.ora=max(d.ora||0,.9)}c.gra=null}else if(!c.net)c.boost=max(c.boost,.12)}
  if(fort(c)){const R=c.geant>0?13:7.5;for(const d of cars)if(d!==c&&!fort(d)&&!d.loop&&abs(d.y-c.y)<2.6&&(d.x-c.x)**2+(d.z-c.z)**2<R&&d.inv<=0){hit(d);if(c===me&&d.spT>0)say(c.geant>0?'Écrasé !':'Poussez-vous !','',700)}}}
 if(me.aim>0&&state==='race')for(const c of coins)if(c.on&&(c.x-me.x)**2+(c.z-me.z)**2<210&&abs(c.y-me.y)<6){c.on=0;got++;$('pc').textContent=got;ding();for(let i=0;i<7;i++){const u=i/7;spark(lerp(c.x,me.x,u),lerp(c.y,me.y+1,u),lerp(c.z,me.z,u),me.vx,1,me.vz,[5,3.6,.4])}}}
function items(dt){pouvoirs(dt);""")
# projectiles
r("const h=shots[i];h.t-=dt;let tg=null,b=70;for(const c of cars)if(c!==h.own&&!c.loop){","const h=shots[i],pe=h.k==='pelote',po=h.k==='poisson',gl=h.k==='glace';h.t-=dt;let tg=null,b=70;if(!pe&&!po)for(const c of cars)if(c!==h.own&&!c.loop&&!sauf(c)){")
r("if(tg)h.o+=clamp(tg.o-h.o,-9*dt,9*dt);","if(tg)h.o+=clamp(tg.o-h.o,-9*dt,9*dt);if(pe){h.o+=h.vo*dt;if(abs(h.o)>7.8&&h.o*h.vo>0){h.vo*=-1;if((h.x-cam.position.x)**2+(h.z-cam.position.z)**2<8100)playAt('hop',h.x,h.z,.5)}}")
r("h.y=gh(h.s,h.o,p.x,p.z)+.75;for(let q=0;q<3;q++)","h.y=gh(h.s,h.o,p.x,p.z)+(pe?1.05:.75)+(po?sin(clamp(1-h.t/1.15,0,1)*PI)*5.5:0);for(let q=0;q<(pe||po?1:3);q++)")
r("rnd()<.6?[5,1.3,.12]:[5,3,.5]);","pe?[4,1.4,2.6]:gl||po?[1.2,3,4.6]:rnd()<.6?[5,1.3,.12]:[5,3,.5]);if(pe)for(const c of cars)if(c!==h.own&&!h.hs.has(c)&&!c.loop&&(c.x-h.x)**2+(c.z-h.z)**2<5.2&&abs(c.y-h.y)<2.6){h.hs.add(c);hit(c);if(h.own===me&&c!==me)say('Strike !','',700)}")
r("{hit(tg);if(h.own===me&&tg!==me)","{gl?gele(tg):hit(tg);if(h.own===me&&tg!==me)")
r("if(dead)shots.splice(i,1)}","if(dead){if(po)boum(h);shots.splice(i,1)}}")
r("const t=traps[i];t.t-=dt;for(const c of cars)","const t=traps[i];t.t-=dt;if(t.k==='lait'){if((t.l-=dt)<0){traps.splice(i,1);continue}for(const c of cars)if((t.t<0||c!==t.own)&&(c.x-t.x)**2+(c.z-t.z)**2<6.2&&abs(c.y-t.y)<1&&!c.loop)glisse(c);continue}for(const c of cars)")
r("if(m.visible){m.position.set(h.x,h.y,h.z);m.rotation.set(sin(t*13)*.12,h.a||0,sin(t*9)*.5)}","if(m.visible){const k=h.k||'comete';if(m.geometry!==SG[k])m.geometry=SG[k];m.scale.setScalar(k==='pelote'?1.35:k==='poisson'?1.05:k==='glace'?1:.85);m.position.set(h.x,h.y,h.z);m.rotation.order='YXZ';if(k==='pelote')m.rotation.set(t*13,(h.a||0)+atan2(h.vo,h.v),0);else if(k==='glace')m.rotation.set(t*7,h.a||0,t*5);else m.rotation.set(sin(t*13)*.12-(k==='poisson'?(h.t-.55)*1.1:0),h.a||0,sin(t*9)*(k==='poisson'?.1:.5))}")
r("m.visible=!!h;if(h){m.position.set(h.x,h.y+abs(sin(t*4+i))*.10,h.z);","m.visible=!!h;if(h){const q0=m.children[0],K=h.k||'piege';if(q0.geometry!==TG[K])q0.geometry=TG[K];if(K==='lait'){m.position.set(h.x,h.y+.06,h.z);m.rotation.y=h.x;const z=min(1,(24.5-h.l)*4,h.l*2)*1.75;m.scale.set(z,.9,z);return}m.position.set(h.x,h.y+abs(sin(t*4+i))*.10,h.z);")
r("shardShow()}\nfunction step","shardShow();auras(t)}\nfunction step")
r("function showItems(t){","""/* habillage des voitures : taille géante, halo, bloc de glace, souris-fusée, nuage, corde du grappin */
const auM=c=>new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,uniforms:{t:time$,k:{value:new THREE.Color(...c)}},vertexShader:'varying vec3 n,w;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;n=mat3(modelMatrix)*normal;gl_Position=projectionMatrix*viewMatrix*p;}',fragmentShader:'varying vec3 n,w;uniform vec3 k;uniform float t;void main(){float f=pow(1.-abs(dot(normalize(cameraPosition-w),normalize(n))),1.8);gl_FragColor=vec4(k,(.10+f*.85)*(.8+.2*sin(t*9.+w.y*4.)));}'}),auO=auM([2.4,1.5,.15]),auF=auM([.75,1.1,2.2]),glM=new THREE.MeshPhysicalMaterial({color:0xbfeaff,roughness:.12,metalness:0,transparent:true,opacity:.62,envMapIntensity:1.6,depthWrite:false}),coM=new THREE.MeshStandardMaterial({color:0xc98a45,roughness:.7}),coG=new THREE.CylinderGeometry(.06,.06,1,6).rotateX(PI/2);
const bmM=new THREE.Mesh(new THREE.SphereGeometry(1,24,14),auM([5,2.2,.4]));bmM.visible=false;scene.add(bmM);
function xt(c,k,mk){const X=c.xt||(c.xt={});if(!X[k]){const m=X[k]=mk();m.visible=false;(k==='co'?scene:c.g).add(m)}return X[k]}
const vis=(c,k,on,mk)=>{if(!on&&!(c.xt&&c.xt[k]))return null;const m=xt(c,k,mk);m.visible=on;return on?m:null};
function auras(t){for(const c of cars){const z=1+.75*min(1,(c.geant||0)*2.2);c.gz=(c.gz||1)+(z-(c.gz||1))*.14;if(abs(c.gz-c.g.scale.x)>.001)c.g.scale.setScalar(c.gz<1.004?1:c.gz);
  const d=c.dore>0&&(c.dore>1.3||c.dore%.3>.12),f=c.fan>0&&(c.fan>1.3||c.fan%.3>.12);const a=vis(c,'au',d||f,()=>{const m=new THREE.Mesh(bubG,auO);m.position.y=1.05;m.scale.setScalar(1.06);return m});if(a)a.material=d?auO:auF;
  const g=vis(c,'gl',c.gel>0,()=>{const m=new THREE.Mesh(wGeo('px_bloc'),glM);m.renderOrder=3;return m});if(g)g.scale.set(1.05,c.gel<.35?1+sin(t*70)*.05:1.05,1.12);
  const s=vis(c,'so',c.pil>0,()=>{const m=new THREE.Mesh(wGeo('px_souris'),wMat('fan'));m.castShadow=true;return m});c.tk.visible=!s;if(s){s.position.y=1.05+sin(t*11)*.08;s.scale.setScalar(1.35);s.rotation.set(0,0,sin(t*6)*.18-(c.steer||0)*.4)}
  const n=vis(c,'nu',c.ora>0,()=>{const m=new THREE.Mesh(wGeo('px_orage'),wMat('fan'));m.scale.setScalar(.95);return m});if(n){n.position.set(sin(t*3)*.15,3.05+sin(t*5)*.1,0);n.rotation.y=PI}
  const q=vis(c,'co',!!c.gra,()=>new THREE.Mesh(coG,coM));if(q){const e=c.gra.g.position,o=c.g.position,l=o.distanceTo(e);q.position.lerpVectors(o,e,.5);q.position.y+=.9;q.lookAt(e.x,e.y+.9,e.z);q.scale.set(1,1,l)}}
 if(bm$){bm$.t+=1/60;const u=bm$.t/.42;bmM.visible=u<1;if(u<1){bmM.position.set(bm$.x,bm$.y,bm$.z);bmM.scale.setScalar(1+6*(1-(1-u)**3));bmM.material.uniforms.k.value.setRGB(5*(1-u),2.2*(1-u),.4*(1-u))}else bm$=null}
 const cr=me.flou>0&&state==='race';if(cr!==cr$){cr$=cr;$('creme').classList.toggle('on',cr)}}
let cr$=false;
function showItems(t){""")
# conduite
r("if(c.spT>0){c.spT-=dt;st=0;brk=0;vm=11}","if(c.spT>0){c.spT-=dt;st=0;brk=0;vm=11}else if(c.gel>0){st=0;brk=0;vm=5;const k=exp(-1.9*dt);c.vx*=k;c.vz*=k}if(c.ora>0)vm*=.62;if(c.geant>0)vm*=1.07;if(c.pil>0){vm=min(VMAX,vm)*1.2;brk=0}if(c.gra)vm*=1.14;if(c.aim>0&&cars.some(d=>d.s-c.s>4&&d.s-c.s<45))vm*=1.08;if(c.flou>0&&c!==me){st=clamp(st+sin(time*6+c.i)*.5,-1,1);vm*=.9}")
r("for(const c of cars)if(c===me&&!auto){let st=key.l-key.r;","for(const c of cars)if(c===me&&!auto&&!(c.pil>0)){let st=key.l-key.r;")
r("it:null,rl:0,ut:0,","it:null,ct:0,rl:0,ut:0,geant:0,dore:0,pil:0,fan:0,gel:0,ora:0,aim:0,flou:0,gla:0,gra:null,grT:0,")
# affichage
r("const q=me.rl>0?'?':me.it;if(q!==ik){ik=q;$('ki').dataset.i=q||'';","const q=me.rl>0?'?':me.it?me.it+(me.ct||''):null;if(q!==ik){const q0=q;ik=q;{const q=q0==='?'?q0:me.it;$('ki').dataset.i=q||'';$('kin').textContent=q&&q!=='?'?POUV[q][0]:'';$('kic').textContent=me.it&&me.ct?'×'+me.ct:'';")
r("draggable=\"false\">`:''}$('ki').classList","draggable=\"false\">`:''}}$('ki').classList")
op('p4.js')
r("$('bcup').onclick=","$('pl').innerHTML=ITEMS.map(k=>`<div><img src=\"ui/p_${k}.webp\" alt=\"\"><span><b>${POUV[k][0]}</b>${POUV[k][4]}</span></div>`).join('');$('bpou').onclick=()=>{dlg('pou');$('pou').scrollTop=0};$('px').onclick=()=>dlg(null);\n$('bcup').onclick=")
r("if(!$('cups').hidden||!$('inf').hidden){","if(!$('cups').hidden||!$('inf').hidden||!$('pou').hidden){")
r("'cx','ix']","'cx','ix','px']")
op('p45.js');r("'online','cups','inf']","'online','cups','inf','pou']")
r("c.air=0;return}\n  c.loop=null;c.vy=0;","c.air=0;return}\n  c.loop=null;c.vy=0;")
op('p5.js')
r("const boxOf=()=>","const boxOf=()=>!$('pou').hidden?$('pou'):")
r("if(x.id==='inf')return $('ix');","if(x.id==='inf')return $('ix');if(x.id==='pou')return $('px');")
r("function backPad(){if(!$('cups').hidden||","function backPad(){if(!$('pou').hidden||!$('cups').hidden||")
r("||!$('inf').hidden||state==='shop'","||!$('inf').hidden||!$('pou').hidden||state==='shop'")
r("&&x.id!=='inf')","&&x.id!=='inf'&&x.id!=='pou')")
r("window.game={","window.game={act,give,POUV,ITEMS,")
r("hit:[1,1,380],","hit:[1,1,380],splat:[.5,.5,200],glace:[.8,.9,400],boum:[1,1,300],")
op('p35.js')
r("laser1:[1,k=>","""splat:[.7,k=>{k.z(0,.18,.7,{ft:'lowpass',f:900,to:240,td:.2});k.n('sine',260,0,.16,.5,{to:70});for(let i=0;i<6;i++)k.n('sine',240+Math.random()*300,.10+i*.05,.06,.16,{to:520+Math.random()*300})}],
boum:[1.6,k=>{k.z(0,.9,1,{ft:'lowpass',f:1400,to:120,td:.7,r:.6});k.n('sine',120,0,.7,1,{to:32});k.z(0,.10,.8,{f:2400});for(let i=0;i<8;i++)k.z(.15+i*.08,.06,.25,{f:500+Math.random()*1800,q:3})}],
geant:[1.1,k=>{for(let i=0;i<7;i++){k.n('square',mid(48+i*4),i*.09,.12,.13,{lp:1600});k.n('sawtooth',mid(36+i*4),i*.09,.14,.14,{lp:900})}k.n('sine',60,.62,.4,.8,{to:42})}],
dore:[1.2,k=>{[72,76,79,84,88,91,96].forEach((m,i)=>{k.fm(mid(m),3.5,1.4,i*.07,.5,.16);k.n('triangle',mid(m-12),i*.07,.3,.10)})}],
aimant:[1,k=>{for(const q of[0,.22,.44])k.n('sawtooth',140,q,.24,.16,{to:480,lp:1500,vib:30});k.fm(320,1.5,2,.6,.35,.14)}],
ressort:[.8,k=>{k.n('sine',170,0,.5,.5,{to:900,td:.3,vib:60,vf:22});k.fm(420,2.7,2,0,.3,.14)}],
fantome:[1.4,k=>{k.n('sine',520,0,.5,.26,{to:880,td:.4,vib:40,vf:6,r:.3});k.n('sine',880,.5,.7,.26,{to:360,td:.6,vib:50,vf:6,r:.4});k.z(0,1.2,.10,{f:1800,q:4,a:.3,r:.4})}],
grappin:[.8,k=>{k.z(0,.22,.5,{f:900,to:3800,td:.2,q:2});k.fm(1500,2.3,2,.22,.3,.24);k.n('sawtooth',110,.25,.45,.14,{to:260,lp:900})}],
pelote:[.8,k=>{k.n('sine',300,0,.2,.45,{to:120});k.z(0,.6,.3,{ft:'lowpass',f:500,to:200,r:.4});k.n('triangle',mid(76),.05,.12,.16);k.n('triangle',mid(81),.16,.16,.16)}],
tonnerre:[2.2,k=>{k.z(0,.08,1,{ft:'highpass',f:2600});k.z(.03,1.7,.9,{ft:'lowpass',f:700,to:90,td:1.3,r:.8});k.n('sine',74,.02,1.1,.7,{to:30});for(let i=0;i<9;i++)k.z(.1+i*.12+Math.random()*.06,.1,.35,{ft:'lowpass',f:200+Math.random()*500})}],
laser1:[1,k=>""")
op('head.html')
r("""hidden><i></i><kbd id="kit">Espace</kbd></button>""","""hidden><i></i><em id="kic"></em><u id="kin"></u><kbd id="kit">Espace</kbd></button><div id="creme"><s></s><s></s><s></s><s></s><s></s><s></s><s></s></div>""")
r("#ki[data-i=onde]{--c:#ffcf2a}","#ki[data-i=onde]{--c:#ffcf2a}#ki[data-i=turbo3]{--c:#ff5a3a}#ki[data-i=comete3]{--c:#ff9a1e}#ki[data-i=orage]{--c:#5a6cff}#ki[data-i=glace]{--c:#2fc4ff}#ki[data-i=geant]{--c:#2fd27a}#ki[data-i=dore]{--c:#ff7a1e}#ki[data-i=aimant]{--c:#ffc52a}#ki[data-i=lait]{--c:#3f8dff}#ki[data-i=pelote]{--c:#8e4bff}#ki[data-i=fantome]{--c:#6a4bff}#ki[data-i=grappin]{--c:#19b48a}#ki[data-i=pilote]{--c:#ff4f8a}#ki[data-i=ressort]{--c:#2fd27a}#ki[data-i=poisson]{--c:#ff5a3a}#ki[data-i=creme]{--c:#ff6fae}\n#kin{position:absolute;left:50%;bottom:calc(100% + 1px);transform:translateX(-50%);white-space:nowrap;font:400 15px 'Lilita One',Inter,sans-serif;text-decoration:none;color:#fff;-webkit-text-stroke:4px #1b2440;paint-order:stroke fill;pointer-events:none}#kic{position:absolute;right:-7px;bottom:-5px;min-width:30px;padding:2px 6px;border-radius:14px;background:#ffcf2a;color:#3a1a00;border:3px solid #1b2440;font:400 17px/1 'Lilita One',Inter,sans-serif;pointer-events:none}#kic:empty{display:none}\n#creme{position:fixed;inset:0;pointer-events:none;overflow:hidden;z-index:1}#creme s{position:absolute;width:var(--w);aspect-ratio:1.15;left:var(--x);top:var(--y);border-radius:47% 53% 58% 42%/52% 44% 56% 48%;background:radial-gradient(circle at 36% 30%,#fff 0 30%,#fff6e4 58%,#f1dcb8);box-shadow:inset -8px -12px 18px rgba(190,140,70,.32),0 5px 14px rgba(0,0,0,.25);transform:scale(0);opacity:0}#creme.on s{animation:cre 4.4s forwards;animation-delay:var(--d)}#creme s:nth-child(1){--w:34vmin;--x:8%;--y:6%;--d:0s}#creme s:nth-child(2){--w:46vmin;--x:32%;--y:20%;--d:.05s}#creme s:nth-child(3){--w:30vmin;--x:66%;--y:4%;--d:.09s}#creme s:nth-child(4){--w:24vmin;--x:4%;--y:46%;--d:.12s}#creme s:nth-child(5){--w:28vmin;--x:70%;--y:40%;--d:.03s}#creme s:nth-child(6){--w:16vmin;--x:27%;--y:62%;--d:.16s}#creme s:nth-child(7){--w:18vmin;--x:54%;--y:66%;--d:.07s}@keyframes cre{0%{transform:scale(0);opacity:1}5%{transform:scale(1.12);opacity:.97}9%{transform:scale(1);opacity:.96}55%{transform:translateY(7vh) scale(1,1.12);opacity:.92}100%{transform:translateY(34vh) scale(.8,1.5);opacity:0}}\n#pl{display:grid!important;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:8px 14px!important}#pl div{display:flex;align-items:center;gap:10px;text-align:left}#pl img{width:54px;height:54px;flex:none}#pl span{font:500 13px/1.25 Inter,system-ui,sans-serif;color:#d0d8ec}#pl b{display:block;font:400 17px 'Lilita One',Inter,sans-serif;color:#fff}#pou>div{width:min(780px,100%)}#pou{place-items:start center}#abx{display:flex;flex-wrap:wrap;justify-content:center}")
r("#ki .rou{animation:kr .4s linear infinite}","#ki .rou{animation:kr 1.5s linear infinite}")
r("""<button class="lk" id="abt">À propos et confidentialité</button>""","""<div id="abx"><button class="lk" id="bpou">Les 20 pouvoirs</button><button class="lk" id="abt">À propos et confidentialité</button></div>""")
r("""<section class="dl" id="inf" ""","""<section class="dl" id="pou" hidden role="dialog" aria-labelledby="pt2"><div>
 <h2 id="pt2">Les pouvoirs</h2><p>Casse un cube mystère pour en trouver un.</p><div id="pl"></div><button class="alt" id="px">Retour</button>
</div></section>
<section class="dl" id="inf" """)
op('')
