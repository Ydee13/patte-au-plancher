// captures pour les magasins : MODE=nom, W,H en points, D=densité
module.exports=async({p,run,go})=>{const[W,H]=process.env.T.split('x').map(Number),O=process.env.O;await p.setViewportSize({width:W,height:H});await p.evaluate(()=>{game.setQ(3);game.save.cup={patte:0,nuit:1};document.head.insertAdjacentHTML('beforeend','<style>#bnet,#acct,#fs{display:none!important}</style>')});
const m=process.env.MP,n=(process.env.N||'60').split(',').map(Number);await p.evaluate(m=>new Promise(r=>game.pick(m,r)),m);
if(process.env.V)await p.evaluate(v=>{const[a,b,c]=v.split(',');game.save.ownG=[...game.VEH,...game.WHE,...game.GLI].map(x=>x.id);game.save.veh=a;game.save.wh=b;game.save.gl=c;game.outfit()},process.env.V);
const S=async f=>{await p.waitForTimeout(1200);await p.screenshot({path:f,timeout:100000})};
if(process.env.E==='home')return S(O+'.png');if(process.env.E==='shop'){await p.evaluate(()=>{game.save.coins=1840;document.getElementById('toshop').click()});await p.waitForTimeout(1500);return S(O+'.png')}if(process.env.E==='cups'){await p.evaluate(()=>document.getElementById('bcup').click());return S(O+'.png')}
await go();let k=0;for(const q of n){await run(q);await S(O+k+++'.png')}}
