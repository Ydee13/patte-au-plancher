import re
exec(open('f1.py').read().split("ed('p1.js'")[0])
s=open('p2.js').read()
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:90]);s=s.replace(a,b)
s="""/* modèles 3D réalisés sous Blender */
const MDL=/*MDL*/;
const b64=(s,T)=>new T(Uint8Array.from(atob(s),c=>c.charCodeAt(0)).buffer);
function mdlGeo(k,f){const g=new THREE.BufferGeometry(),P=[],N=[],C=[];for(const q of MDL[k]){if(f&&!f(q.m))continue;const p=b64(q.p,Int16Array),n=b64(q.n,Int8Array),c=new THREE.Color(q.m[0],q.m[1],q.m[2]);for(let i=0;i<p.length;i++){P.push(p[i]/16000);N.push(n[i]/127)}for(let i=0;i<p.length;i+=3)C.push(c.r,c.g,c.b)}g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));return g}
const metal=(r=.18,x={})=>new THREE.MeshStandardMaterial({vertexColors:true,metalness:.95,roughness:r,envMapIntensity:1.5,...x});
"""+s
i=s.index("boxMat=new THREE.ShaderMaterial(");j=s.index("});\nlet world",i)
s=s[:i]+"boxMat=new THREE.MeshPhysicalMaterial({color:0xcfeaff,transparent:true,opacity:.26,roughness:.02,metalness:.1,envMapIntensity:2.6,depthWrite:false,specularIntensity:1"+s[j:]
s=s.replace("specularIntensity:1});\nlet world","specularIntensity:1}),frG=mdlGeo('box',m=>m[3]>.5).scale(.98,.98,.98),frM=metal(.14);frG.userData.keep=1;\nlet boxF;let world",1)
r("boxG=new THREE.BoxGeometry(1.5,1.5,1.5)","boxG=new THREE.BoxGeometry(1.32,1.32,1.32)")
r("boltMat=new THREE.MeshBasicMaterial({color:new THREE.Color(2.4,2,1)})","boltMat=new THREE.MeshStandardMaterial({color:0xffb400,metalness:.3,roughness:.25,emissive:0xff9500,emissiveIntensity:1.5})")
r("boxI.frustumCulled=false;world.add(boxI);","boxI.frustumCulled=false;world.add(boxI);boxF=new THREE.InstancedMesh(frG.clone(),frM.clone(),boxes.length);boxF.frustumCulled=false;boxF.castShadow=true;world.add(boxF);")
r("boxM.setMatrixAt(i,cD.matrix);","boxM.setMatrixAt(i,cD.matrix);boxF.setMatrixAt(i,cD.matrix);");r("boxM.instanceMatrix.needsUpdate=","boxF.instanceMatrix.needsUpdate=boxM.instanceMatrix.needsUpdate=")
r("cD.rotation.set(t*.9+i,t*1.3+i,0);","cD.rotation.set(.35+sin(t*.8+i)*.18,t*1.1+i,.2);")
i=s.index(" const cg=merge([cyl(.52,.13");j=s.index("\n",i);s=s[:i]+" const cg=mdlGeo('coin').rotateX(PI/2).scale(.62,.62,.62);"+s[j:]
r("new THREE.MeshStandardMaterial({color:0xffb81c,metalness:.75,roughness:.25,emissive:0xff8a00,emissiveIntensity:.35,envMapIntensity:1.4})","metal(.2,{color:0xffd27a,emissive:0xb86a00,emissiveIntensity:.35})")
open('p2.js','w').write(s)
s=open('p3.js').read()
i=s.index("const shM=[0,1,2,3,4,5]");j=s.index("\nfunction hit(",i)
s=s[:i]+"""const rockG=mdlGeo('rock').scale(.85,.85,.85),rockM=snowy(new THREE.MeshStandardMaterial({color:0x0d0a0a,roughness:.9,envMapIntensity:.4}),1,{pc:{value:new THREE.Color('#ff5a08')},pid:{value:7}});rockG.computeVertexNormals();
const mineM=metal(.34),mineR=new THREE.MeshStandardMaterial({color:0xd01010,emissive:0xff1a0a,emissiveIntensity:1.6,roughness:.25}),mineG=mdlGeo('mine',m=>!m[8]).scale(.62,.62,.62),mineT=mdlGeo('mine',m=>m[8]).scale(.62,.62,.62);
const shM=[0,1,2,3,4,5].map(()=>{const m=new THREE.Mesh(rockG,rockM);m.castShadow=true;m.visible=false;scene.add(m);return m}),trM=[0,1,2,3,4,5,6,7].map(()=>{const m=new THREE.Group();for(const[g,k]of[[mineG,mineM],[mineT,mineR]]){const q=new THREE.Mesh(g,k);q.castShadow=true;q.position.y=.62;m.add(q)}m.visible=false;scene.add(m);return m});"""+s[j:]
r("if(m.visible)m.position.set(h.x,h.y,h.z)}","if(m.visible){m.position.set(h.x,h.y,h.z);m.rotation.set(t*9,t*5,0)}}")
r("spark(h.x,h.y,h.z,rnd()*2-1,rnd()*2,rnd()*2-1,LC[1]);","for(let q=0;q<3;q++)spark(h.x+rnd()*.8-.4,h.y+rnd()*.8-.4,h.z+rnd()*.8-.4,rnd()*3-1.5,rnd()*3,rnd()*3-1.5,rnd()<.6?[5,1.3,.12]:[5,3,.5]);")
i=s.index("const IC={turbo:");j=s.index("\n",i);s=s[:i]+"const IC={turbo:'turbo',comete:'rock',piege:'mine',bulle:'bubble',onde:'horn'};"+s[j:]
r("q?`<svg viewBox=\"0 0 24 24\">${IC[q]}</svg>`:''","q?`<img src=\"ui/${IC[q]}.webp\" alt=\"\" draggable=\"false\">`:''")
open('p3.js','w').write(s)
s=open('p4.js').read()
s="for(const k of['turbo','rock','mine','bubble','horn']){const i=new Image;i.src='ui/'+k+'.webp'}\n"+s
open('p4.js','w').write(s)
s=open('head.html').read()
r("family=Inter:wght@500;700;800&display=swap","family=Inter:wght@500;700;800&family=Lilita+One&display=swap")
i=s.index(".coin{display");j=s.index("\n",i);s=s[:i]+".coin{display:inline-block;width:20px;height:20px;background:url(ui/coin.webp) center/112%;vertical-align:-4px;margin-right:6px;filter:drop-shadow(0 1px 1px rgba(0,0,0,.5))}"+s[j:]
r("#skins .coin{width:11px;height:11px;","#skins .coin{width:15px;height:15px;")
i=s.index("#pad button{");j=s.index("#pad svg{",i);k=s.index("\n",j)
s=s[:i]+"""#pad button{width:96px;height:96px;background:url(ui/b_l.webp) center/100% no-repeat;padding:0;font-size:0;filter:drop-shadow(0 7px 7px rgba(5,10,25,.55));transition:transform .05s,filter .05s}
#pad #kr{background-image:url(ui/b_r.webp)}#pad #kb{width:118px;height:118px;background-image:url(ui/b_d.webp)}
#pad button.on{transform:translateY(4px) scale(.94);filter:drop-shadow(0 2px 2px rgba(5,10,25,.7)) brightness(1.28)}#pad svg{display:none}"""+s[k:]
i=s.index("#ki{position:fixed");j=s.index("\n",i)
s=s[:i]+"#ki{position:fixed;right:calc(env(safe-area-inset-right) + 24px);bottom:calc(env(safe-area-inset-bottom) + 146px);width:98px;height:98px;background:url(ui/slot.webp) center/100% no-repeat;display:grid;place-items:center;padding:0;filter:drop-shadow(0 6px 7px rgba(5,10,25,.55))}#ki img{width:74px;height:74px;filter:drop-shadow(0 3px 3px rgba(0,0,0,.6))}#ki.has{filter:drop-shadow(0 0 9px #ffc93a) drop-shadow(0 5px 6px rgba(5,10,25,.5))}#ki:active{transform:scale(.93)}"+s[j:]
s=s.replace("#ki{right:134px;bottom:28px}","#ki{right:148px;bottom:22px}")
# matière des panneaux et boutons de menu
r(".tag{display:inline-flex;align-items:center;height:30px;padding:0 12px;border-radius:15px;background:rgba(27,36,64,.62);font-size:15px;text-shadow:none}",".tag{display:inline-flex;align-items:center;height:32px;padding:0 13px;border-radius:10px;font-size:17px;text-shadow:0 1px 0 rgba(0,0,0,.6)}\n.tag,.pill,#live,#tools button,.sg,#lv,.alt,#how{background:linear-gradient(#3c4761,#1d2539 48%,#151b2b 52%,#232c44)!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.45),inset 0 -2px 3px rgba(0,0,0,.55),0 0 0 2px #0b0f1a,0 0 0 3.5px #9aa5ba,0 5px 9px rgba(0,0,0,.45)!important}\n#pos,.tag,.go,.alt,.sg button,#lv button,.pill,#msg,h1,h2,#spd,#tb td:first-child,#sn,#maps b,#chars b,#skins b,#tools button{font-family:'Lilita One',Inter,system-ui,sans-serif;font-weight:400;letter-spacing:.01em}\n#pos{-webkit-text-stroke-width:8px;font-size:72px}")
r(".go{background:var(--or);color:#221503;box-shadow:0 8px 30px rgba(40,20,20,.35)}",".go,#lv button[aria-pressed=true],.sg button[aria-pressed=true]{background:linear-gradient(#ffd976,#ffab1f 46%,#ee7d05 54%,#ff9d1c)!important;color:#3a1a00!important;text-shadow:0 1px 0 rgba(255,240,190,.75)!important;box-shadow:inset 0 2px 1px rgba(255,255,255,.8),inset 0 -4px 5px rgba(140,50,0,.55),0 0 0 2px #4a1d00,0 0 0 4px #e9edf5,0 8px 14px rgba(0,0,0,.45)}.go{font-size:24px;border-radius:18px}.alt{border-radius:18px;font-size:21px}#lv button[aria-pressed=true],.sg button[aria-pressed=true]{box-shadow:inset 0 1px 1px rgba(255,255,255,.8),inset 0 -3px 3px rgba(140,50,0,.5)}.go:active,.alt:active{transform:translateY(3px)}")
s=s.replace(".strip button{flex:none;",".strip button{border:3px solid #aab4c8;background-clip:padding-box;flex:none;",1)
open('head.html','w').write(s)
a=open('asm.py').read()
if 'MDL' not in a:a=a.replace("f=lambda n:open(n).read()","f=lambda n:open(n).read().replace('/*MDL*/',open('/home/claude/bl/models.min.json').read()) if n=='p2.js' else open(n).read()")
open('asm.py','w').write(a)
