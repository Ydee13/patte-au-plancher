module.exports=async({p,S,run,go})=>{await p.route('**/tx/*',r=>r.abort());await p.reload();await p.waitForFunction(()=>window.game&&!game.busy,null,{timeout:90000});await S('fb.png')}
