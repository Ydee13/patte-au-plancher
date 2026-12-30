exec(open('f24.py').read().split("op('p1.js')")[0])
import re
def rx(a,b,n=1):
    global s;assert s.count(a)==n,(s.count(a),a[:90]);s=s.replace(a,b)
op('asm.py')
rx('"mix(vec3(l),c,1.24);")','"mix(vec3(l),c,.90);c=mix(c*vec3(.92,.99,1.08),c*vec3(1.04,1.0,.94),smoothstep(.05,.65,l));")')
rx('"r)*.2;")','"r)*.34;")')
rx("def rr(t,a,b):","# style adulte : contraste\nCT=1\ndef rr(t,a,b):")
rx("open('/home/claude/rallye/index.html','w').write(","assert P.count('c*c*(3.-2.*c),.22)')==1;P=P.replace('c*c*(3.-2.*c),.22)','c*c*(3.-2.*c),.58)')\nopen('/home/claude/rallye/index.html','w').write(")
op('p1.js')
rx("c=mix(vec3(l),c,1.24);return clamp(mix(c,c*c*(3.-2.*c),.22),0.,1.);","c=mix(vec3(l),c,.92);c=mix(c*vec3(.92,.99,1.08),c*vec3(1.04,1.0,.94),smoothstep(.05,.65,l));return clamp(mix(c,c*c*(3.-2.*c),.45),0.,1.);")
rx("\nconst mod=","""
/* style adulte : loopings en métal, lumière plus marquée, brume un peu plus dense, pas de montgolfières */
for(const m of MAPS){m.lp=['#3a3f47','#5a616b','#23272d','#4a5058',m.lp[4],'#6b727c','#c9ced6','#2e333a'];m.nb=1;m.hemi=[m.hemi[0],m.hemi[1],m.hemi[2]*.74];m.sun=[m.sun[0],m.sun[1]*1.10];m.fog=[m.fog[0],m.fog[1]*1.25]}
const mod=""")
op('p2.js')
i=s.index(" if(!M.nb)for(let i=0;i<9;i++)");j=s.index(" garlands()}",i);s=s[:i]+s[j:]
rx("'q_'+M.id+'_c'].filter(k=>WLD[k])","'q_'+M.id+'_c'].filter(k=>WLD[k]&&!BETES.has(k))")
rx("function wGeo(k,tint){","""// groupes avec des bêtes de dessin animé : on ne les pose plus
const BETES=new Set('neige volcan cerisier pyramide ferme jungle savane automne aurore nuages jouets chateau dino grece farwest muraille'.split(' ').map(k=>'q_'+k+'_c'));
function wGeo(k,tint){""")
op('p3.js')
i=s.index("CHR=[['Bruno'");j=s.index(".map(([n,c,px])",i)
s=s[:i]+"CHR=[['Bruno','#1f6b48'],['Lila','#c9ced6'],['Piko','#27408f'],['Mino','#d9771a'],['Drago','#a3202a'],['Zip','#5a3a94'],['Groin','#35608f',100],['Coa','#5f7a2a',150],['Mimi','#a8456f',200],['Koko','#4a6f8f',250],['Margot','#7a4a2e',300],['Bao','#e2e4e8',350],['Tina','#2f7a6a',400],['Momo','#c99a1e',450],['Roxy','#c04a14',500],['Hugo','#4a3a6b',550],['Leon','#b8862a',650],['Bouh','#8f97a8',750],['Zork','#4f9a2e',850],['Stella','#8a6ab8',1000]]"+s[j:]
s=re.sub(r"const drvOK=n=>n>=0&&n<6\|\|gar2&&n<CHR\.length;","@@",s) if 0 else s.replace("drvOK=n=>n>=0&&n<6||gar2&&n<CHR.length;","""drvOK=n=>n>=0&&n<CHR.length;
/* pilotes casqués : un corps et un casque communs, repeints pour chacun, plus son signe distinctif */
const PIL={bruno:['#1d2420','#1f6b48','#c9a24a','#1f6b48','#14181a','#c9a24a'],lila:['#2a2c33','#c9ced6','#a8456f','#e2e4e8','#a8456f','#2a2c33'],piko:['#1a2036','#27408f','#d9a41a','#1b2440','#e2e4e8','#d9a41a'],mino:['#23262e','#d9771a','#d9dce2','#d9771a','#16181d','#e8eaee'],drago:['#1c1a1d','#a3202a','#c97a1e','#a3202a','#17181c','#c97a1e'],zip:['#26282f','#5a3a94','#4fd0c0','#aab1bc','#5a3a94','#4fd0c0'],groin:['#22303f','#35608f','#d9dce2','#35608f','#d9a08f','#e8eaee'],coa:['#23281c','#5f7a2a','#d9c02a','#5f7a2a','#1a1c18','#d9c02a'],mimi:['#2b2530','#a8456f','#d9dce2','#5d6470','#a8456f','#e2e4e8'],koko:['#2a3038','#4a6f8f','#c9ced6','#8593a3','#2a3038','#c9ced6'],margot:['#2a2320','#7a4a2e','#e9dfc8','#e9e4da','#2a2320','#7a4a2e'],bao:['#17181c','#e2e4e8','#1f6b48','#e6e8ec','#17181c','#3a3f49'],tina:['#1d2a28','#2f7a6a','#c9a24a','#2f7a6a','#1a3630','#c9a24a'],momo:['#2a2620','#c99a1e','#7a4a2e','#5a3a24','#c99a1e','#e9dfc8'],roxy:['#241f1e','#c04a14','#e8eaee','#c04a14','#17181c','#e8eaee'],hugo:['#1f1d29','#4a3a6b','#c9a24a','#3a3050','#8a7a5a','#c9a24a'],leon:['#261f18','#b8862a','#6b2f12','#c9963a','#5a2a10','#17181c'],bouh:['#1c1e25','#8f97a8','#6fd0de','#d9dfe8','#6b7486','#6fd0de'],zork:['#1b221c','#4f9a2e','#8fe05a','#4f9a2e','#14181a','#8fe05a'],stella:['#25222f','#8a6ab8','#d8b25a','#e6e3ee','#8a6ab8','#d8b25a']},pG$=(k,P)=>{const g=wGeo(k),q=g.attributes.mr.array,C=g.attributes.color.array;for(let i=0;i<q.length;i+=3)if(q[i+2]>1.5){const c=P[Math.round((q[i+2]-1.8)*10)]||P[0];C[i]*=c.r;C[i+1]*=c.g;C[i+2]*=c.b;q[i+2]=0}return g};
function pilG(id,tete,f){const P=PIL[id].slice(tete?3:0,tete?6:3).map(c=>new THREE.Color(c));if(!tete)return pG$('b_pil'+f,P);const a=pG$('h_pil'+f,P),b=pG$('h_o_'+id,P),g=new THREE.BufferGeometry(),n=a.attributes.position.count,I=a.index.array,J=b.index.array,X=new Uint16Array(I.length+J.length);X.set(I);for(let i=0;i<J.length;i++)X[I.length+i]=J[i]+n;
 for(const t of['position','normal','color','mr']){const u=a.attributes[t].array,v=b.attributes[t].array,w=new Float32Array(u.length+v.length);w.set(u);w.set(v,u.length);g.setAttribute(t,new THREE.BufferAttribute(w,3))}g.setIndex(new THREE.BufferAttribute(X,1));return g}
""")
rx("for(const[g,p]of[[wGeo('b_'+K),d],[wGeo('h_'+K),h]])","for(const[g,p]of[[pilG(K,0,''),d],[pilG(K,1,''),h]])")
rx("const lod=[[d.children[0],'b_'],[h.children[0],'h_']].map(([m,k])=>[m,m.geometry,wGeo(k+K+'_f')]);","const lod=[[d.children[0],0],[h.children[0],1]].map(([m,k])=>[m,m.geometry,pilG(K,k,'_f')]);")
# casque rigide : plus d'oreilles molles
i=s.index("{float e=max(0.,transformed.y-.30)");j=s.index("}'",i);s=s[:i]+s[j+1:]
i=s.index("const hY=1.5");
# portraits : fond sombre
rx("z.fillStyle=CHR[i].c;z.beginPath()","z.fillStyle='#171a20';z.beginPath()")
rx("z.lineWidth=6;z.strokeStyle='#fff'","z.lineWidth=6;z.strokeStyle=CHR[i].c")
# véhicules
D='[[.96,1.03,.36,.33],[.98,-.98,.4,.4]]'
V=dict(
requin=('#2f5f8a','Barracuda','[[.9,1,.34,.3],[.92,-.98,.38,.4]]',(.74,-1.445),(.30,.46,-1.58)),
baignoire=('#8a1420','Roadster',D,(.42,-1.585),(.36,.24,-1.63)),
burger=('#c4500e','Mastodonte','[[1.02,1.05,.44,.4],[1.04,-1,.48,.46]]',(.66,-1.505),(.36,.64,-1.5)),
abeille=('#e0b010','Aiguille',D,(.56,-1.605),(.16,.40,-1.68)),
soucoupe=('#dfe4ea','Prototype','[[1,1.02,.32,.32],[1.02,-1,.36,.38]]',(.74,-1.822),(.02,.42,-1.9)),
escargot=('#4a5a3a','Pick-up',D,(.48,-1.725),(.42,.24,-1.74)),
basket=('#1d3f8a','Muscle',D,(.48,-1.665),(.62,.2,-.6)),
theiere=('#b9bec6','Speedster',D,(.62,-1.722),(.24,.28,-1.58)),
lit=('#7a0f18','Hot-rod','[[.92,1.42,.32,.24],[1,-.98,.46,.52]]',(.62,-1.385),(.62,.24,-.74)),
crayon=('#e8e2d0','Flèche','[[.94,1.1,.34,.34],[.96,-1.02,.4,.46]]',(.96,-1.822),(.02,.54,-1.93)),
loco=('#8f1f26','Diesel','[[.96,1.02,.4,.34],[.98,-.98,.42,.44]]',(.60,-1.505),(.58,1.84,-.82)),
canard=('#c8952a','Dune','[[1,1.06,.4,.32],[1.02,-1,.46,.44]]',(.62,-1.385),(.50,1.2,-1.3)),
citrouille=('#d8560c','Dérive','[[1,1.05,.36,.36],[1.03,-1,.4,.46]]',(.52,-1.725),(.30,.30,-1.78)),
glacier=('#e6e8ea','Raid','[[1,1.03,.4,.34],[1,-.98,.42,.38]]',(.62,-1.565),(.40,.37,-1.63)),
piano=('#15161c','Intercepteur','[[1,1.05,.36,.36],[1.02,-1,.4,.44]]',(.52,-1.725),(.32,.28,-1.8)),
dino=('#5a5f55','Rhino','[[1.02,1.04,.42,.4],[1.04,-1,.44,.44]]',(.58,-1.555),(.44,1.06,-1.33)),
sousmarin=('#14655a','Coupé',D,(.50,-1.685),(.22,.32,-1.74)),
pirate=('#1a1c22','Corsaire','[[.94,1.1,.38,.28],[.96,-1,.4,.34]]',(.60,-1.625),(.28,.28,-1.6)))
f_=lambda v:('%g'%v)
for k,(c,n,w,pl,fl) in V.items():
    s,q=re.subn(r"\{id:'%s',c:'[^']*',n:'[^']*',(px:\d+,st:\[[^\]]*\]),w:\[\[[^\]]*\],\[[^\]]*\]\],pl:\[[^\]]*\],fl:\[[^\]]*\]\}"%k,lambda m:"{id:'%s',c:'%s',n:'%s',%s,w:%s,pl:[%s,%s,0],fl:[%s,-1.8]}"%(k,c,n,m.group(1),w,f_(pl[0]),f_(pl[1]),','.join(map(f_,fl))),s);assert q==1,(k,q)
for k,n,c in(('guitare','Guitare','#7a0f1c'),('avion','Avion','#27408f'),('dragster','Dragster','#3f1f7a'),('fusee','Fusée','#c9ced6'),('buggy','Buggy','#3f6b2a'),('bolide','Formule','#1f7fa8'),('kart','Kart','#c4600a')):
    s,q=re.subn(r"\{id:'%s',(c:'[^']*',)?n:'"%k,"{id:'%s',c:'%s',n:'"%(k,c),s);assert q==1,(k,q)
s=s.replace("{id:'rallye',c:'#e88a05'","{id:'rallye',c:'#c4600a'").replace('#e88a05','#c4600a')
NW=dict(rayons='Rayons',bois='Bois',donut='Jante rouge',pasteque='Rayons verts',plage='Turbine bleue',fleur='Jante violette',engrenage='Engrenage',cible='Trois branches',ballon='Cuivre',vinyle='Carbone',bonbon='Compétition',maki='Chrome fin',tambour='Titane',horloge='Bronze',soleil='Or cinq branches',cookie='Tout-terrain bronze',citron='Jante jaune',fromage='Jante pleine',oeil='Blanche',toile='Toile d’araignée',or_='')
NG=dict(voile='Parapente',rond='Parachute',delta='Deltaplane',ballons='Parapente carbone',papillon='Aile furtive',biplan='Biplan',pizza='Parapente court',ovni='Drone',dragon='Ailes noires',papier='Aile d’entraînement',cerf='Cerf-volant',pluie='Parachute carré',feuille='Voile camouflage',nuage='Voile de montagne',souris='Aile biréacteur',tapis='Voile bordeaux',helice='Hélice',raie='Aile manta',dirigeable='Dirigeable',plumes='Ailes d’acier',banane='Voile jaune',etoile='Parachute noir',livre='Delta de course',coeur='Parachute de frein',poisson='Planeur',chat='Voile de nuit',montgo='Ballon d’altitude',toucan='Avion de chasse')
i=s.index("WHE=[{");j=s.index("GLI=[{");k_=s.index("const PARTS=",j);w=s[i:j];g=s[j:k_]
for k,n in NW.items():
    if k=='or_':continue
    w,q=re.subn(r"\{id:'%s',n:'[^']*'"%k,"{id:'%s',n:'%s'"%(k,n),w);assert q==1,k
for k,n in NG.items():g,q=re.subn(r"\{id:'%s',n:'[^']*'"%k,"{id:'%s',n:'%s'"%(k,n),g);assert q==1,k
for k in('papillon','raie','livre','poisson','toucan','souris'):g=re.sub(r"(\{id:'%s'[^}]*),f:1\}"%k,r"\1}",g)
s=s[:i]+w+g+s[k_:]
rx("/^(papier|cerf|feuille|souris|tapis|raie|delta|pizza)$/","/^(papier|cerf|souris|raie|delta|livre|papillon|toucan|poisson)$/")
for a,b in(("glace:['Boule de glace'","glace:['Bombe givrante'"),("pelote:['Pelote de laine'","pelote:['Boulet d’acier'"),("poisson:['Poisson-bombe'","poisson:['Roquette'"),("piege:['Piège à piquants'","piege:['Mine'"),("lait:['Flaque de lait'","lait:['Flaque d’huile'"),("fantome:['Fantôme'","fantome:['Camouflage'"),("geant:['Croquettes géantes'","geant:['Mode géant'"),("dore:['Chat doré'","dore:['Blindage d’or'"),("creme:['Tarte à la crème'","creme:['Jet de boue'"),("'De la crème plein la vue pour tous ceux de devant.'","'De la boue plein la vue pour tous ceux de devant.'"),("orage:['Nuage d’orage'","orage:['Orage'"),("pilote:['Souris-fusée'","pilote:['Pilote automatique'"),("'Elle conduit pour toi, à toute vitesse.'","'Conduit pour toi, à toute vitesse.'"),("ressort:['Ressort'","ressort:['Saut'"),("'Saute loin devant et explose.'","'Part loin et explose.'")):rx(a,b)
op('p35.js')
s=s.replace("const speak=(m,c=me,v=.75)=>{","const speak=(m,c=me,v=.75)=>{return;",1)
op('p5.js');op('')
