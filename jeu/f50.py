exec(open('f24.py').read().split("op('p1.js')")[0])
op('head.html')
r('<script src="nuage.js"></script>\n','')
r('<div id="wrn" role="alert"></div>','<div id="nua" role="alert"><i><img src="ui/nu_u.webp" alt=""></i><b></b></div>')
i=s.index("#wrn{position:fixed");j=s.index("#msg small{",i);s=s[:i]+"""#nua{position:fixed;left:50%;top:calc(env(safe-area-inset-top) + 5%);width:clamp(170px,min(46vw,38vh),300px);margin-left:calc(clamp(170px,min(46vw,38vh),300px)/-2);pointer-events:none;text-align:center;transform:translate(70vw,-60vh) rotate(24deg);opacity:0;transition:transform .55s cubic-bezier(.3,1.35,.5,1),opacity .3s;z-index:2}#nua.on{transform:none;opacity:1}#nua i{display:block}#nua img{display:block;width:100%;filter:drop-shadow(0 8px 10px rgba(10,20,50,.35));transform-origin:50% 20%;animation:nb 2.2s ease-in-out infinite}@keyframes nb{0%,100%{transform:translateY(0) rotate(-3deg)}50%{transform:translateY(-9px) rotate(3deg)}}
#nua b{display:block;margin:-2px -40px 0;font:400 clamp(22px,5.6vw,34px)/1.05 'Lilita One',Inter,sans-serif;color:#ffd23a;-webkit-text-stroke:6px #1b2440;paint-order:stroke fill;animation:kw .5s ease-in-out infinite alternate}@keyframes kw{to{transform:scale(1.06)}}body:not([data-scr=race]) #nua{display:none}
"""+s[j:]
# paramètres
i=s.index(' <h2 id="pt">Pause</h2>');j=s.index(' <div class="btns"><button class="alt" id="quit">',i)
s=s[:i]+""" <h2 id="pt">Pause</h2>
 <div id="dash"><div class="kn"><button id="kvm" class="kno" role="slider" aria-label="Volume de la musique" aria-valuemin="0" aria-valuemax="10"><i></i><b></b><img src="ui/u_note.webp" alt=""></button><span>Musique <em></em></span></div><div class="kn"><button id="kvf" class="kno" role="slider" aria-label="Volume des bruitages" aria-valuemin="0" aria-valuemax="10"><i></i><b></b><img src="ui/u_hp.webp" alt=""></button><span>Bruitages <em></em></span></div></div>
 <div class="rw"><img src="ui/u_diam.webp" alt=""><div><span class="lb">Qualité de l’image</span><div id="ql" class="sg" role="group" aria-label="Qualité de l’image"><button data-q="-1">Auto</button><button data-q="1">Fluide</button><button data-q="2">Normale</button><button data-q="3">Belle</button></div></div></div>
 <div class="rw" id="tc"><img src="ui/u_doigt.webp" alt=""><div><span class="lb">Tourner au doigt</span><div id="ctl" class="sg" role="group" aria-label="Tourner au doigt"><button data-c="g">Glisser</button><button data-c="b">Flèches</button></div></div></div>
 <div id="tgs"><button class="tg" id="fs" aria-pressed="false"><img src="ui/u_plein.webp" alt="">Plein écran<i></i></button><button class="tg" id="vib" hidden aria-pressed="true"><img src="ui/u_vib.webp" alt="">Vibrations<i></i></button></div>
 <p id="fps"></p><div id="cmd"></div>
"""+s[j:]
r('<button class="alt" id="set">Réglages</button><button class="alt" id="toshop">Boutique</button><button class="alt" id="bnet">En ligne</button><button class="go" id="start">Démarrer</button>','<button class="alt ic" id="set"><img src="ui/u_rouage.webp" alt="">Réglages</button><button class="alt ic" id="toshop"><img src="ui/u_cle.webp" alt="">Boutique</button><button class="alt ic" id="bnet"><img src="ui/u_globe.webp" alt="">En ligne</button><button class="go" id="start"><img src="ui/u_drap.webp" alt="">Démarrer</button>')
r('<button data-t="g">Garage</button><button data-t="p">Pilotes</button><button data-t="s">Peinture</button>','<button data-t="g"><img src="ui/u_cle.webp" alt="">Garage</button><button data-t="p"><img src="ui/u_casque.webp" alt="">Pilotes</button><button data-t="s"><img src="ui/u_pinceau.webp" alt="">Peinture</button>')
r('<button class="alt" id="quit">','<button class="alt red" id="quit">')
r("/* téléphone : tailles selon la largeur */","""/* habillage rendu sous Blender */
.go,.alt,.red{border:0 solid transparent;background:none!important;box-shadow:none!important;border-radius:20px;filter:drop-shadow(0 5px 6px rgba(5,10,28,.45));transition:transform .07s,filter .07s}
.go{border-image:url(ui/u_bt_o.webp) 62 fill/25px stretch;color:#4a1c00!important}.alt{border-image:url(ui/u_bt_b.webp) 62 fill/22px stretch;color:#fff;text-shadow:0 2px 0 rgba(8,20,70,.55)}.red{border-image-source:url(ui/u_bt_r.webp)}.go:active,.alt:active{transform:translateY(3px) scale(.97);filter:drop-shadow(0 1px 2px rgba(5,10,28,.5)) brightness(1.12)}
.sg,#lv{border:0 solid transparent;background:none!important;box-shadow:none!important;border-image:url(ui/u_seg.webp) 84 fill/28px stretch;padding:6px 7px;border-radius:0;filter:drop-shadow(0 4px 5px rgba(5,10,28,.4))}
#lv button[aria-pressed=true],.sg button[aria-pressed=true]{border:0 solid transparent;background:none!important;box-shadow:none!important;border-image:url(ui/u_seg_on.webp) 96 fill/21px stretch}
.sg img,.alt img,.go img{width:26px;height:26px;margin:-3px 6px -3px -4px;vertical-align:-7px;pointer-events:none}#tabs{padding:7px}#tabs button{height:48px;padding:0 13px 0 9px}#tabs img{width:32px;height:32px;margin:-4px 5px -4px 0;vertical-align:-10px}
#home .btns{gap:9px;align-items:stretch}#home .alt.ic{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;height:84px;width:104px;padding:0;font-size:16px;line-height:1}#home .ic img{width:46px;height:46px;margin:0}#home .go{height:70px;font-size:27px;padding:0 38px 0 26px}#home .go img{width:42px;height:42px;margin:-8px 6px -8px -6px;vertical-align:-13px}
#pause>div,.dl>div{background:none;box-shadow:none;border:0 solid transparent;border-image:url(ui/u_pan.webp) 122 fill/60px round;padding:30px 28px 28px;filter:drop-shadow(0 14px 22px rgba(0,0,0,.5));border-radius:44px}
#pause h2,.dl h2{margin:0;padding:2px 26px 4px;color:#ffd23a;-webkit-text-stroke:7px #0b1228;paint-order:stroke fill;font-size:36px}
#gar{background:none;box-shadow:none;border:0 solid transparent;border-image:url(ui/u_pan.webp) 122 fill/34px round;padding:15px;height:232px}
#dash{display:flex;gap:26px;justify-content:center}.kn{display:flex;flex-direction:column;align-items:center;gap:5px;font:400 17px/1 'Lilita One',Inter,sans-serif}.kn em{font-style:normal;color:#ffd23a}
.kno{position:relative;width:126px;height:126px;padding:0;border-radius:50%;background:url(ui/u_cad.webp) center/100% no-repeat;touch-action:none;cursor:grab;filter:drop-shadow(0 5px 6px rgba(0,0,0,.5))}.kno i{position:absolute;inset:0;background:url(ui/u_cad_l.webp) center/100% no-repeat;-webkit-mask:conic-gradient(from 222deg,#000 calc(var(--v)*276deg),transparent 0);mask:conic-gradient(from 222deg,#000 calc(var(--v)*276deg),transparent 0);filter:drop-shadow(0 0 4px rgba(120,255,170,.7))}.kno b{position:absolute;inset:18%;background:url(ui/u_mol.webp) center/100% no-repeat;transform:rotate(calc(var(--v)*270deg - 135deg));transition:transform .08s}.kno img{position:absolute;left:36%;top:37%;width:28%;pointer-events:none}.kno.off img{filter:grayscale(1) brightness(.6)}.kno:active{cursor:grabbing}
.rw{display:flex;align-items:center;gap:10px;width:100%;max-width:370px}.rw>img{width:52px;height:52px;flex:none}.rw>div{flex:1;min-width:0}.rw .lb{display:block;margin:0 0 4px 8px;font-size:15px}.rw .sg{display:flex}.rw .sg button{flex:1;padding:0 4px!important;white-space:nowrap}
#tgs{display:flex;flex-direction:column;gap:8px;width:100%;max-width:370px}.tg{display:flex;align-items:center;gap:10px;width:100%;height:52px;padding:0;background:none;font:400 18px 'Lilita One',Inter,sans-serif;text-align:left}.tg[hidden]{display:none}.tg img{width:52px;height:52px}.tg i{margin-left:auto;width:84px;height:48px;background:url(ui/u_sw0.webp) center/100% no-repeat}.tg[aria-pressed=true] i{background-image:url(ui/u_sw1.webp)}
#pause .btns:empty{display:none}#pause .go{min-width:200px}
/* téléphone : tailles selon la largeur */""")
r("#home .btns .alt{padding:0 12px;font-size:17px}#home .go{padding:0 20px;font-size:22px}}","#home .btns .alt{padding:0;font-size:16px}#pause>div,.dl>div{padding:28px 22px 24px}}")
r("#home .btns .alt{padding:0 12px;font-size:16px}#home .go{padding:0 18px;font-size:21px}.btns{gap:7px}","#home .btns .alt{width:96px;font-size:15px}.btns{gap:7px}.kno{width:108px;height:108px}")
r("#pause>div{width:min(560px,100%);gap:8px;padding:10px}#pause h2{margin:0}#tc{gap:9px}","#pause>div{width:min(660px,100%);display:grid;grid-template-columns:auto 1fr;gap:4px 18px;padding:20px 26px 16px;justify-items:center;align-items:center}#pause h2{grid-column:1/3;font-size:26px;padding:0}#dash{grid-row:2/5;gap:12px}.kno{width:112px;height:112px}#fps{display:none}#pause .btns,#resume{grid-column:auto}#pause .btns:nth-last-child(2){grid-column:1}.rw>img,.tg img{width:42px;height:42px}.tg{height:42px}.tg i{width:70px;height:40px}.rw .lb{margin-bottom:1px}#home .alt.ic{height:62px;width:82px}#home .ic img{width:32px;height:32px}#home .go{height:50px}#gar{padding:11px}")
r("#pause .alt{height:42px}#pause .go{height:44px}","#pause .alt{height:44px}#pause .go{height:48px;min-width:150px}")
op('p4.js')
i=s.index("const VN=['Son : tout'");j=s.index("\n",i);k=s.index("\n",j+1)
s=s[:i]+"""/* son : deux molettes qu'on tourne au doigt ; un appui coupe ou remet */
if(save.vm===undefined){save.vm=save.vol>=1?0:7;save.vf=save.vol===2?0:8}
const VO={kvm:['vm',7],kvf:['vf',8]},setVo=(id,v)=>{const[k,d]=VO[id],e=$(id);v=clamp(round$(v),0,10);if(v)e.dataset.l=v;save[k]=v;e.style.setProperty('--v',v/10);e.classList.toggle('off',!v);e.setAttribute('aria-valuenow',v);e.parentNode.querySelector('em').textContent=v||'coupé';mute=!save.vm&&!save.vf;store()};
for(const id in VO){const e=$(id),[k,d]=VO[id];setVo(id,save[k]);let a=null,mv=0,v0=0;const tick=v=>{const o=save[k];setVo(id,v);if(save[k]!==o)play('tick',.6)};
 e.addEventListener('pointerdown',ev=>{ev.preventDefault();sound();e.setPointerCapture(ev.pointerId);a=[ev.clientX,ev.clientY];v0=save[k];mv=0});e.addEventListener('pointermove',ev=>{if(!a)return;const q=(ev.clientX-a[0]-ev.clientY+a[1])/17;if(abs(q)>.35)mv=1;if(mv)tick(v0+q)});for(const u of['pointerup','pointercancel'])e.addEventListener(u,()=>{if(a&&!mv&&u==='pointerup')flip(id);a=null});
 e.addEventListener('keydown',ev=>{const q={ArrowUp:1,ArrowRight:1,ArrowDown:-1,ArrowLeft:-1}[ev.key];if(q){ev.preventDefault();ev.stopPropagation();tick(save[k]+q)}});e.addEventListener('wheel',ev=>{ev.preventDefault();tick(save[k]-Math.sign(ev.deltaY))},{passive:false})}
function flip(id){const[k,d]=VO[id];setVo(id,save[k]?0:+$(id).dataset.l||d);play('click',.5)}
function hush(){const m=!mute;for(const id in VO)setVo(id,m?0:+$(id).dataset.l||VO[id][1])}
const setVb=v=>{save.vib=v;store();$('vib').setAttribute('aria-pressed',!!v)};$('vib').onclick=()=>{setVb(save.vib===0?1:0);vib(.6,.8,200)};setVb(save.vib===0?0:1);for(const n of['fullscreenchange','webkitfullscreenchange'])document.addEventListener(n,()=>$('fs').setAttribute('aria-pressed',!!(document.fullscreenElement||document.webkitFullscreenElement)));"""+s[k:]
r("$('snd').click()","hush()");r("'again','snd'].includes(b.id)","'again'].includes(b.id)||b.classList.contains('kno')")
r("$('start').onclick=()=>{","$('start').onclick=()=>{")
op('p35.js')
r("mute=false,vol$=0,","mute=false,")
r("S(be.gain,mute?0:paused?.5:1,.05)","S(be.gain,(paused?.5:1)*(save.vf/8)**1.5,.05)")
r("mute||vol$===1||document.hidden||!run?0:paused?.12:state==='end'&&!endM?0:menu?.34:.4,t,.08)","(mute||document.hidden||!run?0:paused?.12:state==='end'&&!endM?0:menu?.34:.4)*(save.vm/7)**1.5,t,.08)")
op('p5.js')
r("window.game={gd$,gdG,","window.game={gd$,")
r("guideShow(t)","guideShow()")
op('')
