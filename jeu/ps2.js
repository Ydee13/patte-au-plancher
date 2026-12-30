module.exports=async({p,S})=>{await p.setViewportSize({width:844,height:390});await p.evaluate(()=>document.getElementById('set').click());await p.waitForTimeout(300);await S('psb.png')}
