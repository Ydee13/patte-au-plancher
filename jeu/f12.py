import re
exec(open('f1.py').read().split("ed('p1.js'")[0])
s=open('p1.js').read()
def L(k,sky,fog,hemi,sun,ex,hz,rd,dust,extra=''):
    global s
    i=s.index("{id:'%s'"%k);j=s.index("\n{id:",i+5) if "\n{id:" in s[i+5:] else s.index("];\nlet M",i)
    b=s[i:j]
    def sub(p,r):
        nonlocal b
        b,n=re.subn(p,lambda m:r,b,count=1);assert n==1,(k,p)
    sub(r"sky:\[\[.*?\]\]","sky:"+sky);sub(r"fog:\[.*?\]","fog:"+fog);sub(r"hemi:\[.*?\]","hemi:"+hemi);sub(r"sun:\[.*?\]","sun:"+sun);sub(r"ex:[\d.]+","ex:%s,rd:%s"%(ex,rd));sub(r"hz:\[.*?\]","hz:"+hz);sub(r"dust:\[\[.*?\],\[.*?\]","dust:"+dust)
    s=s[:i]+b+s[j:]
L('neige','[[.62,.74,.86],[.30,.52,.80],[.05,.20,.52],[.9,.75,.5],[.95,.95,.97]]','[0xb4c8e0,.0012]','[0x86b2f0,0xb4c6e6,.95]','[0xfff0d8,5.4]','.72','[.46,.57,.73]',"['.17,.195,.25','.95,.96,1.','.95,.96,1.']",'[[.52,.62,.82],[1.05,1.05,1.05]')
L('lagon','[[.58,.78,.90],[.20,.50,.84],[.03,.19,.56],[.9,.8,.55],[1,.98,.95]]','[0xbcd8e8,.0008]','[0x86c0f4,0xd8c49a,.95]','[0xfff2d8,5.4]','.74','[.46,.63,.77]',"['.235,.23,.235','1.,1.,1.','1.,.82,.2']",'[[.52,.44,.33],[1.,.86,.62]')
L('canyon','[[.70,.70,.68],[.28,.49,.76],[.04,.18,.50],[1,.75,.45],[1,.95,.9]]','[0xd2bca8,.0011]','[0x8fb4ea,0xc88a5c,.9]','[0xffe6c4,5.4]','.74','[.58,.54,.53]',"['.19,.155,.145','1.,1.,1.','1.,.78,.15']",'[[.45,.27,.17],[.92,.58,.36]')
L('volcan','[[.36,.13,.075],[.11,.055,.10],[.02,.02,.055],[.9,.35,.12],[.26,.10,.09]]','[0x4c2d38,.0017]','[0x8f90d0,0xc25a34,1.0]','[0xffb890,4.2]','1.08','[.19,.075,.075]',"['.05,.047,.058','1.,.55,.12','1.,.55,.12']",'[[.10,.08,.09],[.5,.27,.18]')
open('p1.js','w').write(s)
ed('p1.js',[
("const SUN=V(.62,.27,.52)","const SUN=V(.62,.60,.52)"),
("(fg*fg*.35+pow(fg,12.)*.8)","(fg*fg*.08+pow(fg,12.)*.2)"),
("(pow(w,5.)*.32+pow(w,40.)*.9+","(pow(w,5.)*.10+pow(w,40.)*.4+"),
("if(!M.gl)return m;const gl=M.gl;","if(!M.gl&&!road)return m;const gl=M.gl||'';"),
(";${gl}`)",""";${gl}${road?`
 float ro=(vMapUv.x-.5)*66.,ry=vMapUv.y*26.,ra=abs(ro),af=fwidth(ro)+.012,ay=fwidth(ry)+.02;float sno=${M.id==='neige'?'1.':'0.'};float n1=n3(vec3(vW.x*.55,3.,vW.z*.55)),n2=n3(vec3(vW.x*7.,1.,vW.z*7.));
 float inR=(1.-smoothstep(8.-af,8.05+af,ra+sno*(n1-.5)*.9))*smoothstep(.8,.97,vColor.r);
 vec3 as=vec3(${M.rd[0]})*(.84+.2*n1+.16*n2*smoothstep(.5,.05,af));as*=1.-.17*exp(-pow((ra-2.7)/.8,2.));
 as=mix(as,vec3(${M.rd[1]})*.86,smoothstep(7.22-af,7.22+af,ra)*(1.-smoothstep(7.5-af,7.5+af,ra))*.92);
 float dm=mod(ry,10.);as=mix(as,vec3(${M.rd[2]})*.86,(1.-smoothstep(.13-af*.5,.13+af,ra))*smoothstep(0.,ay,dm)*(1.-smoothstep(4.6,4.6+ay,dm))*.9);
 as=mix(as,vec3(.86,.9,.97),sno*smoothstep(.60,.74,n3(vec3(vW.x*.16,7.,vW.z*.16))*.55+n1*.3+smoothstep(3.,8.,ra)*.24+n2*.06)*.85);
 diffuseColor.rgb=mix(diffuseColor.rgb,as,inR);`:''}`)"""),
(".xyz*1.1*rs*e);}')",".xyz*1.1*rs*e);}'+(road?'\\nnormal=normalize(mix(normal,normalize(vNormal),inR*.9));':'')).replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>'+(road?'\\nroughnessFactor=mix(roughnessFactor,.58,inR);':''))"),
])
ed('p2.js',[
("(g*g*.35+pow(g,12.)*.6)","(g*g*.08+pow(g,12.)*.2)"),
("vec3(1.3,.9,.55)*bk*","vec3(.7,.6,.4)*bk*"),
("mat.alphaToCoverage=true;","mat.alphaTest=.02;mat.alphaToCoverage=true;"),
("(.15+.45*abs(nt.x))'};\\n#include <opaque_fragment>`","(.15+.45*abs(nt.x))'};\\n#include <opaque_fragment>\\ngl_FragColor.a=clamp((diffuseColor.a-.42)/max(fwidth(diffuseColor.a),.0001)+.5,0.,1.);if(gl_FragColor.a<.1)discard;`"),
("U0.da.value=M.da;for","U0.da.value=dirtA();for"),("c.cap.visible=M.id==='neige'","c.cap.visible=M.id==='neige'"),
(" // turbos :"," // vibreurs\n {const ok=s=>free(s,s)&&bobW(s)<.04&&wideS(s)<.02,cm=new THREE.MeshStandardMaterial({roughness:.5,side:THREE.DoubleSide,map:tex(8,64,x=>{x.fillStyle=M.id==='volcan'?'#1c1a20':'#f4f4f2';x.fillRect(0,0,8,64);x.fillStyle=M.id==='volcan'?'#ff7a1a':'#d81e2c';x.fillRect(0,0,8,32)})});cm.map.wrapT=THREE.RepeatWrapping;let a=null;for(let s=0;s<=L;s+=2){const k=s<L-1&&ok(s);if(k&&a===null)a=s;if(!k&&a!==null){if(s-a>12)for(const d of[-1,1]){const S=range(a,s-2,2),m=sweep(S.map((q,i)=>{const e=ss(0,2,min(i,S.length-1-i));return[[8,-.12],[8.12,.1],[8.55,.15],[9.05,.07],[9.2,-.3]].map(([o,v])=>rp(q,d*o,v>0?v*e:v))}),cm,0),u=m.geometry.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,.5,S[floor(i/5)]/3.2)}a=null}}}\n // turbos :"),
("inst(new THREE.CylinderGeometry(.05,.05,1.7,6),new THREE.MeshStandardMaterial({color:0xe2352b,roughness:.7}),floor(L/22)*2,(i,D)=>{const s=floor(i/2)*22+8,o=(i%2?1:-1)*9.8","inst(new THREE.CylinderGeometry(.05,.05,1.7,6),new THREE.MeshStandardMaterial({color:0xe2352b,roughness:.7}),floor(L/44)*2,(i,D)=>{const s=floor(i/2)*44+8,o=(i%2?1:-1)*11.2"),
(" // pièces\n"," // boîtes à objets\n boxes=[];for(let r=0;r<6;r++){let s=(r+.32)/6*L,k=0;while(k++<40&&!(free(s-4,s+4)&&s>150))s+=6;if(k<40)for(const o of[-5,-1.7,1.7,5]){const a=at(s,o);boxes.push({x:a.x,y:gh(s,o,a.x,a.z)+1.15,z:a.z,t:0})}}\n boxM=new THREE.InstancedMesh(boxG,boxMat,boxes.length);boxM.frustumCulled=false;world.add(boxM);boxI=new THREE.InstancedMesh(boltG,boltMat,boxes.length);boxI.frustumCulled=false;world.add(boxI);\n // pièces\n"),
("coinMesh.instanceMatrix.needsUpdate=true;","coinMesh.instanceMatrix.needsUpdate=true;boxes.forEach((b,i)=>{const k=b.t>0?.0001:min(1,.2-b.t*2);cD.position.set(b.x,b.y+sin(t*2+i)*.12,b.z);cD.rotation.set(t*.9+i,t*1.3+i,0);cD.scale.setScalar(k);cD.updateMatrix();boxM.setMatrixAt(i,cD.matrix);cD.rotation.set(0,t*2,0);cD.updateMatrix();boxI.setMatrixAt(i,cD.matrix)});cD.rotation.set(0,0,0);boxM.instanceMatrix.needsUpdate=boxI.instanceMatrix.needsUpdate=true;"),
("let world,far$,","let boxes=[],boxM,boxI;\nconst boxG=new THREE.BoxGeometry(1.5,1.5,1.5),boltG=(()=>{const h=new THREE.Shape();[[.12,.5],[-.3,-.06],[-.02,-.06],[-.14,-.5],[.3,.1],[.02,.1]].forEach((p,i)=>i?h.lineTo(...p):h.moveTo(...p));return new THREE.ExtrudeGeometry(h,{depth:.12,bevelEnabled:false}).translate(0,0,-.06)})(),boltMat=new THREE.MeshBasicMaterial({color:new THREE.Color(2.4,2,1)}),boxMat=new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{t:time$},vertexShader:'varying vec2 u;varying vec3 n,w,l;void main(){u=uv;l=position;vec4 p=instanceMatrix*vec4(position,1.);w=p.xyz;n=mat3(instanceMatrix)*normal;gl_Position=projectionMatrix*viewMatrix*p;}',fragmentShader:'varying vec2 u;varying vec3 n,w,l;uniform float t;void main(){vec3 v=normalize(cameraPosition-w),N=normalize(n);float f=pow(1.-abs(dot(v,N)),2.);vec2 e=abs(u-.5);float b=smoothstep(.42,.45,max(e.x,e.y));vec3 c=.55+.45*cos(6.283*(l.x*.35+l.y*.3+l.z*.25+t*.35+vec3(0.,.33,.67)));gl_FragColor=vec4(mix(c*.9+f*.6,vec3(1.35),b*.75),.34+f*.3+b*.6);}'});\nlet world,far$,"),
])
# ---- voitures : kart + pilote
s=open('p3.js').read()
i=s.index("const cars=PL.map");
kart=r"""/* kart et pilote (casques originaux) */
const mvd=(g,x,y=0,z=0)=>g.translate(x,y,z),cap=(a,b,r)=>{const A=V(...a),B=V(...b),d=B.clone().sub(A),l=d.length();return new THREE.CapsuleGeometry(r,l,4,10).applyQuaternion(new THREE.Quaternion().setFromUnitVectors(V(0,1,0),d.normalize())).translate((a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2)};
const kPaint=merge([hull([[-.6,.44,.42,.17,.4],[.2,.46,.43,.15,.43],[.85,.42,.36,.16,.52],[1.3,.36,.27,.18,.46],[1.64,.2,.13,.23,.34]],4),...sym(k=>[mvd(hull([[-.66,.17,.14,.2,.5],[-.45,.25,.21,.15,.62],[0,.26,.22,.14,.62],[.45,.2,.16,.16,.5],[.7,.08,.06,.22,.36]],4),k*.6),mvd(hull([[1.2,.05,.05,.2,.36],[1.42,.06,.06,.13,.42],[1.72,.04,.04,.16,.34]],4,3,16),k*.83)]),
 hull([[1.4,.84,.82,.14,.25],[1.58,.84,.82,.13,.27],[1.76,.66,.62,.16,.24]],5),hull([[-1.44,.3,.24,.34,.7],[-1.25,.44,.35,.28,.9],[-.9,.46,.36,.24,.95],[-.58,.34,.28,.26,.8]],4),...sym(k=>[mvd(hull([[-1.45,.13,.12,.72,.78],[-1.1,.2,.19,.74,.83],[-.7,.12,.1,.7,.76]],4,3,18),k*.86)])]);
const kDark=merge([hull([[-1.4,.62,.62,.15,.22],[0,.82,.82,.12,.18],[1.4,.6,.6,.14,.2]],6),hull([[-1.74,.6,.58,.26,.42],[-1.6,.74,.72,.2,.48],[-1.46,.68,.66,.24,.44]],4),hull([[-.62,.27,.22,.42,1.0],[-.52,.33,.29,.38,1.12],[-.4,.28,.25,.4,1.06]],4,3,24),cyl(.05,1.7,0,.36,-.95,0,PI/2),cyl(.045,1.6,0,.3,1.0,0,PI/2),cap([0,.5,.75],[0,.84,.42],.035),new THREE.TorusGeometry(.2,.035,8,24).rotateX(-.75).translate(0,.88,.4)]);
const kChrome=merge(sym(k=>[new THREE.CylinderGeometry(.13,.09,.62,18,1,true).rotateX(-1.05).translate(k*.27,.72,-1.6),new THREE.TorusGeometry(.13,.025,8,20).rotateX(PI/2-1.05).translate(k*.27,.875,-1.87),cap([k*.27,.42,-1.2],[k*.27,.58,-1.36],.08)]));
const kGlow=merge(sym(k=>[new THREE.CircleGeometry(.115,18).rotateX(-PI/2-1.05).translate(k*.27,.86,-1.83)])),kRed=merge(sym(k=>[box(.2,.07,.05,k*.5,.36,-1.74)]));
const dSuit=merge([new THREE.SphereGeometry(.31,20,14).scale(1,1.22,.8).translate(0,.86,-.2),...sym(k=>[cap([k*.27,1.02,-.18],[k*.33,.84,.08],.085),cap([k*.33,.84,.08],[k*.19,.9,.33],.075)])]),dGlove=merge([...sym(k=>[new THREE.SphereGeometry(.1,12,10).translate(k*.18,.92,.38)]),new THREE.CylinderGeometry(.1,.13,.12,14).translate(0,1.2,-.18)]);
const hY=1.47,dHelm=merge([new THREE.SphereGeometry(.335,28,20).scale(1,.98,1.06).translate(0,hY,-.14),new THREE.TorusGeometry(.27,.05,8,24).rotateX(PI/2).translate(0,hY-.22,-.13)]),dVis=new THREE.SphereGeometry(.345,24,12,PI*.12,PI*.76,PI*.36,PI*.24).scale(1,.98,1.07).translate(0,hY,-.135);
const HAT={cat:()=>sym(k=>[new THREE.ConeGeometry(.13,.27,14).rotateZ(-k*.35).translate(k*.2,hY+.36,-.16)]),bear:()=>sym(k=>[new THREE.SphereGeometry(.12,14,10).scale(1,1,.6).translate(k*.25,hY+.28,-.16)]),horn:()=>sym(k=>[new THREE.TorusGeometry(.17,.055,8,14,PI*.62).rotateZ(k>0?-.5:PI*.88).translate(k*.36,hY+.2,-.14)]),fin:()=>[-.42,-.28,-.12,.04,.17].map((z,i)=>new THREE.ConeGeometry(.075,[.2,.27,.32,.28,.19][i],10).scale(.6,1,1.2).rotateX((z+.14)*1.6).translate(0,hY+[.2,.34,.42,.4,.32][i],z-.02)),ant:()=>[cyl(.018,.3,0,hY+.45,-.14),new THREE.SphereGeometry(.085,14,10).translate(0,hY+.64,-.14)],bun:()=>sym(k=>[cap([k*.12,hY+.3,-.14],[k*.17,hY+.68,-.2],.075)])};
const DR=[['bear','#7a4a2a','#1d6b45'],['bun','#f4f4f8','#e56a9a'],['fin','#1a49e0','#ffcf2e'],['cat','#ffffff','#f07a10'],['horn','#c91f2c','#2a2a34'],['ant','#7b36d8','#38d6b0']];
"""
s=s[:i]+kart+s[i:]
open('p3.js','w').write(s)
ed('p3.js',[
("g.add(b);const red=","g.add(b);const br=new THREE.Group(),bk=new THREE.Group();b.add(br,bk);const red="),
("q.castShadow=!!sh;b.add(q);return q}","q.castShadow=!!sh;br.add(q);return q}"),
("scene.add(g);return{...d,i,g,b,cap,ao,","""for(const w of wh)w.r=1;
 const D=DR[i],kd=(ge,m,p=bk)=>{const q=new THREE.Mesh(ge,m);q.castShadow=true;p.add(q);return q},gl=(c,r=.3)=>new THREE.MeshStandardMaterial({color:c,roughness:r,envMapIntensity:.9}),glowM=new THREE.MeshBasicMaterial({color:0x331005,side:THREE.DoubleSide}),drv=new THREE.Group(),hd=new THREE.Group();
 kd(kPaint,paint).receiveShadow=true;kd(kDark,mKD);kd(kChrome,mKC);kd(kGlow,glowM);kd(kRed,red);bk.add(drv);kd(dSuit,gl(D[2],.75),drv);kd(dGlove,gl('#f4f4f6',.6),drv);drv.add(hd);hd.position.set(0,hY,-.14);const hm=new THREE.Group();hm.position.set(0,-hY,.14);hd.add(hm);kd(dHelm,gl(D[1],.18),hm);kd(dVis,mVis,hm);const hat=gl(D[0]==='fin'||D[0]==='ant'?D[2]:D[1],.35);kd(merge(HAT[D[0]]()),hat,hm);
 {const q=new THREE.Mesh(new THREE.PlaneGeometry(.44,.28),pm);q.position.set(0,.62,-1.475);q.rotation.set(.12,PI,0);bk.add(q)}
 const fl=new THREE.Group();for(const k of[1,-1]){const q=new THREE.Mesh(flG,flM);q.position.set(k*.27,.9,-1.92);q.rotation.x=-1.05-PI/2+.55;fl.add(q)}bk.add(fl);fl.visible=false;
 const bub=new THREE.Mesh(bubG,bubM);bub.position.y=.95;bub.visible=false;g.add(bub);
 const wk=[[.8,1.0,.3,.32],[-.8,1.0,.3,.32],[.86,-.98,.38,.44],[-.86,-.98,.38,.44]].map(p=>{const h=new THREE.Group(),s=new THREE.Group(),t=new THREE.Mesh(gKT,mTyre),r=new THREE.Mesh(gKR,mRim);for(const m of[t,r])m.scale.set(p[3],p[2],p[2]);t.castShadow=true;s.add(t,r);h.add(s);h.position.set(p[0],p[2],p[1]);g.add(h);return{h,s,r:.34/p[2]}});
 scene.add(g);return{...d,i,g,b,br,bk,drv,hd,fl,bub,glowM,wk,hm:hm.children[0].material,cap,ao,"""),
("const me=cars.find(c=>c.me);","""const me=cars.find(c=>c.me);
if(!save.veh)save.veh='kart';const dirtA=()=>save.veh==='kart'?.9:M.da;
function setVeh(v){save.veh=v;for(const c of cars){c.bk.visible=v==='kart';c.br.visible=v!=='kart';for(const w of c.wk)w.h.visible=v==='kart';for(const w of c.wh)w.h.visible=v!=='kart'}if(M)U0.da.value=dirtA()}"""),
("c.wh.forEach((w,i)=>{w.s.rotation.x=c.spin%6.2832;if(i<2)w.h.rotation.y=c.sw});","(save.veh==='kart'?c.wk:c.wh).forEach((w,i)=>{w.s.rotation.x=c.spin*w.r%6.2832;if(i<2)w.h.rotation.y=c.sw});{const dy=(c.dr||0)*.42;c.dv=(c.dv||0)+(dy-(c.dv||0))*.18;c.b.rotation.y=c.dv+(c.spT>0?(1-c.spT/1.1)**.7*12.566:0);for(const w of save.veh==='kart'?c.wk:c.wh)w.h.position.x;c.drv.rotation.z=-c.sw*.35;c.drv.rotation.y=c.sw*.25;c.hd.rotation.y=c.sw*.7+c.dv*.5;const bo=c.boost>0;c.fl.visible=bo;if(bo){const z=.85+Math.random()*.4;c.fl.children.forEach(f=>f.scale.set(1,z,1))}bo?c.glowM.color.setRGB(5,2,.4):c.glowM.color.setRGB(.25,.08,.03);c.bub.visible=c.sh>0&&(c.sh>1.5||c.sh%.3>.12)}"),
("const PN=touch","""const mKD=new THREE.MeshStandardMaterial({color:0x1b1c22,roughness:.55}),mKC=new THREE.MeshStandardMaterial({color:0xdfe3ea,roughness:.18,metalness:.9,side:THREE.DoubleSide}),mVis=new THREE.MeshStandardMaterial({color:0x0a0d18,roughness:.08,metalness:.4,envMapIntensity:1.5,side:THREE.DoubleSide});
const PN=touch""") if False else ("const DR=[['bear'","""const mKD=new THREE.MeshStandardMaterial({color:0x1b1c22,roughness:.55}),mKC=new THREE.MeshStandardMaterial({color:0xdfe3ea,roughness:.18,metalness:.9,side:THREE.DoubleSide}),mVis=new THREE.MeshStandardMaterial({color:0x0a0d18,roughness:.08,metalness:.4,envMapIntensity:1.5,side:THREE.DoubleSide});
const gKT=(()=>{const p=[];for(const[x,y]of[[-.5,.55],[-.5,.86],[-.42,.97],[-.2,1],[.2,1],[.42,.97],[.5,.86],[.5,.55]])p.push(new THREE.Vector2(y,x));return new THREE.LatheGeometry(p,32).rotateZ(PI/2)})(),gKR=merge([cyl(.58,.8,0,0,0,0,PI/2,.58,24),...[0,1,2,3,4].map(i=>box(1.02,.16,1.0,0,0,0,i*PI/5)),cyl(.18,1.1,0,0,0,0,PI/2,.18,14)]);
const flG=new THREE.ConeGeometry(.12,1.1,14,1,true).translate(0,.55,0),flM=new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide,vertexShader:'varying float y;void main(){y=uv.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying float y;void main(){gl_FragColor=vec4(mix(vec3(1.2,2.2,5.),vec3(5.,1.6,.2),smoothstep(0.,.5,y)),pow(1.-y,1.4)*.8);}'}),bubG=new THREE.SphereGeometry(1.95,32,20),bubM=new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{t:time$},vertexShader:'varying vec3 n,w;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;n=mat3(modelMatrix)*normal;gl_Position=projectionMatrix*viewMatrix*p;}',fragmentShader:'varying vec3 n,w;uniform float t;void main(){float f=pow(1.-abs(dot(normalize(cameraPosition-w),normalize(n))),2.5);vec3 c=.6+.4*cos(6.283*(f+n.y*.4+t*.3+vec3(0.,.33,.67)));gl_FragColor=vec4(c*1.5,.05+f*.75);}'});
const DR=[['bear'"""),
# état
("boost:0,stun:0,","boost:0,stun:0,dr:0,ch:0,spT:0,inv:0,sh:0,it:null,rl:0,ut:0,"),
("coins.forEach(c=>c.on=1);cars.forEach((c,i)","coins.forEach(c=>c.on=1);boxes.forEach(b=>b.t=-9);shots.length=traps.length=0;cars.forEach((c,i)"),
("if(c.loop)return ride(c,dt,st);","if(c.loop)return ride(c,dt,st);if(c.spT>0){c.spT-=dt;st=0;brk=0;vm=11}"),
("const yaw=c.steer*(c.air?.35:1)*","const yaw=c.steer*(c.dr?1.12:1)*(c.air?.35:1)*"),
("c.stun>0?1.3:","c.stun>0?1.3:c.dr?3:"),
("if(c===me&&!auto)drive(c,dt,key.l-key.r,key.b,VMAX+me.draft);","if(c===me&&!auto){let st=key.l-key.r;if(c.dr){if(!key.b||c.air||c.loop||c.v<14||c.spT>0){const l=lvl(c.ch);if(l&&!(c.spT>0)){c.boost=[0,.7,1.2,1.9][l];whoosh()}c.dr=0;c.ch=0}else{const o=lvl(c.ch);c.ch+=dt*(st===c.dr?1.25:st?.6:.9);if(lvl(c.ch)>o)beep(500+o*220,.06,.09);st=c.dr*.78+st*.42}}else if(key.b&&st&&c.v>16&&!c.air&&!c.loop&&!(c.spT>0)){c.dr=st;c.ch=0}drive(c,dt,st,key.b&&!c.dr&&!st?1:0,VMAX+me.draft)}"),
("collide();\n if(state==='race')","collide();items(dt);\n if(state==='race')"),
(" trail(me);const dr=exp"," fx(dt);trail(me);const dr=exp"),
("D=M.dust[2];","D=M.dust[2]*(abs(c.o)>7.6||c.dr?1:M.id==='neige'?.75:.35);"),
("if(rnd()<f*(rear?(mine?1:.45):(mine?.55:.15)))","if((M.id==='neige'||abs(c.o)>8)&&rnd()<f*(rear?(mine?.7:.3):(mine?.35:.1)))"),
(".03+rnd()*.075,.9,0)",".02+rnd()*.05,.85,0)"),
("function step(dt){",r"""const lvl=c=>c>2.5?3:c>1.45?2:c>.65?1:0,LC=[[1,1,1],[.5,1.6,5],[5,1.9,.3],[3.4,.7,5]];
/* étincelles colorées */
const SN=420,xp=new Float32Array(SN*3),xc=new Float32Array(SN*4),xv=new Float32Array(SN*3),xl=new Float32Array(SN);let xi=0;const xG=new THREE.BufferGeometry();xG.setAttribute('position',new THREE.BufferAttribute(xp,3));xG.setAttribute('q',new THREE.BufferAttribute(xc,4));
const xM=new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,uniforms:{h:pM.uniforms.h},vertexShader:'attribute vec4 q;uniform float h;varying vec4 c;void main(){c=q;vec4 m=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;gl_PointSize=min(.17*h/max(-m.z,.5),h*.03)*step(.01,q.w);}',fragmentShader:'varying vec4 c;void main(){float r=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(c.rgb,c.w*pow(max(0.,1.-r),1.5));}'}),xP=new THREE.Points(xG,xM);xP.frustumCulled=false;scene.add(xP);
function spark(x,y,z,vx,vy,vz,c){const i=xi=(xi+1)%SN;xp.set([x,y,z],i*3);xv.set([vx,vy,vz],i*3);xc.set([...c,1],i*4);xl[i]=1}
function fx(dt){for(const c of cars){const s=sin(c.a),q=cos(c.a);if(c.dr&&rnd()<.9)for(const k of[1,-1]){const l=lvl(c.ch),X=c.x+q*k*.9-s*1.2,Z=c.z-s*k*.9-q*1.2;for(let j=0;j<(l?2:1);j++)if(l||rnd()<.25)spark(X,c.y+.12,Z,c.vx*.8+rnd()*5-2.5+q*k*2,1+rnd()*4,c.vz*.8+rnd()*5-2.5-s*k*2,LC[l])}}
 for(let i=0;i<SN;i++)if(xl[i]>0){xl[i]-=dt*2.6;const k=i*3;xv[k+1]-=12*dt;for(let j=0;j<3;j++)xp[k+j]+=xv[k+j]*dt;xc[i*4+3]=max(0,xl[i])}xG.attributes.position.needsUpdate=xG.attributes.q.needsUpdate=true}
/* objets */
const shots=[],traps=[],ITEMS=['turbo','comete','piege','bulle','onde'];
const shM=[0,1,2,3,4,5].map(()=>{const m=new THREE.Mesh(new THREE.IcosahedronGeometry(.55,2),new THREE.MeshBasicMaterial({color:new THREE.Color(.6,2.2,5)}));m.visible=false;scene.add(m);return m}),trM=[0,1,2,3,4,5,6,7].map(()=>{const m=new THREE.Mesh(merge([new THREE.SphereGeometry(.5,18,12).translate(0,.5,0),...range(0,1,1/7).slice(0,7).flatMap((k,i)=>[new THREE.ConeGeometry(.13,.4,8).rotateX(PI/2).translate(0,0,.62).rotateX(-.35).rotateY(i/7*2*PI).translate(0,.5,0)]),new THREE.ConeGeometry(.13,.4,8).translate(0,1.12,0)]),new THREE.MeshStandardMaterial({color:0x6a1fd0,roughness:.25,emissive:0x2a0660,envMapIntensity:1.1}));m.castShadow=true;m.visible=false;scene.add(m);return m});
function hit(c,t=1.1){if(c.inv>0||c.loop||c.done)return;if(c.sh>0){c.sh=0;c.inv=1;ding();return}c.spT=t;c.inv=3;c.dr=0;c.ch=0;c.boost=0;c.vx*=.6;c.vz*=.6;for(let i=0;i<26;i++)spark(c.x,c.y+.8,c.z,c.vx*.7+rnd()*14-7,2+rnd()*7,c.vz*.7+rnd()*14-7,LC[1+i%3]);if(c===me){say('Touché !','',700);shake=1;thud(5)}}
function use(c){const k=c.it;if(!k||c.loop||c.spT>0)return;c.it=null;const mine=c===me;if(k==='turbo'){c.boost=1.8;if(mine)whoosh()}else if(k==='comete'){if(shots.length<6)shots.push({s:c.s+3.5,o:c.o,v:max(c.v,30)+28,own:c,t:3.2});if(mine)beep(700,.1)}else if(k==='piege'){if(traps.length>7)traps.shift();const p=at(c.s-3.4,c.o);traps.push({x:p.x,y:gh(c.s-3.4,c.o,p.x,p.z),z:p.z,own:c,t:.5});if(mine)beep(260,.1)}else if(k==='bulle'){c.sh=8;if(mine)ding()}else{const o=order(),n=o.indexOf(c);o.slice(0,n).forEach(d=>hit(d,.8));if(mine){beep(180,.3);say('Onde de choc !','',700)}}}
function items(dt){if(state!=='race'&&state!=='end')return;const o=order();
 for(const b of boxes){b.t-=dt;if(b.t<=0)for(const c of cars)if((c.x-b.x)**2+(c.z-b.z)**2<3.2&&abs(c.y+.9-b.y)<2.4){b.t=3.5;for(let i=0;i<10;i++)spark(b.x,b.y,b.z,c.vx*.8+rnd()*8-4,rnd()*6,c.vz*.8+rnd()*8-4,LC[1+i%3]);if(!c.it&&!(c.rl>0)){c.rl=c===me?.9:.3;if(c===me)ding()}break}}
 for(const c of cars){c.inv-=dt;c.sh-=dt;if(c.rl>0){c.rl-=dt;if(c.rl<=0){const p=o.indexOf(c),r=rnd();c.it=p===0?(r<.5?'piege':r<.85?'bulle':'turbo'):p<3?(r<.35?'comete':r<.6?'turbo':r<.8?'piege':'bulle'):(r<.42?'turbo':r<.72?'comete':r<.84?'bulle':r<.9?'piege':'onde');c.ut=1.2+rnd()*4;if(c===me)beep(880,.08,.1)}}
  if(c!==me&&c.it&&!c.done){c.ut-=dt;if(c.ut<=0){const a=cars.some(d=>d!==c&&d.s-c.s>6&&d.s-c.s<60),b=cars.some(d=>d!==c&&c.s-d.s>4&&c.s-d.s<35);if(c.it==='comete'&&!a||c.it==='piege'&&!b)c.ut=.6;else if(!(c.it==='onde'&&level===0))use(c)}}}
 for(let i=shots.length-1;i>=0;i--){const h=shots[i];h.t-=dt;let tg=null,b=70;for(const c of cars)if(c!==h.own&&!c.loop){const g=c.s-h.s;if(g>-2&&g<b){b=g;tg=c}}if(tg)h.o+=clamp(tg.o-h.o,-9*dt,9*dt);const s0=h.s;h.s+=h.v*dt;const p=at(h.s,h.o);h.x=p.x;h.z=p.z;h.y=gh(h.s,h.o,p.x,p.z)+.65;spark(h.x,h.y,h.z,rnd()*2-1,rnd()*2,rnd()*2-1,LC[1]);let dead=h.t<=0||FT.loops.some(l=>near(h.s,l.s)>=0&&near(s0,l.s)<0)||h.y<-9&&FT.jumps.some(j=>j.g&&near(h.s,j.s)>0&&near(h.s,j.s)<j.g);if(tg&&abs(tg.s-h.s)<2.3&&abs(tg.o-h.o)<1.6&&abs(tg.y-h.y)<3){hit(tg);if(h.own===me&&tg!==me)say('Dans le mille !','',700);dead=true}if(dead)shots.splice(i,1)}
 for(let i=traps.length-1;i>=0;i--){const t=traps[i];t.t-=dt;for(const c of cars)if((t.t<0||c!==t.own)&&(c.x-t.x)**2+(c.z-t.z)**2<2.4&&abs(c.y-t.y)<1.8&&!c.loop){hit(c);if(t.own===me&&c!==me)say('Piégé !','',700);traps.splice(i,1);break}}}
function showItems(t){shM.forEach((m,i)=>{const h=shots[i];m.visible=!!h&&h.x!==undefined;if(m.visible)m.position.set(h.x,h.y,h.z)});trM.forEach((m,i)=>{const h=traps[i];m.visible=!!h;if(h){m.position.set(h.x,h.y,h.z);m.rotation.y=t}})}
function step(dt){"""),
])
s=open('p3.js').read()
i=s.index("$('seg').innerHTML");j=s.index("let mt;function say",i);s=s[:i]+s[j:]
i=s.index("let ht=0,lk='';function hud(){");j=s.index("const o=order(),kh",i) if "const o=order(),kh" in s[i:i+80] else i
j=s.index("function finish(){",i)
s=s[:i]+r"""const IC={turbo:'<path fill="#ffb21e" d="M13 1 4 14h6l-2 9 11-14h-7z"/>',comete:'<path fill="#7fd0ff" d="M2 22 11 9l4 4z"/><circle cx="15.5" cy="8.5" r="6" fill="#2f9bff"/><circle cx="14" cy="7" r="2" fill="#fff"/>',piege:'<path fill="#a65cff" d="m12 1 2.6 5L20 4l-1.600 5.400L23 12l-4.600 2.600L20 20l-5.400-2L12 23l-2.600-5L4 20l1.600-5.400L1 12l4.600-2.600L4 4l5.400 2z"/><circle cx="12" cy="12" r="3.600" fill="#fff"/>',bulle:'<circle cx="12" cy="12" r="10" fill="#5fe0c8" fill-opacity=".45" stroke="#b8fff0" stroke-width="2"/><path d="M6 10a7 7 0 0 1 5-4" stroke="#fff" stroke-width="2.400" fill="none" stroke-linecap="round"/>',onde:'<g fill="none" stroke="#ff5a6e" stroke-width="2.600"><circle cx="12" cy="12" r="3"/><circle cx="12" cy="12" r="6.500"/><circle cx="12" cy="12" r="10"/></g>'};
let ht=0,lk='',ik;function hud(){const o=order(),p=o.indexOf(me)+1;$('pos').innerHTML=p+`<sup>${p===1?'er':'e'}</sup>`;$('pos').dataset.p=p;$('v').textContent=Math.round(me.v*3.6);
 $('lap').textContent=`Tour ${clamp(me.lap,1,LAPS)}/${LAPS}`;$('tim').textContent=fmt(max(0,time));const k=o.map(c=>c.i).join()+me.c;if(k!==lk){lk=k;$('live').innerHTML=o.map((c,i)=>`<li class="${c.me?'me':''}"><b>${i+1}</b><span class="dot" style="background:${c.c}"></span>${c.n}</li>`).join('')}
 const q=me.rl>0?ITEMS[floor(time*12)%5]:me.it;if(q!==ik){ik=q;$('ki').innerHTML=q?`<svg viewBox="0 0 24 24">${IC[q]}</svg>`:'';$('ki').classList.toggle('has',!!me.it)}$('ki').classList.toggle('has',!!me.it);drawMap()}
"""+s[j:]
open('p3.js','w').write(s)
ed('p3.js',[("mx.arc(x,y,c.me?6.5:4.6,0,7)","mx.arc(x,y,c.me?6.5:4.6,0,7)")])
s=open('p4.js').read()
s=s.replace("U0.da.value=M.da;","U0.da.value=dirtA();").replace("U0.da.value=max(M.da,.3);","U0.da.value=max(dirtA(),.3);")
s=s.replace("KM={ArrowLeft:'l',q:'l',a:'l',ArrowRight:'r',d:'r',ArrowDown:'b',s:'b',' ':'b'};","KM={ArrowLeft:'l',q:'l',a:'l',ArrowRight:'r',d:'r',ArrowDown:'b',s:'b',Shift:'b'};\n$('ki').addEventListener('pointerdown',e=>{e.preventDefault();if(state==='race')use(me)});addEventListener('keydown',e=>{if((e.key===' '||e.key==='ArrowUp')&&!e.repeat&&state==='race'){e.preventDefault();use(me)}});")
s=s.replace("'Accélération automatique. Pousse tes rivaux, ramasse les pièces.':'Flèches pour tourner, bas pour freiner. Accélération automatique.'","'Tourne en gardant Drift appuyé, puis lâche pour un turbo.':'Flèches pour tourner, bas pour drifter, espace pour lancer un objet.'")
s=s.replace("$('toshop').onclick=shop;","$('toshop').onclick=shop;const pv=()=>press('veh',b=>b.dataset.v===save.veh);for(const b of $('veh').children)b.onclick=()=>{setVeh(b.dataset.v);pv();U0.da.value=max(dirtA(),.3);store()};pv();")
open('p4.js','w').write(s)
ed('p5.js',[
("swim(t);","swim(t);showItems(t);"),
("r=(portrait?5.7:5.6)+k*.9","r=(portrait?5.7:5.6)-(save.veh==='kart'?.75:0)+k*.9"),
("size();setLv(save.lv);","setVeh(save.veh);size();setLv(save.lv);"),
("window.game={","window.game={use,"),
])
s=open('p5.js').read();print(s.count("new THREE.PerspectiveCamera"));
ed('p1.js',[("new THREE.PerspectiveCamera(62,1,.3,2600)","new THREE.PerspectiveCamera(62,1,.45,2600)")])
# HUD
h=open('head.html').read()
i=h.index("#bar{display:flex");j=h.index("#map{width:128px");h=h[:i]+"""#row{display:flex;justify-content:space-between;align-items:flex-start}
#pos{font-size:66px;font-weight:800;line-height:.9;letter-spacing:-.04em;color:#fff;-webkit-text-stroke:7px var(--night);paint-order:stroke fill;text-shadow:none;font-style:italic;padding:2px 8px 0 4px}#pos sup{font-size:.42em;vertical-align:top;position:relative;top:4px}
#pos[data-p="1"]{color:#ffd23a}#pos[data-p="2"]{color:#dfe6f2}#pos[data-p="3"]{color:#f0a460}
.tag{display:inline-flex;align-items:center;height:30px;padding:0 12px;border-radius:15px;background:rgba(27,36,64,.62);font-size:15px;text-shadow:none}
#lft{display:flex;flex-direction:column;align-items:flex-start;gap:7px}#rgt{display:flex;flex-direction:column;align-items:flex-end;gap:5px}
"""+h[j:]
i=h.index("#pad{position:fixed");j=h.index("#pad button.on",i);h=h[:i]+"""#pad{position:fixed;left:0;right:0;bottom:calc(env(safe-area-inset-bottom) + 20px);display:flex;justify-content:space-between;align-items:flex-end;padding:0 14px}
#pad>div{display:flex;gap:10px}#pad>div:last-child{flex-direction:column;align-items:center}
#pad button{width:86px;height:86px;border-radius:50%;background:rgba(27,36,64,.45);box-shadow:inset 0 0 0 3px rgba(255,255,255,.7);display:grid;place-items:center;font-size:18px;font-weight:800;padding:0}
#pad #kb{width:100px;height:100px;background:rgba(230,60,40,.62)}
"""+h[j:]
h=h.replace("#tools{position:fixed;","#ki{position:fixed;right:calc(env(safe-area-inset-right) + 23px);bottom:calc(env(safe-area-inset-bottom) + 134px);width:82px;height:82px;border-radius:24px;background:rgba(27,36,64,.5);box-shadow:inset 0 0 0 3px rgba(255,255,255,.55);display:grid;place-items:center;padding:0}#ki svg{width:52px;height:52px}#ki.has{box-shadow:inset 0 0 0 4px #ffd23a,0 0 22px rgba(255,200,60,.6);background:rgba(27,36,64,.75)}\n#spd{position:fixed;left:0;right:0;bottom:calc(env(safe-area-inset-bottom) + 116px);text-align:left;padding-left:22px;pointer-events:none;font-size:26px;font-weight:800;font-style:italic;text-shadow:0 1px 6px rgba(20,20,50,.7);font-variant-numeric:tabular-nums}#spd small{font-size:13px;font-style:normal}\n#tools{position:fixed;",1)
i=h.index(' <div id="bar">');j=h.index('<div id="msg"',i);h=h[:i]+""" <div id="row"><div id="lft"><div id="pos">4</div><span class="tag" id="lap"></span><span class="tag"><i class="coin"></i><span id="pc">0</span></span></div>
 <div id="rgt"><span class="tag" id="tim"></span><canvas id="map" aria-label="Mini-carte du circuit"></canvas><ol id="live"></ol></div></div>
 <div id="spd"><span id="v">0</span> <small>km/h</small></div>
</div>
"""+h[j:]
i=h.index('<div id="pad" hidden>');j=h.index('<div id="tools"',i);svg=re.findall(r'<svg.*?</svg>',h[i:j]);h=h[:i]+f"""<div id="pad" hidden><div><button id="kl" aria-label="Tourner à gauche">{svg[0]}</button><button id="kr" aria-label="Tourner à droite">{svg[1]}</button></div><div><button id="kb">Drift</button></div></div>
<button id="ki" aria-label="Utiliser l’objet" hidden></button>
"""+h[j:]
h=re.sub(r"#tools\{position:fixed;[^}]*\}","#tools{position:fixed;left:calc(env(safe-area-inset-left) + 14px);top:calc(env(safe-area-inset-top) + 176px)}",h)
h=re.sub(r"#lap\{[^}]*\}","",h)
h=re.sub(r"@media\(max-height:500px\)\{.*?#live\{line-height:1\.45\}#msg\{top:26%\}","@media(max-height:500px){#pos{font-size:48px}#lft{gap:4px}#map{width:96px;height:112px}#live{display:none}#msg{top:26%}#tools{top:auto;bottom:128px;display:flex;gap:6px}#spd{padding-left:0;text-align:center;bottom:16px}#ki{right:134px;bottom:28px}",h,flags=re.S)
h=h.replace("#live{list-style:none;margin:0;padding:0;font-size:14px;line-height:1.65}","#live{list-style:none;margin:0;padding:5px 11px;font-size:13px;line-height:1.6;background:rgba(27,36,64,.5);border-radius:14px;text-shadow:none}#map{filter:drop-shadow(0 1px 3px rgba(20,20,50,.5))}")
h=h.replace(' <div id="sn"></div>',' <div id="sn"></div>\n <div id="veh" class="sg" role="group" aria-label="Véhicule"><button data-v="kart">Kart</button><button data-v="rallye">Rallye</button></div>')
h=h.replace("#lv{","#lv,.sg{",1).replace("#lv button{","#lv button,.sg button{").replace("#lv button[aria-pressed=true]{","#lv button[aria-pressed=true],.sg button[aria-pressed=true]{")
h=h.replace("chocs, turbos, pièces","karts et pilotes casqués, drift, objets à lancer, turbos, pièces")
open('head.html','w').write(h)
s=open('p4.js').read();s=s.replace("$('pad').hidden=!r||!touch}","$('pad').hidden=!r||!touch;$('ki').hidden=!r}");open('p4.js','w').write(s)
s=open('p3.js').read();s=s.replace("$('hud').hidden=$('pad').hidden=$('tools').hidden=true","$('hud').hidden=$('pad').hidden=$('tools').hidden=$('ki').hidden=true");open('p3.js','w').write(s)
a=open('asm.py').read()
a=a.replace('Z=sl("function size()"','''P=rr(P,"rgb*.16+","rgb*.07+");P=rr(P,"rgb*.2;","rgb*.07;");P=rr(P,"*.026*s.z","*.006*s.z");P=rr(P,"vec3(.93,1.0,1.06),c*vec3(1.03,1.,.94)","vec3(.97,1.0,1.03),c*vec3(1.01,1.,.98)");P=rr(P,"mix(vec3(l),c,1.);","mix(vec3(l),c,1.16);");P=rr(P,"r)*.5;","r)*.2;");P=rr(P,"*.022;","*.007;");P=rr(P,"*.085:0","*.035:0")
Z=sl("function size()"''')
open('asm.py','w').write(a)
