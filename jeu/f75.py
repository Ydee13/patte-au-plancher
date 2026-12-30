exec(open('f24.py').read().split("op('p1.js')")[0])
op('head.html')
r("""<button class="alt ic" id="bnet">""","""<button class="alt ic" id="bcup"><img src="ui/u_or.webp" alt="">Coupes</button><button class="alt ic" id="bnet">""")
r("""<section class="scr" id="shop" hidden>""","""<section class="dl" id="cups" hidden role="dialog" aria-labelledby="ct"><div>
 <h2 id="ct">Coupes</h2><p>Trois courses de suite, et des points à chaque arrivée.</p>
 <div id="cl"></div><button class="alt" id="cx">Retour</button>
</div></section>
<section class="dl" id="inf" hidden role="dialog" aria-labelledby="it"><div>
 <h2 id="it">À propos</h2>
 <p><b>Patte au Plancher</b><br>Un jeu d’Angelo VDS.</p>
 <p id="ipv"></p>
 <p>Moteur 3D : three.js (licence MIT). Modèles et décors faits avec Blender. Polices : Lilita One et Inter (licence OFL).</p>
 <a class="lk" id="ipl" href="confidentialite.html" target="_blank" rel="noopener">Confidentialité</a>
 <button class="alt" id="ix">Retour</button>
</div></section>
<section class="scr" id="shop" hidden>""")
r(""" <h2 id="et"></h2><p id="es"></p>""",""" <img id="ei" alt="" hidden><h2 id="et"></h2><p id="es"></p>""")
r("""<button class="go" id="resume">Reprendre</button>""","""<button class="go" id="resume">Reprendre</button><button class="lk" id="abt">À propos et confidentialité</button>""")
r("""#home .btns{flex-wrap:wrap;justify-content:center}""","""#home .btns{flex-wrap:wrap;justify-content:center}
#cl{gap:12px!important}#cl button{display:grid;grid-template-columns:58px 1fr auto;align-items:center;gap:2px 10px;width:100%;padding:9px 14px 9px 10px;border-radius:18px;border:3px solid #7f8cab;background:linear-gradient(#33406a,#1c2542);text-align:left}#cl button:hover{filter:brightness(1.13)}#cl img{width:58px;height:58px;grid-row:1/3}#cl img.no{filter:grayscale(1) brightness(.42);opacity:.75}#cl b{font:400 21px 'Lilita One',Inter,sans-serif}#cl em{font:500 13px/1.3 Inter,system-ui,sans-serif;color:#d0d8ec;grid-column:2/4}#cl i.pr{font:400 16px 'Lilita One',Inter,sans-serif;color:#ffd23a}#ei{width:130px;height:130px;margin:-10px 0 -6px;animation:tro .7s cubic-bezier(.2,1.6,.4,1)}@keyframes tro{from{transform:scale(0) rotate(-25deg)}}""")
op('p3.js')
r("const prize=","const prize=") if 0 else None
r("""result=cars.map(c=>""","""result=cars.map(c=>""")
r("""store();$('es').textContent=""","""if(cup)cupAdd(rows);store();$('es').textContent=""")
s=s.replace("""function board(){const rows=ranks(),p=rows.findIndex(r=>r.c===me);$('et').textContent=p?`${p+1}e place`:'Victoire !';""","""function board(){const rows=ranks(),p=rows.findIndex(r=>r.c===me);$('et').textContent=p?`${p+1}e place`:'Victoire !';if(cup)return cupBoard();$('ei').hidden=true;""")
r("const round5=","""/* ---------- Coupes : trois courses, des points, un trophée ---------- */
const CUPS=[{id:'patte',n:'Coupe de la Patte',m:['ruines','neige','lagon']},{id:'nuit',n:'Coupe de la Nuit',m:['neon','volcan','canyon']},{id:'maitre',n:'Coupe des Maîtres',m:['canyon','neon','ruines'],lv:2}],CPT=[12,9,7,5,3,1],METAL=['or','argent','bronze'];let cup=null;
const cupNew=k=>{cup={k,i:0,p:cars.map(()=>0),w:cars.map(()=>0),s:null}};
function cupAdd(rows){if(cup.dn===cup.i)return;cup.dn=cup.i;cup.g=cars.map(()=>0);rows.forEach((r,i)=>{const j=cars.indexOf(r.c);cup.p[j]+=CPT[i];cup.g[j]=CPT[i];cup.w[j]=r.t})}
const cupRank=()=>cars.map((c,j)=>j).sort((a,b)=>cup.p[b]-cup.p[a]||cup.w[a]-cup.w[b]);
function cupBoard(){const R=cupRank(),p=R.indexOf(cars.indexOf(me)),end=cup.i===2,E=$('ei');
 if(end){$('et').textContent=p?p<3?`${p+1}e de la coupe !`:`${p+1}e de la coupe`:'Coupe gagnée !';if(!cup.ok){cup.ok=1;const g=round5([400,250,150,50,30,20][p]*[.8,1,1.3][level]);save.coins+=g;cup.x=g;if(p<3){save.cup=save.cup||{};const o=save.cup[cup.k.id];if(o===undefined||p<o)save.cup[cup.k.id]=p}store()}$('es').textContent=cup.k.n;$('ec').innerHTML=`<i class="coin"></i>+${got} ramassées, +${cup.x} pour la coupe`}else $('es').textContent=`${cup.k.n}, course ${cup.i+1} sur 3`;
 E.hidden=!(end&&p<3);if(end&&p<3)E.src='ui/u_'+METAL[p]+'.webp';$('again').textContent=end?'Terminer':'Course suivante';
 $('tb').tBodies[0].innerHTML=R.map((j,i)=>`<tr class="${cars[j].me?'me':''}"><td>${i+1}</td><td><span class="n"><img src="${FACE(cars[j].ch0).url}" alt="">${cars[j].n}</span></td><td class="r">+${cup.g[j]}</td><td class="r">${cup.p[j]} pts</td></tr>`).join('');heads('Course','Total')}
const heads=(a,b)=>{const h=$('tb').tHead.rows[0].cells;h[2].textContent=a;h[3].textContent=b};
const round5=""")
r("$('ei').hidden=true;","$('ei').hidden=true;heads('Meilleur tour','Temps');")
op('p4.js')
r("if(!net){cast(save.chr,true);draws(cars.filter(c=>c!==me),Math.random())}","if(!net){if(cup&&cup.s){seats(cup.s[0]);cars.forEach((c,i)=>{if(c!==me)c.kit=cup.s[1][i]})}else{cast(save.chr,true);draws(cars.filter(c=>c!==me),Math.random());if(cup)cup.s=[cars.map(c=>c.ch0),cars.map(c=>c.kit)]}$('again').textContent='Rejouer'}")
r("function home(){if(net)leave();","function home(){if(net)leave();if(cup){level=save.lv;if(save.map!==cup.m0){const m=cup.m0;cup=null;setTimeout(()=>pick(m))}cup=null}")
r("$('again').onclick=()=>net?toLobby():begin();","$('again').onclick=()=>net?toLobby():cup?cupNext():begin();")
r("$('toshop').onclick=shop;","""$('toshop').onclick=shop;
/* écran des coupes et « À propos » */
function cupsUI(){$('cl').innerHTML=CUPS.map((k,i)=>{const o=(save.cup||{})[k.id],n=o>=0&&o<3;return`<button data-k="${i}"><img src="ui/u_${n?METAL[o]:'or'}.webp" class="${n?'':'no'}" alt="${n?'Trophée '+['en or','en argent','en bronze'][o]:'Pas encore gagnée'}"><b>${k.n}</b><i class="pr">${k.lv?'Difficile':''}</i><em>${k.m.map(m=>START[m]).join(', ')}</em></button>`}).join('');for(const b of $('cl').children)b.onclick=()=>{const k=CUPS[+b.dataset.k],m0=save.map;dlg(null);cupNew(k);cup.m0=m0;if(k.lv!==undefined)level=k.lv;cupGo()}}
function cupGo(){const m=cup.k.m[cup.i];pick(m,()=>{if(cup)begin()})}
function cupNext(){if(cup.i===2)return home();cup.i++;cupGo()}
$('bcup').onclick=()=>{if(busy)return;cupsUI();dlg('cups')};$('cx').onclick=$('ix').onclick=()=>dlg(null);$('abt').onclick=()=>dlg('inf');""")
s=s.replace("if(!$('acc').hidden||!$('online').hidden){if(e.key==='Escape')","if(!$('cups').hidden||!$('inf').hidden){if(e.key==='Escape')dlg(null);return}if(!$('acc').hidden||!$('online').hidden){if(e.key==='Escape')")
r("'menu','quit','resume'].includes","'menu','quit','resume','cx','ix'].includes")
op('p45.js')
r("for(const i of['acc','online'])","for(const i of['acc','online','cups','inf'])")
r("'chr','map','lv'],RK","'chr','map','lv','cup'],RK")
r("lv:d.lv,best:d.best||{}}","lv:d.lv,cup:d.cup&&typeof d.cup==='object'?d.cup:{},best:d.best||{}}")
r("save.own=U(save.own,c.own);","{const A=other?{}:save.cup||{},o={};for(const k of CUPS){const v=[A[k.id],c.cup[k.id]].filter(x=>x===0||x===1||x===2);if(v.length)o[k.id]=min(...v)}save.cup=o}save.own=U(save.own,c.own);")
r("else if(other){save.coins=100;","else if(other){save.cup={};save.coins=100;")
op('p5.js')
r("const boxOf=()=>!$('pause').hidden?","const boxOf=()=>!$('cups').hidden?$('cups'):!$('inf').hidden?$('inf'):!$('pause').hidden?")
r("function first(x){","function first(x){if(x.id==='cups')return $('cl').firstElementChild;if(x.id==='inf')return $('ix');")
r("function backPad(){","function backPad(){if(!$('cups').hidden||!$('inf').hidden)return dlg(null);")
r(" if(hit('bp')){if("," if(hit('bp')&&x.id!=='cups'&&x.id!=='inf'){if(")
op('')
