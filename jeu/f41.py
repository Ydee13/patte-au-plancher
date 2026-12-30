exec(open('f24.py').read().split("op('p1.js')")[0])
op('p3.js')
r("if(!(save.chr>=0&&save.chr<6))save.chr=3","if(!(save.chr>=0&&save.chr<CHR.length))save.chr=3")
op('p35.js')
r("play('v'+c.ch0+m","play('v'+VX[c.ch0]+m")
op('p4.js')
i=s.index("$('chars').innerHTML=CHR.map(");j=s.index("$('back').onclick=home;",i)
s=s[:i]+"""// pilotes : les nouveaux s'achètent, on peut les essayer avant
let ps$=-1;const selP=()=>state==='shop'&&ps$>=0?ps$:save.chr,ownP=i=>!CHR[i].px||save.ownG.includes(CHR[i].id);
function pilots(){$('chars').innerHTML=CHR.map((k,i)=>drvOK(i)?`<button data-c="${i}"><img src="${FACE(i).url}" alt=""><b>${k.n}</b><small></small></button>`:'').join('');for(const b of $('chars').children)b.onclick=()=>{const i=+b.dataset.c;ps$=i;if(ownP(i)){save.chr=i;store()}cast(i);preview();syncC();sound();speak('joie');b.scrollIntoView({inline:'center',block:'nearest',behavior:'smooth'})};syncC()}
function syncC(){const n=selP();press('chars',b=>+b.dataset.c===n);for(const b of $('chars').children){const i=+b.dataset.c;b.lastChild.innerHTML=ownP(i)?'':`<i class="coin"></i>${CHR[i].px}`;b.classList.toggle('no',!ownP(i))}const b=$('buyp'),k=CHR[n],o=ownP(n);b.disabled=o||save.coins<k.px;b.textContent=o?'Choisi':save.coins<k.px?`Il manque ${k.px-save.coins}`:`Acheter ${k.px}`;if(tab$==='p')$('sn').textContent=k.n}
$('buyp').onclick=()=>{const n=selP(),k=CHR[n];if(ownP(n)||save.coins<k.px)return;save.coins-=k.px;save.ownG.push(k.id);save.chr=n;store();sound();play('buy',.7);speak('gagne');syncC()};"""+s[j:]
r("$('skins').hidden=$('buy').hidden=t!=='s';preview();","$('skins').hidden=$('buy').hidden=t!=='s';$('buyp').hidden=!P;if(P&&$('chars').children.length!==CHR.filter((_,i)=>drvOK(i)).length)pilots();preview();if(P)syncC();")
r("else $('sn').textContent=P?CHR[save.chr].n:","else $('sn').textContent=P?CHR[selP()].n:")
r("function home(){if(net)leave();","function home(){if(net)leave();ps$=-1;cast();")
r("sel=save.skin;state='shop';","sel=save.skin;ps$=save.chr;state='shop';")
r("if(!net)draws(","if(!net){cast(save.chr,true);draws(");r("Math.random());outfit();sound();","Math.random())}outfit();sound();")
op('p5.js')
op('p45.js')
r("ownG:L(d.ownG,PARTS.flat())","ownG:L(d.ownG,[...PARTS.flat(),...CHR])")
r("save.ownG=PARTS.flat().map(p=>p.id)}","save.ownG=[...PARTS.flat(),...CHR].map(p=>p.id)}")
r("if(c.chr>=0&&c.chr<6)save.chr=+c.chr","if(c.chr>=0&&c.chr<CHR.length&&ownP(+c.chr))save.chr=+c.chr")
r("d('gl','voile',save.ownG)}store();","d('gl','voile',save.ownG);if(!ownP(save.chr))save.chr=3}store();")
r("save.gl='voile';for(const k of RK())","save.gl='voile';if(!ownP(save.chr))save.chr=3;for(const k of RK())")
r("FACE[clamp(p.c|0,0,5)].url","FACE(drvOK(p.c|0)?p.c|0:3).url")
r("free=[0,1,2,3,4,5],g=[];","free=CHR.map((_,i)=>i),g=[];for(let i=19;i>0;i--){const j=floor(Math.random()*(i+1));[free[i],free[j]]=[free[j],free[i]]}")
r("const others=cars.filter(c=>c!==me);r.g.forEach((q,i)=>{const c=q.i===k.uid?me:others.shift(),n=clamp(q.c|0,0,5),p=k.P[q.i];c.slot=i;","const others=cars.filter(c=>c!==me),who=new Map(r.g.map(q=>[q.i===k.uid?me:others.shift(),q]));seats(cars.map(c=>who.get(c).c|0));r.g.forEach((q,i)=>{const c=[...who].find(w=>w[1]===q)[0],n=c.ch0,p=k.P[q.i];c.slot=i;")
r("c.nb=null;c.ch0=n;c.bk.add(DRV[n].d);c.drv=DRV[n].d;c.hd=DRV[n].h;if(c!==me){c.n=p?nick(p.n):CHR[n].n;c.c=CHR[n].c;c.paint.color.set(c.c);c.wing.setColorAt(0,new THREE.Color(c.c));c.wing.instanceColor.needsUpdate=true;","c.nb=null;if(c!==me){if(p)c.n=nick(p.n);")
r("GLI.some","GLI.some",0) if 0 else 0
op('head.html')
r('<button class="go" id="buyg"></button>','<button class="go" id="buyg"></button><button class="go" id="buyp" hidden></button>')
op('')
s=open('database.rules.json').read();a='''"c": { ".validate": "newData.isNumber() && newData.val() >= 0 && newData.val() <= 5" }''';print(s.count(a));s=s.replace(a,a.replace('<= 5','<= 19'));open('database.rules.json','w').write(s)
import json
g=json.load(open('../bl/garage2.json'));w=json.load(open('../bl/world2.json'))
open('../rallye/garage2.js','w').write("// véhicules, roues, parachutes et pilotes ajoutés : chargés après le reste\n(function(o){Object.assign(GAR.cars,o.cars);GAR.wld=o.wld})("+json.dumps(dict(cars=g,wld=w),separators=(',',':'))+");\n")
