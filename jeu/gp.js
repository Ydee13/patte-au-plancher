module.exports=async({p,S,run,go})=>{await p.setViewportSize({width:960,height:540});await p.waitForFunction(()=>game.gar,null,{timeout:60000});
await p.evaluate(()=>game.setQ(0));await p.evaluate(()=>{window.__v=[];const b=()=>Array.from({length:18},()=>({pressed:false,value:0}));window.__g={id:'DualSense Wireless Controller (STANDARD GAMEPAD Vendor: 054c Product: 0ce6)',index:0,connected:true,mapping:'standard',axes:[0,0,0,0],buttons:b(),vibrationActuator:{playEffect:(t,o)=>{__v.push(o.duration);return Promise.resolve('complete')}}};navigator.getGamepads=()=>[window.__g,null,null,null]});
const tap=async i=>{await p.evaluate(i=>{__g.buttons[i]={pressed:true,value:1}},i);await p.waitForTimeout(350);await p.evaluate(i=>{__g.buttons[i]={pressed:false,value:0}},i);await p.waitForTimeout(350)};
const st=()=>p.evaluate(()=>[document.body.dataset.ui,game.state,document.querySelector('.fo')?.textContent||document.querySelector('.fo')?.getAttribute('aria-label')].join(' / '));
const D={u:12,d:13,l:14,r:15,x:0,o:1,opt:9,R1:5,L1:4};const seq=async q=>{for(const k of q.split(' ')){await tap(D[k]);console.log(k,await st())}};
await seq('u u r l l l x');await S('gp0.png');await seq('x o x');await S('gp1.png');await p.evaluate(()=>game.save.coins=900);await seq('d r d x x R1 r x R1 r r o');await seq('r x');
await p.waitForFunction(()=>game.state=='race',null,{timeout:60000}).catch(()=>{});console.log(await st());
await p.evaluate(()=>{game.freeze=true;for(let i=0;i<90;i++)game.step(1/60);__g.axes[0]=-.5});await p.waitForTimeout(500);
console.log('stick -.5',await p.evaluate(()=>{for(let i=0;i<20;i++)game.step(1/60);return JSON.stringify([game.key,game.me.steer.toFixed(2)])}));
await p.evaluate(()=>{__g.axes[0]=-1;__g.buttons[5]={pressed:true,value:1}});await p.waitForTimeout(500);
console.log('drift',await p.evaluate(()=>{for(let i=0;i<30;i++)game.step(1/60);return JSON.stringify([game.key,game.me.dr,game.me.ch.toFixed(2)])}));
await p.evaluate(()=>{__g.axes[0]=0;__g.buttons[5]={pressed:false,value:0};game.me.it='turbo'});await p.waitForTimeout(600);await S('gp2.png');await tap(4);console.log('objet lancé',await p.evaluate(()=>[game.me.it,game.me.boost>1.5]+' vib '+__v.length));
await tap(9);await seq('d');await S('gp3.png');await seq('o');await p.evaluate(()=>window.__g=null);await p.waitForTimeout(500);console.log('débranchée',await st(),await p.evaluate(()=>!document.querySelector('#pause').hidden))}
