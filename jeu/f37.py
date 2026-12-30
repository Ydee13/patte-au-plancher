exec(open('f24.py').read().split("op('p1.js')")[0])
op('p3.js')
r("h.add(gl);return{h,s,t,gl,","h.add(gl);const fp=new THREE.Mesh(NOG,paint),fb=new THREE.Mesh(NOG,mBody);fp.castShadow=fb.castShadow=!!d.me;h.add(fp,fb);return{fp,fb,h,s,t,gl,")
r("function equip(c,v,w,g){","""// garde-boue avant détachés de la carrosserie : ils pivotent avec la roue
function splitF(S,p){const out=[{},{}];for(const k of['paint','body']){const g=S[k];if(!g)continue;const P=g.attributes.position,I=g.index.array,n=P.count,u=new Int32Array(n).map((_,i)=>i),f=i=>{while(u[i]!==i)i=u[i]=u[u[i]];return i},H=new Map();
  for(let i=0;i<n;i++){const q=Math.round(P.getX(i)*2500)+'_'+Math.round(P.getY(i)*2500)+'_'+Math.round(P.getZ(i)*2500),j=H.get(q);j===undefined?H.set(q,i):u[f(i)]=f(j)}
  for(let i=0;i<I.length;i+=3){u[f(I[i])]=f(I[i+1]);u[f(I[i+2])]=f(I[i+1])}
  const B=new Map();for(let i=0;i<n;i++){const a=f(i),x=P.getX(i),d=hypot(P.getY(i)-p[2],P.getZ(i)-p[1]);let b=B.get(a);if(!b)B.set(a,b=[9,-9,0]);b[0]=min(b[0],x);b[1]=max(b[1],x);b[2]=max(b[2],d)}
  const R=[[],[],[]];for(let i=0;i<I.length;i+=3){const b=B.get(f(I[i])),ok=b[2]<p[2]*1.75,s=ok&&b[0]>p[0]-p[3]*.85?0:ok&&b[1]<-p[0]+p[3]*.85?1:2;R[s].push(I[i],I[i+1],I[i+2])}
  if(R[0].length||R[1].length){for(const s of[0,1])if(R[s].length){const ids=new Map(),ix=R[s].map(i=>{let j=ids.get(i);if(j===undefined)ids.set(i,j=ids.size);return j}),o=new THREE.BufferGeometry();for(const a in g.attributes){const A=g.attributes[a],z=A.itemSize,q=new Float32Array(ids.size*z);for(const[i,j]of ids)for(let e=0;e<z;e++)q[j*z+e]=A.array[i*z+e];o.setAttribute(a,new THREE.Float32BufferAttribute(q,z))}o.setIndex(ix);o.translate(s?p[0]:-p[0],-p[2],-p[1]);out[s][k]=o}g.setIndex(R[2])}}return out}
function equip(c,v,w,g){""")
r("c.wk.forEach((q,i)=>{const p=V.w[i>>1];","const ff=S.ff||(S.ff=splitF(S,V.w[0]));c.wk.forEach((q,i)=>{const p=V.w[i>>1];for(const[m,k]of[[q.fp,'paint'],[q.fb,'body']]){const o=i<2&&ff[i][k];m.visible=!!o;if(o){m.geometry=o;if(F)c.lods.push([m,o,NOG])}}")
r("clamp(c.steer*.38-c.slip*.6,-.6,.6),1-exp(-10*dt))","clamp(c.steer*(c.eq.v==='rallye'?.42:.6)-c.slip*.5,-.62,.62),1-exp(-17*dt))")
r("const dy=(c.dr||0)*.42;","const dy=(c.dr||0)*.42+(c.dr||c.loop?0:c.sw*.2);")
r("c.drv.rotation.z=-c.sw*.35;c.drv.rotation.y=c.sw*.25;c.hd.rotation.y=c.sw*.7+","c.drv.rotation.z=-c.sw*.24;c.drv.rotation.y=c.sw*.18;c.hd.rotation.y=c.sw*.5+")
i=s.index("const CG=Object.fromEntries") if 0 else 0
op('')
