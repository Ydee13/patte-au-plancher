const THREE=require('three');const M={
neige:[[0,-120],[0,20],[0,170],[45,285],[150,325],[238,262],[232,150],[285,65],[385,75],[430,170],[455,290],[550,330],[625,250],[625,110],[615,-40],[600,-190],[505,-275],[390,-225],[290,-150],[190,-190],[120,-285],[25,-245]],
lagon:[[0,-90],[0,70],[25,210],[125,290],[255,270],[360,205],[480,215],[575,140],[570,5],[470,-60],[320,-65],[170,-75],[85,-155],[100,-270],[30,-345],[-60,-290],[-50,-190]].map(p=>p),
canyon:[[0,-150],[0,0],[0,150],[50,270],[165,300],[245,215],[250,60],[255,-90],[325,-180],[430,-150],[462,-30],[455,110],[520,215],[615,165],[630,0],[615,-170],[540,-300],[390,-350],[220,-335],[75,-285]],
volcan:[[0,-60],[5,90],[95,205],[220,165],[310,35],[405,-95],[525,-130],[610,-30],[570,115],[455,155],[350,62],[245,-60],[140,-185],[35,-190]]};
let svg='';let q=0;
for(const k in M){const c=new THREE.CatmullRomCurve3(M[k].map(p=>new THREE.Vector3(p[0],0,p[1])),true,'centripetal');c.arcLengthDivisions=3000;const L=c.getLength(),N=1200,T=[];for(let i=0;i<N;i++){const p=c.getPointAt(i/N),t=c.getTangentAt(i/N);T.push([p.x,p.z,Math.atan2(t.x,t.z)])}
const K=T.map((t,i)=>{const d=T[(i+6)%N][2]-T[(i-6+N)%N][2];return Math.atan2(Math.sin(d),Math.cos(d))/(12*L/N)});
let r=Math.max(...K.map(Math.abs)),ri=K.findIndex(v=>Math.abs(v)==r),s=1e9,sp;for(let i=0;i<N;i++)for(let j=0;j<N;j+=5){const e=Math.abs(i-j);if(Math.min(e,N-e)>130){const d=Math.hypot(T[i][0]-T[j][0],T[i][1]-T[j][1]);if(d<s){s=d;sp=[(i/N).toFixed(3),(j/N).toFixed(3)]}}}
const st=[];let a=-1;for(let i=0;i<=N;i++){const ok=i<N&&Math.abs(K[i])<.0045;if(ok&&a<0)a=i;if(!ok&&a>=0){if((i-a)*L/N>60)st.push((a/N).toFixed(3)+'+'+((i-a)*L/N|0)+'m');a=-1}}
console.log(k,'L',L|0,'minR',(1/r).toFixed(1),T[ri].slice(0,2).map(v=>v|0),'sep',s|0,sp,'\n  droites',st.join(' '))
svg+=`<g transform="translate(${100+q++*750},400)"><path d="M${T.map(t=>(650-t[0]).toFixed(0)+' '+(-t[1]).toFixed(0)).join('L')}Z" fill="none" stroke="#000" stroke-width="16"/></g>`}
require('fs').writeFileSync('c.svg',`<svg xmlns="http://www.w3.org/2000/svg" width="1500" height="400" viewBox="0 0 3000 800"><rect width="3000" height="800" fill="#fff"/>${svg}</svg>`)
