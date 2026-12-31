const{chromium}=require('/home/claude/t/node_modules/playwright-core');(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-features=WebRtcHideLocalIpsWithMdns','--disable-background-timer-throttling','--disable-renderer-backgrounding','--disable-backgrounding-occluded-windows']});
const mk=async(n,q='')=>{const c=await b.newContext({viewport:{width:560,height:320}});const p=await c.newPage();await p.addInitScript(()=>{window.__peer={host:'127.0.0.1',port:9111,path:'/'}});p.on('pageerror',e=>console.log(n,'ERR',e.message,(e.stack||'').slice(0,300)));p.on('console',m=>m.type()==='error'&&console.log(n,m.text().slice(0,200)));await p.goto('http://localhost:8110/index.html?q=1&x'+q);await p.waitForFunction(()=>window.jeu,null,{timeout:120000});await p.evaluate(()=>{jeu.S.gel=1});return p};
const A=await mk('A'),B=await mk('B');
const pas=async n=>{for(let k=0;k<n;k++){for(const p of[A,B])await p.evaluate(()=>{for(let i=0;i<15;i++)jeu.pas(1/60)});await A.waitForTimeout(45)}};
await A.evaluate(()=>{jeu.sv.ps='Hôte';return jeu.NET.cree()});const code=await A.evaluate(()=>jeu.NET.code);console.log('code',code);await A.evaluate(()=>jeu.lancer());
console.log('mauvais code',await B.evaluate(()=>jeu.NET.rejoint('AAAA')),await B.evaluate(()=>document.getElementById('ami_m').textContent));
console.log('rejoint',await B.evaluate(c=>{jeu.sv.ps='Soeur';jeu.sv.mo=2;return jeu.NET.rejoint(c)},code));await A.waitForTimeout(500);await B.evaluate(()=>jeu.lancer());await pas(20);
const et=p=>p.evaluate(()=>{const J=jeu,a=[...J.NET.L.values()];return JSON.stringify({mode:J.S.mode,moi:[J.P.x|0,J.P.z|0],amis:a.map(q=>[q.f&&q.f.n,q.x|0,q.z|0,q.ok,!!q.m]),cam:J.CG.s|0,E:J.CO.E.filter(e=>!e.mort).map(e=>e.ty+' '+(e.x|0)+','+(e.z|0)+' '+(e.hp|0)),vag:[J.CO.vag().act,J.CO.vag().nv,J.sv.va],fe:J.sv.fe,sante:J.P.sante|0})});
console.log('A',await et(A));console.log('B',await et(B));
await A.evaluate(()=>{jeu.CO.vag().t=0;jeu.sv.va=3});await pas(30);console.log('A',await et(A));console.log('B',await et(B));
// B tire et tue
for(let k=0;k<6;k++){await B.evaluate(()=>{for(const e of jeu.CO.E)if(!e.mort)jeu.CO.degats(e,30,e.x,e.y,e.z)});await pas(3)}console.log('après tirs B : A',await et(A));console.log('B',await et(B));await pas(80);console.log('A',await et(A));console.log('B',await et(B));
// boss demandé par B, mort et réapparition de B
await A.evaluate(()=>{jeu.CO.vag().t=99});await B.evaluate(()=>jeu.CO.appelBoss(1,jeu.P.x+60,jeu.P.z+60));await pas(16);console.log('boss A',await et(A));console.log('boss B',await et(B));
for(const p of[A,B])await p.evaluate(()=>{const P=jeu.P;P.dieu=1;for(const q of['msg'])document.getElementById(q).className=''});
await B.evaluate(()=>{const a=[...jeu.NET.L.values()][0];jeu.P.x=a.x+5;jeu.P.z=a.z-9;jeu.P.a=.1});await pas(4);for(const[p,n]of[[A,'za'],[B,'zb']]){await p.evaluate(()=>{for(let i=0;i<40;i++)jeu.camMaj(1/60);jeu.image(1/60);jeu.hud()});await p.screenshot({path:`out/${n}.png`})}
await B.evaluate(()=>{jeu.P.dieu=0;jeu.P.sante=1;jeu.blesse(90)});await pas(20);console.log('B mort',await et(B));await B.evaluate(()=>jeu.lancer());await pas(6);console.log('B revient',await et(B));console.log('A',await et(A));
await B.evaluate(()=>jeu.NET.quitte());await pas(8);console.log('B parti : A',await et(A));console.log('B seul',await et(B));await b.close()})().catch(e=>{console.log(e);process.exit(1)})
