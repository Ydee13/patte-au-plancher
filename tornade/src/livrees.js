// peintures de course inventées : bandes, numéros, fausses marques. Un dessin de flanc + un dessin de toit.
import * as THREE from 'three';
export const LIVR=[['Aucune',0],['Bandes',0],['Rallye',6],['Chantier',8],['Éclair',10],['Mâchoire',14],['Damier',12],['Camouflage',12]];
const W=1024,H=512,HV=256;
export function livree(k,num,c1='#f3ead8',c2='#17120e',c3='#1f5fa8'){const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');const Z=z=>(z+2.4)/4.8*W,Y=y=>HV-(y-.25)/1.35*HV;
 const poly=(co,...p)=>{x.fillStyle=co;x.beginPath();p.forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));x.fill()},sale=()=>{x.globalCompositeOperation='destination-out';for(let i=0;i<420;i++){x.globalAlpha=.25+Math.random()*.7;const r=Math.random()**3*16+1;x.fillRect(Math.random()*W,Math.random()*H,r*(1+Math.random()*2),r)}x.globalAlpha=1;x.globalCompositeOperation='source-over'};
 const T=(s,X,YY,h,co,al='center')=>{x.font=`400 ${h}px "Saira Stencil One",sans-serif`;x.fillStyle=co;x.textAlign=al;x.textBaseline='middle';x.fillText(s,X,YY)},rond=(X,YY,r)=>{x.fillStyle=c1;x.beginPath();x.arc(X,YY,r,0,7);x.fill();x.lineWidth=5;x.strokeStyle=c2;x.stroke();T(num,X,YY+4,r*1.22,c2)};
 const t0=HV; // moitié basse : vue de dessus, axe du véhicule en largeur
 const TX=v=>t0+(v+.9)/1.8*HV;
 if(k===1){x.fillStyle=c1;x.fillRect(0,TX(-.36),W,HV*.13);x.fillRect(0,TX(.13),W,HV*.13);x.fillRect(0,Y(.66),W,16);x.fillRect(0,Y(.56),W,7)}
 if(k===2){const S=[c1,c3,'#c8231a'];for(let i=0;i<3;i++){poly(S[i],[Z(-2.4)+i*70,0],[Z(-2.0)+i*70,0],[Z(-.3)+i*70,HV],[Z(-.75)+i*70,HV]);poly(S[i],[Z(.9)+i*62,t0],[Z(1.2)+i*62,t0],[Z(.6)+i*62,H],[Z(.3)+i*62,H]);poly(S[i],[Z(-2.4),t0+20+i*28],[Z(-1),t0+20+i*28],[Z(-1),t0+44+i*28],[Z(-2.4),t0+44+i*28])}x.fillStyle=c1;x.fillRect(Z(.2),Y(.60),W,30)}
 if(k===3)for(let i=-6;i<18;i++){poly(c2,[i*88,HV],[i*88+44,HV],[i*88+130,Y(.80)],[i*88+86,Y(.80)]);if(i>9)poly(c2,[i*88,H],[i*88+44,H],[i*88+200,t0],[i*88+156,t0])}
 if(k===4){poly(c1,[0,Y(.86)],[Z(-.5),Y(.72)],[Z(-.7),Y(.52)],[Z(.9),Y(.74)],[Z(.6),Y(.50)],[W,Y(.70)],[W,Y(.60)],[Z(.2),Y(.38)],[Z(.5),Y(.60)],[Z(-1.1),Y(.40)],[Z(-.9),Y(.60)],[0,Y(.68)]);poly(c1,[Z(2.4),TX(-.12)],[Z(1.1),TX(-.3)],[Z(1.2),TX(-.02)],[Z(0),TX(-.22)],[Z(1.05),TX(.28)],[Z(.95),TX(.06)],[Z(2.4),TX(.14)])}
 if(k===5){const X0=Z(1.0);x.fillStyle='#7c120c';x.fillRect(X0,Y(.70),W-X0,HV*.24);for(let i=0;i<9;i++){const a=X0+i*36;poly(c1,[a,Y(.71)],[a+34,Y(.71)],[a+17,Y(.71)+34]);poly(c1,[a,Y(.71)+HV*.24+4],[a+34,Y(.71)+HV*.24+4],[a+17,Y(.71)+HV*.24-28])}for(const v of[-.5,.5]){poly(c1,[Z(1.35),TX(v-.2)],[Z(1.95),TX(v-.05)],[Z(1.9),TX(v+.18)],[Z(1.4),TX(v+.12)]);x.fillStyle=c2;x.beginPath();x.arc(Z(1.72),TX(v+.03),11,0,7);x.fill()}}
 if(k===6){for(let i=0;i<32;i++)for(let j=0;j<3;j++)if((i+j)%2){x.fillStyle=c1;x.fillRect(i*32,Y(.66)+j*22,32,22)}for(let i=0;i<8;i++)for(let j=0;j<8;j++)if((i+j)%2){x.fillStyle=c1;x.fillRect(Z(-.05)-i*32,t0+j*32,32,32)}}
 if(k===7)for(let i=0;i<70;i++){x.fillStyle=[c2,'#5a4a2c','#8a7a52'][i%3];x.beginPath();const a=Math.random()*W,b=Math.random()*H;for(let j=0;j<9;j++){const r=26+Math.random()*50,q=j/9*6.283;x.lineTo(a+Math.cos(q)*r*1.6,b+Math.sin(q)*r*.7)}x.fill()}
 if(k&&k!==7){rond(Z(-.18),Y(.66),46);rond(Z(k===2?1.55:1.45),t0+HV/2,40);const m=['HUILE NOIRE','GASOIL 13','TÔLE & FILS','BOULON','PISTON CLUB'];T(m[(k+ +num)%5],Z(-1.55),Y(.48),30,c2);T(m[(k*2+ +num)%5],Z(1.0),Y(.44),24,c2)}
 if(k)sale();const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;return t}
