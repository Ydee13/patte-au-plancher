exec(open('f24.py').read().split("op('p1.js')")[0])
op('head.html')
r('<script src="flore.js"></script>','<script src="flore.js"></script><script src="cartes.js"></script>')
op('p1.js')
i=s.index("arch:0xc22a18,crowd:170}];");s=s[:i]+"""arch:0xc22a18,crowd:170},
{id:'ruines',tx:{g:'mousse',r:'falaise',gs:6,rs:15,gt:[1.05,1.28,.60],rt:[1.55,1.38,1.16],lo:0,st:[.64,.86],road:[1.62,1.52,1.42],mt:'falaise'},lp:['#e9dcc0','#b98f5a','#ffd23a','#c8322e','#fff4dc','#ff9a1f','#ffd23a','#e2461c'],n:'Vallée des ruines',
 pts:[[0,-140],[0,20],[5,180],[70,300],[190,330],[280,250],[250,140],[300,50],[400,60],[440,170],[530,250],[630,190],[640,60],[570,-40],[600,-160],[540,-270],[420,-290],[330,-210],[230,-150],[130,-210],[60,-290],[-10,-250]],
 f:{loops:[{s:205,H:28,d:1,A:60,E:50}],jumps:[{s:2135,h:3.2,g:26}],bobs:[],tuns:[[1000,1120]],decks:[]},
 ea:.9,bank:.8,sky:[[.78,.66,.52],[.42,.55,.72],[.10,.22,.46],[1,.80,.50],[1,.96,.88]],cl:.5,fog:[0xe4c7a2,.00105],tt:[1.04,1.0,.95],hemi:[0xa4c6f0,0xc4b070,.95],sun:[0xffe4b8,6.6],ex:.76,rd:['.20,.19,.17','1.,.97,.88','1.,.97,.88'],
 road:[[176,142,98],[232,205,160],[240,218,176]],soil:[[214,184,134],[242,222,182]],dust:[[.40,.35,.24],[.88,.76,.52],.6],trail:0x4a3c22,dirt:[.46,.37,.22],da:.9,
 ground:(x,z,d)=>E(x,z)+lerp(-1.6,.6+fbm(x*.02,z*.02)*2.2+ss(34,125,d)*(2+fbm(x*.0105+2,z*.0105+5)**1.5*62)+ss(420,760,hypot(x-CX,z-CZ))*fbm(x*.006+9,z*.006)*95,ss(22,36,d)),
 mt:{h:265,b:24,y0:-16,m:(c,s)=>.6,hz:[.80,.64,.48],g:`float sn=smoothstep(.55,.78,nn.y+(f0-.5)*.3)*smoothstep(170.,40.,p.y);c=mix(rk0*vec3(1.45,1.22,.98),vec3(.30,.34,.10)*(.6+f0),sn)*(vec3(.46,.48,.58)+vec3(1.95,1.6,1.15)*l);`},
 tree:{f:'chene',tw:512,th:512,q:[9.6,9.6],n:[900,1300],r:[14.8,95],cl:.36,s:[.75,.6],dk:.8},rock:[0x8a7a60,150,.5],arch:0x2f8f4e,crowd:170}];"""+s[i+len("arch:0xc22a18,crowd:170}];"):]
r("(m.id==='neige'||m.id==='lagon'?[txL('flo_'+m.id,1)]:[])","(FLT[m.id]?[txL('flo_'+m.id,1)]:[])");r("const txNames=","const FLT={neige:1,lagon:1,ruines:1};const txNames=")
r("volcan:[.85,.47,.47]}","volcan:[.85,.47,.47],ruines:[1.05,1.15,1.2]}")
r("volcan:'.49'}","volcan:'.49',ruines:'.57'}");r("volcan:'.42'}","volcan:'.42',ruines:'.24'}")
op('p2.js')
r("volcan:[1.5,1.35,1.45]}","volcan:[1.5,1.35,1.45],ruines:[1.15,1.0,.82]}");r("volcan:.6079}","volcan:.6079,ruines:.55}")
r("['cristaux',16,14.8,26,1,2]]}","['cristaux',16,14.8,26,1,2]],ruines:[['ch_tour',4,26,58,1.05,6],['ch_mur',7,17,34,1.05,6.5],['ch_chat',4,20,34,1.05,3.5],['ch_moulin',4,26,62,1.1,5]]}")
r("k==='eolienne'||k==='tour'?","k==='eolienne'||k==='tour'||k==='ch_moulin'||k==='ch_tour'?")
op('p2k.js')
r("canyon'?['#d8431f','#fff1d6','#a32d12']:","canyon'?['#d8431f','#fff1d6','#a32d12']:M.id==='ruines'?['#c8322e','#f8f1e0','#8a1f1c']:")
r("f=M.id==='neige'||M.id==='lagon'","f=FLT[M.id]");r("volcan:620}","volcan:620,ruines:1300}")
op('p3h.js')
r("volcan:'Geysers de lave'}","volcan:'Geysers de lave',ruines:'Tours qui tombent'}");r("volcan:1.95})","volcan:1.95,ruines:2.6})")
r(" else[.16,.35,.55,.72].forEach"," else if(id==='ruines')[.215,.33,.50,.62,.90].forEach((f,j)=>{const s=hzSpot(f,16);if(s!==null){zone.push(s-30);const d=j%2?1:-1;add(s,d*13.6,j*3.3,11,{d})}});\n else[.16,.35,.55,.72].forEach")
r("  else [.16" if 0 else "canyon:()=>({a:I('boulet')}),","canyon:()=>({a:I('boulet')}),ruines:()=>({a:I('bloc_t',n*TOUR.n)}),")
# état : 0-1.6 alerte, chute, blocs au sol, puis la tour repousse
r(" else{r.w=ss(1.2,2.4,u)"," else if(id==='ruines'){r.w=ss(.2,1.4,u)*(u<TF0+.9?1:0);r.on=u>TF0+.75&&u<8?1:0;r.ho=h.d*4.2}\n else{r.w=ss(1.2,2.4,u)")
r("const HF$=5.6","const TF0=2,HF$=5.6")
r("hzAt(h,time+e,hS);let on=hS.on;","hzAt(h,time+e,hS);if(M.id==='ruines'){if((hS.on||hS.w>.5)&&hash(c.i*7+h.i,floor(time/4))<=[.6,.8,.93][level])return -h.d*(4.4+(c.i%3)*.9);continue}let on=hS.on;")
r("const p=h.ho===h.o?h:at(h.s+L,h.ho),px=p.x,pz=p.z,y=h.ho===h.o?h.y:roadY(h.s,clamp(h.ho,-9.1,9.1),px,pz);h.px=px","const p=h.ho===h.o?h:at(h.s+L,h.ho),px=p.x,pz=p.z,y=h.ho===h.o?h.y:roadY(h.s,clamp(h.ho,-9.1,9.1),px,pz);h.px=px")
r("else if(id==='volcan'){if(h.w>.1","else if(id==='ruines'){if(u0<.25&&h.u>=.25)playAt('roche',h.x,h.z,.8);if(h.w>.1&&h.u<TF0&&rnd()<.3)emit(h.x+rnd()*3-1.5,h.y+rnd()*7,h.z+rnd()*3-1.5,rnd()*2-1,-1,rnd()*2-1,.25,.5);if(u0<TF0+1.05&&h.u>=TF0+1.05){playAt('roche',px,pz,1);if(hypot(px-me.x,pz-me.z)<34)shake=max(shake,.45);for(let i=0;i<34;i++){const q=at(h.s+L+rnd()*5-2.5,h.d*(rnd()*12-1));emit(q.x,y+.3,q.z,rnd()*8-4,1+rnd()*3,rnd()*8-4,.6,.8)}}}\n   else if(id==='volcan'){if(h.w>.1")
r("for(const c of cars)if((c.x-px)**2+(c.z-pz)**2<R2&&","for(const c of cars)if((id==='ruines'?abs(near(h.s,mod(c.s,L)))<2.3&&c.o*h.d>-.9:(c.x-px)**2+(c.z-pz)**2<R2)&&")
r("volcan:'Ça brûle !'}","volcan:'Ça brûle !',ruines:'Aïe, les pierres !'}")
r("if(id!=='lagon'){const g=wGeo('cible')","if(id==='ruines'){hzM.a.material=wMat('prop');const C=new THREE.Color();for(let i=0;i<n*TOUR.n;i++){const q=1.5+hash(i,5)*.9;hzM.a.setColorAt(i,C.setRGB(q*1.02,q*.93,q*.80))}for(const h of hz)h.f$=-1}\n if(id!=='lagon'){const g=wGeo('cible')")
r("  else{hD.position.set(p.x,y,p.z);put(hzM.b,k++);","  else if(id==='ruines')tourPose(h);\n  else{hD.position.set(p.x,y,p.z);put(hzM.b,k++);")
r("const o=id==='canyon'?0:h.o,q=","const o=id==='canyon'?0:id==='ruines'?h.ho:h.o,q=")
r("hD.scale.setScalar(h.w*f*(id==='canyon'?1.35:1.15))","hD.scale.setScalar(h.w*f*(id==='canyon'?1.35:id==='ruines'?2:1.15))")
r("S(hzM.a,n);if(id==='lagon')","if(id==='ruines'){hzM.a.count=hz.length*TOUR.n}else S(hzM.a,n);if(id==='lagon')")
r("function hzShow(){","""/* tour qui s'écroule : chute calculée à l'avance par le moteur physique Jolt, rejouée bloc par bloc */
let TP$,TQ$;const tQ=new THREE.Quaternion(),tR$=new THREE.Quaternion(),tU=V(0,1,0),tS=V(),tP=V();
function tourPose(h){if(!TP$){TP$=b64(TOUR.p,Int16Array);TQ$=b64(TOUR.q,Int8Array)}const n=TOUR.n,u=h.u,F=TOUR.f-1,fr=u<TF0?0:min(F,(u-TF0)*30),dn=u>8?ss(8,9,u):0,up=u>9?1-ss(9,10.6,u):0,wob=u<TF0?h.w*.03*sin(time*38+h.i):0,key=u>9?100+up:dn?90+dn:wob?80+wob:fr;if(h.f$===key)return;h.f$=key;
 const a=floor(fr),b=min(F,a+1),f=fr-a,yaw=h.a+(h.d>0?PI:0),c=cos(yaw),s=sin(yaw),g0=h.i*n;tR$.setFromAxisAngle(tU,yaw);const y0=roadY(h.s,clamp(h.o,-15,15),h.x,h.z),grn=h.y$===undefined?(h.y$=[0,3,6,9,12,15,18,21].map(q=>{const p=at(h.s+L,h.o-h.d*q);return roadY(h.s,h.o-h.d*q,p.x,p.z)})):h.y$;
 for(let i=0;i<n;i++){const A=(u>9?0:a)*n+i,B=(u>9?0:b)*n+i,g=u>9?0:f;let X=lerp(TP$[A*3],TP$[B*3],g)/1000,Y=lerp(TP$[A*3+1],TP$[B*3+1],g)/1000,Z=lerp(TP$[A*3+2],TP$[B*3+2],g)/1000;X+=wob*Y*.4;
  if(u<=9){const q=clamp(X/3,0,6.99),k=floor(q);Y+=lerp(grn[k],grn[k+1],q-k)-dn*2.6}else Y+=grn[0]-up*9.5;
  tP.set(h.x+X*c+Z*s,Y,h.z-X*s+Z*c);tQ.set(lerp(TQ$[A*4],TQ$[B*4],g),lerp(TQ$[A*4+1],TQ$[B*4+1],g),lerp(TQ$[A*4+2],TQ$[B*4+2],g),lerp(TQ$[A*4+3],TQ$[B*4+3],g)).normalize().premultiply(tR$);const d=TOUR.d[i];tS.set(d[0],d[1],d[2]);hQ.compose(tP,tQ,tS);hzM.a.setMatrixAt(g0+i,hQ)}hzM.a.instanceMatrix.needsUpdate=true}
function hzShow(){""")
op('p35.js')
r("menu:{r:-5,b:112","ruines:{r:0,b:148,sc:[0,2,3,5,7,9,10],sw:.06,st:'brass',m:[[0,_,2,4,_,4,3,2],[4,_,_,_,6,_,4,_],[7,_,6,4,_,4,3,2],[1,_,_,_,_,_,_,_],[0,_,2,4,_,4,3,2],[4,_,6,_,8,_,7,_],[9,_,8,7,_,6,4,_],[7,_,_,_,_,_,_,_],[9,_,9,8,7,_,9,_],[8,_,6,_,4,_,_,_],[8,_,8,7,6,_,8,_],[7,_,4,_,2,_,_,_],[5,_,6,7,_,9,7,_],[6,_,4,_,6,_,8,_],[7,_,6,_,4,_,3,1],[0,_,_,_,_,_,_,_]],c:[0,0,3,6,0,2,3,0,5,2,6,0,3,2,4,0]},\nmenu:{r:-5,b:112")
op('')
