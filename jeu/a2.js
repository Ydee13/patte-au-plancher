module.exports=async({p,S,run,go})=>{for(const m of['neige','lagon','canyon','volcan']){await p.evaluate(m=>game.pick(m),m);await p.waitForFunction(m=>!game.busy&&game.save.map==m,m,{timeout:90000});await go();
await run(150);await S(m+'1.png');await run(m=='lagon'?500:760);await S(m+'2.png');await run(500);await S(m+'3.png');await p.evaluate(()=>document.getElementById('menu').click())}
await p.evaluate(()=>{game.pick('neige')});await p.waitForFunction(()=>!game.busy,null,{timeout:90000});await p.evaluate(()=>{game.save.coins=700;game.store();game.shop()});
let i=0;for(const k of['flammes','galaxie','lave','holo','chrome','damier','rayures','or']){await p.evaluate(k=>document.querySelector(`[data-k=${k}]`).click(),k);await S('sk'+i+++'.png')}}
