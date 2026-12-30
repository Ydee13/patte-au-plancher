
/* ---------- Son : tout est synthétisé, puis rendu une seule fois en mémoire ---------- */
const OAC=window.OfflineAudioContext||window.webkitOfflineAudioContext,PIT=[.92,.96,1,1.04,1.08],SFX={},TRK={};
let ac,bus,bm,be,rv,lpM,mute=false,nzB={};
const bufOf=(x,d,f)=>{const b=x.createBuffer(1,ceil(x.sampleRate*d),x.sampleRate),a=b.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=f(i/x.sampleRate,i);return b},ceil=Math.ceil,tanh=Math.tanh;
/* boîte à outils : note, bruit, FM. x = contexte, o = sortie */
const kit=x=>{const nz=nzB[x.sampleRate]||(nzB[x.sampleRate]=bufOf(x,2,()=>Math.random()*2-1)),en=(t,d,v,a,r)=>{const g=x.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.setTargetAtTime(v*.7,t+a,d*.35);g.gain.setTargetAtTime(0,t+max(a,d-r),r/3);return g},
 K={x,out:x.destination,pan(p,o=K.out){if(!x.createStereoPanner)return o;const n=x.createStereoPanner();n.pan.value=p;n.connect(o);return n},
 n(type,f,t,d,v,p={}){const g=en(t,d,v,p.a||.005,p.r||.05),s=x.createOscillator();s.type=type;s.frequency.setValueAtTime(f,t);if(p.to)s.frequency.exponentialRampToValueAtTime(p.to,t+(p.td||d));if(p.det)s.detune.value=p.det;if(p.vib){const l=x.createOscillator(),lg=x.createGain();l.frequency.value=p.vf||6;lg.gain.setValueAtTime(0,t);lg.gain.linearRampToValueAtTime(p.vib,t+min(.18,d*.6));l.connect(lg);lg.connect(s.detune);l.start(t);l.stop(t+d+.2)}
  let q=s;if(p.lp){const l=x.createBiquadFilter();l.type=p.ft||'lowpass';l.Q.value=p.q||.8;l.frequency.setValueAtTime(p.lp,t);if(p.lt)l.frequency.exponentialRampToValueAtTime(p.lt,t+(p.ld||d));s.connect(l);q=l}q.connect(g);g.connect(p.o||K.out);s.start(t);s.stop(t+d+(p.r||.05)*2+.05)},
 z(t,d,v,p={}){const s=x.createBufferSource(),l=x.createBiquadFilter(),g=en(t,d,v,p.a||.002,p.r||d*.5);s.buffer=nz;s.loop=true;s.playbackRate.value=p.k||1;l.type=p.ft||'bandpass';l.Q.value=p.q||1;l.frequency.setValueAtTime(p.f||1000,t);if(p.to)l.frequency.exponentialRampToValueAtTime(p.to,t+(p.td||d));s.connect(l);l.connect(g);g.connect(p.o||K.out);s.start(t,Math.random());s.stop(t+d+(p.r||d*.5)+.05)},
 fm(f,ra,ix,t,d,v,p={}){const c=x.createOscillator(),m=x.createOscillator(),mg=x.createGain(),g=en(t,d,v,p.a||.003,p.r||d*.6);c.frequency.value=f;m.frequency.value=f*ra;if(p.to){c.frequency.setValueAtTime(f,t);c.frequency.exponentialRampToValueAtTime(p.to,t+d)}mg.gain.setValueAtTime(f*ix,t);mg.gain.exponentialRampToValueAtTime(max(.01,f*ix*(p.k||.05)),t+d*(p.id||.6));m.connect(mg);mg.connect(c.frequency);c.connect(g);g.connect(p.o||K.out);c.start(t);m.start(t);c.stop(t+d+.4);m.stop(t+d+.4)}};return K};
const verb=(x,d,k=2.6)=>{const b=x.createBuffer(2,ceil(x.sampleRate*d),x.sampleRate);for(let c=0;c<2;c++){const a=b.getChannelData(c);let l=0;for(let i=0;i<a.length;i++){const u=i/a.length;l+=((Math.random()*2-1)-l)*(.75-.55*u);a[i]=l*(1-u)**k*(i<300?i/300:1)}}return b};
const render=(d,f,sr=44100,ch=1)=>{const x=new OAC(ch,ceil(d*sr),sr);f(kit(x));const p=x.startRendering();return p&&p.then?p:new Promise(ok=>x.oncomplete=e=>ok(e.renderedBuffer))};
const mid=n=>440*2**((n-69)/12);
/* bruitages : [durée, recette] */
const REC={
bip:[.5,k=>{for(const[r,v]of[[1,.4],[2,.16],[3,.08]])k.n('triangle',mid(62)*r,0,.22,v,{r:.12});k.fm(mid(74),2,1.2,0,.25,.18)}],
go:[1.3,k=>{for(const m of[62,69,74,78,81]){k.n('sawtooth',mid(m),0,.75,.11,{lp:5200,lt:1400,r:.35});k.n('square',mid(m),0,.7,.045,{det:9,lp:4200,r:.3})}k.fm(mid(86),3.5,1.6,0,.9,.14);k.z(0,.5,.2,{ft:'highpass',f:5500})}],
coin:[.75,k=>{k.fm(mid(90),2.76,.9,0,.09,.3);k.fm(mid(97),2.76,.8,.055,.5,.3,{id:.9});k.fm(mid(102),1,.3,.1,.34,.1);k.z(0,.02,.12,{ft:'highpass',f:7000})}],
box:[.9,k=>{for(let i=0;i<13;i++)k.fm(1900+Math.random()*3600,1.41,1.4,i*.014+Math.random()*.05,.10+Math.random()*.2,.09);k.z(0,.16,.4,{ft:'highpass',f:3000});k.n('sine',300,0,.13,.35,{to:90});[74,79,83,86].forEach((m,i)=>k.fm(mid(m),2,.8,.12+i*.055,.24,.13))}],
tick:[.09,k=>{k.fm(1500,1.5,.6,0,.05,.3);k.n('square',750,0,.03,.08)}],
got:[.8,k=>{[79,83,86,91].forEach((m,i)=>{k.n('square',mid(m),i*.06,i>2?.34:.09,.1,{lp:4200,r:.12});k.fm(mid(m),2,.7,i*.06,i>2?.4:.12,.13)})}],
boost:[1.3,k=>{k.z(0,1.0,.75,{f:380,to:3600,td:.28,q:.9,r:.7});k.z(0,.9,.35,{ft:'highpass',f:2600,r:.7});k.n('sawtooth',90,0,.75,.26,{to:420,td:.22,lp:700,lt:2800,r:.4});k.n('sine',55,0,.4,.5,{to:130});k.n('square',mid(67),.02,.16,.07,{to:mid(79),lp:3000});}],
turbo:[1.6,k=>{k.z(0,1.3,.85,{f:260,to:4800,td:.4,q:.7,r:.9});k.n('sawtooth',70,0,1.0,.32,{to:560,td:.38,lp:600,lt:4200,r:.5});k.n('sawtooth',105,0,1.0,.18,{to:840,td:.38,lp:600,lt:4200,r:.5});k.n('sine',48,0,.5,.6,{to:120});[67,71,74,79].forEach((m,i)=>k.n('square',mid(m),.05*i,.14,.06,{lp:3600}))}],
comet:[1.0,k=>{k.z(0,.8,.6,{f:2600,to:300,q:1.2,r:.6});k.n('sawtooth',880,0,.6,.16,{to:150,lp:2600,r:.3});for(let i=0;i<7;i++)k.z(.05+i*.07,.05,.2,{f:900+Math.random()*2200,q:3})}],
alerte:[.5,k=>{k.n('square',mid(79),0,.10,.10,{lp:3000});k.n('square',mid(74),.13,.16,.10,{lp:3000});k.fm(mid(86),2,.6,0,.1,.08)}],
craque:[.6,k=>{for(let i=0;i<7;i++)k.z(i*.045+Math.random()*.03,.03,.35,{f:2200+Math.random()*3000,q:4});k.n('triangle',1900,0,.12,.1,{to:900})}],
glace:[1.2,k=>{k.z(0,.12,.7,{f:1600,q:.6});k.n('sine',130,0,.14,.6,{to:48});for(let i=0;i<20;i++)k.fm(2100+Math.random()*4200,1.41,1.2,i*.02+Math.random()*.09,.12+Math.random()*.3,.09);k.z(.03,.5,.28,{ft:'highpass',f:5000})}],
splat:[.7,k=>{k.z(0,.18,.7,{ft:'lowpass',f:900,to:240,td:.2});k.n('sine',260,0,.16,.5,{to:70});for(let i=0;i<6;i++)k.n('sine',240+Math.random()*300,.10+i*.05,.06,.16,{to:520+Math.random()*300})}],
boum:[1.6,k=>{k.z(0,.9,1,{ft:'lowpass',f:1400,to:120,td:.7,r:.6});k.n('sine',120,0,.7,1,{to:32});k.z(0,.10,.8,{f:2400});for(let i=0;i<8;i++)k.z(.15+i*.08,.06,.25,{f:500+Math.random()*1800,q:3})}],
geant:[1.1,k=>{for(let i=0;i<7;i++){k.n('square',mid(48+i*4),i*.09,.12,.13,{lp:1600});k.n('sawtooth',mid(36+i*4),i*.09,.14,.14,{lp:900})}k.n('sine',60,.62,.4,.8,{to:42})}],
dore:[1.2,k=>{[72,76,79,84,88,91,96].forEach((m,i)=>{k.fm(mid(m),3.5,1.4,i*.07,.5,.16);k.n('triangle',mid(m-12),i*.07,.3,.10)})}],
aimant:[1,k=>{for(const q of[0,.22,.44])k.n('sawtooth',140,q,.24,.16,{to:480,lp:1500,vib:30});k.fm(320,1.5,2,.6,.35,.14)}],
ressort:[.8,k=>{k.n('sine',170,0,.5,.5,{to:900,td:.3,vib:60,vf:22});k.fm(420,2.7,2,0,.3,.14)}],
fantome:[1.4,k=>{k.n('sine',520,0,.5,.26,{to:880,td:.4,vib:40,vf:6,r:.3});k.n('sine',880,.5,.7,.26,{to:360,td:.6,vib:50,vf:6,r:.4});k.z(0,1.2,.10,{f:1800,q:4,a:.3,r:.4})}],
grappin:[.8,k=>{k.z(0,.22,.5,{f:900,to:3800,td:.2,q:2});k.fm(1500,2.3,2,.22,.3,.24);k.n('sawtooth',110,.25,.45,.14,{to:260,lp:900})}],
pelote:[.8,k=>{k.n('sine',300,0,.2,.45,{to:120});k.z(0,.6,.3,{ft:'lowpass',f:500,to:200,r:.4});k.n('triangle',mid(76),.05,.12,.16);k.n('triangle',mid(81),.16,.16,.16)}],
tonnerre:[2.2,k=>{k.z(0,.08,1,{ft:'highpass',f:2600});k.z(.03,1.7,.9,{ft:'lowpass',f:700,to:90,td:1.3,r:.8});k.n('sine',74,.02,1.1,.7,{to:30});for(let i=0;i<9;i++)k.z(.1+i*.12+Math.random()*.06,.1,.35,{ft:'lowpass',f:200+Math.random()*500})}],
laser1:[1,k=>{for(let i=0;i<4;i++)k.n('square',620+i*90,i*.22,.09,.10,{lp:3200});k.n('sawtooth',90,0,.95,.10,{to:420,lp:1400})}],
laser2:[1.1,k=>{k.n('sawtooth',1500,0,.28,.28,{to:140,lp:5200});k.fm(110,1.01,3,0,.9,.22);k.z(0,.09,.5,{ft:'highpass',f:3800})}],
roche:[2.4,k=>{for(let i=0;i<14;i++){k.z(i*.13+Math.random()*.05,.12,.4,{ft:'lowpass',f:260+Math.random()*320});k.n('sine',95+Math.random()*50,i*.13,.12,.3,{to:42})}k.z(0,1.9,.4,{ft:'lowpass',f:180,a:.2,r:.6})}],
lave:[1.7,k=>{k.z(0,1.2,.75,{f:240,to:1500,td:.25,q:.6,r:.6});k.n('sine',70,0,.6,.6,{to:34});for(let i=0;i<9;i++)k.n('sine',120+Math.random()*160,.1+i*.11,.1,.2,{to:320+Math.random()*200});k.z(.1,1.1,.2,{ft:'highpass',f:3000,r:.6})}],
pince:[.35,k=>{for(const t of[0,.12]){k.z(t,.02,.5,{f:2600,q:3});k.fm(1250,1.5,1.2,t,.05,.22)}}],
mine:[.6,k=>{k.n('sine',420,0,.09,.35,{to:150});k.n('sine',420,.13,.09,.3,{to:170});k.n('sine',640,.25,.07,.25,{to:260});k.fm(1900,1.4,1,.3,.12,.1)}],
bubble:[.9,k=>{for(let i=0;i<6;i++)k.n('sine',300+i*120,i*.055,.12,.24,{to:620+i*170});k.fm(mid(86),2,.5,.32,.5,.14)}],
horn:[1.3,k=>{for(const m of[50,57,62,66]){k.n('sawtooth',mid(m),0,.9,.18,{lp:900,lt:2600,ld:.15,vib:14,r:.25});k.n('sawtooth',mid(m),0,.9,.12,{det:13,lp:1300,r:.25})}k.z(0,.8,.25,{ft:'lowpass',f:260,r:.4});k.n('sine',80,0,.8,.5,{to:34})}],
hit:[1.25,k=>{k.z(0,.18,.8,{f:900,q:.6});k.n('square',900,0,1.0,.15,{to:130,lp:2600,vib:260,vf:11,r:.2});k.n('triangle',1350,0,1.0,.2,{to:190,vib:260,vf:11,r:.2});k.n('sine',150,0,.2,.7,{to:45})}],
bump:[.45,k=>{k.n('sine',165,0,.16,.8,{to:48});k.z(0,.09,.6,{f:1300,q:.7});k.fm(310,2.4,2.2,0,.22,.2);k.fm(522,1.7,1.6,.01,.18,.11)}],
land:[.5,k=>{k.n('sine',120,0,.2,.9,{to:40});k.z(0,.22,.45,{ft:'lowpass',f:900});k.n('sine',210,.09,.13,.22,{to:330})}],
jump:[.8,k=>{k.n('sine',190,0,.3,.32,{to:760});k.n('triangle',285,0,.3,.16,{to:1140});k.z(0,.6,.42,{f:600,to:2400,q:.8})}],
sail:[.7,k=>{k.z(0,.07,.8,{f:700,q:.6});k.z(.07,.09,.6,{f:1100,q:.6});k.z(.15,.4,.35,{f:1500,to:500,q:.6});k.n('sine',95,0,.15,.6,{to:50})}],
hop:[.2,k=>{k.n('sine',230,0,.1,.38,{to:430});k.n('triangle',460,0,.08,.1,{to:820})}],
trick:[.7,k=>{[74,78,81,86,90].forEach((m,i)=>{k.fm(mid(m),2,.9,i*.045,.16,.15);k.n('square',mid(m),i*.045,.08,.05,{lp:4000})});k.z(.05,.4,.22,{ft:'highpass',f:5000})}],
lv1:[.45,k=>{k.n('sawtooth',mid(72),0,.2,.12,{to:mid(79),td:.08,lp:4000});k.z(0,.2,.3,{ft:'highpass',f:4500})}],
lv2:[.5,k=>{k.n('sawtooth',mid(76),0,.24,.13,{to:mid(83),td:.08,lp:5000});k.fm(mid(88),2,1,.03,.26,.1);k.z(0,.24,.34,{ft:'highpass',f:4500})}],
lv3:[.6,k=>{k.n('sawtooth',mid(79),0,.3,.14,{to:mid(91),td:.1,lp:6500});k.fm(mid(95),2,1.2,.04,.34,.13);k.z(0,.3,.4,{ft:'highpass',f:4000})}],
lap:[1.5,k=>{[[67,0],[71,.1],[74,.2],[79,.3],[78,.44],[79,.55]].forEach(([m,t],i)=>{for(const q of[0,-5])k.n('sawtooth',mid(m+q),t,i>4?.6:.11,.13,{lp:4500,lt:1800,r:i>4?.4:.05,vib:i>4?18:0});k.fm(mid(m+12),2,.7,t,i>4?.6:.14,.09)});k.z(.55,.7,.18,{ft:'highpass',f:6000})}],
last:[2.0,k=>{for(let r=0;r<2;r++)[[74,0],[74,.09],[79,.18],[83,.3]].forEach(([m,t])=>{k.n('sawtooth',mid(m+r*2),t+r*.44,.1,.17,{lp:5000});k.n('square',mid(m+r*2-12),t+r*.44,.1,.09,{lp:3000});k.fm(mid(m+r*2+12),2,.7,t+r*.44,.14,.09)});for(const m of[69,74,78,81,86])k.n('sawtooth',mid(m),.92,.6,.1,{lp:6000,lt:1500,r:.4,vib:20});k.z(.92,.8,.25,{ft:'highpass',f:6000})}],
up:[.35,k=>{k.fm(mid(79),1,.5,0,.1,.2);k.fm(mid(86),1,.5,.07,.2,.22)}],down:[.4,k=>{k.fm(mid(70),1,.6,0,.1,.18);k.fm(mid(63),1,.6,.08,.24,.2)}],
move:[.09,k=>{k.fm(mid(86),1.5,.5,0,.05,.22)}],click:[.22,k=>{k.fm(mid(81),2,.7,0,.06,.22);k.fm(mid(88),2,.6,.045,.12,.2)}],back:[.22,k=>{k.fm(mid(81),2,.6,0,.06,.2);k.fm(mid(74),2,.6,.045,.12,.18)}],
buy:[1.2,k=>{k.z(0,.05,.4,{f:3000,q:2});k.fm(2100,1.41,1.4,.05,.5,.18);k.fm(2800,1.41,1.2,.06,.6,.14);[79,83,86,91,95].forEach((m,i)=>k.fm(mid(m),2,.7,.14+i*.06,i>3?.6:.14,.14))}],
win:[4.4,k=>{const B=(m,t,d,v=.13)=>{k.n('sawtooth',mid(m),t,d,v,{lp:1400,lt:4200,ld:.06,r:.12,vib:d>.4?16:0});k.n('sawtooth',mid(m),t,d,v*.7,{det:11,lp:3000,r:.12})};[[74,0,.14],[74,.16,.14],[74,.32,.14],[79,.48,.4],[76,.94,.14],[79,1.1,.14],[83,1.26,.5],[81,1.82,.14],[83,1.98,.14],[86,2.14,1.5]].forEach(([m,t,d])=>{B(m,t,d);B(m-5,t,d,.09);B(m-9,t,d,.08);k.fm(mid(m+12),2,.6,t,d+.1,.08)});[[43,0],[43,.48],[48,.94],[50,1.26],[50,1.82],[43,2.14]].forEach(([m,t])=>k.n('triangle',mid(m),t,.4,.42,{r:.15}));for(const t of[0,.48,1.26,2.14])k.z(t,.9,.2,{ft:'highpass',f:6000});for(let i=0;i<16;i++)k.fm(mid(91+[0,4,7,12][i%4]),2,.5,2.3+i*.08,.2,.05)}],
lose:[2.6,k=>{[[69,0,.3],[67,.34,.3],[64,.68,.3],[62,1.02,1.1]].forEach(([m,t,d])=>{k.n('sawtooth',mid(m),t,d,.13,{lp:1500,vib:d>.5?22:0,r:.2});k.n('sawtooth',mid(m-8),t,d,.09,{lp:1200,r:.2});k.n('triangle',mid(m-24),t,d,.3)})}],
cheer:[2.6,k=>{for(let i=0;i<20;i++){const f=500+Math.random()*900,t=Math.random()*.5;k.z(t,1.2+Math.random()*.7,.13,{f,to:f*(1.1+Math.random()*.5),q:7,a:.15,r:.8})}k.z(0,1.9,.3,{f:1500,q:.5,a:.25,r:.9});for(let i=0;i<5;i++)k.n('sine',1500+Math.random()*700,.2+Math.random()*.9,.22,.035,{to:2600})}]};
/* petites voix des pilotes : cri synthétisé par formants, un timbre par personnage */
const VOX=[{f:130,k:[.75],g:.5},{f:520,k:[1.35]},{f:700,k:[1.6],w:1},{f:400,k:[1.2]},{f:105,k:[.7],g:.8},{f:300,k:[1],r:1}];
function voice(k,i,m){const V=VOX[i],d={joie:.42,aie:.55,gagne:.95}[m],A={joie:[[1,0],[1.7,.12],[1.45,.4]],aie:[[1.6,0],[1.75,.06],[.8,.5]],gagne:[[1,0],[1.6,.16],[1.25,.34],[2,.55],[1.8,.9]]}[m];
 if(V.r){[0,4,7,m==='aie'?-5:12].forEach((n,j)=>k.n('square',V.f*2**((m==='aie'?-n:n)/12)*2,j*.075,.07,.14,{lp:3000}));return}
 if(V.w){for(let j=0;j<(m==='gagne'?4:2);j++)k.n('sine',V.f*2.4*(m==='aie'?1.2:1),j*.13,.1,.3,{to:V.f*(m==='aie'?1.4:4.2)});return}
 const x=k.x,o=x.createOscillator(),o2=x.createOscillator(),g=x.createGain(),F=m==='aie'?[[650,1080,2500],[420,800,2300]]:[[330,2100,2900],[760,1250,2600]];o.type='sawtooth';o2.type='sawtooth';o2.detune.value=14;for(const q of[o,o2]){A.forEach(([r,t],j)=>j?q.frequency.linearRampToValueAtTime(V.f*r,t*d/.55):q.frequency.setValueAtTime(V.f*r,0));q.connect(g);q.start();q.stop(d+.1)}g.gain.setValueAtTime(0,0);g.gain.linearRampToValueAtTime(.5,.03);g.gain.setValueAtTime(.5,d*.7);g.gain.linearRampToValueAtTime(0,d);
 if(V.g){const l=x.createOscillator(),lg=x.createGain();l.type='sawtooth';l.frequency.value=31;lg.gain.value=V.g*.4;l.connect(lg);lg.connect(g.gain);l.start();l.stop(d);k.z(0,d*.8,V.g*.35,{f:420,q:.8})}
 for(let j=0;j<3;j++){const b=x.createBiquadFilter(),a=x.createGain();b.type='bandpass';b.Q.value=7;b.frequency.setValueAtTime(F[0][j]*V.k[0],0);b.frequency.linearRampToValueAtTime(F[1][j]*V.k[0],d*.45);a.gain.value=[1.5,.9,.4][j];g.connect(b);b.connect(a);a.connect(k.out)}}
/* boucles : moteurs, dérapage, vent, foule */
const PIF=PI*2,LOOPS={vent:t=>0,crisse:t=>0};
function engBuf(x,kind){const sr=x.sampleRate,D=1.5,n=ceil(sr*D),f0=round$(60*D)/D,a=new Float32Array(n);let l=0,l2=0,hp=0;
 for(let i=0;i<n;i++){const t=i/sr,p=t*f0,nz=Math.random()*2-1;let v=0;const pul=(ph,dec)=>{const u=ph-floor(ph);return Math.exp(-u*dec)*sin(PIF*u*3.1)+.6*Math.exp(-u*dec*1.7)*sin(PIF*u*7.3)};
  if(kind==='kart')v=pul(p*2,5)*.9+pul(p*2+.5,7)*.35+nz*.05;
  else if(kind==='v8')v=pul(p,6)+pul(p+.21,6)*.8+pul(p+.5,6)*.95+pul(p+.77,6)*.7+nz*.07;
  else if(kind==='rallye')v=pul(p*2,6)*.8+pul(p*2+.27,7)*.6+pul(p*4,9)*.2+nz*.08;
  else if(kind==='f1')v=.5*sin(PIF*p*4)+.4*sin(PIF*p*8+.6)+.32*sin(PIF*p*12)+.22*sin(PIF*p*16+1)+.14*sin(PIF*p*24)+.12*pul(p*4,4)+nz*.05;
  else if(kind==='fusee'){l+=(nz-l)*.18;v=l*2.4*(1+.35*sin(PIF*p*.5))+.3*sin(PIF*p*1)+.2*pul(p*2,3)}
  else if(kind==='ovni')v=.6*sin(PIF*p*3+3*sin(PIF*t*6))+.35*sin(PIF*p*6+2*sin(PIF*t*4))+.2*sin(PIF*p*1.5);
  else if(kind==='abeille'){const u=p*3,w=u*(1+0)+.12*sin(PIF*t*12);v=((w-floor(w))*2-1)*.5+(((u*1.0+.3*sin(PIF*t*4))%1)*2-1)*.35}
  else if(kind==='guitare'){for(const[r,g]of[[2,.8],[3,.7],[4,.6]])v+=g*sin(PIF*p*r);v=tanh(v*5)*.55+tanh(sin(PIF*p*2)*9)*.12}
  else if(kind==='bulles')v=pul(p*2,6)*.5+.55*sin(PIF*(p*4+.8*sin(PIF*t*(4/D*1.5))))*max(0,sin(PIF*t*8/D))**2+nz*.03;
  else if(kind==='burger'){l+=(nz-l)*.6;v=pul(p,4)*1.1+(nz-l)*.22*(Math.random()<.35?1.6:.4)}
  l2+=(v-l2)*.55;hp+=(l2-hp)*.004;a[i]=tanh((l2-hp)*1.5)*.7}
 const b=x.createBuffer(1,n,sr);b.getChannelData(0).set(a);let e=0;for(let i=0;i<n;i+=2)e+=a[i]*a[i];e=.24/Math.sqrt(e*2/n);for(let i=0;i<n;i++)a[i]*=e;b.getChannelData(0).set(a);const m=ceil(sr*.02);for(let i=0;i<m;i++){const u=i/m;b.getChannelData(0)[n-m+i]=a[n-m+i]*(1-u)+a[i]*u*0+a[0]*u}return b}
const round$=Math.round,ENG={kart:'kart',rallye:'rallye',buggy:'rallye',retro:'v8',bolide:'f1',fusee:'fusee',requin:'v8',baignoire:'bulles',burger:'burger',abeille:'abeille',guitare:'guitare',soucoupe:'ovni'},engC={};
const eng=k=>engC[k]||(engC[k]=engBuf(ac,k));
let sfxP;function loadSfx(){if(sfxP||!OAC)return sfxP;return sfxP=(async()=>{try{for(const k in REC)SFX[k]=await render(...REC[k]);for(let i=0;i<6;i++)for(const m of['joie','aie','gagne'])SFX['v'+i+m]=await render(m==='gagne'?1.1:.7,k=>voice(k,i,m))}catch(e){}})()}
let rumble=()=>{};
function play(n,v=1,rate=1,pan=0,wetK=.25){if(arguments.length<4)rumble(n);const b=SFX[n];if(!ac||!b||mute||ac.state!=='running')return;const s=ac.createBufferSource(),g=ac.createGain();s.buffer=b;s.playbackRate.value=rate;g.gain.value=v;s.connect(g);let o=g;if(pan&&ac.createStereoPanner){const p=ac.createStereoPanner();p.pan.value=clamp(pan,-1,1);g.connect(p);o=p}o.connect(be);if(wetK){const w=ac.createGain();w.gain.value=wetK;o.connect(w);w.connect(rv)}s.start();return s}
const pick$=a=>a[floor(Math.random()*a.length)];let vT=0;const speak=(m,c=me,v=.75)=>{return;if(!ac||ac.currentTime-vT<.7&&m!=='gagne')return;vT=ac.currentTime;play('v'+VX[c.ch0]+m,v,pick$(PIT))};
/* son placé dans l'espace par rapport au joueur */
function playAt(n,x,z,v=1){const d=hypot(x-me.x,z-me.z);if(d>70)return;const a=wrap(atan2(x-me.x,z-me.z)-me.a);play(n,v/(1+d*.09),1,-sin(a)*min(1,d/12))}
const loopN=(b,o)=>{const s=ac.createBufferSource(),g=ac.createGain(),p=ac.createStereoPanner?ac.createStereoPanner():null;s.buffer=b;s.loop=true;g.gain.value=0;s.connect(g);if(p){g.connect(p);p.connect(o)}else g.connect(o);s.start();return{s,g,p}};
let E1=null,E2=[],Lp={},kE='';
function sound(){if(ac){if(ac.state!=='running')ac.resume();return}try{ac=new(window.AudioContext||window.webkitAudioContext)()}catch(e){return}
 const cmp=ac.createDynamicsCompressor();cmp.threshold.value=-14;cmp.ratio.value=5;cmp.attack.value=.004;cmp.release.value=.18;bus=ac.createGain();bus.gain.value=.9;bus.connect(cmp);cmp.connect(ac.destination);lpM=ac.createBiquadFilter();lpM.type='lowpass';lpM.frequency.value=18000;lpM.connect(bus);bm=ac.createGain();bm.gain.value=0;bm.connect(lpM);be=ac.createGain();be.connect(lpM);
 rv=ac.createGain();const cv=ac.createConvolver();cv.buffer=verb(ac,1.3);rv.gain.value=.5;rv.connect(cv);cv.connect(lpM);loadSfx();
 const nz=bufOf(ac,2,()=>Math.random()*2-1),fl=(t,f,q)=>{const l=ac.createBiquadFilter();l.type=t;l.frequency.value=f;l.Q.value=q;return l},mk=(...F)=>{const s=ac.createBufferSource(),g=ac.createGain();s.buffer=nz;s.loop=true;let o=s;for(const f of F){o.connect(f);o=f}g.gain.value=0;o.connect(g);g.connect(be);s.start();return{s,g,f:F[0]}};
 Lp.vent=mk(fl('bandpass',700,.5));Lp.gomme=mk(fl('bandpass',1150,7));Lp.gomme2=mk(fl('bandpass',2300,9));Lp.feu=mk(fl('highpass',4200,.6));Lp.foule=mk(fl('bandpass',900,.7));Lp.piste=mk(fl('lowpass',420,.7))}
/* moteurs, vent, pneus, foule : mis à jour à chaque image */
function engine(){if(!ac||ac.state!=='running')return;const t=ac.currentTime,S=(p,v,k=.05)=>p.setTargetAtTime(v,t,k),on=!mute&&!paused&&!document.hidden&&(state==='race'||state==='grid'||state==='end'),v=me.v;
 S(be.gain,(paused?.5:1)*(save.vf/8)**1.5,.05);const k=ENG[me.eq.v]||'kart';if(!E1||kE!==k){if(E1){E1.s.stop();E1.g.disconnect()}kE=k;E1=loopN(eng(k),be)}
 const G=[0,13,23,33,43,99],i=G.findIndex((x,j)=>v<G[j+1]),r=state==='grid'?(key.b?.75:.16)+.05*sin(t*22):(v-G[i])/(min(G[i+1],62)-G[i]);S(E1.s.playbackRate,(.62+r*.72+i*.17+(me.boost>0?.22:0))*(me.air?1.12:1),.045);S(E1.g.gain,on?(state==='end'?.07:.15+r*.06):0,.07);
 const near2=on?cars.filter(c=>c!==me).map(c=>[c,hypot(c.x-me.x,c.z-me.z)]).sort((a,b)=>a[1]-b[1]).slice(0,2):[];for(let j=0;j<2;j++){let e=E2[j];const n=near2[j];if(!n){if(e)S(e.g.gain,0);continue}const[c,d]=n,kk=ENG[c.eq.v]||'kart';if(!e||e.k!==kk){if(e){e.s.stop();e.g.disconnect()}e=E2[j]=loopN(eng(kk),be);e.k=kk}const a=wrap(atan2(c.x-me.x,c.z-me.z)-me.a),rel=((c.vx-me.vx)*(c.x-me.x)+(c.vz-me.vz)*(c.z-me.z))/max(1,d);S(e.g.gain,.2/(1+d*d*.018),.08);if(e.p)S(e.p.pan,clamp(-sin(a)*min(1,d/5),-.9,.9),.08);S(e.s.playbackRate,(.7+c.v*.021)*clamp(1-rel/110,.7,1.35),.07)}
 const sk=on&&!me.air&&!me.loop?clamp(abs(me.slip)*2.2+(me.dr?.55:0)+(me.brk&&v>12?.5:0),0,1)*ss(6,18,v):0;S(Lp.gomme.g.gain,sk*.32,.04);S(Lp.gomme2.g.gain,sk*.12,.04);S(Lp.gomme.f.frequency,980+v*7+sin(t*31)*40,.04);const lv=me.dr?lvl(me.ch):0;S(Lp.feu.g.gain,on&&lv?.035+.03*lv+.02*Math.random():0,.03);
 S(Lp.vent.g.gain,on?ss(14,58,v)*.15+(me.air?.13:0):0,.12);S(Lp.vent.f.frequency,420+v*17,.1);S(Lp.piste.g.gain,on&&!me.air?ss(3,40,v)*(abs(me.o)>8.2?.5:.16):0,.06);
 const dS=min(mod(me.s,L),L-mod(me.s,L));S(Lp.foule.g.gain,!mute&&!paused&&M&&(state==='home'||state==='shop')?.028:on?.2*ss(130,10,dS)*(.75+.25*sin(t*2.7)):0,.2);S(Lp.foule.f.frequency,820+260*sin(t*1.7),.2);
 const tun=on&&(inTun(me.s,0)||FT.decks.some(d=>d.glass&&dkS(me.s)>.5));S(rv.gain,tun?1.7:.5,.2);S(lpM.frequency,wet?900:18000,.12)}
/* événements sonores déduits de l'état du jeu */
let pv$={p:0,rl:0,air:0,wing:0,tk:0};function events(){if(!ac||state!=='race'){pv$.p=0;return}const o=order().indexOf(me)+1,t=ac.currentTime;if(pv$.p&&o!==pv$.p&&t-pv$.t>.8&&time>4){play(o<pv$.p?'up':'down',.5);pv$.t=t;if(o===1)speak('joie')}else if(!pv$.p)pv$.t=t;pv$.p=o;
 if(me.rl>0){if(t-pv$.tk>.075){pv$.tk=t;play('tick',.34,1+(t*7%1)*.35,0,0)}}else if(pv$.rl>0&&me.it)play('got',.6);pv$.rl=me.rl;const w=me.wg>.3&&me.air;if(w&&!pv$.wing)play('sail',.6);pv$.wing=w}
const whoosh=()=>play('boost',.75),ding=()=>play('coin',.42,pick$(PIT)),thud=J=>play(J>3.5?'land':'bump',min(.9,.3+J*.12),pick$(PIT));
/* ---------- Musique : cinq morceaux originaux, orchestrés et rendus en mémoire ---------- */
const _=null,SCO={
neige:{r:2,b:156,sc:[0,2,4,5,7,9,11],sw:.12,st:'brass',m:[[4,_,5,4,2,_,4,_],[5,_,7,5,3,_,5,_],[6,_,8,6,4,6,8,_],[9,8,7,_,4,_,_,_],[7,_,7,6,5,_,4,_],[3,4,5,_,8,_,7,5],[6,_,4,_,6,7,8,6],[7,_,_,4,7,_,_,_],[9,_,9,8,7,_,5,7],[8,_,7,5,_,3,5,_],[6,8,_,6,4,_,6,8],[11,_,9,_,7,_,_,_],[5,7,9,_,7,9,11,_],[10,_,8,_,5,_,8,_],[8,7,6,_,4,6,8,_],[7,_,4,_,0,_,_,_]],c:[0,3,4,0,5,1,4,0,0,3,4,0,5,3,4,0]},
lagon:{r:5,b:134,sc:[0,2,4,5,7,9,11],sw:0,st:'pan',m:[[2,_,4,_,_,5,_,4],[2,_,1,_,2,_,_,_],[3,_,5,_,_,6,_,5],[4,_,_,_,_,_,4,5],[6,_,6,5,_,4,_,2],[3,_,4,_,5,_,_,_],[4,3,2,_,1,_,2,_],[0,_,_,_,_,_,_,_],[7,_,_,7,_,6,_,5],[6,_,_,6,_,5,_,4],[5,_,_,5,_,4,_,2],[4,_,_,_,_,5,6,_],[7,_,_,8,_,7,_,6],[5,_,6,_,7,_,_,_],[4,_,5,_,4,_,3,_],[2,_,1,_,0,_,_,_]],c:[0,5,3,4,5,3,4,0,3,2,1,4,3,3,4,0]},
canyon:{r:-3,b:146,sc:[0,2,4,5,7,9,10],sw:.08,st:'twang',m:[[0,_,0,2,4,_,4,5],[6,_,4,_,2,_,0,_],[3,_,3,4,5,_,7,_],[4,_,_,_,_,_,2,3],[4,_,4,5,6,_,7,6],[4,_,2,_,4,_,_,_],[3,2,0,_,-1,_,1,_],[0,_,_,_,_,_,_,_],[7,_,7,_,6,_,4,_],[5,_,5,_,4,_,3,_],[4,_,6,_,8,_,7,_],[6,_,_,_,4,5,6,_],[7,_,9,_,8,_,7,_],[6,_,7,_,6,_,4,_],[3,_,4,_,3,2,0,_],[0,_,_,0,_,0,_,_]],c:[0,0,3,0,0,6,6,0,6,3,0,4,6,3,6,0]},
volcan:{r:-8,b:170,sc:[0,2,3,5,7,8,11],sw:0,st:'orgue',m:[[0,_,2,_,4,_,2,_],[5,_,4,_,2,_,_,_],[6,_,6,7,6,_,4,_],[4,_,_,_,_,_,_,_],[0,_,2,_,4,_,7,_],[9,_,8,_,7,_,5,_],[6,_,5,_,4,_,1,_],[0,_,_,_,_,_,_,_],[7,7,_,7,6,_,7,_],[9,_,7,_,5,_,_,_],[8,8,_,8,7,_,6,_],[6,_,_,_,4,_,6,_],[7,7,_,9,11,_,9,_],[10,_,9,_,8,_,7,_],[6,_,8,_,6,_,4,_],[7,_,_,_,_,_,_,_]],c:[0,3,4,4,0,5,4,0,0,3,1,4,0,3,4,0]},
ruines:{r:0,b:148,sc:[0,2,3,5,7,9,10],sw:.06,st:'brass',m:[[0,_,2,4,_,4,3,2],[4,_,_,_,6,_,4,_],[7,_,6,4,_,4,3,2],[1,_,_,_,_,_,_,_],[0,_,2,4,_,4,3,2],[4,_,6,_,8,_,7,_],[9,_,8,7,_,6,4,_],[7,_,_,_,_,_,_,_],[9,_,9,8,7,_,9,_],[8,_,6,_,4,_,_,_],[8,_,8,7,6,_,8,_],[7,_,4,_,2,_,_,_],[5,_,6,7,_,9,7,_],[6,_,4,_,6,_,8,_],[7,_,6,_,4,_,3,1],[0,_,_,_,_,_,_,_]],c:[0,0,3,6,0,2,3,0,5,2,6,0,3,2,4,0]},
neon:{r:-3,b:140,sc:[0,2,3,5,7,8,10],sw:0,st:'neon',m:[[7,_,4,_,5,_,4,2],[4,_,_,2,_,_,0,_],[7,_,4,_,5,_,7,9],[8,_,_,7,_,_,_,_],[7,_,4,_,5,_,4,2],[4,_,_,2,_,_,4,_],[5,_,4,_,3,_,1,_],[0,_,_,_,_,_,_,_],[9,_,_,9,8,_,7,_],[9,_,11,_,9,_,_,_],[8,_,_,8,7,_,5,_],[7,_,_,_,_,5,6,_],[7,_,_,7,5,_,4,_],[5,_,7,_,9,_,_,_],[8,_,7,_,6,_,4,_],[7,_,_,_,_,_,_,_]],c:[0,0,5,6,0,0,3,4,5,5,6,4,3,5,6,4]},
menu:{r:-5,b:112,sc:[0,2,4,5,7,9,11],sw:.16,st:'cloche',m:[[4,_,_,2,_,_,4,_],[5,_,4,_,_,_,_,_],[3,_,_,1,_,_,3,_],[4,_,2,_,_,_,_,_],[4,_,_,6,_,_,7,_],[5,_,4,_,3,_,_,_],[2,_,3,_,4,_,1,_],[0,_,_,_,_,_,_,_]],c:[0,5,1,4,0,3,4,0]}};
let ir$;async function chunks(n,f,len,sr,step){const N=ceil(len*sr),A=[new Float32Array(N),new Float32Array(N)];for(let q=0;q<n;q++){const b=await render(step+2.2,k=>f(k,q),sr,2),o=round$(q*step*sr);for(let c=0;c<2;c++){const s=b.getChannelData(c),d=A[c];for(let i=0;i<s.length;i++)d[(o+i)%N]+=s[i]}await new Promise(r=>setTimeout(r,8))}let m=0;for(const d of A)for(let i=0;i<N;i+=3)m+=d[i]*d[i];const g=.2/Math.sqrt(m*3/(2*N)||1),o=new OAC(2,1,sr).createBuffer(2,N,sr);for(let c=0;c<2;c++){const s=A[c],d=o.getChannelData(c);for(let i=0;i<N;i++)d[i]=tanh(s[i]*g*1.1)*.95}return o}
function track(id){if(TRK[id]||!OAC)return TRK[id];const Q=SCO[id]||SCO[(MAPS.find(m=>m.id===id)||{}).b],e=60/Q.b/2,B=Q.m.length,R=2,len=B*R*8*e,sr=ECO?16000:32000;for(const k in TRK)if(k!=='menu'&&k!==id)delete TRK[k];
 return TRK[id]=chunks(B*R/2,(k,Z)=>{const x=k.x,mst=x.createGain();mst.gain.value=.5;mst.connect(x.destination);const cv=x.createConvolver(),rs=x.createGain();cv.buffer=ir$&&ir$.sampleRate===x.sampleRate?ir$:(ir$=verb(x,1.4));rs.gain.value=.5;rs.connect(cv);cv.connect(mst);
  const ch=(p,v,w)=>{const g=x.createGain();g.gain.value=v;const q=x.createStereoPanner?x.createStereoPanner():x.createGain();if(q.pan)q.pan.value=p;g.connect(q);q.connect(mst);const s=x.createGain();s.gain.value=w;q.connect(s);s.connect(rs);return g},ld=ch(-.08,.95,.35),hm=ch(.3,.6,.4),ba=ch(0,.9,.03),cl=ch(-.38,.55,.3),cr=ch(.38,.55,.3),dr=ch(0,.95,.12),ht=ch(.24,.7,.08),sh=ch(-.3,.6,.15);
  const hz=(d,o=0)=>261.63*2**((Q.r+Q.sc[((d%7)+7)%7]+12*floor(d/7)+12*o)/12),T=i=>(i-Z*16)*e+(i%2?Q.sw*e:0);
  const lead=(f,t,d,v,o,alt)=>{const s=Q.st;
   if(s==='brass'){if(alt){k.n('square',f,t,d,.13*v,{lp:3600,vib:d>.3?12:0,o});k.fm(f,2,.8,t,d,.12*v,{o})}else for(const q of[-8,0,9])k.n('sawtooth',f,t,d,.12*v,{det:q,lp:900,lt:4300,ld:.05,a:.014,r:.05,vib:d>.3?14:0,o})}
   else if(s==='pan'){if(alt)for(const q of[-6,6])k.n('sawtooth',f,t,d,.10*v,{det:q,lp:2600,a:.02,vib:16,o});else{k.fm(f,2,1.5,t,.34,.34*v,{k:.02,id:.35,o});k.fm(f*2,1.5,.8,t,.16,.10*v,{o})}}
   else if(s==='twang'){if(alt){k.n('sawtooth',f,t,d,.13*v,{lp:2600,vib:18,a:.02,o});k.n('square',f*2,t,d,.03*v,{lp:3500,o})}else{k.n('sawtooth',f*.992,t,.42,.22*v,{to:f,td:.03,lp:5200,lt:700,ld:.3,q:3,o});k.n('square',f,t,.3,.07*v,{lp:3000,lt:600,o})}}
   else if(s==='neon'){if(alt)for(const q of[-10,0,10])k.n('sawtooth',f,t,d,.075*v,{det:q,lp:2200,lt:5200,ld:.2,a:.02,vib:10,o});else{for(const q of[-7,7])k.n('square',f,t,min(d,.32),.075*v,{det:q,lp:5200,lt:1400,ld:.18,o});k.fm(f*2,1,1.2,t,.25,.08*v,{o})}}
   else if(s==='orgue'){const h=alt?[[.5,.12],[1,.12],[2,.08],[4,.05]]:[[1,.13],[2,.10],[3,.06],[4,.05]];for(const[q,g]of h)k.n('sine',f*q,t,d,g*v*1.4,{vib:14,vf:6.6,o});k.n('sawtooth',f,t,d,.09*v,{lp:3800,det:alt?-7:7,o})}
   else{k.fm(f,3.5,.8,t,.5,.22*v,{o});k.fm(f,1,.8,t,.55,.22*v,{o})}};
  const kick=t=>{k.n('sine',165,t,.17,.95,{to:44,o:dr});k.z(t,.012,.4,{f:3200,o:dr})},snare=(t,v=1)=>{k.z(t,.13,.55*v,{f:2100,q:.5,o:dr});k.z(t,.08,.28*v,{ft:'highpass',f:5200,o:dr});k.n('triangle',215,t,.09,.4*v,{to:165,o:dr})},hat=(t,o$)=>k.z(t,o$?.16:.028,o$?.17:.2,{ft:'highpass',f:7800,o:ht}),crash=t=>k.z(t,1.3,.26,{ft:'highpass',f:4800,r:1.1,o:ht}),conga=(t,f)=>{k.n('sine',f*1.25,t,.13,.42,{to:f,td:.03,o:sh});k.z(t,.012,.16,{f:2400,o:sh})},shk=(t,v)=>k.z(t,.04,.17*v,{ft:'highpass',f:6200,a:.012,o:sh});
  for(let y=Z*2;y<Z*2+2;y++){const r=floor(y/B),b=y%B,c=Q.c[b],i0=y*8,alt=(b>=B/2)!==(r===1&&b<B/2);if(b%8===0)crash(T(i0));
   for(let i=0;i<8;i++){const t=T(i0+i),n=Q.m[b][i];if(n!==_){let l=1;while(i+l<8&&Q.m[b][i+l]===_&&l<4)l++;const d=l*e*.9,O=Q.st==='orgue'||Q.st==='twang'?1:0;lead(hz(n,O),t,d,1,ld,alt);if(r||alt)lead(hz(n+2,O),t,d,.55,hm,alt)}
    // basse
    const pt=Q.st==='pan'?[c,_,_,c+4,_,c,c+4,_]:Q.st==='orgue'?[c,c,c+7,c,c,c+7,c,c+4]:[c,_,c+7,c,_,c+4,c+7,c+4],bd=pt[i];if(bd!==_){const f=hz(bd,-2);k.n('sawtooth',f,t,e*.85,.36,{lp:1500,lt:260,ld:.12,q:2.2,o:ba});k.n('sine',f,t,e*.9,.42,{o:ba})}
    // accords
    const on=Q.st==='pan'?[2,3,6]:Q.st==='cloche'?[1,4,7]:[1,3,5,7];if(on.includes(i))for(const[q,o]of[[0,cl],[2,cr],[4,cl],[6,cr]]){const f=hz(c+q);if(Q.st==='brass'||Q.st==='orgue')k.n('sawtooth',f,t,e*.5,.10,{lp:2600,lt:900,o});else if(Q.st==='twang')k.n('square',f,t,e*.32,.075,{lp:2600,lt:700,o});else k.fm(f,1,.9,t,e*1.1,.15,{o})}
    if(i===0&&Q.st!=='twang')for(const q of[0,2,4])k.n('sawtooth',hz(c+q),t,e*7.6,.025,{lp:1400,a:.18,r:.3,det:q*4-4,o:q%4?cl:cr});
    // batterie
    const F=b%8===7&&i>3;if(Q.st==='pan'){if(i===0||i===3||i===4&&b%2)kick(t);if(i===2||i===6)snare(t,.6);conga(t,[210,_,300,210,_,300,250,300][i]||0||230);shk(t,i%2?1:.55)}
    else if(Q.st==='orgue'){if(i%2===0||b%4===3&&i===7)kick(t);if(i===2||i===6)snare(t);hat(t,i%2)}
    else{if(i===0||i===3&&b%2||i===4||i===5&&Q.st==='brass'&&b%2)kick(t);if(i===2||i===6)snare(t,Q.st==='cloche'?.6:1);hat(t,i===7);if(i%2)hat(t+e*.5,0)}
    if(F){snare(t,.55);snare(t+e*.5,.45)}
    if(Q.st==='brass'&&r&&i%2===0)k.fm(hz(c+[0,2,4,7][i/2],1),3,.6,t,.3,.07,{o:sh});}}},len,sr,16*e).then(b=>TRK[id]=b).catch(()=>TRK[id]=null)}
let mu=null,muK='';function music(){if(!ac||!M||ac.state!=='running')return;const t=ac.currentTime,menu=state==='home'||state==='shop'||state==='end',k=menu?'menu':M.id,b=track(k),run=!(state==='grid');bm.gain.setTargetAtTime((mute||document.hidden||!run?0:paused?.12:state==='end'&&!endM?0:menu?.34:.4)*(save.vm/7)**1.5,t,.08);
 if(muK!==k||!mu){if(b&&!b.then&&run){if(mu)try{mu.stop()}catch(e){}mu=ac.createBufferSource();mu.buffer=b;mu.loop=true;mu.connect(bm);mu.start(t+.02);muK=k}else if(mu&&muK!==k){try{mu.stop(t+.3)}catch(e){}mu=null;muK=''}}
 if(mu)mu.playbackRate.setTargetAtTime(state==='race'&&me.lap>=LAPS?1.1:1,t,.2)}
let endM=true;
