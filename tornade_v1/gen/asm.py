import os
D='/home/claude/tor/gen/';old=open('/home/claude/tor/src_v5/jeu.js').read();L=old.split('\n')
rd=lambda n:open(D+n).read()
def fn(a,b):i=old.index(a);return old[i:old.index(b,i)]
class T:
    def __init__(s,x):s.x=x
    def r(s,a,b,opt=0):
        if a not in s.x:
            if opt:return s
            raise SystemExit('manque: '+a[:110])
        s.x=s.x.replace(a,b);return s
    def c(s,a,b,n=''):
        i=s.x.index(a);j=s.x.index(b,i);s.x=s.x[:i]+n+s.x[j:];return s
h=T('\n'.join(L[:64]));h.r("import {pieces,PIECES,COUT} from './pieces.js';","import {pieces,PIECES} from './pieces.js';\nimport {camionGarage} from './camion.js';")
h.c("sv.pi=(sv.pi||","let PC=null;","sv.lv=(sv.lv||[0,0,0,0,0]).slice(0,5);sv.eq=(sv.eq||sv.lv).slice(0,5);if(sv.pi){sv.fe=(sv.fe||0)+sv.pi.reduce((a,b)=>a+b,0);delete sv.pi}sv.fe=sv.fe||0;sv.co=sv.co||0;sv.mo=sv.mo||0;sv.cos=sv.cos||[0,1,2];sv.mos=sv.mos||[0];sv.su=sv.su||0;sv.k=sv.k||0;")
i=h.x.index("let cat=0,NIV=");j=h.x.index("\n",i);h.x=h.x[:i]+"let cat=0,CT=null;"+h.x[j:]
c=T(fn("// ---------- pick-up\nfunction camion(dt)","let sec2=0;const vib"))
c.r("function camion(dt){const N=NIV[S.niv],auto=S.mode==='jeu'||S.mode==='gagne',dir=","function camion(dt){const dir=").r("(25+S.niv*2)*ae","(24+vio()*2.4)*ae").r("op=cat?0:T.u.opa.value","op=cat||S.ph==='calme'?0:T.u.opa.value").r("if(!cat)proch=op*cl(","if(!cat)proch=(S.ph==='actif'||S.mode==='menu'?1:0)*op*cl(")
c.r("F>8&&S.mode==='jeu'","F>8&&S.mode==='jeu'&&S.ph==='actif'")
c.c(" if(S.mode==='jeu'||S.mode==='gagne'){let g=K.f?","vf+=(wx*sn+wz*cs)"," if(S.mode==='jeu'){const gaz=K.a||K.b||sv.auto&&!K.f;let g;if(K.f)g=vf>.6?-26:vf>-8?-9:0;else if(gaz)g=vf<0?22:vf<vmax?(P.bo?15:8.5)*(1+.09*lm)*(1-.55*vf/vmax):0;else g=-Math.sign(vf)*Math.min(Math.abs(vf)*4,4.5+Math.abs(vf)*.24);if(vf>vmax&&!K.f)g=-(vf-vmax)*1.6;vf+=g*dt;if(!gaz&&!K.f&&Math.abs(vf)<.05)vf=0;")
c.r("let vmax=(29+","const mv=[0,-1.2,1.5][sv.mo];let vmax=(29+mv+");c.r("[1,.82,.66,.50][S.nv[3]]","[1,.82,.66,.50][S.nv[3]]*[1,.72,1.15][sv.mo]")
c.r("P.v=vf;P.vl=vl}","P.v=vf;P.vl=vl;heurts()}")
c.r(" const sa=.80+"," {const dl=Math.abs(P.d);if(dl>340&&S.mode==='jeu'){P.vx-=Math.sign(P.d)*cl((dl-340)/60)*30*dt;if(!S.li){S.li=1;dire('Terrain impraticable','Reviens vers la route',2)}}else S.li=0}\n const sa=.80+")
c.c("else if(P.sante<=0){P.sante=0;S.mode='panne';","S.tm=0;","else if(P.sante<=0){P.sante=0;if(S.ph!=='actif'){fin('Véhicule détruit');return}S.mode='panne';")
c.r("if(!cat&&T.u.opa.value>.45","if(!cat&&S.ph==='actif'&&T.u.opa.value>.45").r("cat===3&&P.saut<=0&&creu(","cat===3&&S.ph!=='calme'&&P.saut<=0&&creu(").r("  semer()}}","  }}")
c.c("const k=o.slot;sv.pi[k]","continue}","pris.add(o.id);ramasse(o.slot,o.tier)}").r("S.j=(S.j||0)+1;","").r("P.sante+dt*.5","P.sante+dt*(S.ph==='calme'?1.6:.5)")
o=T(fn("function objMaj(dt)","// ---------- fins de partie"));o.r("if(cat&&!o.av&&!o.vol&&(cat===3?o.z<E.gouf-1:","if(cat&&S.ph==='actif'&&!o.av&&!o.vol&&(cat===3?o.z*E.gd<E.gouf-1:").r("cat===3&&o.z<E.gouf-1&&!o.vol","cat===3&&o.z*E.gd<E.gouf-1&&!o.vol").r("Math.abs(o.z-P.z)<420","Math.abs(o.z-P.z)<460")
f=T(fn("const chaud={},vo=[];","const cacher=()=>"));f.r("if(chaud[cat])return;chaud[cat]=1;","if(chaud[cat])return;chaud[cat]=1;if(qp.has('x'))return;const F=U.front.value,f0=F.clone();if(cat&&cat!==3)F.set(0,1,P.z-60,[0,28,74,0,58][cat]);if(!cat){T.m.visible=T.deb.visible=true;U.tor.value.set(P.x,P.z-120,300,14);T.u.opa.value=1}CT.maj(cam,0,S.t,P);").r("PC.installe(S.nv||sv.lv);","PC.installe(S.nv||sv.eq);F.copy(f0);")
k=T(fn("// ---------- caméra\n","// ---------- affichage"));k.c(" if(S.mode==='menu'&&S.gar)"," else if(S.mode==='pris'&&cat)",""" if(S.mode==='entree'||S.mode==='garage'||S.mode==='sortie'){const G=S.mode==='garage';S.va=mix(S.va||0,G?S.vue:0,am(3,dt));const w=lar/hau,di=pt?(G?15:19):w>1.9?10.2:11.4,v=VI+S.va*.9+Math.sin(S.t*.25)*.4,q=G?(pt?0:w>1.9?-3.5:-4.0):-2,A=loc(di,v+(G?1.6:-6)),B=loc(0,VI+S.va*.35+q);tP.set(A[0],CG.y+(pt?4.0:3.4),A[1]);tP.y=Math.max(tP.y,sol(tP.x,tP.z)+1.4);tL.set(B[0],CG.y+(G?(pt?-1.6:2.3):2.0),B[1]);k=3.2;kl=3.2}
 else if(S.mode==='menu'){const u=S.t*.05,a=P.a+(pt?.02:.16)+Math.sin(u)*.05,di=pt?9.6:7.6;tP.set(P.x+Math.sin(a)*di+cs*(pt?0:-1.2),0,P.z+Math.cos(a)*di-sn*(pt?0:-1.2));tP.y=sol(tP.x,tP.z)+(pt?1.75:1.35)+(cat===3?1.9:0);tL.set(P.x-sn*30+cs*(pt?0:-5),P.y+(cat?(pt?[0,9,13,4.5,12][cat]:[0,7,10,3.4,9][cat]):pt?9.6:7.4),P.z-cs*30-sn*(pt?0:-5));if(cam.position.lengthSq()<1){camP.copy(tP);camL.copy(tL)}k=2;kl=2}
""").c(" else if(S.mode==='gagne'"," else if(S.mode==='panne')").r("k=S.mode==='intro'?3.2:9;kl=S.mode==='intro'?4:11}","k=9;kl=11;if(camera.neuf){camera.neuf=0;camP.copy(tP);camL.copy(tL);camP.y=sol(camP.x,camP.z)+2.6}}")
p=T(fn("let last=performance.now()","const camF=V();"));p.c(" if(S.mode==='intro'){"," if(S.mode==='pris'&&cat)"," if(isFinite(P.x+P.z+P.vx+P.vz+P.y))S.bon=[P.x,P.y,P.z];else{console.warn('position perdue',S.mode,S.ph,cat);const b=S.bon||[route(0),0,0];Object.assign(P,{x:b[0],y:b[1],z:b[2],vx:0,vz:0,vy:0,v:0,vl:0,rx:0,rz:0,st:0,lev:0});if(!isFinite(P.a))P.a=0;if(!isFinite(tor.x+tor.z)){tor.x=P.x;tor.z=P.z-900;tor.vx=tor.vz=0}}\n")
p.r("E.gouf=Math.min(P.z+5.5,Math.max(E.gouf,P.g0)+dt*13)","E.gouf=Math.min(P.z*E.gd+5.5,Math.max(E.gouf,P.g0)+dt*13)")
p.c(" else if(S.mode!=='fin'){camion(dt)"," // éclairs",""" else if(S.mode==='entree'||S.mode==='sortie')camAnim(dt);
 else if(S.mode==='garage'){pose(0,VI,0);PC.maj(dt,0,S.t)}
 else if(S.mode!=='fin'){const av=[P.x,P.z,P.vx,P.vz,P.a,P.v,P.sante,P.st,P.vl,tor.x,tor.z,K.ax];camion(dt);if(!isFinite(P.x+P.z))console.warn('position perdue apres camion',av.join(' '),P.vx,P.a,S.nv.join())}
 if(!isFinite(P.x+P.z+P.y+P.a)){const b=S.bon||[route(0),0,0];Object.assign(P,{x:b[0],y:b[1],z:b[2],a:isFinite(P.a)?P.a:0,vx:0,vz:0,vy:0,v:0,vl:0,rx:0,rz:0,st:0,lev:0})}
 evMaj(dt);if(S.mode==='jeu')semer();zoneMaj(dt);CG.maj(dt,S.t);if(cat){frontMaj(dt);T.m.visible=T.deb.visible=false;U.tor.value.set(1e5,1e5,300,1)}else{S.cap=mix(S.cap,Math.atan(dR(P.z)),am(1.6,dt));torMaj(dt)}objMaj(dt);CT.pas(dt,P.z,cat===3&&S.ph==='actif'||S.mode==='menu'?P.z:null,b=>{const f=cl(1-Math.abs(b.z-P.z)/90);son.coup(.9*f,70);son.bois(10);sec2=Math.max(sec2,.35*f);for(let i=0;i<8;i++)D.nuage(b.x-b.c*rn(8),b.y+rn(7),b.z+rn(6,-6),rn(12,6),-b.c*rn(8,2),rn(4),rn(3,-3),3,.5);if(S.ph==='actif'&&(b.z-P.z)*S.dir>22&&Math.random()<.10+.04*vio())objet('bloc',b.z+rn(5,-5),b.c*rn(2.6,-.6),20)});
""")
p.c("eT=cat>2?1e9:","-S.niv*.5","eT=cat>2||S.ph==='calme'&&S.mode!=='menu'?4:rn(9,3)").r("-S.niv*.5","-vio()*.5").r("if(S.mode!=='menu'&&cat<3)son.tonnerre","if(S.mode!=='menu'&&cat<3&&S.ph!=='calme')son.tonnerre")
p.r("eclat=rn(1,.5);","eclat=cat>2||S.ph==='calme'&&S.mode!=='menu'?0:rn(1,.5);")
p.r("z:Math.min(d.z,P.z)","z:P.z").r("+.05*S.niv)","+.03*vio())").c(" $('abr');"," son.maj(").r("gaz:K.f?0:1","gaz:K.a||K.b||sv.auto?1:.25").r("jeu:S.mode==='jeu'||S.mode==='intro'?1:0","jeu:S.mode==='jeu'?1:0")
m=T(fn("const camF=V();","// ---------- commandes"));m.r("if(spot){spot.position","if(spot&&(S.mode==='garage'||S.mode==='entree'&&S.tm>2)){const a=loc(9,VI+3);spot.position.set(a[0],CG.y+6.5,a[1]);spot.target.position.set(P.x,CG.y+1.6,P.z);spot.intensity=190*CG.ov}else if(spot){spot.intensity=cat===2?260:90;spot.position").r("if(!cat)T.maj(cam);CT.maj(cam,dt,S.t,P);const f","if(!cat&&T.m.visible)T.maj(cam);CT.maj(cam,dt,S.t,P);const f")
t=T(old[old.index("const maS=()=>"):]);t.r("PC.installe(sv.lv);const av0","PC.installe(sv.eq);CG=camionGarage(scene,PC,D,Q);panneaux();const av0")
t.r("h.position.y=.6;g.add(h);return g};","h.position.y=.6;g.add(h);const r=h.clone();r.material=h.material;r.scale.set(.9,17,1);r.position.y=7;g.add(r);return g};")
t.c("await menu(CATS[sv.cat]","image(.016);","""peindre();if(sv.mo)await modele();{const cs=$('ct'),dep=biome(zone(zc(sv.k)-26));let q=0;for(const c of[0,1,2,3,4].filter(c=>c!==dep).concat(dep)){cs.textContent=`Préparation du monde ${++q} sur 5`;await new Promise(r=>setTimeout(r,30));S.zi=[0,1,4,2,3][c];vol_(S.zi);await theme(c);placer();S.mode='menu';S.hz=1;camP.set(P.x,P.y+2.5,P.z+8);cam.position.copy(camP);cam.lookAt(P.x,P.y+4,P.z-30);chauffe()}}await menu();""")
t.r("window.jeu={C,PC,garage,monter,","window.jeu={C,loc,cot,poC,get pk(){return pk},PC,garage,choixG,CG,entrer,sortir,alerte,finEv,zone,biome,violence,zc,calme,ramasse,placer,").r("get NIV(){return NIV},","")
s=h.x+rd('a_monde.js')+c.x+rd('b_heurts.js')+o.x+rd('c_fins.js')+f.x+rd('d_menus.js')+k.x+rd('e_hud.js')+p.x+m.x+rd('f_fin.js')+t.x
open('/home/claude/tor/src/jeu.js','w').write(s);print('ok',len(s))
