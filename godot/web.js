const {chromium}=require('/home/claude/t/node_modules/playwright-core');(async()=>{
const [w,h]=(process.argv[2]||'844x390').split('x').map(Number);const touch=w<900;
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const c=await b.newContext({viewport:{width:w,height:h},deviceScaleFactor:1,hasTouch:touch,isMobile:touch});const p=await c.newPage();
p.on('console',m=>{const t=m.text();if(!/Driver|GL Driver/.test(t))console.log(m.type(),t.slice(0,300))});p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('http://localhost:8098/');const t0=Date.now();await p.waitForTimeout(+process.argv[3]||35000);await p.screenshot({path:'w1.png',timeout:60000});console.log('menu',Date.now()-t0);
if(touch)await p.touchscreen.tap(w/2,h*(w>h?.88:.93));else await p.mouse.click(w/2,h*.88);
const cd=await c.newCDPSession(p);await p.waitForTimeout(24000);await p.screenshot({path:'w2.png',timeout:60000});
if(touch){await cd.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:w*.25,y:h*.7,id:1}]});await cd.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:w*.33,y:h*.7,id:1}]});await p.waitForTimeout(16000);await p.screenshot({path:'w3.png',timeout:60000})}await b.close()})().catch(e=>{console.log(e.message);process.exit(1)})
