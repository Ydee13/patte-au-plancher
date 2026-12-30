// versions allégées des décors pour téléphone : mêmes sommets, moins de triangles
import fs from 'fs';import vm from 'vm';import {MeshoptSimplifier as S} from 'meshoptimizer';await S.ready;
const R='/home/claude/rallye/',c={};vm.createContext(c);for(const f of['world','kit','pieges','blocs','flore','cartes'])vm.runInContext(fs.readFileSync(R+f+'.js','utf8'),c);
const W=vm.runInContext('WLD',c),F=vm.runInContext('FLO',c),b=(s,T)=>new T(new Uint8Array(Buffer.from(s,'base64')).buffer),out={W:{},F:{}};let A=0,B=0;
const go=(o,k,fl)=>{const p16=b(o.p,Int16Array),n=b(o.n,Int8Array),ix=b(o.i,Uint16Array),m=p16.length/3,P=new Float32Array(m*3).map((_,i)=>p16[i]*o.s/32767),T=ix.length/3;if(T<(fl?500:600))return;
 const q=fl?b(o.c,Uint8Array):b(o.q,Uint8Array),st=fl?4:6,at=new Float32Array(m*7);for(let i=0;i<m;i++){for(let j=0;j<3;j++)at[i*7+j]=n[i*3+j]/127,at[i*7+3+j]=q[i*st+j]/255;at[i*7+6]=q[i*st+(fl?3:5)]/255}
 const I=new Uint32Array(ix),r=fl?.55:T>6000?.30:T>2500?.38:.5,[J,e]=S.simplifyWithAttributes(I,P,3,at,7,[.35,.35,.35,.7,.7,.7,2],null,Math.floor(T*r)*3,fl?.06:.02,[]);
 if(J.length>ix.length*.85)return;A+=T;B+=J.length/3;console.log(k,T,'->',J.length/3,e.toFixed(4));out[fl?'F':'W'][k]=Buffer.from(new Uint16Array(J).buffer).toString('base64')};
for(const k in W)if(!/_f$|^h_|^b_|^m_|^g_/.test(k))go(W[k],k);for(const k in F)go(F[k],k,1);
fs.writeFileSync(R+'leger.js','{const L='+JSON.stringify(out)+';for(const k in L.W)if(WLD[k])WLD[k].l=L.W[k];for(const k in L.F)if(FLO[k])FLO[k].l=L.F[k]}');console.log(A,B,fs.statSync(R+'leger.js').size)
