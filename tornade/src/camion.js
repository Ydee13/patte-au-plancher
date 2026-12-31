// Le grand camion-garage : semi-remorque dont le flanc s'ouvre, avec une rampe à l'arrière
import * as THREE from 'three';
import {W,H,R,dR} from './monde.js';
import {surRoute} from './decor.js';
export function camionGarage(scene,PC,D,Q){
 const G=new THREE.Group(),{lot,maille,pneu,mt,hal}=PC,l=lot(),YS=1.25,LG=6.5,LA=2.25,HT=4.1;
 // plancher, châssis, parois
 l.bo('acier',LA*2,.20,LG*2,0,YS-.10,0);for(const s of[1,-1]){l.bo('noir',.16,.30,LG*2-.6,s*.62,YS-.34,0);l.bo('rouge',.10,.12,LG*2,s*(LA-.02),YS-.12,0)}
 l.bo('blanc',.12,HT,LG*2,-LA,YS+HT/2,0);l.bo('blanc',LA*2,HT,.12,0,YS+HT/2,LG);l.bo('blanc',LA*2+.12,.14,LG*2+.1,0,YS+HT+.05,0);for(let i=0;i<14;i++)l.bo('alu',.05,HT-.1,.07,-LA-.07,YS+HT/2,-LG+.45+i*.94,0,0,0,.01);
 for(const s of[1,-1])for(const y of[YS+.02,YS+HT])l.bo('alu',.13,.16,LG*2+.12,s*LA,y,0);for(const s of[1,-1])l.bo('alu',.16,HT,.16,s*LA,YS+HT/2,-LG);l.bo('alu',LA*2,.18,.16,0,YS+HT,-LG);
 // intérieur : atelier
 l.bo('acier',.05,HT-.3,LG*2-.4,-LA+.10,YS+HT/2,0);for(let i=0;i<13;i++)l.bo('noir',LA*2-.3,.012,.05,0,YS+.006,-LG+.5+i*1,0,0,0,.004);l.bo('jaune',.07,.014,LG*2-1,1.55,YS+.008,0,0,0,0,.004);l.bo('jaune',.07,.014,LG*2-1,-1.45,YS+.008,0,0,0,0,.004);
 for(const y of[1.55,2.25,2.95])l.bo('alu',.42,.05,4.6,-LA+.36,YS+y,2.6);for(const z of[.4,4.8])l.bo('alu',.40,2.6,.05,-LA+.36,YS+1.7,z);const cc=['rouge','bleu','jaune','noir','cuivre'];for(let i=0;i<15;i++){const y=[1.55,2.25,2.95][i%3],z=.75+(i*.93)%3.9,k=cc[i%5];i%2?l.bo(k,.26,.24+.06*(i%4),.34,-LA+.36,YS+y+.16,z):l.to(k==='jaune'?'alu':k,[[0,0],[.12,0],[.12,.30],[.05,.34],[0,.34]],-LA+.36,YS+y+.03,z,'y',16)}
 l.bo('rouge',.55,.95,1.5,-LA+.42,YS+.50,-2.4,0,0,0,.04);for(let i=0;i<4;i++)l.bo('chrome',.02,.03,1.1,-LA+.71,YS+.24+i*.21,-2.4);l.bo('acier',.6,.05,1.6,-LA+.42,YS+1.0,-2.4);l.bo('noir',.05,1.1,1.9,-LA+.15,YS+1.85,-2.4);for(let i=0;i<9;i++)l.bo(i%3?'chrome':'rouge',.03,.30+.10*(i%4),.055,-LA+.20,YS+1.9-(i%2)*.08,-3.15+i*.19,0,0,0,.01);
 for(let i=0;i<3;i++)pneu(l,-LA+.45,YS+.36,-4.6-i*.0+i*.0,.36,.24,.02);for(let i=0;i<3;i++)l.to('gomme',[[.20,-.11],[.36,-.10],[.38,0],[.36,.10],[.20,.11]],-LA+.55,YS+.13+i*.24,-5.6,'y',28);
 l.tu('noir',[[-1.6,YS+HT-.1,5.6],[-1.5,YS+3.0,5.7],[-1.3,YS+2.3,5.6]],.02);l.to('jaune',[[0,-.1],[.09,-.08],[.09,.14],[.03,.18]],-1.3,YS+2.2,5.6,'y',14);
 for(const z of[-4.6,-1.5,1.6,4.7])for(const x of[-1.2,.9])l.bo('noir',.20,.06,1.5,x,YS+HT-.06,z);
 // roues de la remorque et du tracteur
 const ess=[];for(const z of[-4.9,-3.7,7.5,8.75,11.9]){const q=lot();for(const s of[1,-1])if(z<0)for(const x of[LA-.25,LA-.62])pneu(q,s*x,0,0,.55,.30,.018,'alu');else if(z<10)for(const x of[1.02,1.36])pneu(q,s*x,0,0,.55,.30,.018,'alu');else pneu(q,s*1.18,0,0,.55,.32,.018,'chrome');const g=maille(q,.3);g.position.set(0,.55,z);G.add(g);ess.push(g)}
 for(const s of[1,-1]){l.bo('noir',.05,.5,.7,s*(LA-.4),.55,-5.8);
  for(const z of[-4.3])l.bo('noir',.8,.05,2.9,s*(LA-.45),1.16,z)}
 // tracteur à long nez
 l.bo('noir',1.0,.26,6.4,0,.82,9.6);l.bo('rouge',2.36,2.35,2.0,0,2.25,8.55,0,0,0,.14);l.bo('rouge',2.30,.85,2.2,0,3.65,8.40,.07,0,0,.22);l.bo('rouge',1.72,1.18,2.7,0,1.80,10.85,.035,0,0,.20);l.bo('noir',2.06,.72,.05,0,2.86,9.56,-.10);for(const s of[1,-1]){l.bo('noir',.04,.70,.95,s*1.18,2.80,8.95);l.bo('rouge',.62,.42,1.7,s*1.10,1.22,11.75,.06,0,0,.16);l.bo('chrome',.10,.36,.24,s*1.52,2.75,9.55);l.tu('chrome',[[s*1.2,2.6,9.35],[s*1.5,2.6,9.5]],.018);l.to('chrome',[[.085,.9],[.085,4.5],[.10,4.52]],s*1.30,0,7.35,'y',18);l.to('acier',[[.13,1.7],[.135,1.72],[.135,3.2],[.13,3.22]],s*1.30,0,7.35,'y',18);l.to('chrome',[[0,.62],[.26,.60],[.29,.52],[.29,-.52],[.26,-.60],[0,-.62]],s*1.18,.92,10.05,'z',26);l.to('lampe',[[0,.05],[.14,.02],[.15,0]],s*.98,1.52,12.63,'z',18);l.to('chrome',[[.15,0],[.19,.03],[.19,-.12]],s*.98,1.52,12.61,'z',18)}
 l.bo('chrome',1.30,1.05,.07,0,1.78,12.22);for(let i=0;i<8;i++)l.bo('noir',.05,.90,.03,-.49+i*.14,1.78,12.26);l.bo('chrome',2.55,.42,.18,0,.82,12.72,0,0,0,.05);for(let i=0;i<5;i++)l.bo('lampe',.16,.06,.05,-.8+i*.4,4.13,9.35);l.to('noir',[[0,0],[.45,0],[.45,.08],[0,.10]],0,1.02,7.9,'y',24);
 G.add(maille(l,.21));
 // néons intérieurs
 {const n=lot();for(const z of[-4.6,-1.5,1.6,4.7])for(const x of[-1.2,.9])n.bo('neon',.12,.03,1.35,x,YS+HT-.10,z);for(const z of[-LG+.2])n.bo('neon',LA*2-.6,.04,.05,0,YS+HT-.16,z);G.add(maille(n))}
 // rampe
 {const r=lot();for(const s of[1,-1])r.bo('acier',1.25,.10,5.35,s*.98,0,-2.62);for(let i=0;i<13;i++)r.bo('jaune',3.1,.03,.05,0,.06,-.3-i*.4,0,0,0,.006);const m=maille(r);m.position.set(0,YS-.04,-LG);m.rotation.x=-.232;G.add(m)}
 // flanc mobile, côté route
 const F=new THREE.Group();F.position.set(LA,YS+HT,0);{const f=lot();f.bo('blanc',.10,HT-.06,LG*2-.2,0,-HT/2,0);for(let i=0;i<13;i++)f.bo('alu',.05,HT-.3,.06,-.06,-HT/2,-LG+.7+i*.97,0,0,0,.01);f.bo('rouge',.02,.34,LG*2-.2,.055,-HT+.42,0,0,0,0,.004);F.add(maille(f,.17));
  const c=document.createElement('canvas');c.width=1024;c.height=256;const x=c.getContext('2d');x.fillStyle='#1a1410';x.font='800 190px "Inter Tight",sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('GARAGE',512,136);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;const p=new THREE.Mesh(new THREE.PlaneGeometry(8.4,2.1),W(new THREE.MeshStandardMaterial({map:t,transparent:true,roughness:.8,polygonOffset:true,polygonOffsetFactor:-2}),{k:'std'}));p.rotation.y=Math.PI/2;p.position.set(.062,-1.75,0);F.add(p);
  for(const z of[-5.6,5.6]){const v=lot();v.to('chrome',[[.03,0],[.03,1.7]],0,0,0,'y',10);F.add((()=>{const g=maille(v);g.position.set(-.1,-1.9,z);g.rotation.z=.25;return g})())}}G.add(F);
 // gyrophares visibles de loin
 const gy=[];for(const[x,y,z]of[[LA-.2,YS+HT+.45,-LG+.2],[-LA+.2,YS+HT+.45,-LG+.2],[0,4.55,8.6]]){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:hal,color:new THREE.Color(2.4,1.0,.15),blending:THREE.AdditiveBlending,depthWrite:false,transparent:true,fog:false}));s.position.set(x,y,z);s.scale.setScalar(2.1);G.add(s);gy.push(s)}
 const re=new THREE.Sprite(new THREE.SpriteMaterial({map:hal,color:new THREE.Color(1.5,1.15,.75),blending:THREE.AdditiveBlending,depthWrite:false,transparent:true,opacity:.5,fog:false}));re.position.set(0,YS+2.2,-LG+.6);re.scale.set(4.2,4.4,1);G.add(re);
 G.traverse(o=>{if(o.isMesh){o.castShadow=Q>1;o.receiveShadow=true}});G.visible=false;scene.add(G);
 const o={G,k:null,x:0,y:0,z:0,a:0,ov:0,murs:[[0,0,LA+.1,LG+.1],[0,10,1.35,2.9]],
  v:11,vx:0,vz:0,dir:1,
  // il roule sur la route, un peu décalé, et ralentit quand on le suit de près
  poser(z,c,U){o.dir=c;o.s=z;o.v=11;o.place();G.visible=true;U.pads.value[2].z=U.pads.value[3].z=0;o.ouvre(0)},
  place(){const[x,zz]=surRoute(o.s,-(o.d||4.6)*o.dir);o.x=x;o.z=zz;o.a=Math.atan(dR(o.s))+(o.dir>0?0:Math.PI);const sn=Math.sin(o.a),cs=Math.cos(o.a);let y=-9;for(const v of[-11,-5,0,6,12])y=Math.max(y,H(x+sn*v,zz+cs*v));o.y=y+.06;G.position.set(x,o.y+Math.sin(o.s*1.7)*.018,zz);G.rotation.y=o.a;G.rotation.z=Math.sin(o.s*.9)*.004},
  roule(dt,vc){o.v+=Math.max(-5,Math.min(3,(vc-o.v)*1.2))*dt;const x=o.x,z=o.z;o.s+=o.dir*o.v*dt*Math.cos(Math.atan(dR(o.s)));o.place();if(dt>0){o.vx=(o.x-x)/dt;o.vz=(o.z-z)/dt}for(const g of ess)g.rotation.x+=o.v*dt/.55},
  ouvre(u){o.ov=u;const q=u*u*(3-2*u);F.rotation.z=q*1.72},
  maj(dt,t){gy.forEach((s,i)=>s.material.opacity=.25+.75*Math.pow(Math.max(0,Math.sin(t*5+i*2.1)),4));re.material.opacity=o.cache?0:.42*(1-o.ov)}};
 return o}
