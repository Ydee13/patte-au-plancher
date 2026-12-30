exec(open('f24.py').read().split("op('p1.js')")[0])
import re
def rx(a,b,n=1):
    global s;assert s.count(a)==n,(s.count(a),a[:80]);s=s.replace(a,b)
op('p1.js')
rx("let pr=1,ql=2;","""let pr=1,ql=2;
/* Mode très léger, pour les vieux téléphones et tablettes : choisi au lancement (réglage, essai trop lent, ou puce connue pour être lente) */
const GPU=(()=>{try{const g=R.getContext(),e=g.getExtension('WEBGL_debug_renderer_info');return String(g.getParameter(e?e.UNMASKED_RENDERER_WEBGL:g.RENDERER))}catch(e){return''}})();
const ECO=(()=>{let v={};try{v=JSON.parse(localStorage.getItem('rallye-save')||'{}')}catch(e){}if(/[?&]leger\\b/.test(location.search))return true;if(v.q===0)return true;if(v.q>0||v.eco===0)return false;if(v.eco===1)return true;const m=navigator.deviceMemory||8;return touch&&(m<=2||/Mali-(4\\d\\d|T\\d|G31|G51)|Adreno \\(TM\\) (3\\d\\d|4\\d\\d|50\\d|51\\d)|PowerVR|SGX|Vivante|VideoCore/i.test(GPU))})();
if(ECO){document.documentElement.classList.add('eco');R.shadowMap.enabled=false;R.toneMapping=THREE.CustomToneMapping;const C=THREE.ShaderChunk;
 C.tonemapping_pars_fragment=C.tonemapping_pars_fragment.replace('vec3 CustomToneMapping( vec3 color ) { return color; }','vec3 CustomToneMapping(vec3 c){c*=toneMappingExposure;c=clamp((c*(2.51*c+.03))/(c*(2.43*c+.59)+.14),0.,1.);float l=dot(c,vec3(.25,.65,.1));c=mix(vec3(l),c,1.24);return clamp(mix(c,c*c*(3.-2.*c),.22),0.,1.);}');
 const S0=THREE.ShaderMaterial;THREE.ShaderMaterial=class extends S0{constructor(p){if(p&&p.fragmentShader&&p.depthTest!==false){const f=p.fragmentShader,i=f.lastIndexOf('}');p={...p,fragmentShader:f.slice(0,i)+'\\n#include <tonemapping_fragment>\\n#include <colorspace_fragment>\\n}'}}super(p)}}}""")
rx("TXC[n]=new Promise(ok=>TL.load('tx/'+n+'.webp',t=>{","TXC[n]=new Promise(ok=>ECO&&n.endsWith('_n')&&!n.startsWith('tree_')?flat$(n,ok):TL.load('tx/'+n+'.webp',t=>{if(ECO)petit$(n,t);")
rx("const TXC={},","""// mode léger : images réduites, reliefs remplacés par une surface lisse
const flat$=(n,ok)=>{const t=new THREE.DataTexture(new Uint8Array([128,128,255,255]),1,1);t.needsUpdate=true;t.userData.keep=1;ok(TXC[n].t=t)},petit$=(n,t)=>{if(n.startsWith('tree_'))return;const i=t.image,k=min(1,(n.startsWith('sky_')?1536:512)/i.width);if(k>=1)return;const c=document.createElement('canvas');c.width=round(i.width*k);c.height=round(i.height*k);c.getContext('2d').drawImage(i,0,0,c.width,c.height);t.image=c};
const TXC={},""")
s=s.replace("t.anisotropy=touch?4:8","t.anisotropy=ECO?1:touch?4:8")
# sol : beaucoup moins de lectures d'images
rx("(ql<2?'#define LITE\\n#define LN 45.':","(ql<2?'#define LITE\\n#define LN '+(ECO?'0.':'45.'):")
op('p2.js')
rx("n=touch?55:85,f=touch?120:175;","n=ECO?22:touch?55:85,f=ECO?70:touch?120:175;")
rx("d.m.visible=q<(touch?230:420)}","d.m.visible=q<(ECO?70+d.r*11:touch?230:420)}")
rx("k=[.55,.75,1,1.6][ql];","k=ECO?.36:[.55,.75,1,1.6][ql];")
rx("(ql>1||d<40?1:.6)","(ql>1||d<40&&!ECO?1:ECO?.5:.6)")
rx("touch?1.4:1.9)","ECO?.9:touch?1.4:1.9)");rx("(touch?1.1:1.6)","(ECO?.6:touch?1.1:1.6)")
rx("N=round(L/(touch?12:8.5))","N=round(L/(ECO?20:touch?12:8.5))")
rx("touch?1.9:2.5:1)","ECO?1:touch?1.9:2.5:1)")
rx("nz=round(L/150)","nz=round(L/(ECO?100:150))")
rx("float hh(vec2 p){return","float hh(vec2 p){${ECO?'return sin(p.x*.5+t*.9)*.5+sin(p.y*.42-t*.7)*.45+sin((p.x+p.y)*.23+t*.5)*.4+.9;':''}return")
op('p3.js')
rx("const lo=d.me?'':'L'","const lo=d.me&&!ECO?'':'L'")
rx("D=[9,13,20,34][ql];","D=ECO?0:[9,13,20,34][ql];")
rx("(d>(c.far?D-1.5:D))" if "(d>(c.far?D-1.5:D))" in s else "&&d>(c.far?D-1.5:D)","&&d>(c.far?D-1.5:D)")
rx("put('garage.js',()=>{garOK=true;put('garage2.js',()=>put('garage3.js',()=>{gar2=true}))})}","const suite=()=>put('garage2.js',()=>put('garage3.js',()=>{gar2=true}));put('garage.js',()=>{garOK=true;if(ECO&&drvOK(save.chr)&&![save.veh,save.wh,save.gl].some(cgNew))suite$=suite;else suite()})}\n// mode léger : les objets les plus lourds n'arrivent que si on ouvre la boutique\nlet suite$=null;const garSuite=()=>{if(suite$){const f=suite$;suite$=null;f()}};")
op('p35.js')
rx("len=B*R*8*e,sr=32000;","len=B*R*8*e,sr=ECO?16000:32000;")
op('p4.js')
rx("function shop(){","function shop(){garSuite();")
op('p4.js')
rx("function home(){if(net)leave();","function home(){setTimeout(()=>{if(eco$&&!net&&state==='home')location.reload()},60);if(net)leave();")
op('p5.js')
rx("[[1.05,1024,28,2]","[ECO?[.8,256,20,0]:[1.05,1024,28,2]")
rx("outR=min(DPR(),2);","outR=ECO?pr:min(DPR(),2);")
rx("const lent$=(()=>{try{const g=R.getContext(),e=g.getExtension('WEBGL_debug_renderer_info');return/swiftshader|llvmpipe|software|basic render/i.test(g.getParameter(e?e.UNMASKED_RENDERER_WEBGL:g.RENDERER))}catch(e){return false}})();setQ(","const lent$=/swiftshader|llvmpipe|software|basic render/i.test(GPU);if(ECO)sun.castShadow=false;setQ(ECO?0:")
rx(":save.q,autoQ()?save.k2||(lent$?.5:1):1);press('ql',b=>+b.dataset.q===(autoQ()?-1:save.q))",":save.q,ECO?save.k3||1:autoQ()?save.k2||(lent$?.5:1):1);press('ql',b=>+b.dataset.q===(autoQ()?-1:save.q))")
i=s.index("function watch(ms){");j=s.index("let noGain=0",i)
s=s[:i]+"""function watch(ms){if(document.hidden||ms>1500){win=[];return}if(skip$>0){skip$--;return}win.push(ms);if(win.length<(ms>60?22:50))return;const w=win.slice().sort((a,b)=>a-b),m=w.reduce((a,b)=>a+b)/w.length;win=[];fpsN=Math.round(1000/m);const f=$('fps');if(f&&!$('pause').hidden)f.textContent=fpsN+' images par seconde';
 if(ECO){if(m>26&&ks>.62){setQ(0,ks*.87);save.k3=ks;store()}return}
 if(!autoQ()||lockQ)return;if(m<18.6){lastM=noGain=0;return}
 // même au plus bas l'appareil n'y arrive pas : mode très léger au prochain passage à l'accueil
 if(ql===0&&ks<.92&&m>31||m>95&&ql<2){lockQ=1;save.eco=1;save.a2=0;store();ecoGo();return}
 if(!lastM)base$=[ql,ks,m];else if(m>lastM*.95&&m<31){if(++noGain>=2){lockQ=1;if(m>base$[2]*.9)setQ(base$[0],base$[1]);save.a2=ql;save.k2=ks;store();return}}lastM=m;const hard=m>27;if(m>42&&ql>1){setQ(ql-2,1);save.a2=ql;save.k2=ks;store();return}
 if(hard&&ql>0)setQ(ql-1,1);else if(ks>.92)setQ(ql,ks*.9);else if(ql>0)setQ(ql-1,1);else lockQ=1;save.a2=ql;save.k2=ks;store()}
// le mode très léger se règle au lancement : on recharge la page, jamais pendant une course
let eco$=0;function ecoGo(){eco$=1;if(state==='home'&&!net)location.reload()}
"""+s[j:]
rx("function pickQ(v){save.q=v;lockQ=noGain=lastM=0;store();","function pickQ(v){save.q=v;lockQ=noGain=lastM=0;if(v<0)delete save.eco;store();if((v===0)!==ECO){press('ql',b=>+b.dataset.q===v);if(state==='home')return ecoGo();eco$=1;const f=$('fps');if(f)f.textContent='Ce réglage s’applique au retour à l’accueil';return}")
rx("skip$=25;win=[]}","skip$=ECO?12:25;win=[]}")
rx("floraStep();herbeStep(warm>0);","if(!ECO){floraStep();herbeStep(warm>0)}")
rx("if((ht+=dt)>.08&&","if((ht+=dt)>(ECO?.2:.08)&&")
rx("netFrame();reflects();draw(t)}","netFrame();if(ECO){if(cubeAll)reflects()}else reflects();draw(t)}")
op('head.html')
rx('<button data-q="1">Fluide</button>','<button data-q="0">Très léger</button><button data-q="1">Fluide</button>')
i=s.index("</style>");s=s[:i]+".eco #hud *,.eco #hud,.eco #home *,.eco .nt,.eco #pad *,.eco .btn,.eco .dl *{filter:none!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important}\n.eco #home *,.eco #hud *{animation:none!important}\n"+s[i:]
op('')
