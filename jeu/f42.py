exec(open('f24.py').read().split("op('p1.js')")[0])
op('asm.py');r("+f('p2.js')+C","+f('p2.js')+f('p2k.js')+C")
op('head.html');r('<script src="world.js"></script>','<script src="world.js"></script>\n<script src="kit.js"></script>\n<script src="flore.js"></script>')
op('p1.js')
r("'tree_'+m.tree.f,'tree_'+m.tree.f+'_n'])]","'tree_'+m.tree.f,'tree_'+m.tree.f+'_n','puff'])]")
r("""txL(n,!n.endsWith('_n'))),txL("sky_"+m.id,1)])""","""txL(n,!n.endsWith('_n')&&n!=='puff')),txL("sky_"+m.id,1),txL('mont_'+m.id),...(m.cone?[txL('mont_cone'),txL('mont_lave')]:[]),...(m.id==='neige'||m.id==='lagon'?[txL('flo_'+m.id,1)]:[])])""")
op('p2.js')
# boîtes à objets
i=s.index("const boxG=");j=s.index("boxMat=new THREE.MeshPhysicalMaterial",i)
s=s[:i]+"const boxG=wGeo('verre'),boltG=wGeo('eclair'),boltMat=new THREE.MeshStandardMaterial({color:0xffb400,metalness:.3,roughness:.25,emissive:0xff9500,emissiveIntensity:1.5}),"+s[j:]
# FLORA dessinée par le code : supprimée
i=s.index("const FLORA=") if "const FLORA=" in s else -1
print('FLORA',i)
# montagnes
i=s.index(" // montagnes\n");j=s.index(" floats=[];placeProps();");s=s[:i]+" mountains();\n"+s[j:]
# cartes d'arbres lointaines
r("transformed=rt*position.x+vec3(0.,position.y,0.);')}","transformed=rt*position.x+vec3(0.,position.y,0.);')},hide=s=>{s.uniforms.nU=nearU;s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\\nuniform vec4 nU;varying float vD;').replace('#include <begin_vertex>','#include <begin_vertex>');s.vertexShader=s.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\\nvD=nU.z>0.?distance(instanceMatrix[3].xz,nU.xy)-nU.z:9.;if(vD<-3.)gl_Position=vec4(9.,9.,9.,1.);');s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\\nvarying float vD;').replace('#include <map_fragment>','if(vD<2.&&fract(dot(floor(gl_FragCoord.xy),vec2(.754877,.569840)))>(vD+3.)/5.)discard;\\n#include <map_fragment>')}")
r("mat.onBeforeCompile=s=>{bill(s);","mat.onBeforeCompile=s=>{bill(s);hide(s);")
r(".push([a.x,y-.3,a.z,sc]);n++}",".push([a.x,y-.3,a.z,sc,.85+rnd()*.35]);n++}\n  flora(cells);")
r("D.scale.set(t[3],t[3]*(.85+rnd()*.35),t[3])","D.scale.set(t[3],t[3]*t[4],t[3])")
# ligne d'arrivée
i=s.index(" strip(-1.5,3,-W,W,8,3");j=s.index(" const G=new THREE.Group(),q=at(0,0)",i);s=s[:i]+" bend('depart',0,1,wMat('fan'),(i,z)=>{const f=frameAt(roadPl(-1.5,.01),z);f.X.multiplyScalar(W/8.4);return f},1,{sh:0,flat:1});\n"+s[j:]
i=s.index(" const bm=new THREE.MeshBasicMaterial({map:tex(1024,112");j=s.index(" const D=new THREE.Object3D(),inst=",i);s=s[:i]+" {const m=new THREE.Mesh(wGeo('pan_arr'),wm);m.position.set(0,6.2,0);m.castShadow=true;G.add(m)}\n"+s[j:]
r("new THREE.SphereGeometry(.82,24,16).scale(1,1,.42)","wGeo('lentille')")
# vibreurs
i=s.index(" {const ok=s=>free(s,s)&&bobW(s)<.04");j=s.index(" // turbos : sur les portions",i);s=s[:i]+" kerbs();\n"+s[j:]
# attractions, poissons
i=s.index("function attractions(){");j=s.index("/* décor de fête",i);s=s[:i]+"\n"+s[j:]
i=s.index("function wallTex(");j=s.index("const hexs=",i);k=s.index("const whiteT=",i);e=s.index("\n",k);s=s[:i]+s[k:e+1]+s[j:]
i=s.index("function strip(");j=s.index("const FOGF=",i);s=s[:i]+s[j:]
i=s.index("function sweep(");j=s.index("const range=",i);s=s[:i]+s[j:]
i=s.index(" // fanions au-dessus de la piste");j=s.index("function floatB(",i);s=s[:i]+" garlands()}\n"+s[j:]
op('p3.js')
r("flG=new THREE.ConeGeometry(.12,1.1,14,1,true).translate(0,.55,0)","flG=wGeo('flamme')");r("void main(){y=uv.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying float y;void main(){gl_FragColor=vec4(mix(vec3(1.2","void main(){y=position.y/1.1;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying float y;void main(){gl_FragColor=vec4(mix(vec3(1.2")
r("bubG=new THREE.SphereGeometry(1.95,32,20)","bubG=wGeo('bulle')")
r("new THREE.TorusGeometry(p[2]*.8,.05,8,28).rotateY(PI/2).translate((p[0]>0?-1:1)*p[3]*.0,0,0)","haloG(p[2]*.8)");r("const hovM=","const haloG=r=>wGeo('halo').scale(r,r,r).rotateZ(PI/2);const hovM=")
# particules : volutes Blender
r("ch:{value:1}},vertexShader:'attribute vec2 d;uniform float h;varying float a;varying float s;void main(){","ch:{value:1},pt:{value:null}},vertexShader:'attribute vec2 d;uniform float h;varying float a,s,v;void main(){v=float(gl_VertexID);")
r("fragmentShader:'varying float a;varying float s;uniform vec3 lo,hi;uniform float ch;void main(){float r=length(gl_PointCoord-.5)*2.;float k=(1.-smoothstep(mix(.1,.55,s),1.,r))*a;if(k<.01)discard;gl_FragColor=vec4(mix(lo,hi,smoothstep(.8,.1,gl_PointCoord.y)*mix(1.,ch,s)),k);}'","fragmentShader:'varying float a,s,v;uniform vec3 lo,hi;uniform float ch;uniform sampler2D pt;void main(){vec2 g=gl_PointCoord;float r=length(g-.5)*2.,q=smoothstep(.8,.1,g.y),k;if(s<.5){float an=v*2.4;vec2 c=g-.5;c=vec2(c.x*cos(an)-c.y*sin(an),c.x*sin(an)+c.y*cos(an))*.94+.5;c=clamp(c,.01,.99)*.5+.5*vec2(mod(v,2.),mod(floor(v*.5),2.));vec4 t=texture2D(pt,c);k=t.a*(1.-smoothstep(.8,1.,r))*a*1.25;q=q*.55+t.r*.5;}else k=(1.-smoothstep(.55,1.,r))*a;if(k<.01)discard;gl_FragColor=vec4(mix(lo,hi,clamp(q,0.,1.)*mix(1.,ch,s)),k);}'")
op('p5.js')
r("function reflects(){","function reflects(){const nz=nearU.value.z;nearU.value.z=0;if(flo$)for(const m of[...flo$.tr,...flo$.hb])m.layers.set(3);try{reflects0()}finally{nearU.value.z=nz;if(flo$)for(const m of[...flo$.tr,...flo$.hb])m.layers.set(0)}}\nfunction reflects0(){")
r("events();camera(dt,t);","events();camera(dt,t);floraStep();")
op('')
