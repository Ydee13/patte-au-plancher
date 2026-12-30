import re
s=open('p45_avant_p2p.js').read().replace("netOK=!!window.__fake||","netOK=!!(window.__fake||window.__peer)||")
i=s.index('/* salon */');j=s.index("drawAcc();if(netOK)setTimeout");A,B,C=s[:i],s[i:j],s[j:]
B=re.sub(r'\bdb\.','nd.',B).replace('user.uid','uid$()')
def r(a,b,n=1):
    global B;assert B.count(a)==n,(B.count(a),a);B=B.replace(a,b)
r("const P$=()=>","const nd=window.__fake?window.__fake.db:p2pDB(),uid$=()=>nd.p2p?GID:user.uid,play$=()=>netOK&&(nd.p2p||user);\nconst P$=()=>")
r("({n:myName(),","({n:pseu$(),")
r("function openNet(){nMsg('');dlg('online');if(!netOK)return drawNet();loadFB()","const pseu$=()=>nick(save.nick||(user?myName():'Joueur'));\nfunction openNet(){nMsg('');dlg('online');if(document.activeElement!==$('npn'))$('npn').value=save.nick||(user?myName():'');if(!netOK)return drawNet();if(nd.p2p){drawNet();if(join$){const c=join$;join$='';joinRoom(c)}return}loadFB()")
r("on=netOK&&user,","on=play$(),");r("!netOK||!!user;","!netOK||!!on;")
r("const nFail=e=>{const p=/permission|denied/i.test(String(e&&(e.code||e.message)));if(net){const k=net;net=null;k.off.forEach(f=>f())}nMsg(p?'Le jeu en ligne n’est pas encore ouvert sur le serveur.':'Le serveur ne répond pas. Réessaie.',true);drawNet()};",
"""const nFail=e=>{const q=String(e&&(e.code||e.message)),p=/permission|denied/i.test(q);if(net){const k=net;net=null;if(k.off)k.off.forEach(f=>f());if(state!=='home'&&k.rid){for(const n in k.lab)k.lab[n].remove();for(const c of cars){c.net=0;c.bot=0;c.nb=null;c.loop=null}$('again').textContent='Rejouer';$('redo').hidden=false;say('Connexion perdue','tu finis avec les robots',1800)}}if(nd.p2p)nd.close();nMsg(p?'Le jeu en ligne n’est pas encore ouvert sur le serveur.':q==='perdu'?'La connexion avec les autres joueurs s’est coupée.':q==='plein'?'Ce salon est complet.':'La connexion n’a pas marché. Vérifie ton internet et réessaie.',true);drawNet()};""")
r("const tmo=p=>","const tmo=p=>nd.p2p?p:")
r("function enter(code,j){net=","function enter(code,j){if(nd.p2p)nd.onFail(m=>{if(net===k)nFail(Error(m))});net=")
r("async function makeRoom(pub){if(net)return;nMsg('Création du salon…');const c=code$(),j=nd.now();","async function makeRoom(pub,cc){if(net||wt$)return;wt$=1;nMsg('Création du salon…');const c=cc||code$(),j=nd.now();")
r("nd.set('open/'+c,{n:1,t:nd.now()}).catch(()=>{})}catch(e){nFail(e)}}","nd.set('open/'+c,{n:1,t:nd.now()}).catch(()=>{})}catch(e){net=null;if(cc&&e&&e.message==='pris')return'pris';nFail(e)}finally{wt$=0}}")
r("async function joinRoom(c){","let wt$=0;async function joinRoom(c){if(wt$)return;wt$=1;try{return await join2$(c)}finally{wt$=0;if(!net&&nd.p2p)nd.close()}}\nasync function join2$(c){")
r("async function quick(){nMsg('On cherche une partie…');try{","""async function quick(){if(net||wt$)return;nMsg('On cherche une partie…');if(nd.p2p){for(const c of RAP){if(await makeRoom(true,c)!=='pris')return;if(net||$('online').hidden)return;wt$=1;try{nMsg('On cherche une partie…');const r=await nd.get('rooms/'+c),l=r?Object.values(r.p):[];if(!r||!r.o.pub||l.length>=6||l.some(q=>!q.l)){nd.close();continue}}catch(e){nd.close();return nFail(e)}finally{wt$=0}
  wt$=1;try{const j=nd.now();net={j};const me$=mine$();net=null;await nd.set('rooms/'+c+'/p/'+uid$(),me$);enter(c,j);net.in=1;nMsg('');return}finally{wt$=0}}return makeRoom(true)}try{""")
r("cast();lk='';drawNet()}\n// partie","cast();lk='';if(nd.p2p)nd.close();drawNet()}\n// partie")
r("function merge$(){const k=net;if(","function merge$(){const k=net;if(nd.p2p||")
r("$('nq').onclick=quick;","$('npn').onchange=()=>{save.nick=$('npn').value.trim()?nick($('npn').value):'';$('npn').value=save.nick;store()};$('nq').onclick=quick;")
r("else{await navigator.clipboard","else{await navigator.clipboard")
C=C.replace("if(join$)openNet();else loadFB()","if(join$)openNet();loadFB()")
A=A.replace("if(!u&&net)leave();","if(!u&&net&&!nd.p2p)leave();")
open('p45.js','w').write(A+B+C)
h=open('head_avant_p2p.html').read()
a='<div id="nmenu" hidden>';assert a in h
h=h.replace(a,a+'<label>Ton pseudo<input id="npn" maxlength="14" autocomplete="off" spellcheck="false" placeholder="Joueur"></label>')
open('head.html','w').write(h)
a=open('asm.py').read()
if "f('p44.js')" not in a:a=a.replace("f('p45.js')","f('p44.js')+f('p45.js')")
open('asm.py','w').write(a)
