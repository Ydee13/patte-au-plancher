exec(open('f24.py').read().split("op('p1.js')")[0])
op('p1.js')
import re
a=s.index("gl:`{vec2 gq=");b=s.index("`,\n",a);s=s[:a]+s[b+3:].lstrip() if 0 else s[:a]+s[b+3:]
r(" diffuseColor.rgb*=alb;`)",""" diffuseColor.rgb*=alb;${M.id==='neon'?`{vec2 gq=abs(fract(vW.xz/8.)-.5);float gm=max(gq.x,gq.y),gw=max(fwidth(vW.x),fwidth(vW.z))/8.,q=texture2D(tZ,vW.xz*.0011).g;float ln=(1.-smoothstep(.007,.007+gw*1.5,.5-gm))*min(1.,.012/max(gw,.0001));vec3 nc=mix(vec3(.05,1.,1.6),vec3(1.6,.08,1.1),smoothstep(.42,.58,q));totalEmissiveRadiance+=nc*ln*.75${road?`*(1.-inR);float er=abs(ra-7.35);totalEmissiveRadiance+=vec3(.05,1.1,1.7)*(1.-smoothstep(.05,.10+af,er))*inR*1.6`:''};}`:''}`)""")
op('p2.js')
r(" floats=[];placeProps();"," floats=[];placeProps();if(M.id==='neon')skyline();")
r("let floats=[];","""/* gratte-ciel lointains de Néon City : un seul objet, fenêtres calculées */
function skyline(){const g=new THREE.BoxGeometry(1,1,1);g.translate(0,.5,0);const l=[];for(let q=0;q<4000&&l.length<170;q++){const a=rnd()*2*PI,R=150+rnd()**.8*560,x=CX+cos(a)*R*1.15,z=CZ+sin(a)*R,[d]=dist(x,z);if(d<72)continue;const w=17+rnd()*20,h=(26+rnd()**2*135)*(.55+.45*ss(72,260,d));if(l.some(p=>hypot(p[0]-x,p[1]-z)<(p[2]+w)*.62)||spots.some(p=>hypot(p[0]-x,p[1]-z)<p[2]+w*.8))continue;l.push([x,z,w,h,rnd()*.5-.25,14+rnd()*18])}
 const m=new THREE.InstancedMesh(g,new THREE.ShaderMaterial({uniforms:{fc:{value:new THREE.Color(M.fog[0])},fd:{value:M.fog[1]}},vertexShader:'varying vec3 q,N,W;varying float r;void main(){vec3 s=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));q=position*s;N=normal;r=fract(sin(dot(instanceMatrix[3].xz,vec2(12.99,78.2)))*4375.85);q.y-=0.;vec4 w=instanceMatrix*vec4(position,1.);W=vec3(w.xyz);gl_Position=projectionMatrix*viewMatrix*w;q=vec3(abs(N.x)>.5?q.z:q.x,q.y,s.y-q.y);}',
 fragmentShader:`varying vec3 q,N,W;varying float r;uniform vec3 fc;uniform float fd;float h(vec2 p){return fract(sin(dot(p,vec2(12.99,78.23))+r*31.)*43758.5);}
 void main(){vec3 n=mix(vec3(.05,.9,1.5),vec3(1.5,.12,1.05),step(.5,r)),c=vec3(.016,.017,.05)+vec3(.05,.025,.09)*max(0.,N.x*.6+N.z*.4);if(abs(N.y)<.5){vec2 u=q.xy/vec2(2.6,3.2),i=floor(u),f=fract(u);float fw=max(fwidth(u.x),fwidth(u.y)),k=step(.62-.2*fract(r*7.),h(i)),b=smoothstep(.12,.2,f.x)*smoothstep(.88,.8,f.x)*smoothstep(.2,.3,f.y)*smoothstep(.85,.75,f.y);vec3 w=mix(vec3(1.05,.72,.34),mix(n,vec3(.7,.85,1.1),.45),step(.55,h(i+7.)));vec3 a=w*k*b;vec3 m=w*.17;c+=mix(a,m,smoothstep(.45,1.1,fw))*1.05;c+=n*(1.-smoothstep(.35,.6+fwidth(q.z),q.z))*1.5;float s=fract(r*13.);if(s>.55)c+=n*(1.-smoothstep(.25,.4+fwidth(q.x),abs(q.x)))*.9;}
 float d=distance(W,cameraPosition)*fd;c=mix(fc,c,exp(-d*d*.8));gl_FragColor=vec4(c,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`}),l.length),o=new THREE.Object3D();l.forEach((p,i)=>{const[,k]=dist(p[0],p[1]);o.position.set(p[0],grd(p[0],p[1],dist(p[0],p[1])[0],k)-4,p[1]);o.rotation.y=p[4];o.scale.set(p[2],p[3]+4,p[5]);o.updateMatrix();m.setMatrixAt(i,o.matrix)});m.frustumCulled=false;m.renderOrder=5;world.add(m)}
let floats=[];""")
r("['ne_im1',9,25,46,1.05,6.5],['ne_im2',8,30,64,1.05,8],['ne_im0',11,36,90,1.1,6]","['ne_im1',10,23,40,1.05,6.5],['ne_im2',9,27,50,1.05,8],['ne_im0',11,30,60,1.1,6]")
op('')
