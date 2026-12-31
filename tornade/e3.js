module.exports=async({p,av,S})=>{const n0=+(process.env.N||0);for(let n=n0;n<(+process.env.M||n0+1);n++){await p.evaluate(n=>{jeu.lancer(n);window.LOG=[];window.piste=()=>{const j=jeu,P=j.P;const Rr=z=>26*Math.sin(z*.0061)+38*Math.sin(z*.0019+.4)-14.8;const LA=16+P.v*.25;let x=Rr(P.z+LA);
  // évite les obstacles et ramasse
  for(const o of j.objs()){const dz=o.z-P.z;if(dz>4&&dz<45&&o.y<8&&!o.pris){const d=o.x-Rr(o.z);if(o.k==='jerry'){x+=d*.8;break}else{x+=d>0?-2.2:2.2;break}}}
  const w=Math.atan2(x-P.x,LA),e=Math.atan2(Math.sin(w-P.a),Math.cos(w-P.a));j.K.ax=j.S.mode==='jeu'?Math.max(-1,Math.min(1,-e*3)):0;
  const dt=j.tor.z-P.z,dx=Math.abs(j.tor.x-Rr(j.tor.z));j.K.f=j.tor.ph==='coupe'&&dt>0&&dt<110&&dx<j.tor.w*4+30?1:0;j.K.b=!j.K.f&&dt<0&&dt>-95?1:0}},n);
 let r;for(let i=0;i<60;i++){r=await p.evaluate(()=>{const j=jeu;for(let i=0;i<240&&j.S.mode!=='fin';i++){piste();j.pas(1/60);const l=j.tor.ph+':'+j.S.mode;if(LOG[LOG.length-1]!==l)LOG.push(l)}return[j.S.mode,Math.round(j.P.z),Math.round(j.P.sante),Math.round(j.S.t),j.tor.ph,Math.round(Math.hypot(j.tor.x-j.P.x,j.tor.z-j.P.z)),Math.round(j.P.v),j.S.j]});if(process.env.VV)console.log(r.join(' '));if(r[0]==='fin')break}console.log('niveau',n+1,r.join(' '),await p.evaluate(()=>LOG.join(' > ')))
 }}
