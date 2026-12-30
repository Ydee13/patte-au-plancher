exec(open('f24.py').read().split("op('p1.js')")[0])
op('p2.js')
r("else{vec3 v=normalize(vViewPosition);","""else if(pid>9.5){vec2 u=abs(vQ.y)>.6?vP.xz:abs(vQ.x)>.55?vP.zy:vP.xy;
if(pid<10.5){float q=vP.z*2.3+n3(vP*1.6)*2.2;k=smoothstep(.20,.24,abs(fract(q)-.5));}
else if(pid<11.5){vec2 g=u*4.;g.x+=mod(floor(g.y),2.)*.5;k=smoothstep(.31,.28,length(fract(g)-.5));}
else if(pid<12.5){vec2 g=u*5.5;k=0.;for(int i=0;i<2;i++){float y=floor(g.y)+float(i);vec2 c=vec2(floor(g.x+mod(y,2.)*.5)+.5-mod(y,2.)*.5,y);float d=length(g-c);if(d<.72){k=smoothstep(.52,.70,d);a*=1.12-.45*d;break;}}}
else if(pid<13.5){a=clamp(.5+.62*cos(6.283*(vP.z*.26+vP.y*.12+vec3(0.,.33,.67))),0.,1.);a*=a;}
else if(pid<14.5){float q=n3(vP*5.2+3.);k=smoothstep(.50,.53,q)*smoothstep(.68,.65,q);a*=1.-.35*smoothstep(.64,.70,q);}
else if(pid<15.5){vec2 g=abs(fract(u*2.6)-.5);float l=smoothstep(.455,.49,max(g.x,g.y)),h=smoothstep(.40,.5,max(g.x,g.y));totalEmissiveRadiance+=pc*(2.8*l+.22*h);}
else if(pid<16.5){vec2 g=u*2.7;g.x+=mod(floor(g.y),2.)*.5;vec2 p=fract(g)-.5;float t=mod(atan(p.x,p.y)+.6283,1.2566)-.6283;k=step(length(p)*(cos(t)+.72*abs(sin(t))*1.9),.30);}
else if(pid<17.5){vec2 g=u*2.7;g.x+=mod(floor(g.y),2.)*.5;vec2 p=(fract(g)-.5)*3.1;if(abs(vQ.y)>.6)p.y=-p.y;p.y-=.62*sqrt(abs(p.x))-.18;k=smoothstep(.80,.72,length(p));}
else k=step(.5,fract(vP.y*3.2+sin(vP.z*5.5+vP.x*3.)*.17+.2));}
else{vec3 v=normalize(vViewPosition);""")
r("pid>8.5?a*vColor.r","(pid>8.5&&pid<9.5)||(pid>12.5&&pid<13.5)?a*vColor.r")
op('p3.js')
i=s.index("{id:'galaxie'");j=s.index("\n",i)
s=s[:j+1]+"""{id:'pois',n:'Petits pois',p:11,c:'#e8283f',c2:'#ffffff',px:120,css:'radial-gradient(circle,#fff 26%,transparent 28%) 0 0/18px 18px,#e8283f'},
{id:'vagues',n:'Vagues',p:18,c:'#0e86c8',c2:'#c9f4ff',px:180,css:'repeating-linear-gradient(172deg,#0e86c8 0 9px,#c9f4ff 9px 17px)'},
{id:'zebre',n:'Zèbre',p:10,c:'#f4f4f6',c2:'#15151b',px:220,css:'repeating-linear-gradient(100deg,#f4f4f6 0 9px,#15151b 9px 17px)'},
{id:'etoiles',n:'Étoiles',p:16,c:'#1b2f9e',c2:'#ffd23a',px:260,css:'radial-gradient(circle at 30% 35%,#ffd23a 9%,transparent 11%),radial-gradient(circle at 72% 62%,#ffd23a 9%,transparent 11%),#1b2f9e'},
{id:'coeurs',n:'Cœurs',p:17,c:'#ff8fb8',c2:'#e0144a',px:280,css:'radial-gradient(circle at 30% 40%,#e0144a 13%,transparent 15%),radial-gradient(circle at 70% 62%,#e0144a 13%,transparent 15%),#ff8fb8'},
{id:'leopard',n:'Léopard',p:14,c:'#e0a040',c2:'#2a1608',px:320,css:'radial-gradient(circle at 25% 35%,transparent 8%,#2a1608 9% 15%,transparent 16%),radial-gradient(circle at 70% 60%,transparent 8%,#2a1608 9% 15%,transparent 16%),#e0a040'},
{id:'ecailles',n:'Écailles',p:12,c:'#1fae7a',c2:'#0a4a3a',px:380,m:.35,r:.22,css:'radial-gradient(circle at 50% 0,#1fae7a 55%,#0a4a3a 60%) 0 0/16px 14px'},
{id:'cuivre',n:'Or rose',p:0,c:'#e89a86',c2:'#fff',px:420,m:1,r:.14,e:1.5,css:'linear-gradient(160deg,#ffe0d4,#a8604c 45%,#f0b4a2 55%,#b87460)'},
{id:'arcenciel',n:'Arc-en-ciel',p:13,c:'#ffffff',c2:'#fff',px:600,css:'linear-gradient(90deg,#ff4a5a,#ffb02e,#ffe94a,#4ad86a,#3aa8ff,#a45bff)'},
{id:'grille',n:'Néon',p:15,c:'#0c0a1e',c2:'#ff2fd0',px:700,r:.2,css:'linear-gradient(#ff2fd0 2px,transparent 2px) 0 0/14px 14px,linear-gradient(90deg,#ff2fd0 2px,transparent 2px) 0 0/14px 14px,#0c0a1e'},
"""+s[j+1:]
i=s.index("CHR=[['Bruno'");j=s.index(",mFur=wMat('chr');",i)
s=s[:i]+"""CHR=[['Bruno','#178a55'],['Lila','#f3f4f8'],['Piko','#2348d8'],['Mino','#f59a12'],['Drago','#d3262f'],['Zip','#8a3fd0'],['Groin','#2f6fe0',100],['Coa','#ff8a1e',150],['Mimi','#ff5fa0',200],['Koko','#3a86ff',250],['Margot','#d3262f',300],['Bao','#26a269',350],['Tina','#ff9a2e',400],['Momo','#ffd21e',450],['Roxy','#f0641e',500],['Hugo','#7a2bd0',550],['Leon','#c8202c',650],['Bouh','#7a2bf0',750],['Zork','#6fd82e',850],['Stella','#c77bff',1000]].map(([n,c,px])=>({id:n.toLowerCase(),n:n==='Leon'?'Léon':n,c,px:px||0})),VX=[0,1,2,3,4,5,4,4,2,1,0,0,0,2,3,0,4,1,5,1]"""+s[j:]
i=s.index("const DRV=CHR.map(");j=s.index("\n/* portraits",i)
s=s[:i]+"""// un pilote n'est construit que lorsqu'on en a besoin ; les 14 derniers arrivent avec garage2.js
const DR$=[];let gar2=false;const drvOK=n=>n>=0&&n<6||gar2&&n<CHR.length;function drv(n){if(DR$[n])return DR$[n];const d=new THREE.Group(),h=new THREE.Group(),K=CHR[n].id;for(const[g,p]of[[wGeo('b_'+K),d],[wGeo('h_'+K),h]]){const m=new THREE.Mesh(g,mFur);m.castShadow=true;p.add(m)}h.position.set(0,hY,-.15);h.scale.setScalar(1.12);d.add(h);d.traverse(q=>q.layers.enable(1));const lod=[[d.children[0],'b_'],[h.children[0],'h_']].map(([m,k])=>[m,m.geometry,wGeo(k+K+'_f')]);return DR$[n]={d,h,lod}}"""+s[j:]
r("const FACE=(()=>{const S=128,","const FC$=[],FACE=n=>FC$[n]||(FC$[n]=(()=>{const S=128,")
r("return DRV.map((o,i)=>{const h=o.h.clone();","const i=n,o=drv(n),h=o.h.clone();h.traverse(q=>q.layers.set(0));")
r("return{cv:w,url:w.toDataURL()}})})();","rt.dispose();return{cv:w,url:w.toDataURL()}})());")
s=s.replace("FACE[c.ch0]","FACE(c.ch0)").replace("FACE[r.c.ch0]","FACE(r.c.ch0)")
r("of DRV[c.ch0].lod)","of drv(c.ch0).lod)")
r("for(const o of DRV)o.d.traverse(q=>q.layers.enable(1));","")
i=s.index("function cast(k=save.chr){");j=s.index("const dirtA=",i)
s=s[:i]+"""// place un pilote dans chaque voiture ; jamais deux fois le même
function seats(L){const used=new Set();L=L.map(n=>{if(!drvOK(n)||used.has(n)){n=0;while(used.has(n)||!drvOK(n))n++}used.add(n);return n});for(const c of cars)if(c.drv)c.bk.remove(c.drv);cars.forEach((c,i)=>{const n=L[i],D=drv(n);c.ch0=n;c.bk.add(D.d);c.drv=D.d;c.hd=D.h;if(c!==me){c.n=CHR[n].n;c.c=CHR[n].c;c.paint.color.set(c.c);c.wing.setColorAt(0,new THREE.Color(c.c));c.wing.instanceColor.needsUpdate=true}})}
function cast(k=save.chr,mix){let R=CHR.map((_,i)=>i).filter(i=>i!==k&&drvOK(i));if(mix)for(let i=R.length-1;i>0;i--){const j=floor(Math.random()*(i+1));[R[i],R[j]]=[R[j],R[i]]}let j=0;seats(cars.map(c=>c===me?k:R[j++]))}
"""+s[j:]
r("pl:[.78,-1.305,.3],fl:[.02,.46,-1.7,-1.7,1.8]}],","""pl:[.78,-1.305,.3],fl:[.02,.46,-1.7,-1.7,1.8]},
{id:'escargot',c:'#e0562a',n:'Escargot',px:250,st:[1,4,6],w:[[.92,1.02,.36,.32],[.95,-.98,.4,.4]],pl:[.62,-1.725,.1],fl:[.3,.3,-1.7,-1.8]},
{id:'basket',c:'#1fa8e0',n:'Basket',px:320,st:[2,5,3],w:[[.96,1.05,.36,.34],[.95,-.98,.4,.4]],pl:[.64,-1.345,0],fl:[.34,.3,-1.46,-1.8]},
{id:'theiere',c:'#ff7fa8',n:'Théière',px:380,st:[2,4,5],w:[[.96,1.04,.36,.34],[.98,-1,.4,.4]],pl:[.48,-1.265,0],fl:[.3,.32,-1.22,-1.8]},
{id:'lit',c:'#5a49e0',n:'Lit',px:480,st:[3,2,5],w:[[.96,1.04,.36,.32],[.98,-1,.4,.38]],pl:[.62,-1.52,0],fl:[.32,.36,-1.62,-1.8]},
{id:'crayon',c:'#ffc21a',n:'Crayon',px:550,st:[4,4,2],w:[[.9,1.02,.36,.34],[.94,-.98,.4,.4]],pl:[.72,-1.85,0],fl:[.38,.34,-1.55,-1.8]},
{id:'loco',c:'#c8202c',n:'Locomotive',px:650,st:[5,1,4],w:[[.92,1.02,.38,.32],[.95,-.98,.42,.4]],pl:[.84,-1.475,0],fl:[.3,.38,-1.6,-1.8]},
{id:'avion',c:'#2f6fe0',n:'Avion',px:800,st:[4,4,3],w:[[.88,1.02,.36,.3],[.92,-.98,.4,.38]],pl:[.86,-1.365,.25],fl:[.26,.44,-1.46,-1.8]},
{id:'dragster',c:'#6a1fd0',n:'Dragster',px:950,st:[6,4,1],w:[[.7,1.62,.3,.2],[1,-.98,.5,.56]],pl:[.92,-1.725,0],fl:[.66,1.15,-1.38,-2.3]}],""")
r("{id:'or',n:'Étoile d’or',px:800,st:[1,1,0]}],","""{id:'or',n:'Étoile d’or',px:800,st:[1,1,0]},{id:'cible',n:'Cible',px:120,st:[1,-1,0]},{id:'ballon',n:'Ballon de basket',px:220,st:[-2,2,1]},{id:'vinyle',n:'Disque vinyle',px:280,st:[1,-1,1]},{id:'bonbon',n:'Bonbon',px:330,st:[0,1,0]},{id:'maki',n:'Maki',px:380,st:[-1,1,1]},{id:'tambour',n:'Tambour',px:420,st:[0,2,-1]},{id:'horloge',n:'Horloge',px:480,st:[1,-1,1]},{id:'glace',n:'Glace',px:520,st:[2,0,-1]},{id:'soleil',n:'Soleil',px:600,st:[0,1,1]},{id:'turbine',n:'Turbine',px:750,st:[2,1,-2]}],""")
r("m:'v_dragon',st:[1,1,-1],f:1}];","m:'v_dragon',st:[1,1,-1],f:1},{id:'papier',n:'Avion en papier',px:80,m:'v_papier',st:[1,0,-1]},{id:'cerf',n:'Cerf-volant',px:150,m:'v_cerf',st:[0,-1,1]},{id:'pluie',n:'Parapluie',px:180,m:'v_pluie',st:[-1,1,1]},{id:'feuille',n:'Feuille',px:250,m:'v_feuille',st:[0,1,0]},{id:'nuage',n:'Nuage',px:350,m:'v_nuage',st:[-1,0,2]},{id:'souris',n:'Chauve-souris',px:480,m:'v_souris',st:[1,-1,1],f:1},{id:'tapis',n:'Tapis volant',px:550,m:'v_tapis',st:[0,1,1]},{id:'helice',n:'Hélice',px:600,m:'v_helice',st:[1,1,-1]},{id:'raie',n:'Raie manta',px:650,m:'v_raie',st:[1,0,1],f:1},{id:'dirigeable',n:'Dirigeable',px:750,m:'v_dirigeable',st:[2,-1,0]},{id:'plumes',n:'Ailes d’ange',px:850,m:'v_plumes',st:[0,1,2],f:1}];")
r("function equip(c,v,w,g){let V=VEH.find(q=>q.id===v),G=GLI.find(q=>q.id===g);const lo=c.me?'':'L';","function equip(c,v,w,g){let V=VEH.find(q=>q.id===v),G=GLI.find(q=>q.id===g);const lo=c.me?'':'L';if(garOK){if(v!=='rallye'&&!cgOf(v+lo))V=VEH[0];if(w!=='sport'&&!cgOf('w_'+w+lo))w='sport';if(!WLD[G.m])G=GLI[0]}")
r("equip(c,...(c.kit||KIT[c.ch0]))","equip(c,...(c.kit||KIT[c.ch0%6]))")
i=s.index("function loadGarage(){");j=s.index("\n",i)
s=s[:i]+"""function loadGarage(){const put=(f,ok)=>{const s=document.createElement('script');s.src=f;s.onload=()=>{Object.assign(CARS,GAR.cars);Object.assign(WLD,GAR.wld);ok();if(state==='home'){cast();outfit()}else if(state==='shop'){pilots();cast(selP());preview()}else garLate=true};document.head.append(s)};put('garage.js',()=>{garOK=true;put('garage2.js',()=>{gar2=true})})}"""+s[j:]
r("return A},used=","return A.filter(x=>gar2||!cgNew(x))},used=")
r("const TV=","const cgNew=x=>VEH.findIndex(p=>p.id===x)>11||WHE.findIndex(p=>p.id===x)>10||GLI.findIndex(p=>p.id===x)>8;\nconst TV=")
op('p35.js')
import re
print([m.group(0) for m in re.finditer(r".{60}'v'\+.{60}",s)])
op('')
