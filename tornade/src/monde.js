// monde : terrain, chemin, blé, ciel, brume. Tout est calculé autour de la caméra, la route est infinie.
import * as THREE from 'three';
export const SUN=new THREE.Vector3(.80,.36,.30).normalize();
export const R=z=>26*Math.sin(z*.0061)+38*Math.sin(z*.0019+.4)-14.8;
export const dR=z=>.1586*Math.cos(z*.0061)+.0722*Math.cos(z*.0019+.4);
export const H=(x,z)=>1.5*Math.sin(x*.011+1)*Math.sin(z*.013)+2.4*Math.sin(z*.0052+x*.003);
const sm=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)};
export const prof=d=>{const a=Math.abs(d),g=(m,w)=>Math.exp(-(((a-m)/w)**2));return -.17*g(.82,.30)+.05*g(0,.5)+.24*g(3.7,.55)+.12*sm(3.4,4.6,a)};
export const sol=(x,z)=>H(x,z)+prof((x-R(z))*Math.cos(Math.atan(dR(z))));
export const U={t:{value:0},cam:{value:new THREE.Vector3()},tor:{value:new THREE.Vector4(0,0,300,20)},eclair:{value:new THREE.Vector4()},vent:{value:1},camion:{value:new THREE.Vector4(0,0,0,0)},pads:{value:[new THREE.Vector3(),new THREE.Vector3(),new THREE.Vector3(),new THREE.Vector3()]},bruit:{value:null},dens:{value:.0021}};
const G_COM=`
uniform float t;uniform vec3 cam;uniform vec4 tor;uniform vec4 eclair;uniform float vent;uniform vec4 camion;uniform vec3 pads[4];uniform sampler2D bruit;uniform float dens;
float Rz(float z){return 26.*sin(z*.0061)+38.*sin(z*.0019+.4)-14.8;}
float dRz(float z){return .1586*cos(z*.0061)+.0722*cos(z*.0019+.4);}
float Hh(vec2 p){return 1.5*sin(p.x*.011+1.)*sin(p.y*.013)+2.4*sin(p.y*.0052+p.x*.003);}
float dRoute(vec2 p){float k=dRz(p.y);return (p.x-Rz(p.y))/sqrt(1.+k*k);}
float gs(float a,float m,float w){a=(a-m)/w;return exp(-a*a);}
float prof(float d){float a=abs(d);return -.17*gs(a,.82,.30)+.05*gs(a,0.,.5)+.24*gs(a,3.7,.55)+.12*smoothstep(3.4,4.6,a);}
/* horizon : bande claire à gauche, poussière ailleurs */
vec3 horizon(vec3 d){float k=smoothstep(-.35,1.,dot(normalize(d.xz+1e-5),vec2(.93,.37)));vec3 c=mix(vec3(.30,.215,.15),vec3(1.05,.80,.47),k*k);vec2 q=normalize(tor.xy-cam.xz+1e-4);float dt=length(tor.xy-cam.xz);float a=dot(normalize(d.xz+1e-5),q);c=mix(c,vec3(.50,.29,.155),smoothstep(.80,1.,a)*exp(-dt*.0016)*.75);return c+eclair.w*vec3(.35,.40,.55);}
vec2 ventAt(vec2 p){vec2 r=p-tor.xy;float l=length(r);vec2 v=vec2(-r.y,r.x)/(l+.01)*.8-r/(l+.01)*.6;float k=clamp(150./(l+25.),0.,1.6);return mix(vec2(-.85,-.35),v,clamp(k,0.,1.))*(.55+k);}
`;
const C=THREE.ShaderChunk;
C.fog_pars_vertex='#ifdef USE_FOG\nvarying vec3 vFW;\n#endif';
C.fog_vertex='#ifdef USE_FOG\nvec4 fw_=vec4(transformed,1.);\n#ifdef USE_INSTANCING\nfw_=instanceMatrix*fw_;\n#endif\nvFW=(modelMatrix*fw_).xyz;\n#endif';
C.fog_pars_fragment='#ifdef USE_FOG\nvarying vec3 vFW;\n'+G_COM+'\n#endif';
C.fog_fragment=`#ifdef USE_FOG
vec3 fd=vFW-cameraPosition;float fl=length(fd);float nh=exp(-max(0.,vFW.y-2.)*.012);
float dT=length(vFW.xz-tor.xy);float pou=exp(-dT*.016)*.9;
float ff=1.-exp(-fl*dens*(.55+.6*nh)*(1.+1.2*pou));gl_FragColor.rgb=mix(gl_FragColor.rgb,horizon(fd),ff);
gl_FragColor.rgb=mix(gl_FragColor.rgb,vec3(.42,.255,.14),clamp(pou*nh*smoothstep(4.,90.,fl),0.,.85));
#endif`;
/** branche les réglages communs + modifications sur un matériau */
export function W(m,o={}){m.onBeforeCompile=s=>{for(const k in U)s.uniforms[k]=U[k];Object.assign(s.uniforms,o.u||{});
 if(o.v||o.vp){s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\n'+G_COM+(o.vp||''));for(const k in o.v||{})s.vertexShader=s.vertexShader.replace(k,o.v[k])}
 if(o.fp)s.fragmentShader=s.fragmentShader.replace('void main() {',o.fp+'\nvoid main() {');for(const k in o.f||{})s.fragmentShader=s.fragmentShader.replace(k,o.f[k])};m.customProgramCacheKey=()=>o.k||'w';return m}
export {G_COM};
const L=new THREE.TextureLoader();
export const tex=(f,srgb,rep=1,an=8)=>new Promise((ok,ko)=>L.load('tex/'+f,x=>{x.wrapS=x.wrapT=THREE.RepeatWrapping;if(srgb)x.colorSpace=THREE.SRGBColorSpace;x.anisotropy=an;ok(x)},undefined,ko));
export async function monde(scene,Q){
 const [bruit,terre,terreN,champ,ble]=await Promise.all([tex('bruit.png'),tex('terre.jpg',1),tex('terre_n.jpg'),tex('champ.jpg',1),tex('ble.webp',1)]);U.bruit.value=bruit;
 // ---- sol
 const lig=(pts)=>{const r=[];for(const[a,b,n]of pts)for(let i=0;i<n;i++)r.push(a+(b-a)*i/n);r.push(pts[pts.length-1][1]);return r};
 const xs=lig([[-1500,-300,6],[-300,-60,10],[-60,-12,12],[-12,-5,10],[-5,5,Q>1?70:40],[5,12,10],[12,60,12],[60,300,10],[300,1500,6]]),zs=lig([[-1400,-300,7],[-300,-60,14],[-60,-16,24],[-16,40,Q>1?230:130],[40,110,110],[110,300,50],[300,1600,14]]);
 const P=[],I=[];for(const z of zs)for(const x of xs)P.push(x,0,z);const n=xs.length;for(let j=0;j<zs.length-1;j++)for(let i=0;i<n-1;i++){const a=j*n+i;I.push(a,a+n,a+1,a+1,a+n,a+n+1)}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(P.map((v,i)=>i%3===1?1:0),3));g.setIndex(I);
 const uZ={value:0},T={terre:{value:terre},terreN:{value:terreN},champ:{value:champ},uZ};
 const sol=new THREE.Mesh(g,W(new THREE.MeshStandardMaterial({roughness:.95}),{k:'sol',u:T,vp:'uniform float uZ;uniform sampler2D terreN;varying vec3 vP;varying float vD;float ht(vec2 p){float d=dRoute(p);float n=textureLod(terreN,p*.22,1.).b-.5;return Hh(p)+prof(d)+n*.17*smoothstep(5.,3.,abs(d))+n*.05*(1.-smoothstep(4.,20.,abs(d)));}',
  v:{'#include <beginnormal_vertex>':'vec2 wp=vec2(position.x,position.z+uZ);wp.x+=Rz(wp.y);float e_=.12+.004*length(wp-cam.xz);vec3 objectNormal=normalize(vec3(ht(wp-vec2(e_,0.))-ht(wp+vec2(e_,0.)),2.*e_,ht(wp-vec2(0.,e_))-ht(wp+vec2(0.,e_))));','#include <begin_vertex>':'vec3 transformed=vec3(wp.x,ht(wp),wp.y);vP=transformed;vD=dRoute(wp);'},
  fp:'uniform sampler2D terre,terreN,champ;varying vec3 vP;varying float vD;vec3 tN;float hT;',
  f:{'#include <map_fragment>':`vec2 p=vP.xz;float a=abs(vD);float n1=texture2D(bruit,p*.021).r,n2=texture2D(bruit,p*.11).r;
   vec4 tn=texture2D(terreN,p*.22);vec4 tn2=texture2D(terreN,p.yx*.071+.3);hT=tn.b;vec3 te=texture2D(terre,p*.22).rgb;te*=.85+2.1*texture2D(terre,p.yx*.071).r;te=mix(vec3(dot(te,vec3(.4,.45,.15))),te,.78)*vec3(1.42,1.36,1.28);
   float orn=gs(a,.82,.30);te=mix(te,te*vec3(.62,.60,.60),orn*.55);te=mix(te,te*1.35+vec3(.03,.018,.008),gs(a,0.,.42)*.5+gs(a,1.75,.5)*.35);
   vec3 ch=texture2D(champ,p*.13).rgb*(.55+.6*n1);float far=smoothstep(18.,90.,length(p-cam.xz));float og=texture2D(bruit,p*.0035+vec2(t*.045,t*.018)).r;ch=mix(vec3(dot(ch,vec3(.35,.5,.15))),ch,.78);ch*=mix(.30,.60+.48*smoothstep(.35,.8,og),far);
   float m=smoothstep(3.1,4.3,a+(n2-.5)*1.6+(hT-.5)*.8);for(int i=0;i<4;i++)if(pads[i].z>0.)m*=smoothstep(pads[i].z*.8,pads[i].z,length(p-pads[i].xy)+n2*3.);
   diffuseColor.rgb=mix(te,ch,m);tN=vec3((tn.rg-.5)*2.+(tn2.rg-.5)*1.1,0.)*(1.-.75*m)*(1.-smoothstep(25.,120.,length(p-cam.xz))*.6);`,
   '#include <normal_fragment_maps>':'vec3 wn=normalize(vNormal_());','#include <roughnessmap_fragment>':'float roughnessFactor=roughness;'}}));
 // normale : on repasse par le repère monde
 const old=sol.material.onBeforeCompile;sol.material.onBeforeCompile=s=>{old(s);s.fragmentShader=s.fragmentShader.replace('vec3 wn=normalize(vNormal_());','vec3 wn=inverseTransformDirection(normal,viewMatrix);wn=normalize(wn+vec3(tN.x,0.,-tN.y)*.85);normal=normalize((viewMatrix*vec4(wn,0.)).xyz);')};
 sol.frustumCulled=false;sol.receiveShadow=true;scene.add(sol);
 // ---- blé : brins proches + cartes plus loin
 const rnd=(s=>()=>(s=(s*16807)%2147483647)/2147483647)(77);
 const BV=`attribute vec4 ins;uniform float cote;uniform float av;varying float vH;varying float vT;
  vec2 place(out float s){vec2 c=cam.xz+vec2(0.);vec2 dirC=normalize(vec2(-viewMatrix[0].z,-viewMatrix[2].z)+1e-5);c+=dirC*cote*av;vec2 p=mod(ins.xy*cote-c+cote*.5,cote)-cote*.5+c;float d=abs(dRoute(p));float n=textureLod(bruit,p*.11,0.).r;s=smoothstep(3.55,4.7,d+(n-.5)*1.7);for(int i=0;i<4;i++)if(pads[i].z>0.)s*=smoothstep(pads[i].z*.86,pads[i].z,length(p-pads[i].xy)+n*2.);return p;}
  vec3 couche(vec2 p,float h,float k){vec2 v=ventAt(p);float g=textureLod(bruit,p*.0042-v*t*.030,0.).r;float g2=textureLod(bruit,p*.03-v*t*.16,0.).r;float b=(.10+.50*smoothstep(.3,.85,g)+.20*g2)*vent;b=min(b*length(v),1.25);float e=exp(-dot(p-camion.xy,p-camion.xy)*.30)*camion.z;vec2 q=v/(length(v)+.01);float hh=pow(h,1.6);vT=g;return vec3(q.x*b*hh*.95,-(b*b*.42+e*.8)*h*k,q.y*b*hh*.95);}`;
 const herbes=[];function pied(geo,mat,N,cote,av,sha){const G=new THREE.InstancedBufferGeometry();G.index=geo.index;for(const k in geo.attributes)G.setAttribute(k,geo.attributes[k]);const A=new Float32Array(N*4);for(let i=0;i<N;i++){A[i*4]=rnd();A[i*4+1]=rnd();A[i*4+2]=rnd()*6.283;A[i*4+3]=rnd()}G.setAttribute('ins',new THREE.InstancedBufferAttribute(A,4));G.instanceCount=N;const m=new THREE.Mesh(G,mat);m.frustumCulled=false;m.receiveShadow=sha;scene.add(m);herbes.push(m.geometry);return m}
 {const p=[],c=[],no=[],ix=[];const K=Q>1?8:6;for(let i=0;i<K;i++){const a=rnd()*6.28,r=Math.sqrt(rnd())*.46,x=Math.cos(a)*r,z=Math.sin(a)*r,h=.80+rnd()*.32,o=rnd()*6.28,w=.0075,lx=Math.cos(o)*w,lz=Math.sin(o)*w,tx=(rnd()-.5)*.16,tz=(rnd()-.5)*.16,v=.75+rnd()*.4;let b=p.length/3;
   for(let j=0;j<3;j++){const u=j/2*.84,k=1-u*.4;for(const s of[-1,1]){p.push(x+tx*u*u+lx*s*k,h*u,z+tz*u*u+lz*s*k);c.push(v*(.10+.42*u),v*(.065+.285*u),v*(.03+.115*u))}}ix.push(b,b+1,b+2,b+2,b+1,b+3,b+2,b+3,b+4,b+4,b+3,b+5);
   for(const q of[0,1]){const ex=Math.cos(o+q*1.57)*.0135,ez=Math.sin(o+q*1.57)*.0135;b=p.length/3;for(const[u,s]of[[.79,0],[.87,-1],[.87,1],[1.06,0]]){p.push(x+tx*u*u+ex*s,h*u,z+tz*u*u+ez*s);const l=v*(u>.9?1.12:.92);c.push(.60*l,.415*l,.195*l)}ix.push(b,b+1,b+2,b+2,b+1,b+3)}}
  for(let i=0;i<p.length;i+=3)no.push(0,1,0);const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(no,3));g.setAttribute('color',new THREE.Float32BufferAttribute(c,3));g.setIndex(ix);
  const cote=Q>1?56:42;pied(g,W(new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide}),{k:'brin',u:{cote:{value:cote},av:{value:.40}},vp:BV,v:{'#include <begin_vertex>':`float s_;vec2 p_=place(s_);float ca=cos(ins.z),sa=sin(ins.z);float ta=s_*(.82+.36*ins.w)*smoothstep(cote*.5,cote*.40,length(p_-cam.xz-normalize(vec2(-viewMatrix[0].z,-viewMatrix[2].z)+1e-5)*cote*av));vec3 q_=position*vec3(1.,ta,1.);q_.xz=mat2(ca,sa,-sa,ca)*q_.xz;if(ta<.42)q_=vec3(0.,-9.,0.);vec3 transformed=vec3(p_.x,Hh(p_)+prof(dRoute(p_))-.03,p_.y)+q_;transformed+=couche(p_,q_.y,1.);vH=position.y;`},
   fp:'varying float vH;varying float vT;',f:{'#include <normal_fragment_begin>':'vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;','#include <color_fragment>':'diffuseColor.rgb*=vColor.rgb*(.80+.45*smoothstep(.3,.8,vT));','#include <emissivemap_fragment>':'totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.72,.42)*.30*smoothstep(.25,1.,vH);'}}),Q>2?17000:Q>1?10500:4200,cote,.40,Q>1)}
 {const g=new THREE.PlaneGeometry(2.6,1.16,3,3);g.translate(0,.57,0);const a=g.attributes.position;const g2=g.clone().rotateY(1.57);const mer=(A,B)=>{const G=new THREE.BufferGeometry();for(const k of['position','normal','uv']){const s=A.attributes[k].itemSize;G.setAttribute(k,new THREE.Float32BufferAttribute([...A.attributes[k].array,...B.attributes[k].array],s))}const n=A.attributes.position.count;G.setIndex([...A.index.array,...[...B.index.array].map(i=>i+n)]);return G};const G=mer(g,g2);
  const f=(cote,av,N,pr)=>pied(G,W(new THREE.MeshLambertMaterial({map:ble,side:THREE.DoubleSide,alphaTest:.32}),{k:'carte'+pr,u:{cote:{value:cote},av:{value:av}},vp:BV,v:{'#include <begin_vertex>':`float s_;vec2 p_=place(s_);float ca=cos(ins.z),sa=sin(ins.z);float dc=length(p_-cam.xz);float ta=s_*(.80+.32*ins.w)*smoothstep(cote*.5,cote*.38,length(p_-cam.xz-normalize(vec2(-viewMatrix[0].z,-viewMatrix[2].z)+1e-5)*cote*av))${pr?'*smoothstep(12.,20.,dc)*step(.55,s_)':'*smoothstep(38.,55.,dc)*step(.55,s_)'};vec3 q_=position*vec3(${pr?'1.':'2.2'},ta,${pr?'1.':'2.2'});q_.xz=mat2(ca,sa,-sa,ca)*q_.xz;if(ta<.05)q_=vec3(0.,-9.,0.);vec3 transformed=vec3(p_.x,Hh(p_)+prof(dRoute(p_))-.05,p_.y)+q_;transformed+=couche(p_,q_.y,1.);vH=position.y;`,'#include <beginnormal_vertex>':'vec3 objectNormal=vec3(0.,1.,0.);'},fp:'varying float vH;varying float vT;',f:{'#include <normal_fragment_begin>':'vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;','#include <map_fragment>':'vec4 mt=texture2D(map,vMapUv);mt.a*=1.+.35*max(0.,log2(length(fwidth(vMapUv)*1024.)));diffuseColor=vec4(mix(vec3(dot(mt.rgb,vec3(.35,.5,.15))),mt.rgb,.80)*vec3(.80,.76,.80)*(.82+.5*smoothstep(.3,.8,vT)),mt.a);','#include <emissivemap_fragment>':'totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.72,.42)*.26*smoothstep(.3,1.,vH);'}}),N,cote,av,false);
  f(Q>1?84:64,.42,Q>2?5200:Q>1?3600:1900,1);f(300,.45,Q>2?6500:Q>1?4200:1800,0)}
 // ---- ciel d'orage
 const ciel=new THREE.Mesh(new THREE.SphereGeometry(1,48,32),new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,uniforms:{...U},vertexShader:'varying vec3 vd;void main(){vd=position;vec4 q=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position*900.,1.);gl_Position=q.xyww;}',fragmentShader:G_COM+`varying vec3 vd;
  float nu(vec2 p){return texture2D(bruit,p).r*.62+texture2D(bruit,p*2.7+.3).r*.26+texture2D(bruit,p*7.1).b*.12;}
  void main(){vec3 d=normalize(vd);vec3 hz=horizon(d);float y=max(d.y,0.);vec2 pl=cam.xz+d.xz*(330./(y+.075));vec2 r=pl-tor.xy;float l=length(r);float an=2.6*exp(-l/420.)+t*.05*exp(-l/500.)+l*.0006;float c=cos(an),s=sin(an);vec2 q=mat2(c,s,-s,c)*r;
   float a=atan(q.y,q.x);vec2 st=vec2(a*.95493,log(l+60.)*.55-t*.004);float n=nu(q*.00065+vec2(t*.0012,0.));float n2=texture2D(bruit,q*vec2(.0019,.0007)+n*.12).b;float ra=nu(st*vec2(1.,.8));float k=mix(n,ra,.55*exp(-l/700.));
   float br=smoothstep(.30,.85,k)*.75+.25*n2;float coteS=smoothstep(-.8,1.,dot(normalize(d.xz+1e-5),vec2(.93,.37)));
   vec3 som=vec3(.056,.043,.036),cla=mix(vec3(.195,.145,.112),vec3(.46,.345,.25),coteS);vec3 cl=mix(som,cla,br*br*.9+.05);cl*=1.-.55*exp(-l*l/(260.*260.));cl+=vec3(.10,.055,.02)*coteS*smoothstep(.45,.05,y);
   float bande=smoothstep(.015,.17,y+(k-.5)*.075-.03*coteS);vec3 col=mix(hz,cl,bande);
   vec3 ed=normalize(eclair.xyz+1e-4);col+=eclair.w*(vec3(.55,.62,.85)*pow(max(0.,dot(d,ed)),18.)*(.35+k)*2.2+vec3(.05,.055,.07));
   gl_FragColor=vec4(col,1.);}`}));ciel.frustumCulled=false;ciel.renderOrder=-5;scene.add(ciel);
 return{maj(cam){uZ.value=Math.round(cam.z/.25)*.25},sol,ciel,bruit,alleger(){for(const g of herbes)g.instanceCount=Math.max(700,g.instanceCount*.72|0)}}}
