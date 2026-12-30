module.exports=async({p,S,run,go})=>{await p.evaluate(()=>game.pick('lagon'));await p.waitForFunction(()=>!game.busy&&game.save.map=='lagon',null,{timeout:90000});await S('i_home.png');
await p.evaluate(()=>game.shop());await S('i_shop.png');await p.tap('#back');
// départ turbo
await p.evaluate(()=>{game.begin()});await p.waitForFunction(()=>/^1/.test(document.getElementById('msg').textContent),null,{timeout:60000});await p.waitForTimeout(300);await p.evaluate(()=>{game.key.b=1});await p.waitForFunction(()=>game.state=='race',null,{timeout:60000});console.log('depart',await p.evaluate(()=>[document.getElementById('msg').textContent,game.me.boost]));await p.evaluate(()=>{game.key.b=0;game.freeze=true});
console.log(await p.evaluate(()=>{const g=game,m=g.me,o=[];// drift
 const T=g.T;let j=0;for(let i=0;i<g.N;i++)if(i*g.L/g.N<300)j=i;Object.assign(m,{x:T[j].x,z:T[j].z,a:T[j].a,idx:j,s:j*g.L/g.N,o:0,vx:Math.sin(T[j].a)*45,vz:Math.cos(T[j].a)*45,gy:null,air:0,loop:null,spT:0,boost:0});
 g.key.l=T[j+20].k>0?1:0;g.key.r=1-g.key.l;g.key.b=1;for(let i=0;i<110;i++)g.step(1/60);o.push('dr '+m.dr+' ch '+m.ch.toFixed(2)+' v '+(m.v*3.6|0)+' o '+m.o.toFixed(1));return o.join()}));await p.waitForTimeout(500);await S('i_drift.png');
console.log(await p.evaluate(()=>{const g=game,m=g.me,o=[];g.key.b=0;g.step(1/60);o.push('boost '+m.boost.toFixed(2));g.key.l=g.key.r=0;
 const d=g.cars[1],T=g.T;const put=(c,s,l)=>{const j=Math.round((s%g.L)/g.L*g.N)%g.N,t=T[j];Object.assign(c,{idx:j,a:t.a,x:t.x+Math.cos(t.a)*l,z:t.z-Math.sin(t.a)*l,s,o:l,vx:Math.sin(t.a)*40,vz:Math.cos(t.a)*40,gy:null,air:0,loop:null,spT:0,inv:0,sh:0,boost:0,hold:9,avo:l})};
 put(m,900,0);put(d,930,2);m.it='comete';g.use(m);let n=0;while(!(d.spT>0)&&n++<200)g.step(1/60);o.push('comete touche apres '+(n/60).toFixed(2)+'s');
 put(m,960,0);put(d,945,0);d.inv=0;m.it='piege';g.use(m);n=0;while(!(d.spT>0)&&n++<200)g.step(1/60);o.push('piege '+(n/60).toFixed(2)+'s');
 put(m,980,0);m.it='bulle';g.use(m);g.step(1/60);o.push('bulle '+m.sh.toFixed(1));return o.join(' | ')}));await S('i_hit.png');
await p.evaluate(()=>{game.freeze=false;document.getElementById('quit').click()});await (require('./a5.js'))({p,S,run,go})}
