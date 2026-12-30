import re
exec(open('f1.py').read().split("ed('p1.js'")[0])
s=open('p1.js').read()
P={'neige':"[[0,-120],[0,20],[0,170],[45,285],[150,325],[238,262],[232,150],[285,65],[385,75],[430,170],[455,290],[550,330],[625,250],[625,110],[615,-40],[600,-190],[505,-275],[390,-225],[290,-150],[190,-190],[120,-285],[25,-245]],\n f:{loops:[{s:235,r:12}],jumps:[{s:1650,h:3.4}],bobs:[[500,1390],[2290,2600]],tuns:[[2010,2180]],decks:[]}",
'lagon':"[[0,-90],[0,70],[25,210],[125,290],[255,270],[360,205],[480,215],[575,140],[570,5],[470,-60],[320,-65],[170,-75],[85,-155],[100,-270],[30,-345],[-60,-290],[-50,-190]],\n f:{loops:[{s:175,r:12}],jumps:[{s:512,h:2.8,g:24}],bobs:[],tuns:[],decks:[{c:1346,w:42,r:76,h:-13,glass:1}]}",
'canyon':"[[0,-150],[0,0],[0,150],[50,270],[165,300],[245,215],[250,60],[255,-90],[325,-180],[430,-150],[462,-30],[455,110],[520,215],[615,165],[630,0],[615,-170],[540,-300],[390,-350],[220,-335],[75,-285]],\n f:{loops:[{s:130,r:11},{s:212,r:13}],jumps:[{s:812,h:3},{s:1935,h:3.2,g:32}],bobs:[[965,1330]],tuns:[[2330,2530]],decks:[]}",
'volcan':"[[0,-60],[5,90],[95,205],[220,165],[310,35],[405,-95],[525,-130],[610,-30],[570,115],[455,155],[350,62],[245,-60],[140,-185],[35,-190]],\n f:{loops:[{s:1655,r:13}],jumps:[{s:650,h:3,g:26}],bobs:[],tuns:[],decks:[{c:1497,w:38,r:66,h:10}]}"}
for k,v in P.items():
    s,n=re.subn(r"(\{id:'%s',n:'[^']*',\n pts:)\[\[.*?\]\]"%k,lambda m:m.group(1)+v,s,count=1,flags=re.S);assert n==1
open('p1.js','w').write(s)
ed('p1.js',[
("function dist(x,z){let m=1e9,k=0;for(let i=0;i<N;i+=4){","function dist(x,z,g){let m=1e9,k=0;for(let i=0;i<N;i+=4){if(g&&abs(T[i].h)>.6)continue;"),
("const prof=(o,s)=>{const a=abs(o);return ","""/* éléments du circuit : looping, tremplin, pont ou tunnel sous-marin, piste relevée */
let FT;const near=(s,c)=>{const d=mod(s-c,L);return d>L/2?d-L:d};
const Hs=s=>{let h=0;for(const d of FT.decks){const a=abs(near(s,d.c));if(a<d.w+d.r)h+=d.h*(1-ss(d.w,d.w+d.r,a))}for(const j of FT.jumps)if(j.g){const x=near(s,j.s);if(x>0&&x<j.g)h-=17}return h};
const KL=22,kick=(s,o)=>{for(const j of FT.jumps){const x=near(s,j.s);if(x<=0&&x>-KL)return j.h*((x+KL)/KL)**2*(1-ss(W-.9,W+.3,abs(o)))}return 0};
const dkS=s=>{let m=0;for(const d of FT.decks)m=max(m,1-ss(d.w+d.r-6,d.w+d.r+26,abs(near(s,d.c))));return m};
const bobW=s=>{let m=0;for(const[a,b]of FT.bobs){const x=mod(s,L);m=max(m,ss(a,a+45,x)*(1-ss(b-45,b,x)))}return m};
const bobP=a=>a<3.4?0:6*((min(a,12.6)-3.4)/9.2)**2;
const inTun=(s,p=0)=>FT.tuns.some(([a,b])=>{const x=mod(s,L);return x>a-p&&x<b+p});
const free=(a,b)=>{for(let s=a;s<=b;s+=3){if(dkS(s)>.02||inTun(s,8))return false;for(const l of FT.loops){const x=near(s,l.s);if(x>-50&&x<22)return false}for(const j of FT.jumps){const x=near(s,j.s);if(x>-KL-4&&x<(j.g||0)+16)return false}}return true};
function lim(s){let a=-12.4,b=12.4;const d=dkS(s);if(d>0){a=lerp(a,-7.7,min(1,d*2));b=-a}if(inTun(s,14)){a=-8.3;b=8.3}for(const l of FT.loops){const x=near(s,l.s);if(x>-45&&x<=0){const t=ss(-45,-8,x);a=lerp(a,.9,t);b=lerp(b,7.9,t)}else if(x>0&&x<15)b=min(b,-1)}return[a,b]}
const prof=(o,s)=>{let p=prof0(o,s);const a=abs(o),d=dkS(s),b=bobW(s);if(b>0)p=lerp(p,a<14.4?bobP(a):lerp(6,min(p,1),ss(14.4,21,a)),b);return d>0?lerp(p,-7*ss(9.2,12,a),d):p};
const roadY=(s,o,x,z)=>E(x,z)+Hs(s)+kick(s,o)+prof(o,s);
const gh=(s,o,x,z)=>E(x,z)+Hs(s)+kick(s,o)+profS(o,s);
function grd(x,z,d,k){let y=M.ground(x,z,d);const t=T[k];if(t.gap&&d<130)y-=17*(1-ss(50,125,d));if(t.h<-.6&&!t.gap&&d<95)y=lerp(min(y,E(x,z)+t.h-2.4),y,ss(38,92,d));return y}
const prof0=(o,s)=>{const a=abs(o);return """),
("const profS=(o,s)=>ss(W,W+4.5,abs(o))*M.bank*.85;","const profS=(o,s)=>{const a=abs(o),b=bobW(s),p=ss(W,W+4.5,a)*M.bank*.85*(1-dkS(s));return b>0?lerp(p,bobP(a),b):p};"),
])
ed('p2.js',[
("recKey=M.id==='neige'?'rallye-best':'rallye-best-'+M.id;","recKey='rallye-best2-'+M.id;FT=M.f;"),
("T.forEach((t,i)=>{t.k=","T.forEach((t,i)=>{t.h=Hs(i*DS);t.gap=FT.jumps.some(j=>j.g&&near(i*DS,j.s)>-3&&near(i*DS,j.s)<j.g+3);t.k="),
("lift=.05){","lift=.05,ry=1){"),("p.push(q.x,E(q.x,q.z)+lift,q.z);uv.push(i/nx,j/nz)}","p.push(q.x,roadY(s0+(j/nz)*len,o,q.x,q.z)+lift,q.z);uv.push(i/nx,j/nz*ry)}"),
("K=os.length,p=[],uv=[]","K=os.length,p=[],cl=[],uv=[]"),("p.push(q.x,E(q.x,q.z)+prof(o,s),q.z);uv.push(.5+o/(2*RW),i/N*rep)}","p.push(q.x,roadY(s,o,q.x,q.z),q.z);uv.push(.5+o/(2*RW),i/N*rep);const b=bobW(s)*ss(2.5,7,abs(o))*(1-ss(15,18,abs(o)));if(M.id==='neige')cl.push(lerp(1,.50,b),lerp(1,.76,b),1);else cl.push(1,1,1)}"),
("for(let i=0;i<N;i++)for(let j=0;j<K-1;j++){const a=i*K+j,b=a+1,c=a+K,d=c+1;ix","for(let i=0;i<N;i++)for(let j=0;j<K-1;j++){if(dkS((i+.5)*DS)>.5&&max(abs(os[j]),abs(os[j+1]))>9.3)continue;const a=i*K+j,b=a+1,c=a+K,d=c+1;ix"),
("g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(ix);g.computeVertexNormals();\n  const m=new THREE.Mesh(g,groundMat({map:rc","g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setAttribute('color',new THREE.Float32BufferAttribute(cl,3));g.setIndex(ix);g.computeVertexNormals();\n  const m=new THREE.Mesh(g,groundMat({vertexColors:true,map:rc"),
("p.setXYZ(i,x,M.ground(x,z,dist(x,z)[0]),z);u.setXY","p.setXYZ(i,x,grd(x,z,...dist(x,z)),z);u.setXY"),
("const[d,k]=dist(x,z);D=M.lvl-M.ground(x,z,d);if(d<33){","const[d,k]=dist(x,z);D=M.lvl-grd(x,z,d,k);if(d<33&&dkS(k*DS)<.5&&!T[k].gap){"),
("new THREE.ShaderMaterial({transparent:w,uniforms:{t:time$,","new THREE.ShaderMaterial({transparent:w,side:THREE.DoubleSide,uniforms:{tu:{value:tubeU()},t:time$,"),
("uniform float t;uniform vec3 ca,cb,h0,h1;'","uniform float t;uniform vec4 tu;uniform vec3 ca,cb,h0,h1;'"),
("void main(){float D=length(w-cameraPosition),e=.12","void main(){vec2 T0=w.xz-tu.xy;float ax=abs(dot(T0,tu.zw));if(ax>50.&&ax<130.&&abs(T0.x*tu.w-T0.y*tu.z)<9.7)discard;\n  if(!gl_FrontFacing){float b=hh(w.xz);gl_FragColor=vec4(mix(vec3(.10,.50,.55)+vec3(.5,.7,.6)*pow(b*.55,3.),vec3(.02,.17,.24),smoothstep(10.,110.,length(w-cameraPosition))),1.);return;}\n  float D=length(w-cameraPosition),e=.12"),
("m=new THREE.Mesh(g,new THREE.ShaderMaterial({transparent:w","m=sea$=new THREE.Mesh(g,new THREE.ShaderMaterial({transparent:w"),
("world.add(new THREE.Mesh(g,new THREE.ShaderMaterial({side:THREE.DoubleSide,uniforms:mu,vertexShader:vs,fragmentShader:'#define HZ .2","world.add(far$=new THREE.Mesh(g,new THREE.ShaderMaterial({side:THREE.DoubleSide,uniforms:mu,vertexShader:vs,fragmentShader:'#define HZ .2"),
("let world,sea$=null,","let world,far$,fish=null,sea$=null,"),
("d=dist(a.x,a.z)[0];\n   if(","[d,dk]=dist(a.x,a.z);\n   if(d<33&&abs(abs(o)-d)>3||d>=33&&T[dk].gap||(abs(o)<36&&(dkS(s)>.02||near(s,0)>0&&FT.jumps.some(j=>j.g&&near(s,j.s)>-6&&near(s,j.s)<j.g+6)))||abs(o)<27&&inTun(s,8)||abs(o)<20&&(bobW(s)>.05||FT.loops.some(l=>abs(near(s,l.s))<20))||"),
("E(a.x,a.z)+prof(o,s):M.ground(a.x,a.z,d);if(M.lvl","roadY(s,o,a.x,a.z):grd(a.x,a.z,d,dk);if(M.lvl"),
("D.position.set(a.x,E(a.x,a.z)+(abs(o)<24?prof(o,s):.4)+.05,a.z);","const ok=free(s-4,s+4)&&bobW(s)<.05&&dist(a.x,a.z)[0]>13;D.position.set(a.x,ok?roadY(s,min(24,max(-24,o)),a.x,a.z)+.05:-400,a.z);"),
(" decor();\n"," decor();attractions();\n"),
("const a=at(S,O);" if False else "O=clamp(o+o2*i/4,-6,6),a=at(S,O);coins.push({s:mod(S,L),o:O,x:a.x,y:E(a.x,a.z)+1,z:a.z,on:1})}}","O=clamp(o+o2*i/4,-6,6),a=at(S,O);if(free(S-2,S+2))coins.push({s:mod(S,L),o:O,x:a.x,y:gh(S,O,a.x,a.z)+1,z:a.z,on:1})}}\n for(const j of FT.jumps)for(let i=0;i<7;i++){const x=3+i*6,a=at(j.s+x,0),e=at(j.s,0);coins.push({s:mod(j.s+x,L),x:a.x,y:E(e.x,e.z)+j.h+.9+.21*x-.0046*x*x,z:a.z,on:1})}\n for(const l of FT.loops)for(let i=0;i<8;i++){const t=(i+.8)/8.6*2*PI,p=loopP(l,t,4.4,1.1);coins.push({s:mod(l.s,L),x:p.x,y:p.y,z:p.z,on:1})}\n for(const d of FT.decks)for(let i=-2;i<=2;i++){const s=d.c+i*7,a=at(s,i*1.6);coins.push({s,x:a.x,y:gh(s,0,a.x,a.z)+1,z:a.z,on:1})}"),
("if(s<110)continue;","if(s<110||!free(s-6,s+14))continue;"),("const o=[-3.2,2.6,0,3.4,-2.4][j];","if(!b)continue;const o=[-3.2,2.6,0,3.4,-2.4][j];"),
(" // pièces\n"," for(const s of[...FT.jumps.map(j=>j.s-82),...FT.loops.map(l=>l.s-74)])if(s>12&&free(s,s+8))for(const o of[-3.4,3.4]){pads.push({s,o});strip(s,7,o-1.7,o+1.7,2,5,pm,.06)}\n // pièces\n"),
("for(let i=0;i<N;i+=9)if(abs(T[i].k)>.0105)","for(let i=0;i<N;i+=9)if(abs(T[i].k)>.0105&&free(i*DS-3,i*DS+3)&&bobW(i*DS)<.05)"),
("o=(i%2?1:-1)*9.8,a=at(s,o);D.position.set(a.x,E(a.x,a.z)+prof(o,s)+.6,a.z)","o=(i%2?1:-1)*9.8,a=at(s,o);D.position.set(a.x,free(s-3,s+3)&&bobW(s)<.05?E(a.x,a.z)+prof(o,s)+.6:-400,a.z)"),
])
open('p2.js','a').write(r"""
/* ---------- Attractions ---------- */
function tubeU(){const d=FT.decks.find(d=>d.glass);if(!d)return new THREE.Vector4(1e6,1e6,1,0);const a=at(d.c-90,0),b=at(d.c+90,0),l=hypot(b.x-a.x,b.z-a.z);return new THREE.Vector4((a.x+b.x)/2,(a.z+b.z)/2,(b.x-a.x)/l,(b.z-a.z)/l)}
// point du looping à l'angle t, décalage latéral o, hauteur h au-dessus de la piste
function loopP(l,t,o,h=0){const u=t/(2*PI),b=at(l.s,o-8.8*ss(0,1,u)),f=l.r*sin(t)+3*u-sin(t)*h;return{x:b.x+sin(b.a)*f,y:E(b.x,b.z)+l.r*(1-cos(t))+cos(t)*h,z:b.z+cos(b.a)*f,a:b.a,i:b.i}}
function sweep(rows,mat,sh=1){const n=rows[0].length,p=[],uv=[],ix=[];rows.forEach((r,i)=>r.forEach((q,j)=>{p.push(q.x,q.y,q.z);uv.push(j/(n-1),i/(rows.length-1))}));for(let i=0;i<rows.length-1;i++)for(let j=0;j<n-1;j++){const a=i*n+j;ix.push(a,a+n,a+1,a+1,a+n,a+n+1)}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(ix);g.computeVertexNormals();const m=new THREE.Mesh(g,mat);m.castShadow=!!sh;m.receiveShadow=true;world.add(m);return m}
const range=(a,b,d)=>{const n=max(2,Math.round((b-a)/d)),r=[];for(let i=0;i<=n;i++)r.push(lerp(a,b,i/n));return r};
const rp=(s,o,h)=>{const a=at(s,o);return{x:a.x,y:roadY(s,clamp(o,-9.1,9.1),a.x,a.z)+h,z:a.z}};
function wallTex(c1,c2){const t=tex(128,32,x=>{x.fillStyle=c1;x.fillRect(0,0,128,32);x.fillStyle=c2;x.beginPath();for(let k=0;k<2;k++){const o=k*64;x.moveTo(o,32);x.lineTo(o+32,32);x.lineTo(o+64,0);x.lineTo(o+32,0)}x.fill()});t.wrapS=t.wrapT=THREE.RepeatWrapping;return t}
function barrier(s0,s1,of,h,mat){const S=range(s0,s1,2.5),r=S.map(s=>{const o=of(s),a=at(s,o),y=roadY(s,clamp(o,-9,9),a.x,a.z);return[{x:a.x,y:y-.3,z:a.z},{x:a.x,y:y+h,z:a.z}]});const m=sweep(r,mat);const u=m.geometry.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,u.getY(i)*(s1-s0)/4,u.getX(i));return m}
const hexs=c=>'#'+c.toString(16).padStart(6,'0');
function attractions(){const D=new THREE.Object3D(),steel=new THREE.MeshStandardMaterial({color:M.id==='volcan'?0x2b2a30:0xd4d8e0,metalness:.5,roughness:.4,side:THREE.DoubleSide}),wt=new THREE.MeshStandardMaterial({map:wallTex('#f4f4f6',hexs(M.arch)),roughness:.6,side:THREE.DoubleSide}),glow=c=>new THREE.MeshBasicMaterial({color:c,side:THREE.DoubleSide});
 const post=[];
 for(const l of FT.loops){const HW=4.1,rows=[],n=110,rail=[[],[]],und=[];
  for(let i=0;i<=n;i++){const t=i/n*2*PI,c=u=>loopP(l,t,4.4+u,0);rows.push([-HW,-HW/2,0,HW/2,HW].map(u=>c(u)));[-1,1].forEach((k,j)=>rail[j].push([loopP(l,t,4.4+k*HW,-.35),loopP(l,t,4.4+k*(HW+.12),.75)]));und.push([-HW,HW].map(u=>loopP(l,t,4.4+u,-.4)))}
  const lt=tex(256,1024,x=>{const c=M.id==='volcan'?['#3a3438','#4a4247']:M.id==='neige'?['#cfe2f6','#e9f3fd']:M.id==='lagon'?['#f3ead6','#fff8ea']:['#8f4a2c','#a65b38'];for(let i=0;i<32;i++){x.fillStyle=c[i%2];x.fillRect(0,i*32,256,32)}x.fillStyle=hexs(M.arch);x.fillRect(0,0,16,1024);x.fillRect(240,0,16,1024);x.strokeStyle=hexs(M.arch);x.lineWidth=12;x.lineJoin='miter';for(let i=0;i<16;i++){x.beginPath();x.moveTo(100,i*64+16);x.lineTo(128,i*64+44);x.lineTo(156,i*64+16);x.stroke()}});
  sweep(rows,new THREE.MeshStandardMaterial({map:lt,roughness:.5,side:THREE.DoubleSide}));sweep(und,steel);const gl=glow(new THREE.Color(M.arch).multiplyScalar(2.2));for(const r of rail)sweep(r,gl,0);
  // charpente
  const pl=[];for(const k of[-1,1])for(const t of[.32,.42,.58,.68].map(v=>v*2*PI)){const p=loopP(l,t,4.4+k*(HW+.5),-.6),b=at(l.s,(p.o=0)||0),sd=t<PI?1:-1,fx=sin(b.a)*sd*5,fz=cos(b.a)*sd*5,sx=cos(b.a)*k*1.5,sz=-sin(b.a)*k*1.5,a=V(p.x+fx+sx,E(p.x,p.z)-1.5,p.z+fz+sz),e=V(p.x,p.y,p.z),d=e.clone().sub(a),len=d.length();const g=new THREE.CylinderGeometry(.16,.24,len,8);g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(V(0,1,0),d.normalize()));const c=a.add(e).multiplyScalar(.5);g.translate(c.x,c.y,c.z);pl.push(g)}
  const pm=new THREE.Mesh(merge(pl),steel);pm.castShadow=true;world.add(pm);
  barrier(l.s-42,l.s-1,s=>lim(s)[0]-1.15,1,wt);barrier(l.s-42,l.s-1,s=>lim(s)[1]+1.15,1,wt)}
 for(const j of FT.jumps){const t=tex(256,256,x=>{x.fillStyle=M.id==='lagon'?'#a9763f':M.id==='volcan'?'#332f36':'#e9ebf0';x.fillRect(0,0,256,256);if(M.id==='lagon'){x.fillStyle='rgba(60,32,10,.5)';for(let i=0;i<16;i++)x.fillRect(0,i*16,256,2)}x.strokeStyle=hexs(M.arch);x.lineWidth=20;for(let k=0;k<3;k++)for(let i=0;i<3;i++){x.beginPath();x.moveTo(k*85+12,i*85+20);x.lineTo(k*85+43,i*85+62);x.lineTo(k*85+74,i*85+20);x.stroke()}});t.flipY=true;
  strip(j.s-KL+.5,KL-.6,-W+1.1,W-1.1,8,16,new THREE.MeshStandardMaterial({map:t,roughness:.6,side:THREE.DoubleSide}),.09).receiveShadow=true;
  sweep([[-W+1,W-1].map(o=>rp(j.s-.12,o,.1)),[-W+1,W-1].map(o=>{const p=rp(j.s-.12,o,0);p.y-=j.h+(j.g?1:.3);return p})],wt);
  for(const k of[-1,1]){sweep(range(j.s-KL,j.s-.12,2).map(s=>[rp(s,k*(W-1.05),.1),rp(s,k*(W-.7),-kick(s,0)-.4)]),wt);post.push([j.s-1,k*9.6,4.2])}}
 for(const d of FT.decks){const a=d.c-d.w-d.r-6,b=d.c+d.w+d.r+6,S=range(a,b,3);sweep(S.map(s=>[rp(s,-9.2,0),rp(s,-9.2,-1.2),rp(s,-6,-1.7),rp(s,6,-1.7),rp(s,9.2,-1.2),rp(s,9.2,0)]),steel);
  const w=M.id==='lagon',t=tex(256,256,x=>{for(let i=0;i<16;i++){const b=.8+rnd()*.3;x.fillStyle=w?`rgb(${150*b|0},${106*b|0},${62*b|0})`:`rgb(${58*b|0},${54*b|0},${60*b|0})`;x.fillRect(0,i*16,256,16);x.fillStyle='rgba(0,0,0,.45)';x.fillRect(0,i*16,256,2)}x.fillStyle=w?'#fff':'#ff9a2e';x.fillRect(4,0,7,256);x.fillRect(245,0,7,256)});t.wrapT=THREE.RepeatWrapping;
  strip(a,b-a,-9.1,9.1,6,S.length,new THREE.MeshStandardMaterial({map:t,roughness:.7,side:THREE.DoubleSide}),.07,(b-a)/16).receiveShadow=true;
  for(const k of[-1,1]){barrier(a,b,()=>k*9.05,.95,d.glass?steel:wt);const gl=glow(new THREE.Color(d.glass?0x7fe8ff:0xff6a1e).multiplyScalar(1.8));sweep(S.map(s=>[rp(s,k*8.98,.95),rp(s,k*9.15,1.12)]),gl,0)}
  if(d.h>0)for(const s of range(d.c-d.w-d.r*.6,d.c+d.w+d.r*.6,15))for(const o of[-6.5,6.5]){const p=at(s,o);if(dist(p.x,p.z,1)[0]<13.5)continue;const y=roadY(s,o,p.x,p.z)-1.4,h=y+16,c=new THREE.Mesh(new THREE.CylinderGeometry(.65,.95,h,12).translate(p.x,y-h/2,p.z),steel);c.castShadow=true;world.add(c)}
  if(d.glass){const R0=9.3,top=8.2,arc=(s,k,e=0)=>{const q=k*PI;return rp(s,cos(q)*(R0+e),sin(q)*(top+e))},A=d.c-d.w-d.r*.62,B=d.c+d.w+d.r*.62;
   sweep(range(A,B,4).map(s=>range(0,1,1/16).map(k=>arc(s,k))),new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,uniforms:{t:time$},vertexShader:'varying vec3 w,n;varying vec2 u;void main(){w=position;n=normal;u=uv;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}',fragmentShader:'varying vec3 w,n;varying vec2 u;uniform float t;void main(){float f=pow(1.-abs(dot(normalize(cameraPosition-w),normalize(n))),3.);float s=smoothstep(.02,0.,abs(u.x-.3))+smoothstep(.012,0.,abs(u.x-.36))+smoothstep(.02,0.,abs(u.x-.72));gl_FragColor=vec4(vec3(.45,.85,.95)*(.6+s),.05+f*.3+s*.16);}'}),0);
   const rib=[];for(const s of range(A,B,9)){const r=[];for(const e of[-.18,.18])r.push(range(0,1,1/20).map(k=>arc(s+e*1.6,k,-.08)));sweep(r,glow(new THREE.Color(.55,1.5,1.8)),0)}
   // poissons
   const fg=merge([new THREE.SphereGeometry(.5,10,8).scale(.34,.62,1.15),new THREE.ConeGeometry(.42,.6,4).rotateX(PI/2).scale(.25,1,1).translate(0,0,-.78),new THREE.ConeGeometry(.2,.4,4).scale(.2,1,1.3).translate(0,.42,0)]),C=new THREE.Color(),n=130;fish={m:new THREE.InstancedMesh(fg,new THREE.MeshStandardMaterial({roughness:.45,emissive:0x112a30}),n),l:[]};
   for(let i=0;i<n;i++){const g=floor(i/9),gs=(k)=>hash(g,k),k=g%2?1:-1;fish.l.push({s:d.c+(gs(1)-.5)*150+(rnd()-.5)*9,o:k*(14+gs(2)*15+rnd()*5),y:1+gs(3)*7+rnd()*2.5,z:.55+gs(4)*1.1,v:(gs(5)<.5?-1:1)*(2+gs(6)*2.5),p:rnd()*6});fish.m.setColorAt(i,C.set(['#ff8a1e','#ffd23a','#3fa8ff','#ff5a6e','#e9f4ff'][g%5]))}fish.m.frustumCulled=false;world.add(fish.m)}}
 if(!FT.decks.some(d=>d.glass))fish=null;
 for(const[a,b]of FT.tuns){const ice=M.id==='neige',rows=[];for(const s of range(a,b,3.4)){const r=[],e=min(s-a,b-s),ed=ss(-2,16,e);for(let i=0;i<=15;i++){const q=i/15*PI,n=(noise(s*.16,i*.8)-.5)*1.5+(noise(s*.5,i*1.9)-.5)*.6,p=rp(s,cos(q)*(10.6+n),0);p.y=rp(s,0,0).y-1+sin(q)*(9.8+n);r.push(p)}
   for(let i=18;i>=0;i--){const q=i/18*PI,n=(noise(s*.07+40,i*.45)-.3)*11*ed+(noise(s*.25,i*1.1+20)-.5)*2.4,p=at(s,cos(q)*(13+n+4*ed));r.push({x:p.x,y:rp(s,0,0).y-3+sin(q)*(12.6+n+2*ed),z:p.z})}rows.push(r)}
  const m=ice?snowy(new THREE.MeshStandardMaterial({color:0x7fb8e8,roughness:.22,metalness:.05,emissive:0x0c2a4a,side:THREE.DoubleSide,envMapIntensity:.9}),2):snowy(new THREE.MeshStandardMaterial({color:0x9a4f2c,roughness:.95,side:THREE.DoubleSide}),2);sweep(rows,m);
  // entrées fermées entre voûte et roche
  for(const r of[rows[0],rows.at(-1)])sweep(range(0,1,1/15).map((k,i)=>[r[i],r[34-Math.round(k*18)]]),m);
  const lg=[];for(const s of range(a+5,b-5,13))for(const k of[-1,1]){const p=rp(s,k*9.35,3.6),g=box(.16,.5,2.6,0,0,0).rotateY(at(s,0).a).translate(p.x,p.y,p.z);lg.push(g)}world.add(new THREE.Mesh(merge(lg),glow(ice?new THREE.Color(1.2,3.2,6):new THREE.Color(6,3.1,1))))}
 // mâts des tremplins
 if(post.length){const g=[],f=[];for(const[s,o,h]of post){const p=at(s,o),y=E(p.x,p.z)+Hs(s);g.push(cyl(.1,h+3,p.x,y+h/2-1,p.z));f.push(new THREE.BoxGeometry(.05,1,1.7).rotateY(p.a).translate(p.x-sin(p.a)*.9,y+h-.1,p.z-cos(p.a)*.9))}world.add(new THREE.Mesh(merge(g),steel));const m=new THREE.Mesh(merge(f),new THREE.MeshStandardMaterial({color:M.arch,roughness:.7,side:THREE.DoubleSide}));m.castShadow=true;world.add(m)}
}
const fD=new THREE.Object3D();function swim(t){if(!fish)return;fish.l.forEach((f,i)=>{const s=f.s+((f.p*20+t*f.v)%60+60)%60-30,a=at(s,f.o+sin(t*.6+f.p)*1.2);fD.position.set(a.x,E(a.x,a.z)-13+f.y+sin(t*.9+f.p)*.4,a.z);fD.rotation.set(0,a.a+(f.v<0?PI:0)+sin(t*7+f.p)*.16,0);fD.scale.setScalar(f.z);fD.updateMatrix();fish.m.setMatrixAt(i,fD.matrix)});fish.m.instanceMatrix.needsUpdate=true}
""")
ed('p3.js',[
("gy:null,","gy:null,vy:0,air:0,loop:null,th:0,lo:0,ls:0,"),
("function place(c,dt){const s=sin(c.a),q=cos(c.a),h=(x,z)=>E(x,z),S=mod(c.s,L),y=h(c.x,c.z)+profS(c.o,S),f=(h(c.x+s*1.3,c.z+q*1.3)-h(c.x-s*1.3,c.z-q*1.3))/2.6,l=(h(c.x+q*.8,c.z-s*.8)-h(c.x-q*.8,c.z+s*.8)+(profS(c.o+.8,S)-profS(c.o-.8,S))*.8)/1.6;\n if(c.gy===null){c.gy=y;c.tf=f;c.tl=l}const k=1-exp(-12*dt);c.gy+=(y-c.gy)*(1-exp(-30*dt));c.tf+=(f-c.tf)*k;c.tl+=(l-c.tl)*k;c.y=c.gy;",
"""function place(c,dt){const S=c.s,t=T[c.idx],s=sin(t.a),q=cos(t.a),y=gh(S,c.o,c.x,c.z),fr=c.air?0:(y-gh(S-2.6,c.o,c.x-s*2.6,c.z-q*2.6))/2.6,l=(gh(S,c.o+.8,c.x+q*.8,c.z-s*.8)-gh(S,c.o-.8,c.x-q*.8,c.z+s*.8))/1.6;let f=clamp(fr,-1.2,1.2);
 if(c.gy===null){c.gy=y;c.tf=f;c.tl=l}const k=1-exp(-(c.air?3:14)*dt);
 if(!c.loop){if(c.air){c.vy-=23*dt;c.gy+=c.vy*dt;f=clamp(c.vy/max(12,c.v)*.55,-.3,.3);
   for(const j of FT.jumps)if(j.g){const x=near(S,j.s);if(x>-2&&x<j.g+4&&c.gy<E(c.x,c.z)-6){const p=at(c.s+j.g-x+8,0);c.x=p.x;c.z=p.z;c.a=p.a;c.vx=sin(p.a)*22;c.vz=cos(p.a)*22;c.gy=null;c.air=0;c.vy=0;c.idx=p.i;c.o=0;c.s+=j.g-x+8;c.tf=c.tl=0;c.gy=gh(c.s,0,p.x,p.z);if(c===me){trail(c,true);say('Oups !','',700)}for(let i=0;i<24;i++)emit(c.x,c.gy+.5,c.z,c.vx*.5+rnd()*10-5,rnd()*6,c.vz*.5+rnd()*10-5,.6,.5);break}}
   if(c.air&&c.gy<=y){const im=-c.vy;c.gy=y;c.air=0;c.vy=0;if(im>5){for(let i=0;i<(c===me?26:8);i++){const w=i/13*PI;emit(c.x+sin(w)*1.2,y+.15,c.z+cos(w)*1.2,c.vx*.8+sin(w)*6,1+rnd()*3,c.vz*.8+cos(w)*6,.5,.45*M.dust[2],2.6)}if(c===me){shake=min(1,im*.06);thud(im*.5)}}}}
  else{const j=FT.jumps.find(j=>{const x=near(S,j.s);return x>0&&x<9});if(j&&!c.jd&&abs(c.o)<W&&c.v>12){c.air=1;c.jd=1;c.vy=c.v*.215;c.gy=max(c.gy,E(c.x,c.z)+j.h);if(c===me)whoosh()}else{if(!j)c.jd=0;if(y<c.gy-1.3){c.air=1;c.vy=0}else c.gy+=(y-c.gy)*(1-exp(-40*dt))}}}
 c.tf+=(f-c.tf)*k;c.tl+=((c.air?0:l)-c.tl)*k;c.y=c.gy;"""),
("c.q1.setFromEuler(eu.set(-Math.atan(c.tf),c.a,Math.atan(c.tl)))","c.q1.setFromEuler(c.loop?eu.set(-c.th,c.a,0):eu.set(-Math.atan(c.tf),c.a,Math.atan(c.tl)));c.ao.visible=!c.air"),
("const cap=add(gRoof","c0.ao=ao;const cap=add(gRoof") if False else ("return{...d,i,g,b,cap,","return{...d,i,g,b,cap,ao,"),
("function drive(c,dt,st,brk,vm){","""function ride(c,dt,st){const l=c.loop;c.boost-=dt;c.v=clamp(c.v-11*sin(c.th)*dt+(c.boost>0?9:2)*dt,29,60);c.th+=c.v/l.r*dt;c.lo=clamp(c.lo+st*5*dt,1.4,7.4);c.steer=st;c.yaw=0;c.brk=0;c.slip=0;c.wz=0;const u=min(1,c.th/(2*PI)),p=loopP(l,min(c.th,2*PI),c.lo);c.x=p.x;c.z=p.z;c.gy=p.y;c.a=p.a;c.idx=p.i;c.o=c.lo-8.8*ss(0,1,u);c.s=c.ls+3*u;c.vx=sin(c.a)*c.v;c.vz=cos(c.a)*c.v;
 if(u>=1){c.loop=null;c.vy=0;c.to=c.o;if(c===me)trail(c,true)}}
function drive(c,dt,st,brk,vm){if(c.loop)return ride(c,dt,st);"""),
("const yaw=c.steer*(brk?1.75:1.28)*ss(0,14,v)*(1-.18*ss(30,55,v));","const yaw=c.steer*(c.air?.35:1)*(brk?1.75:1.28)*ss(0,14,v)*(1-.18*ss(30,55,v));"),
("acc-=off*(vf>19?19:2);","acc-=off*(1-bobW(c.s))*(vf>19?19:2);if(c.air)acc=0;"),
("g=exp(-dt*(c.stun>0?1.3:","g=exp(-dt*(c.air?.4:c.stun>0?1.3:"),
("const s0=c.s;let ds=k*DS+al-mod(c.s,L);","const bw=c.air?0:bobW(c.s);if(bw>0&&abs(c.o)>3.4){const f=-Math.sign(c.o)*bw*(abs(c.o)-3.4)*2.6*dt;c.vx+=cos(q.a)*f;c.vz-=sin(q.a)*f}\n const s0=c.s;let ds=k*DS+al-mod(c.s,L);"),
("if(abs(c.o)>12.4){const e=c.o-Math.sign(c.o)*12.4;c.x-=cos(q.a)*e;c.z+=sin(q.a)*e;const vn=c.vx*cos(q.a)-c.vz*sin(q.a);if(vn*c.o>0){","const[la,lb]=lim(c.s);if(c.o<la||c.o>lb){const e=c.o<la?c.o-la:c.o-lb;c.x-=cos(q.a)*e;c.z+=sin(q.a)*e;c.o-=e;const vn=c.vx*cos(q.a)-c.vz*sin(q.a);if(vn*e>0){"),
(" progress(c,s0)}\nfunction ai"," for(const l of FT.loops){const x=near(c.s,l.s),x0=near(s0,l.s);if(x>=0&&x0<0&&x0>-6&&!c.air){c.loop=l;c.th=x/l.r;c.lo=clamp(c.o,1.4,7.4);c.ls=c.s-x;c.v=max(c.v,34);if(c===me)whoosh();break}}\n progress(c,s0)}\nfunction ai"),
("const p=at(c.s+9+c.v*(c.ram>0?.3:.5),c.to)","const la=c.s+9+c.v*(c.ram>0?.3:.5),lm=lim(la),l2=lim(c.s+9),p=at(la,clamp(c.to,max(lm[0],l2[0])+.8,min(lm[1],l2[1])-.8))"),
("const a=cars[i],b=cars[j];if(","const a=cars[i],b=cars[j];if(a.loop||b.loop||abs(a.y-b.y)>1.7)continue;if("),
("if(c.on&&abs(c.s-S)<2.6&&abs(c.o-me.o)<1.75)","if(c.on&&(c.x-me.x)**2+(c.y-me.y-.8)**2*.6+(c.z-me.z)**2<5.6)"),
("if(c.v>5&&(c.x-cam","if(c.v>5&&!c.air&&!c.loop&&!(c.y<(M.lvl??-99)-1)&&(c.x-cam"),
("for(const w of[-.16,.16]){const o=t.k*.8+w;row.push(c.x+q*o-s*1.2,c.y+.035,","for(const w of[-.16,.16]){const o=t.k*.8+(c.air||c.loop?0:w);row.push(c.x+q*o-s*1.2,c.y+.035+c.tl*o-c.tf*1.2,"),
(" const t=T[0],[x,y]=mp(t.x,t.z);"," for(const l of FT.loops){const a=at(l.s,0),[x,y]=mp(a.x,a.z);mx.strokeStyle='#ff4fa0';mx.lineWidth=2.5;mx.beginPath();mx.arc(x,y,5,0,7);mx.stroke()}\n const t=T[0],[x,y]=mp(t.x,t.z);"),
])
ed('p5.js',[
("let lastC" if False else "const look=V(),em=new THREE.Euler();","const look=V(),em=new THREE.Euler(),Fv=V(),Uv=V(),upv=V(),l2=V(),c2=V();let lb=0,wet=null;\nfunction dive(w){if(w===wet)return;wet=w;sky.visible=far$.visible=!w;scene.background=w?new THREE.Color(.012,.12,.18):null;if(w){scene.fog.color.setRGB(.012,.12,.18);scene.fog.density=.017;hemi.intensity=1.5;hemi.color.setRGB(.25,.75,.9);sun.intensity=M.sun[1]*.3}else{scene.fog.color.set(M.fog[0]);scene.fog.density=M.fog[1];hemi.intensity=M.hemi[2];hemi.color.set(M.hemi[0]);sun.intensity=M.sun[1]}mF.uniforms.uw.value=w?1:0}\n"),
("cam.position.set(x+(noise(t*31,3)-.5)*shake*.5,max(P.y,E(x,z)+.2)+2.35+","const rs=me.air||me.loop?P.y:gh(me.s-r,me.o,x,z);cam.position.set(x+(noise(t*31,3)-.5)*shake*.5,max(P.y,min(rs+.2,P.y+2))+2.35+"),
("(E(P.x+sin(camA)*9,P.z+cos(camA)*9)-E(P.x,P.z))*.55","clamp(me.air?me.vy*.1:me.loop?0:gh(me.s+9,me.o,P.x+sin(camA)*9,P.z+cos(camA)*9)-kick(me.s+9,me.o)-gh(me.s,me.o,P.x,P.z)+kick(me.s,me.o),-5,5)*.55"),
("cam.fov+=(fv-cam.fov)*(dt?1-exp(-6*dt):1)}","cam.fov+=(fv-cam.fov)*(dt?1-exp(-6*dt):1);\n  lb+=((me.loop?1:0)-lb)*(1-exp(-(me.loop?14:9)*dt));if(lb>.002){Fv.set(0,0,1).applyQuaternion(me.g.quaternion);Uv.set(0,1,0).applyQuaternion(me.g.quaternion);c2.copy(P).addScaledVector(Fv,-r).addScaledVector(Uv,2.7);l2.copy(P).addScaledVector(Fv,7).addScaledVector(Uv,1.9);cam.position.lerp(c2,lb);look.lerp(l2,lb)}}\n cam.up.copy(upv.set(0,1,0).lerp(Uv,snap?0:lb).normalize());dive(M.lvl!==undefined&&M.id==='lagon'&&cam.position.y<M.lvl-.4);"),
("spinCoins(t);","spinCoins(t);swim(t);"),
])
ed('p4.js',[("$('load');l.hidden","$('load');wet=null;dive(false);wet=null;l.hidden")] if False else [])
a=open('asm.py').read()
a=a.replace('P=rr(P,"uniform float m,as,tm;"','P=rr(P,"tm:{value:0},ex","uw:{value:0},tm:{value:0},ex");P=rr(P,"uniform float m,as,tm;"').replace('uniform float m,as,tm,ex;','uniform float m,as,tm,ex,uw;').replace('"aces(c*ex)"','"aces(mix(c,c*vec3(.62,1.12,1.18)+vec3(.0,.012,.018),uw)*ex)"')
open('asm.py','w').write(a)
