exec(open('f24.py').read().split("op('p1.js')")[0])
op('asm.py');r("+f('p3.js')+P","+f('p3.js')+f('p3h.js')+P")
op('head.html');r('<script src="kit.js"></script>','<script src="kit.js"></script>\n<script src="pieges.js"></script>')
op('p2.js');r(" decor();attractions();"," decor();attractions();hazards();")
op('p3.js')
r("collide();items(dt);","collide();items(dt);hzStep();")
r("c.avo=clamp(d.o+(d.o>c.o?-3.3:d.o<c.o?3.3:d.o>0?-3.3:3.3),-7,7);c.hold=.9}}","c.avo=clamp(d.o+(d.o>c.o?-3.3:d.o<c.o?3.3:d.o>0?-3.3:3.3),-7,7);c.hold=.9}}{const q=hzDodge(c);if(q!==null){c.avo=q;c.hold=.45;c.ram=0}}")
r("c.gy=max(c.gy,E(c.x,c.z)+j.h);","{const g=E(c.x,c.z)+j.h;if(g>c.gy+.9)c.gy=g}")
r(" for(const l of FT.loops){const a=at(l.s,0),[x,y]=mp(a.x,a.z);mx.strokeStyle='#ff4fa0'"," for(const h of hz)if(h.i%3===0){const[x,y]=mp(h.x,h.z);mx.fillStyle='#ffd02a';mx.strokeStyle='#1b2440';mx.lineWidth=1.5;mx.beginPath();mx.moveTo(x,y-5);mx.lineTo(x+4.6,y+3.4);mx.lineTo(x-4.6,y+3.4);mx.closePath();mx.fill();mx.stroke()}\n for(const l of FT.loops){const a=at(l.s,0),[x,y]=mp(a.x,a.z);mx.strokeStyle='#ff4fa0'")
op('p5.js')
r("let vw$=null;function camera(","""let lk$=0,cy$=0;const gap$=s=>FT.jumps.some(j=>{const x=near(s,j.s);return j.g&&x>0&&x<j.g})?17:0,road$=(s,o,x,z)=>gh(s,o,x,z)-kick(s,o)+gap$(s);
let vw$=null;function camera(""")
r("if(snap){camA=ta;snap=false}","const sn=snap;if(snap){camA=ta;snap=false}")
r("cam.position.set(x+(noise(t*31,3)-.5)*shake*.5,max(P.y,min(rs+.2,P.y+2))+2.35","{const c=max(0,min(rs+.2-P.y,2)),l=clamp(me.air?me.vy*.1:me.loop?0:road$(me.s+9,me.o,P.x+sin(camA)*9,P.z+cos(camA)*9)-road$(me.s,me.o,P.x,P.z),-5,5)*.55;cy$+=(c-cy$)*(sn?1:1-exp(-8*dt));lk$+=(l-lk$)*(sn?1:1-exp(-6*dt))}cam.position.set(x+(noise(t*31,3)-.5)*shake*.5,P.y+cy$+2.35")
r("+clamp(me.air?me.vy*.1:me.loop?0:gh(me.s+9,me.o,P.x+sin(camA)*9,P.z+cos(camA)*9)-kick(me.s+9,me.o)-gh(me.s,me.o,P.x,P.z)+kick(me.s,me.o),-5,5)*.55,","+lk$,")
r("showItems(t);","showItems(t);hzShow();")
op('p35.js')
r("mine:[.6,k=>{","""craque:[.6,k=>{for(let i=0;i<7;i++)k.z(i*.045+Math.random()*.03,.03,.35,{f:2200+Math.random()*3000,q:4});k.n('triangle',1900,0,.12,.1,{to:900})}],
glace:[1.2,k=>{k.z(0,.12,.7,{f:1600,q:.6});k.n('sine',130,0,.14,.6,{to:48});for(let i=0;i<20;i++)k.fm(2100+Math.random()*4200,1.41,1.2,i*.02+Math.random()*.09,.12+Math.random()*.3,.09);k.z(.03,.5,.28,{ft:'highpass',f:5000})}],
roche:[2.4,k=>{for(let i=0;i<14;i++){k.z(i*.13+Math.random()*.05,.12,.4,{ft:'lowpass',f:260+Math.random()*320});k.n('sine',95+Math.random()*50,i*.13,.12,.3,{to:42})}k.z(0,1.9,.4,{ft:'lowpass',f:180,a:.2,r:.6})}],
lave:[1.7,k=>{k.z(0,1.2,.75,{f:240,to:1500,td:.25,q:.6,r:.6});k.n('sine',70,0,.6,.6,{to:34});for(let i=0;i<9;i++)k.n('sine',120+Math.random()*160,.1+i*.11,.1,.2,{to:320+Math.random()*200});k.z(.1,1.1,.2,{ft:'highpass',f:3000,r:.6})}],
pince:[.35,k=>{for(const t of[0,.12]){k.z(t,.02,.5,{f:2600,q:3});k.fm(1250,1.5,1.2,t,.05,.22)}}],
mine:[.6,k=>{""")
op('')
