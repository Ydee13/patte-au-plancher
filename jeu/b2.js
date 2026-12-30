module.exports=async({p,S,run,go})=>{
await S('h.png');await p.evaluate(()=>{game.save.coins=320;game.store()});await p.tap('#toshop');await p.waitForTimeout(500);await p.evaluate(()=>document.querySelector('[data-k=flammes]').click());await p.waitForTimeout(500);await p.tap('#buy');await S('b.png');
console.log(await p.evaluate(()=>JSON.stringify([game.save,localStorage.getItem('rallye-save')])));await p.tap('#back');
await go();await run(400);
console.log(await p.evaluate(()=>{const g=game,m=g.me,out=[];const t=k=>{const d=g.cars[0];const T=g.T[m.idx],c=Math.cos(T.a),s=Math.sin(T.a);
 m.o=0;m.x=T.x;m.z=T.z;m.a=T.a;m.vx=s*45;m.vz=Math.cos(T.a)*45;m.wz=0;d.s=m.s;d.idx=m.idx;d.a=T.a;const o=2.6;d.x=T.x+c*o;d.z=T.z-s*o;d.vx=m.vx;d.vz=m.vz;d.o=o;d.hold=9;d.avo=2;d.to=2;d.wz=0;
 const w=k?d:m,sg=k?-1:1;w.vx+=c*7*sg;w.vz-=s*7*sg;const a0=[m.o,d.o];for(let i=0;i<25;i++)g.step(1/60);return (k?'IA->moi':'moi->IA')+' moi '+a0[0].toFixed(1)+'>'+m.o.toFixed(1)+' IA '+a0[1].toFixed(1)+'>'+d.o.toFixed(1)};return [t(0),t(1)].join(' | ')}));
await p.setViewportSize({width:844,height:390});await p.evaluate(()=>document.getElementById('quit').click());await S('l1.png');await p.tap('#toshop');await S('l2.png');await p.tap('#back');await go();await run(60);await p.waitForTimeout(1500);await S('l3.png');console.log(await run(30000));await p.waitForTimeout(4000);await S('l4.png');await p.setViewportSize({width:390,height:780});await S('e.png')}
