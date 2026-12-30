import re
exec(open('f1.py').read().split("ed('p1.js'")[0])
s=open('p3.js').read()
i=s.index("const dSuit=merge");j=s.index("const mKD=")
s=s[:i]+r"""/* personnages originaux : une géométrie colorée par corps et par tête */
const hY=1.5;
function mergeC(list){const p=[],n=[],c=[],K=new THREE.Color();for(const[col,...gs]of list){K.set(col);for(let g of gs.flat()){if(g.index)g=g.toNonIndexed();const q=g.attributes.position.count;for(const v of g.attributes.position.array)p.push(v);for(const v of g.attributes.normal.array)n.push(v);for(let i=0;i<q;i++)c.push(K.r,K.g,K.b)}}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(n,3));g.setAttribute('color',new THREE.Float32BufferAttribute(c,3));return g}
const ell=(r,x,y,z,a=1,b=1,c=1,rx=0,rz=0)=>new THREE.SphereGeometry(r,26,18).scale(a,b,c).rotateX(rx).rotateZ(rz).translate(x,y,z),cone=(r,h,x,y,z,rx=0,rz=0,sc=1)=>new THREE.ConeGeometry(r,h,16).scale(1,1,sc).rotateX(rx).rotateZ(rz).translate(x,y,z),tor=(R,r,x,y,z,rx=0,ry=0,arc=PI*2)=>new THREE.TorusGeometry(R,r,10,32,arc).rotateX(rx).rotateY(ry).translate(x,y,z),tube=(pts,r)=>new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p=>V(...p))),20,r,10);
const eyes=(y=.05,x=.145,z=.315,iris='#2a5bd8')=>[['#ffffff',sym(k=>[ell(.105,k*x,y,z,.85,1.2,.55)])],[iris,sym(k=>[ell(.058,k*(x-.012),y-.005,z+.045,.85,1.25,.5)])],['#0b0b12',sym(k=>[ell(.036,k*(x-.014),y-.005,z+.068,.85,1.3,.5)])],['#ffffff',sym(k=>[ell(.017,k*(x-.014)+.018,y+.035,z+.088)])]];
const gog=(band,lens)=>[[band,tor(.372,.042,0,.14,-.005,PI/2-.16)],['#e8ebf2',sym(k=>[tor(.105,.032,k*.13,.255,.31,-.5,0)])],[lens,sym(k=>[ell(.1,k*.13,.255,.31,1,1,.35,-.5)])]];
const CH=0?0:null;
const CHR=[
{n:'Bruno',c:'#178a55',suit:'#1f7a4a',h:()=>[['#8a5530',ell(.37,0,0,0,1.06,.96,1),sym(k=>[ell(.125,k*.27,.3,-.02,1,1,.65)])],['#e7bd8b',sym(k=>[ell(.075,k*.27,.3,.04,1,1,.6)]),ell(.19,0,-.12,.27,1.15,.8,.75)],['#2a1710',ell(.06,0,-.05,.415,1.3,.85,.8)],...eyes(.07,.14,.31,'#5a3514'),['#d3262f',tor(.33,.075,0,-.32,-.02,PI/2),ell(.1,.17,-.42,-.27,.7,1.5,.5,.3,.3)]],b:()=>[['#8a5530',ell(.13,0,.62,-.62)]]},
{n:'Lila',c:'#f3f4f8',suit:'#e8568f',h:()=>[['#fbf7fa',ell(.36,0,0,0,1.02,.98,1),sym(k=>[ell(.11,k*.16,.58,-.08,.85,3.1,.5,-.22,-k*.16)]),sym(k=>[ell(.1,k*.075,-.12,.31,1,.8,.7)])],['#ff9fc0',sym(k=>[ell(.065,k*.163,.58,-.045,.75,3.2,.4,-.22,-k*.16)]),ell(.04,0,-.05,.385,1.2,.8,.8),sym(k=>[ell(.06,k*.24,-.1,.265,1,.6,.4)])],...eyes(.05,.14,.3,'#a4298f'),...gog('#e8568f','#ffd0e4')],b:()=>[['#ffffff',ell(.17,0,.62,-.66)]]},
{n:'Piko',c:'#2348d8',suit:'#ffcf2e',h:()=>[['#2f63ea',ell(.36,0,0,0,1,1,1),[-.3,-.16,0,.14].map((z,i)=>cone(.085,[.3,.4,.42,.3][i],0,.36+[-.06,.02,.04,0][i],z,(z+.05)*1.7,0,1.5))],['#ffffff',ell(.27,0,-.08,.14,1.1,.95,.8)],['#ff9d1c',cone(.13,.34,0,-.07,.46,PI/2,0,1).scale(1.15,1,1),ell(.1,0,-.14,.36,1.1,.5,1)],...eyes(.09,.15,.29,'#10204a'),['#ffcf2e',tor(.335,.07,0,-.31,0,PI/2)]],b:()=>[['#2f63ea',[-.16,0,.16].map(x=>ell(.09,x,.82,-.68,.7,3,.4,-.7,-x*2.2))]]},
{n:'Mino',c:'#f59a12',suit:'#2456c8',h:()=>[['#f58a1c',ell(.37,0,0,0,1.06,.94,1),sym(k=>[cone(.145,.32,k*.23,.36,-.04,-.1,-k*.32,.7)])],['#ffd3c0',sym(k=>[cone(.085,.2,k*.225,.345,.02,-.1,-k*.32,.6)])],['#fff4e4',sym(k=>[ell(.105,k*.08,-.13,.3,1.05,.8,.75)]),ell(.1,0,-.23,.25)],['#c95a08',[-.02,.12,.26].map((a,i)=>tor(.372,.03,0,-.005,0,0,PI/2).rotateX(0).scale(.62,.965,1).rotateX(0).translate(0,0,0)).slice(0,0),[.75,1.15,1.55].map(a=>new THREE.TorusGeometry(.2,.03,8,20,PI*.8).rotateZ(.31).rotateX(-a).translate(0,.2*Math.cos(a)+.01,-.3*Math.sin(a)-.02))],['#e8506a',ell(.042,0,-.06,.385,1.2,.8,.8)],...eyes(.06,.15,.31,'#1c9a5a'),...gog('#2456c8','#9fe4ff')],b:()=>[['#f58a1c',tube([[0,.5,-.6],[.12,.62,-.95],[.34,.95,-1.02],[.3,1.28,-.86]],.075)],['#fff4e4',ell(.1,.29,1.33,-.83,.85,1.5,.85,.3,.2)]]},
{n:'Drago',c:'#d3262f',suit:'#2c2c3a',h:()=>[['#d8323a',ell(.36,0,0,0,1.05,.95,1.02),ell(.2,0,-.11,.3,1.05,.72,1)],['#ffe0a0',sym(k=>[tube([[k*.2,.24,-.08],[k*.34,.42,-.16],[k*.3,.62,-.3]],.06),cone(.06,.14,k*.29,.67,-.34,-.6,k*.25)])],['#ffb02e',[-.3,-.18,-.02].map((z,i)=>cone(.075,.2,0,[.22,.34,.39][i],z-.06,-.9+i*.4,0,1.4)),ell(.13,0,-.24,.24,1.2,.6,1)],['#3a0a10',sym(k=>[ell(.022,k*.06,-.05,.485)])],...eyes(.1,.145,.29,'#e08a00')],b:()=>[['#d8323a',tube([[0,.48,-.58],[-.12,.55,-.95],[-.36,.8,-1.12],[-.46,1.12,-1.02]],.085)],['#ffb02e',cone(.13,.3,-.49,1.24,-.97,0,.3,.5)]]},
{n:'Zip',c:'#8a3fd0',suit:'#38cdb0',h:()=>[['#8a4be8',new THREE.SphereGeometry(.37,28,20).scale(1.12,.92,1),sym(k=>[new THREE.CylinderGeometry(.12,.12,.1,20).rotateZ(PI/2).translate(k*.42,0,0)])],['#d9dee8',cyl(.02,.26,0,.44,-.05),tor(.37,.03,0,-.02,0,0,PI/2).scale(1,.92,1),sym(k=>[ell(.07,k*.475,0,0,.4,1,1)])],['#0d1430',ell(.31,0,.02,.13,1.08,.7,.88)],['#5ff5e0',ell(.08,0,.6,-.05),sym(k=>[ell(.066,k*.135,.05,.385,.85,1.5,.4)]),tor(.07,.016,0,-.075,.395,.25,0,PI).rotateZ(PI).translate(0,-.15,0)]],b:()=>[['#d9dee8',sym(k=>[new THREE.CylinderGeometry(.1,.12,.42,16).translate(k*.13,.92,-.6)])],['#5ff5e0',sym(k=>[ell(.09,k*.13,.7,-.6,1,.5,1)])]]}];
const mFur=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.55,envMapIntensity:.8});
const DRV=CHR.map(k=>{const d=new THREE.Group(),h=new THREE.Group();const L=k.h(),skin=L[0][0];
 const body=mergeC([[k.suit,new THREE.SphereGeometry(.31,22,16).scale(1,1.2,.82).translate(0,.86,-.2),...sym(q=>[cap([q*.27,1.02,-.18],[q*.33,.84,.08],.088),cap([q*.33,.84,.08],[q*.19,.9,.33],.078)])],['#ffffff',...sym(q=>[ell(.105,q*.18,.92,.38)]),tor(.19,.05,0,1.17,-.17,PI/2)],[skin,new THREE.CylinderGeometry(.11,.13,.14,14).translate(0,1.22,-.17)],...k.b()]);
 const hm=mergeC(L.map(([c,...g])=>[c,...g]));for(const[g,p]of[[body,d],[hm,h]]){const m=new THREE.Mesh(g,mFur);m.castShadow=true;p.add(m)}h.position.set(0,hY,-.15);h.scale.setScalar(1.12);d.add(h);return{d,h}});
/* portraits des pilotes, dessinés une fois */
const FACE=(()=>{const S=128,rt=new THREE.WebGLRenderTarget(S,S,{samples:4}),sc=new THREE.Scene(),c=new THREE.PerspectiveCamera(26,1,.1,10);sc.add(new THREE.HemisphereLight(0xffffff,0x9aa4c8,2.4));const l=new THREE.DirectionalLight(0xffffff,2.6);l.position.set(1,2,3);sc.add(l);const px=new Uint8Array(S*S*4);
 return DRV.map((o,i)=>{const h=o.h.clone();h.position.set(0,0,0);h.scale.setScalar(1);h.rotation.set(0,.32,0);sc.add(h);c.position.set(0,.14,2.75);c.lookAt(0,.13,0);R.setRenderTarget(rt);R.setClearColor(0,0);R.clear();R.render(sc,c);R.readRenderTargetPixels(rt,0,0,S,S,px);sc.remove(h);R.setRenderTarget(null);
  const v=document.createElement('canvas');v.width=v.height=S;const x=v.getContext('2d'),im=x.createImageData(S,S);for(let y=0;y<S;y++)for(let q=0;q<S;q++){const a=(y*S+q)*4,b=((S-1-y)*S+q)*4,al=px[a+3]/255;for(let k=0;k<3;k++)im.data[b+k]=al?255*(min(1,px[a+k]/255/al))**(1/2.2):0;im.data[b+3]=px[a+3]}x.putImageData(im,0,0);
  const w=document.createElement('canvas');w.width=w.height=S;const z=w.getContext('2d');z.fillStyle=CHR[i].c;z.beginPath();z.arc(64,64,61,0,7);z.fill();z.save();z.beginPath();z.arc(64,64,61,0,7);z.clip();z.drawImage(v,0,0);z.restore();z.lineWidth=6;z.strokeStyle='#fff';z.beginPath();z.arc(64,64,61,0,7);z.stroke();return{cv:w,url:w.toDataURL()}})})();
"""+s[j:]
# suppression des anciens casques
s=s.replace("const CH=0?0:null;\n","")
i=s.index("const DR=[['bear'");j=s.index("\n",i);s=s[:i]+s[j+1:]
i=s.index(" const D=DR[i],kd=");j=s.index(" {const q=new THREE.Mesh(new THREE.PlaneGeometry(.44,.28),pm)")
s=s[:i]+""" const kd=(ge,m,p=bk)=>{const q=new THREE.Mesh(ge,m);q.castShadow=true;p.add(q);return q},glowM=new THREE.MeshBasicMaterial({color:0x331005,side:THREE.DoubleSide});
 kd(kPaint,paint).receiveShadow=true;kd(kDark,mKD);kd(kChrome,mKC);kd(kGlow,glowM);kd(kRed,red);
 const wing=new THREE.Group();{const W=(a,b,m)=>{const p=[];for(let i=0;i<10;i++){const u0=lerp(a,b,i/10),u1=lerp(a,b,(i+1)/10),f=(u,z)=>[u*1.95,2.75-u*u*.75-(z<0?.0:.10),z*(1-u*u*.35)-.25];const A=f(u0,.55),B=f(u1,.55),C=f(u0,-.6),D=f(u1,-.6);p.push(...A,...C,...B,...B,...C,...D)}const q=new THREE.Mesh(geo(p),m);q.castShadow=true;wing.add(q)};const w=new THREE.MeshStandardMaterial({color:0xffffff,roughness:.5,side:THREE.DoubleSide});W(-1,-.6,paint);W(-.6,-.2,w);W(-.2,.2,paint);W(.2,.6,w);W(.6,1,paint);wing.add(new THREE.Mesh(merge(sym(k=>[cap([k*.5,.6,-.5],[k*1.1,2.42,-.3],.022),cap([k*.45,.55,.3],[k*1.1,2.4,.1],.022)])),mKC));wing.visible=false;bk.add(wing)}
"""+s[j:]
s=s.replace("bub.position.y=.95;","bub.position.y=1.05;",1).replace("return{...d,i,g,b,br,bk,drv,hd,fl,bub,glowM,wk,hm:hm.children[0].material,","return{...d,i,g,b,br,bk,wing,fl,bub,glowM,wk,",1)
s=s.replace("if(!save.veh)save.veh='kart';","""if(!save.veh)save.veh='kart';if(!(save.chr>=0&&save.chr<6))save.chr=3;
function cast(k=save.chr){const rest=[0,1,2,3,4,5].filter(i=>i!==k);let j=0;for(const c of cars){const n=c===me?k:rest[j++];c.ch0=n;c.bk.add(DRV[n].d);c.drv=DRV[n].d;c.hd=DRV[n].h;if(c!==me){c.n=CHR[n].n;c.c=CHR[n].c;c.paint.color.set(c.c)}}}""",1)
s=s.replace("me.c=k.id==='rallye'?'#f59a12':k.p===6||k.p===7||k.p===4?k.c2:k.c}","me.c='#f59a12'}",1)
open('p3.js','w').write(s)
ed('p3.js',[
("dr:0,ch:0,","dr:0,ch:0,hop:0,trk:0,trT:0,at:0,wz2:0,"),
("c.drv.rotation.z=-c.sw*.35;","if(c.hop>0)c.b.position.y+=sin(PI*(1-c.hop/.24))*.42;if(c.trT>0){const u=1-c.trT/.62,e=u*u*(3-2*u)*6.2832;c.trk===2?c.b.rotation.x-=e:c.b.rotation.y+=e*c.trD;}const wg=c.air&&c.at>.12&&c.trT<=0?1:0;c.wg=(c.wg||0)+(wg-(c.wg||0))*.16;c.wing.visible=c.wg>.04;if(c.wing.visible)c.wing.scale.set(c.wg,.4+.6*c.wg,c.wg);const hv=c.loop?1:0;c.hv=(c.hv||0)+(hv-(c.hv||0))*.15;c.wk.forEach((w,i)=>{w.h.rotation.z=(i%2?1:-1)*c.hv*1.45;w.gl.visible=c.hv>.1});c.drv.rotation.z=-c.sw*.35;"),
("return{h,s,r:.34/p[2]}","const gl=new THREE.Mesh(new THREE.TorusGeometry(p[2]*.8,.05,8,28).rotateY(PI/2).translate((p[0]>0?-1:1)*p[3]*.0,0,0),hovM);gl.visible=false;h.add(gl);return{h,s,gl,r:.34/p[2]}"),
("const flG=","const hovM=new THREE.MeshBasicMaterial({color:new THREE.Color(.5,2.6,6)});const flG="),
("if(c.air){c.vy-=23*dt;","if(c.air){c.at+=dt;c.vy-=(c.vy>0?23:c.at>.12?11.5:23)*dt;"),
("c.air=1;c.jd=1;","c.air=1;c.jd=1;c.at=0;c.trk=0;if(c!==me&&rnd()<.6){c.trk=1+floor(rnd()*2);c.trD=rnd()<.5?1:-1;c.trT=.62};"),
("c.gy=y;c.air=0;c.vy=0;if(im>5)","c.gy=y;c.air=0;c.vy=0;if(c.trk&&c===me){c.boost=1.1;whoosh()}c.trk=0;c.trT=0;if(im>5)"),
("c.dr=st;c.ch=0}drive(","c.dr=st;c.ch=0;c.hop=.24;beep(240,.05,.06)}if(key.b&&!pb$&&c.air&&!c.trk&&c.at<.9){c.trk=st?1:2;c.trD=st||1;c.trT=.62;beep(620,.07,.1);setTimeout(()=>beep(930,.1,.1),80);for(let i=0;i<16;i++)spark(c.x,c.y+.8,c.z,c.vx*.9+rnd()*10-5,rnd()*6,c.vz*.9+rnd()*10-5,LC[1+i%3])}pb$=key.b;drive("),
("const lvl=c=>","let pb$=0;const lvl=c=>"),
("for(const c of cars){c.inv-=dt;c.sh-=dt;","for(const c of cars){c.inv-=dt;c.sh-=dt;c.hop-=dt;c.trT-=dt;"),
("mx.beginPath();mx.arc(x,y,c.me?6.5:4.6,0,7);mx.fillStyle=c.c;mx.fill();mx.lineWidth=c.me?2.5:1.5;mx.strokeStyle=c.me?'#fff':'#1b2440';mx.stroke()","const z=c.me?24:17;mx.drawImage(FACE[c.ch0].cv,x-z/2,y-z/2,z,z)"),
("+me.c;if(k!==lk)","+me.ch0;if(k!==lk)"),
("<b>${i+1}</b><span class=\"dot\" style=\"background:${c.c}\"></span>${c.n}</li>`","<b>${i+1}</b><img src=\"${FACE[c.ch0].url}\" alt=\"\">${c.n}</li>`"),
("<span class=\"dot\" style=\"background:${r.c.c}\"></span>${r.c.n}","<img src=\"${FACE[r.c.ch0].url}\" alt=\"\">${r.c.n}"),
])
ed('p2.js',[
("y:E(e.x,e.z)+j.h+.9+.21*x-.0046*x*x","y:E(e.x,e.z)+j.h+.9+(x<25?.235*x-.0046*x*x:3+.005*(x-25)-.0023*(x-25)**2)"),("const x=3+i*6,a=at(j.s+x,0)","const x=4+i*8,a=at(j.s+x,0)"),
("const s=-45+rnd()*95,o=(i%2?1:-1)*(12.9+rnd()*4),a=at(s+L,o);pos.push([a.x,E(a.x,a.z)+prof(o,mod(s,L))-.05,a.z,","const tr=floor(rnd()*4),s=-38+rnd()*80,o=(i%2?1:-1)*(14.6+tr*1.5),a=at(s+L,o),c0=at(s+L,Math.sign(o)*13.5);pos.push([a.x,E(c0.x,c0.z)*.0+standY+1.05+tr*.85,a.z,"),
(" if(M.crowd){"," const standY=max(...[-40,-20,0,20,44].map(s=>{const a=at(s+L,0);return E(a.x,a.z)}));lamps=[];{const g=[];for(const k of[-1,0,1]){const m=new THREE.Mesh(new THREE.SphereGeometry(.85,24,16),new THREE.MeshBasicMaterial({color:0x220808}));m.position.set(k*2.3,4.05,-.55);G.add(m);lamps.push(m);g.push(box(2.1,2.1,.8,k*2.3,4.05,-.1))}G.add(new THREE.Mesh(merge(g),new THREE.MeshStandardMaterial({color:0x1b2030,roughness:.4})))}\n if(M.crowd){{const g=[],r=[];for(const k of[-1,1])for(let q=0;q<4;q++)for(const s of[-29,-9,11,31]){const a=at(s+L,k*(14.6+q*1.5));g.push(new THREE.BoxGeometry(1.5,2.4+q*.85,20.6).rotateY(a.a).translate(a.x,standY+(q*.85+1.0)-(2.4+q*.85)/2,a.z));if(q===3){const b=at(s+L,k*20.4);r.push(new THREE.BoxGeometry(.3,8.2,.3).rotateY(b.a).translate(b.x,standY+3.4,b.z));const c=at(s+L,k*17.4);r.push(new THREE.BoxGeometry(7.6,.28,20.6).rotateZ(k*.12).rotateY(c.a).translate(c.x,standY+7.1,c.z))}}const m1=new THREE.Mesh(merge(g),new THREE.MeshStandardMaterial({color:0xe9ebf2,roughness:.6})),m2=new THREE.Mesh(merge(r),new THREE.MeshStandardMaterial({color:M.arch,roughness:.4}));for(const m of[m1,m2]){m.castShadow=m.receiveShadow=true;world.add(m)}}"),
(" // vibreurs"," fete();\n // vibreurs"),
("let boxes=[],","let lamps=[],balloons=null,boxes=[],"),
("(s<45||s>L-35)&&abs(o)<23","(s<52||s>L-46)&&abs(o)<29"),
])
open('p2.js','a').write(r"""
/* décor de fête : montgolfières, fanions, ballons */
function fete(){const PALS=[['#ff4d5e','#ffffff'],['#ffc928','#ff7a1c'],['#2f8bff','#ffffff'],['#9a4dff','#ffd23a'],['#18c9a0','#ffffff']],C=new THREE.Color();balloons=[];
 for(let i=0;i<9;i++){const s=(i+.4)/9*L,o=(i%2?1:-1)*(42+rnd()*70),a=at(s,o),pr=[];for(let k=0;k<=20;k++){const u=k/20;pr.push(new THREE.Vector2(k===20?.01:5.4*sin(PI*Math.pow(u,.72)*.93+.13)*(u<.12?.35+u*4:1)+.1,-6.6+u*13.6))}
  const g=new THREE.LatheGeometry(pr,32),p=g.attributes.position,cl=[],P=PALS[i%5];for(let k=0;k<p.count;k++){const an=floor((atan2(p.getZ(k),p.getX(k))+PI)/(2*PI)*16-1e-4);C.set(P[((an%2)+2)%2]);cl.push(C.r,C.g,C.b)}g.setAttribute('color',new THREE.Float32BufferAttribute(cl,3));
  const G=new THREE.Group(),m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({vertexColors:true,roughness:.45,side:THREE.DoubleSide})),b=new THREE.Mesh(merge([box(1.8,1.5,1.8,0,-9.6,0),...[[-.8,-.8],[.8,-.8],[.8,.8],[-.8,.8]].map(([x,z])=>cyl(.04,3,x,-7.7,z))]),new THREE.MeshStandardMaterial({color:0x8a5a2c,roughness:.8}));G.add(m,b);const y=E(a.x,a.z)+30+rnd()*26;G.position.set(a.x,y,a.z);G.scale.setScalar(.9+rnd()*.7);world.add(G);balloons.push({G,y,p:rnd()*6})}
 // fanions au-dessus de la piste
 const p=[],cl=[],pole=[];const fc=['#ff4d5e','#ffc928','#2f8bff','#18c9a0','#ffffff'];let put=0;for(let s=170;s<L-60&&put<9;s+=26){if(!free(s-8,s+8)||bobW(s)>.05)continue;put++;s+=L/12;const A=at(s,-11.6),B=at(s,11.6),y=E(A.x,A.z)+prof(-11.6,s),y2=E(B.x,B.z)+prof(11.6,s);if(!free(s-8,s+8)||bobW(s)>.05)continue;for(const[q,h]of[[A,y],[B,y2]])pole.push(cyl(.09,8.6,q.x,h+3.8,q.z));
  for(let i=0;i<18;i++){const f=u=>({x:lerp(A.x,B.x,u),y:lerp(y,y2,u)+8-sin(u*PI)*1.3,z:lerp(A.z,B.z,u)}),a=f(i/18+.006),b=f((i+1)/18-.006),m=f((i+.5)/18);p.push(a.x,a.y,a.z,b.x,b.y,b.z,m.x,m.y-1.25,m.z);C.set(fc[i%5]);for(let k=0;k<3;k++)cl.push(C.r,C.g,C.b)}}
 if(p.length){world.add(new THREE.Mesh(geo(p,cl),new THREE.MeshStandardMaterial({vertexColors:true,roughness:.7,side:THREE.DoubleSide})),new THREE.Mesh(merge(pole),new THREE.MeshStandardMaterial({color:0xf2f3f7,roughness:.5})))}}
function floatB(t){if(balloons)for(const b of balloons){b.G.position.y=b.y+sin(t*.35+b.p)*2.2;b.G.rotation.y=t*.06+b.p}
 lamps.forEach((m,i)=>{const go=state!=='grid',on=state==='grid'&&4-lastC>i;go&&state==='race'?m.material.color.setRGB(.2,4,.5):on?m.material.color.setRGB(5,.25,.12):m.material.color.setRGB(.10,.03,.03)})}
""")
ed('p1.js',[("arch:0xc22a18,crowd:0","arch:0xc22a18,crowd:100")])
s=open('p1.js').read();s=re.sub(r"crowd:(\d+)",lambda m:"crowd:170",s);open('p1.js','w').write(s)
# musique originale
s=open('p4.js').read()
s=r"""/* musique originale, générée en direct */
const _=null,ML=[[4,_,5,4,2,_,4,_],[5,_,7,5,3,_,5,_],[6,_,8,6,4,6,8,_],[9,8,7,_,4,_,_,_],[7,_,7,6,5,_,4,_],[3,4,5,_,8,_,7,5],[6,_,4,_,6,7,8,6],[7,_,_,4,7,_,_,_],[9,_,9,8,7,_,5,7],[8,_,7,5,_,3,5,_],[6,8,_,6,4,_,6,8],[11,_,9,_,7,_,_,_],[5,7,9,_,7,9,11,_],[10,_,8,_,5,_,8,_],[8,7,6,_,4,6,8,_],[7,_,4,_,0,_,_,_]],CR=[0,3,4,0,5,1,4,0,0,3,4,0,5,3,4,0],TUNE={neige:[0,[0,2,4,5,7,9,11],156],lagon:[5,[0,2,4,5,7,9,11],148],canyon:[-3,[0,2,4,5,7,9,10],160],volcan:[-5,[0,2,3,5,7,8,11],168],menu:[2,[0,2,4,5,7,9,11],122]};
let mg,mT=0,mS=0,mK='',nb;function tone(f,t,d,type,v,cut=3200,sl=0){const o=ac.createOscillator(),g=ac.createGain(),l=ac.createBiquadFilter();o.type=type;o.frequency.setValueAtTime(f,t);if(sl)o.frequency.exponentialRampToValueAtTime(sl,t+d);l.type='lowpass';l.frequency.value=cut;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.008);g.gain.setValueAtTime(v*.75,t+d*.55);g.gain.exponentialRampToValueAtTime(.0005,t+d);o.connect(l);l.connect(g);g.connect(mg);o.start(t);o.stop(t+d+.02)}
function hiss(t,d,v,f){if(!nb){nb=ac.createBuffer(1,ac.sampleRate*.4,ac.sampleRate);const a=nb.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1}const s=ac.createBufferSource(),g=ac.createGain(),h=ac.createBiquadFilter();s.buffer=nb;h.type='highpass';h.frequency.value=f;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0005,t+d);s.connect(h);h.connect(g);g.connect(mg);s.start(t);s.stop(t+d)}
function music(){if(!ac||!M||ac.state!=='running')return;if(!mg){mg=ac.createGain();mg.gain.value=0;mg.connect(ac.destination)}const menu=state==='home'||state==='shop',k=menu||state==='end'?'menu':M.id;mg.gain.setTargetAtTime(mute||document.hidden||state==='grid'?0:menu?.3:.34,ac.currentTime,.08);if(k!==mK||ac.currentTime-mT>.6){mK=k;mS=0;mT=ac.currentTime+.06}
 const[ro,sc,bp]=TUNE[k],st=60/(bp*(state==='race'&&me.lap>=LAPS?1.14:1))/2,hz=(d,o)=>261.63*2**((ro+sc[((d%7)+7)%7]+12*floor(d/7)+12*o)/12);
 while(mT<ac.currentTime+.16){const b=floor(mS/8)%16,i=mS%8,c=CR[b],n=ML[b][i],t=mT,rep=floor(mS/128)%2;if(n!==_){let l=1;while(i+l<8&&ML[b][i+l]===_&&l<3)l++;tone(hz(n,rep?1:0),t,st*l*.92,'square',.105,rep?2600:2200);tone(hz(n+2,0),t,st*l*.8,'triangle',.07)}
  const bd=[c,_,c+4,c,_,c+7,c+4,_][i];if(bd!==_)tone(hz(bd,-2),t,st*.85,'triangle',.34,900);if(i%2)for(const q of[0,2,4])tone(hz(c+q,0),t,st*.32,'sawtooth',.03,1500);
  if(i===0||i===4||i===5&&b%2)tone(150,t,.13,'sine',.5,900,42);if(i===2||i===6)hiss(t,.13,.2,1400);hiss(t,i%2?.05:.03,i%2?.07:.045,7000);if(b%4===3&&i>5)hiss(t+st/2,.09,.14,1800);mT+=st;mS++}}
"""+s
s=s.replace("$('toshop').onclick=shop;","""$('toshop').onclick=shop;
function tab(t){press('tabs',b=>b.dataset.t===t);const P=t==='p';$('chars').hidden=!P;$('skins').hidden=$('veh').hidden=$('buy').hidden=P;$('sn').textContent=P?CHR[save.chr].n:SKINS.find(k=>k.id===sel).n}
for(const b of $('tabs').children)b.onclick=()=>tab(b.dataset.t);
$('chars').innerHTML=CHR.map((k,i)=>`<button data-c="${i}"><img src="${FACE[i].url}" alt=""><b>${k.n}</b></button>`).join('');const syncC=()=>press('chars',b=>+b.dataset.c===save.chr);for(const b of $('chars').children)b.onclick=()=>{save.chr=+b.dataset.c;cast();store();syncC();$('sn').textContent=CHR[save.chr].n;sound();beep(660,.06,.08);b.scrollIntoView({inline:'center',block:'nearest',behavior:'smooth'})};syncC();""")
assert "refresh();$('skins').querySelector" in s
s=s.replace("block:'nearest'})}\nfunction refresh","block:'nearest'});tab('p')}\nfunction refresh",1)
s=s.replace("'Tourne en gardant Drift appuyé, puis lâche : turbo !'","'Drift dans les virages, figure avec Drift dans les sauts.'")
open('p4.js','w').write(s)
ed('p5.js',[
("const b=a+PI+(S?orb:sin(orb)*.75+.35)","const b=a+(S?.5+orb:sin(orb)*.55+.62)"),
("r=portrait?(S?7.2:8.2):S?6:7","r=portrait?(S?5.4:6.6):S?5:6"),
("swim(t);showItems(t);","swim(t);showItems(t);floatB(t);if(state==='end'&&!$('end').hidden&&rnd()<.6){fx(dt);for(let i=0;i<2;i++)spark(me.g.position.x+rnd()*9-4.5,me.g.position.y+5,me.g.position.z+rnd()*9-4.5,rnd()*3-1.5,1-rnd()*2,rnd()*3-1.5,[[4,.6,1],[4,3,.4],[.5,2,5],[.6,4,1.4]][floor(rnd()*4)])}music();"),
("setVeh(save.veh);size();","cast();setVeh(save.veh);size();"),
("window.game={","window.game={cast,"),
])
h=open('head.html').read()
def hr(a,b):
    global h
    assert h.count(a)==1,(h.count(a),a);h=h.replace(a,b)
hr(' <div id="sn"></div>\n',' <div id="sn"></div>\n <div id="tabs" class="sg" role="group" aria-label="Rayon"><button data-t="p">Pilotes</button><button data-t="s">Skins</button></div>\n <div class="strip" id="chars" role="group" aria-label="Pilotes"></div>\n')
hr('<h1>Rallye des neiges</h1>','<h1 class="logo"><span>Rallye</span> <span>des neiges</span></h1>')
hr("#lv{display:flex" if "#lv{display:flex" in h else "#lv,.sg{display:flex",".logo{font-style:italic;letter-spacing:-.045em;transform:rotate(-3deg);font-size:clamp(46px,14.5vw,84px);line-height:.86;margin-top:2px}.logo span{display:block;color:#ffd23a;-webkit-text-stroke:11px var(--night);paint-order:stroke fill;text-shadow:0 6px 0 var(--night)}.logo span+span{color:#fff;font-size:.72em}\n#chars button{width:88px;padding:9px 0 0}#chars img{width:62px;height:62px;display:block;margin:0 auto}#chars b{display:block;padding:4px 0 8px;font-size:14px}#live img,#tb img{width:22px;height:22px;display:block}#tb img{width:32px;height:32px}#tb td{padding-top:7px!important;padding-bottom:7px!important}\n#lv,.sg{display:flex" if "#lv,.sg{display:flex" in h else "#lv{display:flex")
open('head.html','w').write(h)
