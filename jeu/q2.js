module.exports=async({p,S,run,go})=>{await go();await p.evaluate(()=>{game.freeze=true});
await p.evaluate(()=>{const g=game,m=g.me;const put=(c,s,l)=>{const j=Math.round(s/g.L*g.N),t=g.T[j];Object.assign(c,{idx:j,a:t.a,x:t.x+Math.cos(t.a)*l,z:t.z-Math.sin(t.a)*l,s,o:l,vx:Math.sin(t.a)*20,vz:Math.cos(t.a)*20,v:20,gy:null,air:0,loop:null,spT:0,inv:0,boost:0,hold:9,avo:l,to:l})};g.put=put;
put(m,419,0);m.it='piege';g.use(m);put(m,424,-3);m.it='piege';g.use(m);put(m,407,0);g.step(1/60);g.step(1/60)});await S('j3.png');
await p.evaluate(()=>{const g=game,m=g.me;g.traps0=0;g.put(m,455,-1.5);m.it='comete';g.use(m);for(let i=0;i<5;i++)g.step(1/60);m.it='turbo'});await S('j4.png')}
