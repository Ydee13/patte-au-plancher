// commandes : tactile, clavier, manette ; puis tous les mondes en combat
module.exports=async({p,av,S})=>{const st=()=>p.evaluate(()=>{const k=jeu.K;return JSON.stringify({a:k.a,f:k.f,b:k.b,m:k.m,t1:k.t1,t2:k.t2,g:k.g,d:k.d,v:k.v,ax:+(k.ax||0).toFixed(2),mode:jeu.S.mode,src:jeu.S.src,vit:+jeu.P.v.toFixed(1)})});
await p.evaluate(()=>{jeu.S.gel=0;return jeu.lancer()});await p.waitForTimeout(1500);console.log('repos',await st());
for(const k of['z','w','ArrowUp','s','q','d',' ','Shift','c','x','v']){await p.keyboard.down(k);await p.waitForTimeout(250);console.log('touche',JSON.stringify(k),await st());await p.keyboard.up(k);await p.waitForTimeout(120)}
console.log('tout lâché',await st());
await p.evaluate(()=>{const b=Array.from({length:17},()=>({pressed:false,value:0}));window.__g={index:0,id:'DualSense',connected:true,mapping:'standard',axes:[0,0,0,0],buttons:b};navigator.getGamepads=()=>[__g]});
for(const[i,n]of[[7,'R2'],[6,'L2'],[5,'R1'],[4,'L1'],[0,'croix'],[1,'rond'],[3,'triangle']]){await p.evaluate(i=>{__g.buttons[i]={pressed:true,value:1}},i);await p.waitForTimeout(300);console.log('manette',n,await st());await p.evaluate(i=>{__g.buttons[i]={pressed:false,value:0}},i);await p.waitForTimeout(150)}
await p.evaluate(()=>{__g.axes[0]=.9});await p.waitForTimeout(300);console.log('stick droite',await st());await p.evaluate(()=>{__g.axes[0]=0});await p.waitForTimeout(200);console.log('fin',await st())}
