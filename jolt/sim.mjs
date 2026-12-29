import init from 'jolt-physics/wasm-compat';import fs from 'fs';
const J=await init();const st=new J.JoltSettings();const NL=2;const of=new J.ObjectLayerPairFilterTable(NL);of.EnableCollision(0,1);of.EnableCollision(1,1);const bp=new J.BroadPhaseLayerInterfaceTable(NL,2);bp.MapObjectToBroadPhaseLayer(0,new J.BroadPhaseLayer(0));bp.MapObjectToBroadPhaseLayer(1,new J.BroadPhaseLayer(1));
st.mObjectLayerPairFilter=of;st.mBroadPhaseLayerInterface=bp;st.mObjectVsBroadPhaseLayerFilter=new J.ObjectVsBroadPhaseLayerFilterTable(bp,2,of,NL);const jo=new J.JoltInterface(st),ps=jo.GetPhysicsSystem(),bi=ps.GetBodyInterface();
const box=(hx,hy,hz,x,y,z,ry,dyn)=>{const s=new J.BoxShape(new J.Vec3(hx,hy,hz),.03),c=new J.BodyCreationSettings(s,new J.RVec3(x,y,z),new J.Quat(0,Math.sin(ry/2),0,Math.cos(ry/2)),dyn?J.EMotionType_Dynamic:J.EMotionType_Static,dyn?1:0);c.mFriction=.7;c.mRestitution=.12;const b=bi.CreateBody(c);bi.AddBody(b.GetID(),dyn?J.EActivation_DontActivate:J.EActivation_DontActivate);return b};
box(40,1,40,0,-1,0,0,false);
// tour : 9 assises de 6 blocs, en quinconce ; route vers +x
const B=[],D=[];const n=6,H=9,R=1.05,h=.42;for(let k=0;k<H;k++)for(let i=0;i<n;i++){const a=(i+(k%2)/2)/n*Math.PI*2,hz=.52,hx=.30;D.push([hx,h,hz]);B.push(box(hx-.004,h-.004,hz-.02,Math.cos(a)*R,h+k*2*h,Math.sin(a)*R,-a,true))}
// créneaux
for(let i=0;i<4;i++){const a=(i+.5)/4*Math.PI*2;D.push([.28,.34,.42]);B.push(box(.276,.336,.4,Math.cos(a)*R,H*2*h+.34,Math.sin(a)*R,-a,true))}
const fr=[];const rec=()=>fr.push(B.map(b=>{const p=b.GetPosition(),q=b.GetRotation();return[p.GetX(),p.GetY(),p.GetZ(),q.GetX(),q.GetY(),q.GetZ(),q.GetW()]}));rec();
B.forEach((b,i)=>{const y=D[i],k=Math.floor(i/n);if(i>=n){bi.ActivateBody(b.GetID());const u=Math.min(1,k/H);bi.SetLinearVelocity(b.GetID(),new J.Vec3(1.2+8.6*u*u,.6*u,(Math.sin(i*7.1))*1.1*u));bi.SetAngularVelocity(b.GetID(),new J.Vec3(0,Math.sin(i*3.3)*.8,-1.2*u))}});
for(let f=1;f<=75;f++){for(let s=0;s<2;s++)jo.Step(1/60,2);rec()}
let mx=0,mn=1e9;fr.at(-1).forEach(p=>{mx=Math.max(mx,p[0]);mn=Math.min(mn,p[0])});console.log('blocs',B.length,'images',fr.length,'x final',mn.toFixed(1),mx.toFixed(1));
const N=B.length,P=new Int16Array(fr.length*N*3),Q=new Int8Array(fr.length*N*4);fr.forEach((f,a)=>f.forEach((p,i)=>{for(let k=0;k<3;k++)P[(a*N+i)*3+k]=Math.round(p[k]*1000);for(let k=0;k<4;k++)Q[(a*N+i)*4+k]=Math.round(p[3+k]*127)}));
const b64=a=>Buffer.from(a.buffer).toString('base64');fs.writeFileSync('tour.json',JSON.stringify({n:N,f:fr.length,p:b64(P),q:b64(Q),d:D.map(d=>d.map(v=>+(v*2).toFixed(2)))}));console.log(fs.statSync('tour.json').size>>10,'Ko');for(const t of[10,20,30,45,75]){const xs=fr[t].map(p=>p[0]).sort((a,b)=>a-b);console.log(t,xs[27].toFixed(1),xs.at(-1).toFixed(1),Math.max(...fr[t].map(p=>p[1])).toFixed(1))}
process.exit(0)
