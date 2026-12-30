exec(open('f24.py').read().split("op('p1.js')")[0])
op('p1.js')
r("const SH=50;","let SH=50;")
r("R.shadowMap.type=THREE.PCFSoftShadowMap;","R.shadowMap.type=THREE.PCFSoftShadowMap;R.setOpaqueSort((a,b)=>a.groupOrder-b.groupOrder||a.renderOrder-b.renderOrder||a.z-b.z);")
r("}`}));sky.frustumCulled=false;","}`}));sky.frustumCulled=false;sky.renderOrder=9;")
op('p2.js')
r("mode==4?'float q=da>.8?0.:sq(vP*1.6);","mode==4?'float q=0.;if(da<.8)q=sq(vP*1.6);")
r("mode==1?'float q=da>.8?0.:sq(vP);","mode==1?'float q=0.;if(da<.8)q=sq(vP);")
r(" .replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\\nif(sm>.01){vec3 e=vec3(.02,0.,0.);"," .replace('#include <normal_fragment_maps>',ql<3?'#include <normal_fragment_maps>':'#include <normal_fragment_maps>\\nif(sm>.01){vec3 e=vec3(.02,0.,0.);")
r("()=>'s'+mode+!!ex;","()=>'s'+mode+!!ex+(ql<3?'L':'');")
r("q.receiveShadow=true;world.add(q)}}","q.receiveShadow=true;q.renderOrder=5;world.add(q)}}")
r("world.add(far$=","far$=0;world.add(far$=")
r(" // végétation\n {const t=M.tree"," for(const m of world.children)if(m.material&&m.material.isShaderMaterial&&!m.material.transparent)m.renderOrder=6;\n // végétation\n {const t=M.tree")
r("m.boundingSphere.radius+=9;world.add(m)}","m.boundingSphere.radius+=9;m.renderOrder=3;m.userData.n=l.length;world.add(m)}")
r(" mapBounds();\n}"," mapBounds();cullList();warm=2;\n}")
r("function build(id){","""// petits objets lointains : inutile de les dessiner
let cull$=[],warm=0;function cullList(){cull$=[];world.updateMatrixWorld(true);const s=new THREE.Sphere();for(const m of world.children){if(!m.isMesh||m===far$||m.renderOrder===5||!m.frustumCulled)continue;const g=m.isInstancedMesh?m.boundingSphere:(m.geometry.boundingSphere||(m.geometry.computeBoundingSphere(),m.geometry.boundingSphere));if(!g)continue;s.copy(g).applyMatrix4(m.matrixWorld);if(m.customDepthMaterial||s.radius<60)cull$.push([m,s.center.clone(),s.radius])}}
function cull(all){const p=cam.position,k=[.55,.75,1,1.6][ql];for(const[m,c,r]of cull$){const d=c.distanceTo(p)-r;m.visible=all||d<(m.customDepthMaterial?520:60+r*42)*k;if(m.userData.n)m.count=all?m.userData.n:max(1,floor(m.userData.n*(ql>1||d<40?1:.6)))}}
function build(id){""")
op('p5.js')
import re
i=s.index(" if(dt>.026)slow");j=s.index("\n",i);s=s[:i]+" if(!paused)watch(dt*1000);pad$();"+s[j:]
r("const run=state!=='home'&&state!=='shop'&&!frz;","const run=state!=='home'&&state!=='shop'&&!frz&&!paused;")
r("if(state==='grid'){count-=dt;","if(state==='grid'&&!paused){count-=dt;")
r("showItems(t);floatB(t);cheer(t);","showItems(t);floatB(t);if(ql>0&&(ql>1||(fr$&1)))cheer(t);if(!(fr$++%8))cull();")
r("draw(t)}","if(warm){warm--;const o=[];scene.traverse(q=>{o.push([q,q.visible,q.frustumCulled]);if(q!==sky&&!q.isLight)q.visible=true;q.frustumCulled=false});cull(1);try{draw(t)}catch(e){}for(const[q,v,f]of o){q.visible=v;q.frustumCulled=f}cull();skip$=20}draw(t)}")
r("let r$=7,","""
/* qualité : réglage manuel ou automatique d'après la fluidité mesurée */
const QN=['Très fluide','Fluide','Normale','Belle'],QT=[[.72,1024,28,2],[1,1024,32,2],[1.3,1024,36,4],[1.6,2048,50,4]],DPR=()=>window.devicePixelRatio||1;let fr$=0,skip$=30,ks=1,win=[],fpsN=0,lockQ=0,lastM=0,paused=false;
function setQ(q,k=1){const o=ql,c=QT[q];ql=q;ks=k;pr=min(DPR(),c[0])*k;if(sun.shadow.mapSize.x!==c[1]||SH!==c[2]){sun.shadow.mapSize.set(c[1],c[1]);SH=c[2];Object.assign(sun.shadow.camera,{left:-SH,right:SH,top:SH,bottom:-SH});sun.shadow.camera.updateProjectionMatrix();if(sun.shadow.map){sun.shadow.map.dispose();sun.shadow.map=null}}
 if(rtS.samples!==c[3]){rtS.samples=c[3];rtS.dispose()}mF.uniforms.lite.value=q<3?1:0;if((o<2)!==(q<2)||(o<3)!==(q<3)){const f=x=>x.traverse(m=>{if(m.material&&m.material.isMeshStandardMaterial)m.material.needsUpdate=true});if(world)f(world);for(const c of cars)f(c.g)}size();skip$=25;win=[]}
const autoQ=()=>save.q===undefined||save.q<0;
function watch(ms){if(document.hidden||ms>400){win=[];return}if(skip$>0){skip$--;return}win.push(ms);if(win.length<50)return;const w=win.slice().sort((a,b)=>a-b),m=w.reduce((a,b)=>a+b)/w.length;win=[];fpsN=Math.round(1000/m);const f=$('fps');if(f&&!$('pause').hidden)f.textContent=fpsN+' images par seconde';
 if(!autoQ()||lockQ)return;if(m<18.6){lastM=0;return}if(lastM&&m>lastM*.95&&++noGain>=2){lockQ=1;return}lastM=m;const hard=m>27;
 if(hard&&ql>0)setQ(ql-1,1);else if(ks>.8)setQ(ql,ks*.86);else if(ql>0)setQ(ql-1,.95);else if(ks>.62)setQ(0,ks*.86);else lockQ=1;save.aq=ql;save.ak=ks;store()}
let noGain=0;
function pickQ(v){save.q=v;lockQ=noGain=lastM=0;store();if(v>=0)setQ(v);else setQ(touch?2:3);press('ql',b=>+b.dataset.q===v)}
/* manette */
let gp$='';function pad$(){const G=navigator.getGamepads&&[...navigator.getGamepads()].find(g=>g&&g.connected);if(!G)return;const b=i=>G.buttons[i]&&G.buttons[i].pressed,x=G.axes[0]||0,l=x<-.3||b(14)?1:0,r=x>.3||b(15)?1:0,d=b(1)||b(5)||b(7)||b(2)?1:0,u=b(0)?1:0,p=b(9)?1:0,k=''+l+r+d+u+p;if(k===gp$)return;const o=gp$||'00000';gp$=k;setUI('g');if(!paused&&(state==='race'||state==='grid')){key.l=l;key.r=r;key.b=d;if(u&&o[3]==='0'&&state==='race')use(me)}else if(u&&o[3]==='0'){if(paused)pause(false);else if(state==='home'||state==='end')begin()}if(p&&o[4]==='0')pause(!paused)}
let r$=7,""")
# caméra d'accueil décalée quand le menu est sur le côté
r("cam.up.copy(upv","{const sd=innerWidth/innerHeight>1.15&&(state==='home'||state==='shop');if(sd)cam.setViewOffset(innerWidth,innerHeight,-innerWidth*.2,-innerHeight*(innerHeight>560?.06:.02),innerWidth,innerHeight);else if(cam.view&&cam.view.enabled)cam.clearViewOffset()}cam.up.copy(upv")
r("size();setLv(save.lv);","setQ(autoQ()?min(3,max(0,save.aq??(touch?2:3))):save.q,autoQ()?save.ak||1:1);press('ql',b=>+b.dataset.q===(autoQ()?-1:save.q));setLv(save.lv);")
r("get dbg(){return{","get q(){return[ql,ks,pr,fpsN,lockQ]},setQ,watch,pause,get dbg(){return{")
op('p4.js')
r("$('pad').hidden=!r||!touch;$('ki').hidden=!r};","$('pad').hidden=!r;$('ki').hidden=!r;$('pause').hidden=true;paused=false;if(document.activeElement)document.activeElement.blur();document.body.dataset.scr=id||'race'};")
r("const KM={","""// interface : tactile, clavier ou manette, selon ce que le joueur utilise vraiment
let ui='';function setUI(v){if(v===ui)return;ui=v;document.body.dataset.ui=v;$('cmd').innerHTML=HOW[v].map(([k,t])=>`<span>${k.split('|').map(x=>`<kbd>${x}</kbd>`).join('')} ${t}</span>`).join('');$('keys').innerHTML=$('cmd').innerHTML;$('kit').textContent=v==='g'?'A':'Espace';if(M)info()}
const HOW={t:[['◀|▶','tourner'],['DRIFT','déraper, figure en l’air'],['Case','lancer l’objet']],k:[['←|→','tourner'],['↓','déraper, figure en l’air'],['Espace','lancer l’objet'],['Échap','pause']],g:[['Stick','tourner'],['B','déraper, figure en l’air'],['A','lancer l’objet'],['Start','pause']]};
addEventListener('pointerdown',e=>{if(e.pointerType==='touch')setUI('t');else if(e.pointerType==='mouse'&&ui==='t'&&!touch)setUI('k')},true);
let setMode=false;function pause(v,set){if(v&&!set&&state!=='race'&&state!=='grid')return;paused=!!v&&!set;setMode=!!set;release();$('pause').hidden=!v;$('pt').textContent=set?'Réglages':'Pause';$('resume').textContent=set?'Retour':'Reprendre';$('quit').hidden=$('redo').hidden=!!set;$('fps').textContent=fpsN?fpsN+' images par seconde':'';if(!v){prev=performance.now();skip$=10}}
$('set').onclick=()=>pause(true,true);$('pz').onclick=()=>pause(true);$('resume').onclick=()=>pause(false);$('redo').onclick=()=>{pause(false);begin()};for(const b of $('ql').children)b.onclick=()=>pickQ(+b.dataset.q);
document.addEventListener('visibilitychange',()=>{if(document.hidden&&(state==='race'||state==='grid'))pause(true)});
const canFS=document.fullscreenEnabled||document.webkitFullscreenEnabled,full=()=>{try{const d=document,e=d.documentElement;if(d.fullscreenElement||d.webkitFullscreenElement)(d.exitFullscreen||d.webkitExitFullscreen).call(d);else{const p=(e.requestFullscreen||e.webkitRequestFullscreen).call(e);if(p&&p.catch)p.catch(()=>{})}}catch(x){}};$('fs').hidden=!canFS;$('fs').onclick=full;
addEventListener('keydown',e=>{if(e.repeat||e.ctrlKey||e.metaKey||e.altKey||busy)return;const k=e.key.toLowerCase();if(!touch||ui!=='t'||k.startsWith('arrow'))setUI('k');
 if(k==='escape'||k==='p'){if(!$('pause').hidden)pause(false);else if(state==='race'||state==='grid')pause(true);else if(state==='shop'||state==='end')home()}
 else if(k==='m')$('snd').click();else if(k==='f'&&canFS)full();
 else if(k==='enter'&&(document.activeElement===document.body||!document.activeElement)){e.preventDefault();if(!$('pause').hidden)pause(false);else if(state==='home'||state==='end'&&!$('end').hidden)begin()}
 else if((k==='arrowleft'||k==='arrowright')&&state==='home'&&$('pause').hidden&&(document.activeElement===document.body||$('maps').contains(document.activeElement))){e.preventDefault();const i=MAPS.findIndex(m=>m.id===save.map);$('maps').children[(i+(k==='arrowright'?1:MAPS.length-1))%MAPS.length].click()}});
const KM={""")
r("(touch?'Drift dans les virages, figure avec Drift dans les sauts.':'Flèches pour tourner, bas pour drifter, espace pour lancer un objet.')","(ui==='t'?'Drift dans les virages, figure avec Drift dans les sauts.':ui==='g'?'Stick pour tourner, B pour déraper, A pour lancer un objet.':'Flèches pour tourner, bas pour déraper, espace pour lancer un objet.')")
r("addEventListener('blur',release)","addEventListener('blur',release);setTimeout(()=>setUI(touch?'t':'k'))")
r("state==='race'&&!e.repeat","state==='race'&&!e.repeat",0)
r("&&!e.repeat&&state==='race'){","&&!e.repeat&&state==='race'&&!paused){")
r("if(state==='race')use(me)}","if(state==='race'&&!paused)use(me)}")
r("mute||document.hidden||state==='grid'?0:menu?.3:.34","mute||document.hidden||state==='grid'?0:paused?.12:menu?.3:.34")
r("$('start').onclick=$('again')","$('start').onclick=$('again')")
op('head.html')
r('<div id="tools" hidden><button id="snd">Son</button><button id="quit">Quitter</button></div>','<div id="tools" hidden><button id="pz">Pause</button></div>\n<div id="keys" aria-hidden="true"></div>\n<section id="pause" hidden role="dialog" aria-labelledby="pt"><div>\n <h2 id="pt">Pause</h2>\n <div class="lb">Qualité de l’image</div><div id="ql" class="sg" role="group" aria-label="Qualité de l’image"><button data-q="-1">Auto</button><button data-q="1">Fluide</button><button data-q="2">Normale</button><button data-q="3">Belle</button></div><p id="fps"></p>\n <div id="cmd"></div>\n <div class="btns"><button class="alt" id="snd">Son</button><button class="alt" id="fs">Plein écran</button></div>\n <div class="btns"><button class="alt" id="quit">Quitter</button><button class="alt" id="redo">Recommencer</button></div>\n <button class="go" id="resume">Reprendre</button>\n</div></section>')
r('hidden></button>\n<div id="tools"','hidden><i></i><kbd id="kit">Espace</kbd></button>\n<div id="tools"')
r('<button class="alt" id="toshop">Boutique</button>','<button class="alt" id="set">Réglages</button><button class="alt" id="toshop">Boutique</button>')
r("#map{filter:drop-shadow(0 1px 3px rgba(20,20,50,.5))}","")
i=s.index("@media(max-height:500px)");j=s.index("@media(prefers-reduced-motion",i)
s=s[:i]+"""#tools button{min-width:72px}
#ki kbd,#keys{display:none}
kbd{display:inline-block;min-width:26px;padding:2px 7px 4px;margin-right:4px;border-radius:7px;background:linear-gradient(#fdfdff,#cfd6e6);color:#1b2440;font:800 13px/1.35 Inter,system-ui,sans-serif;text-align:center;box-shadow:0 2px 0 #7d889f,0 3px 5px rgba(0,0,0,.4);text-shadow:none}
#pause{position:fixed;inset:0;z-index:5;background:rgba(12,17,34,.62);display:grid;place-items:center;overflow-y:auto;touch-action:pan-y;padding:16px}
#pause>div{display:flex;flex-direction:column;align-items:center;gap:12px;width:min(440px,100%);padding:22px 18px;border-radius:24px;background:linear-gradient(#2c3753,#161d30);box-shadow:inset 0 1px 0 rgba(255,255,255,.35),0 0 0 2px #0b0f1a,0 0 0 4px #9aa5ba,0 16px 40px rgba(0,0,0,.5)}
#pause .sg{margin:0}#pause .sg button{padding:0 13px}#pause .alt{height:50px;font-size:18px;padding:0 18px}#pause .btns{flex-wrap:wrap;justify-content:center}#fps{margin:0;font-size:14px;font-weight:500;color:#c5cde0}#fps:empty{display:none}.lb{font-size:15px;margin-bottom:-6px}
#cmd{display:flex;flex-wrap:wrap;justify-content:center;gap:8px 16px;font-size:14px;font-weight:500}
.btns{flex-wrap:nowrap}#home .btns .alt{padding:0 16px;font-size:18px}#home .go{padding:0 26px}
/* téléphone : tailles selon la largeur */
@media(max-width:380px){#pad button{width:84px;height:84px}#pad #kb{width:104px;height:104px}#home .btns .alt{padding:0 12px;font-size:16px}#home .go{padding:0 18px;font-size:21px}.btns{gap:7px}#map{width:108px;height:127px}}
@media(max-width:560px) and (max-height:700px){#live{display:none}.logo{font-size:44px}}
/* clavier ou manette : pas de boutons tactiles */
body:not([data-ui=t]) #pad{display:none}
body:not([data-ui=t]) #ki{bottom:calc(env(safe-area-inset-bottom) + 34px)}body:not([data-ui=t]) #ki kbd{display:block;position:absolute;bottom:-16px;left:50%;transform:translateX(-50%);margin:0}
body:not([data-ui=t]) #spd{bottom:26px;font-size:40px;padding-left:28px}body:not([data-ui=t]) #spd small{font-size:17px}
body:not([data-ui=t])[data-scr=race] #keys{display:flex;gap:8px 18px;position:fixed;left:50%;bottom:26px;transform:translateX(-50%);font-size:15px;white-space:nowrap;padding:10px 18px;border-radius:16px;background:rgba(20,27,48,.72);animation:kh 9s forwards;pointer-events:none}
@keyframes kh{0%,80%{opacity:1}100%{opacity:0;visibility:hidden}}
/* menus sur le côté quand l'écran est large */
@media(min-aspect-ratio:23/20){
 #home,#shop{right:auto;width:min(47vw,620px);padding-left:calc(env(safe-area-inset-left) + 20px);padding-right:0;justify-content:center;background:linear-gradient(90deg,rgba(14,20,40,.62),rgba(14,20,40,.34) 72%,transparent)}
 #home .sp,#shop .sp{flex:0 0 14px}
}
/* PC */
@media(min-aspect-ratio:23/20) and (min-height:561px){
 .logo{font-size:clamp(56px,5.6vw,96px)}h1,h2{font-size:clamp(36px,3.6vw,56px)}
 #maps,#skins{flex-wrap:wrap;justify-content:center;gap:14px;overflow:visible}.strip::before,.strip::after{display:none}
 #maps button{width:clamp(150px,18vw,250px);transition:transform .12s}#maps span{height:clamp(80px,10.6vw,146px)}#maps b{font-size:18px}
 #chars{flex-wrap:wrap;justify-content:center;overflow:visible}#chars button{width:112px}#chars img{width:82px;height:82px}#skins{max-height:44vh;overflow-y:auto;touch-action:pan-y}#skins button{width:118px}
 #maps button:hover,#chars button:hover,#skins button:hover{transform:translateY(-3px)}.go:hover,.alt:hover,#tools button:hover,.sg button:hover,#lv button:hover{filter:brightness(1.13)}
 #hud{padding:24px 28px 0}#pos{font-size:112px;-webkit-text-stroke-width:11px}.tag{height:42px;font-size:22px;padding:0 17px}#map{width:200px;height:234px}#live{font-size:16px;padding:8px 14px}#live img{width:26px;height:26px}
 #tools{left:28px;top:248px}#msg{font-size:104px}#ki{width:124px;height:124px;right:34px}#ki img{width:94px;height:94px}#tb{max-width:680px}#tb td{font-size:18px}
}
/* téléphone couché */
@media(max-height:560px) and (min-aspect-ratio:23/20){
 #hud{padding-top:calc(env(safe-area-inset-top) + 8px)}#row{gap:8px}#pos{font-size:50px;-webkit-text-stroke-width:6px}#lft{gap:4px}.tag{height:27px;font-size:14px;padding:0 10px}#map{width:92px;height:108px}#live{display:none}#msg{top:24%;font-size:54px}
 #tools{left:50%;transform:translateX(-50%);top:calc(env(safe-area-inset-top) + 8px)}#tools button{height:38px}
 body[data-ui=t] #spd{padding:0;text-align:center;bottom:12px}#pad{bottom:calc(env(safe-area-inset-bottom) + 12px);padding:0 calc(env(safe-area-inset-right) + 18px) 0 calc(env(safe-area-inset-left) + 18px)}#pad button{width:88px;height:88px}#pad #kb{width:112px;height:112px}
 body[data-ui=t] #ki{width:78px;height:78px;right:calc(env(safe-area-inset-right) + 144px);bottom:calc(env(safe-area-inset-bottom) + 18px)}body[data-ui=t] #ki img{width:58px;height:58px}
 #home,#shop{width:52vw;padding-top:8px;padding-bottom:8px}h1,h2{font-size:26px}#home p{display:none}.logo{font-size:34px;margin:0}.logo span{display:inline-block;-webkit-text-stroke-width:7px}.pill{margin-bottom:4px;height:30px}#home .sp,#shop .sp{flex:0 0 4px}
 #maps button{width:104px}#maps span{height:50px}#maps b{font-size:13px;padding:4px}#lv{margin:7px 0}#lv button,.sg button{height:36px;font-size:14px}.go,.alt{height:46px}#home .btns .alt{font-size:15px;padding:0 11px}#home .go{font-size:19px;padding:0 18px}.btns{gap:8px}
 #chars button{width:74px;padding-top:5px}#chars img{width:46px;height:46px}#skins span{height:32px}#skins button{width:88px}#sn{font-size:19px;margin-bottom:4px}#shop .sg{margin:5px 0}#shop .btns{margin-top:5px}
 #tb{margin:8px 0}#tb td{padding:4px 8px!important}#tb img{width:24px;height:24px}#pause>div{width:min(560px,100%);gap:8px;padding:12px}#pause .alt{height:42px}#pause .go{height:44px}
}
"""+s[j:]
op('')
