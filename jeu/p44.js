/* ---------- Joueurs reliés entre eux ----------
   Aucune base de données : le premier du salon tient le salon, les autres se branchent sur lui (WebRTC, PeerJS sert
   seulement à les présenter). S'il s'en va, le suivant reprend le salon. Mêmes fonctions que realDB. */
const RAP=['RAP01','RAP02','RAP03','RAP04','RAP05','RAP06'],GID=Array.from(crypto.getRandomValues(new Uint8Array(16)),v=>'abcdefghijkmnpqrstuvwxyz23456789'[v&31]||'z').join('');
const p2pDB=()=>{let X=null,ls=[],lk$=[],off=0;const PID=(c,e)=>'patte-au-plancher-v1-'+c+(e?'-'+e:''),cp=v=>v==null?null:JSON.parse(JSON.stringify(v)),now=()=>Date.now()+off,wait=ms=>new Promise(r=>setTimeout(r,ms));
 let lib=null;const load=()=>lib||(lib=new Promise((ok,no)=>{if(window.Peer)return ok();const s=document.createElement('script');s.src='peer.js?1';s.onload=ok;s.onerror=()=>{lib=null;no(Error('peer'))};document.head.append(s)}));
 // ouvre une ligne ; avec un nom, dit « pris » si quelqu'un l'a déjà
 const line=id=>load().then(()=>new Promise((ok,no)=>{const o={debug:0,...(window.__peer||{})},p=id?new Peer(id,o):new Peer(o),t=setTimeout(()=>{p.destroy();no(Error('ligne'))},9000);p.on('open',()=>{clearTimeout(t);ok(p)});p.on('error',e=>{if(p.open)return;clearTimeout(t);p.destroy();no(e.type==='unavailable-id'?Error('pris'):e)});p.on('disconnected',()=>{if(!p.destroyed)setTimeout(()=>{if(!p.destroyed&&p.disconnected)try{p.reconnect()}catch(e){}},1500)})}));
 const at$=(o,k)=>{for(const q of k){if(o==null||typeof o!=='object')return null;o=Object.prototype.hasOwnProperty.call(o,q)?o[q]:null}return o??null};
 const S$=(v,n)=>String(v??'').slice(0,n),N$=v=>isFinite(+v)?+v:0,UID=/^[a-zA-Z0-9]{8,40}$/;
 // on ne garde que ce qu'on attend, à la bonne taille
 const clean=(a,v)=>{if(v===null)return null;if(a==='p')return typeof v==='object'?{n:S$(v.n,14),c:clamp(floor(N$(v.c)),0,CHR.length-1),v:S$(v.v,14),w:S$(v.w,14),g:S$(v.g,14),l:v.l?1:0,j:N$(v.j)}:undefined;if(a==='o')return typeof v==='object'?{m:S$(v.m,12),lv:clamp(floor(N$(v.lv)),0,2),pub:!!v.pub}:undefined;if(a==='s')return S$(v,900);if(a==='e')return S$(v,120);
  if(a==='r'&&typeof v==='object'){const g=[0,1,2,3,4,5].map(i=>{const q=(v.g||{})[i]||{};return{i:S$(q.i,40),c:clamp(floor(N$(q.c)),0,CHR.length-1)}});return{id:S$(v.id,5),go:N$(v.go),g}}};
 const state$=s=>{const o={t:N$(s&&s.t),h:S$(s&&s.h,40),ep:clamp(floor(N$(s&&s.ep)),0,99),o:clean('o',(s&&s.o)||{}),r:s&&s.r?clean('r',s.r):null,p:{},s:{}};for(const u of Object.keys((s&&s.p)||{}).slice(0,6))if(UID.test(u))o.p[u]=clean('p',s.p[u]||{});return o};
 const tell=k=>{const a=k[0];for(const l of ls.slice())if(l.x===X&&l.k[0]===a){if(l.c){if(k[1])l.f(k[1],cp(a==='e'?k.v:X.S[a][k[1]]))}else l.f(cp(X.S[a]))}};
 // change l'état du salon ici
 const put=(k,v)=>{const S=X.S,a=k[0];if(a==='o'||a==='r'){if(v!==null)S[a]=v;else if(a==='r')S.r=null}else if(a==='e'){if(v===null)return;const q=[a,k[1]];q.v=v;return tell(q)}else if(k[1]){if(v===null)delete S[a][k[1]];else S[a][k[1]]=v;if(a==='s'&&v===null)return}tell(k)};
 const boss=()=>{const l=Object.entries(X.S.p).filter(q=>q[1].l).sort((a,b)=>a[1].j-b[1].j||(a[0]<b[0]?-1:1))[0];return l&&l[0]};
 const push$=(c,m)=>{if(c&&c.open&&!(m.k[0]==='s'&&c.dataChannel&&c.dataChannel.bufferedAmount>4e4))try{c.send(m)}catch(e){}};
 const all=(m,but)=>{for(const c of X.C.values())if(c!==but)push$(c,m)};
 const op=(k,v)=>{if(!X)return;put(k,v);const m={k,v};if(X.host)all(m);else push$(X.up,m)};
 // ---- celui qui tient le salon
 const drop=(x,c)=>{if(X!==x||x.C.get(c.u)!==c)return;x.C.delete(c.u);try{c.close()}catch(e){}for(const a of['p','s']){put([a,c.u],null);all({k:[a,c.u],v:null})}};
 const serve=(x,p)=>{x.host=1;x.peer=p;x.up=null;x.S.h=GID;p.on('connection',c=>{c.seen=Date.now();c.on('data',d=>{if(X!==x||!d||typeof d!=='object')return;c.seen=Date.now();
   if(d.q==='salut'){if(!UID.test(d.u)||d.u===GID)return c.close();const o=x.C.get(d.u);if(o&&o!==c&&o.open&&Date.now()-o.seen<3500)return c.close();if(x.C.size>9)return c.close();if(o&&o!==c)try{o.close()}catch(e){}c.u=d.u;x.C.set(d.u,c);const{s,...S}=x.S;return c.send({q:'salon',S,n:now()})}
   if(d.q==='top')return c.open&&c.send({q:'top',a:d.a,n:now()});if(!c.u||x.C.get(c.u)!==c||!Array.isArray(d.k))return;if(d.q==='ciao')return drop(x,c);
   const[a,u]=d.k.map(q=>S$(q,40)),v=clean(a,d.v??null);if(v===undefined)return;const ok=a==='p'||a==='s'?u===c.u:a==='e'?1:(a==='o'||a==='r')&&v!==null&&boss()===c.u;if(!ok)return;
   if(a==='p'&&v&&!x.S.p[u]&&Object.keys(x.S.p).length>=6)return c.send({q:'plein'});if(a==='s'&&v&&!x.S.p[u])return;const k=u?[a,u]:[a];put(k,v);all({k,v},c)});
  c.on('close',()=>drop(x,c));c.on('error',()=>drop(x,c))})};
 // ---- celui qui rejoint : se branche sur un des noms possibles du salon et reçoit l'état
 const knock=(x,p,c,E,ms)=>new Promise(ok=>{let left=E.length,fin=0;const L=[],end=v=>{if(fin)return;fin=1;clearTimeout(t);p.off('error',er);for(const q of L)if(!v||q!==v.c)try{q.close()}catch(e){}ok(v)},t=setTimeout(()=>end(null),ms),er=e=>{if(e.type==='peer-unavailable'&&--left<1)end(null)};p.on('error',er);
  for(const e of E){const q=p.connect(PID(c,e),{reliable:true,serialization:'json'});if(!q){end(null);break}L.push(q);q.on('open',()=>q.send({q:'salut',u:GID}));q.on('data',d=>{if(d&&d.q==='salon'&&!fin)end({c:q,S:state$(d.S),n:N$(d.n)})})}});
 const bind=(x,v)=>{x.host=0;x.up=v.c;x.S=v.S;x.rt=1e9;x.seen=Date.now();off=v.n-Date.now();const c=v.c;c.on('data',d=>{if(X!==x||x.up!==c||!d||typeof d!=='object')return;x.seen=Date.now();
   if(d.q==='top'){const t=Date.now(),r=t-N$(d.a);x.rt*=1.02;if(r<=x.rt+4){x.rt=r;off=N$(d.n)+r/2-t}return}if(d.q==='plein')return x.fail&&x.fail('plein');if(d.q==='ciao')return lost(x,c);if(!Array.isArray(d.k))return;const[a,u]=d.k.map(q=>S$(q,40));if((a==='p'||a==='s')&&!UID.test(u||''))return;if(a==='p'&&u===GID&&d.v===null)return;const w=clean(a,d.v??null);if(w!==undefined)put(u?[a,u]:[a],w)});
  c.on('close',()=>lost(x,c));c.on('error',()=>lost(x,c));for(let i=0;i<4;i++)setTimeout(()=>top$(x),i*160)};
 const top$=x=>{if(X===x&&x.up&&x.up.open)try{x.up.send({q:'top',a:Date.now()})}catch(e){}};
 const link=v=>{for(const f of lk$.slice())f(v)};
 // le salon n'a plus personne pour le tenir : on prend la relève dans l'ordre d'arrivée
 const lost=async(x,c)=>{if(X!==x||x.up!==c||x.mv)return;x.mv=1;x.up=null;try{c.close()}catch(e){}link(false);const S=x.S,ep=S.ep;delete S.p[S.h];delete S.s[S.h];const Q=Object.entries(S.p).sort((a,b)=>a[1].j-b[1].j||(a[0]<b[0]?-1:1)).map(q=>q[0]);tell(['p']);
  for(let i=0;i<Q.length&&X===x;i++){const e=ep+1+i;if(Q[i]===GID){try{const p=await line(PID(x.code,e));if(X!==x)return p.destroy();const o=x.peer;S.ep=e;for(const u of Q.slice(0,i))delete S.p[u];serve(x,p);if(o)o.destroy();x.mv=0;const T=Date.now();setTimeout(()=>{if(X===x&&x.host)for(const u of Object.keys(x.S.p))if(u!==GID&&!x.C.has(u)){put(['p',u],null);all({k:['p',u],v:null})}},9000);link(true);tell(['p']);return}catch(q){break}}
   for(let k=0;k<4&&X===x;k++){const T=Date.now();let v=null;try{if(!x.peer||x.peer.destroyed)x.peer=await line();v=await knock(x,x.peer,x.code,[e],3500)}catch(q){}if(X!==x)return;if(v){bind(x,v);x.mv=0;link(true);tell(['p']);tell(['o']);if(x.S.r)tell(['r']);return}await wait(max(0,1200-(Date.now()-T)))}}
  if(X===x&&x.fail)x.fail('perdu')};
 let bt=Date.now();setInterval(()=>{const t=Date.now(),g=t-bt,x=X;bt=t;if(!x)return;if(x.host){if(g>9000&&x.C.size)return x.fail&&x.fail('perdu');if(g<4000)for(const c of[...x.C.values()])if(t-c.seen>8000)drop(x,c)}else if(x.up){top$(x);if(g>4000)x.seen=t-3000;else if(t-x.seen>8000)lost(x,x.up)}},1700);
 const quit=()=>{const x=X;if(!x)return;X=null;ls=ls.filter(l=>l.x!==x);for(const c of x.host?x.C.values():[x.up])if(c&&c.open)try{c.send({q:'ciao',k:[]})}catch(e){}setTimeout(()=>{if(x.peer)x.peer.destroy()},350)};
 addEventListener('pagehide',()=>{if(X)quit()});
 const cut=p=>p.split('/').slice(2);
 return{p2p:1,now,stamp:now,close:quit,onFail:f=>{if(X)X.fail=f},get x(){return X},
  async set(p,v){const k=cut(p);if(p.startsWith('open/'))return;if(k.length)return op(k,v);quit();const c=p.split('/')[1],x={code:c,C:new Map(),S:state$({...v,ep:0,h:GID})};off=0;const q=await line(PID(c,0));X=x;serve(x,q)},
  async get(p){quit();const c=p.split('/')[1],x={code:c,C:new Map()},q=await line();x.peer=q;const v=await knock(x,q,c,RAP.includes(c)?[0]:[0,1,2,3],6500);if(!v){q.destroy();return null}X=x;bind(x,v);await wait(420);return X===x?cp(x.S):null},
  async rm(p){const k=cut(p);if(X&&k.length&&!p.startsWith('open/')&&p.split('/')[1]===X.code)op(k,null)},async push(p,v){op([...cut(p),'x'],v)},async recent(){return{}},
  val(p,f){const l={x:X,k:cut(p),f};ls.push(l);const v=at$(X&&X.S,l.k);if(v!==null)setTimeout(()=>{if(ls.includes(l))f(cp(at$(X&&X.S,l.k)))});return()=>{ls=ls.filter(q=>q!==l)}},
  child(p,f){const l={x:X,k:cut(p),f,c:1};ls.push(l);return()=>{ls=ls.filter(q=>q!==l)}},async discRm(){},async discNo(){},link(f){lk$.push(f);return()=>{lk$=lk$.filter(q=>q!==f)}}}};
