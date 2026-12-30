module.exports=async({p,S,run,go})=>{await p.setViewportSize({width:800,height:450});await p.evaluate(()=>{game.setQ(2)});
await p.evaluate(m=>new Promise(r=>game.pick(m,r)),'ruines');await go();
await p.evaluate(()=>{game.freeze=true;document.querySelectorAll('body>*:not(canvas)').forEach(e=>e.style.visibility='hidden')});
console.log(await p.evaluate(()=>JSON.stringify({hz:game.hz.map(h=>[Math.round(h.s),h.o]),mur:game.murs.map(m=>[Math.round(m.s),m.o])})));
const cam=(s,o,h,s2,o2,h2)=>p.evaluate(([s,o,h,s2,o2,h2])=>{const g=game,P=(s,o)=>{const f=s/g.L*g.N,i=Math.floor(f)%g.N,t=g.T[i];return[t.x+Math.cos(t.a)*o,t.z-Math.sin(t.a)*o]};const a=P(s,o),b=P(s2,o2);g.view=[a[0],g.E(...a)+h,a[1],b[0],g.E(...b)+h2,b[1]]},[s,o,h,s2,o2,h2]);
const H=await p.evaluate(()=>{const h=game.hz[0];return[h.s,h.o,h.per,h.ph]});let k=0;
for(const u of[1.2,2.7,3.4,5]){await p.evaluate(([H,u])=>{const t=H[2]*4+u-H[3];game.setTime(t);for(const h of game.hz)h.i;game.step(1/60)},[H,u]);await cam(H[0]-22,0,3,H[0],2,1.5);await p.waitForTimeout(700);await p.evaluate(()=>game.herbe());await p.waitForTimeout(900);await S(`wq${k++}.png`)}
// muret percuté
const M=await p.evaluate(()=>{const g=game,m=g.murs[1],c=g.me;c.s=m.s-14;const f=c.s/g.L*g.N,i=Math.floor(f),t=g.T[i];c.x=t.x+Math.cos(t.a)*m.o;c.z=t.z-Math.sin(t.a)*m.o;c.a=t.a;c.v=40;c.vx=Math.sin(t.a)*40;c.vz=Math.cos(t.a)*40;c.idx=i;c.o=m.o;c.air=0;c.vy=0;c.y=g.E(c.x,c.z);g.cars.forEach(d=>{if(d!==c){d.s-=300}});return[m.s,m.o]});
await cam(M[0]-13,M[1]+5,2.4,M[0]+4,M[1],1);
for(const n of[1,24,14,60]){await p.evaluate(n=>{for(let i=0;i<n;i++)game.step(1/60)},n);await p.waitForTimeout(900);await S(`wq${k++}.png`)}
console.log(await p.evaluate(()=>JSON.stringify([game.me.v,game.me.s,game.murs.map(m=>m.on)])))}
