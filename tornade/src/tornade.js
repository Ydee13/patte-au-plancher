// tornade volumétrique : on traverse la colonne pas à pas, avec un bruit enroulé autour de l'axe
import * as THREE from 'three';
import {U,W,G_COM,SUN} from './monde.js';
export function tornade(scene,Q,bois){
 const u={...U,sun:{value:SUN},force:{value:1},opa:{value:1}};
 const PAS=Q>2?48:Q>1?34:20;
 const m=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:u,vertexShader:'varying vec3 vW;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}',
 fragmentShader:G_COM+`varying vec3 vW;uniform vec3 sun;uniform float force,opa;
 vec2 axe(float h){float k=h/200.;return vec2(sin(h*.011-t*.35)*7.+sin(h*.023+t*.6)*3.,cos(h*.013+t*.28)*6.)*smoothstep(0.,.35,k)+vec2(-40.,20.)*k*k*(.8+.2*sin(t*.12));}
 float ray(float h){float k=h/200.;return tor.w*(.86+.95*k+.30*exp(-h*.05)+3.4*k*k*k+2.6*pow(k,8.));}
 vec4 dens3(vec3 p){float h=p.y;vec2 c=p.xz-axe(h);float l=length(c);float R0=ray(h);float a=atan(c.y,c.x)*.159155;
  float tw=h*.0042-t*(.34*force)*(24./(R0+8.));float n=textureLod(bruit,vec2(a*3.+tw,h*.0050-t*.05),0.).g;float n2=textureLod(bruit,vec2(a*5.+tw*2.1+.37,h*.013-t*.11),0.).r;float n3=textureLod(bruit,vec2(a*8.-tw*1.3,h*.030+t*.05),0.).r;
  float R1=R0*(.74+.40*n+.17*n2+.09*(n3-.5));float d=smoothstep(R1*1.04,R1*.66,l);d*=smoothstep(212.,150.,h);
  /* jupe de poussière */
  float rs=tor.w*(2.1+2.9*exp(-h*.024))*(1.+.10*sin(t*.7));float ta=t*.20*force*(30./(l+18.));float q1=textureLod(bruit,vec2(a*3.-ta+h*.004,l*.006+h*.010-t*.03),0.).r,q2=textureLod(bruit,vec2(a*7.-ta*2.2,l*.013-h*.024+t*.06),0.).r;float hh=tor.w*4.2*(.45+.95*q1);
  float s=smoothstep(rs,rs*.35,l)*smoothstep(hh,hh*.15,h)*smoothstep(.20,.70,q1*.60+q2*.44);
  return vec4(d,s*.85,n*.6+n2*.4,q1*.5+q2*.5);}
 void main(){vec3 ro=cameraPosition-vec3(tor.x,Hh(tor.xy)-2.,tor.y);vec3 rd=normalize(vW-cameraPosition);
  float A0=dot(rd.xz,rd.xz);float tc=max(0.,-dot(ro.xz,rd.xz)/max(A0,1e-4));float hc=clamp(ro.y+rd.y*tc,0.,205.);vec2 ax0=axe(hc);float jup=tor.w*(2.2+3.0*exp(-hc*.024))*smoothstep(tor.w*4.6,tor.w*3.2,hc);float B=max(ray(hc)*1.32+4.+abs(rd.y)*tor.w*3.,jup);float A=dot(rd.xz,rd.xz),b=dot(ro.xz-ax0,rd.xz),c=dot(ro.xz-ax0,ro.xz-ax0)-B*B;float D=b*b-A*c;if(D<0.)discard;D=sqrt(D);float t0=max(0.,(-b-D)/A),t1=(-b+D)/A;
  if(rd.y>1e-4){t0=max(t0,-ro.y/rd.y);t1=min(t1,(212.-ro.y)/rd.y);}else if(rd.y<-1e-4){t1=min(t1,-ro.y/rd.y);t0=max(t0,(212.-ro.y)/rd.y);}
  if(t1<=t0||t1<0.)discard;
  float dt=(t1-t0)/float(${PAS});float j=fract(sin(dot(gl_FragCoord.xy+fract(t)*61.,vec2(12.9898,78.233)))*43758.5453);float tt=t0+dt*j;vec3 col=vec3(0.);float al=0.;
  for(int i=0;i<${PAS};i++){vec3 p=ro+rd*tt;vec4 q=dens3(p);if(q.x+q.y>.004){vec2 cc=p.xz-axe(p.y);vec2 nr=cc/(length(cc)+.01);float nd=dot(nr,normalize(sun.xz));
    float li=smoothstep(-.75,1.,nd+(q.z-.5)*1.5);float k=p.y/200.;
    vec3 fu=mix(vec3(.045,.033,.027),vec3(.34,.235,.150),li*li);fu=mix(fu,fu*vec3(1.05,.80,.62),smoothstep(90.,0.,p.y)*.6);fu=mix(fu,vec3(.085,.068,.062)*(.7+li),smoothstep(.55,1.05,k));fu*=.30+1.25*q.z*q.z*1.3;
    float ls=smoothstep(-1.,1.,nd*.8+(q.w-.45)*2.2);vec3 po=mix(vec3(.12,.064,.032),vec3(.50,.275,.130),ls)*(.55+.45*smoothstep(0.,40.,p.y));
    float de=q.x*.16+q.y*.040;vec3 cx=(fu*q.x*.16+po*q.y*.040)/max(de,1e-5);cx+=eclair.w*vec3(.25,.28,.38);float a=1.-exp(-de*dt*min(1.,30./tor.w+.35));col+=(1.-al)*a*cx;al+=(1.-al)*a;if(al>.985)break;}
   tt+=dt;}
  float dist=length(ro.xz);float f=1.-exp(-dist*dens*.26);vec3 hz=horizon(rd);col=mix(col,hz*al,f);al*=opa*(1.-.25*f);gl_FragColor=vec4(col*opa,al);}`,blending:THREE.CustomBlending,blendSrc:THREE.OneFactor,blendDst:THREE.OneMinusSrcAlphaFactor,premultipliedAlpha:true}));
 m.frustumCulled=false;m.renderOrder=20;scene.add(m);
 // débris en orbite (calculés par la carte graphique)
 const N=Q>2?900:Q>1?600:260,g=new THREE.InstancedBufferGeometry(),bg=new THREE.BoxGeometry(1,1,1);g.index=bg.index;for(const k in bg.attributes)g.setAttribute(k,bg.attributes[k]);const A=new Float32Array(N*4),B=new Float32Array(N*4);for(let i=0;i<N;i++){A[i*4]=Math.random();A[i*4+1]=Math.random()**1.7;A[i*4+2]=Math.random()*6.283;A[i*4+3]=Math.random();const s=Math.random();B[i*4]=.12+.3*Math.random();B[i*4+1]=.05+.08*Math.random();B[i*4+2]=s<.12?1.6+Math.random()*1.6:.7+2.4*Math.random();if(s<.12)B[i*4]=1.2+Math.random();B[i*4+3]=Math.random()}
 g.setAttribute('ia',new THREE.InstancedBufferAttribute(A,4));g.setAttribute('ib',new THREE.InstancedBufferAttribute(B,4));
 const deb=new THREE.Mesh(g,W(new THREE.MeshLambertMaterial({map:bois}),{k:'deb',u:{force:u.force,deN:{value:1}},vp:'attribute vec4 ia,ib;uniform float force;varying float vR;mat3 rot(vec3 a,float g){float c=cos(g),s=sin(g),o=1.-c;return mat3(c+a.x*a.x*o,a.y*a.x*o+a.z*s,a.z*a.x*o-a.y*s,a.x*a.y*o-a.z*s,c+a.y*a.y*o,a.z*a.y*o+a.x*s,a.x*a.z*o+a.y*s,a.y*a.z*o-a.x*s,c+a.z*a.z*o);}',v:{'#include <beginnormal_vertex>':`float r_=tor.w*(1.0+3.1*sqrt(ia.x));float w_=force*26./(r_+6.)*(.7+.5*ia.w);float an_=ia.z+t*w_*.9;float h_=tor.w*4.6*ia.y*(.55+.45*sin(t*.5*(.4+ia.w)+ia.z*3.))+1.5+2.*sin(t+ia.z*9.);mat3 M_=rot(normalize(vec3(ia.x-.5,ia.y-.3,ia.w-.5)+.01),t*(2.+5.*ib.w)+ia.z);vec3 objectNormal=M_*normal;`,'#include <begin_vertex>':'vec3 transformed=M_*(position*ib.xyz)+vec3(tor.x+cos(an_)*r_,Hh(tor.xy)+h_,tor.y+sin(an_)*r_);vR=ib.w;'},fp:'varying float vR;',f:{'#include <map_fragment>':'diffuseColor.rgb=texture2D(map,vMapUv).rgb*mix(vec3(.75,.62,.5),vec3(1.05,.42,.30),step(.6,vR));'}}));
 deb.frustumCulled=false;scene.add(deb);
 const v=new THREE.Vector3();
 return{m,deb,u,maj(cam){const T=U.tor.value;v.set(cam.position.x-T.x,0,cam.position.z-T.y);const d=v.length();m.position.set(T.x-10,120,T.y+6);m.scale.set(tor2(T.w,d),260,1);m.rotation.set(0,Math.atan2(v.x,v.z),0);if(d<T.w*4){const f=new THREE.Vector3();cam.getWorldDirection(f);m.position.copy(cam.position).addScaledVector(f,12);m.scale.set(80,80,1);m.quaternion.copy(cam.quaternion)}}}}
const tor2=(w,d)=>Math.max(420,w*14+160);
