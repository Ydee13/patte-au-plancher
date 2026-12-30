exec(open('f24.py').read().split("op('p1.js')")[0])
op('p2.js')
i=s.index("padTex=tex(128,256");j=s.index("padTex.wrapT=THREE.RepeatWrapping;",i)+len("padTex.wrapT=THREE.RepeatWrapping;");s=s[:i]+s[j:]
i=s.index(" const pm=new THREE.MeshBasicMaterial({map:padTex");j=s.index("\n",i);s=s[:i]+" const padAt=padMaker();"+s[j:]
r("strip(b[0],7,o-1.7,o+1.7,2,5,pm,.06)","padAt(b[0],o)")
r("strip(s,7,o-1.7,o+1.7,2,5,pm,.06)","padAt(s,o)")
r("padTex.offset.y=-t*1.2%1","")
r("function decor(){","""/* plaques turbo : modèle Blender posé sur la courbe de la route, flèches qui défilent et halo */
function padMaker(){const g0=wGeo('pad'),m=wMat('pad'),b0=m.onBeforeCompile;m.onBeforeCompile=s=>{b0(s);s.uniforms.tt=time$;s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\\nattribute float pz;varying float vZ;').replace('#include <begin_vertex>','#include <begin_vertex>\\nvZ=pz;');s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\\nuniform float tt;varying float vZ;').replace('totalEmissiveRadiance+=vColor*eg;','{float w=pow(.5+.5*cos(6.2832*(vZ*.2-tt*1.5)),3.);totalEmissiveRadiance+=vColor*(.55+2.6*w)+vec3(1.,.75,.4)*w*w*.5;}')};
 const hm=new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide,uniforms:{t:time$},vertexShader:'attribute float k;varying vec2 u;varying float q;void main(){u=uv;q=k;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`varying vec2 u;varying float q;uniform float t;void main(){float a;vec3 c;if(q>.5){float w=.5+.5*cos(6.2832*(u.y*1.4-t*1.5));a=pow(1.-u.x,2.2)*(.22+.5*w*w)*smoothstep(0.,.08,u.y)*smoothstep(1.,.92,u.y);c=mix(vec3(1.,.32,.03),vec3(1.,.72,.2),w);}else{vec2 d=max(abs(u-.5)-vec2(.30,.36),0.)/vec2(.20,.14);a=pow(max(1.-length(d),0.),2.)*(.20+.07*sin(t*5.));c=vec3(1.,.42,.06);}gl_FragColor=vec4(c*a*1.5,a);}`});
 const P0=g0.attributes.position,N0=g0.attributes.normal;
 return(s,o)=>{const lift=.05,pt=(x,z,h)=>{const S=mod(s+z,L),q=at(S+L,o+x);return[q.x,roadY(S,o+x,q.x,q.z)+lift+h,q.z]},a=at(s+3.5,o),e=(pt(0,7,0)[1]-pt(0,0,0)[1])/7,f=(pt(1.7,3.5,0)[1]-pt(-1.7,3.5,0)[1])/3.4,ca=cos(a.a),sa=sin(a.a),g=g0.clone(),p=g.attributes.position,n=g.attributes.normal,z=new Float32Array(p.count);
  for(let i=0;i<p.count;i++){const X=P0.getX(i),Y=P0.getY(i),Z=P0.getZ(i),w=pt(X,Z,Y);p.setXYZ(i,...w);z[i]=Z;const nx=N0.getX(i)-f*N0.getY(i),nz=N0.getZ(i)-e*N0.getY(i),ny=N0.getY(i)+e*N0.getZ(i)+f*N0.getX(i),l=hypot(nx,ny,nz)||1;n.setXYZ(i,(ca*nx+sa*nz)/l,ny/l,(-sa*nx+ca*nz)/l)}
  g.setAttribute('pz',new THREE.BufferAttribute(z,1));const M1=new THREE.Mesh(g,m);M1.receiveShadow=true;world.add(M1);
  const v=[],uv=[],k=[],ix=[],grid=(nx,nz,fn,kk)=>{const b=v.length/3;for(let i=0;i<=nx;i++)for(let j=0;j<=nz;j++){v.push(...fn(i/nx,j/nz));uv.push(i/nx,j/nz);k.push(kk)}for(let i=0;i<nx;i++)for(let j=0;j<nz;j++){const c=b+i*(nz+1)+j,d=c+nz+1;ix.push(c,c+1,d,d,c+1,d+1)}};
  grid(4,8,(x,y)=>pt((x-.5)*6.4,-1.4+y*9.8,.0),0);for(const q of[-1,1])grid(1,8,(x,y)=>pt(q*(1.56+x*.12),y*7,.16+x*.85),1);
  const h=new THREE.BufferGeometry();h.setAttribute('position',new THREE.Float32BufferAttribute(v,3));h.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));h.setAttribute('k',new THREE.Float32BufferAttribute(k,1));h.setIndex(ix);const H=new THREE.Mesh(h,hm);H.renderOrder=7;world.add(H)}}
function decor(){""")
s=s.replace(",padTex,flakes",",flakes")
op('')
