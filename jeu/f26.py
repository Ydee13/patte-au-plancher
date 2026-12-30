exec(open('f24.py').read().split("op('p1.js')")[0])
op('p3.js')
r("const m=new THREE.Mesh(g,mFur);m.castShadow=true;p.add(m)}h.position.set(0,hY,-.15);h.scale.setScalar(1.12);d.add(h);return{d,h}});","const m=new THREE.Mesh(g,mFur);m.castShadow=true;p.add(m)}h.position.set(0,hY,-.15);h.scale.setScalar(1.12);d.add(h);const lod=[[d.children[0],'b_'],[h.children[0],'h_']].map(([m,k])=>[m,m.geometry,wGeo(k+K+'_f')]);return{d,h,lod}});")
r("const cap=add(gRoof,mRoof);","const cap=add(gRoof,mRoof);cap.visible=false;")
i=s.index("const cars=PL.map(");j=s.index("function cast(");k=s.rindex("}))",i,j) if "}))" in s[i:j] else -1
open('/tmp/seg.txt','w').write(s[i:j][-900:])
s=s[:j]+"""/* rivaux lointains : modèles simplifiés */
const FARM=new Map();for(const v of['kart','rally','wheel'])for(const p in CG[v+'L'])if(CG[v+'F'][p])FARM.set(CG[v+'L'][p],CG[v+'F'][p]);
for(const c of cars){c.lods=[];if(!c.me)c.g.traverse(m=>{if(m.isMesh&&FARM.has(m.geometry))c.lods.push([m,m.geometry,FARM.get(m.geometry)])});c.far=false}
function lodCars(){const p=cam.position,D=[9,13,20,34][ql];for(const c of cars){const d=c.g.position.distanceTo(p),f=!c.me&&(state==='race'||state==='grid')&&d>(c.far?D-1.5:D);c.far=f;for(const[m,a,b]of c.lods)m.geometry=f?b:a;for(const[m,a,b]of DRV[c.ch0].lod)m.geometry=f?b:a}}
"""+s[j:]
op('p5.js');r("if(!(fr$++%8))cull();","if(!(fr$++%8)){cull();lodCars()}")
op('')
