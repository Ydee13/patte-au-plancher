module.exports=async({P,srv,each})=>{const W=ms=>new Promise(r=>setTimeout(r,ms));await each(()=>window.__slow=60);
await P[0].click('#bnet');await P[0].click('#nc');await P[0].waitForFunction(()=>game.net&&game.net.in);const code=await P[0].evaluate(()=>game.net.code);
for(const p of P.slice(1)){await p.click('#bnet');await p.fill('#nin',code);await p.press('#nin','Enter');await p.waitForFunction(()=>game.net&&game.net.in)}await W(500);await P[0].click('#ngo');
for(let i=0;i<8;i++){await W(1500);console.log(JSON.stringify(await each(()=>[game.state,game.net&&game.net.rid,game.net&&game.net.go&&game.net.go-Date.now(),game.net.R.m,game.save.map,game.busy,game.time])))}console.log(JSON.stringify(srv.val('rooms/'+code+'/r')))}
