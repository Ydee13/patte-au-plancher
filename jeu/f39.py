exec(open('f24.py').read().split("op('p1.js')")[0])
op('p3.js')
r("const store=()=>{","let saved=()=>{},fired=()=>{},net$=()=>false;const store=()=>{")
i=s.index("textContent=save.coins};"); s=s.replace("textContent=save.coins};","textContent=save.coins;saved()};",1)
r("const s=-9-i*7.5,o=i%2?-3.1:3.1,p=at(s+L,o)","const sl=c.slot??i,s=-9-sl*7.5,o=sl%2?-3.1:3.1,p=at(s+L,o)")
r("equip(c,...KIT[c.ch0]);","equip(c,...(c.kit||KIT[c.ch0]));")
r("function hit(c,t=1.1){if(c.inv>0||c.loop||c.done)return;","function hit(c,t=1.1){if(c.inv>0||c.loop||c.done)return;if(c.net){c.inv=.5;for(let i=0;i<26;i++)spark(c.x,c.y+.8,c.z,c.vx*.7+rnd()*14-7,2+rnd()*7,c.vz*.7+rnd()*14-7,LC[1+i%3]);playAt('hit',c.x,c.z,.5);return}")
r("function use(c){const k=c.it;if(!k||c.loop||c.spT>0)return;c.it=null;const mine=c===me;","function use(c){const k=c.it;if(!k||c.loop||c.spT>0)return;c.it=null;fired(c,k);act(c,k)}\nfunction act(c,k){const mine=c===me;")
r("if(!c.it&&!(c.rl>0)){c.rl=","if(!c.net&&!c.it&&!(c.rl>0)){c.rl=")
r("if(c!==me&&c.it&&!c.done){","if(c!==me&&!c.net&&c.it&&!c.done){")
r("}else ai(c,dt);collide()","}else if(c.net)puppet(c,dt);else ai(c,dt);collide()")
i=s.index("const avg=c=>c.s/time,rows="); j=s.index(" setTimeout(()=>{if(state==='end'){$('end').hidden=false"); 
s=s[:i]+"""const rows=ranks();
 const p=rows.findIndex(r=>r.c===me),mine=rows[p],best=bestOf(),rec=!best||mine.t<best,prize=round5([100,70,50,35,20,10][p]*[.8,1,1.3][level]);say('Arrivée !','',1700);save.coins+=got+prize;
 if(rec)try{localStorage.setItem(recKey,mine.t)}catch(e){}store();$('es').textContent=M.n+' : '+(rec?`nouveau record, ${fmt(mine.t)}`:`${fmt(mine.t)}, record ${fmt(best)}`);
 $('ec').innerHTML=`<i class="coin"></i>+${got} ramassées, +${prize} de prime`;board();
"""+s[j:]
r("const round5=x=>","""function ranks(){const on=net$(),avg=c=>max(.1,c.s/time);return result=cars.map(c=>{const w=on&&!c.done,t=c.done||time+(LAPS*L-c.s)/avg(c),l=[...c.laps];if(l.length<LAPS)l.push((t-l.reduce((a,b)=>a+b,0))/(LAPS-l.length));return{c,t,w,b:min(...l)}}).sort((a,b)=>on&&a.w!==b.w?(a.w?1:-1):a.t-b.t)}
function board(){const rows=ranks(),p=rows.findIndex(r=>r.c===me);$('et').textContent=p?`${p+1}e place`:'Victoire !';
 $('tb').tBodies[0].innerHTML=rows.map((r,i)=>`<tr class="${r.c.me?'me':''}"><td>${i+1}</td><td><span class="n"><img src="${FACE[r.c.ch0].url}" alt="">${r.c.n}</span></td><td class="r">${r.w?'':fmt(r.b)}</td><td class="r">${r.w?'en course':i?'+'+(r.t-rows[0].t).toFixed(2).replace('.',','):fmt(r.t)}</td></tr>`).join('')}
const round5=x=>""")
op('p4.js')
r("addEventListener('keydown',e=>{if(e.repeat||e.ctrlKey||e.metaKey||e.altKey||busy)return;","addEventListener('keydown',e=>{if(e.repeat||e.ctrlKey||e.metaKey||e.altKey||busy||e.target.tagName==='INPUT')return;if(!$('acc').hidden||!$('online').hidden){if(e.key==='Escape')(!$('acc').hidden?$('acx'):net?$('nsh'):$('nx')).focus();return}")
r("addEventListener('contextmenu',e=>e.preventDefault())","addEventListener('contextmenu',e=>{if(e.target.tagName!=='INPUT')e.preventDefault()})")
r("paused=!!v&&!set;","paused=!!v&&!set&&!net$();")
r("$('quit').hidden=$('redo').hidden=!!set;","$('quit').hidden=!!set;$('redo').hidden=!!set||net$();")
r("function home(){","function home(){if(net)leave();")
r("$('start').onclick=$('again').onclick=begin;","$('start').onclick=begin;$('again').onclick=()=>net?toLobby():begin();")
r("else if(state==='home'||state==='end'&&!$('end').hidden)begin()}","else if(state==='home')begin();else if(state==='end'&&!$('end').hidden)$('again').click()}")
op('p45.js')
r("const SITE=","net$=()=>!!(net&&net.rid);\nconst SITE=")
op('p5.js')
r("{count-=dt;hb=","{if(net$())count=(net.go-db.now())/1000;else count-=dt;hb=")
r("acc+=dt;while(acc>=1/60)","acc+=dt;if(net$()&&run&&state==='race')time=max(time,(db.now()-net.go)/1000-acc);while(acc>=1/60)")
r("reflects();draw(t)}","netFrame();reflects();draw(t)}")
r("const boxOf=()=>!$('pause').hidden?$('pause'):","const boxOf=()=>!$('pause').hidden?$('pause'):!$('acc').hidden?$('acc'):!$('online').hidden?$('online'):")
r("function first(x){","function first(x){if(x.id==='acc')return $('acx');if(x.id==='online')return[...x.querySelectorAll('.go')].find(vis$)||$('nx');")
r("function backPad(){if(!$('pause').hidden)$('resume').click();","function backPad(){if(!$('pause').hidden)$('resume').click();else if(!$('acc').hidden)$('acx').click();else if(!$('online').hidden)$('nx').click();")
r("else if(state!=='shop')begin();return}","else if(state==='end')$('again').click();else if(state==='home'&&x.id==='home')begin();return}")
r("window.game={reflects,","window.game={reflects,get net(){return net},ranks,openNet,makeRoom,joinRoom,quick,launch,leave,toLobby,pack,get user(){return user},")
op('head.html')
r('<div class="pill"><i class="coin"></i><span class="w">0</span></div>\n <h1','<div id="top"><div class="pill"><i class="coin"></i><span class="w">0</span></div><button class="pill" id="acct" hidden>Compte</button></div>\n <h1')
r('<button class="alt" id="toshop">Boutique</button><button class="go" id="start">','<button class="alt" id="toshop">Boutique</button><button class="alt" id="bnet">En ligne</button><button class="go" id="start">')
r('<section class="scr" id="shop" hidden>','''<section class="dl" id="acc" hidden role="dialog" aria-labelledby="at"><div>
 <h2 id="at">Connexion</h2>
 <div id="ain">
  <button class="alt" id="agg">Continuer avec Google</button><span class="or">ou avec ton adresse mail</span>
  <div id="atab" class="sg" role="group" aria-label="Compte"><button data-a="in">Connexion</button><button data-a="up">Créer un compte</button></div>
  <form id="af" novalidate><label id="anl" hidden>Pseudo<input id="anm" maxlength="14" autocomplete="nickname" spellcheck="false"></label><label>Adresse mail<input id="aml" type="email" autocomplete="email" autocapitalize="off" spellcheck="false"></label><label>Mot de passe<input id="apw" type="password" minlength="6" autocomplete="current-password"></label><button class="go" id="ago">Me connecter</button></form>
  <button class="lk" id="afo">Mot de passe oublié ?</button><p class="am" role="status"></p>
 </div>
 <div id="aon" hidden><p>Tes pièces, véhicules et records te suivent sur tous tes appareils.</p><p id="awho"></p>
  <form id="apf"><label>Ton pseudo<input id="apn" maxlength="14" autocomplete="nickname" spellcheck="false"></label><button class="alt">Enregistrer</button></form><p class="am" role="status"></p>
  <button class="alt" id="aso">Me déconnecter</button><button class="lk" id="ade">Supprimer mon compte</button></div>
 <button class="alt" id="acx">Fermer</button><a class="lk" href="confidentialite.html" id="apr">Confidentialité</a>
</div></section>
<section class="dl" id="online" hidden role="dialog" aria-labelledby="nt"><div>
 <h2 id="nt">Jouer en ligne</h2>
 <div id="nsite" hidden><p>Le jeu en ligne et les comptes marchent sur le site du jeu.</p><a class="go" href="https://angelovds.me/patte-au-plancher/">Ouvrir le site</a></div>
 <div id="ngate" hidden><p>Il faut un compte pour jouer avec d’autres personnes. C’est gratuit.</p><button class="go" id="nacc">Me connecter</button></div>
 <div id="nmenu" hidden><button class="go" id="nq">Partie rapide</button><button class="alt" id="nc">Créer un salon privé</button><form id="nj"><label>Code d’un ami<input id="nin" maxlength="5" autocapitalize="characters" autocomplete="off" spellcheck="false" placeholder="ABCDE"></label><button class="alt">Rejoindre</button></form></div>
 <div id="nroom" hidden><span id="npub"></span><div id="ncr"><b id="ncode"></b><button class="alt" id="nsh">Inviter</button></div><ul id="nlist"></ul>
  <div id="nmap" class="sg" role="group" aria-label="Circuit"></div><div id="nlv" class="sg" role="group" aria-label="Niveau des robots"><button data-l="0">Facile</button><button data-l="1">Normal</button><button data-l="2">Difficile</button></div><p id="nwait"></p><button class="go" id="ngo">Lancer la course</button></div>
 <p id="nm" role="status"></p><button class="alt" id="nx">Quitter</button>
</div></section>
<section class="scr" id="shop" hidden>''')
r("#pause .sg{margin:0}",""".dl{position:fixed;inset:0;z-index:6;background:rgba(12,17,34,.62);display:grid;place-items:center;overflow-y:auto;touch-action:pan-y;padding:calc(env(safe-area-inset-top) + 14px) 14px calc(env(safe-area-inset-bottom) + 14px)}
.dl>div{display:flex;flex-direction:column;align-items:center;gap:12px;width:min(440px,100%);padding:20px 18px;border-radius:24px;background:linear-gradient(#2c3753,#161d30);box-shadow:inset 0 1px 0 rgba(255,255,255,.35),0 0 0 2px #0b0f1a,0 0 0 4px #9aa5ba,0 16px 40px rgba(0,0,0,.5)}
.dl>div>div,.dl form{display:flex;flex-direction:column;align-items:center;gap:12px;width:100%}.dl p,.dl .or,#npub{margin:0;font-size:15px;font-weight:500;color:#d6dcec;text-align:center}.dl p:empty{display:none}.dl .sg{margin:0;width:auto;flex-direction:row;gap:0}.dl .sg button{padding:0 11px}
.dl .alt{height:48px;font-size:18px;padding:0 20px}.dl .go{height:56px;display:inline-flex;align-items:center;text-decoration:none}.dl label{width:100%;font-size:14px;font-weight:700;color:#d6dcec}.dl input{display:block;width:100%;height:46px;margin-top:5px;padding:0 14px;border:0;border-radius:14px;background:#fff;color:#1b2440;font:600 17px Inter,system-ui,sans-serif;user-select:text;-webkit-user-select:text;touch-action:auto}.dl input:focus{outline:3px solid #ffc92e}
#nin{text-transform:uppercase;letter-spacing:.2em;text-align:center}#nj{flex-direction:row!important;align-items:flex-end!important}.lk{background:none;font-size:14px;color:#c5cde0;text-decoration:underline;padding:8px}.bad{color:#ffb3a8!important}
#ncr{flex-direction:row!important;justify-content:center}#ncode{font:400 40px/1 'Lilita One',Inter,sans-serif;letter-spacing:.12em;color:#ffd23a;user-select:text;-webkit-user-select:text}#nlist{list-style:none;margin:0;padding:0;width:100%}#nlist li{display:flex;align-items:center;gap:10px;height:36px;font-size:16px}#nlist img{width:30px;height:30px}#nlist span{margin-left:auto;font-size:14px;font-weight:500;color:#c5cde0}#nlist .bot{font-size:14px;font-weight:500;color:#c5cde0;justify-content:center}.dl button:disabled{opacity:.75}
.nt{position:fixed;left:0;top:0;z-index:1;padding:2px 9px 3px;border-radius:10px;background:rgba(20,27,48,.78);font-size:15px;white-space:nowrap;pointer-events:none;opacity:0;will-change:transform}
#top{display:flex;gap:10px;align-items:center;margin-bottom:12px}#top .pill{margin:0}#acct{font-size:16px;max-width:46vw;overflow:hidden;text-overflow:ellipsis}
#home .btns{flex-wrap:wrap;justify-content:center}
#pause .sg{margin:0}""")
op('')
a=open('asm.py').read();a=a.replace("+f('p4.js')+f('p5.js')","+f('p4.js')+f('p45.js')+f('p5.js')");open('asm.py','w').write(a)
