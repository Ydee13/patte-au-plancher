module.exports=async({P,srv,each})=>{const W=ms=>new Promise(r=>setTimeout(r,ms));await each(()=>{window.__slow=0;game.dbg.R.render=()=>{}});
for(const p of P)await p.click('#bnet');await each(()=>document.querySelector('#nq').click());await W(16000);console.log('open',JSON.stringify(srv.val('open')));
console.log('codes',await each(()=>game.net.code+' '+document.querySelector('#nwait').textContent));
for(const p of P)await p.waitForFunction(()=>game.state==='race',null,{timeout:60000});console.log('départ auto ok',JSON.stringify(srv.val('open')));
await each(()=>{setInterval(()=>{const g=game,m=g.me;if(g.state!=='race')return;const j=(m.idx+Math.round(m.v*.55/(g.L/g.N)))%g.N,t=g.T[j],w=Math.atan2(t.x-m.x,t.z-m.z),e=Math.atan2(Math.sin(w-m.a),Math.cos(w-m.a));g.key.l=e>.05?1:0;g.key.r=e<-.05?1:0;if(m.it&&Math.random()<.01)g.use(m)},16);
 window.__j={n:0,b:0,mx:0};let last={};setInterval(()=>{for(const c of game.cars)if(c.net){const q=last[c.slot];if(q&&game.state==='race'){const d=Math.hypot(c.p1.x-q[0],c.p1.y-q[1],c.p1.z-q[2])-c.v*(performance.now()-q[3])/1000;__j.n++;if(Math.abs(d)>1.5){__j.b++}__j.mx=Math.max(__j.mx,Math.abs(d))}last[c.slot]=[c.p1.x,c.p1.y,c.p1.z,performance.now()]}},50)});
const E=[];for(let k=0;k<22;k++){await W(1500);const S=await each(()=>{const g=game,n=Date.now();return{n,c:g.cars.map(c=>[c.slot,c.s,c.o,c.v,c.net])}});for(let s=0;s<6;s++){const own=S.map(q=>q.c.find(c=>c[0]===s)),a=own.findIndex(c=>!c[4]);own.forEach((c,i)=>i!==a&&E.push(Math.abs(c[1]-own[a][1]-(S[i].n-S[a].n)/1000*own[a][3])))}}E.sort((a,b)=>a-b);
console.log('écart m : médiane',E[E.length>>1].toFixed(2),'90%',E[E.length*.9|0].toFixed(2),'max',E.at(-1).toFixed(1),'fps',(await each(()=>game.q[3])).join(),'à-coups',JSON.stringify(await each(()=>__j)));
}
