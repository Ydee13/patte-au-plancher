import re
exec(open('f1.py').read().split("ed('p1.js'")[0])
s=open('p3.js').read()
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:90]);s=s.replace(a,b)
i=s.index("const gKT=(()=>");
s=s[:i]+"""/* voitures modélisées sous Blender : géométrie compacte, ombrage précalculé */
function carGeo(k,ok){const P=[],N=[],C=[],Q=[],I=[];let b=0;const D=CARS[k];for(const m in D){if(!ok(m))continue;const o=D[m],p=b64(o.p,Int16Array),n=b64(o.n,Int8Array),a=b64(o.a,Uint8Array),x=b64(o.i,Uint16Array),pt=m==='paint',c=o.m;for(let i=0;i<p.length;i++){P.push(p[i]/12000);N.push(n[i]/127)}for(let i=0;i<a.length;i++){const v=a[i]/255;C.push(pt?v:c[0]*v,pt?v:c[1]*v,pt?v:c[2]*v);Q.push(c[3],c[4])}for(let i=0;i<x.length;i++)I.push(x[i]+b);b+=a.length}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));g.setAttribute('mr',new THREE.Float32BufferAttribute(Q,2));g.setIndex(I);return g}
const SPE=['paint','red','lamp','glow','glass'],carSet=k=>({paint:CARS[k].paint&&carGeo(k,m=>m==='paint'),body:carGeo(k,m=>!SPE.includes(m)),...Object.fromEntries(SPE.slice(1).filter(m=>CARS[k][m]).map(m=>[m,carGeo(k,q=>q===m)]))});
const CG=Object.fromEntries(Object.keys(CARS).map(k=>[k,carSet(k)]));
const mBody=new THREE.MeshStandardMaterial({vertexColors:true,metalness:1,roughness:1,envMapIntensity:1.15,side:THREE.DoubleSide});mBody.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\\nattribute vec2 mr;varying vec2 vM;').replace('#include <begin_vertex>','#include <begin_vertex>\\nvM=mr;');s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\\nvarying vec2 vM;').replace('#include <metalnessmap_fragment>','#include <metalnessmap_fragment>\\nmetalnessFactor=vM.x;').replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\\nroughnessFactor=vM.y;')};mBody.customProgramCacheKey=()=>'body';
const mGl2=new THREE.MeshStandardMaterial({color:0x05070b,roughness:.05,metalness:.25,envMapIntensity:1.6});
"""+s[i:]
r("roughness:.24,envMapIntensity:1}),1,pu)","roughness:.24,envMapIntensity:1,vertexColors:true,side:THREE.DoubleSide}),1,pu)")
r(" add(gPaint,paint,1).receiveShadow=true;add(gDark,mDark,1);add(gGlass,mGlass);add(gRed,red);add(gLamp,mLamp);const cap=add(gRoof,mRoof);"," const lo=d.me?'':'L',KG=CG['kart'+lo],RG=CG['rally'+lo],WG=CG['wheel'+lo].body,glowM=new THREE.MeshBasicMaterial({color:0x331005,side:THREE.DoubleSide});\n add(RG.paint,paint,1).receiveShadow=true;add(RG.body,mBody,1);add(RG.glass,mGl2);add(RG.red,red);add(RG.lamp,mLamp);add(RG.glow,glowM);const cap=add(gRoof,mRoof);")
r("t=new THREE.Mesh(gTyre,mTyre);t.castShadow=true;s.add(t,new THREE.Mesh(gRim,mRim));","t=new THREE.Mesh(WG,mBody);t.scale.set(.27,.35,.35);t.castShadow=true;s.add(t);")
r(",glowM=new THREE.MeshBasicMaterial({color:0x331005,side:THREE.DoubleSide});\n kd(kPaint",";\n kd(kPaint")
r(" kd(kPaint,paint).receiveShadow=true;kd(kDark,mKD);kd(kChrome,mKC);kd(kGlow,glowM);kd(kRed,red);"," kd(KG.paint,paint).receiveShadow=true;kd(KG.body,mBody);kd(KG.glow,glowM).castShadow=false;kd(KG.red,red).castShadow=false;kd(KG.lamp,mLamp).castShadow=false;")
r("t=new THREE.Mesh(gKT,mTyre),r=new THREE.Mesh(gKR,mRim);for(const m of[t,r])m.scale.set(p[3],p[2],p[2]);t.castShadow=true;s.add(t,r);","t=new THREE.Mesh(WG,mBody);t.scale.set(p[3],p[2],p[2]);t.castShadow=true;s.add(t);")
i=s.index("const gKT=(()=>");j=s.index("\n",i);s=s[:i]+s[j+1:]
open('p3.js','w').write(s)
s=open('p2.js').read()
r("diffuseColor.rgb=mix(a,pc,k);}`;","\\n#ifdef USE_COLOR\\ndiffuseColor.rgb=mix(pid>2.5&&pid<3.5||pid>8.5?a*vColor.r:a,pc*vColor.r,k);\\n#else\\ndiffuseColor.rgb=mix(a,pc,k);\\n#endif\\n}`;")
open('p2.js','w').write(s)
s=open('head.html').read()
r('<script src="https://cdn.jsdelivr.net/npm/three','<script src="cars.js"></script>\n<script src="https://cdn.jsdelivr.net/npm/three')
open('head.html','w').write(s)
