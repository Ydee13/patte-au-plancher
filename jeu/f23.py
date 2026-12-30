import re
s='';F=''
def op(f):
    global s,F
    if F:open(F,'w').write(s)
    F=f;s=open(f).read() if f else ''
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:100]);s=s.replace(a,b)
def cutb(a,b,new):
    global s
    assert s.count(a)==1,(s.count(a),a[:80]);i=s.index(a);j=s.index(b,i);s=s[:i]+new+s[j:]
op('head.html');r('<script src="cars.js"></script>','<script src="cars.js"></script>\n<script src="world.js"></script>')
op('p1.js');r("m.tx.mt,m.tx.mt+'_n'])]","m.tx.mt,m.tx.mt+'_n','tree_'+m.tree.f,'tree_'+m.tree.f+'_n'])]")
op('p2.js')
r("/* ---------- Construction d'un circuit ---------- */","""/* décors, pilotes et public modélisés sous Blender (ombrage précalculé dans les sommets) */
function wGeo(k,tint){const o=WLD[k],p=b64(o.p,Int16Array),n=b64(o.n,Int8Array),q=b64(o.q,Uint8Array),c=p.length/3,P=new Float32Array(c*3),N=new Float32Array(c*3),C=new Float32Array(c*3),Q=new Float32Array(c*3),t=tint!==undefined&&new THREE.Color(tint),z=o.s/32767;
 for(let i=0;i<c*3;i++){P[i]=p[i]*z;N[i]=n[i]/127}for(let i=0;i<c;i++){const j=i*6,a=i*3,d=q[j+5]/100;for(let k=0;k<3;k++)C[a+k]=(q[j+k]/255)**2;if(t&&d>1.5){C[a]*=t.r;C[a+1]*=t.g;C[a+2]*=t.b}Q[a]=q[j+3]/255;Q[a+1]=q[j+4]/255;Q[a+2]=d}
 const g=new THREE.BufferGeometry(),A=(n,a)=>g.setAttribute(n,new THREE.BufferAttribute(a,3));A('position',P);A('normal',N);A('color',C);A('mr',Q);g.setIndex(new THREE.BufferAttribute(b64(o.i,Uint16Array),1));return g}
function wMat(mode,x={}){const m=new THREE.MeshStandardMaterial({vertexColors:true,metalness:1,roughness:1,envMapIntensity:mode==='chr'?.9:.8,side:mode==='chr'?THREE.FrontSide:THREE.DoubleSide,...x}),rk=mode==='rock';m.customProgramCacheKey=()=>'w'+mode;m.onBeforeCompile=s=>{Object.assign(s.uniforms,{sn:{value:mode==='chr'||mode==='fan'||!M||M.id!=='neige'?0:1},eg:{value:M&&M.id==='volcan'?2.2:1.5}},rk?{tR:{value:T$(M.id==='lagon'?'pale':M.tx.mt)},rt:{value:V3({neige:[1.0,1.05,1.25],lagon:[.75,.66,.52],canyon:[1.9,1.6,1.35],volcan:[1.5,1.35,1.45]}[M.id])}}:0);
 s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\\nattribute vec3 mr;varying vec3 vM,vO,vW,vY;').replace('#include <color_vertex>','vColor=color;\\n#ifdef USE_INSTANCING_COLOR\\nif(mr.z>1.5)vColor*=instanceColor;\\n#endif').replace('#include <begin_vertex>','#include <begin_vertex>\\nvM=mr;vO=normal;vec4 q=vec4(position,1.);vec3 y=normal;\\n#ifdef USE_INSTANCING\\nq=instanceMatrix*q;y=normalize(mat3(instanceMatrix)*y);\\n#endif\\nvW=(modelMatrix*q).xyz;vY=mat3(modelMatrix)*y;');
 s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\\nvarying vec3 vM,vO,vW,vY;uniform float sn,eg;float rfw;'+(rk?'uniform sampler2D tR;uniform vec3 rt;':'')+NZ).replace('#include <color_fragment>','#include <color_fragment>\\nrfw=0.;'+(rk?'{vec3 b=pow(abs(normalize(vY)),vec3(4.));b/=b.x+b.y+b.z;vec3 q=vW*.23;vec3 c=texture2D(tR,q.zy).rgb*b.x+texture2D(tR,q.xz).rgb*b.y+texture2D(tR,q.xy).rgb*b.z;diffuseColor.rgb*=c*rt*1.25;}':'')+'if(vM.z>.5&&vM.z<1.5)totalEmissiveRadiance+=vColor*eg;else if(sn>.5){rfw=smoothstep(.52,.72,normalize(vY).y+(n3(vW*2.3)-.5)*.4);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.86,.89,.96)*(.55+.45*max(vColor.r,max(vColor.g,vColor.b))),rfw);}')
 .replace('#include <metalnessmap_fragment>','#include <metalnessmap_fragment>\\nmetalnessFactor=vM.x*(1.-rfw);').replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\\nroughnessFactor=mix(vM.y,.9,rfw);')};return m}
const wPut=(g,m,x,y,z,a=0,s=1)=>{const q=new THREE.Mesh(g,m);q.position.set(x,y,z);q.rotation.y=a;q.scale.setScalar(s);q.castShadow=q.receiveShadow=true;world.add(q);return q};
/* objets thématiques : nom, nombre, distance mini/maxi, taille, rayon, mode */
const PROPS={neige:[['chalet',5,30,62,1.05,8],['igloo',4,22,44,1.1,5],['snowman',11,14.6,21,1.05,1.6]],lagon:[['phare',2,30,60,1.25,5],['hut',6,19,32,1.05,5],['parasol',12,15.5,27,1,3],['boat',9,24,75,1.15,5,'sea']],canyon:[['tour',4,21,42,1.05,5],['eolienne',5,22,60,1.15,4],['wagon',5,17,30,1.1,4],['crane',7,15.5,24,1.15,2.5]],volcan:[['idole',5,22,32,1.15,5],['basalte',9,18,34,1.1,4.5],['brasero',12,14.6,17,.85,2],['cristaux',16,14.8,26,1,2]]};
let spots=[];
function placeProps(){spots=[];const mt=wMat('prop');for(const[k,n,a0,a1,sc,rad,md]of PROPS[M.id]){const g=wGeo(k,M.arch);let c=0;for(let q=0;q<4000&&c<n;q++){const s=((c+rnd())/n)*L,sd=rnd()<.5?-1:1,o=sd*(a0+rnd()*(a1-a0)),a=at(s,o),[d,dk]=dist(a.x,a.z);
  if(d<a0-1.5||T[dk].gap||s<56||s>L-50||abs(o)<30&&inTun(s,14)||bobW(s)>.05||wideS(s)>.05&&abs(o)<36||FT.loops.some(l=>hypot(a.x-l.cx,a.z-l.cz)<46)||(FT.decks.length&&dkS(s)>.02&&md!=='sea')||FT.jumps.some(j=>j.g&&near(s,j.s)>-10&&near(s,j.s)<j.g+12)||spots.some(p=>hypot(p[0]-a.x,p[1]-a.z)<p[2]+rad+2))continue;
  const hy=(x,z)=>{const[e,f]=dist(x,z);if(e<(M.sea?33:27)){const t=T[f],u=(x-t.x)*cos(t.a)-(z-t.z)*sin(t.a);return roadY(f*DS,u,x,z)}return grd(x,z,e,f)};let lo=1e9,hi=-1e9;for(const[u,v]of[[0,0],[1,0],[-1,0],[0,1],[0,-1]]){const h=hy(a.x+u*rad*.7,a.z+v*rad*.7);lo=min(lo,h);hi=max(hi,h)}
  let y=lo;if(md==='sea'){if(hi>M.lvl-1.6)continue;y=M.lvl+.05}else if(hi-lo>rad*.42||(M.lvl!==undefined&&lo<M.lvl+.7))continue;
  const r=md==='sea'||k==='cristaux'||k==='basalte'||k==='crane'?rnd()*6.28:atan2(-sd*cos(a.a),sd*sin(a.a))+(k==='wagon'?1.3:0)+(rnd()-.5)*.5,m=wPut(g,mt,a.x,y,a.z,r,sc*(.92+rnd()*.2));if(md==='sea'){m.userData.b=y;floats.push(m)}spots.push([a.x,a.z,rad]);c++}}}
let floats=[];
/* ---------- Construction d'un circuit ---------- */""")
r("{for(const g of[ga,gb]){g.save()","{if(T$('tree_'+t.f).image.width>64)break;for(const g of[ga,gb]){g.save()")
r("const W2=TW*4,ia=","if(T$('tree_'+t.f).image.width>64){ga.drawImage(T$('tree_'+t.f).image,0,0);gb.drawImage(T$('tree_'+t.f+'_n').image,0,0)}\n  const W2=TW*4,ia=")
r(" // végétation\n"," floats=[];placeProps();\n // végétation\n")
r("if(M.lvl!==undefined&&y<M.lvl+.9)continue;","if(M.lvl!==undefined&&y<M.lvl+.9)continue;if(spots.some(p=>hypot(p[0]-a.x,p[1]-a.z)<p[2]+1.5))continue;")
cutb("const rg=new THREE.IcosahedronGeometry(1,2)","}\n decor();attractions();","""const nb=M.rock[1],big=M.rock[2],rg=[0,1,2].map(i=>wGeo('rock'+i)),rm=wMat('rock'),B={};
  for(let i=0;i<nb;i++){const o=(rnd()<.5?-1:1)*(14.2+rnd()*(big?18:9)),s=40+rnd()*(L-80),a=at(s,o),z=(.6+rnd()*1.3)*(abs(o)>18?1+big*3*rnd():1);if(!(free(s-4,s+4)&&bobW(s)<.05&&dist(a.x,a.z)[0]>13.4+z*.6)||spots.some(p=>hypot(p[0]-a.x,p[1]-a.z)<p[2]+z))continue;D.position.set(a.x,roadY(s,min(24,max(-24,o)),a.x,a.z)+z*.12,a.z);D.rotation.set(0,rnd()*6,0);D.scale.set(z*1.25,z,z);D.updateMatrix();const k=floor(s/L*8)*3+i%3;(B[k]=B[k]||[]).push(D.matrix.clone())}
  for(const k in B){const m=new THREE.InstancedMesh(rg[k%3],rm,B[k].length);B[k].forEach((q,i)=>m.setMatrixAt(i,q));m.castShadow=m.receiveShadow=true;m.computeBoundingSphere();world.add(m)}""")
r(" const arch=new THREE.Mesh(merge([...sym(k=>[box(.9,8,.9,k*10.4,3.4,0),box(1.6,1,1.6,k*10.4,.9,0)]),box(21.7,.3,1,0,7.4,0),box(21.7,.3,1,0,5,0)]),snowy(new THREE.MeshStandardMaterial({color:M.arch,roughness:.6}),2));arch.castShadow=true;G.add(arch);"," const wm=wMat('prop'),arch=new THREE.Mesh(wGeo('arch',M.arch),wm);arch.castShadow=arch.receiveShadow=true;G.add(arch);")
r("const g=[];for(const k of[-1,0,1]){const m=new THREE.Mesh(new THREE.SphereGeometry(.85,24,16)","for(const k of[-1,0,1]){const m=new THREE.Mesh(new THREE.SphereGeometry(.82,24,16).scale(1,1,.42)")
r("m.position.set(k*2.3,4.05,-.55);G.add(m);lamps.push(m);g.push(box(2.1,2.1,.8,k*2.3,4.05,-.1))}G.add(new THREE.Mesh(merge(g),new THREE.MeshStandardMaterial({color:0x1b2030,roughness:.4})))}","m.position.set(k*2.3,4.05,-.42);G.add(m);lamps.push(m)}}")
cutb("{const g=[],r=[];for(const k of[-1,1])for(let q=0;q<4;q++)for(const s of[-29","const col=['#d3262f'","{const g=wGeo('stand',M.arch);for(const k of[-1,1])for(const s of[-29,-9,11,31]){const a=at(s+L,k*14.6);wPut(g,wm,a.x,standY+1.02,a.z,a.a+(k<0?PI:0))}}")
cutb("const put=(i,D)=>{const p=pos[i]","}\n D.rotation.set(0,0,0)","""const fm=wMat('fan');for(let v=0;v<3;v++){const g=wGeo('fan'+v);for(let h=0;h<2;h++){const l=pos.filter((p,i)=>i%3===v&&i%2===h),k=new THREE.InstancedMesh(g,fm,l.length);l.forEach((p,i)=>{D.position.set(p[0],p[1],p[2]);D.rotation.y=p[3];D.scale.setScalar(p[4]);D.updateMatrix();k.setMatrixAt(i,D.matrix);k.setColorAt(i,C.set(col[p[5]]))});k.receiveShadow=true;k.computeBoundingSphere();world.add(k);crowd$.push({k,l,v})}}""")
r("if(M.crowd){","crowd$=[];if(M.crowd){")
r("function decor(){","""let crowd$=[];const crD=new THREE.Object3D();
/* le public saute et les bateaux tanguent */
function cheer(t){for(const m of floats){m.position.y=m.userData.b+sin(t*.9+m.position.x)*.12;m.rotation.z=sin(t*.7+m.position.z)*.045;m.rotation.x=sin(t*.6+m.position.x)*.03}
 if(!crowd$.length)return;const g=crowd$[0].l[0];if(!g||hypot(cam.position.x-g[0],cam.position.z-g[2])>230)return;for(const{k,l,v}of crowd$){l.forEach((p,i)=>{const f=t*(5.2+p[4])+i*1.7,j=v===2?0:max(0,sin(f))*.22;crD.position.set(p[0],p[1]+j,p[2]);crD.rotation.set(0,p[3]+sin(f*.5)*.12,sin(f*.5+1.)*.06);crD.scale.setScalar(p[4]);crD.updateMatrix();k.setMatrixAt(i,crD.matrix)});k.instanceMatrix.needsUpdate=true}}
function decor(){""")
r("inst(new THREE.CylinderGeometry(.05,.05,1.7,6),new THREE.MeshStandardMaterial({color:0xe2352b,roughness:.7}),","inst(wGeo('mark',0xe2352b),wm,")
cutb(" const st=tex(128,64,x=>{x.fillStyle='#d3262f'"," const S=[[],[]]","")
r("const g=new THREE.PlaneGeometry(2.6,1.3);if(k){const u=g.attributes.uv;for(let i=0;i<4;i++)u.setX(i,1-u.getX(i))}inst(g,new THREE.MeshStandardMaterial({map:st,roughness:.6,side:THREE.DoubleSide,emissive:0x401010}),","inst(wGeo(k?'signL':'signR',0xd3262f),wm,")
r(" fete();\n",""" // murs de pneus à l'extérieur des grands virages
 {const g=wGeo('tyres',M.arch);let last=-99,n=0;for(let i=0;i<N&&n<13;i+=3){const s=i*DS,K=abs(T[i].k);if(K<.0125||s-last<4.2&&s-last>=0&&0)continue;if(s-last<70||!free(s-8,s+8)||bobW(s)>.05)continue;last=s;n++;const sd=T[i].k>0?1:-1;const l=[];for(let j=0;j<4;j++){const S=s+j*4.05,o=-sd*11.9,a=at(S,o);if(!free(S-3,S+3)||dist(a.x,a.z)[0]<11.4)continue;l.push([a,S,o])}if(!l.length)continue;const m=new THREE.InstancedMesh(g,wm,l.length);l.forEach(([a,S,o],j)=>{D.position.set(a.x,roadY(S,o,a.x,a.z)-.04,a.z);D.rotation.set(0,a.a+PI/2,0);D.scale.setScalar(1);D.updateMatrix();m.setMatrixAt(j,D.matrix)});m.castShadow=m.receiveShadow=true;m.computeBoundingSphere();world.add(m)}D.rotation.set(0,0,0)}
 fete();
""")
r("const seg=14,A=[[],[]];for(let i=0;i<seg;i++)A[i%2].push(new THREE.TorusGeometry(9.3,1.05,16,8,PI/seg).rotateZ(i*PI/seg));for(const[g,c]of[[A[0],P[5]],[A[1],0xffffff]]){const m=new THREE.Mesh(merge(g),gloss(c));m.castShadow=true;G.add(m)}","{const m=new THREE.Mesh(wGeo('gate',P[5]),wMat('fan'));m.castShadow=m.receiveShadow=true;G.add(m)}")
r("a=at(s,o),pr=[];for(let k=0;k<=20;k++){const u=k/20;pr.push(new THREE.Vector2(k===20?.01:5.4*sin(PI*Math.pow(u,.72)*.93+.13)*(u<.12?.35+u*4:1)+.1,-6.6+u*13.6))}","a=at(s,o);")
cutb("  const g=new THREE.LatheGeometry(pr,32)","const y=E(a.x,a.z)+30","  const G=new THREE.Group(),m=new THREE.Mesh(wGeo('balloon',PALS[i%5][0]),bm);G.add(m);")
r("function fete(){","function fete(){const bm=wMat('fan');")
op('p3.js')
cutb("/* personnages originaux : une géométrie colorée par corps et par tête */","const DRV=","""/* personnages originaux, sculptés sous Blender : corps et tête séparés pour l'animation */
const hY=1.5,CHR=[['Bruno','#178a55'],['Lila','#f3f4f8'],['Piko','#2348d8'],['Mino','#f59a12'],['Drago','#d3262f'],['Zip','#8a3fd0']].map(([n,c])=>({n,c})),mFur=wMat('chr');
""")
cutb("const DRV=","/* portraits des pilotes","""const DRV=CHR.map(k=>{const d=new THREE.Group(),h=new THREE.Group(),K=k.n.toLowerCase();for(const[g,p]of[[wGeo('b_'+K),d],[wGeo('h_'+K),h]]){const m=new THREE.Mesh(g,mFur);m.castShadow=true;p.add(m)}h.position.set(0,hY,-.15);h.scale.setScalar(1.12);d.add(h);return{d,h}});
""")
op('')
