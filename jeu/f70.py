exec(open('f24.py').read().split("op('p1.js')")[0])
op('p1.js')
r("rock:[0x8a7a60,150,.5],arch:0x2f8f4e,crowd:170}];","""rock:[0x8a7a60,150,.5],arch:0x2f8f4e,crowd:170},
{id:'neon',tx:{g:'dalle',r:'dark',gs:5,rs:12,gt:[.34,.36,.62],rt:[1.3,1.3,2.2],lo:0,st:[.55,.8],road:[.50,.54,.86],mt:'dark'},lp:['#15203f','#1a1440','#18e0ff','#ff2fd0','#9a4dff','#ff2fd0','#18e0ff','#ffd23a'],n:'Néon City',
 pts:[[0,-130],[0,40],[0,200],[60,290],[180,300],[240,220],[240,100],[310,40],[430,40],[500,110],[500,230],[580,290],[670,230],[670,80],[670,-90],[610,-190],[480,-200],[400,-140],[300,-130],[230,-210],[130,-290],[30,-260]],
 f:{loops:[{s:122,H:25,d:1,A:56,E:0,join:214},{s:214,H:32,d:-1,A:0,E:52,cont:1}],jumps:[{s:1600,h:3,g:28}],bobs:[],tuns:[[2300,2420]],decks:[]},
 ea:.22,bank:.8,sky:[[.16,.07,.24],[.06,.05,.18],[.015,.02,.075],[.55,.35,.8],[.7,.75,1.]],cl:.4,fog:[0x241446,.0014],tt:[.92,.86,1.12],hemi:[0x6f86ff,0x8a3aa8,1.35],sun:[0xb4c6ff,3.1],ex:1.12,rd:['.05,.055,.09','.2,1.25,1.6','1.6,.25,1.25'],
 road:[[44,46,74],[92,98,150],[80,84,128]],soil:[[40,42,72],[84,88,140]],dust:[[.10,.10,.18],[.36,.30,.62],.55],trail:0x0a0a18,dirt:[.10,.10,.16],da:.9,
 ground:(x,z,d)=>E(x,z)+lerp(-1.2,.35,ss(20,34,d)),
 gl:`{vec2 gq=abs(fract(p.xz/8.)-.5);float gm=max(gq.x,gq.y),gw=max(fwidth(p.x),fwidth(p.z))/8.;float ln=smoothstep(.492-gw,.492+gw,gm)*min(1.,.02/max(gw,.004)+.12);float q=n3(vec3(p.x*.012,1.,p.z*.012));totalEmissiveRadiance+=mix(vec3(.06,1.1,1.7),vec3(1.7,.10,1.2),smoothstep(.42,.58,q))*ln*e*(.8+.5*sin(p.x*.05+p.z*.04));}`,
 mt:{h:200,b:20,y0:-6,m:(c,s)=>.6,hz:[.17,.08,.28],g:`vec3 wn=vec3(atan(p.x-258.,p.z)*190.,p.y*.42,0.);vec2 wc=floor(wn.xy*.62),wf=fract(wn.xy*.62);float bl=h(vec3(floor(wc.x/7.),3.,1.)),lit=step(.50+.25*bl,h(vec3(wc,2.)))*step(.18,wf.x)*step(wf.x,.82)*step(.25,wf.y)*step(wf.y,.8)*step(abs(nn.y),.6);vec3 wl=mix(vec3(.10,.75,1.05),vec3(1.05,.20,.85),step(.55,bl));wl=mix(wl,vec3(1.1,.78,.35),step(.55,h(vec3(wc,7.))));c=vec3(.022,.024,.062)+vec3(.05,.03,.10)*l+wl*lit*.85;`},
 tree:{f:'npalm',tw:512,th:768,q:[9.5,14],n:[260,380],r:[14.6,24],cl:.45,s:[.55,.4],dk:.8},rock:[0x2a2c48,40,.4],arch:0x18b8ff,crowd:170}];""")
r("const FLT={neige:1,lagon:1,ruines:1};","const FLT={neige:1,lagon:1,ruines:1,neon:1};")
r("ruines:[1.05,1.15,1.2]}","ruines:[1.05,1.15,1.2],neon:[.55,.55,.95]}")
r("ruines:'.57'}","ruines:'.57',neon:'.40'}");r("ruines:'.24'}","ruines:'.24',neon:'.70'}")
op('p2.js')
r("ruines:[1.15,1.0,.82]}","ruines:[1.15,1.0,.82],neon:[1.2,1.2,2.]}");r("ruines:.55}","ruines:.55,neon:.55}")
r("['ch_moulin',4,26,62,1.1,5]]}","['ch_moulin',4,26,62,1.1,5]],neon:[['ne_kiosque',6,15.5,20,1.05,3],['ne_holo',6,17,24,1.05,3.6],['ne_im1',9,25,46,1.05,6.5],['ne_im2',8,30,64,1.05,8],['ne_im0',11,36,90,1.1,6]]}")
s=s.replace("M.id==='volcan'?2.2:1.5","M.id==='volcan'||M.id==='neon'?2.2:1.5")
op('p2k.js')
r("M.id==='ruines'?['#c8322e'","M.id==='neon'?['#18e0ff','#22264a','#ff2fd0']:M.id==='ruines'?['#c8322e'");r("ruines:1300}","ruines:1300,neon:420}")
op('p3h.js')
r("ruines:'Tours qui tombent'}","ruines:'Tours qui tombent',neon:'Barrières laser'}");r("ruines:2.6})","ruines:2.6,neon:1})")
r(" else if(id==='ruines')["," else if(id==='neon')[.20,.31,.42,.52,.76].forEach((f,j)=>{const s=hzSpot(f,14);if(s!==null){zone.push(s-28);for(const d of[-1,1])add(s+(d>0?9:0),d*9.7,j*1.1+(d>0?2.6:0),5.2,{d})}});\n else if(id==='ruines')[")
r("ruines:()=>{const g","neon:()=>({a:I('laser_p'),b:I('laser_b',n*4)}),ruines:()=>{const g")
r(" else if(id==='ruines'){r.w="," else if(id==='neon'){r.w=ss(1.6,2.5,u)*(u<2.6?1:0);r.on=u>2.6&&u<4.7?1:0;r.ho=h.d*4.9}\n else if(id==='ruines'){r.w=")
s=s.replace("(id==='ruines'?abs(near(h.s,mod(c.s,L)))<2.3&&c.o*h.d>0:","(id==='neon'?abs(near(h.s,mod(c.s,L)))<1.2&&c.o*h.d>.4&&abs(c.o)<9.6:id==='ruines'?abs(near(h.s,mod(c.s,L)))<2.3&&c.o*h.d>0:")
s=s.replace("(M.id==='ruines'?80:30)","(M.id==='ruines'||M.id==='neon'?80:30)").replace("if(M.id==='ruines'){if((hS.on||hS.w>.5)","if(M.id==='ruines'||M.id==='neon'){if((hS.on||hS.w>.5)")
r("ruines:'Aïe, les pierres !'}","ruines:'Aïe, les pierres !',neon:'Zappé !'}")
r("   else if(id==='volcan'){if(h.w>.1","   else if(id==='neon'){if(u0<1.6&&h.u>=1.6)playAt('laser1',px,pz,.55);if(!o0&&h.on)playAt('laser2',px,pz,.8)}\n   else if(id==='volcan'){if(h.w>.1")
r("else if(id==='ruines')tourPose(h);","else if(id==='ruines')tourPose(h);\n  else if(id==='neon'){hD.position.set(h.x,roadY(h.s,h.o,h.x,h.z),h.z);hD.rotation.set(0,h.a,0);hD.scale.setScalar(1.15);put(hzM.a,n++);const w=h.on?1:h.w>.4&&sin(t*38)>.2?.35:0;if(w)for(let q=0;q<3;q++){hD.position.y=roadY(h.s,h.o,h.x,h.z)+.05+q*.62-.5;hD.rotation.set(0,h.a+(h.d>0?PI:0),0);hD.scale.set(9.4,w*(.75+.12*sin(t*50+q)),1.3);put(hzM.b,k++)}}")
r("id==='ruines'?h.ho:h.o,q=","id==='ruines'||id==='neon'?h.ho:h.o,q=")
op('p3m.js');r("ruines:[4.4,4.1,3.5]}","ruines:[4.4,4.1,3.5],neon:[4.2,4.6,8.5]}")
op('p2g.js');r("const HB={","const HB={neon:{n:1.5,h:.62,r:[10.8,17],lo:.30,c:[.015,.09,.10],c2:[.06,.16,.26],tip:2.6},\n")
op('p35.js');r("menu:{r:-5,b:112","neon:{r:-3,b:140,sc:[0,2,3,5,7,8,10],sw:0,st:'neon',m:[[7,_,4,_,5,_,4,2],[4,_,_,2,_,_,0,_],[7,_,4,_,5,_,7,9],[8,_,_,7,_,_,_,_],[7,_,4,_,5,_,4,2],[4,_,_,2,_,_,4,_],[5,_,4,_,3,_,1,_],[0,_,_,_,_,_,_,_],[9,_,_,9,8,_,7,_],[9,_,11,_,9,_,_,_],[8,_,_,8,7,_,5,_],[7,_,_,_,_,5,6,_],[7,_,_,7,5,_,4,_],[5,_,7,_,9,_,_,_],[8,_,7,_,6,_,4,_],[7,_,_,_,_,_,_,_]],c:[0,0,5,6,0,0,3,4,5,5,6,4,3,5,6,4]},\nmenu:{r:-5,b:112")
r("   else if(s==='orgue'){","   else if(s==='neon'){if(alt)for(const q of[-10,0,10])k.n('sawtooth',f,t,d,.075*v,{det:q,lp:2200,lt:5200,ld:.2,a:.02,vib:10,o});else{for(const q of[-7,7])k.n('square',f,t,min(d,.32),.075*v,{det:q,lp:5200,lt:1400,ld:.18,o});k.fm(f*2,1,1.2,t,.25,.08*v,{o})}}\n   else if(s==='orgue'){")
op('p4.js');r("[...MAPS].sort((a,b)=>(b.id==='ruines')-(a.id==='ruines'))","MAPX")
r("$('maps').innerHTML=","const MAPX=['ruines','neon','neige','lagon','canyon','volcan'].map(i=>MAPS.find(m=>m.id===i));$('maps').innerHTML=")
r("const i=MAPS.findIndex(m=>m.id===save.map);","const i=MAPX.findIndex(m=>m.id===save.map);")
op('')
