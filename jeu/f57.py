exec(open('f24.py').read().split("op('p1.js')")[0])
op('p3.js')
r("const DR$=[];","""/* pilote vivant : oreilles qui plient au vent, mains qui tournent le volant, tête montée sur ressorts */
function furMat(A,head){const m=wMat('chr'),b0=m.onBeforeCompile;m.customProgramCacheKey=()=>'chr'+head;m.onBeforeCompile=s=>{b0(s);s.uniforms.an=A;s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\\nuniform vec4 an;').replace('#include <begin_vertex>','#include <begin_vertex>\\n'+(head?'{float e=max(0.,transformed.y-.30);transformed.z-=e*e*2.2*(an.x+.25*sin(an.w*19.+position.x*5.)*an.x);transformed.x+=e*e*2.6*an.y;transformed.y-=e*e*.5*an.x;}':'{float k=smoothstep(.06,.36,position.z)*smoothstep(.62,.80,position.y),c=cos(an.z*k),s=sin(an.z*k);vec2 q=transformed.xy-vec2(0.,.93);transformed.xy=vec2(c*q.x-s*q.y,s*q.x+c*q.y)+vec2(0.,.93);}'))};return m}
const spr=(o,k,to,f,z,dt)=>{o[k+'v']=(o[k+'v']||0)+((to-(o[k]||0))*f*f-2*z*f*(o[k+'v']||0))*dt;o[k]=(o[k]||0)+o[k+'v']*dt};
function vivant(c,dt,t){if(!c.hd||c.far&&!c.show)return;dt=min(dt,.033);const h=c.hs||(c.hs={}),moving=c.v>3,vy=(c.g.position.y-(h.y0??c.g.position.y))/max(dt,.004);h.y0=c.g.position.y;const jolt=clamp((vy-(h.vy||0))*.05,-.5,.5);h.vy=vy;
 let yaw=c.sw*.75+c.dv*.65,pit=0,rol=-c.sw*.28;
 if(!moving){const q=t*.55+c.i*2.1;yaw=sin(q)*.42*(sin(q*.37)>-.3?1:.2)+(c===me&&(state==='home'||state==='shop')?.12:0);pit=sin(q*1.7)*.07;rol=sin(q*1.13)*.09}
 else if(!c.air&&!c.loop){let b=7,o=null;for(const d of cars)if(d!==c){const u=d.s-c.s,w=d.o-c.o;if(abs(u)<4.5&&abs(w)<6&&abs(w)>1){const l=abs(u)+abs(w);if(l<b){b=l;o=w>0?1:-1}}}if(o&&!c.dr)yaw+=o*.75;pit=.05*sin(t*9+c.i)*min(1,c.v/40)}
 if(c.boost>0)pit-=.20;if(c.brk)pit+=.16;if(c.air)pit-=.14;if(c.spT>0){yaw+=sin(t*26)*.5;rol+=sin(t*21)*.25}if(c.done||state==='end'){pit+=abs(sin(t*7+c.i))*.22-.1;rol+=sin(t*3.5+c.i)*.15}
 h.pv=(h.pv||0)-jolt*2.2;spr(h,'q',clamp(yaw,-1.15,1.15),11,.62,dt);spr(h,'p',pit,14,.42,dt);spr(h,'r',rol,11,.5,dt);h.p=clamp(h.p,-.42,.42);
 c.hd.rotation.set(h.p,h.q,h.r);c.hd.position.y=hY+(moving?abs(sin(t*8.5+c.i))*.012:sin(t*2.2+c.i)*.010)-max(0,h.p)*.05;
 c.drv.rotation.z=-c.sw*.34-h.r*.15;c.drv.rotation.y=c.sw*.22;c.drv.rotation.x=(c.boost>0?-.05:0)+(c.brk?.07:0)+h.p*.12;
 const A=drv(c.ch0).A.value;spr(h,'e',clamp(-h.qv*.09-c.sw*.6,-1,1),9,.3,dt);A.set(min(1.1,c.v/48)+(c.boost>0?.3:0)+(moving?0:max(0,sin(t*1.3+c.i*3)-.93)*5),h.e,c.sw*-1.5,t+c.i)}
const DR$=[];""")
r("const d=new THREE.Group(),h=new THREE.Group(),K=CHR[n].id;for(const[g,p]of[[wGeo('b_'+K),d],[wGeo('h_'+K),h]]){const m=new THREE.Mesh(g,mFur)","const d=new THREE.Group(),h=new THREE.Group(),K=CHR[n].id,A={value:new THREE.Vector4()};for(const[g,p]of[[wGeo('b_'+K),d],[wGeo('h_'+K),h]]){const m=new THREE.Mesh(g,furMat(A,p===h?1:0))")
r("DR$[n]={d,h,lod}","DR$[n]={d,h,lod,A}")
r("c.drv.rotation.z=-c.sw*.24;c.drv.rotation.y=c.sw*.18;c.hd.rotation.y=c.sw*.5+c.dv*.5;","")
op('p5.js')
r("for(const c of cars)pose(c,run?acc*60:1);","for(const c of cars){pose(c,run?acc*60:1);vivant(c,paused?0:dt,paused?time$.value:now/1000)}")
r("window.game={gd$,","window.game={gd$,vivant,")
op('')
