/* ---------- Hautes herbes : semées par cases autour du joueur, couchées par le vent et par les voitures ---------- */
const HB={neon:{n:1.5,h:.62,r:[10.8,17],lo:.30,c:[.015,.09,.10],c2:[.06,.16,.26],tip:2.6},
ruines:{n:2.4,h:1.02,r:[10.3,44],lo:.22,c:[.115,.215,.030],c2:[.36,.38,.085],tip:1.75},
 lagon:{n:2.6,h:.82,r:[10.8,30],lo:.0,c:[.16,.33,.045],c2:[.42,.52,.10],tip:1.55,sol:1},
 neige:{n:1.5,h:.74,r:[10.8,34],lo:.33,c:[.10,.22,.20],c2:[.34,.40,.34],tip:2.3},
 canyon:{n:1.0,h:.72,r:[10.8,36],lo:.42,c:[.46,.27,.07],c2:[.78,.56,.20],tip:1.35},
 volcan:{n:2.4,h:.85,r:[10.6,30],lo:.22,c:[.10,.07,.085],c2:[.34,.17,.10],tip:1.3,feu:1}};
const HC$=20,hbU={me:{value:new THREE.Vector4()},R:{value:30}};let hb$=null;
function touffe(k){const P=[],C=[],I=[];let q=k*77+3;const r=()=>hash(q++,k*13);for(let b=0;b<k;b++){const a=r()*6.283,dx=cos(a),dz=sin(a),w=k<6?.050:.034,o=r()*.30,h=.45+.55*r(),l=h*(.22+.5*r()),n=P.length/3,v=.8+.4*r();
  for(const[f,y,e,w1]of[[0,-.06,0,1],[.38,.6,.55,.72],[1,1,1,0]])for(const s of w1?[-1,1]:[0]){P.push(dx*(o+l*f)-dz*w*w1*s,h*y,dz*(o+l*f)+dx*w*w1*s);C.push(e,v)}
  I.push(n,n+1,n+3,n,n+3,n+2,n+2,n+3,n+4)}return{P:new THREE.Float32BufferAttribute(P,3),C:new THREE.Float32BufferAttribute(C,2),I}}
function herbeMat(H){const m=new THREE.MeshLambertMaterial({side:THREE.DoubleSide}),v=a=>`vec3(${a.map(x=>x.toFixed(3))})`;m.customProgramCacheKey=()=>'hb'+M.id;m.onBeforeCompile=s=>{ambi(s,{lagon:.35,canyon:.6}[mb$]||.8);s.uniforms.t=time$;s.uniforms.hm=hbU.me;s.uniforms.hR=hbU.R;
 s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec2 hc;attribute vec4 ip;attribute vec4 ic;uniform float t,hR;uniform vec4 hm;varying vec3 vH;').replace('#include <beginnormal_vertex>','vec3 objectNormal=normalize(vec3(sin(ic.x*6.283)*.35,1.,cos(ic.x*6.283)*.35));')
 .replace('#include <begin_vertex>',`float ca=cos(ic.x*6.283),sa=sin(ic.x*6.283),dq=distance(ip.xz,cameraPosition.xz),fo=1.-smoothstep(hR*.62,hR,dq+ic.z*hR*.12);vec3 tq=position*vec3(1.,1.,1.);tq.xz=mat2(ca,-sa,sa,ca)*tq.xz;tq*=ip.w;tq.y*=fo;tq.xz*=.35+.65*fo;tq*=step(.06,fo);
  float wv=sin(t*1.5+ip.x*.13+ip.z*.09)*.6+sin(t*3.3+ip.x*.7+ip.z*.5)*.28;tq.x+=wv*hc.x*hc.x*.16*ip.w;tq.z+=wv*hc.x*hc.x*.10*ip.w;
  vec2 dp=ip.xz-hm.xy;float pr=1.-smoothstep(.7,2.1,length(dp)),py=pr*step(abs(ip.y-hm.z),2.);tq.y*=1.-.78*py;tq.xz+=normalize(dp+.001)*py*hc.x*.45;
  vec3 transformed=ip.xyz+tq;vec3 cb=mix(${v(H.c)},${v(H.c2)},ic.y);vH=cb*mix(.42,${H.tip.toFixed(2)},hc.x)*hc.y;${H.feu?'vH+=vec3(2.6,.55,.05)*smoothstep(.8,1.,hc.x)*step(.55,ic.z)*(.7+.5*sin(t*3.+ip.x*5.));':''}`);
 s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vH;').replace('#include <color_fragment>','diffuseColor.rgb=vH;').replace('#include <normal_fragment_begin>','#include <normal_fragment_begin>\nnormal=normalize(vNormal);')
 .replace('#include <opaque_fragment>',`float bk=pow(max(dot(normalize(vFW),${SV}),0.),3.);outgoingLight+=vH*bk*vec3(.9,.8,.5)${H.feu?';outgoingLight+=max(vH-.5,0.)':''};\n#include <opaque_fragment>`)};return m}
function herbes(){const H=M.hb===undefined?HB[mb$]:M.hb;hb$=null;if(!H)return;const k=touch?5:8;hb$={H,k,g:touffe(k),m:herbeMat(H),c:new Map(),q:[],x:1e9,z:0}}
/* une case : positions tirées au sort, toujours les mêmes pour une case donnée */
function herbeCase(X,Z){const F=hb$,H=F.H,x0=X*HC$,z0=Z*HC$,near$=[],R0=(H.r[1]+HC$*.75)**2;for(let i=0;i<N;i+=2){const d=(T[i].x-x0-HC$/2)**2+(T[i].z-z0-HC$/2)**2;if(d<R0)near$.push(i)}if(!near$.length)return 0;
 const n=round(HC$*HC$*H.n*(touch?.62:1)),A=new Float32Array(n*4),B=new Uint8Array(n*4);let c=0,y0=1e9,y1=-1e9,sd=(X*7349+Z*9151)|0;const rr=()=>{sd=(sd*1103515245+12345)&0x7fffffff;return sd/0x7fffffff},nd=noiseT().image.data,nz=(x,z,k,q)=>nd[((floor(z*k*256)&255)*256+(floor(x*k*256)&255))*4+q]/255;
 const sp=spots.filter(p=>abs(p[0]-x0-HC$/2)<HC$+p[2]&&abs(p[1]-z0-HC$/2)<HC$+p[2]);
 for(let j=0;j<n;j++){const x=x0+rr()*HC$,z=z0+rr()*HC$,ra=rr(),rb=rr(),rc=rr();let m=1e9,i=0;for(const q of near$){const d=(T[q].x-x)**2+(T[q].z-z)**2;if(d<m){m=d;i=q}}
  const d=Math.sqrt(m);if(d<H.r[0]||d>H.r[1]||rb<ss(H.r[1]*.55,H.r[1],d)*.8)continue;const p1=fbm(x*.045+7,z*.045+3,2);if(p1<H.lo)continue;const t=T[i],s=i*DS+(x-t.x)*sin(t.a)+(z-t.z)*cos(t.a),o=(x-t.x)*cos(t.a)-(z-t.z)*sin(t.a);
  if(t.gap||F.no[i])continue;if((s<56||s>L-46)&&d<25.5)continue;const w=d<(M.sea?33:27),yf=(x,z,o)=>w?roadY(s,o,x,z):grd(x,z,d,i),y=yf(x,z,o);if(M.lvl!==undefined&&y<M.lvl+(H.feu?.7:1.1))continue;
  if(H.sol&&nz(x,z,.0043,2)*.55+nz(x,z,.031,0)*.45<.43)continue;const o2=o+Math.sign(o)*.5;if(abs(yf(x+cos(t.a)*Math.sign(o)*.5,z-sin(t.a)*Math.sign(o)*.5,o2)-y)>.42)continue;let bad=0;for(const p of sp)if((p[0]-x)**2+(p[1]-z)**2<(p[2]*.62)**2){bad=1;break}if(bad)continue;
  A[c*4]=x;A[c*4+1]=y;A[c*4+2]=z;A[c*4+3]=H.h*(.62+.75*rc)*(.75+.7*p1)*(d<12?.72:1);B[c*4]=ra*255;B[c*4+1]=clamp((nz(x,z,.021,1)-.25)*1.6+(rb-.5)*.35,0,1)*255;B[c*4+2]=rb*255;y0=min(y0,y);y1=max(y1,y);c++}
 if(!c)return 0;const g=new THREE.InstancedBufferGeometry();g.setAttribute('position',F.g.P);g.setAttribute('hc',F.g.C);g.setIndex(F.g.I);g.setAttribute('ip',new THREE.InstancedBufferAttribute(A.slice(0,c*4),4));g.setAttribute('ic',new THREE.InstancedBufferAttribute(B.slice(0,c*4),4,true));g.instanceCount=c;g.boundingSphere=new THREE.Sphere(V(x0+HC$/2,(y0+y1)/2+.4,z0+HC$/2),HC$*.74+(y1-y0)/2);
 const o=new THREE.Mesh(g,F.m);o.receiveShadow=true;o.renderOrder=4;o.userData.n$=c;world.add(o);return o}
function herbeStep(all){const F=hb$;if(!F)return;if(!F.no){F.no=new Uint8Array(N);for(let i=0;i<N;i++){const s=i*DS;F.no[i]=dkS(s)>.02||inTun(s,8)||wideS(s)>.03||bobW(s)>.03?1:0}}
 const R=[0,24,34,62][ql]*(touch?1:1.12)*(ks<.85?.85:1),x=cam.position.x,z=cam.position.z;hbU.R.value=R;hbU.me.value.set(me.x,me.z,me.y,0);const on=R>0;if(F.on!==on){F.on=on;for(const o of F.c.values())if(o)o.visible=on}if(!on)return;
 if(all||hypot(x-F.x,z-F.z)>3||F.R!==R){F.x=x;F.z=z;F.R=R;F.q=[];const r=Math.ceil(R/HC$)+1,X=floor(x/HC$),Z=floor(z/HC$);const vx=x+sin(me.a)*14,vz=z+cos(me.a)*14;for(let i=-r;i<=r;i++)for(let j=-r;j<=r;j++){const a=X+i,b=Z+j,dx=max(0,abs((a+.5)*HC$-x)-HC$/2),dz=max(0,abs((b+.5)*HC$-z)-HC$/2),d=hypot(dx,dz),k=a+','+b,o=F.c.get(k);if(o)o.visible=d<R;if(o===undefined&&d<R+12)F.q.push([hypot((a+.5)*HC$-vx,(b+.5)*HC$-vz),a,b,k])}F.q.sort((a,b)=>b[0]-a[0]);
  if(F.c.size>(touch?70:150))for(const[k,o]of F.c){const[a,b]=k.split(',');if(hypot((a*1+.5)*HC$-x,(b*1+.5)*HC$-z)>R+60){if(o){world.remove(o);o.geometry.dispose()}F.c.delete(k)}}}
 const t0=performance.now();while(F.q.length&&(all||performance.now()-t0<1.6)){const[,a,b,k]=F.q.pop();const o=herbeCase(a,b);F.c.set(k,o);if(o)o.layers.set(0)}}
