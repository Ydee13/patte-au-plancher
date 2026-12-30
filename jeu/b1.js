module.exports=async({p,S,run,go})=>{for(const m of['neige','lagon','canyon','volcan']){await p.evaluate(m=>game.pick(m),m);await p.waitForFunction(m=>!game.busy&&game.save.map==m,m,{timeout:90000});await go();await run(170);await p.addStyleTag({content:'#hud,#ki,#pad,#tools,#msg{visibility:hidden}'});await p.waitForTimeout(700);await p.screenshot({path:'th_'+m+'.png',clip:{x:0,y:262,width:390,height:238},timeout:90000});
if(m=='volcan'){await run(420);await S('v2.png')}
await p.evaluate(()=>document.getElementById('menu').click())}}
