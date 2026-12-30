exec(open('f24.py').read().split("op('p1.js')")[0])
op('p3h.js')
r("const TF0=2,","""/* pierre taillée : la matière suit le bloc quand il tombe, teinte différente pour chaque bloc */
function blocMat(k){const m=wMat('rock'),b0=m.onBeforeCompile;m.customProgramCacheKey=()=>'bloc'+M.id;m.onBeforeCompile=s=>{b0(s);s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\\nvarying vec4 vL;').replace('#include <begin_vertex>','#include <begin_vertex>\\n{float i=float(gl_InstanceID);vL=vec4(position*vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz))+vec3(i*1.37,i*.71,i*2.13),fract(sin(i*12.99)*4375.85));}');
 s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\\nvarying vec4 vL;').replace('normalize(vY)),vec3(4.)','normalize(vO)),vec3(4.)').replace('vec3 q=vW*.23;','vec3 q=vL.xyz*.42;').replace('diffuseColor.rgb*=c*rt*1.25;',`diffuseColor.rgb=vColor*c*rt*vec3(${k.map(v=>v.toFixed(2))})*(.72+.55*vL.w);`)};return m}
const TF0=2,""")
r("hzM.a.material=wMat('prop');const C=new THREE.Color();for(let i=0;i<n*TOUR.n;i++){const q=1.5+hash(i,5)*.9;hzM.a.setColorAt(i,C.setRGB(q*1.02,q*.93,q*.80))}","hzM.a.material=blocMat(MUC.ruines);")
op('p3m.js')
r("wMat('prop'),mur$","blocMat(MUC[M.id]),mur$");i=s.index("const C=new THREE.Color(),k=MUC");j=s.index("world.add(murM)");s=s[:i]+s[j:]
r("neige:[1.7,2.25,2.9],lagon:[2.6,2.05,1.35],canyon:[2.3,1.25,.72],volcan:[.62,.52,.56],ruines:[1.95,1.75,1.45]","neige:[3.2,4.4,5.4],lagon:[5.4,4.9,3.9],canyon:[3.4,2.5,1.9],volcan:[2.6,2.0,2.1],ruines:[4.4,4.1,3.5]")
op('p1.js');r("gt:[.70,.90,.40]","gt:[.60,.80,.36]")
op('')
t=open('wq1.js').read()
t=t.replace("game.setTime(t);game.me.x=0}","game.setTime(t);for(const h of game.hz)h.i;game.step(1/60)}").replace("c.idx=i;c.o=m.o;","c.idx=i;c.o=m.o;c.air=0;c.vy=0;c.y=g.E(c.x,c.z);")
open('wq1.js','w').write(t)
