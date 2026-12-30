exec(open('f24.py').read().split("op('p1.js')")[0])
op('p3.js')
i=s.index(" const wing=new THREE.Group();{const W=");j=s.index("wing.visible=false;bk.add(wing)}",i)+len("wing.visible=false;bk.add(wing)}")
s=s[:i]+" const wing=new THREE.InstancedMesh(gWing,mWing,1);wing.setMatrixAt(0,new THREE.Matrix4());wing.setColorAt(0,new THREE.Color(d.me?0xff3d4f:d.c));wing.castShadow=true;wing.frustumCulled=false;wing.visible=false;bk.add(wing);"+s[j:]
r("const cars=PL.map(","/* parapente gonflé, modélisé sous Blender */\nconst gWing=wGeo('glider'),mWing=wMat('fan',{emissive:0x1c1c20});\nconst cars=PL.map(")
r("if(c.wing.visible)c.wing.scale.set(c.wg,.4+.6*c.wg,c.wg);","if(c.wing.visible){const w=c.wg,o=1+.16*sin(w*PI)*w;c.wing.scale.set(w*w*o,.35+.65*w,(.4+.6*w)*o);const q=time*2.3+c.i;c.wing.rotation.set(sin(q*1.3)*.035-(1-w)*.7,sin(q*.7)*.04,sin(q)*.06)}")
r("c.paint.color.set(c.c)}}","c.paint.color.set(c.c);c.wing.setColorAt(0,new THREE.Color(c.c));c.wing.instanceColor.needsUpdate=true}}")
op('')
