module.exports=async({p,S,run,go})=>{await p.setViewportSize({width:800,height:450});await p.waitForFunction(()=>game.gar,null,{timeout:60000});await S('gx0.png');
await go();await p.evaluate(()=>{game.freeze=true});await run(60);await p.waitForTimeout(1500);await S('gx1.png');
await run(420);await p.waitForTimeout(1500);await S('gx2.png');
let k=0;while(!(await p.evaluate(()=>!!game.me.loop))&&k++<200)await run(6);await run(30);await p.waitForTimeout(1500);await S('gx3.png');
await p.evaluate(()=>{const m=game.me;m.shield=5;m.bub=5;m.boost=2;game.key.l=1});k=0;while((await p.evaluate(()=>game.me.s))<game_s()&&k++<400)await run(10);
function game_s(){return 1655}
await run(12);await p.waitForTimeout(1500);await S('gx4.png');}
