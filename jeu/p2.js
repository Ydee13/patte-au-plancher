/* modèles 3D réalisés sous Blender */
const MDL=/*MDL*/;
const b64=(s,T)=>new T(Uint8Array.from(atob(s),c=>c.charCodeAt(0)).buffer);
function mdlGeo(k,f){const g=new THREE.BufferGeometry(),P=[],N=[],C=[];for(const q of MDL[k]){if(f&&!f(q.m))continue;const p=b64(q.p,Int16Array),n=b64(q.n,Int8Array),c=new THREE.Color(q.m[0],q.m[1],q.m[2]);for(let i=0;i<p.length;i++){P.push(p[i]/16000);N.push(n[i]/127)}for(let i=0;i<p.length;i+=3)C.push(c.r,c.g,c.b)}g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));return g}
const metal=(r=.18,x={})=>new THREE.MeshStandardMaterial({vertexColors:true,metalness:.95,roughness:r,envMapIntensity:1.5,...x});
/* décors, pilotes et public modélisés sous Blender (ombrage précalculé dans les sommets) */
function wGeo(k,tint){const o=WLD[k],p=b64(o.p,Int16Array),n=b64(o.n,Int8Array),q=b64(o.q,Uint8Array),c=p.length/3,P=new Float32Array(c*3),N=new Float32Array(c*3),C=new Float32Array(c*3),Q=new Float32Array(c*3),t=tint!==undefined&&new THREE.Color(tint),z=o.s/32767;
 for(let i=0;i<c*3;i++){P[i]=p[i]*z;N[i]=n[i]/127}for(let i=0;i<c;i++){const j=i*6,a=i*3,d=q[j+5]/100;for(let k=0;k<3;k++)C[a+k]=(q[j+k]/255)**2;if(t&&d>1.5){C[a]*=t.r;C[a+1]*=t.g;C[a+2]*=t.b}Q[a]=q[j+3]/255;Q[a+1]=q[j+4]/255;Q[a+2]=d}
 const g=new THREE.BufferGeometry(),A=(n,a)=>g.setAttribute(n,new THREE.BufferAttribute(a,3));A('position',P);A('normal',N);A('color',C);A('mr',Q);g.setIndex(new THREE.BufferAttribute(b64(o.l||o.i,Uint16Array),1));return g}
function wMat(mode,x={}){const m=new THREE.MeshStandardMaterial({vertexColors:true,metalness:1,roughness:1,envMapIntensity:mode==='chr'?.9:.8,side:mode==='chr'?THREE.FrontSide:THREE.DoubleSide,...x}),rk=mode==='rock';m.customProgramCacheKey=()=>'w'+mode;m.onBeforeCompile=s=>{Object.assign(s.uniforms,{sn:{value:mode==='chr'||mode==='fan'||mode==='pad'||!M||M.id!=='neige'?0:1},eg:{value:M&&M.id==='volcan'?2.2:1.5}},rk?{tR:{value:T$(M.id==='lagon'?'pale':M.tx.mt)},rt:{value:V3({neige:[1.0,1.05,1.25],lagon:[.75,.66,.52],canyon:[1.9,1.6,1.35],volcan:[1.5,1.35,1.45],ruines:[1.15,1.0,.82]}[M.id])}}:0);
 s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec3 mr;varying vec3 vM,vO,vW,vY;').replace('#include <color_vertex>','vColor=color;\n#ifdef USE_INSTANCING_COLOR\nif(mr.z>1.5)vColor*=instanceColor;\n#endif').replace('#include <begin_vertex>','#include <begin_vertex>\nvM=mr;vO=normal;vec4 q=vec4(position,1.);vec3 y=normal;\n#ifdef USE_INSTANCING\nq=instanceMatrix*q;y=normalize(mat3(instanceMatrix)*y);\n#endif\nvW=(modelMatrix*q).xyz;vY=mat3(modelMatrix)*y;');
 s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vM,vO,vW,vY;uniform float sn,eg;float rfw;'+(rk?'uniform sampler2D tR;uniform vec3 rt;':'')+NZ).replace('#include <color_fragment>','#include <color_fragment>\nrfw=0.;'+(rk?'{vec3 b=pow(abs(normalize(vY)),vec3(4.));b/=b.x+b.y+b.z;vec3 q=vW*.23;vec3 c=texture2D(tR,q.zy).rgb*b.x+texture2D(tR,q.xz).rgb*b.y+texture2D(tR,q.xy).rgb*b.z;diffuseColor.rgb*=c*rt*1.25;}':'')+'if(vM.z>.5&&vM.z<1.5)totalEmissiveRadiance+=vColor*eg;else if(sn>.5){rfw=smoothstep(.52,.72,normalize(vY).y+(n3(vW*2.3)-.5)*.4);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.86,.89,.96)*(.55+.45*max(vColor.r,max(vColor.g,vColor.b))),rfw);}')
 .replace('#include <metalnessmap_fragment>','#include <metalnessmap_fragment>\nmetalnessFactor=vM.x*(1.-rfw);').replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=mix(vM.y,.9,rfw);')};return m}
const wPut=(g,m,x,y,z,a=0,s=1)=>{const q=new THREE.Mesh(g,m);q.position.set(x,y,z);q.rotation.y=a;q.scale.setScalar(s);q.castShadow=q.receiveShadow=true;world.add(q);return q};
/* objets thématiques : nom, nombre, distance mini/maxi, taille, rayon, mode */
const PROPS={neige:[['chalet',6,26,70,1.05,8],['igloo',4,19,44,1.1,5],['snowman',11,14.6,21,1.05,1.6]],lagon:[['phare',2,30,60,1.25,5],['hut',6,19,32,1.05,5],['parasol',12,15.5,27,1,3],['boat',9,24,75,1.15,5,'sea']],canyon:[['tour',4,21,42,1.05,5],['eolienne',5,22,60,1.15,4],['wagon',5,17,30,1.1,4],['crane',7,15.5,24,1.15,2.5]],volcan:[['idole',5,22,32,1.15,5],['basalte',9,18,34,1.1,4.5],['brasero',12,14.6,17,.85,2],['cristaux',16,14.8,26,1,2]],ruines:[['ch_tour',4,26,58,1.05,6],['ch_mur',7,17,34,1.05,6.5],['ch_chat',4,20,34,1.05,3.5],['ch_moulin',4,26,62,1.1,5]]};
let spots=[];
function placeProps(){spots=[];const mt=wMat('prop');for(const[k,n,a0,a1,sc,rad,md]of PROPS[M.id]){const g=wGeo(k,M.arch);let c=0;for(let q=0;q<4000&&c<n;q++){const s=((c+rnd())/n)*L,sd=rnd()<.5?-1:1,o=sd*(a0+rnd()*(a1-a0)),a=at(s,o),[d,dk]=dist(a.x,a.z);
  if(d<a0-1.5||T[dk].gap||s<56||s>L-50||abs(o)<30&&inTun(s,14)||bobW(s)>.05||wideS(s)>.05&&abs(o)<36||FT.loops.some(l=>hypot(a.x-l.cx,a.z-l.cz)<46)||(FT.decks.length&&dkS(s)>.02&&md!=='sea')||FT.jumps.some(j=>j.g&&near(s,j.s)>-10&&near(s,j.s)<j.g+12)||spots.some(p=>hypot(p[0]-a.x,p[1]-a.z)<p[2]+rad+2))continue;
  const hy=(x,z)=>{const[e,f]=dist(x,z);if(e<(M.sea?33:27)){const t=T[f],u=(x-t.x)*cos(t.a)-(z-t.z)*sin(t.a);return roadY(f*DS,u,x,z)}return grd(x,z,e,f)};let lo=1e9,hi=-1e9;for(const[u,v]of[[0,0],[1,0],[-1,0],[0,1],[0,-1],[.8,.8],[-.8,.8],[.8,-.8],[-.8,-.8]]){const h=hy(a.x+u*rad*.7,a.z+v*rad*.7);lo=min(lo,h);hi=max(hi,h)}
  let y=k==='chalet'||k==='igloo'?lerp(lo,hi,.35):lo-(k==='eolienne'||k==='tour'||k==='ch_moulin'||k==='ch_tour'?.25:.05);if(md==='sea'){if(hi>M.lvl-1.6)continue;y=M.lvl+.05}else if(hi-lo>rad*(k==='wagon'?.25:k==='chalet'||k==='igloo'?.8:.42)||(M.lvl!==undefined&&lo<M.lvl+.7))continue;
  const r=md==='sea'||k==='cristaux'||k==='basalte'||k==='crane'?rnd()*6.28:atan2(-sd*cos(a.a),sd*sin(a.a))+(k==='wagon'?1.3:0)+(rnd()-.5)*.5,m=wPut(g,mt,a.x,y,a.z,r,sc*(.92+rnd()*.2));if(md==='sea'){m.userData.b=y;floats.push(m)}spots.push([a.x,a.z,rad,k,m.position.y,r]);c++}}}
let floats=[];
/* ---------- Construction d'un circuit ---------- */
// dépose de neige / poussière : 1 carrosserie, 2 dessus, 3 vitres, 4 pneus
const U0={dc:{value:V(.9,.9,.95)},da:{value:0}};
const PAT=`if(pid>.5){float k=0.;vec3 a=diffuseColor.rgb;
if(pid<1.5)k=step(.1,abs(vP.x))*step(abs(vP.x),.34);
else if(pid<2.5){float t=fract((vP.z+vP.y*.8)*.62);k=step(.55,t)*step(t,.9);}
else if(pid<3.5)k=mod(floor(vP.x*3.6+.5)+floor(vP.y*3.6)+floor(vP.z*3.6),2.);
else if(pid<4.5){float f=vP.z*.9+.35+(n3(vec3(vP.x*3.,vP.y*7.,vP.z*1.1))-.5)*2.6;k=smoothstep(.5,.56,f);a=mix(a,vec3(1.,.62,.03),smoothstep(.2,.26,f)*(1.-k));}
else if(pid<5.5){float q=n3(vP*2.1)*.7+n3(vP*5.)*.3;k=step(.52,q);a*=mix(.45,1.,step(.4,q));}
else if(pid<6.5){k=smoothstep(.35,.7,n3(vP*1.5)*.6+n3(vP*4.)*.4);vec3 g=floor(vP*34.);float s=step(.986,h3(g));totalEmissiveRadiance+=vec3(1.6,1.8,2.6)*s+pc*.35*k*k;}
else if(pid<7.5){float q=abs(n3(vP*2.6)*.7+n3(vP*6.)*.3-.5);totalEmissiveRadiance+=pc*3.5*smoothstep(.045,.0,q)+pc*.25*smoothstep(.16,0.,q);}
else if(pid<8.5){k=mod(floor(vP.y*20.)+floor((vP.z+vP.x)*20.),2.);}
else if(pid>9.5){vec2 u=abs(vQ.y)>.6?vP.xz:abs(vQ.x)>.55?vP.zy:vP.xy;
if(pid<10.5){float q=vP.z*2.3+n3(vP*1.6)*2.2;k=smoothstep(.20,.24,abs(fract(q)-.5));}
else if(pid<11.5){vec2 g=u*4.;g.x+=mod(floor(g.y),2.)*.5;k=smoothstep(.31,.28,length(fract(g)-.5));}
else if(pid<12.5){vec2 g=u*5.5;k=0.;for(int i=0;i<2;i++){float y=floor(g.y)+float(i);vec2 c=vec2(floor(g.x+mod(y,2.)*.5)+.5-mod(y,2.)*.5,y);float d=length(g-c);if(d<.72){k=smoothstep(.52,.70,d);a*=1.12-.45*d;break;}}}
else if(pid<13.5){a=clamp(.5+.62*cos(6.283*(vP.z*.26+vP.y*.12+vec3(0.,.33,.67))),0.,1.);a*=a;}
else if(pid<14.5){float q=n3(vP*10.5+3.);k=smoothstep(.55,.58,q)*smoothstep(.76,.73,q);a*=1.-.38*smoothstep(.72,.77,q);}
else if(pid<15.5){vec2 g=abs(fract(u*2.6)-.5);float l=smoothstep(.455,.49,max(g.x,g.y)),h=smoothstep(.40,.5,max(g.x,g.y));totalEmissiveRadiance+=pc*(2.8*l+.22*h);}
else if(pid<16.5){vec2 g=u*2.7;g.x+=mod(floor(g.y),2.)*.5;vec2 p=fract(g)-.5;float t=mod(atan(p.x,p.y)+.6283,1.2566)-.6283;k=step(length(p)*(cos(t)+.72*abs(sin(t))*1.9),.30);}
else if(pid<17.5){vec2 g=u*2.7;g.x+=mod(floor(g.y),2.)*.5;vec2 p=(fract(g)-.5)*3.1;if(abs(vQ.y)>.6)p.y=-p.y;p.y-=.62*sqrt(abs(p.x))-.18;k=smoothstep(.80,.72,length(p));}
else k=step(.5,fract(vP.y*3.2+sin(vP.z*5.5+vP.x*3.)*.17+.2));}
else{vec3 v=normalize(vViewPosition);a=.5+.5*cos(6.283*(abs(dot(normalize(vNormal),v))*1.1+vP.y*.45+vP.z*.12+vec3(0.,.33,.67)));}
\n#ifdef USE_COLOR\ndiffuseColor.rgb=mix(pid>2.5&&pid<3.5||(pid>8.5&&pid<9.5)||(pid>12.5&&pid<13.5)?a*vColor.r:a,pc*vColor.r,k);\n#else\ndiffuseColor.rgb=mix(a,pc,k);\n#endif\n}`;
function snowy(m,mode,ex){m.onBeforeCompile=s=>{Object.assign(s.uniforms,mode===2?{dc:{value:V3(M.dirt)},da:{value:M.id==='neige'?0:.1}}:U0,ex);s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vP;varying vec3 vQ;').replace('#include <begin_vertex>','#include <begin_vertex>\nvP=position;vQ=normal;');
 s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vP;varying vec3 vQ;uniform vec3 dc;uniform float da;'+(ex?'uniform vec3 pc;uniform float pid;':'')+NZ)
 .replace('#include <color_fragment>','#include <color_fragment>\n'+(ex?PAT:'')+(mode==4?'float q=0.;if(da<.8)q=sq(vP*1.6);float w=.44+da;':mode==3?'float q=sq(vP);float w=.67-smoothstep(1.25,1.05,vP.y)*.13+da;':mode==1?'float q=0.;if(da<.8)q=sq(vP);float w=.70-smoothstep(1.02,.32,vP.y)*.34-smoothstep(-1.2,-2.05,vP.z)*.07-max(vQ.y,0.)*.10+da;':'float q=.5+vQ.y*.6;float w=.72+da;')+'float sm=smoothstep(w,w+.05,q);diffuseColor.rgb=mix(diffuseColor.rgb*(1.-.35*smoothstep(w-.09,w,q)),dc,sm);')
 .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=mix(roughnessFactor,.95,sm);').replace('#include <metalnessmap_fragment>','#include <metalnessmap_fragment>\nmetalnessFactor*=1.-sm;')
 .replace('#include <normal_fragment_maps>',ql<3?'#include <normal_fragment_maps>':'#include <normal_fragment_maps>\nif(sm>.01){vec3 e=vec3(.02,0.,0.);float b=sq(vP);normal=normalize(normal-(viewMatrix*vec4(vec3(sq(vP+e.xyy)-b,sq(vP+e.yxy)-b,sq(vP+e.yyx)-b)/.02,0.)).xyz*.13*sm);}');if(ex)shine(s,1)};
 m.customProgramCacheKey=()=>'s'+mode+!!ex+(ql<3?'L':'');return m}

/* silhouettes végétales peintes trait par trait, avec carte de normales */
let lamps=[],balloons=null,boxes=[],boxM,boxI;
const boxG=wGeo('bl_verre'),boltG=(()=>{const g=wGeo('bl_q'),A=g.attributes,n=A.position.count,I=g.index.array,o=new THREE.BufferGeometry(),dup=(k,f)=>{const a=A[k].array,s=A[k].itemSize,b=new Float32Array(a.length*2);b.set(a);for(let i=0;i<n;i++)for(let j=0;j<s;j++)b[(n+i)*s+j]=f(i,j,a[i*s+j]);o.setAttribute(k,new THREE.BufferAttribute(b,s))};/* contour sombre : coque retournée */dup('position',(i,j,v)=>v+A.normal.array[i*3+j]*.055);dup('normal',(i,j,v)=>-v);dup('color',(i,j)=>[.012,.016,.06][j]);dup('mr',(i,j,v)=>j===1?.6:0);const J=new Uint32Array(I.length*2);J.set(I);for(let i=0;i<I.length;i+=3){J[I.length+i]=I[i]+n;J[I.length+i+1]=I[i+2]+n;J[I.length+i+2]=I[i+1]+n}o.setIndex(new THREE.BufferAttribute(J,1));return o})(),boltMat=wMat('fan',{emissive:0x38383c,side:THREE.FrontSide,transparent:true}),boxMat=new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{t:time$},vertexShader:'varying vec3 n,w,p;void main(){p=position;vec4 q=modelMatrix*instanceMatrix*vec4(position,1.);w=q.xyz;n=mat3(modelMatrix)*mat3(instanceMatrix)*normal;gl_Position=projectionMatrix*viewMatrix*q;}',fragmentShader:`varying vec3 n,w,p;uniform float t;void main(){vec3 v=normalize(cameraPosition-w),N=normalize(n);float f=pow(1.-abs(dot(v,N)),1.6);float h=dot(p,vec3(.42,.55,.36))-t*.28+f*.45;vec3 c=.56+.46*cos(6.2832*(h+vec3(0.,.33,.67)));c=mix(c,vec3(dot(c,vec3(.333))),-.35);float s=pow(max(dot(reflect(-v,N),${SV}),0.),30.);vec3 e=abs(p);float b=smoothstep(.40,.60,max(min(e.x,e.y),max(min(e.y,e.z),min(e.x,e.z))));float g=smoothstep(.05,.0,abs(fract((p.x+p.y*.8)*.45-t*.22)-.5)-.04);c*=c;float ed=smoothstep(.49,.60,max(min(e.x,e.y),max(min(e.y,e.z),min(e.x,e.z))));gl_FragColor=vec4(mix(c*1.05,vec3(1.5),ed*.8)+vec3(1.)*(s*1.6+g*.25),clamp(.44+f*.30+b*.16+ed*.4+s+g*.12,0.,.96));}`}),frG=wGeo('bl_cage'),frM=wMat('fan',{emissive:0x7a5206});frG.userData.keep=1;
let boxF;let world,far$,fish=null,sea$=null,coins=[],coinMesh,pads=[],flakes,recKey;
const geo=(p,c)=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));if(c)g.setAttribute('color',new THREE.Float32BufferAttribute(c,3));g.computeVertexNormals();return g};
const FOGF=`uniform vec3 fc;uniform float fd;vec3 fogit(vec3 c,vec3 w){vec3 r=w-cameraPosition;float D=length(r),fg=max(dot(r/D,${SV}),0.);return mix(c,fc+${GLOW},1.-exp(-fd*fd*D*D));}\n`;

function chunk(m,n,grid){const g=m.geometry,ix=g.index.array,p=g.attributes.position,B=[];if(grid){const q=Math.round(sqrt(n)),S=1900/q;for(let i=0;i<n;i++)B.push([]);for(let i=0;i<ix.length;i+=3){const x=p.getX(ix[i])-CX+950,z=p.getZ(ix[i])-CZ+950,k=clamp(floor(x/S),0,q-1)*q+clamp(floor(z/S),0,q-1);B[k].push(ix[i],ix[i+1],ix[i+2])}}else{const c=Math.ceil(ix.length/3/n)*3;for(let i=0;i<ix.length;i+=c)B.push(ix.slice(i,i+c))}
 for(const b of B){if(!b.length)continue;const h=new THREE.BufferGeometry();for(const k in g.attributes)h.setAttribute(k,g.attributes[k]);h.setIndex(new THREE.BufferAttribute(new Uint32Array(b),1));const bx=new THREE.Box3(),v=V();for(let i=0;i<b.length;i+=3)bx.expandByPoint(v.fromBufferAttribute(p,b[i]));h.boundingSphere=bx.getBoundingSphere(new THREE.Sphere());h.boundingSphere.radius+=12;const q=new THREE.Mesh(h,m.material);q.receiveShadow=true;q.renderOrder=5;world.add(q)}}
// petits objets lointains : inutile de les dessiner
let cull$=[],warm=0,cubeAll=0;function cullList(){cull$=[];world.updateMatrixWorld(true);const s=new THREE.Sphere();for(const m of world.children){if(!m.isMesh||m===far$||m.renderOrder===5||!m.frustumCulled)continue;const g=m.isInstancedMesh?m.boundingSphere:(m.geometry.boundingSphere||(m.geometry.computeBoundingSphere(),m.geometry.boundingSphere));if(!g)continue;s.copy(g).applyMatrix4(m.matrixWorld);if(m.customDepthMaterial||s.radius<60)cull$.push([m,s.center.clone(),s.radius])}}
function cull(all){const p=cam.position,k=[.55,.75,1,1.6][ql];for(const[m,c,r]of cull$){const d=c.distanceTo(p)-r;m.visible=all||d<(m.customDepthMaterial?520:60+r*42)*k;if(m.userData.n)m.count=all?m.userData.n:max(1,floor(m.userData.n*(ql>1||d<40?1:.6)))}}
function build(id){
 M=MAPS.find(m=>m.id===id)||MAPS[0];seed=7;recKey='rallye-best2-'+M.id;FT=M.f;
 if(world){scene.remove(world);world.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.isInstancedMesh)o.dispose();const m=o.material;if(m){for(const k of['map','normalMap'])if(m[k]&&!m[k].userData.keep)m[k].dispose();if(m.userData.nm)m.userData.nm.dispose();m.dispose()}})}
 world=new THREE.Group();scene.add(world);
 curve=new THREE.CatmullRomCurve3(M.pts.map(p=>V(p[0],0,p[1])),true,'centripetal');curve.arcLengthDivisions=3000;L=curve.getLength();DS=L/N;T=[];
 for(let i=0;i<N;i++){const p=curve.getPointAt(i/N),t=curve.getTangentAt(i/N);T.push({x:p.x,z:p.z,a:atan2(t.x,t.z)})}
 FT.loops.forEach((l,i)=>{l.e=undefined;loopTab(l)});FT.loops.forEach((l,i)=>{const c=at(l.s+l.X/2,0);l.cx=c.x;l.cz=c.z;l.e=undefined});{const es=FT.loops.map(l=>E(l.cx,l.cz)),m=es.reduce((a,b)=>a+b,0)/es.length;FT.loops.forEach(l=>l.e=m)}
 T.forEach((t,i)=>{t.h=Hs(i*DS);t.gap=FT.jumps.some(j=>j.g&&near(i*DS,j.s)>-3&&near(i*DS,j.s)<j.g+3);t.k=wrap(T[(i+6)%N].a-T[(i-6+N)%N].a)/(12*DS)});T.forEach((t,i)=>{let m=0;for(let j=0;j<45;j++)m=max(m,abs(T[(i+j)%N].k)*(1-j/90));t.km=m});
 // ambiance
 const S=M.sky;skyU.a.value.set(...S[0]);skyU.b.value.set(...S[1]);skyU.z.value.set(...S[2]);skyU.g.value.set(...S[3]);skyU.k.value.set(...S[4]);skyU.q.value=M.cl;skyU.im.value=T$('sky_'+M.id);skyU.im.value.wrapT=THREE.ClampToEdgeWrapping;skyU.im.value.generateMipmaps=false;skyU.im.value.minFilter=THREE.LinearFilter;skyU.im.value.needsUpdate=true;skyU.hk.value=M.id==='volcan'?.35:1.3;skyU.yw.value={neige:.5947,lagon:.5,canyon:.5,volcan:.6079,ruines:.55}[M.id]-atan2(SUN.x,SUN.z)/(2*PI);skyU.tt.value.set(...M.tt);
 {scene.remove(sky);const s2=new THREE.Scene();sky.position.set(0,0,0);s2.add(sky);if(envRT)envRT.dispose();envRT=pmrem.fromScene(s2,0,1,3000);scene.environment=envRT.texture;scene.add(sky)}
 scene.fog.color.set(M.fog[0]);scene.fog.density=M.fog[1];hemi.color.set(M.hemi[0]);hemi.groundColor.set(M.hemi[1]);hemi.intensity=M.hemi[2];sun.color.set(M.sun[0]);sun.intensity=M.sun[1];
 mF.uniforms.ex.value=M.ex;U0.dc.value.set(...M.dirt);U0.da.value=dirtA();for(const c of cars)c.cap.visible=false;pM.uniforms.pt.value=T$('puff');pM.uniforms.ch.value=M.id==='neige'?1:.25;pM.uniforms.lo.value.set(...M.dust[0]);pM.uniforms.hi.value.set(...M.dust[1]);for(const t of trails)t.m.color.set(M.trail);
 const fogU={fc:{value:V(scene.fog.color.r,scene.fog.color.g,scene.fog.color.b)},fd:{value:M.fog[1]}};
 // sols
 {const os=[-33,-28,-24,-21,-18.5,-16.5,-15,-13.8,-12.6,-11.4,-10.2,-9.2,-8.3,-5,0,5,8.3,9.2,10.2,11.4,12.6,13.8,15,16.5,18.5,21,24,28,33],K=os.length,p=[],cl=[],uv=[],ix=[],rep=Math.round(L/26);
  for(let i=0;i<=N;i++){const s=i%N*DS;for(const o of os){const q=at(s,o);p.push(q.x,roadY(s,o,q.x,q.z),q.z);uv.push(.5+o/(2*RW),i/N*rep);const b=bobW(s)*ss(2.5,7,abs(o))*(1-ss(15,18,abs(o)));if(M.id==='neige')cl.push(lerp(1,.50,b),lerp(1,.76,b),1);else cl.push(1,1,1)}}
  for(let i=0;i<N;i++)for(let j=0;j<K-1;j++){if(dkS((i+.5)*DS)>.5&&max(abs(os[j]),abs(os[j+1]))>9.3)continue;const a=i*K+j,b=a+1,c=a+K,d=c+1;ix.push(a,c,b,b,c,d)}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setAttribute('color',new THREE.Float32BufferAttribute(cl,3));g.setIndex(ix);g.computeVertexNormals();
  const m=new THREE.Mesh(g,groundMat({vertexColors:true},1));m.receiveShadow=true;chunk(m,16)}
 {const G=M.grid||230,g=new THREE.PlaneGeometry(1900,1900,G,G);g.rotateX(-PI/2);const p=g.attributes.position,u=g.attributes.uv;
  for(let i=0;i<p.count;i++){const x=p.getX(i)+CX,z=p.getZ(i)+CZ;p.setXYZ(i,x,grd(x,z,...dist(x,z)),z);u.setXY(i,x/14,z/14)}g.computeVertexNormals();
  const m=new THREE.Mesh(g,groundMat({},0));m.receiveShadow=true;chunk(m,64,1)}
 // mer ou lave
 sea$=null;if(M.sea){const w=M.sea.f==='water',Q=w?touch?104:230:4,g=new THREE.PlaneGeometry(2,2,Q,Q).rotateX(-PI/2),p=g.attributes.position,dp=[];
  for(let i=0;i<p.count;i++){const f=u=>470*u+1230*u**7,x=f(p.getX(i))+CX,z=f(p.getZ(i))+CZ;p.setXYZ(i,x,M.lvl,z);let D=9;if(w){const[d,k]=dist(x,z);D=M.lvl-grd(x,z,d,k);if(d<33&&dkS(k*DS)<.5&&!T[k].gap){const t=T[k],o=(x-t.x)*cos(t.a)-(z-t.z)*sin(t.a);D=min(D,M.lvl-E(x,z)-prof(d*Math.sign(o),k*DS))}}dp.push(D)}g.setAttribute('dp',new THREE.Float32BufferAttribute(dp,1));
  const m=sea$=new THREE.Mesh(g,new THREE.ShaderMaterial({transparent:w,side:THREE.DoubleSide,uniforms:{tu:{value:tubeU()},t:time$,ca:{value:V3(M.sea.a||[0,0,0])},cb:{value:V3(M.sea.b||[0,0,0])},h0:{value:V3(S[0])},h1:{value:V3(S[2])},...fogU},vertexShader:'attribute float dp;varying float d;varying vec3 w;void main(){d=dp;w=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}',
  fragmentShader:'varying float d;varying vec3 w;uniform float t;uniform vec4 tu;uniform vec3 ca,cb,h0,h1;'+NZ+FOGF+(w?`
  float hh(vec2 p){return n3(vec3(p*.22,t*.35))*1.6+n3(vec3(p*.7+t*.25,t*.6))*.55+n3(vec3(p*2.1-t*.3,t))*.16;}
  void main(){vec2 T0=w.xz-tu.xy;float ax=abs(dot(T0,tu.zw));if(ax>50.&&ax<130.&&abs(T0.x*tu.w-T0.y*tu.z)<9.7)discard;
  if(!gl_FrontFacing){float b=hh(w.xz);gl_FragColor=vec4(mix(vec3(.10,.50,.55)+vec3(.5,.7,.6)*pow(b*.55,3.),vec3(.02,.17,.24),smoothstep(10.,110.,length(w-cameraPosition))),1.);return;}
  float D=length(w-cameraPosition),e=.12+D*.004,b=hh(w.xz);vec3 n=normalize(vec3((b-hh(w.xz+vec2(e,0.)))/e*.42,1.,(b-hh(w.xz+vec2(0.,e)))/e*.42));vec3 v=normalize(cameraPosition-w),r=reflect(-v,n);r.y=abs(r.y);
  float f=.03+.97*pow(1.-max(dot(n,v),0.),5.);f=min(f,.5);float dd=d+(n3(w*.12)-.5)*1.4;vec3 c=mix(ca,cb,smoothstep(.3,6.5,dd));c*=.75+.4*b*.5;c=mix(c,mix(h0,h1,smoothstep(0.,.5,r.y)),f);
  float s=max(dot(r,${SV}),0.);c+=vec3(1.,.75,.45)*(pow(s,260.)*9.+pow(s,24.)*.25);
  float fo=smoothstep(.62,.8,n3(w*vec3(.9,1.,.9)+t*.12)*.55+.62*smoothstep(1.7,.1,dd+sin(t*.9+n3(w*.05)*9.)*.45));c=mix(c,vec3(.95,.93,.9),fo*.85);
  gl_FragColor=vec4(fogit(c,w),clamp(smoothstep(-.25,.6,d)*.55+smoothstep(.6,3.,d)*.45+fo*.4,0.,1.)*step(-.3,d));}`:`
  void main(){vec3 q=vec3(w.xz*.045,t*.03);q.x+=t*.02;q.xy+=n3(q*1.7)*1.1;float a=n3(q)*.55+n3(q*2.7+3.)*.3+n3(q*7.)*.15;float ck=abs(a-.5);float h=smoothstep(.13,.0,ck);h=max(h,smoothstep(.56,.7,a));
  vec3 c=vec3(.035,.02,.02)*(.5+n3(w*1.3));c+=mix(vec3(.7,.05,.0),vec3(6.5,1.7,.18),h)*(h*h*1.2+.06);gl_FragColor=vec4(fogit(c,w),1.);}`)}));world.add(m)}
 mountains();
 floats=[];placeProps();
 for(const m of world.children)if(m.material&&m.material.isShaderMaterial&&!m.material.transparent)m.renderOrder=6;
 // végétation
 {const t=M.tree,TW=t.tw,HH=t.th,mk=()=>{const c=document.createElement('canvas');c.width=TW*4;c.height=HH;return c},ga=mk().getContext('2d',{willReadFrequently:true}),gb=mk().getContext('2d',{willReadFrequently:true});ga.lineCap=gb.lineCap='round';const cs=c=>`rgb(${min(255,c[0])|0},${min(255,c[1])|0},${min(255,c[2])|0})`,nc=(x,y,z)=>{const l=hypot(x,y,z);return[(x/l*.5+.5)*255,(y/l*.5+.5)*255,(z/l*.5+.5)*255]};
  if(T$('tree_'+t.f).image.width>64){ga.drawImage(T$('tree_'+t.f).image,0,0);gb.drawImage(T$('tree_'+t.f+'_n').image,0,0)}
  const W2=TW*4,ia=ga.getImageData(0,0,W2,HH).data,ib=gb.getImageData(0,0,W2,HH).data;let av=[0,0,0],na=0;for(let i=0;i<ia.length;i+=64)if(ia[i+3]>200){for(let j=0;j<3;j++)av[j]+=ia[i+j];na++}av=av.map(v=>v/na);
  const fl=(d,c)=>{const o=new Uint8Array(d.length);for(let y=0;y<HH;y++)for(let x=0;x<W2;x++){const i=(y*W2+x)*4,j=((HH-1-y)*W2+x)*4,a=ia[i+3],s=a>8?d:null;for(let k=0;k<3;k++)o[j+k]=s?s[i+k]:c[k];o[j+3]=a}const t=new THREE.DataTexture(o,W2,HH);t.generateMipmaps=true;t.minFilter=THREE.LinearMipmapLinearFilter;t.magFilter=THREE.LinearFilter;t.anisotropy=4;t.needsUpdate=true;return t};
  const tA=fl(ia,av),tN=fl(ib,[128,150,230]);tA.colorSpace=THREE.SRGBColorSpace;
  const bill=s=>{s.vertexShader=s.vertexShader.replace('#include <uv_vertex>','#include <uv_vertex>\nfloat hv=floor(fract(instanceMatrix[3].x*3.71)*4.);vMapUv=vec2((uv.x+hv)*.25,uv.y);vT=uv.y;vR=fract(instanceMatrix[3].z*7.13);').replace('#include <common>','#include <common>\nvarying float vT;varying float vR;').replace('#include <begin_vertex>','vec3 rt=normalize(vec3(viewMatrix[0][0],0.,viewMatrix[2][0]));vec3 transformed=rt*position.x+vec3(0.,position.y,0.);')},hide=s=>{s.uniforms.nU=nearU;s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nuniform vec4 nU;varying float vD;').replace('#include <begin_vertex>','#include <begin_vertex>');s.vertexShader=s.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nvD=nU.z>0.?distance(instanceMatrix[3].xz,nU.xy)-nU.z:9.;if(vD<-3.)gl_Position=vec4(9.,9.,9.,1.);');s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying float vD;').replace('#include <map_fragment>','if(vD<2.&&fract(dot(floor(gl_FragCoord.xy),vec2(.754877,.569840)))>(vD+3.)/5.)discard;\n#include <map_fragment>')};
  const lam=ql<3,mat=lam?new THREE.MeshLambertMaterial({map:tA,alphaTest:.4,side:THREE.DoubleSide}):new THREE.MeshStandardMaterial({map:tA,alphaTest:.4,roughness:1,envMapIntensity:.35,side:THREE.DoubleSide});mat.alphaTest=.02;mat.alphaToCoverage=true;mat.userData.nm=tN;mat.customProgramCacheKey=()=>'t'+t.f+(lam?'m':'');
  mat.onBeforeCompile=s=>{bill(s);hide(s);if(lam)ambi(s,{lagon:.2,canyon:.5}[M.id]||.78);s.uniforms.nm={value:tN};s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform sampler2D nm;varying float vT;varying float vR;')
   .replace('#include <map_fragment>',`#include <map_fragment>\nfloat lod=max(0.,log2(length(fwidth(vMapUv*vec2(${W2}.,${HH}.)))));diffuseColor.a*=1.+min(lod,3.)*.1;`+(t.f==='burnt'?'totalEmissiveRadiance+=vec3(5.,1.1,.1)*step(.55,diffuseColor.r);':'')+`diffuseColor.rgb*=mix(${t.dk},1.15,smoothstep(0.,.75,vT))*(.8+.35*vR)*${t.f==='chene'?'vec3(1.75,1.62,1.35)':'1.'};`)
   .replace('#include <normal_fragment_maps>','vec3 nt=texture2D(nm,vMapUv).xyz*2.-1.;vec3 U=normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz);vec3 Rr=normalize(cross(U,vec3(0.,0.,1.)));normal=normalize(Rr*nt.x+U*nt.y+cross(Rr,U)*nt.z);')
   .replace('#include <opaque_fragment>',`vec3 sv=normalize((viewMatrix*vec4(${SV},0.)).xyz);float bk=pow(max(dot(-normalize(vViewPosition),sv),0.),3.);outgoingLight+=diffuseColor.rgb*vec3(.7,.6,.4)*bk*${t.f==='palm'?'(.5+.6*abs(nt.x))':'(.15+.45*abs(nt.x))'};\n#include <opaque_fragment>\ngl_FragColor.a=clamp((diffuseColor.a-.4)/mix(.22,.75,min(lod/3.,1.))+.5,0.,1.);if(gl_FragColor.a<.1)discard;`)};
  const dm=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,map:tA,alphaTest:.45,side:THREE.DoubleSide});dm.onBeforeCompile=bill;
  const cells={},want=t.n[touch?0:1];let n=0;for(let q=0;q<90000&&n<want;q++){const s=rnd()*L,o=(rnd()<.5?-1:1)*(t.r[0]+rnd()**1.9*t.r[1]),a=at(s,o),[d,dk]=dist(a.x,a.z);
   if(d<33&&abs(abs(o)-d)>3||d>=33&&T[dk].gap||(abs(o)<36&&(dkS(s)>.02||near(s,0)>0&&FT.jumps.some(j=>j.g&&near(s,j.s)>-6&&near(s,j.s)<j.g+6)))||abs(o)<27&&inTun(s,8)||abs(o)<20&&bobW(s)>.05||abs(o)<34&&wideS(s)>.05||d<t.r[0]-.4||(s<52||s>L-46)&&abs(o)<29||fbm(a.x*.022,a.z*.022)<(d<32?t.cl:.28))continue;const y=d<(M.sea?33:27)?roadY(s,o,a.x,a.z):grd(a.x,a.z,d,dk);if(M.lvl!==undefined&&y<M.lvl+.9||t.f==='chene'&&d>30&&mod(a.x*3.71,1)>=.75)continue;if(d>=33&&M.id==='canyon'&&[[5,0],[-5,0],[0,5],[0,-5]].some(e=>abs(grd(a.x+e[0],a.z+e[1],...dist(a.x+e[0],a.z+e[1]))-y)>3.2))continue;if(spots.some(p=>hypot(p[0]-a.x,p[1]-a.z)<p[2]+1.5))continue;
   const sc=(t.s[0]+rnd()*t.s[1])*(d>40?1.12:1),k=floor(a.x/120)+'_'+floor(a.z/120);(cells[k]=cells[k]||[]).push([a.x,y-.3,a.z,sc,.85+rnd()*.35]);n++}
  flora(cells);herbes();
  const D=new THREE.Object3D();for(const k in cells){const l=cells[k],m=new THREE.InstancedMesh(new THREE.PlaneGeometry(t.q[0],t.q[1]).translate(0,t.q[1]/2-.2,0),mat,l.length);l.forEach((t,i)=>{D.position.set(t[0],t[1],t[2]);D.scale.set(t[3],t[3]*t[4],t[3]);D.updateMatrix();m.setMatrixAt(i,D.matrix)});m.castShadow=true;m.customDepthMaterial=dm;m.computeBoundingSphere();m.boundingSphere.radius+=9;m.renderOrder=3;m.userData.n=l.length;world.add(m)}
  // rochers
  const nb=M.rock[1],big=M.rock[2],rg=[0,1,2].map(i=>wGeo('rock'+i)),rm=wMat('rock'),B={};
  for(let i=0;i<nb;i++){const o=(rnd()<.5?-1:1)*(14.2+rnd()*(big?18:9)),s=40+rnd()*(L-80),a=at(s,o),z=(.6+rnd()*1.3)*(abs(o)>18?1+big*3*rnd():1);if(!(free(s-4,s+4)&&bobW(s)<.05&&dist(a.x,a.z)[0]>13.4+z*.6)||spots.some(p=>hypot(p[0]-a.x,p[1]-a.z)<p[2]+z))continue;D.position.set(a.x,roadY(s,min(24,max(-24,o)),a.x,a.z)+z*.12,a.z);D.rotation.set(0,rnd()*6,0);D.scale.set(z*1.25,z,z);D.updateMatrix();const k=floor(s/L*8)*3+i%3;(B[k]=B[k]||[]).push(D.matrix.clone())}
  for(const k in B){const m=new THREE.InstancedMesh(rg[k%3],rm,B[k].length);B[k].forEach((q,i)=>m.setMatrixAt(i,q));m.castShadow=m.receiveShadow=true;m.computeBoundingSphere();world.add(m)}}
 decor();attractions();hazards();murs();
 // flocons, poussière ou braises
 fM.uniforms.k.value.set(...(M.fl?M.fl.c:[0,0,0]));fM.uniforms.vv.value.set(...(M.fl?M.fl.v:[0,0,0]));fM.uniforms.sz.value=M.fl?M.fl.s:0;flakes.visible=!!M.fl;
 for(const o of world.children){const g=o.geometry;let R0=99;if(o.isMesh){if(!g.boundingSphere)g.computeBoundingSphere();R0=o.isInstancedMesh?99:g.boundingSphere.radius*o.scale.x}const fl=o.userData.flat||o===sea$;if(!fl&&!o.isInstancedMesh||o.customDepthMaterial)o.traverse(q=>q.layers.enable(2));if(!fl&&o.renderOrder!==5&&R0>3.5&&(!o.isInstancedMesh||o.customDepthMaterial))o.traverse(q=>q.layers.enable(1))}if(sea$)sea$.layers.enable(2);
 mapBounds();cullList();warm=2;cubeAll=1;
}
function tex(w,h,f){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'));const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t}
let crowd$=[];const crD=new THREE.Object3D();
/* le public saute et les bateaux tanguent */
function cheer(t){for(const m of floats){m.position.y=m.userData.b+sin(t*.9+m.position.x)*.12;m.rotation.z=sin(t*.7+m.position.z)*.045;m.rotation.x=sin(t*.6+m.position.x)*.03}
 if(!crowd$.length)return;const g=crowd$[0].l[0];if(!g||hypot(cam.position.x-g[0],cam.position.z-g[2])>230)return;for(const{k,l,v}of crowd$){l.forEach((p,i)=>{const f=t*(5.2+p[4])+i*1.7,j=v===2?0:max(0,sin(f))*.22;crD.position.set(p[0],p[1]+j,p[2]);crD.rotation.set(0,p[3]+sin(f*.5)*.12,sin(f*.5+1.)*.06);crD.scale.setScalar(p[4]);crD.updateMatrix();k.setMatrixAt(i,crD.matrix)});k.instanceMatrix.needsUpdate=true}}
/* plaques turbo : modèle Blender posé sur la courbe de la route, flèches qui défilent et halo */
function padMaker(){const g0=wGeo('pad'),m=wMat('pad'),b0=m.onBeforeCompile;m.onBeforeCompile=s=>{b0(s);s.uniforms.tt=time$;s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute float pz;varying float vZ;').replace('#include <begin_vertex>','#include <begin_vertex>\nvZ=pz;');s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform float tt;varying float vZ;').replace('totalEmissiveRadiance+=vColor*eg;','{float w=pow(.5+.5*cos(6.2832*(vZ*.2-tt*1.5)),3.);totalEmissiveRadiance+=vColor*(.55+2.6*w)+vec3(1.,.75,.4)*w*w*.5;}')};
 const hm=new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide,uniforms:{t:time$},vertexShader:'attribute float k;varying vec2 u;varying float q;void main(){u=uv;q=k;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`varying vec2 u;varying float q;uniform float t;void main(){float a;vec3 c;if(q>.5){float w=.5+.5*cos(6.2832*(u.y*1.4-t*1.5));a=pow(1.-u.x,2.2)*(.34+.7*w*w)*smoothstep(0.,.08,u.y)*smoothstep(1.,.92,u.y);c=mix(vec3(1.,.32,.03),vec3(1.,.72,.2),w);}else{vec2 d=max(abs(u-.5)-vec2(.30,.36),0.)/vec2(.20,.14);a=pow(max(1.-length(d),0.),2.)*(.20+.07*sin(t*5.));c=vec3(1.,.42,.06);}gl_FragColor=vec4(c*a*1.5,a);}`});
 const P0=g0.attributes.position,N0=g0.attributes.normal;
 return(s,o)=>{const lift=.07,pt=(x,z,h)=>{const S=mod(s+z,L),q=at(S+L,o+x);return[q.x,roadY(S,o+x,q.x,q.z)+lift+h,q.z]},a=at(s+3.5,o),e=(pt(0,7,0)[1]-pt(0,0,0)[1])/7,f=(pt(1.7,3.5,0)[1]-pt(-1.7,3.5,0)[1])/3.4,ca=cos(a.a),sa=sin(a.a),g=g0.clone(),p=g.attributes.position,n=g.attributes.normal,z=new Float32Array(p.count);
  for(let i=0;i<p.count;i++){const X=P0.getX(i),Y=P0.getY(i),Z=P0.getZ(i),w=pt(X,Z,Y);p.setXYZ(i,...w);z[i]=Z;const fl=N0.getY(i)<-.3?-1:1;const nx=fl*N0.getX(i)-f*fl*N0.getY(i),nz=fl*(N0.getZ(i)-e*N0.getY(i)),ny=fl*(N0.getY(i)+e*N0.getZ(i)+f*N0.getX(i)),l=hypot(nx,ny,nz)||1;n.setXYZ(i,(ca*nx+sa*nz)/l,ny/l,(-sa*nx+ca*nz)/l)}
  g.setAttribute('pz',new THREE.BufferAttribute(z,1));const M1=new THREE.Mesh(g,m);M1.receiveShadow=true;M1.userData.flat=1;world.add(M1);
  const v=[],uv=[],k=[],ix=[],grid=(nx,nz,fn,kk)=>{const b=v.length/3;for(let i=0;i<=nx;i++)for(let j=0;j<=nz;j++){v.push(...fn(i/nx,j/nz));uv.push(i/nx,j/nz);k.push(kk)}for(let i=0;i<nx;i++)for(let j=0;j<nz;j++){const c=b+i*(nz+1)+j,d=c+nz+1;ix.push(c,c+1,d,d,c+1,d+1)}};
  grid(4,8,(x,y)=>pt((x-.5)*6.4,-1.4+y*9.8,.0),0);for(const q of[-1,1])grid(1,8,(x,y)=>pt(q*(1.56+x*.12),y*7,.16+x*.85),1);
  const h=new THREE.BufferGeometry();h.setAttribute('position',new THREE.Float32BufferAttribute(v,3));h.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));h.setAttribute('k',new THREE.Float32BufferAttribute(k,1));h.setIndex(ix);const H=new THREE.Mesh(h,hm);H.renderOrder=7;H.userData.flat=1;world.add(H)}}
function decor(){
 bend('depart',0,1,wMat('fan'),(i,z)=>{const f=frameAt(roadPl(-1.5,.01),z);f.X.multiplyScalar(W/8.4);return f},1,{sh:0,flat:1});
 const G=new THREE.Group(),q=at(0,0);G.position.set(q.x,E(q.x,q.z),q.z);G.rotation.y=q.a;world.add(G);
 const wm=wMat('prop'),arch=new THREE.Mesh(wGeo('arch',M.arch),wm);arch.castShadow=arch.receiveShadow=true;G.add(arch);
 {const m=new THREE.Mesh(wGeo('pan_arr'),wm);m.position.set(0,6.2,0);m.castShadow=true;G.add(m)}
 const D=new THREE.Object3D(),inst=(g,m,n,f)=>{const k=new THREE.InstancedMesh(g,m,n);for(let i=0;i<n;i++){f(i,D,k);D.updateMatrix();k.setMatrixAt(i,D.matrix)}k.castShadow=n<100;k.computeBoundingSphere();world.add(k);return k};
 const standY=max(...[-40,-20,0,20,44].map(s=>{const a=at(s+L,0);return E(a.x,a.z)}));lamps=[];{for(const k of[-1,0,1]){const m=new THREE.Mesh(wGeo('lentille'),new THREE.MeshBasicMaterial({color:0x220808}));m.position.set(k*2.3,4.05,-.42);G.add(m);lamps.push(m)}}
 crowd$=[];if(M.crowd){{const g=wGeo('stand',M.arch);for(const k of[-1,1])for(const s of[-29,-9,11,31]){const a=at(s+L,k*14.6);wPut(g,wm,a.x,standY+1.02,a.z,a.a+(k<0?PI:0))}}const col=['#d3262f','#2348d8','#f59a12','#178a55','#e8e4dc','#8a3fd0','#22243a'],C=new THREE.Color(),pos=[];
  for(let i=0;i<M.crowd*(touch?.62:1);i++){const tr=floor(rnd()*4),s=-38+rnd()*80,o=(i%2?1:-1)*(14.6+tr*1.5),a=at(s+L,o),c0=at(s+L,Math.sign(o)*13.5);pos.push([a.x,E(c0.x,c0.z)*.0+standY+1.05+tr*.85,a.z,a.a+(o>0?-PI/2:PI/2)+(rnd()-.5)*.8,.85+rnd()*.22,floor(rnd()*7)])}
  const fm=wMat('fan');for(let v=0;v<3;v++){const g=wGeo('fan'+v);for(let h=0;h<2;h++){const l=pos.filter((p,i)=>i%3===v&&i%2===h),k=new THREE.InstancedMesh(g,fm,l.length);l.forEach((p,i)=>{D.position.set(p[0],p[1],p[2]);D.rotation.y=p[3];D.scale.setScalar(p[4]);D.updateMatrix();k.setMatrixAt(i,D.matrix);k.setColorAt(i,C.set(col[p[5]]))});k.receiveShadow=true;k.computeBoundingSphere();world.add(k);crowd$.push({k,l,v})}}}
 D.rotation.set(0,0,0);D.scale.setScalar(1);
 inst(wGeo('mark',0xe2352b),wm,floor(L/44)*2,(i,D)=>{const s=floor(i/2)*44+8,o=(i%2?1:-1)*11.2,a=at(s,o);D.position.set(a.x,free(s-3,s+3)&&bobW(s)<.05?E(a.x,a.z)+prof(o,s)+.6:-400,a.z)});
 const S=[[],[]];for(let i=0;i<N;i+=9)if(abs(T[i].k)>.0105&&free(i*DS-3,i*DS+3)&&bobW(i*DS)<.05)S[T[i].k>0?1:0].push(i);
 S.forEach((l,k)=>{if(!l.length)return;inst(wGeo(k?'signL':'signR',0xd3262f),wm,l.length,(i,D)=>{const s=l[i]*DS,o=k?-12.4:12.4,p=at(s,o);D.position.set(p.x,E(p.x,p.z)+2,p.z);D.rotation.set(0,p.a+PI+(k?.55:-.55),0)})});
 // murs de pneus à l'extérieur des grands virages
 {const g=wGeo('tyres',M.arch);let last=-99,n=0;for(let i=0;i<N&&n<13;i+=3){const s=i*DS,K=abs(T[i].k);if(K<.0125||s-last<4.2&&s-last>=0&&0)continue;if(s-last<70||!free(s-8,s+8)||bobW(s)>.05)continue;last=s;n++;const sd=T[i].k>0?1:-1;const l=[];for(let j=0;j<4;j++){const S=s+j*4.05,o=-sd*11.9,a=at(S,o);if(!free(S-3,S+3)||dist(a.x,a.z)[0]<11.4)continue;l.push([a,S,o])}if(!l.length)continue;const m=new THREE.InstancedMesh(g,wm,l.length);l.forEach(([a,S,o],j)=>{D.position.set(a.x,roadY(S,o,a.x,a.z)-.04,a.z);D.rotation.set(0,a.a+PI/2,0);D.scale.setScalar(1);D.updateMatrix();m.setMatrixAt(j,D.matrix)});m.castShadow=m.receiveShadow=true;m.computeBoundingSphere();world.add(m)}D.rotation.set(0,0,0)}
 fete();
 // vibreurs
 kerbs();
 // turbos : sur les portions les plus droites
 pads=[];
 const padAt=padMaker();
 for(let j=0;j<5;j++){let b=null;for(let i=0;i<60;i++){const s=(j+.12+.76*i/60)/5*L;if(s<110||!free(s-6,s+14)||bobW(s-3)+bobW(s+11)>.02)continue;const c=max(T[floor(s/DS)%N].km,T[floor((s+40)/DS)%N].km);if(!b||c<b[1])b=[s,c]}if(!b)continue;const o=[-3.2,2.6,0,3.4,-2.4][j];pads.push({s:b[0],o});padAt(b[0],o)}
 for(const s of[...FT.jumps.map(j=>j.s-82),...FT.loops.filter(l=>!l.cont).map(l=>l.s-l.A-48)])if(s>12&&free(s,s+8))for(const o of[-3.4,3.4]){pads.push({s,o});padAt(s,o)}
 // boîtes à objets
 boxes=[];for(let r=0;r<6;r++){let s=(r+.32)/6*L,k=0;while(k++<40&&!(free(s-4,s+4)&&s>150))s+=6;if(k<40)for(const o of[-5,-1.7,1.7,5]){const a=at(s,o);boxes.push({x:a.x,y:gh(s,o,a.x,a.z)+1.15,z:a.z,t:0})}}
 boxM=new THREE.InstancedMesh(boxG,boxMat,boxes.length);boxM.frustumCulled=false;world.add(boxM);boxI=new THREE.InstancedMesh(boltG,boltMat,boxes.length);boxI.frustumCulled=false;boxI.renderOrder=9;boxM.renderOrder=8;world.add(boxI);boxF=new THREE.InstancedMesh(frG.clone(),frM.clone(),boxes.length);boxF.frustumCulled=false;boxF.castShadow=true;world.add(boxF);
 // pièces
 coins=[];const rows=9;for(let r=0;r<rows;r++){let s=(r+.55)/rows*L;const o=sin(r*2.3)*4.8,o2=clamp(-T[floor(s/DS)%N].k*160,-3,3);for(let i=0;i<5;i++){const S=s+i*5.5,O=clamp(o+o2*i/4,-6,6),a=at(S,O);if(free(S-2,S+2))coins.push({s:mod(S,L),o:O,x:a.x,y:gh(S,O,a.x,a.z)+1,z:a.z,on:1})}}
 for(const j of FT.jumps)for(let i=0;i<7;i++){const x=4+i*8,a=at(j.s+x,0),e=at(j.s,0);coins.push({s:mod(j.s+x,L),x:a.x,y:E(e.x,e.z)+j.h+.9+(x<25?.235*x-.0046*x*x:3+.005*(x-25)-.0023*(x-25)**2),z:a.z,on:1})}
 for(const l of FT.loops)for(let i=0;i<12;i++){const p=loopP(l,(i+1)/13,sin(i*.9)*3,1.1);coins.push({s:mod(l.s,L),x:p.x,y:p.y,z:p.z,on:1})}
 for(const d of FT.decks)for(let i=-2;i<=2;i++){const s=d.c+i*7,a=at(s,i*1.6);coins.push({s,x:a.x,y:gh(s,0,a.x,a.z)+1,z:a.z,on:1})}
 const cg=mdlGeo('coin').rotateX(PI/2).scale(.62,.62,.62);
 coinMesh=new THREE.InstancedMesh(cg,metal(.2,{color:0xffd27a,emissive:0xb86a00,emissiveIntensity:.35}),coins.length);coinMesh.castShadow=true;coinMesh.frustumCulled=false;world.add(coinMesh);
}
const cD=new THREE.Object3D();function spinCoins(t){const px=cam.position.x,pz=cam.position.z,far=(o,d)=>(o.x-px)**2+(o.z-pz)**2>d*d;let n=0,b0=0;coins.forEach((c,i)=>{if(!c.on||far(c,140))return;cD.position.set(c.x,c.y+sin(t*2.4+c.s)*.08,c.z);cD.rotation.y=t*3+c.s*.3;cD.scale.setScalar(1);cD.updateMatrix();coinMesh.setMatrixAt(n++,cD.matrix)});coinMesh.count=n;coinMesh.visible=n>0;coinMesh.instanceMatrix.needsUpdate=true;boxes.forEach((b,i)=>{if(far(b,170))return;const j=b0++,k=b.t>0?.0001:min(1,.2-b.t*2);cD.position.set(b.x,b.y+.12+sin(t*2+i)*.13,b.z);cD.rotation.set(.22*sin(t*.9+i),t*.95+i,.22*cos(t*.8+i));cD.scale.setScalar(k);cD.updateMatrix();boxM.setMatrixAt(j,cD.matrix);boxF.setMatrixAt(j,cD.matrix);cD.rotation.set(0,atan2(px-b.x,pz-b.z)+sin(t*1.7+i)*.55,sin(t*2.3+i)*.10);cD.updateMatrix();boxI.setMatrixAt(j,cD.matrix)});for(const m of[boxM,boxF,boxI]){m.count=b0;m.visible=b0>0}cD.rotation.set(0,0,0);boxF.instanceMatrix.needsUpdate=boxM.instanceMatrix.needsUpdate=boxI.instanceMatrix.needsUpdate=true;}

/* ---------- Attractions ---------- */
function tubeU(){const d=FT.decks.find(d=>d.glass);if(!d)return new THREE.Vector4(1e6,1e6,1,0);const a=at(d.c-90,0),b=at(d.c+90,0),l=hypot(b.x-a.x,b.z-a.z);return new THREE.Vector4((a.x+b.x)/2,(a.z+b.z)/2,(b.x-a.x)/l,(b.z-a.z)/l)}
// looping en goutte : courbure douce en bas, serrée en haut ; table position / angle
function loopTab(l){const n=400,th=[0],x=[0],y=[0];let S=0;const k=u=>.26+sin(PI*u)**2;for(let i=0;i<n;i++)S+=k((i+.5)/n)/n;let t=0,hm=0;for(let i=0;i<n;i++){const d=k((i+.5)/n)/n/S*2*PI,m=t+d/2;x.push(x[i]+cos(m)/n);y.push(y[i]+sin(m)/n);t+=d;th.push(t);hm=max(hm,y[i+1])}
 l.len=l.H/hm;l.X=x[n]*l.len;l.tab=[th,x.map(v=>v*l.len),y.map(v=>v*l.len)];if(l.join)l.E=l.join-l.s-l.X}
function loopT(l,q){const f=clamp(q,0,1)*400,i=min(399,floor(f)),u=f-i;return l.tab.map(a=>lerp(a[i],a[i+1],u))}
const loopC=(l,q)=>l.d*LS*(1-2*ss(.12,.88,q));
function loopP(l,q,u,h=0){const[t,x,y]=loopT(l,q),b=at(l.s,0),o=loopC(l,q)+u,f=x-sin(t)*h,ca=cos(b.a),sa=sin(b.a);return{x:b.x+ca*o+sa*f,y:l.e+.12+y+cos(t)*h,z:b.z-sa*o+ca*f,a:b.a,i:Math.round((l.s+l.X*q)/DS)%N,t}}
const range=(a,b,d)=>{const n=max(2,Math.round((b-a)/d)),r=[];for(let i=0;i<=n;i++)r.push(lerp(a,b,i/n));return r};
const rp=(s,o,h)=>{const a=at(s,o);return{x:a.x,y:roadY(s,clamp(o,-9.1,9.1),a.x,a.z)+h,z:a.z}};
const whiteT=()=>{const t=new THREE.DataTexture(new Uint8Array([255,255,255,255]),1,1);t.needsUpdate=true;return t};
const hexs=c=>'#'+c.toString(16).padStart(6,'0');

/* décor de fête : montgolfières, fanions, ballons */
function fete(){const bm=wMat('fan');const PALS=[['#ff4d5e','#ffffff'],['#ffc928','#ff7a1c'],['#2f8bff','#ffffff'],['#9a4dff','#ffd23a'],['#18c9a0','#ffffff']],C=new THREE.Color();balloons=[];
 for(let i=0;i<9;i++){const s=(i+.4)/9*L,o=(i%2?1:-1)*(42+rnd()*70),a=at(s,o);
  const G=new THREE.Group(),m=new THREE.Mesh(wGeo('balloon',PALS[i%5][0]),bm);G.add(m);const y=E(a.x,a.z)+30+rnd()*26;G.position.set(a.x,y,a.z);G.scale.setScalar(.9+rnd()*.7);world.add(G);balloons.push({G,y,p:rnd()*6})}
 garlands()}
function floatB(t){if(balloons)for(const b of balloons){b.G.position.y=b.y+sin(t*.35+b.p)*2.2;b.G.rotation.y=t*.06+b.p}
 lamps.forEach((m,i)=>{const go=state!=='grid',on=state==='grid'&&4-lastC>i;go&&state==='race'?m.material.color.setRGB(.2,4,.5):on?m.material.color.setRGB(5,.25,.12):m.material.color.setRGB(.10,.03,.03)})}
