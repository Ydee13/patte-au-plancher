import re
exec(open('f1.py').read().split("ed('p1.js'")[0])
s=open('p2.js').read()
# ancien looping -> nouveau
i=s.index("// point du looping à l'angle t");j=s.index("function sweep(rows");
s=s[:i]+r"""// looping en goutte : courbure douce en bas, serrée en haut ; table position / angle
function loopTab(l){const n=400,th=[0],x=[0],y=[0];let S=0;const k=u=>.26+sin(PI*u)**2;for(let i=0;i<n;i++)S+=k((i+.5)/n)/n;let t=0,hm=0;for(let i=0;i<n;i++){const d=k((i+.5)/n)/n/S*2*PI,m=t+d/2;x.push(x[i]+cos(m)/n);y.push(y[i]+sin(m)/n);t+=d;th.push(t);hm=max(hm,y[i+1])}
 l.len=l.H/hm;l.X=x[n]*l.len;l.tab=[th,x.map(v=>v*l.len),y.map(v=>v*l.len)];if(l.join)l.E=l.join-l.s-l.X}
function loopT(l,q){const f=clamp(q,0,1)*400,i=min(399,floor(f)),u=f-i;return l.tab.map(a=>lerp(a[i],a[i+1],u))}
const loopC=(l,q)=>l.d*LS*(1-2*ss(.12,.88,q));
function loopP(l,q,u,h=0){const[t,x,y]=loopT(l,q),b=at(l.s,0),o=loopC(l,q)+u,f=x-sin(t)*h,ca=cos(b.a),sa=sin(b.a);return{x:b.x+ca*o+sa*f,y:l.e+.12+y+cos(t)*h,z:b.z-sa*o+ca*f,a:b.a,i:Math.round((l.s+l.X*q)/DS)%N,t}}
"""+s[j:]
i=s.index(" for(const l of FT.loops){const HW=4.1");j=s.index(" for(const j of FT.jumps){const t=tex(256,256")
s=s[:i]+r""" for(const l of FT.loops){const P=M.lp,rows=[];let dist0=0;
  const add=(f)=>{rows.push(f)}; // chaque rangée : (u latéral, v normal) -> point
  if(!l.cont)for(const x of range(-l.A,-1.5,1.6)){const s=l.s+x;add([(u,v)=>{const a=at(s,laneC(s)+u);return{x:a.x,y:E(a.x,a.z)+.12+v,z:a.z}},x])}
  for(let i=0;i<=170;i++)add([(u,v)=>loopP(l,i/170,u,v),l.len*i/170]);
  for(const x of range(l.X+1.5,l.X+l.E-(l.join?1.6:0),1.6)){const s=l.s+x;add([(u,v)=>{const a=at(s,laneC(s)+u);return{x:a.x,y:E(a.x,a.z)+.12+v,z:a.z}},l.len+x-l.X])}
  const mk=(prof,mat,sh=1)=>{const nR=rows.length,m=sweep(rows.map(([f],i)=>{const e=l.cont?1:ss(0,9,i),z=l.join?1:ss(0,9,nR-1-i),k=min(e,z);return prof.map(([u,v])=>f(u,v>0?v*k:v))}),mat,sh),U=m.geometry.attributes.uv;for(let i=0;i<U.count;i++)U.setY(i,rows[floor(i/prof.length)][1]);return m};
  // piste
  const top=new THREE.MeshStandardMaterial({roughness:.24,metalness:.05,envMapIntensity:.9,side:THREE.DoubleSide,map:whiteT()});top.customProgramCacheKey=()=>'loopT';top.onBeforeCompile=s=>{Object.assign(s.uniforms,{tt:time$,p1:{value:new THREE.Color(P[0])},p2:{value:new THREE.Color(P[1])},p3:{value:new THREE.Color(P[2])}});s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform float tt;uniform vec3 p1,p2,p3;').replace('#include <color_fragment>',`#include <color_fragment>
   float X=(vMapUv.x-.5)*13.2,Y=vMapUv.y,aa=fwidth(Y)+.02,ax=abs(X);float bd=smoothstep(-aa,aa,sin(Y*.5236)*1.9);vec3 cc=mix(p1,p2,bd);
   cc=mix(cc,p1*.55,smoothstep(4.75,4.85,ax));cc=mix(cc,vec3(.95),smoothstep(5.15,5.22,ax)*(1.-smoothstep(5.6,5.67,ax)));
   float q=mod(Y+ax*.8,12.);float ch=smoothstep(0.,aa,q)*(1.-smoothstep(2.3,2.3+aa,q))*(1.-smoothstep(3.3,3.4,ax));float q2=mod(Y+ax*.8-3.4,12.);ch=max(ch,.0+smoothstep(0.,aa,q2)*(1.-smoothstep(1.1,1.1+aa,q2))*(1.-smoothstep(3.3,3.4,ax)));
   float wv=pow(.5+.5*sin(Y*.13-tt*7.),6.);cc=mix(cc,p3,ch);diffuseColor.rgb=cc;totalEmissiveRadiance+=p3*ch*(.35+2.6*wv);`)};
  mk([-6.6,-5.6,-3.3,0,3.3,5.6,6.6].map(u=>[u,0]),top);
  // coque arrondie
  const hull=new THREE.MeshStandardMaterial({roughness:.22,metalness:.1,envMapIntensity:1.1,side:THREE.DoubleSide,map:whiteT()});hull.customProgramCacheKey=()=>'loopH';hull.onBeforeCompile=s=>{Object.assign(s.uniforms,{p1:{value:new THREE.Color(P[3])},p2:{value:new THREE.Color(P[4])},p3:{value:new THREE.Color(P[2])},tt:time$});s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform float tt;uniform vec3 p1,p2,p3;').replace('#include <color_fragment>',`#include <color_fragment>
   float Y=vMapUv.y,X=vMapUv.x-.5,aa=fwidth(Y)*.2+.01;float st=smoothstep(-aa,aa,sin((Y+abs(X)*9.)*.5236));diffuseColor.rgb=mix(p1,p2,st);vec2 g=vec2(mod(Y,3.)-1.5,(abs(X)-.30)*15.);float lp=1.-smoothstep(.30,.36,length(g));totalEmissiveRadiance+=p3*lp*(1.2+3.*pow(.5+.5*sin(Y*.35-tt*6.),3.));`)};
  mk([[-7.35,-.1],[-7.25,-.6],[-6.6,-1.15],[-5.2,-1.6],[-2.8,-1.9],[0,-2],[2.8,-1.9],[5.2,-1.6],[6.6,-1.15],[7.25,-.6],[7.35,-.1]],hull);
  // boudins lumineux multicolores
  const lip=new THREE.ShaderMaterial({side:THREE.DoubleSide,uniforms:{t:time$,a:{value:new THREE.Color(P[5])},b:{value:new THREE.Color(P[6])},c:{value:new THREE.Color(P[7])}},vertexShader:'varying vec2 u;varying vec3 n,w;void main(){u=uv;n=normal;w=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 u;varying vec3 n,w;uniform float t;uniform vec3 a,b,c;void main(){float k=fract(u.y/54.-t*.35)*3.;vec3 q=k<1.?mix(a,b,smoothstep(.2,.8,k)):k<2.?mix(b,c,smoothstep(.2,.8,k-1.)):mix(c,a,smoothstep(.2,.8,k-2.));float f=pow(1.-abs(dot(normalize(cameraPosition-w),normalize(n))),2.);gl_FragColor=vec4(q*(1.55+f*.5)+vec3(.35)*pow(1.-f,8.),1.);}'});
  for(const k of[-1,1])mk(range(0,1,1/10).map(q=>[k*(7.02+cos(q*2*PI)*.46),.3+sin(q*2*PI)*.46]),lip,0);
  // jambes courbes, une paire par flanc
  const lg=[],bl=[];for(const q of[.27,.73])for(const k of[-1,1]){const p=loopP(l,q,k*6.7,-1),b=at(l.s,0),out=q<.5?1:-1,fx=sin(b.a),fz=cos(b.a),lx=cos(b.a),lz=-sin(b.a),co=loopC(l,q);if(Math.sign(co)!==k)continue;const g=V(p.x+fx*out*9+lx*k*5.5,0,p.z+fz*out*9+lz*k*5.5);g.y=E(g.x,g.z)-1.5;const m=V((p.x+g.x)/2+fx*out*4.5+lx*k*2.6,lerp(g.y,p.y,.55),(p.z+g.z)/2+fz*out*4.5+lz*k*2.6),cv=new THREE.CatmullRomCurve3([g,m,V(p.x,p.y,p.z)]),tb=new THREE.TubeGeometry(cv,24,1,14),ps=tb.attributes.position,c0=V();
    for(let i=0;i<=24;i++){cv.getPointAt(i/24,c0);const r=lerp(1.5,.62,ss(0,.8,i/24));for(let j=0;j<=14;j++){const o=i*15+j;ps.setXYZ(o,c0.x+(ps.getX(o)-c0.x)*r,c0.y+(ps.getY(o)-c0.y)*r,c0.z+(ps.getZ(o)-c0.z)*r)}}tb.computeVertexNormals();lg.push(tb);bl.push(new THREE.SphereGeometry(1.25,18,12).translate(p.x,p.y,p.z),new THREE.CylinderGeometry(2.2,2.7,1.3,24).translate(g.x,g.y+1.9,g.z))}
  const gloss=c=>new THREE.MeshStandardMaterial({color:c,roughness:.2,metalness:.1,envMapIntensity:1.1});for(const[g,c]of[[lg,P[3]],[bl,P[4]]])if(g.length){const m=new THREE.Mesh(merge(g),gloss(c));m.castShadow=m.receiveShadow=true;world.add(m)}
  // portique gonflable à l'entrée
  if(!l.cont){const s=l.s-l.A+2,a=at(s,0),y=E(a.x,a.z),G=new THREE.Group();G.position.set(a.x,y-.6,a.z);G.rotation.y=a.a;const seg=14,A=[[],[]];for(let i=0;i<seg;i++)A[i%2].push(new THREE.TorusGeometry(9.3,1.05,16,8,PI/seg).rotateZ(i*PI/seg));for(const[g,c]of[[A[0],P[5]],[A[1],0xffffff]]){const m=new THREE.Mesh(merge(g),gloss(c));m.castShadow=true;G.add(m)}
   const t=tex(1024,256,x=>{x.fillStyle=P[3];x.beginPath();x.roundRect(8,8,1008,240,110);x.fill();x.lineWidth=16;x.strokeStyle='#fff';x.stroke();x.fillStyle='#fff';x.font='800 140px Inter,Arial,sans-serif';x.textAlign='center';x.fillText('LOOPING',512,178)}),sg=new THREE.Mesh(new THREE.PlaneGeometry(9.6,2.4),new THREE.MeshBasicMaterial({map:t,transparent:true,alphaTest:.4,color:new THREE.Color(1.15,1.15,1.15)}));sg.position.set(0,9.9,-1.25);sg.rotation.y=PI;G.add(sg);world.add(G);
   barrier(l.s-l.A-24,l.s-l.A+2,s=>lim(s)[0]-1.2,.9,wt);barrier(l.s-l.A-24,l.s-l.A+2,s=>lim(s)[1]+1.2,.9,wt)}}
"""+s[j:]
s=s.replace("function hexs","function hexs")
s=s.replace("const hexs=c=>","let wT;const whiteT=()=>{const t=new THREE.DataTexture(new Uint8Array([255,255,255,255]),1,1);t.needsUpdate=true;return t};\nconst hexs=c=>",1)
open('p2.js','w').write(s)
ed('p2.js',[
("T.push({x:p.x,z:p.z,a:atan2(t.x,t.z)})}\n","T.push({x:p.x,z:p.z,a:atan2(t.x,t.z)})}\n FT.loops.forEach((l,i)=>{l.e=undefined;loopTab(l)});FT.loops.forEach((l,i)=>{const c=at(l.s+l.X/2,0);l.cx=c.x;l.cz=c.z;l.e=undefined});{const es=FT.loops.map(l=>E(l.cx,l.cz)),m=es.reduce((a,b)=>a+b,0)/es.length;FT.loops.forEach(l=>l.e=m)}\n"),
("for(let i=0;i<8;i++){const t=(i+.8)/8.6*2*PI,p=loopP(l,t,4.4,1.1);","for(let i=0;i<12;i++){const p=loopP(l,(i+1)/13,sin(i*.9)*3,1.1);"),
("[...FT.jumps.map(j=>j.s-82),...FT.loops.map(l=>l.s-74)]","[...FT.jumps.map(j=>j.s-82),...FT.loops.filter(l=>!l.cont).map(l=>l.s-l.A-48)]"),
("abs(o)<20&&(bobW(s)>.05||FT.loops.some(l=>abs(near(s,l.s))<20))","abs(o)<20&&bobW(s)>.05||abs(o)<34&&wideS(s)>.05"),
])
ed('p1.js',[
("loops:[{s:235,r:12}]","loops:[{s:232,H:29,d:1,A:64,E:62}]"),("loops:[{s:175,r:12}]","loops:[{s:166,H:27,d:1,A:62,E:60}]"),
("loops:[{s:130,r:11},{s:212,r:13}]","loops:[{s:122,H:25,d:1,A:56,E:0,join:214},{s:214,H:32,d:-1,A:0,E:52,cont:1}]"),
("loops:[{s:1655,r:13}]","loops:[{s:1660,H:30,d:1,A:50,E:42}]"),("{c:1497,w:38,r:66,h:10}","{c:1497,w:36,r:58,h:10}"),
("const E=(x,z)=>M.ea*(9*sin(x*.0125+.6)*cos(z*.0105)+4*sin(z*.021+x*.008));","const E0=(x,z)=>M.ea*(9*sin(x*.0125+.6)*cos(z*.0105)+4*sin(z*.021+x*.008));\nfunction E(x,z){let e=E0(x,z);for(const l of M.f.loops)if(l.e!==undefined){const d=(x-l.cx)**2+(z-l.cz)**2;if(d<14400)e=lerp(l.e,e,ss(46,120,sqrt(d)))}return e}"),
("const inTun=","""const LS=7.6;
function laneC(s){for(const l of FT.loops){const x=near(s,l.s);if(x<=0&&x>=-l.A)return l.d*LS*ss(-l.A,-6,x);if(x>0&&x<=l.X)return l.d*LS*(1-2*x/l.X);if(x>l.X&&x<=l.X+l.E)return l.join?-l.d*LS:-l.d*LS*(1-ss(l.X+6,l.X+l.E,x))}return 0}
const wideS=s=>{let m=0;for(const l of FT.loops){const x=near(s,l.s);m=max(m,ss(-l.A-30,-l.A+4,x)*(1-ss(l.X+l.E-6,l.X+l.E+28,x)))}return m};
const inTun="""),
("if(x>-50&&x<22)return false","if(x>-l.A-26&&x<l.X+l.E+6)return false"),
("if(x>-45&&x<=0){const t=ss(-45,-8,x);a=lerp(a,.9,t);b=lerp(b,7.9,t)}else if(x>0&&x<15)b=min(b,-1)}","if(x>-l.A-25&&x<=l.X+l.E){const t=l.cont?1:ss(-l.A-25,-l.A,x),c=laneC(s);a=lerp(a,c-5.5,t);b=lerp(b,c+5.5,t)}}"),
("const prof=(o,s)=>{let p=prof0(o,s);","const prof=(o,s)=>{const wd=9*wideS(s);let p=prof0(Math.sign(o)*max(0,abs(o)-wd),s);"),
("const profS=(o,s)=>{const a=abs(o),","const profS=(o,s)=>{const a=max(0,abs(o)-9*wideS(s)),"),
("const gh=(s,o,x,z)=>E(x,z)+","const gh=(s,o,x,z)=>E(x,z)+.12*wideS(s)+"),
])
LP={'neige':"['#eaf4ff','#8fc7ff','#ff3fa4','#2f6bff','#ffffff','#ff2f8e','#27b8ff','#9a4dff']",'lagon':"['#19c6c0','#0f9fb8','#ffe14a','#ff6a5a','#ffffff','#ff5a6e','#ffc928','#16d0c8']",'canyon':"['#ff7a22','#e2461c','#fff0b0','#7a2be0','#ffc61f','#ffb400','#ff2d55','#a23cff']",'volcan':"['#2a1622','#4a1626','#ff9a1f','#d4152a','#ffb01f','#ff2a12','#ffb400','#ff4fd0']"}
s=open('p1.js').read()
for k,v in LP.items():
    a="{id:'%s',"%k;assert s.count(a)==1;s=s.replace(a,a+"lp:"+v+",")
open('p1.js','w').write(s)
ed('p3.js',[
("c.v=clamp(c.v-11*sin(c.th)*dt+(c.boost>0?9:2)*dt,26,60);c.th+=c.v/l.r*dt;c.lo=clamp(c.lo+st*5*dt,1.4,7.4);","c.v=clamp(c.v-9*sin(c.th)*dt+(c.v<50?7:0)*dt,30,62);c.ld+=c.v*dt;c.lo=clamp(c.lo+st*7*dt,-5.2,5.2);"),
("const u=min(1,c.th/(2*PI)),p=loopP(l,min(c.th,2*PI),c.lo);","const u=min(1,c.ld/l.len),p=loopP(l,u,c.lo);c.th=p.t;"),
("c.o=c.lo-8.8*ss(0,1,u);c.s=c.ls+3*u;","c.o=loopC(l,u)+c.lo;c.s=c.ls+l.X*u;"),
("c.loop=null;c.vy=0;c.to=c.o;if(c===me)trail(c,true)}","c.loop=null;c.vy=0;c.to=c.o;if(c===me){trail(c,true);if(!l.join)say('Super looping !','',800)}}"),
("(b=0" if False else "ss(W-.3,W+3,abs(c.o)),bo","ss(W-.3,W+3,abs(c.o)-9*wideS(c.s)),bo"),
("if(ds<-L/2)ds+=L;c.s+=ds;c.idx=k;","if(ds<-L/2)ds+=L;c.s+=ds;c.idx=k;{const dc=laneC(c.s)-laneC(s0);if(dc&&abs(dc)<2){c.x+=cos(q.a)*dc;c.z-=sin(q.a)*dc;c.o+=dc;c.to+=dc}}"),
("c.loop=l;c.th=x/l.r;c.lo=clamp(c.o,1.4,7.4);","c.loop=l;c.th=0;c.ld=x;c.lo=clamp(c.o-l.d*LS,-5.2,5.2);c.boost=.9;"),
("const dt=(a.th-b.th)*a.loop.r,","const dt=a.ld-b.ld,"),("a.lo=clamp(a.lo+g*q,1.4,7.4);b.lo=clamp(b.lo-g*q,1.4,7.4);","a.lo=clamp(a.lo+g*q,-5.4,5.4);b.lo=clamp(b.lo-g*q,-5.4,5.4);"),
("bk.v=max(27,min(bk.v,fr.v-1.5))","bk.v=max(30,min(bk.v,fr.v-1.5))"),
])
ed('p5.js',[("+(me.boost>0?6:0);cam.fov","+(me.boost>0?6:0)+(me.loop?6:0);cam.fov")])
