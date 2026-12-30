const THREE=require('three');const M={
lagon:[[0,-60],[0,80],[35,200],[130,265],[235,225],[300,125],[400,80],[510,95],[580,0],[545,-120],[430,-180],[320,-140],[228,-115],[165,-190],[85,-215],[15,-160]],
canyon:[[0,-60],[0,100],[-15,240],[60,340],[175,325],[235,220],[335,170],[450,215],[545,130],[510,5],[390,-35],[310,-125],[365,-240],[290,-335],[150,-320],[40,-230]],
volcan:[[0,-60],[0,110],[55,220],[165,235],[245,145],[345,85],[460,125],[565,40],[545,-100],[430,-155],[310,-130],[215,-215],[105,-285],[20,-200]]};
for(const k in M){const c=new THREE.CatmullRomCurve3(M[k].map(p=>new THREE.Vector3(p[0],0,p[1])),true,'centripetal');c.arcLengthDivisions=3000;const L=c.getLength(),N=1200,T=[];for(let i=0;i<N;i++){const p=c.getPointAt(i/N),t=c.getTangentAt(i/N);T.push([p.x,p.z,Math.atan2(t.x,t.z)])}
let r=1e9,ri,s=1e9;for(let i=0;i<N;i++){const d=T[(i+6)%N][2]-T[(i-6+N)%N][2],w=Math.abs(Math.atan2(Math.sin(d),Math.cos(d)))/(12*L/N);if(1/w<r){r=1/w;ri=T[i].map(v=>v|0)}for(let j=0;j<N;j+=5){const q=Math.abs(i-j);if(Math.min(q,N-q)>130)s=Math.min(s,Math.hypot(T[i][0]-T[j][0],T[i][1]-T[j][1]))}}console.log(k,L|0,r.toFixed(1),ri,s|0)}
