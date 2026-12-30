const {chromium}=require('playwright-core'),fs=require('fs');(async()=>{
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const c=await b.newContext({viewport:{width:390,height:780},hasTouch:true,isMobile:true});const p=await c.newPage();
p.on('console',m=>['error','warning'].includes(m.type())&&console.log(m.text().slice(0,300)));p.on('pageerror',e=>console.log('ERR',e.message));
await p.route('**/three.min.js',r=>r.fulfill({contentType:'text/javascript',body:fs.readFileSync('node_modules/three/build/three.min.js')}));await p.route('**/fonts.g**',r=>r.abort());
let t0=Date.now();await p.goto('file:///home/claude/rallye/index.html');await p.waitForFunction(()=>window.game,null,{timeout:90000});console.log('load',Date.now()-t0);
await p.waitForTimeout(1500);await p.screenshot({path:'1.png',timeout:90000});
console.log(await p.evaluate(()=>{const g=game;let mk=0,md=1e9;g.T.forEach((t,i)=>{mk=Math.max(mk,Math.abs(t.k));g.T.forEach((u,j)=>{const d=Math.abs(i-j),q=Math.min(d,g.N-d);if(q>120)md=Math.min(md,Math.hypot(t.x-u.x,t.z-u.z))})});return JSON.stringify({L:g.L,minR:1/mk,minSep:md,tris:g.info.render.triangles,calls:g.info.render.calls})}));
await p.tap('#start');await p.waitForFunction(()=>game.state=='race',null,{timeout:120000});
// pilote robot simple avec les mêmes commandes que le joueur
const run=n=>p.evaluate(n=>{const g=game,m=g.me;for(let i=0;i<n&&g.state=='race';i++){const j=(m.idx+Math.round(m.v*.55/(g.L/g.N)))%g.N,t=g.T[j],w=Math.atan2(t.x-m.x,t.z-m.z),e=Math.atan2(Math.sin(w-m.a),Math.cos(w-m.a));g.key.l=e>.05?1:0;g.key.r=e<-.05?1:0;g.key.b=(Math.abs(e)>.42&&m.v>30)?1:0;g.step(1/60)}g.key.l=g.key.r=g.key.b=0;return [g.time.toFixed(1),m.s.toFixed(0),(m.v*3.6).toFixed(0),m.o.toFixed(1),g.order().map(c=>c.n).join()].join(' ')},n);
await run(100);await p.waitForTimeout(600);await p.screenshot({path:'2.png',timeout:90000});
for(let i=0;i<3;i++){console.log(await run(500));await p.waitForTimeout(500);await p.screenshot({path:(3+i)+'.png',timeout:90000})}
await run(1500);console.log(await run(20000));await p.waitForTimeout(6000);await p.screenshot({path:'6.png',timeout:90000});
console.log(await p.evaluate(()=>game.rows.map(r=>r.c.n+' '+r.t.toFixed(1)+' '+r.b.toFixed(1)).join(' | ')));
for(const l of[0,2]){await p.evaluate(l=>game.setLv(l),l);await p.evaluate(()=>game.begin());await p.waitForFunction(()=>game.state=='race',null,{timeout:120000});await run(30000);console.log(l,await p.evaluate(()=>game.rows.map(r=>r.c.n+' '+r.t.toFixed(1)).join(' | ')))}
await p.setViewportSize({width:844,height:390});await p.evaluate(()=>game.begin());await p.waitForFunction(()=>game.state=='race',null,{timeout:120000});await run(700);await p.waitForTimeout(1500);await p.screenshot({path:'7.png',timeout:90000});
await b.close()})()
