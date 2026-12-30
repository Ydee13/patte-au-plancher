import re
s=open('/home/claude/t/v1.html').read()
def r(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:80]);s=s.replace(a,b)
def cut(a,b,new):
    global s
    assert s.count(a)==1 and s.count(b)>=1,(a[:60],s.count(a),s.count(b));i=s.index(a);j=s.index(b,i);s=s[:i]+new+s[j:]
r('#vig{position:fixed;inset:0;pointer-events:none;background:radial-gradient(ellipse at 50% 55%,transparent 55%,rgba(20,20,55,.42))}\n','')
r('<div id="vig"></div>','')
r("R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.04;","R.toneMapping=THREE.NoToneMapping;")
r("antialias:true","antialias:false")
r("THREE.PCFSoftShadowMap","THREE.PCFShadowMap")
# brume qui se dore vers le soleil
r("scene.fog=new THREE.FogExp2(0xd9b29c,.0017);","""scene.fog=new THREE.FogExp2(0xb59aa0,.0021);
const CH=THREE.ShaderChunk;CH.fog_pars_vertex=CH.fog_pars_vertex.replace('varying float vFogDepth;','varying float vFogDepth;varying vec3 vFW;');CH.fog_vertex=CH.fog_vertex.replace('vFogDepth = - mvPosition.z;','vFogDepth=-mvPosition.z;vFW=mvPosition.xyz*mat3(viewMatrix);');
CH.fog_pars_fragment=CH.fog_pars_fragment.replace('varying float vFogDepth;','varying float vFogDepth;varying vec3 vFW;');
CH.fog_fragment=CH.fog_fragment.replace('gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );',`float fg=max(dot(normalize(vFW),vec3(${SUN.x.toFixed(4)},${SUN.y.toFixed(4)},${SUN.z.toFixed(4)})),0.);gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor+vec3(1.,.55,.22)*(fg*fg*.35+pow(fg,12.)*.8),fogFactor);`);""")
cut("vec3 c=mix(vec3(.86,.58,.47)","gl_FragColor=vec4(c,1.);","""vec3 c=mix(vec3(.80,.50,.36),vec3(.50,.40,.44),smoothstep(0.,.24,y));c=mix(c,vec3(.10,.19,.34),smoothstep(.12,.6,y));
float g=max(dot(v,s),0.);c+=vec3(1.,.52,.2)*(pow(g,4.)*.45+pow(g,40.)*1.1+pow(g,900.)*14.);
float k=smoothstep(.42,.8,f(v.xz/(v.y+.2)*vec2(.8,1.9)));
c=mix(c,vec3(.86,.55,.42)+g*g*.6,k*.6*smoothstep(.02,.22,y));
""")
r("#include <tonemapping_fragment>\n","");r("skyMat.toneMapped=false;","");r("skyMat.toneMapped=true;skyMat.needsUpdate=true","")
r("0x86a2e6,0x8a8fb0,.8","0x5f86e8,0x7f8fc0,.75");r("0xffb676,5.2","0xffa85e,11.5");r("sun.shadow.normalBias=.05","sun.shadow.normalBias=.06;sun.shadow.radius=2.4")
# neige / route
r("v=>mixc([205,212,230],[250,250,252],clamp(v*1.5,0,1))","v=>mixc([226,230,240],[252,252,253],clamp(v*1.5,0,1))")
r("pf(u,v,6),7,","pf(u,v,5),5,")
r("let h=pf(u,v,24)*.55+pf(u,v,80)*.18;","let h=pf(u,v,14)*.7+pf(u,v,70)*.12;")
cut("for(const c of[-5.6","return h}","""for(const c of[-5.4,-3.7,-.9,.8,3.4,5.1]){const w=(noise(v*3,c*9+50,3)-.5)*2.2,q=abs(o-c-w);if(q<1.1){const t=ss(1.05,.25,q),z=v*170+abs(q)*3;h=lerp(h,-.02+(q<.34?(((z%1)+1)%1>.5?.05:0):.02),t*.72)}}
  """)
r("},4.5,(v,u)=>","},4.2,(v,u)=>");r("mixc([150,166,205],[250,250,252],clamp(v*2.1+.12,0,1))","mixc([176,186,212],[250,250,252],clamp(v*1.9+.2,0,1))")
r("roughness:.72,envMapIntensity:.55","roughness:.62,envMapIntensity:.5")
r("1.15+.5*(noise(s*.12+(o>0?50:0),o*.3)-.3)","1.0+1.5*(noise(s*.11+(o>0?50:0),o*.34)-.35)+.55*(noise(s*.42+(o>0?20:0),o*.8+9)-.5)")
r("[-33,-28,-24,-19,-15,-13,-11.5,-10,-8.5,-5,0,5,8.5,10,11.5,13,15,19,24,28,33]","[-33,-28,-24,-21,-18.5,-16.5,-15,-13.8,-12.6,-11.4,-10.2,-9.2,-8.3,-5,0,5,8.3,9.2,10.2,11.4,12.6,13.8,15,16.5,18.5,21,24,28,33]")
# montagnes
cut("{ // montagnes","/* ---------- Géométries","""{ // montagnes : relief + roche et neige calculées au pixel
 const A=640,B=46,p=[],ix=[];
 const hm=(x,z)=>{let f=1/330,a=1,w=1,q=0;for(let o=0;o<7;o++){let n=1-abs(noise(x*f+o*13+60,z*f+o*7+60)*2-1);n*=n*w;w=clamp(n*1.9,0,1);q+=n*a;a*=.52;f*=2.07}return q};
 for(let j=0;j<=B;j++)for(let i=0;i<A;i++){const a=i/A*2*PI,rr=840+j*11,x=CX+cos(a)*rr,z=CZ+sin(a)*rr,m=.45+.95*ss(.25,.75,noise(cos(a)*3.1+20,sin(a)*3.1+20));p.push(x,-16+ss(-3,34,j)*(hm(x,z)*150*m+18),z);if(j<B){const k=j*A+i,l=j*A+(i+1)%A;ix.push(k,l,k+A,l,l+A,k+A)}}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setIndex(ix);g.computeVertexNormals();
 const nn=g.attributes.normal;if(nn.getY(A*20)<0)for(let i=0;i<nn.array.length;i++)nn.array[i]*=-1;
 scene.add(new THREE.Mesh(g,new THREE.ShaderMaterial({side:THREE.DoubleSide,uniforms:{s:{value:SUN}},vertexShader:'varying vec3 p,n;void main(){p=position;n=normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`varying vec3 p,n;uniform vec3 s;float h(vec3 p){return fract(sin(dot(p,vec3(12.99,78.23,37.72)))*43758.5);}
 float N(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}
 float F(vec3 p){return N(p)*.5+N(p*2.1)*.27+N(p*4.3)*.15+N(p*9.)*.08;}
 void main(){vec3 q=p*vec3(.055,.035,.055);float e=.12,f0=F(q);vec3 d=vec3(F(q+vec3(e,0,0))-f0,F(q+vec3(0,e,0))-f0,F(q+vec3(0,0,e))-f0)/e;
 vec3 m=normalize(normalize(n)-d*.95);float l=max(dot(m,s),0.);
 float sn=smoothstep(.50,.60,normalize(n).y*.62+m.y*.3+(f0-.5)*.55+smoothstep(20.,190.,p.y)*.1);
 vec3 c=mix(mix(vec3(.12,.085,.095),vec3(.21,.15,.14),f0)*(vec3(.55,.62,.95)+vec3(3.2,1.9,1.1)*l),vec3(.24,.29,.47)+vec3(1.25,.82,.52)*l,sn);
 float g=max(dot(normalize(p-cameraPosition),s),0.);vec3 hz=vec3(.52,.37,.36)+vec3(1.,.52,.2)*(g*g*.35+pow(g,12.)*.6);
 c=mix(c,hz,.2+.5*smoothstep(110.,-10.,p.y));gl_FragColor=vec4(c,1.);}`})));
}

""")
# sapins : silhouettes peintes aiguille par aiguille, avec carte de normales
cut(" function pine(v)"," // rochers","""const TW=384,THh=1024,VN=4;
 const mkc=()=>{const c=document.createElement('canvas');c.width=TW*VN;c.height=THh;return c},ca=mkc(),cb=mkc(),ga=ca.getContext('2d',{willReadFrequently:true}),gb=cb.getContext('2d',{willReadFrequently:true});ga.lineCap=gb.lineCap='round';
 for(let v=0;v<VN;v++){const ox=TW*(v+.5),wd=[.40,.33,.45,.36][v]*TW;
  const line=(x,y,X,Y,w,c,n)=>{for(const[g,k]of[[ga,c],[gb,n]]){g.strokeStyle=k;g.lineWidth=w;g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.stroke()}};
  const nc=(x,y,z)=>{const l=hypot(x,y,z);return`rgb(${(x/l*.5+.5)*255|0},${(y/l*.5+.5)*255|0},${(z/l*.5+.5)*255|0})`};
  line(ox,THh,ox,60,9,'#2a1c17',nc(0,0,1));const br=[];
  for(let i=0;i<430;i++){const t=(i+rnd())/430,q=rnd()*2*PI;br.push([t,q,cos(q)])}br.sort((a,b)=>a[2]-b[2]||a[0]-b[0]);
  for(const[t,q,dz]of br){const y=22+t**1.06*(THh-90),len=(5+wd*t**.8*(.7+.3*sin(t*46+v*2)))*(.62+rnd()*.42),sx=sin(q),dr=.24+t*.3,n=5+floor(len/6);
   const sh=.42+.58*(dz*.5+.5),snowy=rnd()<.8;
   for(let k=0;k<=n;k++){const f=k/n,x=ox+sx*len*f,Y=y+len*(dr*f*f+.05)+dz*len*.16*f,l=(4+len*.13)*(1.1-f*.55);
    for(const e of[-1,1]){const a=.5+rnd()*.7,X=x+(sx*.6+e*.55)*l*(.6+rnd()*.5),Z=Y+l*a,b=sh*(.55+f*.55)*(.75+rnd()*.5);
     line(x,Y,X,Z,1.7+rnd()*1.3,`rgb(${34*b|0},${50*b|0},${40*b|0})`,nc(sx+e*.3,.15,dz*.8+.35))}
    if(snowy&&f>.12&&rnd()<.82){const b=sh*(.72+f*.3)*(.85+rnd()*.2),w=2+rnd()*3.2*(.6+t*.6);line(x-l*.32,Y-1.5+rnd()*2,x+l*.32,Y-1+rnd()*3,w,`rgb(${min(255,226*b)|0},${min(255,230*b)|0},${min(255,240*b)|0})`,nc(sx*.7,.75,dz*.5+.3))}}}
  }
 const W2=TW*VN,ia=ga.getImageData(0,0,W2,THh).data,ib=gb.getImageData(0,0,W2,THh).data,fl=(d,c)=>{const o=new Uint8Array(d.length);for(let y=0;y<THh;y++)for(let x=0;x<W2;x++){const i=(y*W2+x)*4,j=((THh-1-y)*W2+x)*4,a=ia[i+3];if(a>8){o[j]=d[i];o[j+1]=d[i+1];o[j+2]=d[i+2]}else{o[j]=c[0];o[j+1]=c[1];o[j+2]=c[2]}o[j+3]=a}
  const t=new THREE.DataTexture(o,W2,THh);t.generateMipmaps=true;t.minFilter=THREE.LinearMipmapLinearFilter;t.magFilter=THREE.LinearFilter;t.anisotropy=4;t.needsUpdate=true;return t};
 const tA=fl(ia,[70,78,80]),tN=fl(ib,[128,150,230]);tA.colorSpace=THREE.SRGBColorSpace;
 const bill=s=>{s.vertexShader=s.vertexShader.replace('#include <uv_vertex>','#include <uv_vertex>\\nfloat hv=floor(fract(instanceMatrix[3].x*3.71)*4.);vMapUv=vec2((uv.x+hv)*.25,uv.y);vT=uv.y;vR=fract(instanceMatrix[3].z*7.13);').replace('#include <common>','#include <common>\\nvarying float vT;varying float vR;')
  .replace('#include <begin_vertex>','vec3 rt=normalize(vec3(viewMatrix[0][0],0.,viewMatrix[2][0]));vec3 transformed=rt*position.x+vec3(0.,position.y,0.);')};
 const mat=new THREE.MeshStandardMaterial({map:tA,alphaTest:.4,roughness:1,envMapIntensity:.35,side:THREE.DoubleSide});mat.alphaToCoverage=true;
 mat.onBeforeCompile=s=>{bill(s);s.uniforms.nm={value:tN};s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\\nuniform sampler2D nm;varying float vT;varying float vR;')
  .replace('#include <map_fragment>','#include <map_fragment>\\ndiffuseColor.a*=1.+max(0.,log2(length(fwidth(vMapUv*vec2(1536.,1024.)))))*.35;diffuseColor.rgb*=mix(.38,1.12,smoothstep(0.,.75,vT))*(.8+.35*vR);')
  .replace('#include <normal_fragment_maps>','vec3 nt=texture2D(nm,vMapUv).xyz*2.-1.;vec3 U=normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz);vec3 Rr=normalize(cross(U,vec3(0.,0.,1.)));normal=normalize(Rr*nt.x+U*nt.y+cross(Rr,U)*nt.z);')
  .replace('#include <opaque_fragment>',`vec3 sv=normalize((viewMatrix*vec4(${SUN.x},${SUN.y},${SUN.z},0.)).xyz);float bk=pow(max(dot(-normalize(vViewPosition),sv),0.),3.);outgoingLight+=diffuseColor.rgb*vec3(1.5,.85,.4)*bk*(.4+abs(nt.x));
#include <opaque_fragment>`)};
 const dm=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,map:tA,alphaTest:.45,side:THREE.DoubleSide});dm.onBeforeCompile=bill;
 const quadG=new THREE.PlaneGeometry(6,16,1,1).translate(0,7.7,0);
 const cells={};let n=0,want=touch?6500:9000;
 for(let q=0;q<90000&&n<want;q++){const s=rnd()*L,o=(rnd()<.5?-1:1)*(17+rnd()**1.9*135),a=at(s,o),d=dist(a.x,a.z)[0];
  if(d<16.6||(s<45||s>L-35)&&abs(o)<23||fbm(a.x*.022,a.z*.022)<(d<32?.4:.28))continue;
  const h=d<27?prof(d,s):hill(a.x,a.z,d),sc=(.55+rnd()*.6)*(d>40?1.12:1),k=floor(a.x/120)+'_'+floor(a.z/120);
  (cells[k]=cells[k]||[]).push([a.x,E(a.x,a.z)+h-.3,a.z,sc]);n++}
 const D=new THREE.Object3D();
 for(const k in cells){const l=cells[k],m=new THREE.InstancedMesh(quadG,mat,l.length);l.forEach((t,i)=>{D.position.set(t[0],t[1],t[2]);D.scale.set(t[3],t[3]*(.85+rnd()*.35),t[3]);D.updateMatrix();m.setMatrixAt(i,D.matrix)});m.castShadow=true;m.customDepthMaterial=dm;m.computeBoundingSphere();m.boundingSphere.radius+=9;scene.add(m)}
""")
r("rm=new THREE.InstancedMesh(rg,snowy(new THREE.MeshStandardMaterial({color:0x3b3945,roughness:.9}),2),130)","rm=new THREE.InstancedMesh(rg,snowy(new THREE.MeshStandardMaterial({color:0x2c2730,roughness:.9}),2),190)")
r("for(let i=0;i<130;i++){const a=at(40","for(let i=0;i<190;i++){const a=at(40")
r("float q=n3(vP*7.)*.6+n3(vP*19.)*.4;float w=.76-smoothstep(.85,.3,vP.y)*.27-smoothstep(-1.4,-2.1,vP.z)*.06-max(vQ.y,0.)*.12;","float q=sq(vP);float w=.70-smoothstep(1.02,.32,vP.y)*.34-smoothstep(-1.2,-2.05,vP.z)*.07-max(vQ.y,0.)*.10;")
r("float sm=smoothstep(w,w+.05,q);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.88,.9,.96),sm);')};","float sm=smoothstep(w,w+.035,q);diffuseColor.rgb=mix(diffuseColor.rgb*(1.-.35*smoothstep(w-.09,w,q)),vec3(.9,.91,.95),sm);').replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\\nroughnessFactor=mix(roughnessFactor,.95,sm);').replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\\nif(sm>.01){vec3 e=vec3(.02,0.,0.);float b=sq(vP);normal=normalize(normal-(viewMatrix*vec4(vec3(sq(vP+e.xyy)-b,sq(vP+e.yxy)-b,sq(vP+e.yyx)-b)/.02,0.)).xyz*.13*sm);}')};")
r("f.y),f.z);}`)\n .replace('#include <color_fragment>'","f.y),f.z);}\nfloat sq(vec3 p){return n3(p*4.5)*.42+n3(p*13.)*.36+n3(p*34.)*.22;}`)\n .replace('#include <color_fragment>'")
r("mode==1?'float","mode==3?'float q=sq(vP);float w=.67-smoothstep(1.25,1.05,vP.y)*.13;':mode==1?'float")
# voiture
cut("const gPaint=merge([","const gDark=","""// coque lissée : sections [z, demi-largeur bas, haut, y bas, y haut], coins arrondis (e = carrure)
function hull(S,e=5,sub=4,m=36){const q=[],ix=[],K=S.length,cr=(a,b,c,d,t)=>.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t*t*t);const rows=[];
 for(let i=0;i<K-1;i++)for(let u=0;u<sub;u++)rows.push(S[i].map((v,k)=>cr(S[max(0,i-1)][k],v,S[i+1][k],S[min(K-1,i+2)][k],u/sub)));rows.push(S[K-1]);
 const f=x=>Math.sign(x)*abs(x)**(2/e);
 for(const[z,a,b,y,Y]of rows)for(let j=0;j<m;j++){const t=j/m*2*PI,sy=f(sin(t));q.push(f(cos(t))*lerp(a,b,(sy+1)/2),lerp(y,Y,(sy+1)/2),z)}
 for(let i=0;i<rows.length-1;i++)for(let j=0;j<m;j++){const a=i*m+j,b=i*m+(j+1)%m;ix.push(a,b,a+m,b,b+m,a+m)}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(q,3));g.setIndex(ix);g.computeVertexNormals();
 const cap=(r,s)=>{const p=[],o=r*m*3;for(let j=1;j<m-1;j++)for(const k of s?[0,j,j+1]:[0,j+1,j])p.push(q[o+k*3],q[o+k*3+1],q[o+k*3+2]);return geo(p)};
 return merge([g,cap(0,0),cap(rows.length-1,1)])}
const arch=(k,z)=>{const h=new THREE.Shape();h.moveTo(.53,-.1);h.absarc(0,0,.53,0,PI,false);h.lineTo(-.53,-.1);h.lineTo(-.41,-.1);h.absarc(0,0,.41,PI,0,true);h.closePath();return new THREE.ExtrudeGeometry(h,{depth:.17,bevelEnabled:true,bevelSize:.035,bevelThickness:.035,bevelSegments:3,curveSegments:16}).rotateY(PI/2).translate(k>0?.78:-.95,.36,z)};
const gPaint=merge([hull([[-2.07,.78,.76,.5,.99],[-1.98,.86,.81,.44,1.04],[-1.3,.88,.83,.36,1.07],[0,.88,.83,.35,1.06],[1.1,.87,.82,.36,1.02],[1.75,.85,.78,.42,.92],[2.08,.74,.68,.5,.8]],7),
 hull([[-1.9,.74,.68,.96,1.06],[-1.32,.79,.63,.96,1.53],[-.9,.79,.62,.96,1.57],[.1,.79,.62,.96,1.57],[.32,.79,.63,.96,1.49],[1.02,.76,.68,.94,1.02]],9,1),
 ...sym(k=>[arch(k,-1.28),arch(k,1.3)]),
 hull([[-2.06,.87,.87,1.755,1.80],[-1.9,.87,.87,1.72,1.785],[-1.68,.87,.87,1.70,1.73]],8,3),...sym(k=>[box(.035,.2,.42,k*.875,1.74,-1.87)])]);
""")
r("const gDark=merge([box(1.72,.26,.2,0,.44,-2.03),box(1.6,.2,.2,0,.46,2.04)","const gDark=merge([hull([[-2.17,.8,.82,.36,.56],[-2.08,.89,.89,.3,.6],[-1.85,.9,.9,.32,.58]],6),hull([[1.85,.88,.88,.34,.58],[2.1,.84,.84,.32,.58],[2.19,.74,.74,.38,.54]],6),box(1.7,.035,.02,0,.985,-2.05),...sym(k=>[box(.44,.27,.05,k*.6,.83,-2.055),cyl(.41,.03,k*.885,.36,-1.28,0,PI/2,.41,20),cyl(.41,.03,k*.885,.36,1.3,0,PI/2,.41,20),hull([[.44,.02,.02,1.06,1.12],[.5,.085,.085,1.03,1.17],[.6,.06,.06,1.05,1.15]],3,2,14).translate(k*.98,0,0),box(.2,.03,.04,k*.86,1.06,.54)]),...[-.55,-.25,.05,.35,.62].map(x=>box(.02,.14,.2,x,.27,-2.02)),box(.5,.012,.012,.12,1.17,-1.79,0,0,.16)")
r(",box(.12,.14,.13,k*.96,1.1,.52)","") if ",box(.12,.14,.13,k*.96,1.1,.52)" in s else None
r("box(.36,.2,.06,k*.6,.83,-2.05),box(.07,.2,.3,k*.8,.83,-1.95)","box(.38,.19,.06,k*.6,.84,-2.07),box(.05,.17,.2,k*.835,.84,-1.97)")
r("cyl(.34,.25,0,0,0,0,PI/2,.34,18)","cyl(.35,.25,0,0,0,0,PI/2,.35,28)")
r("gRim=merge([cyl(.2,.27,0,0,0,0,PI/2,.2,8)])","gRim=merge([cyl(.23,.2,0,0,0,0,PI/2,.23,20),...[0,1,2,3,4,5].map(i=>box(.275,.05,.44,0,0,0,i*PI/6))])")
r("mGlass=new THREE.MeshStandardMaterial({color:0x07080d,roughness:.12,metalness:.3,envMapIntensity:.8,side:THREE.DoubleSide})","mGlass=snowy(new THREE.MeshStandardMaterial({color:0x06070c,roughness:.16,metalness:.2,envMapIntensity:.55,side:THREE.DoubleSide}),3)")
r("mLamp=new THREE.MeshBasicMaterial({color:0xfff0c8})","mLamp=new THREE.MeshBasicMaterial({color:new THREE.Color(7,5.6,3.4)})")
r("mRoof=new THREE.MeshStandardMaterial({color:0xf4f5fa,roughness:.85})","mRoof=snowy(new THREE.MeshStandardMaterial({color:0xd9dbe4,roughness:.8}),2)")
r("const gRoof=loft([[-1.32,.6,.58,1.5,1.545],[.14,.6,.58,1.53,1.578]],.02);","const gRoof=hull([[-1.38,.55,.5,1.46,1.52],[-1.22,.62,.58,1.48,1.6],[-.5,.62,.58,1.5,1.615],[.1,.61,.56,1.5,1.6],[.24,.55,.5,1.48,1.54]],5);")
r("roughness:.38,envMapIntensity:.9","roughness:.42,envMapIntensity:.75");r("c:'#f59a12',me:1","c:'#f59a12',p:'#e88a05',me:1");r("color:d.c,roughness","color:d.p||d.c,roughness")
r("q.position.set(0,.82,-2.07)","q.position.set(0,.83,-2.09)")
r("k*.882,.74,-.1","k*.892,.74,-.1")
r("c.red.color.set(c.brk?0xff5a46:0xc91a14)","c.brk?c.red.color.setRGB(9,.7,.35):c.red.color.setRGB(2.4,.07,.05)")
r("const pm=plate(d.no)","""const ao=new THREE.Mesh(aoG,aoM);ao.position.y=.05;ao.renderOrder=1;g.add(ao);const pm=plate(d.no)""")
r("const cars=PL.map","""const aoG=new THREE.PlaneGeometry(3.1,5.6).rotateX(-PI/2),aoM=(()=>{const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');x.filter='blur(9px)';x.fillStyle='rgba(14,20,52,.95)';x.fillRect(30,24,68,80);return new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c),transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-4})})();
const cars=PL.map""")
# particules
r("vec4(mix(vec3(.72,.74,.88),vec3(1.,.9,.83),1.-gl_PointCoord.y),k)","vec4(mix(vec3(.36,.43,.68),vec3(1.15,.86,.62),smoothstep(.75,.1,gl_PointCoord.y)),k)")
r("vec4(1.,.95,.92,a*.75*(1.-r*2.))","vec4(1.6,1.25,.95,a*.8*(1.-r*2.))")
r("*.42}\n}","*.3}\n}")
r("color:0x4a5688,transparent:true,opacity:.34","color:0x3c4a80,transparent:true,opacity:.2")
r("for(const w of[-.13,.13])","for(const w of[-.16,.16])")
# post-traitement
r("function size(){const w=innerWidth,h=innerHeight;R.setPixelRatio(pr);R.setSize(w,h,false);","""const HF={type:THREE.HalfFloatType,depthBuffer:false},rtS=new THREE.WebGLRenderTarget(4,4,{type:THREE.HalfFloatType,samples:4}),rA=new THREE.WebGLRenderTarget(4,4,HF),rB=rA.clone(),rC=rA.clone(),rD=rA.clone();
const fsS=new THREE.Scene(),fsC=new THREE.Camera(),fsM=new THREE.Mesh(new THREE.BufferGeometry().setAttribute('position',new THREE.Float32BufferAttribute([-1,-1,0,3,-1,0,-1,3,0],3)));fsM.frustumCulled=false;fsS.add(fsM);
const PM=(u,f)=>new THREE.ShaderMaterial({depthTest:false,depthWrite:false,uniforms:u,vertexShader:'varying vec2 u;void main(){u=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:'varying vec2 u;'+f});
const mBr=PM({t:{value:null},p:{value:new THREE.Vector2()}},'uniform sampler2D t;uniform vec2 p;void main(){vec3 c=min(texture2D(t,u+p*vec2(-1.,-1.)).rgb,8.)+min(texture2D(t,u+p*vec2(1.,-1.)).rgb,8.)+min(texture2D(t,u+p*vec2(-1.,1.)).rgb,8.)+min(texture2D(t,u+p).rgb,8.);c*=.25;float l=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*smoothstep(.75,1.8,l),1.);}');
const mBl=PM({t:{value:null},p:{value:new THREE.Vector2()}},'uniform sampler2D t;uniform vec2 p;void main(){vec3 c=texture2D(t,u).rgb*.227;c+=(texture2D(t,u+p*1.385).rgb+texture2D(t,u-p*1.385).rgb)*.316;c+=(texture2D(t,u+p*3.231).rgb+texture2D(t,u-p*3.231).rgb)*.0703;gl_FragColor=vec4(c,1.);}');
const mF=PM({t:{value:null},a:{value:rA.texture},b:{value:rC.texture},s:{value:V()},m:{value:0},car:{value:V()},as:{value:1},tm:{value:0}},`uniform sampler2D t,a,b;uniform vec3 s,car;uniform float m,as,tm;
float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
void main(){float n=h(gl_FragCoord.xy+fract(tm)*61.);vec2 d=u-vec2(.5,.56);float r=dot(d,d);
 vec2 k=(u-car.xy)*vec2(as,1.)/car.z;float mk=smoothstep(.75,1.35,length(k*vec2(.92,1.)));
 vec3 c=vec3(0.);float bl=m*mk*smoothstep(.01,.3,r);for(int i=0;i<9;i++)c+=texture2D(t,u-d*bl*(float(i)+n-.5)/9.).rgb;c/=9.;
 c+=texture2D(a,u).rgb*.16+texture2D(b,u).rgb*.3;
 if(s.z>0.){vec2 q=(s.xy-u)/22.;vec3 g=vec3(0.);vec2 p=u+q*n;float w=1.;for(int i=0;i<18;i++){g+=texture2D(a,clamp(p,0.,1.)).rgb*w;w*=.93;p+=q;}c+=g*vec3(1.,.78,.52)*.045*s.z;}
 c=aces(c*.80);float l=dot(c,vec3(.25,.65,.1));c=mix(c*vec3(.93,.98,1.10),c*vec3(1.06,1.,.90),smoothstep(.12,.72,l));c=mix(vec3(l),c,1.06);c=mix(c,c*c*(3.-2.*c),.22);
 c*=1.-smoothstep(.12,.55,r)*.5;c=pow(max(c,0.),vec3(1./2.2));c+=(n-.5)*.022;gl_FragColor=vec4(c,1.);}`);
const pass=(m,o)=>{fsM.material=m;R.setRenderTarget(o);R.render(fsS,fsC)};const pv3=V();
function draw(t){R.setRenderTarget(rtS);R.render(scene,cam);const w=rtS.width,h=rtS.height;
 mBr.uniforms.t.value=rtS.texture;mBr.uniforms.p.value.set(1/w,1/h);pass(mBr,rA);
 const bl=(x,y,k)=>{mBl.uniforms.t.value=x.texture;mBl.uniforms.p.value.set(k/x.width,0);pass(mBl,y);mBl.uniforms.t.value=y.texture;mBl.uniforms.p.value.set(0,k/y.height);pass(mBl,x)};
 bl(rA,rB,1);mBl.uniforms.t.value=rA.texture;mBl.uniforms.p.value.set(1/rA.width,0);pass(mBl,rC);bl(rC,rD,1);bl(rC,rD,2);
 const U=mF.uniforms;U.t.value=rtS.texture;U.as.value=cam.aspect;U.tm.value=t;
 pv3.copy(cam.position).addScaledVector(SUN,500).project(cam);const f=look.clone().sub(cam.position).normalize().dot(SUN);U.s.value.set(pv3.x*.5+.5,pv3.y*.5+.5,ss(.15,.7,f));
 pv3.set(me.x,me.y+.95,me.z);const dc=pv3.distanceTo(cam.position);pv3.project(cam);U.car.value.set(pv3.x*.5+.5,pv3.y*.5+.5,1.25/(dc*Math.tan(cam.fov*PI/360)*2)*1.0+.02);
 U.m.value=state==='race'||state==='end'?ss(18,54,me.v)*.2:0;pass(mF,null)}
function size(){const w=innerWidth,h=innerHeight;R.setPixelRatio(pr);R.setSize(w,h,false);{const W=max(4,floor(w*pr)),H=max(4,floor(h*pr));rtS.setSize(W,H);for(const x of[rA,rB])x.setSize(W>>2,H>>2);for(const x of[rC,rD])x.setSize(W>>4||1,H>>4||1)}""")
r("engine();R.render(scene,cam)}","engine();draw(now/1000)}")
r("R.compile(scene,cam);","draw(0);")
r("pr>.8){pr=max(.8,pr*.8)","pr>.7){pr=max(.7,pr*.8)")
open('/home/claude/rallye/index.html','w').write(s)
