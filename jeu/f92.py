exec(open('f24.py').read().split("op('p1.js')")[0])
s=open('asm.py').read()
s=s.replace("f('p35.js')+f('p4.js')","f('p35.js')+f('sco2.js')+f('p4.js')")
s=s.replace("if os.path.exists('th.json'):p1=rr(p1,\"CZ=15,TH={};\",\"CZ=15,TH=\"+f('th.json')+\";\")\n","")
open('asm.py','w').write(s)
op('p1.js');r("CZ=15,TH={};","CZ=15,TH=i=>`cartes/v_${i}.webp`;")
op('p3.js')
i=s.index("const CUPS=[");j=s.index("],CPT=",i)
s=s[:i]+"""const CUPS=[{id:'patte',n:'Coupe de la Patte',m:['ruines','neige','lagon']},{id:'nuit',n:'Coupe de la Nuit',m:['neon','halloween','champi']},{id:'gourmande',n:'Coupe Gourmande',m:['bonbon','ferme','jouets']},{id:'soleil',n:'Coupe du Soleil',m:['pyramide','savane','farwest']},{id:'ocean',n:'Coupe des Océans',m:['ocean','pirate','grece']},{id:'nature',n:'Coupe de la Nature',m:['jungle','automne','cerisier']},{id:'volcan',n:'Coupe du Volcan',m:['canyon','dino','volcan']},{id:'legende',n:'Coupe des Légendes',m:['chateau','muraille','foire']},{id:'cristal',n:'Coupe de Cristal',m:['aurore','cristal','nuages']},{id:'etoiles',n:'Coupe des Étoiles',m:['lune','alien','etoiles']},{id:'maitre',n:'Coupe des Maîtres',m:['canyon','neon','etoiles'],lv:2}"""+s[j:]
op('p4.js')
i=s.index("const MAPX=[");j=s.index("\n",i)
s=s[:i]+"""/* circuits : l'accueil en montre six à la fois, la grille les montre tous */
const MAPX=[...new Set(CUPS.flatMap(k=>k.m))].map(i=>MAPS.find(m=>m.id===i)).filter(Boolean);for(const m of MAPS)if(!MAPX.includes(m))MAPX.push(m);let pg$=-1;
const card$=m=>`<button data-m="${m.id}"><span style="background-image:url(${TH(m.id)})"></span><b>${m.n}</b></button>`;
function strip$(id){const p=floor(max(0,MAPX.findIndex(m=>m.id===id))/6);if(p===pg$)return;pg$=p;$('maps').innerHTML=MAPX.slice(p*6,p*6+6).map(card$).join('');for(const b of $('maps').children)b.onclick=()=>{pick(b.dataset.m);b.scrollIntoView({inline:'center',block:'nearest',behavior:'smooth'})}}
function circ$(fn,cur){const o=i=>{const b=(save.best||{})[i];return b};$('cil').innerHTML=CUPS.filter(k=>k.id!=='maitre').map(k=>`<h3>${k.n.replace(/^Coupe (de la |des |du |de )?/,'').replace(/^./,c=>c.toUpperCase())}</h3>`+k.m.map(i=>card$(MAPS.find(m=>m.id===i))).join('')).join('');for(const b of $('cil').querySelectorAll('button')){b.setAttribute('aria-pressed',b.dataset.m===cur);b.onclick=()=>fn(b.dataset.m)}dlg('cir');const c=$('cil').querySelector('[aria-pressed=true]');$('cir').scrollTop=0;if(c)c.scrollIntoView({block:'center'})}
$('bcir').onclick=()=>{if(!busy)circ$(i=>{dlg(null);pick(i)},save.map)};"""+s[j:]
r("const i=MAPX.findIndex(m=>m.id===save.map);$('maps').children[(i+(k==='arrowright'?1:MAPS.length-1))%MAPS.length].click()","const i=MAPX.findIndex(m=>m.id===save.map);pick(MAPX[(i+(k==='arrowright'?1:MAPX.length-1))%MAPX.length].id)")
r("save.map=id;store();press('maps'","save.map=id;store();strip$(id);press('maps'")
r("for(const b of $('maps').children)b.onclick=()=>{pick(b.dataset.m);b.scrollIntoView({inline:'center',block:'nearest',behavior:'smooth'})};\n","")
op('p45.js')
r("['acc','online','cups','inf','pou']","['acc','online','cups','inf','pou','cir']")
r("press('nmap',q=>q.dataset.m===r.m);","{const q=$('nmap').firstChild,m=MAPS.find(m=>m.id===r.m)||MAPS[0];q.firstChild.style.backgroundImage=`url(${TH(m.id)})`;q.lastChild.textContent=m.n}")
i=s.index("$('nmap').innerHTML=");j=s.index("\n",i)
s=s[:i]+"""$('nmap').innerHTML='<button><span></span><b></b></button>';$('nmap').firstChild.onclick=()=>{if(net&&boss$())circ$(i=>{dlg('online');db.set(R$('o'),{...net.R,m:i}).catch(nFail)},net.R.m)};$('cix').onclick=()=>dlg(net?'online':null);"""+s[j:]
op('head.html')
r(""" <div class="strip" id="maps" role="group" aria-label="Circuit"></div>""",""" <div class="strip" id="maps" role="group" aria-label="Circuit"></div><button class="alt" id="bcir">Voir les 30 circuits</button>""")
r("""<section class="dl" id="pou" ""","""<section class="dl" id="cir" hidden role="dialog" aria-labelledby="cit"><div>
 <h2 id="cit">Circuits</h2><div id="cil"></div><button class="alt" id="cix">Retour</button>
</div></section>
<section class="dl" id="pou" """)
op('')
