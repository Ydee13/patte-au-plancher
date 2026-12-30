exec(open('f24.py').read().split("op('p1.js')")[0])
op('p1.js')
for i in 'neige lagon canyon volcan ruines neon'.split():r("{id:'%s',"%i,"{id:'%s',js:1,"%i)
op('p2.js')
r("let spots=[];","""let spots=[],dcr=[];
/* version allégée d'un décor pour le lointain : les sommets proches sont fusionnés */
const LODC=new WeakMap();
function lodG(g,e){if(LODC.has(g))return LODC.get(g);const P=g.attributes.position,I=g.index,m=new Map(),id=new Uint32Array(P.count),K=[];for(let i=0;i<P.count;i++){const k=Math.round(P.getX(i)/e)+'_'+Math.round(P.getY(i)/e)+'_'+Math.round(P.getZ(i)/e);let j=m.get(k);if(j===undefined)m.set(k,j=i);id[i]=j}
 const n=I?I.count:P.count,o=new Set;for(let i=0;i<n;i+=3){const a=id[I?I.getX(i):i],b=id[I?I.getX(i+1):i+1],c=id[I?I.getX(i+2):i+2];if(a===b||b===c||a===c)continue;const k=[a,b,c].sort((x,y)=>x-y).join();if(o.has(k))continue;o.add(k);K.push(a,b,c)}
 const h=new THREE.BufferGeometry();for(const k in g.attributes)h.setAttribute(k,g.attributes[k]);h.setIndex(K);h.boundingSphere=g.boundingSphere;LODC.set(g,h);return h}
/* à chaque image : décor complet de près, allégé au loin, petits objets cachés très loin */
function plein(){const x=cam.position.x,z=cam.position.z,n=touch?55:85,f=touch?120:175;for(const d of dcr){const q=hypot(d.x-x,d.z-z)-d.r;if(d.g){const h=q>n?d.h:d.g;if(d.m.geometry!==h)d.m.geometry=h}else d.m.visible=q<f}}""")
r("function placeProps(){spots=[];const mt=wMat('prop');for(const[k,n,a0,a1,sc,rad,md]of M.pr||PROPS[mb$]){const g=wGeo(k,M.arch);let c=0;for(let q=0;q<4000&&c<n;q++){const s=((c+rnd())/n)*L,sd=rnd()<.5?-1:1,o=sd*(a0+rnd()*(a1-a0)),a=at(s,o),[d,dk]=dist(a.x,a.z);",
"""function placeProps(){spots=[];dcr=[];const mt=wMat('prop'),PR=M.pr||PROPS[mb$],PL=[...PR.map(p=>[...p,0]),...PR.map(p=>{const s=p[6]==='sea';return[p[0],Math.ceil(p[1]*(s?.6:p[5]>7?.8:1.1)),p[2],p[3],p[4],p[5],p[6],1]}),...PR.filter(p=>p[6]!=='sea'&&p[5]>2.4).map(p=>[p[0],Math.ceil(p[1]*(p[5]>7?1.3:1.1)),max(p[2],p[3]*.8),p[3]+60,p[4]*1.1,p[5],p[6],2])];for(const[k,n,a0,a1,sc,rad,md,tour]of PL){const g=wGeo(k,M.arch),gl=g.index&&g.index.count>1800?lodG(g,rad>6?.42:.26):null;let c=0;for(let q=0;q<(tour?1500:4000)&&c<n;q++){const s=((c+rnd())/n)*L,sd=rnd()<.5?-1:1,o=sd*(a0+rnd()*(a1-a0)),a=at(s,o),[d,dk]=dist(a.x,a.z);""")
r("spots.push([a.x,a.z,rad,k,m.position.y,r]);c++}}}","""spots.push([a.x,a.z,rad,k,m.position.y,r]);if(gl)dcr.push({m,g,h:gl,x:a.x,z:a.z,r:rad});c++}}petits(mt)}
/* petits objets : barrières et lampes le long de la piste, petits groupes un peu partout */
function petits(mt){const D=new THREE.Object3D(),C={},nz=round(L/150),put$=(k,s,o,r,sc,rad)=>{const a=at(s,o),[d,dk]=dist(a.x,a.z),ao=abs(o);if(d<ao-.8&&d<30||d<13.3||T[dk].gap||s<44||s>L-44||ao<30&&inTun(s,10)||bobW(s)>.05||wideS(s)>.05&&ao<34||FT.loops.some(l=>hypot(a.x-l.cx,a.z-l.cz)<34)||FT.decks.length&&dkS(s)>.02||FT.jumps.some(j=>j.g&&near(s,j.s)>-8&&near(s,j.s)<j.g+10))return 0;
  if(spots.some(p=>hypot(p[0]-a.x,p[1]-a.z)<p[2]*.8+rad))return 0;const H=(x,z)=>{const[e,f]=dist(x,z);if(e<(M.sea?33:27)){const t=T[f],u=(x-t.x)*cos(t.a)-(z-t.z)*sin(t.a);return roadY(f*DS,u,x,z)}return grd(x,z,e,f)};const y=H(a.x,a.z);let lo=y,hi=y;for(const[u,v]of[[1,0],[-1,0],[0,1],[0,-1]]){const h=H(a.x+u*rad,a.z+v*rad);lo=min(lo,h);hi=max(hi,h)}if(hi-lo>rad*.75||M.lvl!==undefined&&lo<M.lvl+.5)return 0;
  D.position.set(a.x,lerp(lo,y,.35)-.03,a.z);D.rotation.set(0,atan2(-sign$(o)*cos(a.a),sign$(o)*sin(a.a))+r,0);D.scale.setScalar(sc);D.updateMatrix();const c=k+floor(s/L*nz);(C[c]=C[c]||{k,l:[]}).l.push([D.matrix.clone(),a.x,a.z]);spots.push([a.x,a.z,rad,k,y,D.rotation.y]);return 1};
 const A='q_'+M.id+'_a',B=['q_'+M.id+'_b','q_'+M.id+'_c'].filter(k=>WLD[k]);if(WLD[A]&&!M.nq){let s=50,sd=1;while(s<L-46){const n=3+floor(rnd()*4);for(let i=0;i<n;i++)put$(A,s+i*M_PAS,sd*13.95,0,1,1.3);if(rnd()<.45)for(let i=0;i<n;i++)put$(A,s+i*M_PAS,-sd*13.95,0,1,1.3);s+=n*M_PAS+10+rnd()*24;sd=rnd()<.5?-1:1}}
 const N=round(L/(touch?17:12));for(const k of B)for(let i=0,q=0;i<N&&q<N*5;q++){const u=rnd(),o=(rnd()<.5?-1:1)*(u<.72?14.8+rnd()*13:28+rnd()*26);i+=put$(k,((i+rnd())/N)*L,o,(rnd()-.5)*1.1,(.95+rnd()*.35)*(abs(o)>28?1.35:1.1),1.7)}
 for(const c in C){const{k,l}=C[c],g=wGeo(k,M.arch),m=new THREE.InstancedMesh(g,mt,l.length);let x=0,z=0;l.forEach((e,i)=>{m.setMatrixAt(i,e[0]);x+=e[1];z+=e[2]});x/=l.length;z/=l.length;m.castShadow=!touch;m.receiveShadow=true;m.computeBoundingSphere();world.add(m);dcr.push({m,x,z,r:max(...l.map(e=>hypot(e[1]-x,e[2]-z)))})}}
const M_PAS=5.2,sign$=v=>v<0?-1:1;""")
r("want=t.n[touch?0:1];","want=round(t.n[touch?0:1]*(t.n[1]<2500?1.5:1));")
op('p5.js')
r("floatB(t);if(ql>0","floatB(t);plein();if(ql>0")
op('')
