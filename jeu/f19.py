import re
exec(open('f1.py').read().split("ed('p1.js'")[0])
s=open('p1.js').read()
TX={'neige':"tx:{g:'snow',r:'grey',gs:7,rs:13,gt:[1.5,1.53,1.6],rt:[1.0,1.02,1.12],lo:.72,st:[.5,.72],road:[.92,.98,1.12],mt:'grey'}",
'lagon':"tx:{g:'sand',r:'pale',b:'grass',gs:6,rs:12,gt:[1.42,1.36,1.22],rt:[1,1,1],lo:0,st:[.5,.7],road:[1.25,1.24,1.22],mt:'grass'}",
'canyon':"tx:{g:'red',r:'cliff',gs:6,rs:17,gt:[1.55,1.25,1.0],rt:[1.25,1.15,1.05],lo:0,st:[.62,.86],road:[1.05,.98,.92],mt:'cliff'}",
'volcan':"tx:{g:'ash',r:'dark',gs:6,rs:12,gt:[.62,.56,.60],rt:[1.5,1.4,1.45],lo:0,st:[.62,.9],road:[.55,.53,.6],mt:'dark'}"}
for k,v in TX.items():
    a="{id:'%s',"%k;assert s.count(a)==1;s=s.replace(a,a+v+',')
i=s.index("function groundMat(o,road){");j=s.index("return m}",i)+9
s=s[:i]+r"""/* vraies textures photo (Poly Haven, CC0) */
const TXC={},TL=new THREE.TextureLoader(),tx=(n,srgb)=>TXC[n]||(TXC[n]=new Promise(ok=>TL.load('tx/'+n+'.webp',t=>{t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=touch?4:8;if(srgb)t.colorSpace=THREE.SRGBColorSpace;t.userData.keep=1;ok(TXC[n].t=t)},undefined,()=>{const t=new THREE.DataTexture(new Uint8Array(n.endsWith('_n')?[128,128,255,255]:[150,150,150,255]),1,1);t.needsUpdate=true;t.userData.keep=1;ok(TXC[n].t=t)})));
const txNames=m=>[...new Set(['road','road_n','wood','wood_n',m.tx.g,m.tx.g+'_n',m.tx.r,m.tx.r+'_n',m.tx.b||m.tx.g,(m.tx.b||m.tx.g)+'_n',m.tx.mt,m.tx.mt+'_n'])],loadTx=m=>Promise.all([...txNames(m).map(n=>tx(n,!n.endsWith('_n'))),tx('sky_'+m.id,1)]),T$=n=>TXC[n].t;
let nzT;function noiseT(){if(nzT)return nzT;const S=256,d=new Uint8Array(S*S*4);for(let y=0;y<S;y++)for(let x=0;x<S;x++){const u=x/S,v=y/S,k=(y*S+x)*4;d[k]=255*pf(u,v,4)/.94;d[k+1]=255*pf(u,v,17)/.94;d[k+2]=255*pf(v,u,9)/.94;d[k+3]=255}nzT=new THREE.DataTexture(d,S,S);nzT.wrapS=nzT.wrapT=THREE.RepeatWrapping;nzT.generateMipmaps=true;nzT.minFilter=THREE.LinearMipmapLinearFilter;nzT.magFilter=THREE.LinearFilter;nzT.needsUpdate=true;nzT.userData.keep=1;return nzT}
const TRI=`vec3 ww=abs(nn);ww.y=0.;ww=pow(ww,vec3(3.));ww/=ww.x+ww.z+.0001;`;
function groundMat(o,road){const m=new THREE.MeshStandardMaterial({...o,map:whiteT(),roughness:.9,envMapIntensity:.45}),X=M.tx,v3=a=>`vec3(${a.map(v=>v.toFixed(3))})`;m.customProgramCacheKey=()=>'g'+M.id+road;
 m.onBeforeCompile=s=>{Object.assign(s.uniforms,{tG:{value:T$(X.g)},tGn:{value:T$(X.g+'_n')},tR:{value:T$(X.r)},tRn:{value:T$(X.r+'_n')},tB:{value:T$(X.b||X.g)},tBn:{value:T$((X.b||X.g)+'_n')},tD:{value:T$('road')},tDn:{value:T$('road_n')},tZ:{value:noiseT()}});
 s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vW,vN2;').replace('#include <begin_vertex>','#include <begin_vertex>\nvW=position;vN2=normal;');
 s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vW,vN2;uniform sampler2D tG,tGn,tR,tRn,tB,tBn,tD,tDn,tZ;').replace('#include <color_fragment>',`#include <color_fragment>
 vec3 p=vW,nn=normalize(vN2);float vd=length(vViewPosition);vec4 z1=texture2D(tZ,p.xz*.0043),z2=texture2D(tZ,p.xz*.031);
 float e=${road?'smoothstep(9.,14.,abs(vMapUv.x-.5)*66.)':'1.'};
 vec2 gu=p.xz/${X.gs.toFixed(1)};vec3 alb=texture2D(tG,gu).rgb;alb=mix(alb,texture2D(tG,gu*.19+.3).rgb,.42);${X.lo?`alb=max(alb,vec3(${X.lo*.55}));`:''}alb*=${v3(X.gt)}*(.80+.38*z1.r+.14*z2.g);
 vec3 tn=texture2D(tGn,gu).xyz*2.-1.;vec3 wn=nn+vec3(tn.x,0.,tn.y)*.75;
 float st=1.-smoothstep(${X.st[0]},${X.st[1]},nn.y+(z2.r-.5)*.28);
 ${X.b?`float gr=smoothstep(.44,.54,z1.b*.55+z2.r*.45+(z2.g-.5)*.12)*smoothstep(-2.5,-1.2,p.y)*e*smoothstep(.7,.9,nn.y);if(gr>.01){vec3 ga=texture2D(tB,gu*.55).rgb;ga=mix(ga,texture2D(tB,gu*.13).rgb,.35)*vec3(1.35,1.5,1.15)*(.75+.5*z2.g);alb=mix(alb,ga,gr);tn=texture2D(tBn,gu*.55).xyz*2.-1.;wn=mix(wn,nn+vec3(tn.x,0.,tn.y)*.9,gr);}alb*=mix(1.,.5,smoothstep(-1.5,-2.5,p.y)*e);`:''}
 if(st*e>.01){${TRI}vec3 q=p/${X.rs.toFixed(1)};vec3 r1=texture2D(tR,q.zy).rgb*ww.x+texture2D(tR,q.xy).rgb*ww.z;r1=mix(r1,(texture2D(tR,q.zy*.23).rgb*ww.x+texture2D(tR,q.xy*.23).rgb*ww.z),.35)*${v3(X.rt)}*(.78+.45*z1.g);vec3 a1=texture2D(tRn,q.zy).xyz*2.-1.,a2=texture2D(tRn,q.xy).xyz*2.-1.;alb=mix(alb,r1,st*e);wn=mix(wn,nn+vec3(a2.x*ww.z,a1.y*ww.x+a2.y*ww.z,a1.x*ww.x)*1.1,st*e);}
 ${M.id==='volcan'?`float ck=abs(z2.r*.7+texture2D(tZ,p.xz*.11).g*.3-.5);float ht=smoothstep(2.6,-.4,p.y+2.8+z2.g*2.);totalEmissiveRadiance+=vec3(3.4,.55,.05)*smoothstep(.05*ht+.004,0.,ck)*e*smoothstep(.0,.4,ht+.06)+vec3(.9,.13,.01)*ht*ht*e;`:''}
 float inR=0.,wet=0.;${road?`
 float ro=(vMapUv.x-.5)*66.,ry=vMapUv.y*26.,ra=abs(ro),af=fwidth(ro)+.012,ay=fwidth(ry)+.02;float sno=${M.id==='neige'?'1.':'0.'};
 inR=(1.-smoothstep(8.-af,8.05+af,ra+sno*(z2.r-.5)*1.1))*smoothstep(.8,.97,vColor.r);
 vec2 du=p.xz/3.2;vec3 as=texture2D(tD,du).rgb;as=mix(as,texture2D(tD,du*.17).rgb,.4)*${v3(X.road)}*(1.45+.5*(z2.b-.5)+.4*(z1.g-.5));float fine=dot(as,vec3(.33));as*=1.-.20*exp(-pow((ra-2.7)/.8,2.));
 float wear=smoothstep(.02,.16,fine+.06*z2.g);
 as=mix(as,vec3(${M.rd[1]})*.84,smoothstep(7.22-af,7.22+af,ra)*(1.-smoothstep(7.5-af,7.5+af,ra))*.92*wear);
 float dm=mod(ry,10.);as=mix(as,vec3(${M.rd[2]})*.84,(1.-smoothstep(.13-af*.5,.13+af,ra))*smoothstep(0.,ay,dm)*(1.-smoothstep(4.6,4.6+ay,dm))*.92*wear);
 float sw=sno*smoothstep(.52,.64,z1.b*.5+z2.r*.32+smoothstep(3.,8.,ra)*.2+z2.g*.08);
 vec3 dn=texture2D(tDn,du).xyz*2.-1.;vec3 rn=nn+vec3(dn.x,0.,dn.y)*.45;as=mix(as,alb,sw*.92);rn=mix(rn,wn,sw);
 alb=mix(alb,as,inR);wn=mix(wn,rn,inR);inR*=1.-sw;`:''}
 diffuseColor.rgb*=alb;`)
 .replace('#include <normal_fragment_maps>','normal=normalize((viewMatrix*vec4(normalize(mix(wn,nn,smoothstep(40.,260.,vd)*.6)),0.)).xyz);')
 .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=mix(${M.id==='neige'?'.72':'.92'},.74,inR);'.replace("${M.id==='neige'?'.72':'.92'}",M.id==='neige'?'.72':'.92'))};return m}"""+s[j:]
# ciel photo
s=s.replace("q:{value:.6}};","q:{value:.6},im:{value:null},yw:{value:0},tt:{value:V(1,1,1)}};",1)
i=s.index("void main(){vec3 v=normalize(d);float y=max(v.y,0.);vec3 c=mix(a,b");j=s.index("gl_FragColor=vec4(c,1.);",i)
s=s[:i]+"""uniform sampler2D im;uniform float yw;uniform vec3 tt;
void main(){vec3 v=normalize(d);float y=asin(clamp(v.y,-1.,1.))/1.5708;vec2 u2=vec2(fract(atan(v.x,v.z)/6.28318+yw),clamp(y,.006,.995));
vec3 c=textureLod(im,u2,0.).rgb;float l=max(c.r,max(c.g,c.b));c*=1.+smoothstep(.9,1.,l)*1.4;c*=tt;c=mix(c,a,smoothstep(.0,-.05,v.y));float w=max(dot(v,s),0.);c+=g*pow(w,700.)*5.;
"""+s[j:]
open('p1.js','w').write(s)
# teintes de ciel + brume assortie
for k,(tt,fog,hz) in {'neige':('[1.02,1.04,1.1]','[0xb3c3da,.0012]','[.45,.54,.70]'),'lagon':('[1.0,1.08,1.16]','[0xb9d3e4,.0008]','[.46,.62,.76]'),'canyon':('[1.06,1.02,1.0]','[0xd0bfb0,.0011]','[.60,.56,.55]'),'volcan':('[.50,.23,.22]','[0x4c2d33,.0017]','[.20,.08,.08]')}.items():
    s=open('p1.js').read();i=s.index("{id:'%s'"%k);b=s[i:];b=re.sub(r"fog:\[.*?\]","fog:"+fog+",tt:"+tt,b,count=1);b=re.sub(r"hz:\[.*?\]","hz:"+hz,b,count=1);open('p1.js','w').write(s[:i]+b)
s=open('p2.js').read()
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:90]);s=s.replace(a,b)
r("skyU.q.value=M.cl;","skyU.q.value=M.cl;skyU.im.value=T$('sky_'+M.id);skyU.im.value.wrapT=THREE.ClampToEdgeWrapping;skyU.im.value.generateMipmaps=false;skyU.im.value.minFilter=THREE.LinearFilter;skyU.im.value.needsUpdate=true;skyU.yw.value={neige:.5947,lagon:.5,canyon:.5,volcan:.6079}[M.id]-atan2(SUN.x,SUN.z)/(2*PI);skyU.tt.value.set(...M.tt);")
i=s.index(" const[ra,rb,rs]=M.road");j=s.index(" {const os=[",i);s=s[:i]+s[j:]
s=re.sub(r"groundMat\(\{vertexColors:true,map:rc.*?\},1\)","groundMat({vertexColors:true},1)",s,count=1);s=re.sub(r"groundMat\(\{map:sc.*?\},0\)","groundMat({},0)",s,count=1)
# découpage du terrain et de la route pour ne dessiner que le visible
r("m.receiveShadow=true;world.add(m)}\n {const G=M.grid","m.receiveShadow=true;chunk(m,16)}\n {const G=M.grid")
r("m.receiveShadow=true;world.add(m)}\n // mer ou lave","m.receiveShadow=true;chunk(m,64,1)}\n // mer ou lave")
r("for(const k of['map','normalMap'])if(m[k])","for(const k of['map','normalMap'])if(m[k]&&!m[k].userData.keep)")
s=s.replace("function build(id){","""function chunk(m,n,grid){const g=m.geometry,ix=g.index.array,p=g.attributes.position,B=[];if(grid){const q=Math.round(sqrt(n)),S=1900/q;for(let i=0;i<n;i++)B.push([]);for(let i=0;i<ix.length;i+=3){const x=p.getX(ix[i])-CX+950,z=p.getZ(ix[i])-CZ+950,k=clamp(floor(x/S),0,q-1)*q+clamp(floor(z/S),0,q-1);B[k].push(ix[i],ix[i+1],ix[i+2])}}else{const c=Math.ceil(ix.length/3/n)*3;for(let i=0;i<ix.length;i+=c)B.push(ix.slice(i,i+c))}
 for(const b of B){if(!b.length)continue;const h=new THREE.BufferGeometry();for(const k in g.attributes)h.setAttribute(k,g.attributes[k]);h.setIndex(new THREE.BufferAttribute(new Uint32Array(b),1));const bx=new THREE.Box3(),v=V();for(let i=0;i<b.length;i+=3)bx.expandByPoint(v.fromBufferAttribute(p,b[i]));h.boundingSphere=bx.getBoundingSphere(new THREE.Sphere());h.boundingSphere.radius+=12;const q=new THREE.Mesh(h,m.material);q.receiveShadow=true;world.add(q)}}
function build(id){""",1)
# montagnes texturées
r("const fr=(body)=>`varying vec3 p,n;","const fr=(body)=>`varying vec3 p,n;uniform sampler2D tR,tG,tZ;")
i=s.index("void main(){vec3 q=p*vec3(.055,.035,.055)");j=s.index("vec3 c;${body}",i)
s=s[:i]+"""void main(){vec3 nn=normalize(n),ww=pow(abs(nn),vec3(3.));ww/=ww.x+ww.y+ww.z;vec3 q=p/${M.id==='canyon'?'74.':'56.'};
 #define TP(T,k) (texture2D(T,q.zy*k).rgb*ww.x+texture2D(T,q.xz*k).rgb*ww.y+texture2D(T,q.xy*k).rgb*ww.z)
 vec3 ta=TP(tR,1.),tb=TP(tR,3.1);float f0=clamp(dot(ta,vec3(.4))+dot(tb,vec3(.4))+texture2D(tZ,p.xz*.004).r*.5,0.,1.);vec3 d=vec3(dFdx(0.));float h0=dot(ta+tb*.6,vec3(.5));vec3 dpx=dFdx(p),dpy=dFdy(p);vec3 r1=cross(dpy,nn),r2=cross(nn,dpx);float det=dot(dpx,r1);vec3 gs=(r1*dFdx(h0)+r2*dFdy(h0))*sign(det);vec3 m=normalize(nn-clamp(gs/max(abs(det),1e-4)*9.,-1.,1.)*.8);float l=max(dot(m,s),0.);vec3 rk0=(ta*.65+tb*.35)*1.2;"""+s[j:]
r("mu={s:{value:SUN},","mu={tR:{value:T$(M.tx.mt)},tG:{value:T$(M.tx.g)},tZ:{value:noiseT()},s:{value:SUN},")
open('p2.js','w').write(s)
s=open('p1.js').read()
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:90]);s=s.replace(a,b)
r("c=mix(mix(vec3(.12,.085,.095),vec3(.21,.15,.14),f0)*(vec3(.55,.62,.95)+vec3(3.2,1.9,1.1)*l),","c=mix(rk0*vec3(1.05,1.05,1.2)*(vec3(.40,.50,.72)+vec3(1.7,1.5,1.25)*l),")
s=re.sub(r"vec3 gn=mix\(vec3\(\.02,\.06,\.015\).*?c=mix\(gn,vec3\(\.16,\.12,\.09\),sn\)\*\(.*?\*l\);","c=mix(rk0*vec3(.85,1.15,.7),vec3(.30,.26,.21)*(.6+f0),sn*.7)*(vec3(.42,.55,.72)+vec3(1.9,1.65,1.2)*l);",s,count=1)
s=re.sub(r"g:`float b=p\.y\*\.21\+f0\*2\.6;.*?c=rk\*\(.*?\*l\);`","g:`c=rk0*vec3(1.35,1.18,1.05)*(vec3(.42,.46,.60)+vec3(1.9,1.6,1.25)*l);`",s,count=1)
r("c=mix(vec3(.030,.024,.030),vec3(.075,.05,.05),f0)*(vec3(.9,.7,1.)+vec3(4.5,1.7,.8)*l)","c=rk0*vec3(2.3,1.9,2.1)*(vec3(.5,.4,.55)+vec3(2.6,1.2,.7)*l)")
open('p1.js','w').write(s)
s=open('p3.js').read()
r("roughness:.42,envMapIntensity:.75}),1,pu)","roughness:.24,envMapIntensity:1}),1,pu)");r("m.roughness=k.r||.42;m.envMapIntensity=k.e||.75","m.roughness=k.r||.24;m.envMapIntensity=k.e||1")
open('p3.js','w').write(s)
s=open('p2.js').read()
r("mode==1?'float q=sq(vP);","mode==1?'float q=da>.8?0.:sq(vP);") if s.count("mode==1?'float q=sq(vP);")==1 else None
r("mode==4?'float q=sq(vP*1.6);","mode==4?'float q=da>.8?0.:sq(vP*1.6);")
open('p2.js','w').write(s)
s=open('p4.js').read()
r("setTimeout(()=>{wet=null;build(id)","loadTx(MAPS.find(m=>m.id===id)||MAPS[0]).then(()=>{wet=null;build(id)")
i=s.index("loadTx(MAPS.find");j=s.index("},60)}",i);s=s[:j]+"})}"+s[j+6:]
open('p4.js','w').write(s)
s=open('p5.js').read()
# qualité adaptative : on coupe les effets avant la netteté
i=s.index(" if(dt>.03)slow++");j=s.index(" if(state==='grid'){count-=dt",i)
s=s[:i]+" if(dt>.026)slow+=dt>.045?2:1;else slow=max(0,slow-.6);if(slow>70){slow=0;ql++;if(ql===1){sun.shadow.mapSize.set(1024,1024);if(sun.shadow.map){sun.shadow.map.dispose();sun.shadow.map=null}mF.uniforms.lite.value=1}else if(ql<6&&pr>PMIN){pr=max(PMIN,pr*.88);size()}}\n"+s[j:]
r("let hb=0,","let ql=0;const PMIN=min(devicePixelRatio||1,touch?1.15:1);let hb=0,")
open('p5.js','w').write(s)
a=open('asm.py').read()
a=a.replace('Z=sl("function size()"','''P=rr(P,"uw:{value:0},tm","uw:{value:0},lite:{value:0},tm");P=rr(P,"tm,ex,uw;","tm,ex,uw,lite;");P=rr(P,"for(int i=0;i<9;i++)c+=texture2D(t,u-d*bl*(float(i)+n-.5)/9.).rgb;c/=9.;","if(bl<.0004||lite>.5)c=texture2D(t,u).rgb;else{for(int i=0;i<6;i++)c+=texture2D(t,u-d*bl*(float(i)+n-.5)/6.).rgb;c/=6.;}");P=rr(P,"if(s.z>0.){","if(s.z>0.&&lite<.5){");P=rr(P,"i<18","i<9");P=rr(P,"/22.;","/11.;");P=rr(P,"*.006*s.z","*.012*s.z")
Z=sl("function size()"''')
open('asm.py','w').write(a)
