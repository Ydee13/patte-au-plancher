const {chromium}=require('playwright-core'),fs=require('fs');(async()=>{
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-renderer-backgrounding','--disable-background-timer-throttling','--disable-backgrounding-occluded-windows']});
const srv=require('./fakesrv.js')(),N=+(process.env.N||3),P=[];
for(let i=0;i<N;i++){const c=await b.newContext({viewport:{width:240,height:200}}),p=await c.newPage();P.push(p);p.on('pageerror',e=>console.log('ERR',i,e.message,e.stack.slice(0,250)));
 await p.route('**/three.min.js',r=>r.fulfill({contentType:'text/javascript',body:fs.readFileSync('node_modules/three/build/three.min.js')}));await p.route('**/fonts.g**',r=>r.abort());
 await srv.join(p,'uid'+i,['Léo','Sam<b>','Nina','Max'][i]);await p.addInitScript(()=>localStorage.setItem('rallye-save',JSON.stringify({q:0,lv:1,chr:3,coins:100})));
 await p.goto('http://localhost:8099/index.html',{timeout:120000,waitUntil:'commit'});await p.waitForFunction(()=>window.game&&!game.busy&&game.user,null,{timeout:150000});await p.evaluate(()=>{game.setQ(0);const r=window.requestAnimationFrame;let n=0;window.requestAnimationFrame=f=>setTimeout(()=>r(f),window.__slow||0);window.__slow=700})}
const each=f=>Promise.all(P.map(p=>p.evaluate(f)));
await require('./'+process.argv[2])({P,srv,each,b});console.log('refus',JSON.stringify(srv.st.deny),'écritures',srv.st.w,'octets',srv.st.bytes);await b.close()})().catch(e=>{console.log('KO',e.message.slice(0,600));process.exit(1)})
