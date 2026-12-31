// ---------- affichage
const seg=$('seg');seg.innerHTML='<i></i>'.repeat(5);const segs=[...seg.children];
// carte GPS : route, camion, danger, pièces, limites de zones
const mc=$('mc'),mx=mc.getContext('2d');function carte(cap){const g=S.carte,T=g?300:120,q=Math.min(2,devicePixelRatio||1);if(mc.width!==T*q)mc.width=mc.height=T*q;const E_=T/2/(g?3600:620),x=mx;x.setTransform(q,0,0,q,0,0);x.clearRect(0,0,T,T);x.save();x.beginPath();x.arc(T/2,T/2,T/2-1,0,6.29);x.fillStyle='rgba(18,12,8,.72)';x.fill();x.clip();x.translate(T/2,T/2);const a=g?0:cap,c=Math.cos(a),s=Math.sin(a),pt=(X,Z)=>{const u=X-P.x,v=Z-P.z;return[-(u*c-v*s)*E_,-(u*s+v*c)*E_]};
 const R_=T/2/E_,z0=P.z-R_,z1=P.z+R_,CO=['#b98a3a','#5c8f9c','#b5482c','#9a8f80','#cfdbe6'];
 for(let i=zone(z0);i<=zone(z1);i++){const za=i*ZL-ZL/2,zb=za+ZL;if(g){const A=pt(P.x,Math.min(zb,z1)),B=pt(P.x,Math.max(za,z0));x.globalAlpha=.30;x.fillStyle=CO[biome(i)];x.fillRect(-T/2,A[1],T,B[1]-A[1]);x.globalAlpha=1}if(za>z0){x.strokeStyle='rgba(255,255,255,.45)';x.setLineDash([4,4]);x.lineWidth=1;x.beginPath();x.moveTo(...pt(P.x-R_*1.5,za));x.lineTo(...pt(P.x+R_*1.5,za));x.stroke();x.setLineDash([])}}
 x.beginPath();const pas=g?120:40;for(let z=Math.floor(z0/pas)*pas;z<=z1+pas;z+=pas){const p=pt(route(z),z);x.lineTo(p[0],p[1])}x.strokeStyle='#f0dcb8';x.lineWidth=g?2.5:3.5;x.stroke();
 const point=(X,Z,co,r,bo)=>{let[u,v]=pt(X,Z);const l=Math.hypot(u,v),m=T/2-r-3;if(l>m){if(!bo)return;u*=m/l;v*=m/l}x.beginPath();x.arc(u,v,r,0,6.29);x.fillStyle=co;x.fill();if(bo){x.lineWidth=2;x.strokeStyle='#17110b';x.stroke()}};
 if(!g)for(const o of objs)if(o.k==='piece'&&!o.pris)point(o.x,o.z,'#fff',2.4,0);
 if(S.ph==='actif'||S.ph==='alerte'){const l=cat?S.G:Math.hypot(tor.x-P.x,tor.z-P.z),X=cat?P.x-S.dir*Math.sin(S.cap)*l:tor.x,Z=cat?P.z-S.dir*Math.cos(S.cap)*l:tor.z;point(X,Z,'#ff3b24',g?6:8+Math.sin(S.t*8)*1.5,1)}
 if(g)for(let k=kc(z0)-1;k<=kc(z1)+1;k++){const z=zc(k);if(z>z0&&z<z1)point(route(z),z,'#f2a33a',5,1)}else point(CG.x,CG.z,'#f2a33a',6.5,1);
 const d=g?-(P.a):-(P.a-cap);x.rotate(d);x.beginPath();x.moveTo(0,-8);x.lineTo(5.5,6);x.lineTo(0,3);x.lineTo(-5.5,6);x.closePath();x.fillStyle='#fff';x.fill();x.rotate(-d);
 if(g){x.textAlign='center';x.fillStyle='#fff';x.font='800 13px "Inter Tight",sans-serif';for(let i=zone(z0);i<=zone(z1);i++){const y=pt(P.x,cl(i*ZL,z0+R_*.24,z1-R_*.24))[1];const w=Math.abs(y)<16?y+30:y;x.fillText(NOM[biome(i)],-72,w-3);x.font='500 12px "Inter Tight",sans-serif';x.fillText('danger '+violence(i),-72,w+11);x.font='800 13px "Inter Tight",sans-serif'}}
 x.restore();x.beginPath();x.arc(T/2,T/2,T/2-1.5,0,6.29);x.lineWidth=2;x.strokeStyle='rgba(240,220,184,.75)';x.stroke()}
const plan=()=>{S.carte=S.carte?0:1;$('mc').classList.toggle('gr',!!S.carte)};
function hud(){const v=viole(),e=vio();$('kw').textContent=NOM[cat];segs.forEach((s,i)=>s.className=i<v?(v>3?'r':v>1?'o':'b'):'');$('ef').textContent=sv.fe+' ferraille';
 const cv_=Math.atan2(camL.x-camP.x,camL.z-camP.z),act=S.ph==='actif'||S.ph==='alerte';
 carte(cv_);$('cd').textContent=Math.round(Math.hypot(CG.x-P.x,CG.z-P.z))+' m';
 let an=0,l=0;if(act){if(!cat){l=Math.hypot(tor.x-P.x,tor.z-P.z)-tor.w;an=Math.atan2(tor.x-P.x,tor.z-P.z)}else{l=S.G;an=S.cap+(S.dir>0?Math.PI:0)}
  const f=1+.07*S.es,w=!cat?Math.round((150+e*78)*f)+' km/h':cat===1?Math.round((14+e*4.5)*f)+' m de haut':cat===2?Math.round((420+e*165)*f)+' °C':cat===3?'magnitude '+(6.4+e*.7+S.es*.1).toFixed(1).replace('.',','):Math.round((160+e*52)*f)+' km/h';
  const A=S.ph==='alerte';$('at').textContent=A?'Alerte '+DAN[cat]:DAN[cat][0].toUpperCase()+DAN[cat].slice(1)+(S.ev?' · force '+(S.ev+1):'');$('as').textContent=A?`${w} · arrive dans ${Math.ceil(S.te)} s`:`${w} · à ${Math.max(0,Math.round(l))} m · tiens ${Math.ceil(S.te)} s`;$('ab').style.width=cl(A?S.te/S.TE:1-S.te/S.TE)*100+'%';$('al').className='on'+(A?' ale':'')}
 an-=cv_;
 $('km').textContent=Math.round(Math.abs(P.v)*3.6);$('sa').style.width=P.sante+'%';$('sa').className=P.sante<35?'r':'';$('bo').style.width=P.boost+'%';
 const der=act&&S.hz>.3&&Math.cos(an)<.2&&l<330&&!K.v&&Q>1;$('mir').hidden=!der;S.mir=der;const pr=!!pres();if($('cg').hidden===pr)$('cg').hidden=!pr}
// ---------- boucle
