let sec2=0;const vib=n=>C.vib(n);
// une pièce trouvée est montée tout de suite et gardée à vie ; en double, elle devient de la ferraille
function ramasse(k,t){son.bip(420);son.coup(.45,420);vib(30);sec2=Math.max(sec2,.18);P.sante=Math.min(100,P.sante+12);S.gain.push(PIECES[k].t[t]);
 if(t>sv.lv[k]){sv.lv[k]=t;sv.eq[k]=t;S.nv[k]=t;PC.installe(S.nv);for(let q=0;q<8;q++)D.nuage(P.x+rn(1.2,-1.2)+P.vx*.1,P.y+rn(1.9,.5),P.z+rn(1.8,-1.8)+P.vz*.1,1.0,P.vx*.8+rn(2,-2),rn(3,1),P.vz*.8+rn(2,-2),.7,.4);dire(PIECES[k].t[t],PIECES[k].e+' · gardé à vie',2)}
 else{const n=t*2;sv.fe+=n;dire('+'+n+' ferraille',PIECES[k].t[t]+' en double',1.4)}setTimeout(garde,0)}
// la caméra ne rentre pas dans les murs
function mure(x,z){const B=(bx,bz,a,w,l)=>{const c=Math.cos(a),s=Math.sin(a),dx=x-bx,dz=z-bz;return Math.abs(dx*c-dz*s)<w+.5&&Math.abs(dx*s+dz*c)<l+.5};if(cat===3){for(const o of CT.ep.proche(x,z))if(B(o.x,o.z,0,o.w/2,o.l/2))return 1;for(const b of CT.vi.B)if(b.n&&b.y>-3&&B(b.x,b.z,b.ry,b.w/2,b.l/2))return 1}if(!cat)for(const g of D.granges)if(!g.etat&&g.im.visible&&B(g.x,g.z,0,6.5,8.8))return 1;return B(CG.x,CG.z,CG.a,2.3,6.6)}
// ---------- collisions avec le décor : arbres, immeubles, granges, camion
function heurts(){const sn=Math.sin(P.a),cs=Math.cos(P.a);let nx=0,nz=0,ch=0;const rond=(x,z,r)=>{for(const f of[1.35,-1.35]){const dx=P.x+sn*f-x,dz=P.z+cs*f-z,l=Math.hypot(dx,dz),m=r+.92;if(l<m&&l>.001){const q=m-l;P.x+=dx/l*q;P.z+=dz/l*q;nx+=dx/l;nz+=dz/l;ch=1}}};
 const boite=(x,z,a,w,l)=>{if(Math.abs(P.x-x)+Math.abs(P.z-z)>w+l+6)return;const c=Math.cos(a),s=Math.sin(a);for(const f of[1.35,0,-1.35]){const dx=P.x+sn*f-x,dz=P.z+cs*f-z,u=dx*c-dz*s,v=dx*s+dz*c,pu=w+.95-Math.abs(u),pv=l+.95-Math.abs(v);if(pu>0&&pv>0){let mu=0,mv=0;if(pu<pv)mu=Math.sign(u)*pu;else mv=Math.sign(v)*pv;const ax=mu*c+mv*s,az=-mu*s+mv*c,q=Math.hypot(ax,az)+1e-5;P.x+=ax;P.z+=az;nx+=ax/q;nz+=az/q;ch=1}}};
 if(cat!==0)for(const t of CT.fo.T)if(t&&t[2]&&Math.abs(t[0]-P.x)<5&&Math.abs(t[1]-P.z)<5)rond(t[0],t[1],t[2]*.8);
 for(const o of CT.ep.proche(P.x,P.z)){if(cat===3)boite(o.x,o.z,0,o.w/2,o.l/2);else rond(o.x,o.z,.38*o.s)}
 if(cat===3)for(const b of CT.vi.B)if(b.n&&b.y>-3)boite(b.x+(b.t>1?-b.c*1.5:0),b.z,b.ry,b.w/2+(b.t>1?1.4:0),b.l/2);
 if(cat===0)for(const g of D.granges)if(!g.etat&&g.im.visible)boite(g.x,g.z,0,7,8);
 {const c=Math.cos(CG.a),s=Math.sin(CG.a);for(const[u,v,w,l]of CG.murs)boite(CG.x+u*c+v*s,CG.z-u*s+v*c,CG.a,w,l)}
 if(ch){const l=Math.hypot(nx,nz)+1e-5;nx/=l;nz/=l;const vn=P.vx*nx+P.vz*nz;if(vn<0){P.vx-=nx*vn*1.15;P.vz-=nz*vn*1.15;const f=-vn;if(f>4&&P.inv<0){P.sante-=Math.min(26,f*.9)*[1,.82,.66,.50][S.nv[3]];P.inv=.5;son.coup(cl(f/20),140);sec2=Math.max(sec2,cl(f/28)*.5);vib(50)}}}}
