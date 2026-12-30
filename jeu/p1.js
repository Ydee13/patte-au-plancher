/* ---------- Circuits et ambiances ---------- */
const N=1200,W=8.5,RW=33,CX=258,CZ=15,TH=i=>`cartes/v_${i}.webp`;
const GR='float n0=n3(p*.05)*.6+n3(p*.21)*.4;';
const MAPS=[
{id:'neige',js:1,tx:{g:'snow',r:'grey',gs:7,rs:13,gt:[1.62,1.66,1.74],rt:[1.0,1.02,1.12],lo:.72,st:[.5,.72],road:[1.25,1.42,1.68],mt:'grey'},lp:['#eaf4ff','#8fc7ff','#ff3fa4','#2f6bff','#ffffff','#ff2f8e','#27b8ff','#9a4dff'],n:'Forêt blanche',
 pts:[[0,-120],[0,20],[0,170],[45,285],[150,325],[238,262],[232,150],[285,65],[385,75],[430,170],[455,290],[550,330],[625,250],[625,110],[615,-40],[600,-190],[505,-275],[390,-225],[290,-150],[190,-190],[120,-285],[25,-245]],
 f:{loops:[{s:232,H:29,d:1,A:64,E:62}],jumps:[{s:1650,h:3.4}],bobs:[[500,1390],[2290,2600]],tuns:[[2010,2180]],decks:[]},
 ea:1,bank:1,sky:[[.62,.74,.86],[.30,.52,.80],[.05,.20,.52],[.9,.75,.5],[.95,.95,.97]],cl:.6,fog:[0xb3c3da,.0012],tt:[1.02,1.04,1.1],hemi:[0x86b2f0,0xb4c6e6,.95],sun:[0xfff0d8,6.2],ex:.72,rd:['.17,.195,.25','.95,.96,1.','.95,.96,1.'],
 road:[[176,186,212],[250,250,252],[250,250,252]],soil:[[226,230,240],[252,252,253]],dust:[[.52,.62,.82],[1.05,1.05,1.05],.9],trail:0x3c4a80,dirt:[.9,.91,.95],da:0,
 ground:(x,z,d)=>E(x,z)+lerp(-1.6,.7+fbm(x*.012,z*.012)*2+ss(45,230,d)*fbm(x*.006+4,z*.006+8)*30,ss(22,38,d)),
 mt:{h:235,b:22,y0:-16,m:(c,s)=>.45+.95*ss(.25,.75,noise(c*3.1+20,s*3.1+20)),hz:[.45,.54,.70],g:`float sn=smoothstep(.47,.63,nn.y*.96+(f0-.3)*.55+.06+smoothstep(20.,190.,p.y)*.1);
 c=mix(rk0*vec3(1.05,1.05,1.2)*(vec3(.40,.50,.72)+vec3(1.7,1.5,1.25)*l),vec3(.24,.29,.47)+vec3(1.25,.82,.52)*l,sn);`},
 tree:{f:'pine',tw:384,th:1024,q:[6,16],n:[6500,9000],r:[17,135],cl:.4,s:[.55,.6],dk:.45},rock:[0x2c2730,190,0],fl:{c:[1.6,1.25,.95],v:[0,-1.6,.5],s:.055},arch:0xf59a12,crowd:170},
{id:'lagon',js:1,tx:{g:'sand',r:'pale',b:'grass',gs:6,rs:12,gt:[1.75,1.62,1.34],rt:[1,1,1],lo:0,st:[.5,.7],road:[1.7,1.9,2.1],mt:'grass'},lp:['#19c6c0','#0f9fb8','#ffe14a','#ff6a5a','#ffffff','#ff5a6e','#ffc928','#16d0c8'],n:'Lagon tropical',
 pts:[[0,-90],[0,70],[25,210],[125,290],[255,270],[360,205],[480,215],[575,140],[570,5],[470,-60],[320,-65],[170,-75],[85,-155],[100,-270],[30,-345],[-60,-290],[-50,-190]],
 f:{loops:[{s:166,H:27,d:1,A:62,E:60}],jumps:[{s:512,h:2.8,g:24}],bobs:[],tuns:[],decks:[{c:1346,w:42,r:76,h:-13,glass:1}]},
 ea:.12,bank:.5,sky:[[.58,.78,.90],[.20,.50,.84],[.03,.19,.56],[.9,.8,.55],[1,.98,.95]],cl:.8,fog:[0xb9d3e4,.0008],tt:[1.0,1.08,1.16],hemi:[0x86c0f4,0xd8c49a,.95],sun:[0xfff2d8,6.4],ex:.74,rd:['.235,.23,.235','1.,1.,1.','1.,.82,.2'],
 road:[[176,142,98],[232,205,160],[240,218,176]],soil:[[214,184,134],[242,222,182]],dust:[[.52,.44,.33],[1.,.86,.62],.55],trail:0x6e4f2c,dirt:[.62,.47,.3],da:.9,lvl:-2.6,
 ground:(x,z,d)=>{const b=E(x,z)-6;return lerp(b,-11+fbm(x*.009+3,z*.009)*12.5,ss(26,52,d))},
 gl:GR+`float gr=smoothstep(.46,.56,n0+(n3(p*1.9)-.5)*.2)*smoothstep(-2.5,-1.2,p.y)*e*smoothstep(.7,.9,nn.y);
 vec3 gc=mix(vec3(.035,.10,.015),vec3(.22,.33,.06),n3(p*vec3(6.,2.,6.))*.65+n3(p*.35)*.45);diffuseColor.rgb=mix(diffuseColor.rgb,gc,gr*.95);diffuseColor.rgb*=mix(1.,.5,smoothstep(-1.5,-2.5,p.y)*e);`,
 sea:{f:'water',a:[.10,.52,.50],b:[.006,.10,.20]},
 mt:{h:230,b:26,y0:-46,m:(c,s)=>1.15*ss(.5,.74,noise(c*2.6+7,s*2.6+31)),hz:[.46,.62,.76],g:`float sn=smoothstep(.62,.40,nn.y*.7+m.y*.3+(f0-.5)*.4);c=mix(rk0*vec3(.85,1.15,.7),vec3(.30,.26,.21)*(.6+f0),sn*.7)*(vec3(.42,.55,.72)+vec3(1.9,1.65,1.2)*l);`},
 tree:{f:'palm',tw:512,th:768,q:[9.5,14],n:[620,900],r:[14.6,26],cl:.4,s:[.6,.5],dk:.8},rock:[0x5b4a3a,90,.5],arch:0x18a5a0,crowd:170},
{id:'canyon',js:1,tx:{g:'red',r:'cliff',gs:6,rs:17,gt:[2.3,1.75,1.3],rt:[1.85,1.55,1.35],lo:0,st:[.62,.86],road:[1.5,1.45,1.55],mt:'cliff'},lp:['#ff7a22','#e2461c','#fff0b0','#7a2be0','#ffc61f','#ffb400','#ff2d55','#a23cff'],n:'Canyon ardent',
 pts:[[0,-150],[0,0],[0,150],[50,270],[165,300],[245,215],[250,60],[255,-90],[325,-180],[430,-150],[462,-30],[455,110],[520,215],[615,165],[630,0],[615,-170],[540,-300],[390,-350],[220,-335],[75,-285]],
 f:{loops:[{s:122,H:25,d:1,A:56,E:0,join:214},{s:214,H:32,d:-1,A:0,E:52,cont:1}],jumps:[{s:812,h:3},{s:1935,h:3.2,g:32}],bobs:[[965,1330]],tuns:[[2330,2530]],decks:[]},
 ea:.8,bank:.9,sky:[[.70,.70,.68],[.28,.49,.76],[.04,.18,.50],[1,.75,.45],[1,.95,.9]],cl:.35,fog:[0xd0bfb0,.0011],tt:[1.06,1.02,1.0],hemi:[0x8fb4ea,0xc88a5c,.9],sun:[0xffe6c4,6.4],ex:.74,rd:['.19,.155,.145','1.,1.,1.','1.,.78,.15'],grid:300,
 road:[[138,74,46],[206,136,90],[196,116,72]],soil:[[178,98,58],[212,138,92]],dust:[[.45,.27,.17],[.92,.58,.36],.65],trail:0x5a2a14,dirt:[.5,.24,.12],da:.9,
 ground:(x,z,d)=>{const b=lerp(-1.6,.6+fbm(x*.02,z*.02)*2,ss(22,36,d)),c=ss(42,58,d+(noise(x*.03,z*.03)-.5)*30),H=c*(14+fbm(x*.009+2,z*.009)*56),q=H/12;return E(x,z)+b+lerp(H,(floor(q)+ss(.45,1,q-floor(q)))*12,.8)},
 gl:`float st=1.-smoothstep(.55,.86,nn.y+(n3(p*.4)-.5)*.25);float b=p.y*.55+n3(p*.06)*3.5+n3(p*.5)*.5;vec3 rk=mix(vec3(.25,.095,.055),vec3(.47,.225,.125),.5+.5*sin(b*1.7));rk=mix(rk,vec3(.66,.42,.25),smoothstep(.72,.95,sin(b*.83+1.)));rk*=.7+.5*mix(.5,n3(p*vec3(.7,2.4,.7)),smoothstep(160.,30.,length(vViewPosition)));diffuseColor.rgb=mix(diffuseColor.rgb,rk,st*e);`,
 mt:{h:190,b:16,y0:-10,ter:1,m:(c,s)=>.35+1.1*ss(.38,.66,noise(c*4.4+3,s*4.4+11)),hz:[.60,.56,.55],g:`c=rk0*vec3(1.9,1.6,1.35)*(vec3(.42,.46,.60)+vec3(1.9,1.6,1.25)*l);`},
 tree:{f:'cactus',tw:384,th:512,q:[5.4,7.2],n:[1500,2100],r:[14.8,120],cl:.3,s:[.5,.65],dk:.85},rock:[0x7a3a20,260,.5],fl:{c:[1.2,.75,.45],v:[2.5,.1,.8],s:.035},arch:0xd3452a,crowd:170},
{id:'volcan',js:1,tx:{g:'ash',r:'dark',gs:6,rs:12,gt:[.62,.56,.60],rt:[1.5,1.4,1.45],lo:0,st:[.62,.9],road:[.74,.82,.98],mt:'dark'},lp:['#2a1622','#4a1626','#ff9a1f','#d4152a','#ffb01f','#ff2a12','#ffb400','#ff4fd0'],n:'Volcan de lave',
 pts:[[0,-60],[5,90],[95,205],[220,165],[310,35],[405,-95],[525,-130],[610,-30],[570,115],[455,155],[350,62],[245,-60],[140,-185],[35,-190]],
 f:{loops:[{s:1660,H:30,d:1,A:50,E:42}],jumps:[{s:650,h:3,g:26}],bobs:[],tuns:[],decks:[{c:1497,w:36,r:58,h:10}]},
 ea:.13,bank:.5,sky:[[.36,.13,.075],[.11,.055,.10],[.02,.02,.055],[.9,.35,.12],[.26,.10,.09]],cl:.9,fog:[0x4c2d33,.0017],tt:[.42,.21,.25],hemi:[0x8f90d0,0xc25a34,1.0],sun:[0xffb890,4.2],ex:1.08,rd:['.05,.047,.058','1.,.55,.12','1.,.55,.12'],
 road:[[52,48,52],[112,104,104],[92,84,86]],soil:[[54,49,53],[98,90,92]],dust:[[.10,.08,.09],[.5,.27,.18],.6],trail:0x0a0708,dirt:[.13,.115,.12],da:.9,lvl:-2.8,
 ground:(x,z,d)=>{const b=E(x,z)-6;return lerp(b,-9+fbm(x*.014+3,z*.014)**2*27,ss(25,48,d))},
 gl:`float st=1.-smoothstep(.6,.9,nn.y);diffuseColor.rgb*=mix(1.,.35+.7*n3(p*vec3(.9,2.4,.9)),e);float ck=abs(n3(p*.35)*.65+n3(p*1.1)*.35-.5);float ht=smoothstep(2.6,-.4,p.y+2.8+n3(p*.3)*2.);totalEmissiveRadiance+=vec3(3.4,.55,.05)*smoothstep(.05*ht+.004,0.,ck)*e*smoothstep(.0,.4,ht+.06)+vec3(.9,.13,.01)*ht*ht*e;`,
 sea:{f:'lava'},cone:1,
 mt:{h:185,b:20,y0:-20,m:(c,s)=>.4+.8*ss(.3,.75,noise(c*3.6+13,s*3.6+5)),hz:[.20,.08,.08],g:`c=rk0*vec3(2.3,1.9,2.1)*(vec3(.5,.4,.55)+vec3(2.6,1.2,.7)*l)+vec3(.22,.05,.012)*smoothstep(70.,-5.,p.y);`},
 tree:{f:'burnt',tw:512,th:640,q:[10.4,13],n:[420,600],r:[14.8,30],cl:.3,s:[.55,.6],dk:.8},rock:[0x1b181c,260,.5],fl:{c:[7,2,.35],v:[.8,2.2,.6],s:.045},arch:0xc22a18,crowd:170},
{id:'ruines',js:1,tx:{g:'mousse',r:'falaise',gs:6,rs:15,gt:[.60,.80,.36],rt:[1.55,1.38,1.16],lo:0,st:[.64,.86],road:[1.62,1.52,1.42],mt:'falaise'},lp:['#e9dcc0','#b98f5a','#ffd23a','#c8322e','#fff4dc','#ff9a1f','#ffd23a','#e2461c'],n:'Vallée des ruines',
 pts:[[0,-140],[0,20],[5,180],[70,300],[190,330],[280,250],[250,140],[300,50],[400,60],[440,170],[530,250],[630,190],[640,60],[570,-40],[600,-160],[540,-270],[420,-290],[330,-210],[230,-150],[130,-210],[60,-290],[-10,-250]],
 f:{loops:[{s:205,H:28,d:1,A:60,E:50}],jumps:[{s:2135,h:3.2,g:26}],bobs:[],tuns:[[1000,1120]],decks:[]},
 ea:.9,bank:.8,sky:[[.78,.66,.52],[.42,.55,.72],[.10,.22,.46],[1,.80,.50],[1,.96,.88]],cl:.5,fog:[0xe4c7a2,.00105],tt:[1.04,1.0,.95],hemi:[0xa4c6f0,0xc4b070,.95],sun:[0xffe4b8,6.6],ex:.76,rd:['.20,.19,.17','1.,.97,.88','1.,.97,.88'],
 road:[[176,142,98],[232,205,160],[240,218,176]],soil:[[214,184,134],[242,222,182]],dust:[[.40,.35,.24],[.88,.76,.52],.6],trail:0x4a3c22,dirt:[.46,.37,.22],da:.9,
 ground:(x,z,d)=>E(x,z)+lerp(-1.6,.6+fbm(x*.02,z*.02)*2.2+ss(34,125,d)*(2+fbm(x*.0105+2,z*.0105+5)**1.5*62)+ss(70,330,d)*crete(x*.0062+9,z*.0062)*ss(120,400,d+90)*105,ss(22,36,d)),
 mt:{h:265,b:24,y0:-16,m:(c,s)=>.6,hz:[.80,.64,.48],g:`float sn=smoothstep(.55,.78,nn.y+(f0-.5)*.3)*smoothstep(170.,40.,p.y);c=mix(rk0*vec3(1.45,1.22,.98),vec3(.30,.34,.10)*(.6+f0),sn)*(vec3(.46,.48,.58)+vec3(1.95,1.6,1.15)*l);`},
 tree:{f:'chene',tw:512,th:512,q:[9.6,9.6],n:[900,1300],r:[14.8,95],cl:.36,s:[.75,.6],dk:.8},rock:[0x8a7a60,150,.5],arch:0x2f8f4e,crowd:170},
{id:'neon',js:1,tx:{g:'dalle',r:'dark',gs:5,rs:12,gt:[.34,.36,.62],rt:[1.3,1.3,2.2],lo:0,st:[.55,.8],road:[.50,.54,.86],mt:'dark'},lp:['#15203f','#1a1440','#18e0ff','#ff2fd0','#9a4dff','#ff2fd0','#18e0ff','#ffd23a'],n:'Néon City',
 pts:[[0,-130],[0,40],[0,200],[60,290],[180,300],[240,220],[240,100],[310,40],[430,40],[500,110],[500,230],[580,290],[670,230],[670,80],[670,-90],[610,-190],[480,-200],[400,-140],[300,-130],[230,-210],[130,-290],[30,-260]],
 f:{loops:[{s:122,H:25,d:1,A:56,E:0,join:214},{s:214,H:32,d:-1,A:0,E:52,cont:1}],jumps:[{s:1600,h:3,g:28}],bobs:[],tuns:[],decks:[]},
 ea:.22,bank:.8,sky:[[.16,.07,.24],[.06,.05,.18],[.015,.02,.075],[.55,.35,.8],[.7,.75,1.]],cl:.4,fog:[0x241446,.0014],tt:[.92,.86,1.12],hemi:[0x6f86ff,0x8a3aa8,1.35],sun:[0xb4c6ff,3.1],ex:1.12,rd:['.05,.055,.09','.2,1.25,1.6','1.6,.25,1.25'],
 road:[[44,46,74],[92,98,150],[80,84,128]],soil:[[40,42,72],[84,88,140]],dust:[[.10,.10,.18],[.36,.30,.62],.55],trail:0x0a0a18,dirt:[.10,.10,.16],da:.9,
 ground:(x,z,d)=>E(x,z)+lerp(-1.2,.35,ss(20,34,d)),
  mt:{h:200,b:20,y0:-6,m:(c,s)=>.6,hz:[.17,.08,.28],g:`vec3 wn=vec3(atan(p.x-258.,p.z)*190.,p.y*.42,0.);vec2 wc=floor(wn.xy*.62),wf=fract(wn.xy*.62);float bl=h(vec3(floor(wc.x/7.),3.,1.)),lit=step(.50+.25*bl,h(vec3(wc,2.)))*step(.18,wf.x)*step(wf.x,.82)*step(.25,wf.y)*step(wf.y,.8)*step(abs(nn.y),.6);vec3 wl=mix(vec3(.10,.75,1.05),vec3(1.05,.20,.85),step(.55,bl));wl=mix(wl,vec3(1.1,.78,.35),step(.55,h(vec3(wc,7.))));c=vec3(.022,.024,.062)+vec3(.05,.03,.10)*l+wl*lit*.85;`},
 tree:{f:'npalm',tw:512,th:768,q:[9.5,14],n:[260,380],r:[14.6,24],cl:.45,s:[.55,.4],dk:.8},rock:[0x2a2c48,40,.4],arch:0x18b8ff,crowd:170}];
let M,T,L,DS,curve,mb$='';
/* un circuit peut reprendre les réglages d'un autre (b) et changer ce qu'il veut */
const crete=(x,y)=>{let s=0,a=.55;for(let i=0;i<4;i++){s+=a*(1-abs(2*noise(x,y)-1))**2;x=x*2.07+11;y=y*2.07+5;a*=.45}return s};
const E0=(x,z)=>M.ea*(9*sin(x*.0125+.6)*cos(z*.0105)+4*sin(z*.021+x*.008));
function E(x,z){let e=E0(x,z);for(const l of M.f.loops)if(l.e!==undefined){const d=(x-l.cx)**2+(z-l.cz)**2;if(d<14400)e=lerp(l.e,e,ss(46,120,sqrt(d)))}return e}
const mod=(a,n)=>((a%n)+n)%n;
/* style adulte : loopings en métal, lumière plus marquée, brume un peu plus dense, pas de montgolfières */
for(const m of MAPS){m.lp=['#3a3f47','#5a616b','#23272d','#4a5058',m.lp[4],'#6b727c','#c9ced6','#2e333a'];m.nb=1;m.hemi=[m.hemi[0],m.hemi[1],m.hemi[2]*(/volcan|halloween|neon|champi|lune|cristal|etoiles|aurore|alien|ocean/.test(m.id)?1.05:.74)];m.sun=[m.sun[0],m.sun[1]*1.10];m.fog=[m.fog[0],m.fog[1]*1.25];m.ex*={cristal:1.38,volcan:1.3,halloween:1.28,neon:1.1,champi:1.12,foire:1.25}[m.id]||1}
function at(s,o){const f=mod(s/DS,N),i=floor(f),u=f-i,A=T[i%N],B=T[(i+1)%N],a=A.a+wrap(B.a-A.a)*u;return{x:lerp(A.x,B.x,u)+cos(a)*o,z:lerp(A.z,B.z,u)-sin(a)*o,a,i:i%N}}
function dist(x,z,g){let m=1e9,k=0;for(let i=0;i<N;i+=4){if(g&&abs(T[i].h)>.6)continue;const d=(T[i].x-x)**2+(T[i].z-z)**2;if(d<m){m=d;k=i}}return[sqrt(m),k]}
/* éléments du circuit : looping, tremplin, pont ou tunnel sous-marin, piste relevée */
let FT;const near=(s,c)=>{const d=mod(s-c,L);return d>L/2?d-L:d};
const Hs=s=>{let h=0;for(const d of FT.decks){const a=abs(near(s,d.c));if(a<d.w+d.r)h+=d.h*(1-ss(d.w,d.w+d.r,a))}for(const j of FT.jumps)if(j.g){const x=near(s,j.s);if(x>0&&x<j.g)h-=17}return h};
const KL=22,kick=(s,o)=>{for(const j of FT.jumps){const x=near(s,j.s);if(x<=0&&x>-KL)return j.h*((x+KL)/KL)**2*(1-ss(W-.9,W+.3,abs(o)))}return 0};
const dkS=s=>{let m=0;for(const d of FT.decks)m=max(m,1-ss(d.w+d.r-6,d.w+d.r+26,abs(near(s,d.c))));return m};
const bobW=s=>{let m=0;for(const[a,b]of FT.bobs){const x=mod(s,L);m=max(m,ss(a,a+45,x)*(1-ss(b-45,b,x)))}return m};
const bobP=a=>a<3.4?0:6*((min(a,12.6)-3.4)/9.2)**2;
const LS=7.6;
function laneC(s){for(const l of FT.loops){const x=near(s,l.s);if(x<=0&&x>=-l.A)return l.d*LS*ss(-l.A,-6,x);if(x>0&&x<=l.X)return l.d*LS*(1-2*x/l.X);if(x>l.X&&x<=l.X+l.E)return l.join?-l.d*LS:-l.d*LS*(1-ss(l.X+6,l.X+l.E,x))}return 0}
const wideS=s=>{let m=0;for(const l of FT.loops){const x=near(s,l.s);m=max(m,ss(-l.A-30,-l.A+4,x)*(1-ss(l.X+l.E-6,l.X+l.E+28,x)))}return m};
const inTun=(s,p=0)=>FT.tuns.some(([a,b])=>{const x=mod(s,L);return x>a-p&&x<b+p});
const free=(a,b)=>{for(let s=a;s<=b;s+=3){if(dkS(s)>.02||inTun(s,8))return false;for(const l of FT.loops){const x=near(s,l.s);if(x>-l.A-26&&x<l.X+l.E+6)return false}for(const j of FT.jumps){const x=near(s,j.s);if(x>-KL-4&&x<(j.g||0)+16)return false}}return true};
function lim(s){let a=-12.4,b=12.4;const d=dkS(s);if(d>0){a=lerp(a,-7.7,min(1,d*2));b=-a}if(inTun(s,14)){a=-8.3;b=8.3}for(const l of FT.loops){const x=near(s,l.s);if(x>-l.A-25&&x<=l.X+l.E){const t=l.cont?1:ss(-l.A-25,-l.A,x),c=laneC(s);a=lerp(a,c-5.5,t);b=lerp(b,c+5.5,t)}}return[a,b]}
const prof=(o,s)=>{const wd=9*wideS(s);let p=prof0(Math.sign(o)*max(0,abs(o)-wd),s);const a=abs(o),d=dkS(s),b=bobW(s);if(b>0)p=lerp(p,a<14.4?bobP(a):lerp(6,min(p,1),ss(14.4,21,a)),b);return d>0?lerp(p,-7*ss(9.2,12,a),d):p};
const roadY=(s,o,x,z)=>E(x,z)+Hs(s)+kick(s,o)+prof(o,s);
const gh=(s,o,x,z)=>E(x,z)+.12*wideS(s)+Hs(s)+kick(s,o)+profS(o,s);
function grd(x,z,d,k){let y=M.ground(x,z,d);const t=T[k];if(t.gap&&d<130)y-=17*(1-ss(50,125,d));if(t.h<-.6&&!t.gap&&d<95)y=lerp(min(y,E(x,z)+t.h-2.4),y,ss(38,92,d));return y}
const prof0=(o,s)=>{const a=abs(o);return ss(W,W+4.5,a)*M.bank*(1.0+1.5*(noise(s*.11+(o>0?50:0),o*.34)-.35)+.55*(noise(s*.42+(o>0?20:0),o*.8+9)-.5))-(M.sea?ss(0,1,(a-bay(o,s))/7)*5.5:ss(24,33,a)*2.6)};
const bay=(o,s)=>13.6+13*ss(.5,.68,noise(s*.013+(o>0?70:0),3.3));
const profS=(o,s)=>{const a=max(0,abs(o)-9*wideS(s)),b=bobW(s),p=ss(W,W+4.5,a)*M.bank*.85*(1-dkS(s));return b>0?lerp(p,bobP(a),b):p}; // version lisse pour les voitures

/* ---------- Moteur ---------- */
const LAPS=3,touch=matchMedia('(pointer:coarse)').matches;
/* Mode très léger, pour les vieux téléphones et tablettes : choisi au lancement (réglage, essai trop lent, ou puce connue pour être lente) */
const GPU=(()=>{try{const c=document.createElement('canvas');c.width=c.height=1;const g=c.getContext('webgl2')||c.getContext('webgl'),e=g.getExtension('WEBGL_debug_renderer_info');const r=String(g.getParameter(e?e.UNMASKED_RENDERER_WEBGL:g.RENDERER)),l=g.getExtension('WEBGL_lose_context');if(l)l.loseContext();return r}catch(e){return''}})();
let aa$=false;const ECO=(()=>{let v={};try{v=JSON.parse(localStorage.getItem('rallye-save')||'{}')}catch(e){}aa$=v.aa===1;if(/[?&]leger\b/.test(location.search))return true;if(v.q===0)return true;if(v.q>0||v.eco===0)return false;if(v.eco===1)return true;const m=navigator.deviceMemory||8;return touch&&(m<=2||/Mali-(4\d\d|T\d|G31|G51)|Adreno \(TM\) (3\d\d|4\d\d|50\d|51\d)|PowerVR|SGX|Vivante|VideoCore/i.test(GPU))})();
const R=new THREE.WebGLRenderer({canvas:$('c'),antialias:ECO&&aa$,powerPreference:'high-performance'});
R.toneMapping=THREE.NoToneMapping;R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;R.setOpaqueSort((a,b)=>a.groupOrder-b.groupOrder||a.renderOrder-b.renderOrder||a.z-b.z);
let pr=1,ql=2;
if(ECO){document.documentElement.classList.add('eco');R.shadowMap.enabled=false;R.toneMapping=THREE.CustomToneMapping;const C=THREE.ShaderChunk;
 C.tonemapping_pars_fragment=C.tonemapping_pars_fragment.replace('vec3 CustomToneMapping( vec3 color ) { return color; }','vec3 CustomToneMapping(vec3 c){c*=toneMappingExposure;c=clamp((c*(2.51*c+.03))/(c*(2.43*c+.59)+.14),0.,1.);float l=dot(c,vec3(.25,.65,.1));c=mix(vec3(l),c,.84);c=mix(c*vec3(.92,.99,1.08),c*vec3(1.04,1.0,.94),smoothstep(.05,.65,l));return clamp(mix(c,c*c*(3.-2.*c),.45),0.,1.);}');
 const S0=THREE.ShaderMaterial;THREE.ShaderMaterial=class extends S0{constructor(p){if(p&&p.fragmentShader&&p.depthTest!==false){const f=p.fragmentShader,i=f.lastIndexOf('}');p={...p,fragmentShader:f.slice(0,i)+'\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}'}}super(p)}}}
const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(62,1,.45,2600);
const V=(x,y,z)=>new THREE.Vector3(x,y,z),V3=a=>V(...a);
const SUN=V(.62,.60,.52).normalize(),SV=`vec3(${SUN.x.toFixed(4)},${SUN.y.toFixed(4)},${SUN.z.toFixed(4)})`;
scene.fog=new THREE.FogExp2(0xffffff,.002);
const GLOW='fc*vec3(2.5,1.55,.52)*(fg*fg*.08+pow(fg,12.)*.2)';
const CH=THREE.ShaderChunk;CH.fog_pars_vertex=CH.fog_pars_vertex.replace('varying float vFogDepth;','varying float vFogDepth;varying vec3 vFW;');CH.fog_vertex=CH.fog_vertex.replace('vFogDepth = - mvPosition.z;','vFogDepth=-mvPosition.z;vFW=mvPosition.xyz*mat3(viewMatrix);');
CH.fog_pars_fragment=CH.fog_pars_fragment.replace('varying float vFogDepth;','varying float vFogDepth;varying vec3 vFW;');
CH.fog_fragment=CH.fog_fragment.replace('gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );',`float fg=max(dot(normalize(vFW),${SV}),0.);vec3 fc=fogColor;gl_FragColor.rgb=mix(gl_FragColor.rgb,fc+${GLOW},fogFactor);`);
// ombres : 4 lectures (téléphone) ou 9 (PC) au lieu de 36
{const k='shadowmap_pars_fragment',a='#elif defined( SHADOWMAP_TYPE_PCF_SOFT )',b='#elif defined( SHADOWMAP_TYPE_VSM )',c=CH[k],i=c.indexOf(a),j=c.indexOf(b,i);if(i>0&&j>0)CH[k]=c.slice(0,i+a.length)+`
 {vec2 z=shadowMapSize,ts=1./z,g=shadowCoord.xy*z+.5,f=fract(g),o=(floor(g)-.5)*ts;float Z=shadowCoord.z;
 #define SC(x,y) texture2DCompare(shadowMap,o+vec2(x,y)*ts,Z)
 if(z.x<1500.)shadow=mix(mix(SC(0.,0.),SC(1.,0.),f.x),mix(SC(0.,1.),SC(1.,1.),f.x),f.y);
 else{vec2 h=1.-f;shadow=(h.y*(h.x*SC(-1.,-1.)+SC(0.,-1.)+f.x*SC(1.,-1.))+h.x*SC(-1.,0.)+SC(0.,0.)+f.x*SC(1.,0.)+f.y*(h.x*SC(-1.,1.)+SC(0.,1.)+f.x*SC(1.,1.)))*.25;}}
`+c.slice(j)}
const NZ=`float h3(vec3 p){return fract(sin(dot(p,vec3(12.99,78.23,37.72)))*43758.5);}
float n3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
float sq(vec3 p){return n3(p*4.)*.5+n3(p*11.)*.37+n3(p*26.)*.13;}
`;
const time$={value:0};
const skyU={s:{value:SUN},a:{value:V()},b:{value:V()},z:{value:V()},g:{value:V()},k:{value:V()},q:{value:.6},im:{value:null},yw:{value:0},hk:{value:1.4},tt:{value:V(1,1,1)}};
const sky=new THREE.Mesh(new THREE.SphereGeometry(2000,32,20),new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,fog:false,uniforms:skyU,
vertexShader:'varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
fragmentShader:`varying vec3 d;uniform vec3 s,a,b,z,g,k;uniform float q;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float f(vec2 p){float a=.5,r=0.;for(int i=0;i<5;i++){r+=a*n(p);p=p*2.1+3.;a*=.5;}return r;}
uniform sampler2D im;uniform float yw,hk;uniform vec3 tt;
void main(){vec3 v=normalize(d);float y=asin(clamp(v.y,-1.,1.))/1.5708;vec2 u2=vec2(fract(atan(v.x,v.z)/6.28318+yw),clamp(y,.006,.995));
vec3 c=textureLod(im,u2,0.).rgb;float l=max(c.r,max(c.g,c.b));float hb=max(l-.68,0.)/.32;c*=1.+hb*hb*hk;c*=tt;c=mix(c,a,smoothstep(.0,-.05,v.y));float w=max(dot(v,s),0.);c+=g*pow(w,700.)*5.;
gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`}));sky.frustumCulled=false;sky.renderOrder=9;
const pmrem=new THREE.PMREMGenerator(R);let envRT;
const hemi=new THREE.HemisphereLight(),sun=new THREE.DirectionalLight();scene.add(sky,hemi,sun,sun.target);sun.castShadow=true;
let SH=50;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-SH,right:SH,top:SH,bottom:-SH,near:10,far:420});sun.shadow.bias=-.0006;sun.shadow.normalBias=.06;

/* textures de sol : relief -> couleur + normales (relief partagé par tous les circuits) */
const pf=(u,v,f)=>noise(u*f,v*f,f)*.5+noise(u*f*2,v*f*2,f*2)*.28+noise(u*f*4,v*f*4,f*4)*.16;
const mixc=(a,b,t)=>[lerp(a[0],b[0],t),lerp(a[1],b[1],t),lerp(a[2],b[2],t)];
const HC={};
function relief(id,S,fn,str,col){if(!HC[id]){const h=HC[id]=new Float32Array(S*S);for(let y=0;y<S;y++)for(let x=0;x<S;x++)h[y*S+x]=fn(x/S,y/S)}const h=HC[id];
 const A=new Uint8Array(S*S*4),B=new Uint8Array(S*S*4);
 for(let y=0;y<S;y++)for(let x=0;x<S;x++){const i=y*S+x,v=h[i],dx=(h[y*S+(x+1)%S]-h[y*S+(x+S-1)%S])*str,dy=(h[((y+1)%S)*S+x]-h[((y+S-1)%S)*S+x])*str,l=1/hypot(dx,dy,1),c=col(v,x/S),k=i*4;
  A[k]=c[0];A[k+1]=c[1];A[k+2]=c[2];A[k+3]=255;B[k]=(-dx*l*.5+.5)*255;B[k+1]=(-dy*l*.5+.5)*255;B[k+2]=(l*.5+.5)*255;B[k+3]=255}
 return[A,B].map((c,i)=>{const t=new THREE.DataTexture(c,S,S);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.minFilter=THREE.LinearMipmapLinearFilter;t.magFilter=THREE.LinearFilter;t.generateMipmaps=true;t.anisotropy=8;if(!i)t.colorSpace=THREE.SRGBColorSpace;t.needsUpdate=true;return t})}
const roadH=(u,v)=>{const o=(u-.5)*2*RW;let h=pf(u,v,14)*.7+pf(u,v,70)*.12;for(const c of[-5.4,-3.7,-.9,.8,3.4,5.1]){const w=(noise(v*3,c*9+50,3)-.5)*2.2,q=abs(o-c-w);if(q<1.1){const t=ss(1.05,.25,q),z=v*170+abs(q)*3;h=lerp(h,-.02+(q<.34?(((z%1)+1)%1>.5?.05:0):.02),t*.72)}}return h};
/* vraies textures photo (Poly Haven, CC0) */
let txP;const txJS=()=>txP||(txP=new Promise((ok,no)=>{const s=document.createElement('script');s.src='tx.js';s.onload=ok;s.onerror=no;document.head.append(s)}));
// mode léger : images réduites, reliefs remplacés par une surface lisse
const flat$=(n,ok)=>{const t=new THREE.DataTexture(new Uint8Array([128,128,255,255]),1,1);t.needsUpdate=true;t.userData.keep=1;setTimeout(()=>ok(TXC[n].t=t))},petit$=(n,t)=>{if(n.startsWith('tree_'))return;const i=t.image,k=min(1,(n.startsWith('sky_')?1536:512)/i.width);if(k>=1)return;const c=document.createElement('canvas');c.width=round(i.width*k);c.height=round(i.height*k);c.getContext('2d').drawImage(i,0,0,c.width,c.height);t.image=c};
const TXC={},TL=new THREE.TextureLoader(),txL=(n,srgb)=>TXC[n]||(TXC[n]=new Promise(ok=>ECO&&n.endsWith('_n')&&!n.startsWith('tree_')?flat$(n,ok):TL.load('tx/'+n+'.webp',t=>{if(ECO)petit$(n,t);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=ECO?1:touch?4:8;if(srgb)t.colorSpace=THREE.SRGBColorSpace;t.userData.keep=1;ok(TXC[n].t=t)},undefined,async()=>{try{await txJS();const t=await TL.loadAsync(TXD[n]);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=ECO?1:touch?4:8;if(srgb)t.colorSpace=THREE.SRGBColorSpace;t.userData.keep=1;return ok(TXC[n].t=t)}catch(e){}const t=new THREE.DataTexture(new Uint8Array(n.endsWith('_n')?[128,128,255,255]:[150,150,150,255]),1,1);t.needsUpdate=true;t.userData.keep=1;ok(TXC[n].t=t)})));
const FLT={neige:1,lagon:1,ruines:1,neon:1,sakura:1,automne:1,olive:1,hiver:1};
/* modèles propres à un circuit : chargés seulement quand on le choisit */
const JSC={},mapJS=m=>!m.js?0:JSC[m.id]||(JSC[m.id]=new Promise((ok,no)=>{const s=document.createElement('script');s.src='cartes/'+m.id+'.js';s.onload=ok;s.onerror=()=>{delete JSC[m.id];no()};document.head.append(s)}));
const floT=m=>[...new Set([m.ft||m.fo||m.b||m.id,m.fg||m.fh||m.b||m.id])].filter(k=>FLT[k]);const txNames=m=>[...new Set(['road','road_n','wood','wood_n',m.tx.g,m.tx.g+'_n',m.tx.r,m.tx.r+'_n',m.tx.b||m.tx.g,(m.tx.b||m.tx.g)+'_n',m.tx.mt,m.tx.mt+'_n','tree_'+m.tree.f,'tree_'+m.tree.f+'_n','puff'])],loadTx=m=>Promise.all([...txNames(m).map(n=>txL(n,!n.endsWith('_n')&&n!=='puff')),txL("sky_"+m.id,1),txL('mont_'+(m.mn||m.b||m.id)),...(m.cone?[txL('mont_cone'),txL('mont_lave')]:[]),...floT(m).map(n=>txL('flo_'+n,1)),mapJS(m)]),T$=n=>TXC[n].t;
/* ---------- Reflets : décor capturé en cube pour les carrosseries, miroir plan pour la route ---------- */
const mkCube=()=>new THREE.WebGLCubeRenderTarget(128,{type:THREE.HalfFloatType,generateMipmaps:true,minFilter:THREE.LinearMipmapLinearFilter});let cubeR=mkCube(),cubeW=mkCube();const cubeC=new THREE.CubeCamera(.6,1600,cubeR),mirR=new THREE.WebGLRenderTarget(4,4,{type:THREE.HalfFloatType,generateMipmaps:true,minFilter:THREE.LinearMipmapLinearFilter}),mirC=new THREE.PerspectiveCamera(),
REF={cT:{value:cubeR.texture},rT:{value:mirR.texture},rM:{value:new THREE.Matrix4()},rN:{value:V(0,1,0)},rP:{value:V()},rk:{value:0}};
const GLR='uniform samplerCube cT;',shine=(s,coat)=>{if(!s.fragmentShader.includes('roughnessmap_fragment'))return;s.uniforms.cT=REF.cT;s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\n'+GLR).replace('#include <opaque_fragment>',`{vec3 V=normalize(vViewPosition),n=normalize(normal);float nv=clamp(abs(dot(n,V)),0.,1.),me=metalnessFactor,ro=${coat?'max(roughnessFactor-.2,0.)':'roughnessFactor'},w=(1.-ro)*(1.-ro);vec3 rr=inverseTransformDirection(reflect(-V,n),viewMatrix),F0=mix(vec3(${coat?'.05':'.035'}),diffuseColor.rgb,me*.9),F=(F0+(1.-F0)*pow(1.-nv,${coat?'4.':'5.'})*${coat?'.72':'.6'})*w;vec3 q=min(textureLod(cT,rr,.4+ro*6.).rgb,vec3(3.5));outgoingLight=outgoingLight*(1.-F*mix(.65,.8,me))+q*F;${coat?`outgoingLight+=vec3(1.,.93,.8)*pow(max(dot(rr,${SV}),0.),700.)*6.*w;`:''}}\n#include <opaque_fragment>`)};
let nzT;function noiseT(){if(nzT)return nzT;const S=256,d=new Uint8Array(S*S*4);for(let y=0;y<S;y++)for(let x=0;x<S;x++){const u=x/S,v=y/S,k=(y*S+x)*4;d[k]=255*pf(u,v,4)/.94;d[k+1]=255*pf(u,v,17)/.94;d[k+2]=255*pf(v,u,9)/.94;d[k+3]=255}nzT=new THREE.DataTexture(d,S,S);nzT.wrapS=nzT.wrapT=THREE.RepeatWrapping;nzT.generateMipmaps=true;nzT.minFilter=THREE.LinearMipmapLinearFilter;nzT.magFilter=THREE.LinearFilter;nzT.needsUpdate=true;nzT.userData.keep=1;return nzT}
const TRI=`vec3 ww=abs(nn);ww.y=0.;ww=pow(ww,vec3(3.));ww/=ww.x+ww.z+.0001;`;
// lumière du ciel moyenne, pour les matières simplifiées (mesurée sur la version complète)
const AMB={neige:[.81,.87,1.1],lagon:[1.25,1.8,2.5],canyon:[.73,1.05,1.65],volcan:[.85,.47,.47],ruines:[1.05,1.15,1.2],neon:[.55,.55,.95]},ambU={value:null};function ambi(s,k){ambU.value=V3(M.amb||AMB[mb$]);s.uniforms.amb=ambU;s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform vec3 amb;').replace('#include <lights_fragment_begin>','#include <lights_fragment_begin>\nirradiance+=amb*'+k.toFixed(2)+';')}
function groundMat(o,road){const lam=ql<3,m=lam?new THREE.MeshLambertMaterial({...o,map:whiteT()}):new THREE.MeshStandardMaterial({...o,map:whiteT(),roughness:.9,envMapIntensity:.45}),X=M.tx,v3=a=>`vec3(${a.map(v=>v.toFixed(3))})`;m.customProgramCacheKey=()=>'g'+M.id+road+(ql<2?'L':'')+(lam?'m':'');
 m.userData.road=[o,road];m.onBeforeCompile=s=>{if(lam)ambi(s,1);Object.assign(s.uniforms,{tT:time$,tG:{value:T$(X.g)},tGn:{value:T$(X.g+'_n')},tR:{value:T$(X.r)},tRn:{value:T$(X.r+'_n')},tB:{value:T$(X.b||X.g)},tBn:{value:T$((X.b||X.g)+'_n')},tD:{value:T$('road')},tDn:{value:T$('road_n')},tZ:{value:noiseT()}},road?REF:0);
 s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vW,vN2;').replace('#include <begin_vertex>','#include <begin_vertex>\nvW=position;vN2=normal;');
 s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\n'+(ql<2?'#define LITE\n#define LN '+(ECO?'0.':'45.'):'#define LN 140.')+'\nvarying vec3 vW,vN2;uniform float tT;uniform sampler2D tG,tGn,tR,tRn,tB,tBn,tD,tDn,tZ;'+(road?'uniform samplerCube cT;uniform sampler2D rT;uniform mat4 rM;uniform vec3 rN,rP;uniform float rk;':'')).replace('#include <color_fragment>',`#include <color_fragment>
 vec3 p=vW,nn=normalize(vN2);float vd=length(vViewPosition);vec4 z1=texture2D(tZ,p.xz*.0043),z2=texture2D(tZ,p.xz*.031);vec3 alb=vec3(.5),tn=vec3(0.,0.,1.),wn=nn;
 float e=${road?'smoothstep(9.,14.,abs(vMapUv.x-.5)*66.)':'1.'};
 ${road?`float ro=(vMapUv.x-.5)*66.,ry=vMapUv.y*26.,ra=abs(ro),af=fwidth(ro)+.012,ay=fwidth(ry)+.02;float sno=${mb$==='neige'?'1.':'0.'};
 float inR=(1.-smoothstep(8.-af,8.05+af,ra+sno*(z2.r-.5)*1.1))*smoothstep(.8,.97,vColor.r);float sw=sno*smoothstep(.60,.71,z1.b*.5+z2.r*.32+smoothstep(3.,8.,ra)*.2+z2.g*.08);`:'float inR=0.;'}
 vec2 gu=p.xz/${X.gs.toFixed(1)};${road?'if(inR<.995||sw>.01){':'{'}alb=texture2D(tG,gu).rgb;
 #ifndef LITE
 alb=mix(alb,texture2D(tG,gu*.19+.3).rgb,.42);
 #endif
 ${X.lo?`alb=max(alb,vec3(${X.lo*.55}));`:''}alb*=${v3(X.gt)}*(.80+.38*z1.r+.14*z2.g);
 if(vd<LN){tn=texture2D(tGn,gu).xyz*2.-1.;wn=nn+vec3(tn.x,0.,tn.y)*.75;}
 float st=1.-smoothstep(${X.st[0]},${X.st[1]},nn.y+(z2.r-.5)*.28);
 ${X.b?`float gr=smoothstep(.44,.54,z1.b*.55+z2.r*.45+(z2.g-.5)*.12)*smoothstep(-2.5,-1.2,p.y)*e*smoothstep(.7,.9,nn.y);if(gr>.01){vec3 ga=texture2D(tB,gu*.55).rgb;
#ifndef LITE
ga=mix(ga,texture2D(tB,gu*.13).rgb,.35);
#endif
ga*=vec3(1.35,1.5,1.15)*(.75+.5*z2.g);alb=mix(alb,ga,gr);if(vd<LN){tn=texture2D(tBn,gu*.55).xyz*2.-1.;wn=mix(wn,nn+vec3(tn.x,0.,tn.y)*.9,gr);}}alb*=mix(1.,.5,smoothstep(-1.5,-2.5,p.y)*e);`:''}
 if(st*e>.01){${TRI}vec3 q=p/${X.rs.toFixed(1)};vec3 r1=texture2D(tR,q.zy).rgb*ww.x+texture2D(tR,q.xy).rgb*ww.z;
#ifndef LITE
r1=mix(r1,(texture2D(tR,q.zy*.23).rgb*ww.x+texture2D(tR,q.xy*.23).rgb*ww.z),.35);
#endif
r1*=${v3(X.rt)}*(.78+.45*z1.g);alb=mix(alb,r1,st*e);if(vd<LN*2.){vec3 a1=texture2D(tRn,q.zy).xyz*2.-1.,a2=texture2D(tRn,q.xy).xyz*2.-1.;wn=mix(wn,nn+vec3(a2.x*ww.z,a1.y*ww.x+a2.y*ww.z,a1.x*ww.x)*1.1,st*e);}}
 ${mb$==='volcan'?`float ck=abs(z2.r*.7+texture2D(tZ,p.xz*.11).g*.3-.5);float ht=smoothstep(2.6,-.4,p.y+2.8+z2.g*2.);totalEmissiveRadiance+=vec3(3.4,.55,.05)*smoothstep(.05*ht+.004,0.,ck)*e*smoothstep(.0,.4,ht+.06)+vec3(.9,.13,.01)*ht*ht*e;`:''}
 }${road?`
 if(inR>.005){vec2 du=p.xz/3.2;vec3 as=texture2D(tD,du).rgb;
#ifndef LITE
as=mix(as,texture2D(tD,du*.17).rgb,.4);
#endif
as*=${v3(X.road)}*(1.45+.5*(z2.b-.5)+.4*(z1.g-.5));float fine=dot(as,vec3(.33));as*=1.-.20*exp(-pow((ra-2.7)/.8,2.));
 float wear=smoothstep(.02,.16,fine+.06*z2.g);
 as=mix(as,vec3(${M.rd[1]})*.84,smoothstep(7.22-af,7.22+af,ra)*(1.-smoothstep(7.5-af,7.5+af,ra))*.92*wear);
 float dm=mod(ry,10.);as=mix(as,vec3(${M.rd[2]})*.84,(1.-smoothstep(.13-af*.5,.13+af,ra))*smoothstep(0.,ay,dm)*(1.-smoothstep(4.6,4.6+ay,dm))*.92*wear);
 vec3 rn=nn;if(vd<LN){vec3 dn=texture2D(tDn,du).xyz*2.-1.;rn+=vec3(dn.x,0.,dn.y)*.45;}as=mix(as,alb,sw*.92);rn=mix(rn,wn,sw);
 alb=mix(alb,as,inR);wn=mix(wn,rn,inR);inR*=1.-sw;}`:''}
 diffuseColor.rgb*=alb;${(M.gx||"").replace("HR$",road?"(1.-inR)*smoothstep(15.,20.,ra)":"1.")}${M.id==='neon'?`{vec2 gq=abs(fract(vW.xz/8.)-.5);float gm=max(gq.x,gq.y),gw=max(fwidth(vW.x),fwidth(vW.z))/8.,q=texture2D(tZ,vW.xz*.0011).g;float ln=(1.-smoothstep(.007,.007+gw*1.5,.5-gm))*min(1.,.012/max(gw,.0001));vec3 nc=mix(vec3(.05,1.,1.6),vec3(1.6,.08,1.1),smoothstep(.42,.58,q));totalEmissiveRadiance+=nc*ln*.75${road?`*(1.-inR);float er=abs(ra-7.35);totalEmissiveRadiance+=vec3(.05,1.1,1.7)*(1.-smoothstep(.05,.10+af,er))*inR*1.6`:''};}`:''}`)
 .replace('#include <opaque_fragment>',road?`if(inR>.01){vec3 V=normalize(vViewPosition),gn=normalize((viewMatrix*vec4(nn,0.)).xyz);float pu=smoothstep(PT,PT+.07,z1.g*.45+z2.b*.4+z2.r*.15)*inR,nv=clamp(dot(gn,V),0.,1.),fr=pow(1.-nv,4.6),k=inR*mix(DR,.9,pu)*(.05+.95*fr);vec3 rr=inverseTransformDirection(reflect(-V,normalize(mix(normal,gn,.55+.45*pu))),viewMatrix),c=textureLod(cT,rr,mix(3.6,.6,pu)).rgb;vec4 q=rM*vec4(vW,1.);vec2 ru=q.xy/q.w+(wn.xz-nn.xz)*.045*(1.-pu);vec2 eb=smoothstep(vec2(0.),vec2(.05),ru)*smoothstep(vec2(0.),vec2(.05),1.-ru);float w=rk*(1.-smoothstep(.5,2.6,abs(dot(vW-rP,rN))))*eb.x*eb.y*step(0.,q.w);c=mix(c,textureLod(rT,ru,mix(2.4,.2,pu)).rgb,w);outgoingLight=outgoingLight*(1.-.42*pu)*(1.-k)+min(c,vec3(4.))*k;}\n#include <opaque_fragment>`.replace(/PT/g,M.wet?M.wet[0]:{neige:'.53',lagon:'.51',canyon:'.60',volcan:'.49',ruines:'.57',neon:'.40'}[mb$]).replace('DR',M.wet?M.wet[1]:{neige:'.30',lagon:'.26',canyon:'.16',volcan:'.42',ruines:'.24',neon:'.70'}[mb$]):'#include <opaque_fragment>')
 .replace('#include <normal_fragment_maps>','normal=normalize((viewMatrix*vec4(normalize(mix(wn,nn,smoothstep(40.,260.,vd)*.6)),0.)).xyz);')
 .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=mix('+(mb$==='neige'?'.72':'.92')+',.74,inR);')};return m}
