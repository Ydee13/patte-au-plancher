// monde : terrain, chemin, blé, ciel, brume. Tout est calculé autour de la caméra, la route est infinie.
import * as THREE from 'three';
const sm=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)};
export const SUN=new THREE.Vector3(.80,.36,.30).normalize();
export const R=z=>26*Math.sin(z*.0061)+38*Math.sin(z*.0019+.4)-14.8;
export const dR=z=>.1586*Math.cos(z*.0061)+.0722*Math.cos(z*.0019+.4);
/** réglages du décor partagés entre les calculs et la carte graphique */
export const E={fin:new THREE.Vector2(1e6,0),orn:1,fiss:Array.from({length:6},()=>new THREE.Vector4(-1e6,2.4,1,0)),gouf:-1e6,gd:1};
export const H=(x,z)=>E.fin.y*sm(E.fin.x-280,E.fin.x-40,z)+1.5*Math.sin(x*.011+1)*Math.sin(z*.013)+2.4*Math.sin(z*.0052+x*.003);
export const prof=d=>{const a=Math.abs(d),g=(m,w)=>Math.exp(-(((a-m)/w)**2));return E.orn*(-.17*g(.82,.30)+.05*g(0,.5)+.24*g(3.7,.55))+.12*sm(3.4,4.6,a)};
const jag=x=>1.1*Math.sin(x*1.3)+.6*Math.sin(x*3.1+1);
export const creu=(x,z)=>{const d=x-R(z);let c=0,b=0;for(const f of E.fiss)if(f.w>.01){const w=f.y*f.w;c=Math.max(c,38*(1-sm(w*.55,w,Math.abs(z-f.x+jag(x+f.x)))) *sm(-.5,.2,f.z*d));const q=z-f.x;if(Math.abs(q)<w+11)b+=f.w*sm(-.3,1.2,f.z*d)*(q<0?1.1*sm(-w-10,-w,q):-1.7*(1-sm(w,w+10,q)))}if(c<1)c+=b;const g=E.gouf+3*jag(x*.35)+jag(x);const e=70*(1-sm(g-5,g,z*E.gd));return e>.01?Math.max(c,e):c};
export const sol0=(x,z)=>H(x,z)+prof((x-R(z))*Math.cos(Math.atan(dR(z))));
export const sol=(x,z)=>sol0(x,z)-(E.gouf>-1e5||E.fiss[0].x>-1e5?creu(x,z):0);
export const U={t:{value:0},cam:{value:new THREE.Vector3()},tor:{value:new THREE.Vector4(0,0,300,20)},eclair:{value:new THREE.Vector4()},vent:{value:1},camion:{value:new THREE.Vector4(0,0,0,0)},pads:{value:[new THREE.Vector3(),new THREE.Vector3(),new THREE.Vector3(),new THREE.Vector3()]},bruit:{value:null},dens:{value:.0021},th:{value:0},fin:{value:E.fin},fiss:{value:E.fiss},gouf:{value:-1e6},gd:{value:1},voile:{value:0},voC:{value:new THREE.Color(.40,.385,.36)},front:{value:new THREE.Vector4(0,1,-1e6,30)},mt:{value:new THREE.Vector4(1,.17,0,0)},sun:{value:SUN.clone()},swk:{value:1},azB:{value:new THREE.Vector2(.93,.37)},volc:{value:new THREE.Vector4(0,1,0,0)},
 hzA:{value:new THREE.Color()},hzB:{value:new THREE.Color()},hzC:{value:new THREE.Color()},nuA:{value:new THREE.Color()},nuB:{value:new THREE.Color()},nuC:{value:new THREE.Color()},pouc:{value:new THREE.Color()},vegA:{value:new THREE.Color(1,1,1)},vegK:{value:new THREE.Vector2(0,1)}};
const G_COM=`
uniform float t;uniform vec3 cam;uniform vec4 tor;uniform vec4 eclair;uniform float vent;uniform vec4 camion;uniform vec3 pads[4];uniform sampler2D bruit;uniform float dens;uniform float th;uniform vec2 fin;uniform vec4 fiss[6];uniform float gouf,gd,voile;uniform vec3 voC;uniform vec4 front;uniform vec4 mt;uniform float swk;uniform vec2 azB;uniform vec4 volc;uniform vec3 hzA,hzB,hzC,nuA,nuB,nuC,pouc;
float Rz(float z){return 26.*sin(z*.0061)+38.*sin(z*.0019+.4)-14.8;}
float dRz(float z){return .1586*cos(z*.0061)+.0722*cos(z*.0019+.4);}
float jag(float x){return 1.1*sin(x*1.3)+.6*sin(x*3.1+1.);}
float creu(vec2 p){float d=p.x-Rz(p.y);float c=0.,b=0.;for(int i=0;i<6;i++)if(fiss[i].w>.01){float w=fiss[i].y*fiss[i].w;c=max(c,38.*(1.-smoothstep(w*.55,w,abs(p.y-fiss[i].x+jag(p.x+fiss[i].x))))*smoothstep(-.5,.2,fiss[i].z*d));float q=p.y-fiss[i].x;if(abs(q)<w+11.)b+=fiss[i].w*smoothstep(-.3,1.2,fiss[i].z*d)*(q<0.?1.1*smoothstep(-w-10.,-w,q):-1.7*(1.-smoothstep(w,w+10.,q)));}if(c<1.)c+=b;float g=gouf+3.*jag(p.x*.35)+jag(p.x);float e=70.*(1.-smoothstep(g-5.,g,p.y*gd));return e>.01?max(c,e):c;}
float Hh(vec2 p){return fin.y*smoothstep(fin.x-280.,fin.x-40.,p.y)+1.5*sin(p.x*.011+1.)*sin(p.y*.013)+2.4*sin(p.y*.0052+p.x*.003);}
float dRoute(vec2 p){float k=dRz(p.y);return (p.x-Rz(p.y))/sqrt(1.+k*k);}
float gs(float a,float m,float w){a=(a-m)/w;return exp(-a*a);}
float prof(float d){float a=abs(d);return mt.x*(-.17*gs(a,.82,.30)+.05*gs(a,0.,.5)+.24*gs(a,3.7,.55))+.12*smoothstep(3.4,4.6,a);}
/* distance devant le front (vague, nuée, avalanche) */
float dF(vec2 p){return dot(p,front.xy)-front.z;}
/* horizon : bande claire à gauche, poussière ailleurs */
vec3 horizon(vec3 d){vec2 dn=normalize(d.xz+1e-5);float k=smoothstep(-.35,1.,dot(dn,azB));vec3 c=mix(hzA,hzB,k*k);if(th<.5){vec2 q=normalize(tor.xy-cam.xz+1e-4);float dt=length(tor.xy-cam.xz);c=mix(c,hzC,smoothstep(.80,1.,dot(dn,q))*exp(-dt*.0016)*.75);}else if(th>1.5&&th<2.5){c=mix(c,hzC,pow(max(0.,dot(dn,normalize(volc.xy+1e-4))),6.)*.8*volc.w);}return c+eclair.w*vec3(.35,.40,.55);}
vec2 ventAt(vec2 p){if(th>.5)return front.xy*(.55+.9*exp(-max(0.,dF(p))*.02));vec2 r=p-tor.xy;float l=length(r);vec2 v=vec2(-r.y,r.x)/(l+.01)*.8-r/(l+.01)*.6;float k=clamp(150./(l+25.),0.,1.6);return mix(vec2(-.85,-.35),v,clamp(k,0.,1.))*(.55+k);}
`;
const C=THREE.ShaderChunk;
C.fog_pars_vertex='#ifdef USE_FOG\nvarying vec3 vFW;\n#endif';
C.fog_vertex='#ifdef USE_FOG\nvec4 fw_=vec4(transformed,1.);\n#ifdef USE_INSTANCING\nfw_=instanceMatrix*fw_;\n#endif\nvFW=(modelMatrix*fw_).xyz;\n#endif';
C.fog_pars_fragment='#ifdef USE_FOG\nvarying vec3 vFW;\n'+G_COM+'\n#endif';
C.fog_fragment=`#ifdef USE_FOG
vec3 fd=vFW-cameraPosition;float fl=length(fd);float nh=exp(-max(0.,vFW.y-2.)*.012);
float dT=th<.5?length(vFW.xz-tor.xy):max(0.,dF(vFW.xz))*2.6+30.;float pou=th>2.5&&th<3.5?exp(-max(0.,vFW.z*gd-gouf)*.05)*.6*step(-1e5,gouf):exp(-dT*.016)*.9;
float ff=1.-exp(-fl*dens*(.55+.6*nh)*(1.+1.2*pou));gl_FragColor.rgb=mix(gl_FragColor.rgb,horizon(fd),ff);
gl_FragColor.rgb=mix(gl_FragColor.rgb,pouc,clamp(pou*nh*smoothstep(4.,90.,fl),0.,.85));
if(voile>.001)gl_FragColor.rgb=mix(gl_FragColor.rgb,voC,(1.-exp(-fl*voile*voile*.075))*min(1.,voile*1.6));
if(th>2.5&&th<3.5)gl_FragColor.rgb*=mix(1.,.07+.93*smoothstep(-20.,-1.5,vFW.y-Hh(vFW.xz)),exp(-fl*.0042));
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
 const xs=lig([[-1500,-430,5],[-430,-60,Q>1?24:12],[-60,-12,12],[-12,-5,10],[-5,5,Q>1?70:40],[5,12,10],[12,60,12],[60,430,Q>1?24:12],[430,1500,5]]),zs=lig([[-1500,-300,10],[-300,-110,30],[-110,-16,60],[-16,40,Q>1?230:130],[40,110,110],[110,300,50],[300,1600,14]]);
 const P=[],I=[];for(const z of zs)for(const x of xs)P.push(x,0,z);const n=xs.length;for(let j=0;j<zs.length-1;j++)for(let i=0;i<n-1;i++){const a=j*n+i;I.push(a,a+n,a+1,a+1,a+n,a+n+1)}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(P.map((v,i)=>i%3===1?1:0),3));g.setIndex(I);
 const uZ={value:0},T={terre:{value:terre},terreN:{value:terreN},champ:{value:champ},uZ};
 const sol=new THREE.Mesh(g,W(new THREE.MeshStandardMaterial({roughness:.95}),{k:'sol',u:T,vp:'uniform float uZ;uniform sampler2D terreN;varying vec3 vP;varying float vD;varying float vC;float ht(vec2 p){float d=dRoute(p);float n=textureLod(terreN,p*.22,1.).b-.5;return Hh(p)+prof(d)+n*mt.y*smoothstep(5.,3.,abs(d))+n*(th<.5?.05:th>3.5?.22:th>2.5?.03:th>1.5?.34:.16)*smoothstep(3.6,6.,abs(d))-creu(p);}',
  v:{'#include <beginnormal_vertex>':'vec2 wp=vec2(position.x,position.z+uZ);wp.x+=Rz(wp.y);float e_=.12+.004*length(wp-cam.xz);vec3 objectNormal=normalize(vec3(ht(wp-vec2(e_,0.))-ht(wp+vec2(e_,0.)),2.*e_,ht(wp-vec2(0.,e_))-ht(wp+vec2(0.,e_))));','#include <begin_vertex>':'vec3 transformed=vec3(wp.x,ht(wp),wp.y);vP=transformed;vD=dRoute(wp);vC=creu(wp);'},
  fp:'uniform sampler2D terre,terreN,champ;varying vec3 vP;varying float vD;varying float vC;vec3 tN;float hT;vec3 lave;float hum;float orn_(float a){return gs(a,.82,.34);}',
  f:{'#include <map_fragment>':`vec2 p=vP.xz;float a=abs(vD);float n1=texture2D(bruit,p*.021).r,n2=texture2D(bruit,p*.11).r;
   vec4 tn=texture2D(terreN,p*.22);vec4 tn2=texture2D(terreN,p.yx*.071+.3);hT=tn.b;vec3 te=texture2D(terre,p*.22).rgb;lave=vec3(0.);hum=0.;if(th<.5){te*=.85+2.1*texture2D(terre,p.yx*.071).r;te=mix(vec3(dot(te,vec3(.4,.45,.15))),te,.78)*vec3(1.42,1.36,1.28);
   float orn=gs(a,.82,.30);te=mix(te,te*vec3(.62,.60,.60),orn*.55);te=mix(te,te*1.35+vec3(.03,.018,.008),gs(a,0.,.42)*.5+gs(a,1.75,.5)*.35);}
   else if(mt.z>.5){/* route goudronnée : bande usée, traces, sable qui gagne les bords */te*=1.25+.9*(n1-.5);te=mix(te,te*.72,gs(a,.9,.5)*.6);float us=smoothstep(.25,.6,n2+.35*n1);float li=(1.-smoothstep(.055,.075,a))*step(.45,fract(p.y/7.))+(1.-smoothstep(.05,.07,abs(a-3.05)));te=mix(te,vec3(.62,.58,.50),li*us*.8);}
   else if(th>3.5){te=mix(te*.86,te*vec3(.52,.54,.58),orn_(a));te=mix(te,te*vec3(.72,.66,.60),gs(a,0.,.6)*.35*n1);}
   else{te=te*vec3(2.5,2.25,2.1);te=mix(te,te*.55,gs(a,.82,.30)*.6);}
   vec3 ch=texture2D(champ,p*.13).rgb*(.55+.6*n1);if(th<.5){float far=smoothstep(18.,90.,length(p-cam.xz));float og=texture2D(bruit,p*.0035+vec2(t*.045,t*.018)).r;ch=mix(vec3(dot(ch,vec3(.35,.5,.15))),ch,.78);ch*=mix(.30,.60+.48*smoothstep(.35,.8,og),far);}else ch*=th>3.5?1.05:th>2.5?.95:th>1.5?1.15:1.05;
   float m=smoothstep(3.1,4.3,a+(n2-.5)*1.6+(hT-.5)*.8);for(int i=0;i<4;i++)if(pads[i].z>0.)m*=smoothstep(pads[i].z*.8,pads[i].z,length(p-pads[i].xy)+n2*3.);
   if(th>.5&&th<1.5){hum=smoothstep(.45,.75,n1)*.8;}
   if(th>1.5&&th<2.5){float la=texture2D(bruit,p*.012+.2).b;float lb=texture2D(bruit,p*.05).b;float ve=smoothstep(.955,.995,la+.05*(lb-.5))*smoothstep(7.,16.,a);float pu=.65+.35*sin(t*.8+n1*20.);lave=vec3(2.6,.52,.06)*ve*pu+vec3(.55,.06,.01)*smoothstep(.90,.985,la)*smoothstep(6.,16.,a)*.5;}
   diffuseColor.rgb=mix(te,ch,m);if(vC>.05){float pf=clamp(vC*.05,0.,1.);diffuseColor.rgb=mix(texture2D(terre,vec2(p.x*.2,vP.y*.2)).rgb*vec3(.75,.6,.5),vec3(0.),smoothstep(0.,.55,pf));}tN=vec3((tn.rg-.5)*2.+(tn2.rg-.5)*1.1,0.)*(1.-.75*m)*(1.-smoothstep(25.,120.,length(p-cam.xz))*.6);`,
   '#include <normal_fragment_maps>':'vec3 wn=normalize(vNormal_());','#include <roughnessmap_fragment>':'float roughnessFactor=mix(roughness,.34,hum);','#include <emissivemap_fragment>':'totalEmissiveRadiance+=lave;'}}));
 // normale : on repasse par le repère monde
 const old=sol.material.onBeforeCompile;sol.material.onBeforeCompile=s=>{old(s);s.fragmentShader=s.fragmentShader.replace('vec3 wn=normalize(vNormal_());','vec3 wn=inverseTransformDirection(normal,viewMatrix);wn=normalize(wn+vec3(tN.x,0.,-tN.y)*.85);normal=normalize((viewMatrix*vec4(wn,0.)).xyz);')};
 sol.frustumCulled=false;sol.receiveShadow=true;scene.add(sol);
 // ---- blé : brins proches + cartes plus loin
 const rnd=(s=>()=>(s=(s*16807)%2147483647)/2147483647)(77);
 const BV=`attribute vec4 ins;uniform float cote;uniform float av;uniform vec2 vegK;varying float vH;varying float vT;
  vec2 place(out float s){vec2 c=cam.xz+vec2(0.);vec2 dirC=normalize(vec2(-viewMatrix[0].z,-viewMatrix[2].z)+1e-5);c+=dirC*cote*av;vec2 p=mod(ins.xy*cote-c+cote*.5,cote)-cote*.5+c;float d=abs(dRoute(p));float n=textureLod(bruit,p*.11,0.).r;s=smoothstep(3.55,4.7,d+(n-.5)*1.7);for(int i=0;i<4;i++)if(pads[i].z>0.)s*=smoothstep(pads[i].z*.86,pads[i].z,length(p-pads[i].xy)+n*2.);return p;}
  vec3 couche(vec2 p,float h,float k){vec2 v=ventAt(p);float g=textureLod(bruit,p*.0042-v*t*.030,0.).r;float g2=textureLod(bruit,p*.03-v*t*.16,0.).r;float b=(.10+.50*smoothstep(.3,.85,g)+.20*g2)*vent;b=min(b*length(v),1.25);float e=exp(-dot(p-camion.xy,p-camion.xy)*.30)*camion.z;vec2 q=v/(length(v)+.01);float hh=pow(h,1.6);vT=g;return vec3(q.x*b*hh*.95,-(b*b*.42+e*.8)*h*k,q.y*b*hh*.95);}`;
 const herbes=[],brins=[],cartesB=[];function pied(geo,mat,N,cote,av,sha){const G=new THREE.InstancedBufferGeometry();G.index=geo.index;for(const k in geo.attributes)G.setAttribute(k,geo.attributes[k]);const A=new Float32Array(N*4);for(let i=0;i<N;i++){A[i*4]=rnd();A[i*4+1]=rnd();A[i*4+2]=rnd()*6.283;A[i*4+3]=rnd()}G.setAttribute('ins',new THREE.InstancedBufferAttribute(A,4));G.instanceCount=N;const m=new THREE.Mesh(G,mat);m.frustumCulled=false;m.receiveShadow=sha;scene.add(m);herbes.push(m.geometry);(mat.alphaTest?cartesB:brins).push(m);return m}
 {const p=[],c=[],no=[],ix=[];const K=Q>1?8:6;for(let i=0;i<K;i++){const a=rnd()*6.28,r=Math.sqrt(rnd())*.46,x=Math.cos(a)*r,z=Math.sin(a)*r,h=.80+rnd()*.32,o=rnd()*6.28,w=.0075,lx=Math.cos(o)*w,lz=Math.sin(o)*w,tx=(rnd()-.5)*.16,tz=(rnd()-.5)*.16,v=.75+rnd()*.4;let b=p.length/3;
   for(let j=0;j<3;j++){const u=j/2*.84,k=1-u*.4;for(const s of[-1,1]){p.push(x+tx*u*u+lx*s*k,h*u,z+tz*u*u+lz*s*k);c.push(v*(.10+.42*u),v*(.065+.285*u),v*(.03+.115*u))}}ix.push(b,b+1,b+2,b+2,b+1,b+3,b+2,b+3,b+4,b+4,b+3,b+5);
   for(const q of[0,1]){const ex=Math.cos(o+q*1.57)*.0135,ez=Math.sin(o+q*1.57)*.0135;b=p.length/3;for(const[u,s]of[[.79,0],[.87,-1],[.87,1],[1.06,0]]){p.push(x+tx*u*u+ex*s,h*u,z+tz*u*u+ez*s);const l=v*(u>.9?1.12:.92);c.push(.60*l,.415*l,.195*l)}ix.push(b,b+1,b+2,b+2,b+1,b+3)}}
  for(let i=0;i<p.length;i+=3)no.push(0,1,0);const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(no,3));g.setAttribute('color',new THREE.Float32BufferAttribute(c,3));g.setIndex(ix);
  const cote=Q>1?56:42;pied(g,W(new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide}),{k:'brin',u:{cote:{value:cote},av:{value:.40}},vp:BV,v:{'#include <begin_vertex>':`float s_;vec2 p_=place(s_);float ca=cos(ins.z),sa=sin(ins.z);float ta=s_*(.82+.36*ins.w)*vegK.y*step(vegK.x,fract(ins.w*7.31))*smoothstep(cote*.5,cote*.40,length(p_-cam.xz-normalize(vec2(-viewMatrix[0].z,-viewMatrix[2].z)+1e-5)*cote*av));vec3 q_=position*vec3(1.,ta,1.);q_.xz=mat2(ca,sa,-sa,ca)*q_.xz;if(ta<.42*vegK.y||creu(p_)>.3)q_=vec3(0.,-9.,0.);vec3 transformed=vec3(p_.x,Hh(p_)+prof(dRoute(p_))-.03,p_.y)+q_;transformed+=couche(p_,q_.y,1.);vH=position.y;`},
   fp:'varying float vH;varying float vT;uniform vec3 vegA;',f:{'#include <normal_fragment_begin>':'vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;','#include <color_fragment>':'diffuseColor.rgb*=vegA*vColor.rgb*(.80+.45*smoothstep(.3,.8,vT));','#include <emissivemap_fragment>':'totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.72,.42)*.30*smoothstep(.25,1.,vH);'}}),Q>2?17000:Q>1?10500:4200,cote,.40,Q>1)}
 {const g=new THREE.PlaneGeometry(2.6,1.16,3,3);g.translate(0,.57,0);const a=g.attributes.position;const g2=g.clone().rotateY(1.57);const mer=(A,B)=>{const G=new THREE.BufferGeometry();for(const k of['position','normal','uv']){const s=A.attributes[k].itemSize;G.setAttribute(k,new THREE.Float32BufferAttribute([...A.attributes[k].array,...B.attributes[k].array],s))}const n=A.attributes.position.count;G.setIndex([...A.index.array,...[...B.index.array].map(i=>i+n)]);return G};const G=mer(g,g2);
  const f=(cote,av,N,pr)=>pied(G,W(new THREE.MeshLambertMaterial({map:ble,side:THREE.DoubleSide,alphaTest:.32}),{k:'carte'+pr,u:{cote:{value:cote},av:{value:av}},vp:BV,v:{'#include <begin_vertex>':`float s_;vec2 p_=place(s_);float ca=cos(ins.z),sa=sin(ins.z);float dc=length(p_-cam.xz);float ta=s_*(.80+.32*ins.w)*smoothstep(cote*.5,cote*.38,length(p_-cam.xz-normalize(vec2(-viewMatrix[0].z,-viewMatrix[2].z)+1e-5)*cote*av))${pr?'*smoothstep(12.,20.,dc)*step(.55,s_)':'*smoothstep(38.,55.,dc)*step(.55,s_)'};vec3 q_=position*vec3(${pr?'1.':'2.2'},ta,${pr?'1.':'2.2'});q_.xz=mat2(ca,sa,-sa,ca)*q_.xz;if(ta<.05)q_=vec3(0.,-9.,0.);vec3 transformed=vec3(p_.x,Hh(p_)+prof(dRoute(p_))-.05,p_.y)+q_;transformed+=couche(p_,q_.y,1.);vH=position.y;`,'#include <beginnormal_vertex>':'vec3 objectNormal=vec3(0.,1.,0.);'},fp:'varying float vH;varying float vT;',f:{'#include <normal_fragment_begin>':'vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;','#include <map_fragment>':'vec4 mt=texture2D(map,vMapUv);mt.a*=1.+.35*max(0.,log2(length(fwidth(vMapUv)*1024.)));diffuseColor=vec4(mix(vec3(dot(mt.rgb,vec3(.35,.5,.15))),mt.rgb,.80)*vec3(.80,.76,.80)*(.82+.5*smoothstep(.3,.8,vT)),mt.a);','#include <emissivemap_fragment>':'totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.72,.42)*.26*smoothstep(.3,1.,vH);'}}),N,cote,av,false);
  f(Q>1?84:64,.42,Q>2?5200:Q>1?3600:1900,1);f(300,.45,Q>2?6500:Q>1?4200:1800,0)}
 // ---- ciel d'orage
 const ciel=new THREE.Mesh(new THREE.SphereGeometry(1,48,32),new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,uniforms:{...U},vertexShader:'varying vec3 vd;void main(){vd=position;vec4 q=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position*900.,1.);gl_Position=q.xyww;}',fragmentShader:G_COM+`varying vec3 vd;
  float nu(vec2 p){return texture2D(bruit,p).r*.62+texture2D(bruit,p*2.7+.3).r*.26+texture2D(bruit,p*7.1).b*.12;}
  void main(){vec3 d=normalize(vd);vec3 hz=horizon(d);float y=max(d.y,0.);vec2 pl=cam.xz+d.xz*(330./(y+.075));vec2 r=pl-tor.xy*swk;float l=length(r);float an=2.6*exp(-l/420.)+t*.05*exp(-l/500.)+l*.0006;an*=swk;float c=cos(an),s=sin(an);vec2 q=mat2(c,s,-s,c)*r;
   float a=atan(q.y,q.x);vec2 st=vec2(a*.95493,log(l+60.)*.55-t*.004);float n=nu(q*.00065+vec2(t*.0012,0.));float n2=texture2D(bruit,q*vec2(.0019,.0007)+n*.12).b;float ra=nu(st*vec2(1.,.8));float k=mix(n,ra,.55*exp(-l/700.)*swk);
   float br=smoothstep(.30,.85,k)*.75+.25*n2;float coteS=smoothstep(-.8,1.,dot(normalize(d.xz+1e-5),azB));
   vec3 som=nuA,cla=mix(nuB,nuC,coteS);vec3 cl=mix(som,cla,br*br*.9+.05);cl*=1.-.55*exp(-l*l/(260.*260.))*swk;if(volc.w>0.){float vv=max(0.,dot(d,normalize(volc.xzy+1e-4)));cl+=vec3(.62,.13,.03)*pow(vv,9.)*(.12+.9*k*k)*volc.w;}cl+=hzB*vec3(.10,.07,.05)*coteS*smoothstep(.45,.05,y);
   float bande=smoothstep(.015,.17,y+(k-.5)*.075-.03*coteS);vec3 col=mix(hz,cl,bande);
   vec3 ed=normalize(eclair.xyz+1e-4);col+=eclair.w*(vec3(.55,.62,.85)*pow(max(0.,dot(d,ed)),18.)*(.35+k)*2.2+vec3(.05,.055,.07));
   col=mix(col,voC,min(1.,voile*1.35)*min(1.,voile*1.35));gl_FragColor=vec4(col,1.);}`}));ciel.frustumCulled=false;ciel.renderOrder=-5;scene.add(ciel);
 return{maj(cam){uZ.value=Math.round(cam.z/.25)*.25},T,brins,cartesB,sol,ciel,bruit,alleger(){for(const g of herbes)g.instanceCount=Math.max(700,g.instanceCount*.72|0)}}}
