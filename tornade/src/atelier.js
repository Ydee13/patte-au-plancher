// l'atelier : cale sombre, plateau tournant, voiture au centre
import * as THREE from 'three';
import {W} from './monde.js';
export function atelier(scene,PC,Q){const G=new THREE.Group(),{lot,maille,pneu,hal}=PC,l=lot(),R=11;
 // sol en caillebotis, fosse, poutres, tuyaux, établi
 l.bo('noir',R*2,.1,R*2,0,-.62,0);for(let i=-14;i<=14;i++){l.bo('acier',R*2,.05,.05,0,-.04,i*.74,0,0,0,.004);l.bo('acier',.05,.05,R*2,i*.74,-.04,0,0,0,0,.004)}
 l.to('noir',[[2.9,-.03],[3.05,-.02],[3.05,.03],[2.9,.04]],0,0,0,'y',48);for(let i=0;i<24;i++){const a=i/24*6.283;l.bo(i%2?'jaune':'noir',.74,.03,.16,Math.sin(a)*3.2,.0,Math.cos(a)*3.2,0,a,0,.004)}
 for(const s of[1,-1]){for(let i=-3;i<=3;i++){l.bo('rouille',.34,6.6,.5,s*(R-.5),3.2,i*3.1);l.bo('rouille',.22,.5,3.1,s*(R-.55),1.1+((i+3)%2)*1.9,i*3.1+1.5,0,0,0,.02)}for(let i=0;i<30;i++)l.bo(i%5?'acier':'rouille',.10,6.8,.62,s*(R-.12),3.2,-R+.4+i*.74,0,0,0,.02)}
 for(let i=0;i<30;i++)l.bo(i%4?'acier':'rouille',.62,6.8,.10,-R+.4+i*.74,3.2,-R+.1,0,0,0,.02);for(let i=0;i<30;i++)l.bo('noir',.62,6.8,.10,-R+.4+i*.74,3.2,R-.1,0,0,0,.02);
 for(const[z,y,r]of[[-9.6,4.7,.55],[-9.3,3.4,.38],[-9.8,1.5,.70]]){l.to('rouille',[[r,-R],[r,R]],0,y,z,'x',18);for(let i=-3;i<=3;i++)l.to('acier',[[r+.02,-.14],[r+.09,-.13],[r+.09,.13],[r+.02,.14]],i*3.2+.9,y,z,'x',18)}
 for(let i=-3;i<=3;i++){l.bo('noir',R*2,.42,.26,0,6.3,i*3.1);l.tu('acier',[[-R,5.6,i*3.1],[-R/2,6.2,i*3.1],[0,5.6,i*3.1],[R/2,6.2,i*3.1],[R,5.6,i*3.1]],.06)}
 for(const[x,z,c]of[[6.8,-6.6,'rouille'],[7.7,-5.8,'bleu'],[6.6,-5.3,'rouille'],[-7.4,-6.8,'rouille']]){l.to(c,[[0,0],[.42,0],[.44,.03],[.42,.06],[.42,.50],[.45,.53],[.42,.56],[.42,1.08],[.38,1.1],[0,1.1]],x,0,z,'y',20)}
 l.bo('rouille',4.2,.12,1.2,-6.6,1.05,-7.6);for(const x of[-8.5,-4.7])l.bo('acier',.14,1.05,1.1,x,.5,-7.6);l.bo('rouge',1.0,.5,.6,-7.6,1.4,-7.6,0,.2,0,.03);l.bo('acier',.5,.34,.4,-5.6,1.28,-7.5);for(let i=0;i<4;i++)pneu(l,7.8,.28+i*.0,3.2+i*1.0,.5,.32,.03);for(let i=0;i<4;i++)l.to('gomme',[[.26,-.15],[.5,-.14],[.52,0],[.5,.14],[.26,.15]],-7.8,.16+i*.31,-2.6,'y',22);
 l.bo('jaune',.4,.4,5,-R+1.4,5.7,0);l.tu('noir',[[-4.5,6.2,-3],[-4.4,4.2,-3],[-4.1,3.2,-2.9]],.03);l.to('jaune',[[0,-.2],[.16,-.16],[.16,.22],[.05,.3]],-4.1,3.0,-2.9,'y',14);
 G.add(maille(l,.33));const mur=new THREE.Mesh(new THREE.BoxGeometry(R*2+1,9,R*2+1),W(new THREE.MeshStandardMaterial({color:0x050505,roughness:1,side:THREE.BackSide}),{k:'std'}));mur.position.y=3.2;G.add(mur);
 const n=lot();for(const[x,z]of[[-3.4,-2],[3.4,-2],[0,4]]){n.bo('neon',1.9,.05,.16,x,5.9,z)}G.add(maille(n));for(const[x,y,z,s,c]of[[-3.4,5.8,-2,3.4,[1.3,1.1,.7]],[3.4,5.8,-2,3.4,[1.3,1.1,.7]],[-9.8,3.6,-6,2,[1.6,.35,.1]],[9.6,3.2,-8.6,2,[1.6,.35,.1]]]){const h=new THREE.Sprite(new THREE.SpriteMaterial({map:hal,color:new THREE.Color(...c),blending:THREE.AdditiveBlending,depthWrite:false,transparent:true,opacity:.5,fog:false}));h.position.set(x,y,z);h.scale.setScalar(s);G.add(h)}
 G.traverse(o=>{if(o.isMesh){o.receiveShadow=true;o.castShadow=false}});G.visible=false;scene.add(G);return G}
