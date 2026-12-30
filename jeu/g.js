const {chromium}=require('playwright-core'),fs=require('fs');(async()=>{
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const c=await b.newContext({viewport:{width:390,height:780},deviceScaleFactor:+(process.env.D||1.5),hasTouch:true,isMobile:true});const p=await c.newPage();
p.on('console',m=>['error','warning'].includes(m.type())&&!/Driver|deprec|ERR_FAILED/.test(m.text())&&console.log(m.text().slice(0,1200)));p.on('pageerror',e=>console.log('ERR',e.message,e.stack.slice(0,300)));
await p.route('**/three.min.js',r=>r.fulfill({contentType:'text/javascript',body:fs.readFileSync('node_modules/three/build/three.min.js')}));await p.route('**/fonts.g**',r=>r.abort());
await p.goto('http://localhost:8099/index.html');await p.waitForFunction(()=>window.game&&!game.busy,null,{timeout:200000});
const S=async f=>{await p.waitForTimeout(900);await p.screenshot({path:f,timeout:200000})};
const run=n=>p.evaluate(n=>{const g=game,m=g.me;let jit=0,cnt=0,pa=g.cars.map(c=>[c.a,0]);for(let i=0;i<n&&g.state=='race';i++){const j=(m.idx+Math.round(m.v*.55/(g.L/g.N)))%g.N,t=g.T[j],w=Math.atan2(t.x-m.x,t.z-m.z),e=Math.atan2(Math.sin(w-m.a),Math.cos(w-m.a));g.key.l=e>.05?1:0;g.key.r=e<-.05?1:0;g.key.b=(Math.abs(e)>.42&&m.v>30)?1:0;g.step(1/60);g.cars.forEach((c,k)=>{if(c===m)return;const d=Math.atan2(Math.sin(c.a-pa[k][0]),Math.cos(c.a-pa[k][0]));if(d*pa[k][1]<0&&Math.abs(d)>.002)jit++;cnt++;pa[k]=[c.a,d]})}g.key.l=g.key.r=g.key.b=0;return [g.time.toFixed(1),m.s.toFixed(0),(m.v*3.6).toFixed(0),g.order().map(c=>c.n).join(),'coins',g.got,'jit',(jit/cnt*60).toFixed(2)+'/s'].join(' ')},n);
const go=async()=>{await p.evaluate(()=>game.begin());await p.waitForFunction(()=>game.state=='race',null,{timeout:120000})};
await require('./'+process.argv[2])({p,S,run,go});await b.close()})().catch(e=>{console.log(e.message);process.exit(1)})
