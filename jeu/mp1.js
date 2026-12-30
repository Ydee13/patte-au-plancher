module.exports=async({P,srv,each})=>{const W=ms=>new Promise(r=>setTimeout(r,ms));
await each(()=>window.__slow=60);await P[0].click('#bnet');await P[0].click('#nc');await P[0].waitForFunction(()=>game.net&&game.net.in);const code=await P[0].evaluate(()=>game.net.code);
for(const p of P.slice(1)){await p.click('#bnet');await p.fill('#nin',code.toLowerCase());await p.press('#nin','Enter');await p.waitForFunction(()=>game.net&&game.net.in)}await W(700);
console.log('salon',code,await P[1].evaluate(()=>document.querySelector('#nlist').innerText.replace(/\n/g,' | ')+' // '+document.querySelector('#nwait').textContent));
await P[0].click('#nmap [data-m=lagon]');await W(1500);await each(()=>new Promise(r=>{const w=setInterval(()=>{if(!game.busy){clearInterval(w);r()}},100)}));console.log('maps',await each(()=>game.save.map));
await P[0].setViewportSize({width:390,height:780});await P[0].screenshot({path:'mpl.png'});await P[0].setViewportSize({width:240,height:200});
await P[0].click('#ngo');for(const p of P)await p.waitForFunction(()=>game.state==='race',null,{timeout:60000});
console.log('grille',await each(()=>game.cars.map(c=>c.slot+c.n+(c.net?'*':'')).sort().join(' ')));
await each(()=>{setInterval(()=>{const g=game,m=g.me;if(g.state!=='race')return;const j=(m.idx+Math.round(m.v*.55/(g.L/g.N)))%g.N,t=g.T[j],w=Math.atan2(t.x-m.x,t.z-m.z),e=Math.atan2(Math.sin(w-m.a),Math.cos(w-m.a));g.key.l=e>.05?1:0;g.key.r=e<-.05?1:0},30)});
const snap=()=>each(()=>{const g=game;return{t:g.time,c:g.cars.map(c=>[c.slot,c.s,c.o,c.v,c.net])}});
for(let k=0;k<5;k++){await W(6000);const S=await snap();let o=[];for(let s=0;s<6;s++){const own=S.map(q=>q.c.find(c=>c[0]===s));const a=own.findIndex(c=>!c[4]);o.push(s+':'+own.map((c,i)=>i===a?'M':((c[1]-own[a][1])-(S[i].t-S[a].t)*own[a][3]).toFixed(1)+'/'+(c[2]-own[a][2]).toFixed(1)).join(' '))}console.log('t',S.map(q=>q.t.toFixed(1)).join(),'écart s/o',o.join('  '))}
console.log('fps',(await each(()=>game.q[3])).join());
await P[1].evaluate(()=>{game.me.it='comete';game.use(game.me);});await W(300);console.log('objet vu',srv.val('rooms/'+code+'/e'));
await P[0].setViewportSize({width:640,height:400});await W(1500);await P[0].screenshot({path:'mp0.png'});
srv.drop('uid0');await P[0].close();P.shift();await W(4000);const S=await snap();console.log('chef parti, restants',Object.keys(srv.val('rooms/'+code+'/p')),'robots chez',JSON.stringify(S.map(q=>q.c.filter(c=>!c[4]).length)));
await each(()=>{const g=game;for(const c of g.cars)if(!c.net&&!c.loop){c.s+=g.L*2.75}});let k=0;while((await each(()=>game.state)).some(s=>s!=='end')&&k++<60)await W(1000);await W(3000);console.log('fin',await each(()=>document.querySelector('#tb').innerText.replace(/\s+/g,' ')));
for(const p of P)await p.evaluate(()=>document.querySelector('#again').click());await W(1500);console.log('retour',await each(()=>game.state+' '+!document.querySelector('#online').hidden+' '+document.querySelector('#nlist').innerText.replace(/\n/g,' | ')+document.querySelector('#nwait').textContent));
const h=await each(()=>!document.querySelector('#ngo').hidden);await P[h.indexOf(true)].click('#ngo');for(const p of P)await p.waitForFunction(()=>game.state==='race',null,{timeout:40000});console.log('revanche ok');
for(const p of P){await p.evaluate(()=>game.leave());await W(300)}await W(500);console.log('reste',JSON.stringify(srv.val('rooms')),JSON.stringify(srv.val('open')),'comptes',Object.keys(srv.val('carts')||{}).length)}
