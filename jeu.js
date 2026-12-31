(()=>{function Jd({K:i,S:e,sv:t,garde:n,pause:s,menu:r,son:o,tact:a,categorie:c,action:l,plan:u}){let h=j=>document.getElementById(j),f=document.body,d="",p=0,M="",v={clav:["Fl\xE8ches ou ZQSD pour rouler \xB7 Espace : boost","Haut ou Z pour acc\xE9l\xE9rer, bas ou S pour freiner et reculer, Espace pour le boost, C pour regarder derri\xE8re, E pour entrer dans le camion, M pour agrandir la carte, \xC9chap pour la pause, F pour le plein \xE9cran."],ps:["R2 : acc\xE9l\xE9rer \xB7 L2 : freiner \xB7 \u2715 : boost","R2 pour acc\xE9l\xE9rer, L2 pour freiner et reculer, \u2715 pour le boost, stick gauche ou croix pour tourner, \u25B3 ou L1 pour regarder derri\xE8re, \u25A1 pour entrer dans le camion, croix du haut pour la carte, Options pour la pause."],xb:["RT : acc\xE9l\xE9rer \xB7 LT : freiner \xB7 A : boost","RT pour acc\xE9l\xE9rer, LT pour freiner et reculer, A pour le boost, stick gauche ou croix pour tourner, Y ou LB pour regarder derri\xE8re, X pour entrer dans le camion, croix du haut pour la carte, Menu pour la pause."],tact:["Glisse \xE0 gauche pour tourner","Glisse le pouce sur la moiti\xE9 gauche pour tourner. \xC0 droite : gaz, boost, frein et marche arri\xE8re. Touche la carte pour l\u2019agrandir."],bout:["Fl\xE8ches \xE0 gauche pour tourner","Les fl\xE8ches \xE0 gauche font tourner. \xC0 droite : gaz, boost, frein et marche arri\xE8re. Touche la carte pour l\u2019agrandir."]},g=()=>d==="pad"?p?"ps":"xb":d==="tact"?t.di?"bout":"tact":"clav",_=()=>v[g()][0];function E(){f.dataset.in=d,f.classList.toggle("tact",d==="tact"),f.classList.toggle("fleches",!!t.di),f.classList.toggle("auto",!!t.auto);for(let j of document.querySelectorAll(".cmd"))j.textContent=v[g()][1]}let x=()=>Object.assign(i,{g:0,d:0,f:0,b:0,v:0,ar:0,ax:0,a:0});function T(j){d!==j&&(d=j,x(),E())}let S;function m(j){let Me=h("nt");Me.textContent=j,Me.className="on",clearTimeout(S),S=setTimeout(()=>Me.className="",2600)}let b=()=>document.querySelector(".pan.on"),R=j=>[...j.querySelectorAll("button,select,a")].filter(Me=>!Me.disabled&&!Me.hidden&&Me.offsetParent!==null);function C(j){return j.id==="gar"?j.querySelector("#gl .eq")||R(j)[0]:j.querySelector(".pri:not([hidden])")||R(j)[0]}function N(j){j&&(j.focus({preventScroll:!0}),j.scrollIntoView({block:"nearest"}))}let G=(j,Me)=>{let te=j.options.length;j.selectedIndex=(j.selectedIndex+Me+te)%te,j.dispatchEvent(new Event("change"))};function H(j,Me){let te=b();if(!te)return;let Ve=R(te),Ne=document.activeElement;if(!Ve.includes(Ne))return N(C(te));if(j&&Ne.tagName==="SELECT")return G(Ne,j);let Fe=Ne.getBoundingClientRect(),F=1e9,A=null;for(let Z of Ve){if(Z===Ne)continue;let pe=Z.getBoundingClientRect(),fe,me;if(Me?(fe=Me>0?pe.top-Fe.bottom:Fe.top-pe.bottom,me=Math.max(0,pe.left-Fe.right,Fe.left-pe.right)+Math.abs(pe.left+pe.width/2-Fe.left-Fe.width/2)*.1):(fe=j>0?pe.left-Fe.right:Fe.left-pe.right,me=Math.max(0,pe.top-Fe.bottom,Fe.top-pe.bottom)*4),fe<-4)continue;let Te=Math.max(0,fe)+me*2;j&&me>0||Te<F&&(F=Te,A=Z)}N(A)}function V(){let j=b();if(!j||performance.now()<z)return;let Me=document.activeElement;if(!R(j).includes(Me)){let te=C(j);te&&te.click();return}Me.tagName==="SELECT"?G(Me,1):Me.click()}function I(){let j=b();!j||j.id==="men"||(j.id==="pau"?s(0):r())}let U=()=>e.mode==="jeu",z=0,L=0;addEventListener("pointerdown",j=>{L=j.timeStamp},!0);let O=new MutationObserver(j=>{for(let Me of j)Me.target.classList.contains("on")&&!/\bon\b/.test(Me.oldValue||"")&&(z=1/0,requestAnimationFrame(()=>requestAnimationFrame(()=>{z=performance.now()+320})))});for(let j of document.querySelectorAll(".pan"))O.observe(j,{attributes:!0,attributeFilter:["class"],attributeOldValue:!0});let W=null;addEventListener("click",j=>{if(!j.isTrusted||!j.clientX&&!j.clientY||!j.target.closest)return;let Me=j.target.closest(".pan");if(!Me)return;let te=j.timeStamp;if(Math.min(te,L||1e15)<z||W&&W.p!==Me.id&&te-W.t<1500&&Math.hypot(j.clientX-W.x,j.clientY-W.y)<70){W&&(W.t=te),j.preventDefault(),j.stopPropagation();return}W={p:Me.id,t:te,x:j.clientX,y:j.clientY}},!0);let ee={ArrowLeft:"g",KeyA:"g",ArrowRight:"d",KeyD:"d",ArrowDown:"f",KeyS:"f",Space:"b",ShiftLeft:"b",ShiftRight:"b",ArrowUp:"a",KeyW:"a",KeyC:"v"},ie={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]};function Ae(){let j=document,Me=j.documentElement;if(j.fullscreenElement||j.webkitFullscreenElement)(j.exitFullscreen||j.webkitExitFullscreen).call(j);else{let te=Me.requestFullscreen||Me.webkitRequestFullscreen;if(te){let Ve=te.call(Me);Ve&&Ve.catch&&Ve.catch(()=>{})}}}addEventListener("keydown",j=>{if(j.ctrlKey||j.metaKey||j.altKey)return;T("clav");let Me=j.code;if(Me==="Escape"||Me==="KeyP"){j.repeat||(U()?s(1):I());return}if(Me==="KeyF"&&!j.repeat)return Ae();if((Me==="KeyE"||Me==="Enter")&&U()&&!j.repeat)return l();if(Me==="KeyM"&&U()&&!j.repeat)return u();if(U()){let te=ee[Me];te&&(i[te]=1,j.preventDefault());return}if(ie[Me]&&b())return j.preventDefault(),H(...ie[Me]);Me==="Enter"&&!j.repeat&&b()&&(j.preventDefault(),V())}),addEventListener("keyup",j=>{let Me=ee[j.code];Me&&d==="clav"&&(i[Me]=0)}),addEventListener("blur",()=>{x(),U()&&s(1)}),addEventListener("pointerdown",j=>{j.pointerType==="touch"||j.pointerType==="pen"?T("tact"):T("clav"),U()&&o.pause(0)},!0);let K=(j,Me)=>{let te=h(j),Ve=new Set;te.addEventListener("pointerdown",Ne=>{Ne.preventDefault();try{te.setPointerCapture(Ne.pointerId)}catch{}Ve.add(Ne.pointerId),i[Me]=1,te.classList.add("ap")});for(let Ne of["pointerup","pointercancel","lostpointercapture"])te.addEventListener(Ne,Fe=>{Ve.delete(Fe.pointerId),Ve.size||(i[Me]=0,te.classList.remove("ap"))})};K("bf","f"),K("bb","b"),K("bgz","a"),K("bv","v"),K("bga","g"),K("bdr","d");{let j=h("zo"),Me=h("ma"),te=h("mb"),Ve=null,Ne=0,Fe=()=>{Ve=null,i.ax=0,Me.className="to",te.style.transform=""};j.addEventListener("pointerdown",F=>{if(Ve===null){Ve=F.pointerId;try{j.setPointerCapture(Ve)}catch{}Ne=F.clientX,Me.style.left=Ne+"px",Me.style.top=F.clientY+"px",Me.className="to on",F.preventDefault()}}),j.addEventListener("pointermove",F=>{if(F.pointerId!==Ve)return;let A=(F.clientX-Ne)/52;Math.abs(A)>1&&(Ne=F.clientX-Math.sign(A)*52,A=Math.sign(A),Me.style.left=Ne+"px"),i.ax=Math.abs(A)<.06?1e-6:A,te.style.transform=`translate(${A*40}px)`});for(let F of["pointerup","pointercancel","lostpointercapture"])j.addEventListener(F,A=>{A.pointerId===Ve&&Fe()})}for(let j of["gesturestart","dblclick"])document.addEventListener(j,Me=>Me.preventDefault());document.addEventListener("touchmove",j=>{(!j.target.closest||!j.target.closest(".pan")||j.touches.length>1)&&j.preventDefault()},{passive:!1});let ge;addEventListener("pointermove",j=>{j.pointerType==="mouse"&&(f.classList.remove("sans"),clearTimeout(ge),ge=setTimeout(()=>f.classList.add("sans"),1800))});let Ce=j=>j?typeof j=="number"?j:Math.max(j.value||0,j.pressed?1:0):0;function Ge(j){let Me=[...j.buttons].map(Ce),te=[...j.axes];if(j.mapping==="standard")return[Me,te[0]||0,te[1]||0];let Ve=Me.slice();for(;Ve.length<17;)Ve.push(0);if(/054c|dualsense|dualshock|playstation/i.test(j.id)&&!/xbox/i.test(j.id)){Ve[0]=Me[1],Ve[1]=Me[2],Ve[2]=Me[0],Ve[12]=Ve[13]=Ve[14]=Ve[15]=0;let Ne=te[9];if(Ne!==void 0&&Ne>=-1.01&&Ne<=1.01){let Fe=Math.round((Ne+1)*3.5);Ve[12]=+(Fe===7||Fe<2),Ve[15]=+(Fe>0&&Fe<4),Ve[13]=+(Fe>2&&Fe<6),Ve[14]=+(Fe>4)}}else Me.length<=11&&te.length>=6&&(Ve[9]=Me[7]||0,Ve[8]=Me[6]||0,Ve[6]=te[2]>0?te[2]:0,Ve[7]=te[5]>0?te[5]:0,Ve[12]=+(te[7]<-.5),Ve[13]=+(te[7]>.5),Ve[14]=+(te[6]<-.5),Ve[15]=+(te[6]>.5));return[Ve.map(Ne=>Ne||0),te[0]||0,te[1]||0]}let _e=-1,Se=[],et=0,ze="",Ye=0,Ke="",ae=()=>{try{return[...navigator.getGamepads?navigator.getGamepads():[]].filter(j=>j&&j.connected!==!1)}catch{return[]}},ye=j=>{p=/xbox|xinput|045e/i.test(j.id)?0:/054c|dualsense|dualshock|playstation|wireless controller/i.test(j.id)?1:0,M=p?/0ce6|0df2|dualsense/i.test(j.id)?"Manette PS5":"Manette PlayStation":/xbox|xinput|045e/i.test(j.id)?"Manette Xbox":"Manette"};function Re(j){let Me=ae();if(!Me.length)return;let te=b()?b().id:e.mode;te!==Ke&&(Ke=te,Ye=performance.now());let Ve=null;for(let me of Me){let[Te,re,oe]=Ge(me);if(Math.abs(re)>.3||Math.abs(oe)>.3||Te.some(Le=>Le>.4)){Ve=me;break}}if(Ve&&(d!=="pad"||Ve.index!==_e)&&(_e=Ve.index,ye(Ve),Se=Ge(Ve)[0].map(me=>me>.4),d="",T("pad")),d!=="pad")return;let Ne=Me.find(me=>me.index===_e);if(!Ne)return;let[Fe,F,A]=Ge(Ne),Z=me=>Fe[me]>.4,pe=me=>Z(me)&&!Se[me],fe=performance.now()-Ye>450;if(U()){let me=Math.abs(F);i.ax=me>.12?Math.sign(F)*Math.pow(Math.min(1,(me-.12)/.83),1.25):Z(14)?-1:Z(15)?1:0,i.f=Fe[6]>.2||Z(1)?1:0,i.a=!i.f&&Fe[7]>.12?1:0,i.b=!i.f&&(Z(0)||Z(5))?1:0,pe(2)&&l(),(pe(12)||pe(8))&&u(),i.v=Z(3)||Z(4)?1:0,pe(9)&&s(1)}else{x();let me=b();if(me){R(me).includes(document.activeElement)||N(C(me));let Te=Z(14)||F<-.55?-1:Z(15)||F>.55?1:0,re=Z(12)||A<-.55?-1:Z(13)||A>.55?1:0,oe=re?"y"+re:Te?"x"+Te:"";oe!==ze?(ze=oe,et=.38,oe&&H(re?0:Te,re)):oe&&(et-=j)<0&&(et=.13,H(re?0:Te,re)),pe(9)&&me.id==="pau"?s(0):fe&&(pe(0)?V():pe(1)?I():me.id==="gar"&&(pe(4)||pe(5))&&c(pe(5)?1:-1))}}Se=Fe.map(me=>me>.4)}function ke(j,Me,te){if(d!=="pad"||t.vi===0)return;let Ve=ae().find(Fe=>Fe.index===_e),Ne=Ve&&Ve.vibrationActuator;if(!(!Ne||!Ne.playEffect))try{let Fe=Ne.playEffect("dual-rumble",{startDelay:0,duration:te,strongMagnitude:Math.min(1,j),weakMagnitude:Math.min(1,Me)});Fe&&Fe.catch&&Fe.catch(()=>{})}catch{}}let Pe=j=>{if(t.vi!==0){try{d==="tact"&&navigator.vibrate&&navigator.vibrate(j)}catch{}Array.isArray(j)?ke(1,1,700):ke(.8,.6,180)}},at=0,Je=(j,Me,te)=>{at-=j,at<0&&Me+te>.08&&(at=.16,ke(Me*.75,Me*.35+te,200))};addEventListener("gamepadconnected",j=>{ye(j.gamepad),m(M+" pr\xEAte")}),addEventListener("gamepaddisconnected",j=>{d==="pad"&&j.gamepad.index===_e&&(_e=-1,U()&&s(1),T(a?"tact":"clav"),m("Manette d\xE9branch\xE9e"))});let pt=h("bdi"),bt=h("bvi"),It=h("bau"),q=()=>{It.textContent=t.auto?"Acc\xE9l\xE9ration automatique":"Acc\xE9l\xE9ration manuelle",pt.textContent=t.di?"Direction au doigt : fl\xE8ches":"Direction au doigt : glisser",bt.textContent=t.vi===0?"Vibrations coup\xE9es":"Vibrations activ\xE9es"};pt.onclick=()=>{t.di=t.di?0:1,n(),q(),E()},It.onclick=()=>{t.auto=t.auto?0:1,n(),q(),E()},bt.onclick=()=>{t.vi=t.vi===0?1:0,n(),q(),Pe(60)},q(),!a&&!navigator.maxTouchPoints&&(pt.hidden=!0),h("bpl").onclick=Ae;let Kt=document.documentElement;return!Kt.requestFullscreen&&!Kt.webkitRequestFullscreen&&(h("bpl").hidden=!0,!navigator.standalone&&/iP(hone|ad|od)/.test(navigator.userAgent)&&(h("ios").hidden=!1)),T(a?"tact":"clav"),{manette:Re,vib:Pe,secoue:ke,gronde:Je,aide:_,get src(){return d}}}var jp=0,Yh=1,$p=2;var Ir=1,Jp=2,Io=3,$i=0,zn=1,kt=2,Pr=0,Po=1,qn=2,Zh=3,Kh=4,Lo=5;var Lr=100,Qp=101,em=102,tm=103,nm=104,im=200,No=201,sm=202,rm=203,jh=204,Nr=205,om=206,am=207,cm=208,lm=209,um=210,hm=211,fm=212,dm=213,pm=214,cl=0,ll=1,ul=2,uo=3,hl=4,fl=5,dl=6,pl=7,Ol=0,mm=1,gm=2,Ei=0,$h=1,Jh=2,Qh=3,ef=4,tf=5,nf=6,sf=7,Lh="attached",xm="detached",rf=300,Is=301,Ks=302,qa=303,Xa=304,ii=1e3,yi=1001,ho=1002,Yt=1003,Do=1004;var Ya=1005;var mn=1006,Bl=1007;var Ji=1008;var oi=1009,of=1010,af=1011,Fo=1012,Hl=1013,Oi=1014,Xn=1015,ti=1016,kl=1017,Gl=1018,Dr=1020,cf=35902,lf=35899,uf=1021,hf=1022,Ti=1023,Yi=1026,Qi=1027,Uo=1028,Vl=1029,js=1030,Wl=1031;var ql=1033,Za=33776,Ka=33777,ja=33778,$a=33779,Xl=35840,Yl=35841,Zl=35842,Kl=35843,jl=36196,$l=37492,Jl=37496,Ql=37488,eu=37489,Ja=37490,tu=37491,nu=37808,iu=37809,su=37810,ru=37811,ou=37812,au=37813,cu=37814,lu=37815,uu=37816,hu=37817,fu=37818,du=37819,pu=37820,mu=37821,gu=36492,xu=36494,vu=36495,_u=36283,yu=36284,Qa=36285,Mu=36286;var gr=2300,xr=2301,ol=2302,Nh=2303,Dh=2400,Fh=2401,Uh=2402,vm=2500;var ff=0,ec=1,zo=2,_m=3200;var tc=0,ym=1,Ps="",Bt="srgb",$n="srgb-linear",va="linear",Ht="srgb";var al=7680;var Mm=519,bm=512,Sm=513,Em=514,df=515,Tm=516,wm=517,pf=518,mf=519,gf=35044;var xf="300 es",Mi=2e3,fo=2001;function Eg(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Tg={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Tg.Float16Array=Float16Array);function wg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function po(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Am(){let i=po("canvas");return i.style.display="block",i}var Qd={},mo=null;function _a(...i){let e="THREE."+i.shift();mo?mo("log",e,...i):console.log(e,...i)}function Rm(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function tt(...i){i=Rm(i);let e="THREE."+i.shift();if(mo)mo("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ot(...i){i=Rm(i);let e="THREE."+i.shift();if(mo)mo("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function bi(...i){let e=i.join(" ");e in Qd||(Qd[e]=!0,tt(...i))}function Cm(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Im={[cl]:cl,[ul]:dl,[hl]:hl,[uo]:fl,[ll]:ll,[dl]:ul,[pl]:pl,[fl]:uo},Zi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ep=1234567,pa=Math.PI/180,vr=180/Math.PI;function Bi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Gn[i&255]+Gn[i>>8&255]+Gn[i>>16&255]+Gn[i>>24&255]+"-"+Gn[e&255]+Gn[e>>8&255]+"-"+Gn[e>>16&15|64]+Gn[e>>24&255]+"-"+Gn[t&63|128]+Gn[t>>8&255]+"-"+Gn[t>>16&255]+Gn[t>>24&255]+Gn[n&255]+Gn[n>>8&255]+Gn[n>>16&255]+Gn[n>>24&255]).toLowerCase()}function St(i,e,t){return Math.max(e,Math.min(t,i))}function vf(i,e){return(i%e+e)%e}function Ag(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Rg(i,e,t){return i!==e?(t-i)/(e-i):0}function ma(i,e,t){return(1-t)*i+t*e}function Cg(i,e,t,n){return ma(i,e,1-Math.exp(-t*n))}function Ig(i,e=1){return e-Math.abs(vf(i,e*2)-e)}function Pg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Lg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Ng(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Dg(i,e){return i+Math.random()*(e-i)}function Fg(i){return i*(.5-Math.random())}function Ug(i){i!==void 0&&(ep=i);let e=ep+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function zg(i){return i*pa}function Og(i){return i*vr}function Bg(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Hg(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function nc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function kg(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),p=o((n-e)/2);switch(s){case"XYX":i.set(a*u,c*h,c*f,a*l);break;case"YZY":i.set(c*f,a*u,c*h,a*l);break;case"ZXZ":i.set(c*h,c*f,a*u,a*l);break;case"XZX":i.set(a*u,c*p,c*d,a*l);break;case"YXY":i.set(c*d,a*u,c*p,a*l);break;case"ZYZ":i.set(c*p,c*d,a*u,a*l);break;default:tt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function bu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function _f(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=bu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function yf(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=bu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Su={DEG2RAD:pa,RAD2DEG:vr,generateUUID:Bi,clamp:St,euclideanModulo:vf,mapLinear:Ag,inverseLerp:Rg,lerp:ma,damp:Cg,pingpong:Ig,smoothstep:Pg,smootherstep:Lg,randInt:Ng,randFloat:Dg,randFloatSpread:Fg,seededRandom:Ug,degToRad:zg,radToDeg:Og,isPowerOfTwo:Bg,ceilPowerOfTwo:Hg,floorPowerOfTwo:nc,setQuaternionFromProperEuler:kg,normalize:yf,denormalize:_f},wf=class wf{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=St(this.x,e.x,t.x),this.y=St(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=St(this.x,e,t),this.y=St(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(St(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(St(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};wf.prototype.isVector2=!0;var xe=wf,en=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],u=n[s+2],h=n[s+3],f=r[o+0],d=r[o+1],p=r[o+2],M=r[o+3];if(h!==M||c!==f||l!==d||u!==p){let v=c*f+l*d+u*p+h*M;v<0&&(f=-f,d=-d,p=-p,M=-M,v=-v);let g=1-a;if(v<.9995){let _=Math.acos(v),E=Math.sin(_);g=Math.sin(g*_)/E,a=Math.sin(a*_)/E,c=c*g+f*a,l=l*g+d*a,u=u*g+p*a,h=h*g+M*a}else{c=c*g+f*a,l=l*g+d*a,u=u*g+p*a,h=h*g+M*a;let _=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=_,l*=_,u*=_,h*=_}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],h=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return e[t]=a*p+u*h+c*d-l*f,e[t+1]=c*p+u*f+l*h-a*d,e[t+2]=l*p+u*d+a*f-c*h,e[t+3]=u*p-a*h-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),h=a(r/2),f=c(n/2),d=c(s/2),p=c(r/2);switch(o){case"XYZ":this._x=f*u*h+l*d*p,this._y=l*d*h-f*u*p,this._z=l*u*p+f*d*h,this._w=l*u*h-f*d*p;break;case"YXZ":this._x=f*u*h+l*d*p,this._y=l*d*h-f*u*p,this._z=l*u*p-f*d*h,this._w=l*u*h+f*d*p;break;case"ZXY":this._x=f*u*h-l*d*p,this._y=l*d*h+f*u*p,this._z=l*u*p+f*d*h,this._w=l*u*h-f*d*p;break;case"ZYX":this._x=f*u*h-l*d*p,this._y=l*d*h+f*u*p,this._z=l*u*p-f*d*h,this._w=l*u*h+f*d*p;break;case"YZX":this._x=f*u*h+l*d*p,this._y=l*d*h+f*u*p,this._z=l*u*p-f*d*h,this._w=l*u*h-f*d*p;break;case"XZY":this._x=f*u*h-l*d*p,this._y=l*d*h-f*u*p,this._z=l*u*p+f*d*h,this._w=l*u*h+f*d*p;break;default:tt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],f=n+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(u-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+u)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(St(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-s*a,this._w=o*u-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-t;if(a<.9995){let l=Math.acos(a),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Af=class Af{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(tp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(tp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),u=2*(a*t-r*s),h=2*(r*n-o*t);return this.x=t+c*l+o*h-a*u,this.y=n+c*u+a*l-r*h,this.z=s+c*h+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=St(this.x,e.x,t.x),this.y=St(this.y,e.y,t.y),this.z=St(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=St(this.x,e,t),this.y=St(this.y,e,t),this.z=St(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(St(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return nh.copy(this).projectOnVector(e),this.sub(nh)}reflect(e){return this.sub(nh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(St(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Af.prototype.isVector3=!0;var k=Af,nh=new k,tp=new en,Rf=class Rf{constructor(e,t,n,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],f=n[2],d=n[5],p=n[8],M=s[0],v=s[3],g=s[6],_=s[1],E=s[4],x=s[7],T=s[2],S=s[5],m=s[8];return r[0]=o*M+a*_+c*T,r[3]=o*v+a*E+c*S,r[6]=o*g+a*x+c*m,r[1]=l*M+u*_+h*T,r[4]=l*v+u*E+h*S,r[7]=l*g+u*x+h*m,r[2]=f*M+d*_+p*T,r[5]=f*v+d*E+p*S,r[8]=f*g+d*x+p*m,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*r*u+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,f=a*c-u*r,d=l*r-o*c,p=t*h+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/p;return e[0]=h*M,e[1]=(s*l-u*n)*M,e[2]=(a*n-s*o)*M,e[3]=f*M,e[4]=(u*t-s*c)*M,e[5]=(s*r-a*t)*M,e[6]=d*M,e[7]=(n*c-l*t)*M,e[8]=(o*t-n*r)*M,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return bi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ih.makeScale(e,t)),this}rotate(e){return bi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ih.makeRotation(-e)),this}translate(e,t){return bi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ih.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Rf.prototype.isMatrix3=!0;var ht=Rf,ih=new ht,np=new ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ip=new ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Gg(){let i={enabled:!0,workingColorSpace:$n,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ht&&(s.r=vs(s.r),s.g=vs(s.g),s.b=vs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ht&&(s.r=lo(s.r),s.g=lo(s.g),s.b=lo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ps?va:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[$n]:{primaries:e,whitePoint:n,transfer:va,toXYZ:np,fromXYZ:ip,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Bt},outputColorSpaceConfig:{drawingBufferColorSpace:Bt}},[Bt]:{primaries:e,whitePoint:n,transfer:Ht,toXYZ:np,fromXYZ:ip,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Bt}}}),i}var wt=Gg();function vs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function lo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var qr,ml=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{qr===void 0&&(qr=po("canvas")),qr.width=e.width,qr.height=e.height;let s=qr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=qr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=po("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=vs(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(vs(t[n]/255)*255):t[n]=vs(t[n]);return{data:t,width:e.width,height:e.height}}else return tt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Vg=0,go=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Vg++}),this.uuid=Bi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(sh(s[o].image)):r.push(sh(s[o]))}else r=sh(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function sh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ml.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(tt("Texture: Unable to serialize Texture."),{})}var Wg=0,rh=new k,An=class i extends Zi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=yi,s=yi,r=mn,o=Ji,a=Ti,c=oi,l=i.DEFAULT_ANISOTROPY,u=Ps){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Wg++}),this.uuid=Bi(),this.name="",this.source=new go(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new xe(0,0),this.repeat=new xe(1,1),this.center=new xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ht,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(rh).x}get height(){return this.source.getSize(rh).y}get depth(){return this.source.getSize(rh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){tt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){tt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==rf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ii:e.x=e.x-Math.floor(e.x);break;case yi:e.x=e.x<0?0:1;break;case ho:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ii:e.y=e.y-Math.floor(e.y);break;case yi:e.y=e.y<0?0:1;break;case ho:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};An.DEFAULT_IMAGE=null;An.DEFAULT_MAPPING=rf;An.DEFAULT_ANISOTROPY=1;var Cf=class Cf{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=St(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],u=c[4],h=c[8],f=c[1],d=c[5],p=c[9],M=c[2],v=c[6],g=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-M)<.01&&Math.abs(p-v)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+M)<.1&&Math.abs(p+v)<.1&&Math.abs(l+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(l+1)/2,x=(d+1)/2,T=(g+1)/2,S=(u+f)/4,m=(h+M)/4,b=(p+v)/4;return E>x&&E>T?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=S/n,r=m/n):x>T?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=S/s,r=b/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=m/r,s=b/r),this.set(n,s,r,t),this}let _=Math.sqrt((v-p)*(v-p)+(h-M)*(h-M)+(f-u)*(f-u));return Math.abs(_)<.001&&(_=1),this.x=(v-p)/_,this.y=(h-M)/_,this.z=(f-u)/_,this.w=Math.acos((l+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=St(this.x,e.x,t.x),this.y=St(this.y,e.y,t.y),this.z=St(this.z,e.z,t.z),this.w=St(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=St(this.x,e,t),this.y=St(this.y,e,t),this.z=St(this.z,e,t),this.w=St(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(St(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Cf.prototype.isVector4=!0;var Et=Cf,gl=class extends Zi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Et(0,0,e,t),this.scissorTest=!1,this.viewport=new Et(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new An({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:mn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],c=a.images?a.images[0]:a.image;c.width=e,c.height=t,c.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new go(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Fn=class extends gl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ya=class extends An{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Yt,this.minFilter=Yt,this.wrapR=yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var xo=class extends An{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Yt,this.minFilter=Yt,this.wrapR=yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var zl=class zl{constructor(e,t,n,s,r,o,a,c,l,u,h,f,d,p,M,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,u,h,f,d,p,M,v)}set(e,t,n,s,r,o,a,c,l,u,h,f,d,p,M,v){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=c,g[2]=l,g[6]=u,g[10]=h,g[14]=f,g[3]=d,g[7]=p,g[11]=M,g[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new zl().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Xr.setFromMatrixColumn(e,0).length(),r=1/Xr.setFromMatrixColumn(e,1).length(),o=1/Xr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=o*u,d=o*h,p=a*u,M=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=d+p*l,t[5]=f-M*l,t[9]=-a*c,t[2]=M-f*l,t[6]=p+d*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*u,d=c*h,p=l*u,M=l*h;t[0]=f+M*a,t[4]=p*a-d,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-p,t[6]=M+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*u,d=c*h,p=l*u,M=l*h;t[0]=f-M*a,t[4]=-o*h,t[8]=p+d*a,t[1]=d+p*a,t[5]=o*u,t[9]=M-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*u,d=o*h,p=a*u,M=a*h;t[0]=c*u,t[4]=p*l-d,t[8]=f*l+M,t[1]=c*h,t[5]=M*l+f,t[9]=d*l-p,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,d=o*l,p=a*c,M=a*l;t[0]=c*u,t[4]=M-f*h,t[8]=p*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=d*h+p,t[10]=f-M*h}else if(e.order==="XZY"){let f=o*c,d=o*l,p=a*c,M=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=f*h+M,t[5]=o*u,t[9]=d*h-p,t[2]=p*h-d,t[6]=a*u,t[10]=M*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(qg,e,Xg)}lookAt(e,t,n){let s=this.elements;return ci.subVectors(e,t),ci.lengthSq()===0&&(ci.z=1),ci.normalize(),Os.crossVectors(n,ci),Os.lengthSq()===0&&(Math.abs(n.z)===1?ci.x+=1e-4:ci.z+=1e-4,ci.normalize(),Os.crossVectors(n,ci)),Os.normalize(),Tc.crossVectors(ci,Os),s[0]=Os.x,s[4]=Tc.x,s[8]=ci.x,s[1]=Os.y,s[5]=Tc.y,s[9]=ci.y,s[2]=Os.z,s[6]=Tc.z,s[10]=ci.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],f=n[9],d=n[13],p=n[2],M=n[6],v=n[10],g=n[14],_=n[3],E=n[7],x=n[11],T=n[15],S=s[0],m=s[4],b=s[8],R=s[12],C=s[1],N=s[5],G=s[9],H=s[13],V=s[2],I=s[6],U=s[10],z=s[14],L=s[3],O=s[7],W=s[11],ee=s[15];return r[0]=o*S+a*C+c*V+l*L,r[4]=o*m+a*N+c*I+l*O,r[8]=o*b+a*G+c*U+l*W,r[12]=o*R+a*H+c*z+l*ee,r[1]=u*S+h*C+f*V+d*L,r[5]=u*m+h*N+f*I+d*O,r[9]=u*b+h*G+f*U+d*W,r[13]=u*R+h*H+f*z+d*ee,r[2]=p*S+M*C+v*V+g*L,r[6]=p*m+M*N+v*I+g*O,r[10]=p*b+M*G+v*U+g*W,r[14]=p*R+M*H+v*z+g*ee,r[3]=_*S+E*C+x*V+T*L,r[7]=_*m+E*N+x*I+T*O,r[11]=_*b+E*G+x*U+T*W,r[15]=_*R+E*H+x*z+T*ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],f=e[10],d=e[14],p=e[3],M=e[7],v=e[11],g=e[15],_=c*d-l*f,E=a*d-l*h,x=a*f-c*h,T=o*d-l*u,S=o*f-c*u,m=o*h-a*u;return t*(M*_-v*E+g*x)-n*(p*_-v*T+g*S)+s*(p*E-M*T+g*m)-r*(p*x-M*S+v*m)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],c=e[2],l=e[6],u=e[10];return t*(o*u-a*l)-n*(r*u-a*c)+s*(r*l-o*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],f=e[10],d=e[11],p=e[12],M=e[13],v=e[14],g=e[15],_=t*a-n*o,E=t*c-s*o,x=t*l-r*o,T=n*c-s*a,S=n*l-r*a,m=s*l-r*c,b=u*M-h*p,R=u*v-f*p,C=u*g-d*p,N=h*v-f*M,G=h*g-d*M,H=f*g-d*v,V=_*H-E*G+x*N+T*C-S*R+m*b;if(V===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/V;return e[0]=(a*H-c*G+l*N)*I,e[1]=(s*G-n*H-r*N)*I,e[2]=(M*m-v*S+g*T)*I,e[3]=(f*S-h*m-d*T)*I,e[4]=(c*C-o*H-l*R)*I,e[5]=(t*H-s*C+r*R)*I,e[6]=(v*x-p*m-g*E)*I,e[7]=(u*m-f*x+d*E)*I,e[8]=(o*G-a*C+l*b)*I,e[9]=(n*C-t*G-r*b)*I,e[10]=(p*S-M*x+g*_)*I,e[11]=(h*x-u*S-d*_)*I,e[12]=(a*R-o*N-c*b)*I,e[13]=(t*N-n*R+s*b)*I,e[14]=(M*E-p*T-v*_)*I,e[15]=(u*T-h*E+f*_)*I,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,h=a+a,f=r*l,d=r*u,p=r*h,M=o*u,v=o*h,g=a*h,_=c*l,E=c*u,x=c*h,T=n.x,S=n.y,m=n.z;return s[0]=(1-(M+g))*T,s[1]=(d+x)*T,s[2]=(p-E)*T,s[3]=0,s[4]=(d-x)*S,s[5]=(1-(f+g))*S,s[6]=(v+_)*S,s[7]=0,s[8]=(p+E)*m,s[9]=(v-_)*m,s[10]=(1-(f+M))*m,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Xr.set(s[0],s[1],s[2]).length(),a=Xr.set(s[4],s[5],s[6]).length(),c=Xr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Li.copy(this);let l=1/o,u=1/a,h=1/c;return Li.elements[0]*=l,Li.elements[1]*=l,Li.elements[2]*=l,Li.elements[4]*=u,Li.elements[5]*=u,Li.elements[6]*=u,Li.elements[8]*=h,Li.elements[9]*=h,Li.elements[10]*=h,t.setFromRotationMatrix(Li),n.x=o,n.y=a,n.z=c,this}makePerspective(e,t,n,s,r,o,a=Mi,c=!1){let l=this.elements,u=2*r/(t-e),h=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),p,M;if(c)p=r/(o-r),M=o*r/(o-r);else if(a===Mi)p=-(o+r)/(o-r),M=-2*o*r/(o-r);else if(a===fo)p=-o/(o-r),M=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=M,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Mi,c=!1){let l=this.elements,u=2/(t-e),h=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),p,M;if(c)p=1/(o-r),M=o/(o-r);else if(a===Mi)p=-2/(o-r),M=-(o+r)/(o-r);else if(a===fo)p=-1/(o-r),M=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=p,l[14]=M,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};zl.prototype.isMatrix4=!0;var rt=zl,Xr=new k,Li=new rt,qg=new k(0,0,0),Xg=new k(1,1,1),Os=new k,Tc=new k,ci=new k,sp=new rt,rp=new en,yn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(St(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-St(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(St(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-St(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(St(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-St(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:tt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return sp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(sp,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return rp.setFromEuler(this),this.setFromQuaternion(rp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};yn.DEFAULT_ORDER="XYZ";var Ma=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Yg=0,op=new k,Yr=new en,fs=new rt,wc=new k,ea=new k,Zg=new k,Kg=new en,ap=new k(1,0,0),cp=new k(0,1,0),lp=new k(0,0,1),up={type:"added"},jg={type:"removed"},Zr={type:"childadded",child:null},oh={type:"childremoved",child:null},ah=!0,ch=!0,$t=class i extends Zi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Yg++}),this.uuid=Bi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new k,t=new yn,n=new en,s=new k(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new rt},normalMatrix:{value:new ht}}),this.matrix=new rt,this.matrixWorld=new rt,this.matrixAutoUpdate=ah,this.matrixWorldAutoUpdate=ch,this.matrixWorldNeedsUpdate=!1,this.layers=new Ma,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Yr.setFromAxisAngle(e,t),this.quaternion.multiply(Yr),this}rotateOnWorldAxis(e,t){return Yr.setFromAxisAngle(e,t),this.quaternion.premultiply(Yr),this}rotateX(e){return this.rotateOnAxis(ap,e)}rotateY(e){return this.rotateOnAxis(cp,e)}rotateZ(e){return this.rotateOnAxis(lp,e)}translateOnAxis(e,t){return op.copy(e).applyQuaternion(this.quaternion),this.position.add(op.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ap,e)}translateY(e){return this.translateOnAxis(cp,e)}translateZ(e){return this.translateOnAxis(lp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(fs.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?wc.copy(e):wc.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ea.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fs.lookAt(ea,wc,this.up):fs.lookAt(wc,ea,this.up),this.quaternion.setFromRotationMatrix(fs),s&&(fs.extractRotation(s.matrixWorld),Yr.setFromRotationMatrix(fs),this.quaternion.premultiply(Yr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ot("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(up),Zr.child=e,this.dispatchEvent(Zr),Zr.child=null):ot("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(jg),oh.child=e,this.dispatchEvent(oh),oh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),fs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),fs.multiply(e.parent.matrixWorld)),e.applyMatrix4(fs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(up),Zr.child=e,this.dispatchEvent(Zr),Zr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ea,e,Zg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ea,Kg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return bi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ah}static set DEFAULT_MATRIX_AUTO_UPDATE(e){bi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ah=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return bi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ch}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){bi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ch=e}};$t.DEFAULT_UP=new k(0,1,0);var Ct=class extends $t{constructor(){super(),this.isGroup=!0,this.type="Group"}},$g={type:"move"},vo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ct,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ct,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ct,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let M of e.hand.values()){let v=t.getJointPose(M,n),g=this._getHandJoint(l,M);v!==null&&(g.matrix.fromArray(v.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=v.radius),g.visible=v!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,p=.005;l.inputState.pinching&&f>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent($g)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ct;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Pm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ni={h:0,s:0,l:0},ur={h:0,s:0,l:0};function lh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var De=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Bt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,wt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=wt.workingColorSpace){return this.r=e,this.g=t,this.b=n,wt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=wt.workingColorSpace){if(e=vf(e,1),t=St(t,0,1),n=St(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=lh(o,r,e+1/3),this.g=lh(o,r,e),this.b=lh(o,r,e-1/3)}return wt.colorSpaceToWorking(this,s),this}setStyle(e,t=Bt){function n(r){r!==void 0&&parseFloat(r)<1&&tt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:tt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);tt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Bt){let n=Pm[e.toLowerCase()];return n!==void 0?this.setHex(n,t):tt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=vs(e.r),this.g=vs(e.g),this.b=vs(e.b),this}copyLinearToSRGB(e){return this.r=lo(e.r),this.g=lo(e.g),this.b=lo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Bt){return wt.workingToColorSpace(Vn.copy(this),e),Math.round(St(Vn.r*255,0,255))*65536+Math.round(St(Vn.g*255,0,255))*256+Math.round(St(Vn.b*255,0,255))}getHexString(e=Bt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=wt.workingColorSpace){wt.workingToColorSpace(Vn.copy(this),t);let n=Vn.r,s=Vn.g,r=Vn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=wt.workingColorSpace){return wt.workingToColorSpace(Vn.copy(this),t),e.r=Vn.r,e.g=Vn.g,e.b=Vn.b,e}getStyle(e=Bt){wt.workingToColorSpace(Vn.copy(this),e);let t=Vn.r,n=Vn.g,s=Vn.b;return e!==Bt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ni),this.setHSL(Ni.h+e,Ni.s+t,Ni.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ni),e.getHSL(ur),Ni.s===0&&(Ni.h=ur.h),ur.s===0&&(ur.h=Ni.h);let n=ma(Ni.h,ur.h,t),s=ma(Ni.s,ur.s,t),r=ma(Ni.l,ur.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Vn=new De;De.NAMES=Pm;var ba=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new De(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var _r=class extends $t{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yn,this.environmentIntensity=1,this.environmentRotation=new yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Di=new k,ds=new k,uh=new k,ps=new k,Kr=new k,jr=new k,hp=new k,hh=new k,fh=new k,dh=new k,ph=new Et,mh=new Et,gh=new Et,_o=class i{constructor(e=new k,t=new k,n=new k){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Di.subVectors(e,t),s.cross(Di);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Di.subVectors(s,t),ds.subVectors(n,t),uh.subVectors(e,t);let o=Di.dot(Di),a=Di.dot(ds),c=Di.dot(uh),l=ds.dot(ds),u=ds.dot(uh),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(l*c-a*u)*f,p=(o*u-a*c)*f;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ps)===null?!1:ps.x>=0&&ps.y>=0&&ps.x+ps.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,ps)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ps.x),c.addScaledVector(o,ps.y),c.addScaledVector(a,ps.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return ph.setScalar(0),mh.setScalar(0),gh.setScalar(0),ph.fromBufferAttribute(e,t),mh.fromBufferAttribute(e,n),gh.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(ph,r.x),o.addScaledVector(mh,r.y),o.addScaledVector(gh,r.z),o}static isFrontFacing(e,t,n,s){return Di.subVectors(n,t),ds.subVectors(e,t),Di.cross(ds).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Di.subVectors(this.c,this.b),ds.subVectors(this.a,this.b),Di.cross(ds).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Kr.subVectors(s,n),jr.subVectors(r,n),hh.subVectors(e,n);let c=Kr.dot(hh),l=jr.dot(hh);if(c<=0&&l<=0)return t.copy(n);fh.subVectors(e,s);let u=Kr.dot(fh),h=jr.dot(fh);if(u>=0&&h<=u)return t.copy(s);let f=c*h-u*l;if(f<=0&&c>=0&&u<=0&&c-u>0)return o=c/(c-u),t.copy(n).addScaledVector(Kr,o);dh.subVectors(e,r);let d=Kr.dot(dh),p=jr.dot(dh);if(p>=0&&d<=p)return t.copy(r);let M=d*l-c*p;if(M<=0&&l>=0&&p<=0)return a=l/(l-p),t.copy(n).addScaledVector(jr,a);let v=u*p-d*h;if(v<=0&&h-u>=0&&d-p>=0)return hp.subVectors(r,s),a=(h-u)/(h-u+(d-p)),t.copy(s).addScaledVector(hp,a);let g=1/(v+M+f);return o=M*g,a=f*g,t.copy(n).addScaledVector(Kr,o).addScaledVector(jr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Jn=class{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Fi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Fi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Fi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Fi):Fi.fromBufferAttribute(r,o),Fi.applyMatrix4(e.matrixWorld),this.expandByPoint(Fi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ac.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ac.copy(n.boundingBox)),Ac.applyMatrix4(e.matrixWorld),this.union(Ac)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Fi),Fi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ta),Rc.subVectors(this.max,ta),$r.subVectors(e.a,ta),Jr.subVectors(e.b,ta),Qr.subVectors(e.c,ta),!xh(Jg,$r,Jr,Qr,Rc)))return!1;Bs.subVectors(Jr,$r),Hs.subVectors(Qr,Jr),hr.subVectors($r,Qr);let t=[0,-Bs.z,Bs.y,0,-Hs.z,Hs.y,0,-hr.z,hr.y,Bs.z,0,-Bs.x,Hs.z,0,-Hs.x,hr.z,0,-hr.x,-Bs.y,Bs.x,0,-Hs.y,Hs.x,0,-hr.y,hr.x,0];return xh(t,$r,Jr,Qr,Rc)?(Cc.crossVectors(Bs,Hs),t=[Cc.x,Cc.y,Cc.z],xh(t,$r,Jr,Qr,Rc)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Fi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Fi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ms[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ms[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ms[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ms[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ms[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ms[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ms[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ms[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ms),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ms=[new k,new k,new k,new k,new k,new k,new k,new k],Fi=new k,Ac=new Jn,$r=new k,Jr=new k,Qr=new k,Bs=new k,Hs=new k,hr=new k,ta=new k,Rc=new k,Cc=new k,fr=new k,Jg=[1,0,0,0,1,0,0,0,1];function xh(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){fr.fromArray(i,r);let a=s.x*Math.abs(fr.x)+s.y*Math.abs(fr.y)+s.z*Math.abs(fr.z),c=e.dot(fr),l=t.dot(fr),u=n.dot(fr);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var vn=new k,Ic=new xe,Qg=0,Xt=class extends Zi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Qg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=gf,this.updateRanges=[],this.gpuType=Xn,this.version=0,this._normalizationScale=e!==void 0?bu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ic.fromBufferAttribute(this,t),Ic.applyMatrix3(e),this.setXY(t,Ic.x,Ic.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)vn.fromBufferAttribute(this,t),vn.applyMatrix3(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)vn.fromBufferAttribute(this,t),vn.applyMatrix4(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)vn.fromBufferAttribute(this,t),vn.applyNormalMatrix(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)vn.fromBufferAttribute(this,t),vn.transformDirection(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):_f(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):yf(e,this.array)}};var yr=class extends Xt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Mr=class extends Xt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var nt=class extends Xt{constructor(e,t,n){super(new Float32Array(e),t,n)}},ex=new Jn,na=new k,vh=new k,si=class{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):ex.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;na.subVectors(e,this.center);let t=na.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(na,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(vh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(na.copy(e.center).add(vh)),this.expandByPoint(na.copy(e.center).sub(vh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},tx=0,_i=new rt,_h=new $t,eo=new k,li=new Jn,ia=new Jn,Wi=new k,Pc=new k,Lc=new k,vt=class i extends Zi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:tx++}),this.uuid=Bi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Eg(e)?Mr:yr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ht().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return _i.makeRotationFromQuaternion(e),this.applyMatrix4(_i),this}rotateX(e){return _i.makeRotationX(e),this.applyMatrix4(_i),this}rotateY(e){return _i.makeRotationY(e),this.applyMatrix4(_i),this}rotateZ(e){return _i.makeRotationZ(e),this.applyMatrix4(_i),this}translate(e,t,n){return _i.makeTranslation(e,t,n),this.applyMatrix4(_i),this}scale(e,t,n){return _i.makeScale(e,t,n),this.applyMatrix4(_i),this}lookAt(e){return _h.lookAt(e),_h.updateMatrix(),this.applyMatrix4(_h.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(eo).negate(),this.translate(eo.x,eo.y,eo.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new nt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&tt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Jn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ot("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];li.setFromBufferAttribute(r),this.morphTargetsRelative?(Pc.addVectors(this.boundingBox.min,li.min),Lc.addVectors(this.boundingBox.max,li.max),this.boundingBox.expandByPoint(Pc),this.boundingBox.expandByPoint(Lc)):(this.boundingBox.expandByPoint(li.min),this.boundingBox.expandByPoint(li.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ot('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new si);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ot("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){let n=this.boundingSphere.center;if(li.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];ia.setFromBufferAttribute(a),this.morphTargetsRelative?(Pc.addVectors(li.min,ia.min),Lc.addVectors(li.max,ia.max),li.expandByPoint(Pc),li.expandByPoint(Lc)):(li.expandByPoint(ia.min),li.expandByPoint(ia.max))}li.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Wi.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Wi));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Wi.fromBufferAttribute(a,l),c&&(eo.fromBufferAttribute(e,l),Wi.add(eo)),s=Math.max(s,n.distanceToSquared(Wi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ot('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ot("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Xt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(n.count);for(let R=0;R<n.count;R++)a[R]=new k,c[R]=new k;let u=new k,h=new k,f=new k,d=new xe,p=new xe,M=new xe,v=new k,g=new k;function _(R,C,N){l[R]=l[C]=l[N]=1,u.fromBufferAttribute(n,R),h.fromBufferAttribute(n,C),f.fromBufferAttribute(n,N),d.fromBufferAttribute(r,R),p.fromBufferAttribute(r,C),M.fromBufferAttribute(r,N),h.sub(u),f.sub(u),p.sub(d),M.sub(d);let G=1/(p.x*M.y-M.x*p.y);isFinite(G)&&(v.copy(h).multiplyScalar(M.y).addScaledVector(f,-p.y).multiplyScalar(G),g.copy(f).multiplyScalar(p.x).addScaledVector(h,-M.x).multiplyScalar(G),a[R].add(v),a[C].add(v),a[N].add(v),c[R].add(g),c[C].add(g),c[N].add(g))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let R=0,C=E.length;R<C;++R){let N=E[R],G=N.start,H=N.count;for(let V=G,I=Math.min(e.count,G+H);V<I;V+=3)_(e.getX(V+0),e.getX(V+1),e.getX(V+2))}let x=new k,T=new k,S=new k,m=new k;function b(R){S.fromBufferAttribute(s,R),m.copy(S);let C=a[R];x.copy(C),x.sub(S.multiplyScalar(S.dot(C))).normalize(),x.lengthSq()===0&&(Math.abs(m.x)<.9?x.set(1,0,0):x.set(0,1,0),x.crossVectors(m,x).normalize()),T.crossVectors(m,C);let G=T.dot(c[R])<0?-1:1;o.setXYZW(R,x.x,x.y,x.z,G)}for(let R=0,C=n.count;R<C;++R)l[R]&&b(R);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Xt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new k,r=new k,o=new k,a=new k,c=new k,l=new k,u=new k,h=new k;if(e)for(let f=0,d=e.count;f<d;f+=3){let p=e.getX(f+0),M=e.getX(f+1),v=e.getX(f+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,M),o.fromBufferAttribute(t,v),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,M),l.fromBufferAttribute(n,v),a.add(u),c.add(u),l.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(M,c.x,c.y,c.z),n.setXYZ(v,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Wi.fromBufferAttribute(e,t),Wi.normalize(),e.setXYZ(t,Wi.x,Wi.y,Wi.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,h=a.normalized,f=new l.constructor(c.length*u),d=0,p=0;for(let M=0,v=c.length;M<v;M++){a.isInterleavedBufferAttribute?d=c[M]*a.data.stride+a.offset:d=c[M]*u;for(let g=0;g<u;g++)f[p++]=l[d++]}return new Xt(f,u,h)}if(this.index===null)return tt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){let f=l[u],d=e(f,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){let d=l[h];u.push(d.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],h=r[l];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},br=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=gf,this.updateRanges=[],this.version=0,this.uuid=Bi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=fp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=fp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function fp(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Bi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var jn=new k,Vs=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?bu(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)jn.fromBufferAttribute(this,t),jn.applyMatrix4(e),this.setXYZ(t,jn.x,jn.y,jn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)jn.fromBufferAttribute(this,t),jn.applyNormalMatrix(e),this.setXYZ(t,jn.x,jn.y,jn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)jn.fromBufferAttribute(this,t),jn.transformDirection(e),this.setXYZ(t,jn.x,jn.y,jn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){_a("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Xt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){_a("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):_f(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):yf(e,this.data.array)}},yh=new k,nx=new k,ix=new ht,Ui=class{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=yh.subVectors(n,t).cross(nx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(yh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ix.getNormalMatrix(e),s=this.coplanarPoint(yh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},sx=0,Wn=class extends Zi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:sx++}),this.uuid=Bi(),this.name="",this.type="Material",this.blending=Po,this.side=$i,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=jh,this.blendDst=Nr,this.blendEquation=Lr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new De(0,0,0),this.blendAlpha=0,this.depthFunc=uo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Mm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=al,this.stencilZFail=al,this.stencilZPass=al,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){tt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){tt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new De().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Ui().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new xe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new xe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Nn=class extends Wn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new De(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},to,sa=new k,no=new k,io=new k,so=new xe,ra=new xe,Lm=new rt,Nc=new k,oa=new k,Dc=new k,dp=new xe,Mh=new xe,pp=new xe,Un=class extends $t{constructor(e=new Nn){if(super(),this.isSprite=!0,this.type="Sprite",to===void 0){to=new vt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new br(t,5);to.setIndex([0,1,2,0,2,3]),to.setAttribute("position",new Vs(n,3,0,!1)),to.setAttribute("uv",new Vs(n,2,3,!1))}this.geometry=to,this.material=e,this.center=new xe(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&ot('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),no.setFromMatrixScale(this.matrixWorld),Lm.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),io.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&no.multiplyScalar(-io.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Fc(Nc.set(-.5,-.5,0),io,o,no,s,r),Fc(oa.set(.5,-.5,0),io,o,no,s,r),Fc(Dc.set(.5,.5,0),io,o,no,s,r),dp.set(0,0),Mh.set(1,0),pp.set(1,1);let a=e.ray.intersectTriangle(Nc,oa,Dc,!1,sa);if(a===null&&(Fc(oa.set(-.5,.5,0),io,o,no,s,r),Mh.set(0,1),a=e.ray.intersectTriangle(Nc,Dc,oa,!1,sa),a===null))return;let c=e.ray.origin.distanceTo(sa);c<e.near||c>e.far||t.push({distance:c,point:sa.clone(),uv:_o.getInterpolation(sa,Nc,oa,Dc,dp,Mh,pp,new xe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function Fc(i,e,t,n,s,r){so.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(ra.x=r*so.x-s*so.y,ra.y=s*so.x+r*so.y):ra.copy(so),i.copy(e),i.x+=ra.x,i.y+=ra.y,i.applyMatrix4(Lm)}var gs=new k,bh=new k,Uc=new k,zc=new k,Sr=class{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,gs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=gs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(gs.copy(this.origin).addScaledVector(this.direction,t),gs.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){bh.copy(e).add(t).multiplyScalar(.5),Uc.copy(t).sub(e).normalize(),zc.copy(this.origin).sub(bh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Uc),a=zc.dot(this.direction),c=-zc.dot(Uc),l=zc.lengthSq(),u=Math.abs(1-o*o),h,f,d,p;if(u>0)if(h=o*c-a,f=o*a-c,p=r*u,h>=0)if(f>=-p)if(f<=p){let M=1/u;h*=M,f*=M,d=h*(h+o*f+2*a)+f*(o*h+f+2*c)+l}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f<=-p?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l):f<=p?(h=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(bh).addScaledVector(Uc,f),d}intersectSphere(e,t){if(e.radius<0)return null;gs.subVectors(e.center,this.origin);let n=gs.dot(this.direction),s=gs.dot(gs)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-f.z)*h,c=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,c=(e.min.z-f.z)*h),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,gs)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,u=a.z,h=e.x-o.x,f=e.y-o.y,d=e.z-o.z,p=t.x-o.x,M=t.y-o.y,v=t.z-o.z,g=n.x-o.x,_=n.y-o.y,E=n.z-o.z,x=Math.abs(c),T=Math.abs(l),S=Math.abs(u),m,b,R,C,N,G,H,V,I,U,z,L;if(x>=T&&x>=S?(R=c,G=h,I=p,L=g,c>=0?(m=l,b=u,C=f,N=d,H=M,V=v,U=_,z=E):(m=u,b=l,C=d,N=f,H=v,V=M,U=E,z=_)):T>=S?(R=l,G=f,I=M,L=_,l>=0?(m=u,b=c,C=d,N=h,H=v,V=p,U=E,z=g):(m=c,b=u,C=h,N=d,H=p,V=v,U=g,z=E)):(R=u,G=d,I=v,L=E,u>=0?(m=c,b=l,C=h,N=f,H=p,V=M,U=g,z=_):(m=l,b=c,C=f,N=h,H=M,V=p,U=_,z=g)),R===0)return null;let O=m/R,W=b/R,ee=1/R,ie=C-O*G,Ae=N-W*G,K=H-O*I,ge=V-W*I,Ce=U-O*L,Ge=z-W*L,_e=Ce*ge-Ge*K,Se=ie*Ge-Ae*Ce,et=K*Ae-ge*ie;if(s){if(_e<0||Se<0||et<0)return null}else if((_e<0||Se<0||et<0)&&(_e>0||Se>0||et>0))return null;let ze=_e+Se+et;if(ze===0)return null;let Ye=ee*(_e*G+Se*I+et*L);return(ze>0?Ye<0:Ye>0)?null:this.at(Ye/ze,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ui=class extends Wn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new De(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.combine=Ol,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},mp=new rt,dr=new Sr,Oc=new si,gp=new k,Bc=new k,Hc=new k,kc=new k,xp=new k,vp=new k,_p=new k,Gc=new xe,Vc=new xe,Wc=new xe,Sh=new Et,qc=new Et,yp=new k,Xc=new k,gt=class extends $t{constructor(e=new vt,t=new ui){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let c=this.morphTargetInfluences;if(o&&c){qc.setScalar(0);for(let l=0,u=o.length;l<u;l++){let h=c[l];h!==0&&(Sh.fromBufferAttribute(o[l],t),a?qc.addScaledVector(Sh,h):qc.addScaledVector(Sh.sub(n),h))}n.add(qc)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Oc.copy(n.boundingSphere),Oc.applyMatrix4(r),dr.copy(e.ray).recast(e.near),!(Oc.containsPoint(dr.origin)===!1&&(dr.intersectSphere(Oc,gp)===null||dr.origin.distanceToSquared(gp)>(e.far-e.near)**2))&&(mp.copy(r).invert(),dr.copy(e.ray).applyMatrix4(mp),!(n.boundingBox!==null&&dr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,dr)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,M=f.length;p<M;p++){let v=f[p],g=o[v.materialIndex],_=Math.max(v.start,d.start),E=Math.min(a.count,Math.min(v.start+v.count,d.start+d.count));for(let x=_,T=E;x<T;x+=3){let S=a.getX(x),m=a.getX(x+1),b=a.getX(x+2);s=Yc(this,g,e,n,l,u,h,S,m,b),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=v.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),M=Math.min(a.count,d.start+d.count);for(let v=p,g=M;v<g;v+=3){let _=a.getX(v),E=a.getX(v+1),x=a.getX(v+2);s=Yc(this,o,e,n,l,u,h,_,E,x),s&&(s.faceIndex=Math.floor(v/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,M=f.length;p<M;p++){let v=f[p],g=o[v.materialIndex],_=Math.max(v.start,d.start),E=Math.min(c.count,Math.min(v.start+v.count,d.start+d.count));for(let x=_,T=E;x<T;x+=3){let S=x,m=x+1,b=x+2;s=Yc(this,g,e,n,l,u,h,S,m,b),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=v.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),M=Math.min(c.count,d.start+d.count);for(let v=p,g=M;v<g;v+=3){let _=v,E=v+1,x=v+2;s=Yc(this,o,e,n,l,u,h,_,E,x),s&&(s.faceIndex=Math.floor(v/3),t.push(s))}}}};function rx(i,e,t,n,s,r,o,a){let c;if(e.side===zn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===$i,a),c===null)return null;Xc.copy(a),Xc.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Xc);return l<t.near||l>t.far?null:{distance:l,point:Xc.clone(),object:i}}function Yc(i,e,t,n,s,r,o,a,c,l){i.getVertexAttribute("position",a,Bc),i.getVertexAttribute("position",c,Hc),i.getVertexAttribute("position",l,kc);let u=rx(i,e,t,n,Bc,Hc,kc,yp);if(u){let h=new k;_o.getBarycoord(yp,Bc,Hc,kc,h),s&&(i.getVertexAttribute("uv",a,Gc),i.getVertexAttribute("uv",c,Vc),i.getVertexAttribute("uv",l,Wc),u.uv=new xe().addScaledVector(Gc,h.x).addScaledVector(Vc,h.y).addScaledVector(Wc,h.z)),r&&(i.getVertexAttribute("uv1",a,Gc),i.getVertexAttribute("uv1",c,Vc),i.getVertexAttribute("uv1",l,Wc),u.uv1=new xe().addScaledVector(Gc,h.x).addScaledVector(Vc,h.y).addScaledVector(Wc,h.z)),o&&(i.getVertexAttribute("normal",a,xp),i.getVertexAttribute("normal",c,vp),i.getVertexAttribute("normal",l,_p),u.normal=new k().addScaledVector(xp,h.x).addScaledVector(vp,h.y).addScaledVector(_p,h.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new k,materialIndex:0};_o.getNormal(Bc,Hc,kc,f.normal),u.face=f,u.barycoord=h}return u}var aa=new Et,Mp=new Et,bp=new Et,Sp=new Et,ca=new Et,Zc=new k,Eh=new si,Ep=new rt,Th=new Sr,Sa=class extends gt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Lh,this.bindMatrix=new rt,this.bindMatrixInverse=new rt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Jn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Zc),this.boundingBox.expandByPoint(Zc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new si),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Zc),this.boundingSphere.expandByPoint(Zc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Eh.copy(this.boundingSphere),Eh.applyMatrix4(s),e.ray.intersectsSphere(Eh)!==!1&&(Ep.copy(s).invert(),Th.copy(e.ray).applyMatrix4(Ep),!(this.boundingBox!==null&&Th.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Th)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(ca.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,ca),n.x=ca.x,n.y=ca.y,n.z=ca.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Et,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Lh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===xm?this.bindMatrixInverse.copy(this.bindMatrix).invert():tt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Mp.fromBufferAttribute(s.attributes.skinIndex,e),bp.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(aa.copy(t),t.set(0,0,0,0)):(aa.set(t.x,t.y,t.z,1),t.set(0,0,0)),aa.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=bp.getComponent(r);if(o!==0){let a=Mp.getComponent(r);Sp.copy(aa).applyMatrix4(n.boneInverses[a]).applyMatrix4(n.bones[a].matrixWorld),t.addScaledVector(Sp,o)}}return t.isVector4&&(t.w=aa.w),t.applyMatrix4(this.bindMatrixInverse)}},yo=class extends $t{constructor(){super(),this.isBone=!0,this.type="Bone"}},Mo=class extends An{constructor(e=null,t=1,n=1,s,r,o,a,c,l=Yt,u=Yt,h,f){super(null,o,a,c,l,u,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Tp=new rt,ox=new rt,Ea=class i{constructor(e=[],t=[]){this.uuid=Bi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){tt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new rt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new rt;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:ox;Tp.multiplyMatrices(a,t[r]),Tp.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Mo(t,e,e,Ti,Xn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(tt("Skeleton: No bone found with UUID:",r),o=new yo),this.bones.push(o),this.boneInverses.push(new rt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},Rn=class extends Xt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ro=new rt,wp=new rt,Kc=[],Ap=new Jn,ax=new rt,la=new gt,ua=new si,Qn=class extends gt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Rn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,ax)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Jn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ro),Ap.copy(e.boundingBox).applyMatrix4(ro),this.boundingBox.union(Ap)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new si),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ro),ua.copy(e.boundingSphere).applyMatrix4(ro),this.boundingSphere.union(ua)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(la.geometry=this.geometry,la.material=this.material,la.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ua.copy(this.boundingSphere),ua.applyMatrix4(n),e.ray.intersectsSphere(ua)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ro),wp.multiplyMatrices(n,ro),la.matrixWorld=wp,la.raycast(e,Kc);for(let o=0,a=Kc.length;o<a;o++){let c=Kc[o];c.instanceId=r,c.object=this,t.push(c)}Kc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Rn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Mo(new Float32Array(s*this.count),s,this.count,Uo,Xn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;return r[c]=a,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},pr=new si,cx=new xe(.5,.5),jc=new k,Ws=class{constructor(e=new Ui,t=new Ui,n=new Ui,s=new Ui,r=new Ui,o=new Ui){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Mi,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],h=r[5],f=r[6],d=r[7],p=r[8],M=r[9],v=r[10],g=r[11],_=r[12],E=r[13],x=r[14],T=r[15];if(s[0].setComponents(l-o,d-u,g-p,T-_).normalize(),s[1].setComponents(l+o,d+u,g+p,T+_).normalize(),s[2].setComponents(l+a,d+h,g+M,T+E).normalize(),s[3].setComponents(l-a,d-h,g-M,T-E).normalize(),n)s[4].setComponents(c,f,v,x).normalize(),s[5].setComponents(l-c,d-f,g-v,T-x).normalize();else if(s[4].setComponents(l-c,d-f,g-v,T-x).normalize(),t===Mi)s[5].setComponents(l+c,d+f,g+v,T+x).normalize();else if(t===fo)s[5].setComponents(c,f,v,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),pr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),pr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(pr)}intersectsSprite(e){pr.center.set(0,0,0);let t=cx.distanceTo(e.center);return pr.radius=.7071067811865476+t,pr.applyMatrix4(e.matrixWorld),this.intersectsSphere(pr)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(jc.x=s.normal.x>0?e.max.x:e.min.x,jc.y=s.normal.y>0?e.max.y:e.min.y,jc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(jc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Rp=new rt,xl=class i{constructor(){this.coordinateSystem=Mi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Rp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ws),n[s].setFromProjectionMatrix(Rp,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ws),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var _s=class extends Wn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new De(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},vl=new k,_l=new k,Cp=new rt,ha=new Sr,$c=new si,wh=new k,Ip=new k,Er=class extends $t{constructor(e=new vt,t=new _s){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)vl.fromBufferAttribute(t,s-1),_l.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=vl.distanceTo(_l);e.setAttribute("lineDistance",new nt(n,1))}else tt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),$c.copy(n.boundingSphere),$c.applyMatrix4(s),$c.radius+=r,e.ray.intersectsSphere($c)===!1)return;Cp.copy(s).invert(),ha.copy(e.ray).applyMatrix4(Cp);let a=r/s.getMaxScaleOnAxis(),c=a*a,l=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let M=d,v=p-1;M<v;M+=l){let g=u.getX(M),_=u.getX(M+1),E=Jc(this,e,ha,c,g,_,M);E&&t.push(E)}if(this.isLineLoop){let M=u.getX(p-1),v=u.getX(d),g=Jc(this,e,ha,c,M,v,p-1);g&&t.push(g)}}else{let d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let M=d,v=p-1;M<v;M+=l){let g=Jc(this,e,ha,c,M,M+1,M);g&&t.push(g)}if(this.isLineLoop){let M=Jc(this,e,ha,c,p-1,d,p-1);M&&t.push(M)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Jc(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(vl.fromBufferAttribute(a,s),_l.fromBufferAttribute(a,r),t.distanceSqToSegment(vl,_l,wh,Ip)>n)return;wh.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(wh);if(!(l<e.near||l>e.far))return{distance:l,point:Ip.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Pp=new k,Lp=new k,qs=class extends Er{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Pp.fromBufferAttribute(t,s),Lp.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Pp.distanceTo(Lp);e.setAttribute("lineDistance",new nt(n,1))}else tt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ta=class extends Er{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},bo=class extends Wn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new De(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Np=new rt,zh=new Sr,Qc=new si,el=new k,Tr=class extends $t{constructor(e=new vt,t=new bo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Qc.copy(n.boundingSphere),Qc.applyMatrix4(s),Qc.radius+=r,e.ray.intersectsSphere(Qc)===!1)return;Np.copy(s).invert(),zh.copy(e.ray).applyMatrix4(Np);let a=r/s.getMaxScaleOnAxis(),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let p=f,M=d;p<M;p++){let v=l.getX(p);el.fromBufferAttribute(h,v),Dp(el,v,c,s,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let p=f,M=d;p<M;p++)el.fromBufferAttribute(h,p),Dp(el,p,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Dp(i,e,t,n,s,r,o){let a=zh.distanceSqToPoint(i);if(a<t){let c=new k;zh.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var wa=class extends An{constructor(e=[],t=Is,n,s,r,o,a,c,l,u){super(e,t,n,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},hi=class extends An{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ys=class extends An{constructor(e,t,n=Oi,s,r,o,a=Yt,c=Yt,l,u=Yi,h=1){if(u!==Yi&&u!==Qi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,s,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new go(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Aa=class extends ys{constructor(e,t=Oi,n=Is,s,r,o=Yt,a=Yt,c,l=Yi){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,s,r,o,a,c,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ra=class extends An{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},_t=class i extends vt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],h=[],f=0,d=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,s,o,2),p("x","z","y",1,-1,e,n,-t,s,o,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new nt(l,3)),this.setAttribute("normal",new nt(u,3)),this.setAttribute("uv",new nt(h,2));function p(M,v,g,_,E,x,T,S,m,b,R){let C=x/m,N=T/b,G=x/2,H=T/2,V=S/2,I=m+1,U=b+1,z=0,L=0,O=new k;for(let W=0;W<U;W++){let ee=W*N-H;for(let ie=0;ie<I;ie++){let Ae=ie*C-G;O[M]=Ae*_,O[v]=ee*E,O[g]=V,l.push(O.x,O.y,O.z),O[M]=0,O[v]=0,O[g]=S>0?1:-1,u.push(O.x,O.y,O.z),h.push(ie/m),h.push(1-W/b),z+=1}}for(let W=0;W<b;W++)for(let ee=0;ee<m;ee++){let ie=f+ee+I*W,Ae=f+ee+I*(W+1),K=f+(ee+1)+I*(W+1),ge=f+(ee+1)+I*W;c.push(ie,Ae,ge),c.push(Ae,K,ge),L+=6}a.addGroup(d,L,R),d+=L,f+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Mn=class i extends vt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],d=[],p=0,M=[],v=n/2,g=0;_(),o===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(u),this.setAttribute("position",new nt(h,3)),this.setAttribute("normal",new nt(f,3)),this.setAttribute("uv",new nt(d,2));function _(){let x=new k,T=new k,S=0,m=(t-e)/n;for(let b=0;b<=r;b++){let R=[],C=b/r,N=C*(t-e)+e;for(let G=0;G<=s;G++){let H=G/s,V=H*c+a,I=Math.sin(V),U=Math.cos(V);T.x=N*I,T.y=-C*n+v,T.z=N*U,h.push(T.x,T.y,T.z),x.set(I,m,U).normalize(),f.push(x.x,x.y,x.z),d.push(H,1-C),R.push(p++)}M.push(R)}for(let b=0;b<s;b++)for(let R=0;R<r;R++){let C=M[R][b],N=M[R+1][b],G=M[R+1][b+1],H=M[R][b+1];(e>0||R!==0)&&(u.push(C,N,H),S+=3),(t>0||R!==r-1)&&(u.push(N,G,H),S+=3)}l.addGroup(g,S,0),g+=S}function E(x){let T=p,S=new xe,m=new k,b=0,R=x===!0?e:t,C=x===!0?1:-1;for(let G=1;G<=s;G++)h.push(0,v*C,0),f.push(0,C,0),d.push(.5,.5),p++;let N=p;for(let G=0;G<=s;G++){let V=G/s*c+a,I=Math.cos(V),U=Math.sin(V);m.x=R*U,m.y=v*C,m.z=R*I,h.push(m.x,m.y,m.z),f.push(0,C,0),S.x=I*.5+.5,S.y=U*.5*C+.5,d.push(S.x,S.y),p++}for(let G=0;G<s;G++){let H=T+G,V=N+G;x===!0?u.push(V,V+1,H):u.push(V+1,V,H),b+=3}l.addGroup(g,b,x===!0?1:2),g+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var yl=class i extends vt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),l(n),u(),this.setAttribute("position",new nt(r,3)),this.setAttribute("normal",new nt(r.slice(),3)),this.setAttribute("uv",new nt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let E=new k,x=new k,T=new k;for(let S=0;S<t.length;S+=3)d(t[S+0],E),d(t[S+1],x),d(t[S+2],T),c(E,x,T,_)}function c(_,E,x,T){let S=T+1,m=[];for(let b=0;b<=S;b++){m[b]=[];let R=_.clone().lerp(x,b/S),C=E.clone().lerp(x,b/S),N=S-b;for(let G=0;G<=N;G++)G===0&&b===S?m[b][G]=R:m[b][G]=R.clone().lerp(C,G/N)}for(let b=0;b<S;b++)for(let R=0;R<2*(S-b)-1;R++){let C=Math.floor(R/2);R%2===0?(f(m[b][C+1]),f(m[b+1][C]),f(m[b][C])):(f(m[b][C+1]),f(m[b+1][C+1]),f(m[b+1][C]))}}function l(_){let E=new k;for(let x=0;x<r.length;x+=3)E.x=r[x+0],E.y=r[x+1],E.z=r[x+2],E.normalize().multiplyScalar(_),r[x+0]=E.x,r[x+1]=E.y,r[x+2]=E.z}function u(){let _=new k;for(let E=0;E<r.length;E+=3){_.x=r[E+0],_.y=r[E+1],_.z=r[E+2];let x=v(_)/2/Math.PI+.5,T=g(_)/Math.PI+.5;o.push(x,1-T)}p(),h()}function h(){for(let _=0;_<o.length;_+=6){let E=o[_+0],x=o[_+2],T=o[_+4],S=Math.max(E,x,T),m=Math.min(E,x,T);S>.9&&m<.1&&(E<.2&&(o[_+0]+=1),x<.2&&(o[_+2]+=1),T<.2&&(o[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function d(_,E){let x=_*3;E.x=e[x+0],E.y=e[x+1],E.z=e[x+2]}function p(){let _=new k,E=new k,x=new k,T=new k,S=new xe,m=new xe,b=new xe;for(let R=0,C=0;R<r.length;R+=9,C+=6){_.set(r[R+0],r[R+1],r[R+2]),E.set(r[R+3],r[R+4],r[R+5]),x.set(r[R+6],r[R+7],r[R+8]),S.set(o[C+0],o[C+1]),m.set(o[C+2],o[C+3]),b.set(o[C+4],o[C+5]),T.copy(_).add(E).add(x).divideScalar(3);let N=v(T);M(S,C+0,_,N),M(m,C+2,E,N),M(b,C+4,x,N)}}function M(_,E,x,T){T<0&&_.x===1&&(o[E]=_.x-1),x.x===0&&x.z===0&&(o[E]=T/2/Math.PI+.5)}function v(_){return Math.atan2(_.z,-_.x)}function g(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var fi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){tt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let u=n[s],f=n[s+1]-u,d=(o-u)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new xe:new k);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new k,s=[],r=[],o=[],a=new k,c=new rt;for(let d=0;d<=e;d++){let p=d/e;s[d]=this.getTangentAt(p,new k)}r[0]=new k,o[0]=new k;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(St(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(St(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},So=class extends fi{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new xe){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*u-d*h+this.aX,l=f*h+d*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ml=class extends So{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Mf(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,h){let f=(o-r)/l-(a-r)/(l+u)+(a-o)/u,d=(a-o)/u-(c-o)/(u+h)+(c-a)/h;f*=u,d*=u,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Fp=new k,Up=new k,Ah=new Mf,Rh=new Mf,Ch=new Mf,Ms=class extends fi{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new k){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(Up.subVectors(s[0],s[1]).add(s[0]),l=Up);let h=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Fp.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Fp),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(h),d),M=Math.pow(h.distanceToSquared(f),d),v=Math.pow(f.distanceToSquared(u),d);M<1e-4&&(M=1),p<1e-4&&(p=M),v<1e-4&&(v=M),Ah.initNonuniformCatmullRom(l.x,h.x,f.x,u.x,p,M,v),Rh.initNonuniformCatmullRom(l.y,h.y,f.y,u.y,p,M,v),Ch.initNonuniformCatmullRom(l.z,h.z,f.z,u.z,p,M,v)}else this.curveType==="catmullrom"&&(Ah.initCatmullRom(l.x,h.x,f.x,u.x,this.tension),Rh.initCatmullRom(l.y,h.y,f.y,u.y,this.tension),Ch.initCatmullRom(l.z,h.z,f.z,u.z,this.tension));return n.set(Ah.calc(c),Rh.calc(c),Ch.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new k().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function zp(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function lx(i,e){let t=1-i;return t*t*e}function ux(i,e){return 2*(1-i)*i*e}function hx(i,e){return i*i*e}function ga(i,e,t,n){return lx(i,e)+ux(i,t)+hx(i,n)}function fx(i,e){let t=1-i;return t*t*t*e}function dx(i,e){let t=1-i;return 3*t*t*i*e}function px(i,e){return 3*(1-i)*i*i*e}function mx(i,e){return i*i*i*e}function xa(i,e,t,n,s){return fx(i,e)+dx(i,t)+px(i,n)+mx(i,s)}var Ca=class extends fi{constructor(e=new xe,t=new xe,n=new xe,s=new xe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new xe){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(xa(e,s.x,r.x,o.x,a.x),xa(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},bl=class extends fi{constructor(e=new k,t=new k,n=new k,s=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new k){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(xa(e,s.x,r.x,o.x,a.x),xa(e,s.y,r.y,o.y,a.y),xa(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ia=class extends fi{constructor(e=new xe,t=new xe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new xe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new xe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Sl=class extends fi{constructor(e=new k,t=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new k){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new k){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Pa=class extends fi{constructor(e=new xe,t=new xe,n=new xe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new xe){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(ga(e,s.x,r.x,o.x),ga(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},La=class extends fi{constructor(e=new k,t=new k,n=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new k){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(ga(e,s.x,r.x,o.x),ga(e,s.y,r.y,o.y),ga(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Na=class extends fi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new xe){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(zp(a,c.x,l.x,u.x,h.x),zp(a,c.y,l.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new xe().fromArray(s))}return this}},El=Object.freeze({__proto__:null,ArcCurve:Ml,CatmullRomCurve3:Ms,CubicBezierCurve:Ca,CubicBezierCurve3:bl,EllipseCurve:So,LineCurve:Ia,LineCurve3:Sl,QuadraticBezierCurve:Pa,QuadraticBezierCurve3:La,SplineCurve:Na}),Tl=class extends fi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new El[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new El[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Da=class extends Tl{constructor(e){super(),this.type="Path",this.currentPoint=new xe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ia(this.currentPoint.clone(),new xe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Pa(this.currentPoint.clone(),new xe(e,t),new xe(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Ca(this.currentPoint.clone(),new xe(e,t),new xe(n,s),new xe(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Na(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,n,s,r,o,a,c),this}absellipse(e,t,n,s,r,o,a,c){let l=new So(e,t,n,s,r,o,a,c);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Eo=class extends Da{constructor(e){super(e),this.uuid=Bi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Da().fromJSON(s))}return this}};function gx(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Nm(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=Mx(i,e,r,t)),i.length>80*t){a=i[0],c=i[1];let u=a,h=c;for(let f=t;f<s;f+=t){let d=i[f],p=i[f+1];d<a&&(a=d),p<c&&(c=p),d>u&&(u=d),p>h&&(h=p)}l=Math.max(u-a,h-c),l=l!==0?32767/l:0}return Fa(r,o,t,a,c,l,0),o}function Nm(i,e,t,n,s){let r;if(s===Lx(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=Op(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Op(o/n|0,i[o],i[o+1],r);return r&&To(r,r.next)&&(za(r),r=r.next),r}function wr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(To(t,t.next)||cn(t.prev,t,t.next)===0)){if(za(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Fa(i,e,t,n,s,r,o){if(!i)return;!o&&r&&wx(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?vx(i,n,s,r):xx(i)){e.push(c.i,i.i,l.i),za(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=_x(wr(i),e),Fa(i,e,t,n,s,r,2)):o===2&&yx(i,e,t,n,s,r):Fa(wr(i),e,t,n,s,r,1);break}}}function xx(i){let e=i.prev,t=i,n=i.next;if(cn(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,u=Math.min(s,r,o),h=Math.min(a,c,l),f=Math.max(s,r,o),d=Math.max(a,c,l),p=n.next;for(;p!==e;){if(p.x>=u&&p.x<=f&&p.y>=h&&p.y<=d&&fa(s,a,r,c,o,l,p.x,p.y)&&cn(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function vx(i,e,t,n){let s=i.prev,r=i,o=i.next;if(cn(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,u=s.y,h=r.y,f=o.y,d=Math.min(a,c,l),p=Math.min(u,h,f),M=Math.max(a,c,l),v=Math.max(u,h,f),g=Oh(d,p,e,t,n),_=Oh(M,v,e,t,n),E=i.prevZ,x=i.nextZ;for(;E&&E.z>=g&&x&&x.z<=_;){if(E.x>=d&&E.x<=M&&E.y>=p&&E.y<=v&&E!==s&&E!==o&&fa(a,u,c,h,l,f,E.x,E.y)&&cn(E.prev,E,E.next)>=0||(E=E.prevZ,x.x>=d&&x.x<=M&&x.y>=p&&x.y<=v&&x!==s&&x!==o&&fa(a,u,c,h,l,f,x.x,x.y)&&cn(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;E&&E.z>=g;){if(E.x>=d&&E.x<=M&&E.y>=p&&E.y<=v&&E!==s&&E!==o&&fa(a,u,c,h,l,f,E.x,E.y)&&cn(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;x&&x.z<=_;){if(x.x>=d&&x.x<=M&&x.y>=p&&x.y<=v&&x!==s&&x!==o&&fa(a,u,c,h,l,f,x.x,x.y)&&cn(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function _x(i,e){let t=i;do{let n=t.prev,s=t.next.next;!To(n,s)&&Fm(n,t,t.next,s)&&Ua(n,s)&&Ua(s,n)&&(e.push(n.i,t.i,s.i),za(t),za(t.next),t=i=s),t=t.next}while(t!==i);return wr(t)}function yx(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Cx(o,a)){let c=Um(o,a);o=wr(o,o.next),c=wr(c,c.next),Fa(o,e,t,n,s,r,0),Fa(c,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Mx(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,c=r<o-1?e[r+1]*n:i.length,l=Nm(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(Rx(l))}s.sort(bx);for(let r=0;r<s.length;r++)t=Sx(s[r],t);return t}function bx(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Sx(i,e){let t=Ex(i,e);if(!t)return e;let n=Um(t,i);return wr(n,n.next),wr(t,t.next)}function Ex(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(To(i,t))return t;do{if(To(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>r&&(r=h,o=t.x<t.next.x?t:t.next,h===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,u=1/0;t=o;do{if(n>=t.x&&t.x>=c&&n!==t.x&&Dm(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let h=Math.abs(s-t.y)/(n-t.x);Ua(t,i)&&(h<u||h===u&&(t.x>o.x||t.x===o.x&&Tx(o,t)))&&(o=t,u=h)}t=t.next}while(t!==a);return o}function Tx(i,e){return cn(i.prev,i,e.prev)<0&&cn(e.next,i,i.next)<0}function wx(i,e,t,n){let s=i;do s.z===0&&(s.z=Oh(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Ax(s)}function Ax(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Oh(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Rx(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Dm(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function fa(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Dm(i,e,t,n,s,r,o,a)}function Cx(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Ix(i,e)&&(Ua(i,e)&&Ua(e,i)&&Px(i,e)&&(cn(i.prev,i,e.prev)||cn(i,e.prev,e))||To(i,e)&&cn(i.prev,i,i.next)>0&&cn(e.prev,e,e.next)>0)}function cn(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function To(i,e){return i.x===e.x&&i.y===e.y}function Fm(i,e,t,n){let s=nl(cn(i,e,t)),r=nl(cn(i,e,n)),o=nl(cn(t,n,i)),a=nl(cn(t,n,e));return!!(s!==r&&o!==a||s===0&&tl(i,t,e)||r===0&&tl(i,n,e)||o===0&&tl(t,i,n)||a===0&&tl(t,e,n))}function tl(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function nl(i){return i>0?1:i<0?-1:0}function Ix(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Fm(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Ua(i,e){return cn(i.prev,i,i.next)<0?cn(i,e,i.next)>=0&&cn(i,i.prev,e)>=0:cn(i,e,i.prev)<0||cn(i,i.next,e)<0}function Px(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Um(i,e){let t=Bh(i.i,i.x,i.y),n=Bh(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Op(i,e,t,n){let s=Bh(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function za(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Bh(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Lx(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Hh=class{static triangulate(e,t,n=2){return gx(e,t,n)}},mr=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Bp(e),Hp(n,e);let o=e.length;t.forEach(Bp);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,Hp(n,t[c]);let a=Hh.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Bp(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Hp(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Oa=class i extends vt{constructor(e=new Eo([new xe(.5,.5),new xe(-.5,.5),new xe(-.5,-.5),new xe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new nt(s,3)),this.setAttribute("uv",new nt(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,M=t.bevelOffset!==void 0?t.bevelOffset:0,v=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:Nx,E,x=!1,T,S,m,b;if(g){E=g.getSpacedPoints(u),x=!0,f=!1;let ae=g.isCatmullRomCurve3?g.closed:!1;T=g.computeFrenetFrames(u,ae),S=new k,m=new k,b=new k}f||(v=0,d=0,p=0,M=0);let R=a.extractPoints(l),C=R.shape,N=R.holes;!mr.isClockWise(C)&&(C=C.reverse());for(let ae=0,ye=N.length;ae<ye;ae++){let Re=N[ae];mr.isClockWise(Re)&&(N[ae]=Re.reverse())}function H(ae){let Re=10000000000000001e-36,ke=ae[0];for(let Pe=1;Pe<=ae.length;Pe++){let at=Pe%ae.length,Je=ae[at],pt=Je.x-ke.x,bt=Je.y-ke.y,It=pt*pt+bt*bt,q=Math.max(Math.abs(Je.x),Math.abs(Je.y),Math.abs(ke.x),Math.abs(ke.y)),Kt=Re*q*q;if(It<=Kt){ae.splice(at,1),Pe--;continue}ke=Je}}H(C),N.forEach(H);let V=N.length,I=C;for(let ae=0;ae<V;ae++){let ye=N[ae];C=C.concat(ye)}function U(ae,ye,Re){return ye||ot("ExtrudeGeometry: vec does not exist"),ae.clone().addScaledVector(ye,Re)}let z=C.length;function L(ae,ye,Re){let ke,Pe,at,Je=ae.x-ye.x,pt=ae.y-ye.y,bt=Re.x-ae.x,It=Re.y-ae.y,q=Je*Je+pt*pt,Kt=Je*It-pt*bt;if(Math.abs(Kt)>Number.EPSILON){let j=Math.sqrt(q),Me=Math.sqrt(bt*bt+It*It),te=ye.x-pt/j,Ve=ye.y+Je/j,Ne=Re.x-It/Me,Fe=Re.y+bt/Me,F=((Ne-te)*It-(Fe-Ve)*bt)/(Je*It-pt*bt);ke=te+Je*F-ae.x,Pe=Ve+pt*F-ae.y;let A=ke*ke+Pe*Pe;if(A<=2)return new xe(ke,Pe);at=Math.sqrt(A/2)}else{let j=!1;Je>Number.EPSILON?bt>Number.EPSILON&&(j=!0):Je<-Number.EPSILON?bt<-Number.EPSILON&&(j=!0):Math.sign(pt)===Math.sign(It)&&(j=!0),j?(ke=-pt,Pe=Je,at=Math.sqrt(q)):(ke=Je,Pe=pt,at=Math.sqrt(q/2))}return new xe(ke/at,Pe/at)}let O=[];for(let ae=0,ye=I.length,Re=ye-1,ke=ae+1;ae<ye;ae++,Re++,ke++)Re===ye&&(Re=0),ke===ye&&(ke=0),O[ae]=L(I[ae],I[Re],I[ke]);let W=[],ee,ie=O.concat();for(let ae=0,ye=V;ae<ye;ae++){let Re=N[ae];ee=[];for(let ke=0,Pe=Re.length,at=Pe-1,Je=ke+1;ke<Pe;ke++,at++,Je++)at===Pe&&(at=0),Je===Pe&&(Je=0),ee[ke]=L(Re[ke],Re[at],Re[Je]);W.push(ee),ie=ie.concat(ee)}let Ae;if(v===0)Ae=mr.triangulateShape(I,N);else{let ae=[],ye=[];for(let Re=0;Re<v;Re++){let ke=Re/v,Pe=d*Math.cos(ke*Math.PI/2),at=p*Math.sin(ke*Math.PI/2)+M;for(let Je=0,pt=I.length;Je<pt;Je++){let bt=U(I[Je],O[Je],at);Se(bt.x,bt.y,-Pe),ke===0&&ae.push(bt)}for(let Je=0,pt=V;Je<pt;Je++){let bt=N[Je];ee=W[Je];let It=[];for(let q=0,Kt=bt.length;q<Kt;q++){let j=U(bt[q],ee[q],at);Se(j.x,j.y,-Pe),ke===0&&It.push(j)}ke===0&&ye.push(It)}}Ae=mr.triangulateShape(ae,ye)}let K=Ae.length,ge=p+M;for(let ae=0;ae<z;ae++){let ye=f?U(C[ae],ie[ae],ge):C[ae];x?(m.copy(T.normals[0]).multiplyScalar(ye.x),S.copy(T.binormals[0]).multiplyScalar(ye.y),b.copy(E[0]).add(m).add(S),Se(b.x,b.y,b.z)):Se(ye.x,ye.y,0)}for(let ae=1;ae<=u;ae++)for(let ye=0;ye<z;ye++){let Re=f?U(C[ye],ie[ye],ge):C[ye];x?(m.copy(T.normals[ae]).multiplyScalar(Re.x),S.copy(T.binormals[ae]).multiplyScalar(Re.y),b.copy(E[ae]).add(m).add(S),Se(b.x,b.y,b.z)):Se(Re.x,Re.y,h/u*ae)}for(let ae=v-1;ae>=0;ae--){let ye=ae/v,Re=d*Math.cos(ye*Math.PI/2),ke=p*Math.sin(ye*Math.PI/2)+M;for(let Pe=0,at=I.length;Pe<at;Pe++){let Je=U(I[Pe],O[Pe],ke);Se(Je.x,Je.y,h+Re)}for(let Pe=0,at=N.length;Pe<at;Pe++){let Je=N[Pe];ee=W[Pe];for(let pt=0,bt=Je.length;pt<bt;pt++){let It=U(Je[pt],ee[pt],ke);x?Se(It.x,It.y+E[u-1].y,E[u-1].x+Re):Se(It.x,It.y,h+Re)}}}Ce(),Ge();function Ce(){let ae=s.length/3;if(f){let ye=0,Re=z*ye;for(let ke=0;ke<K;ke++){let Pe=Ae[ke];et(Pe[2]+Re,Pe[1]+Re,Pe[0]+Re)}ye=u+v*2,Re=z*ye;for(let ke=0;ke<K;ke++){let Pe=Ae[ke];et(Pe[0]+Re,Pe[1]+Re,Pe[2]+Re)}}else{for(let ye=0;ye<K;ye++){let Re=Ae[ye];et(Re[2],Re[1],Re[0])}for(let ye=0;ye<K;ye++){let Re=Ae[ye];et(Re[0]+z*u,Re[1]+z*u,Re[2]+z*u)}}n.addGroup(ae,s.length/3-ae,0)}function Ge(){let ae=s.length/3,ye=0;_e(I,ye),ye+=I.length;for(let Re=0,ke=N.length;Re<ke;Re++){let Pe=N[Re];_e(Pe,ye),ye+=Pe.length}n.addGroup(ae,s.length/3-ae,1)}function _e(ae,ye){let Re=ae.length;for(;--Re>=0;){let ke=Re,Pe=Re-1;Pe<0&&(Pe=ae.length-1);for(let at=0,Je=u+v*2;at<Je;at++){let pt=z*at,bt=z*(at+1),It=ye+ke+pt,q=ye+Pe+pt,Kt=ye+Pe+bt,j=ye+ke+bt;ze(It,q,Kt,j)}}}function Se(ae,ye,Re){c.push(ae),c.push(ye),c.push(Re)}function et(ae,ye,Re){Ye(ae),Ye(ye),Ye(Re);let ke=s.length/3,Pe=_.generateTopUV(n,s,ke-3,ke-2,ke-1);Ke(Pe[0]),Ke(Pe[1]),Ke(Pe[2])}function ze(ae,ye,Re,ke){Ye(ae),Ye(ye),Ye(ke),Ye(ye),Ye(Re),Ye(ke);let Pe=s.length/3,at=_.generateSideWallUV(n,s,Pe-6,Pe-3,Pe-2,Pe-1);Ke(at[0]),Ke(at[1]),Ke(at[3]),Ke(at[1]),Ke(at[2]),Ke(at[3])}function Ye(ae){s.push(c[ae*3+0]),s.push(c[ae*3+1]),s.push(c[ae*3+2])}function Ke(ae){r.push(ae.x),r.push(ae.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Dx(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new El[s.type]().fromJSON(s)),new i(n,e.options)}},Nx={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[s*3],u=e[s*3+1];return[new xe(r,o),new xe(a,c),new xe(l,u)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],u=e[n*3+1],h=e[n*3+2],f=e[s*3],d=e[s*3+1],p=e[s*3+2],M=e[r*3],v=e[r*3+1],g=e[r*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new xe(o,1-c),new xe(l,1-h),new xe(f,1-p),new xe(M,1-g)]:[new xe(a,1-c),new xe(u,1-h),new xe(d,1-p),new xe(v,1-g)]}};function Dx(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var wo=class i extends yl{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Ba=class i extends vt{constructor(e=[new xe(0,-.5),new xe(.5,0),new xe(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=St(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],u=1/t,h=new k,f=new xe,d=new k,p=new k,M=new k,v=0,g=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:v=e[_+1].x-e[_].x,g=e[_+1].y-e[_].y,d.x=g*1,d.y=-v,d.z=g*0,M.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:M.normalize(),c.push(M.x,M.y,M.z);break;default:v=e[_+1].x-e[_].x,g=e[_+1].y-e[_].y,d.x=g*1,d.y=-v,d.z=g*0,p.copy(d),d.x+=M.x,d.y+=M.y,d.z+=M.z,d.normalize(),c.push(d.x,d.y,d.z),M.copy(p)}for(let _=0;_<=t;_++){let E=n+_*u*s,x=Math.sin(E),T=Math.cos(E);for(let S=0;S<=e.length-1;S++){h.x=e[S].x*x,h.y=e[S].y,h.z=e[S].x*T,o.push(h.x,h.y,h.z),f.x=_/t,f.y=S/(e.length-1),a.push(f.x,f.y);let m=c[3*S+0]*x,b=c[3*S+1],R=c[3*S+0]*T;l.push(m,b,R)}}for(let _=0;_<t;_++)for(let E=0;E<e.length-1;E++){let x=E+_*e.length,T=x,S=x+e.length,m=x+e.length+1,b=x+1;r.push(T,S,b),r.push(m,b,S)}this.setIndex(r),this.setAttribute("position",new nt(o,3)),this.setAttribute("uv",new nt(a,2)),this.setAttribute("normal",new nt(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var bn=class i extends vt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,h=e/a,f=t/c,d=[],p=[],M=[],v=[];for(let g=0;g<u;g++){let _=g*f-o;for(let E=0;E<l;E++){let x=E*h-r;p.push(x,-_,0),M.push(0,0,1),v.push(E/a),v.push(1-g/c)}}for(let g=0;g<c;g++)for(let _=0;_<a;_++){let E=_+l*g,x=_+l*(g+1),T=_+1+l*(g+1),S=_+1+l*g;d.push(E,x,S),d.push(x,T,S)}this.setIndex(d),this.setAttribute("position",new nt(p,3)),this.setAttribute("normal",new nt(M,3)),this.setAttribute("uv",new nt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var bs=class i extends vt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],h=new k,f=new k,d=[],p=[],M=[],v=[];for(let g=0;g<=n;g++){let _=[],E=g/n,x=o+E*a,T=e*Math.cos(x),S=Math.sqrt(e*e-T*T),m=0;g===0&&o===0?m=.5/t:g===n&&c===Math.PI&&(m=-.5/t);for(let b=0;b<=t;b++){let R=b/t,C=s+R*r;h.x=-S*Math.cos(C),h.y=T,h.z=S*Math.sin(C),p.push(h.x,h.y,h.z),f.copy(h).normalize(),M.push(f.x,f.y,f.z),v.push(R+m,1-E),_.push(l++)}u.push(_)}for(let g=0;g<n;g++)for(let _=0;_<t;_++){let E=u[g][_+1],x=u[g][_],T=u[g+1][_],S=u[g+1][_+1];(g!==0||o>0)&&d.push(E,x,S),(g!==n-1||c<Math.PI)&&d.push(x,T,S)}this.setIndex(d),this.setAttribute("position",new nt(p,3)),this.setAttribute("normal",new nt(M,3)),this.setAttribute("uv",new nt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Xs=class i extends vt{constructor(e=new La(new k(-1,-1,0),new k(-1,1,0),new k(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new k,c=new k,l=new xe,u=new k,h=[],f=[],d=[],p=[];M(),this.setIndex(p),this.setAttribute("position",new nt(h,3)),this.setAttribute("normal",new nt(f,3)),this.setAttribute("uv",new nt(d,2));function M(){for(let E=0;E<t;E++)v(E);v(r===!1?t:0),_(),g()}function v(E){u=e.getPointAt(E/t,u);let x=o.normals[E],T=o.binormals[E];for(let S=0;S<=s;S++){let m=S/s*Math.PI*2,b=Math.sin(m),R=-Math.cos(m);c.x=R*x.x+b*T.x,c.y=R*x.y+b*T.y,c.z=R*x.z+b*T.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=u.x+n*c.x,a.y=u.y+n*c.y,a.z=u.z+n*c.z,h.push(a.x,a.y,a.z)}}function g(){for(let E=1;E<=t;E++)for(let x=1;x<=s;x++){let T=(s+1)*(E-1)+(x-1),S=(s+1)*E+(x-1),m=(s+1)*E+x,b=(s+1)*(E-1)+x;p.push(T,S,b),p.push(S,m,b)}}function _(){for(let E=0;E<=t;E++)for(let x=0;x<=s;x++)l.x=E/t,l.y=x/s,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new El[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Fr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(kp(s))s.isRenderTargetTexture?(tt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(kp(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Yn(i){let e={};for(let t=0;t<i.length;t++){let n=Fr(i[t]);for(let s in n)e[s]=n[s]}return e}function kp(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Fx(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function bf(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:wt.workingColorSpace}var zm={clone:Fr,merge:Yn},Ux=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,zx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,tn=class extends Wn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ux,this.fragmentShader=zx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Fr(e.uniforms),this.uniformsGroups=Fx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new De().setHex(s.value);break;case"v2":this.uniforms[n].value=new xe().fromArray(s.value);break;case"v3":this.uniforms[n].value=new k().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Et().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ht().fromArray(s.value);break;case"m4":this.uniforms[n].value=new rt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},wl=class extends tn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},xt=class extends Wn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new De(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new De(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=tc,this.normalScale=new xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ei=class extends xt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new xe(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new De(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new De(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new De(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return St(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return bi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){bi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Si=class extends Wn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new De(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new De(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=tc,this.normalScale=new xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.combine=Ol,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Al=class extends Wn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=_m,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Rl=class extends Wn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Gs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function da(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function Ox(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Gp(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let c=0;c!==e;++c)s[o++]=i[a+c]}return s}function Bx(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var Ki=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Cl=class extends Ki{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Dh,endingEnd:Dh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Fh:r=e,a=2*t-n;break;case Uh:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Fh:o=e,c=2*n-t;break;case Uh:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-t)/(s-t),M=p*p,v=M*p,g=-f*v+2*f*M-f*p,_=(1+f)*v+(-1.5-2*f)*M+(-.5+f)*p+1,E=(-1-d)*v+(1.5+d)*M+.5*p,x=d*v-d*M;for(let T=0;T!==a;++T)r[T]=g*o[u+T]+_*o[l+T]+E*o[c+T]+x*o[h+T];return r}},Il=class extends Ki{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(s-t),h=1-u;for(let f=0;f!==a;++f)r[f]=o[l+f]*h+o[c+f]*u;return r}},Pl=class extends Ki{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ll=class extends Ki{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this.inTangents,h=this.outTangents;if(!u||!h){let p=(n-t)/(s-t),M=1-p;for(let v=0;v!==a;++v)r[v]=o[l+v]*M+o[c+v]*p;return r}let f=a*2,d=e-1;for(let p=0;p!==a;++p){let M=o[l+p],v=o[c+p],g=d*f+p*2,_=h[g],E=h[g+1],x=e*f+p*2,T=u[x],S=u[x+1],m=kx(n,t,_,T,s);r[p]=Om(m,M,E,S,v)}return r}};function Om(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Hx(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function kx(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=Om(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let c=Hx(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var ri=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Gs(t,this.TimeBufferType),this.values=Gs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Gs(e.times,Array),values:Gs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),da(e.settings)&&(n.settings={inTangents:Gs(e.settings.inTangents,Array),outTangents:Gs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Pl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Il(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Cl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ll(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case gr:t=this.InterpolantFactoryMethodDiscrete;break;case xr:t=this.InterpolantFactoryMethodLinear;break;case ol:t=this.InterpolantFactoryMethodSmooth;break;case Nh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return tt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return gr;case this.InterpolantFactoryMethodLinear:return xr;case this.InterpolantFactoryMethodSmooth:return ol;case this.InterpolantFactoryMethodBezier:return Nh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;da(this.settings)&&(Vp(this.settings.inTangents,e),Vp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;da(this.settings)&&(Wp(this.settings.inTangents,e),Wp(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ot("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ot("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){ot("KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){ot("KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&wg(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){ot("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ol,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(s)c=!0;else{let h=a*n,f=h-n,d=h+n;for(let p=0;p!==n;++p){let M=t[h+p];if(M!==t[f+p]||M!==t[d+p]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let h=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[h+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,da(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Vp(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Wp(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}ri.prototype.ValueTypeName="";ri.prototype.TimeBufferType=Float32Array;ri.prototype.ValueBufferType=Float32Array;ri.prototype.DefaultInterpolation=xr;var Ss=class extends ri{constructor(e,t,n){super(e,t,n)}};Ss.prototype.ValueTypeName="bool";Ss.prototype.ValueBufferType=Array;Ss.prototype.DefaultInterpolation=gr;Ss.prototype.InterpolantFactoryMethodLinear=void 0;Ss.prototype.InterpolantFactoryMethodSmooth=void 0;var Ha=class extends ri{constructor(e,t,n,s){super(e,t,n,s)}};Ha.prototype.ValueTypeName="color";var Es=class extends ri{constructor(e,t,n,s){super(e,t,n,s)}};Es.prototype.ValueTypeName="number";var Nl=class extends Ki{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let u=l+a;l!==u;l+=4)en.slerpFlat(r,0,o,l-a,o,l,c);return r}},Ts=class extends ri{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Nl(this.times,this.values,this.getValueSize(),e)}};Ts.prototype.ValueTypeName="quaternion";Ts.prototype.InterpolantFactoryMethodSmooth=void 0;var ws=class extends ri{constructor(e,t,n){super(e,t,n)}};ws.prototype.ValueTypeName="string";ws.prototype.ValueBufferType=Array;ws.prototype.DefaultInterpolation=gr;ws.prototype.InterpolantFactoryMethodLinear=void 0;ws.prototype.InterpolantFactoryMethodSmooth=void 0;var Ys=class extends ri{constructor(e,t,n,s){super(e,t,n,s)}};Ys.prototype.ValueTypeName="vector";var ka=class{constructor(e="",t=-1,n=[],s=vm){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Bi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Vx(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(ri.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let u=Ox(c);c=Gp(c,1,u),l=Gp(l,1,u),!s&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new Es(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],u=l.name.match(r);if(u&&u.length>1){let h=u[1],f=s[h];f||(s[h]=f=[]),f.push(l)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Gx(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Es;case"vector":case"vector2":case"vector3":case"vector4":return Ys;case"color":return Ha;case"quaternion":return Ts;case"bool":case"boolean":return Ss;case"string":return ws}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Vx(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Gx(i.type);if(i.times===void 0){let n=[],s=[];Bx(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),da(i.settings)&&(t.settings={inTangents:Gs(i.settings.inTangents,Float32Array),outTangents:Gs(i.settings.outTangents,Float32Array)}),t}var Xi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(qp(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!qp(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function qp(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Dl=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=l.length;h<f;h+=2){let d=l[h],p=l[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Bm=new Dl,ji=class{constructor(e){this.manager=e!==void 0?e:Bm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ji.DEFAULT_MATERIAL_NAME="__DEFAULT";var xs={},kh=class extends Error{constructor(e,t){super(e),this.response=t}},Ao=class extends ji{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Xi.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(xs[e]!==void 0){xs[e].push({onLoad:t,onProgress:n,onError:s});return}xs[e]=[],xs[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&tt("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=xs[e],h=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,p=d!==0,M=0,v=new ReadableStream({start(g){_();function _(){h.read().then(({done:E,value:x})=>{if(E)g.close();else{M+=x.byteLength;let T=new ProgressEvent("progress",{lengthComputable:p,loaded:M,total:d});for(let S=0,m=u.length;S<m;S++){let b=u[S];b.onProgress&&b.onProgress(T)}g.enqueue(x),_()}},E=>{g.error(E)})}}});return new Response(v)}else throw new kh(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return l.json();default:if(a==="")return l.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),f=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(p=>d.decode(p))}}}).then(l=>{Xi.add(`file:${e}`,l);let u=xs[e];delete xs[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onLoad&&d.onLoad(l)}}).catch(l=>{let u=xs[e];if(u===void 0)throw this.manager.itemError(e),l;delete xs[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var oo=new WeakMap,Fl=class extends ji{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Xi.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=oo.get(o);h===void 0&&(h=[],oo.set(o,h)),h.push({onLoad:t,onError:s})}return o}let a=po("img");function c(){u(),t&&t(this);let h=oo.get(this)||[];for(let f=0;f<h.length;f++){let d=h[f];d.onLoad&&d.onLoad(this)}oo.delete(this),r.manager.itemEnd(e)}function l(h){u(),s&&s(h),Xi.remove(`image:${e}`);let f=oo.get(this)||[];for(let d=0;d<f.length;d++){let p=f[d];p.onError&&p.onError(h)}oo.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Xi.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var As=class extends ji{constructor(e){super(e)}load(e,t,n,s){let r=new An,o=new Fl(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Ar=class extends $t{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new De(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ga=class extends Ar{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy($t.DEFAULT_UP),this.updateMatrix(),this.groundColor=new De(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Ih=new rt,Xp=new k,Yp=new k,Ro=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xe(512,512),this.mapType=oi,this.map=null,this.mapPass=null,this.matrix=new rt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ws,this._frameExtents=new xe(1,1),this._viewportCount=1,this._viewports=[new Et(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Xp.setFromMatrixPosition(e.matrixWorld),t.position.copy(Xp),Yp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Yp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Ih.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Ih,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===fo||e.reversedDepth?t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),t.multiply(Ih)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},il=new k,sl=new en,qi=new k,Va=class extends $t{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new rt,this.projectionMatrix=new rt,this.projectionMatrixInverse=new rt,this.coordinateSystem=Mi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(il,sl,qi),qi.x===1&&qi.y===1&&qi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(il,sl,qi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(il,sl,qi),qi.x===1&&qi.y===1&&qi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(il,sl,qi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ks=new k,Zp=new xe,Kp=new xe,_n=class extends Va{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=vr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(pa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return vr*2*Math.atan(Math.tan(pa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ks.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ks.x,ks.y).multiplyScalar(-e/ks.z),ks.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ks.x,ks.y).multiplyScalar(-e/ks.z)}getViewSize(e,t){return this.getViewBounds(e,Zp,Kp),t.subVectors(Kp,Zp)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(pa*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Gh=class extends Ro{constructor(){super(new _n(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=vr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Rr=class extends Ar{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy($t.DEFAULT_UP),this.updateMatrix(),this.target=new $t,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Gh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Vh=class extends Ro{constructor(){super(new _n(90,1,.5,500)),this.isPointLightShadow=!0}},Cr=class extends Ar{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Vh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Rs=class extends Va{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Wh=class extends Ro{constructor(){super(new Rs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Zs=class extends Ar{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy($t.DEFAULT_UP),this.updateMatrix(),this.target=new $t,this.shadow=new Wh}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Cs=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},zi=class extends vt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Ph=new WeakMap,Wa=class extends ji{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&tt("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&tt("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Xi.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{Ph.has(o)===!0?(s&&s(Ph.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(l),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}let a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Xi.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),Ph.set(c,l),Xi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Xi.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var ao=-90,co=1,Co=class extends $t{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new _n(ao,co,e,t);s.layers=this.layers,this.add(s);let r=new _n(ao,co,e,t);r.layers=this.layers,this.add(r);let o=new _n(ao,co,e,t);o.layers=this.layers,this.add(o);let a=new _n(ao,co,e,t);a.layers=this.layers,this.add(a);let c=new _n(ao,co,e,t);c.layers=this.layers,this.add(c);let l=new _n(ao,co,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Mi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===fo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let v=!1;e.isWebGLRenderer===!0?v=e.state.buffers.depth.getReversed():v=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=M,e.setRenderTarget(n,5,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Ul=class extends _n{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Sf="\\[\\]\\.:\\/",Wx=new RegExp("["+Sf+"]","g"),Ef="[^"+Sf+"]",qx="[^"+Sf.replace("\\.","")+"]",Xx=/((?:WC+[\/:])*)/.source.replace("WC",Ef),Yx=/(WCOD+)?/.source.replace("WCOD",qx),Zx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ef),Kx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ef),jx=new RegExp("^"+Xx+Yx+Zx+Kx+"$"),$x=["material","materials","bones","map"],rl=["__proto__","constructor","prototype"],qh=class{constructor(e,t,n){let s=n||Vt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Vt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Wx,"")}static parseTrackName(e){let t=jx.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);$x.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){tt("PropertyBinding: No target node found for track: "+this.path+".");return}if(rl.includes(n)||rl.includes(t.objectIndex)||rl.includes(s)||rl.includes(r)){ot("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ot("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ot("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ot("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ot("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){ot("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;ot("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){ot("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Vt.Composite=qh;Vt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Vt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Vt.prototype.GetterByBindingType=[Vt.prototype._getValue_direct,Vt.prototype._getValue_array,Vt.prototype._getValue_arrayElement,Vt.prototype._getValue_toArray];Vt.prototype.SetterByBindingTypeAndVersioning=[[Vt.prototype._setValue_direct,Vt.prototype._setValue_direct_setNeedsUpdate,Vt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Vt.prototype._setValue_array,Vt.prototype._setValue_array_setNeedsUpdate,Vt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Vt.prototype._setValue_arrayElement,Vt.prototype._setValue_arrayElement_setNeedsUpdate,Vt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Vt.prototype._setValue_fromArray,Vt.prototype._setValue_fromArray_setNeedsUpdate,Vt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var jb=new Float32Array(1);var If=class If{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};If.prototype.isMatrix2=!0;var Xh=If;function Tf(i,e,t,n){let s=Jx(n);switch(t){case uf:return i*e;case Uo:return i*e/s.components*s.byteLength;case Vl:return i*e/s.components*s.byteLength;case js:return i*e*2/s.components*s.byteLength;case Wl:return i*e*2/s.components*s.byteLength;case hf:return i*e*3/s.components*s.byteLength;case Ti:return i*e*4/s.components*s.byteLength;case ql:return i*e*4/s.components*s.byteLength;case Za:case Ka:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ja:case $a:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Yl:case Kl:return Math.max(i,16)*Math.max(e,8)/4;case Xl:case Zl:return Math.max(i,8)*Math.max(e,8)/2;case jl:case $l:case Ql:case eu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Jl:case Ja:case tu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case nu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case iu:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case su:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ru:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ou:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case au:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case cu:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case lu:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case uu:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case hu:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case fu:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case du:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case pu:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case mu:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case gu:case xu:case vu:return Math.ceil(i/4)*Math.ceil(e/4)*16;case _u:case yu:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Qa:case Mu:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Jx(i){switch(i){case oi:case of:return{byteLength:1,components:1};case Fo:case af:case ti:return{byteLength:2,components:1};case kl:case Gl:return{byteLength:2,components:4};case Oi:case Hl:case Xn:return{byteLength:4,components:1};case cf:case lf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?tt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function a0(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function ev(i){let e=new WeakMap;function t(c,l){let u=c.array,h=c.usage,f=u.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,u,h),c.onUploadCallback();let p;if(u instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=i.HALF_FLOAT;else if(u instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=i.SHORT;else if(u instanceof Uint32Array)p=i.UNSIGNED_INT;else if(u instanceof Int32Array)p=i.INT;else if(u instanceof Int8Array)p=i.BYTE;else if(u instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:f}}function n(c,l,u){let h=l.array,f=l.updateRanges;if(i.bindBuffer(u,c),f.length===0)i.bufferSubData(u,0,h);else{f.sort(s);let d=0;for(let p=1;p<f.length;p++){let M=f[d],v=f[p];v.start<=M.start+M.count+1?M.count=Math.max(M.count,v.start+v.count-M.start):(++d,f[d]=v)}f.length=d+1;for(let p=0,M=f.length;p<M;p++){let v=f[p];i.bufferSubData(u,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=e.get(c);l&&(i.deleteBuffer(l.buffer),e.delete(c))}function a(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let h=e.get(c);(!h||h.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let u=e.get(c);if(u===void 0)e.set(c,t(c,l));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,c,l),u.version=c.version}}return{get:r,remove:o,update:a}}var tv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,nv=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,iv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,sv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,rv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ov=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,av=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,cv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,lv=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,uv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,hv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,fv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,dv=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,pv=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,mv=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,gv=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,xv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,vv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,_v=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,yv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Mv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,bv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Sv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Ev=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Tv=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,wv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Av=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Rv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Cv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Iv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Pv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Lv=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Nv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Dv=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Fv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Uv=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,zv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ov=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Bv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Hv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,kv=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Gv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Vv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Wv=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,qv=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Xv=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Yv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Zv=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Kv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,jv=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$v=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Jv=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Qv=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,e_=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,t_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,n_=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,i_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,s_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,r_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,o_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,a_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,c_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,l_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,u_=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,h_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,f_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,d_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,p_=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,m_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,g_=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,x_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,v_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,__=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,y_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,M_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,b_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,S_=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,E_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,T_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,w_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,A_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,R_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,C_=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,I_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,P_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,L_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,N_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,D_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,F_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,U_=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,z_=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,O_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,B_=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,H_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,k_=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,G_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,V_=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,W_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,q_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,X_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Y_=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Z_=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,K_=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,j_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,$_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,J_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Q_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ey=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ty=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ny=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,iy=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ry=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,oy=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,ay=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,cy=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,ly=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,uy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,hy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fy=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,dy=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,py=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,my=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,gy=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,xy=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,vy=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,_y=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,yy=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,My=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,by=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Sy=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ey=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Ty=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,wy=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ay=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ry=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Cy=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Iy=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Py=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Ly=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Ny=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,yt={alphahash_fragment:tv,alphahash_pars_fragment:nv,alphamap_fragment:iv,alphamap_pars_fragment:sv,alphatest_fragment:rv,alphatest_pars_fragment:ov,aomap_fragment:av,aomap_pars_fragment:cv,batching_pars_vertex:lv,batching_vertex:uv,begin_vertex:hv,beginnormal_vertex:fv,bsdfs:dv,iridescence_fragment:pv,bumpmap_pars_fragment:mv,clipping_planes_fragment:gv,clipping_planes_pars_fragment:xv,clipping_planes_pars_vertex:vv,clipping_planes_vertex:_v,color_fragment:yv,color_pars_fragment:Mv,color_pars_vertex:bv,color_vertex:Sv,common:Ev,defaultnormal_vertex:Tv,displacementmap_pars_vertex:wv,displacementmap_vertex:Av,emissivemap_fragment:Rv,emissivemap_pars_fragment:Cv,colorspace_fragment:Iv,colorspace_pars_fragment:Pv,envmap_fragment:Lv,envmap_common_pars_fragment:Nv,envmap_pars_fragment:Dv,envmap_pars_vertex:Fv,envmap_physical_pars_fragment:Xv,envmap_vertex:Uv,fog_vertex:zv,fog_pars_vertex:Ov,fog_fragment:Bv,fog_pars_fragment:Hv,gradientmap_pars_fragment:kv,lightmap_pars_fragment:Gv,lights_lambert_fragment:Vv,lights_lambert_pars_fragment:Wv,lights_pars_begin:qv,lights_toon_fragment:Yv,lights_toon_pars_fragment:Zv,lights_phong_fragment:Kv,lights_phong_pars_fragment:jv,lights_physical_fragment:$v,lights_physical_pars_fragment:Jv,lights_fragment_begin:Qv,lights_fragment_maps:e_,lights_fragment_end:t_,lightprobes_pars_fragment:n_,logdepthbuf_fragment:i_,logdepthbuf_pars_fragment:s_,logdepthbuf_pars_vertex:r_,logdepthbuf_vertex:o_,map_fragment:a_,map_pars_fragment:c_,map_particle_fragment:l_,map_particle_pars_fragment:u_,metalnessmap_fragment:h_,metalnessmap_pars_fragment:f_,morphinstance_vertex:d_,morphcolor_vertex:p_,morphnormal_vertex:m_,morphtarget_pars_vertex:g_,morphtarget_vertex:x_,normal_fragment_begin:v_,normal_fragment_maps:__,normal_pars_fragment:y_,normal_pars_vertex:M_,normal_vertex:b_,normalmap_pars_fragment:S_,clearcoat_normal_fragment_begin:E_,clearcoat_normal_fragment_maps:T_,clearcoat_pars_fragment:w_,iridescence_pars_fragment:A_,opaque_fragment:R_,packing:C_,premultiplied_alpha_fragment:I_,project_vertex:P_,dithering_fragment:L_,dithering_pars_fragment:N_,roughnessmap_fragment:D_,roughnessmap_pars_fragment:F_,shadowmap_pars_fragment:U_,shadowmap_pars_vertex:z_,shadowmap_vertex:O_,shadowmask_pars_fragment:B_,skinbase_vertex:H_,skinning_pars_vertex:k_,skinning_vertex:G_,skinnormal_vertex:V_,specularmap_fragment:W_,specularmap_pars_fragment:q_,tonemapping_fragment:X_,tonemapping_pars_fragment:Y_,transmission_fragment:Z_,transmission_pars_fragment:K_,uv_pars_fragment:j_,uv_pars_vertex:$_,uv_vertex:J_,worldpos_vertex:Q_,background_vert:ey,background_frag:ty,backgroundCube_vert:ny,backgroundCube_frag:iy,cube_vert:sy,cube_frag:ry,depth_vert:oy,depth_frag:ay,distance_vert:cy,distance_frag:ly,equirect_vert:uy,equirect_frag:hy,linedashed_vert:fy,linedashed_frag:dy,meshbasic_vert:py,meshbasic_frag:my,meshlambert_vert:gy,meshlambert_frag:xy,meshmatcap_vert:vy,meshmatcap_frag:_y,meshnormal_vert:yy,meshnormal_frag:My,meshphong_vert:by,meshphong_frag:Sy,meshphysical_vert:Ey,meshphysical_frag:Ty,meshtoon_vert:wy,meshtoon_frag:Ay,points_vert:Ry,points_frag:Cy,shadow_vert:Iy,shadow_frag:Py,sprite_vert:Ly,sprite_frag:Ny},rc=class extends Fn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new wa(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new _t(5,5,5),r=new tn({name:"CubemapFromEquirect",uniforms:Fr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:zn,blending:Pr});r.uniforms.tEquirect.value=t;let o=new gt(s,r),a=t.minFilter;return t.minFilter===Ji&&(t.minFilter=mn),new Co(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},wu=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Co(1,10,null),this._boxMesh=new gt(new _t(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Is||e.mapping===Ks?(this._cubemapMaterial===null&&(this._cubemapMaterial=km(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Hm(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=km(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Hm(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Au(i,e,t){return new rc(i,{minFilter:Ji,generateMipmaps:e,type:ti,colorSpace:$n,depthBuffer:t})}function Ho(i,e,t){return new tn({name:i,uniforms:e,vertexShader:yt.cube_vert,fragmentShader:t,side:zn,blending:Pr,depthTest:!1,depthWrite:!1})}function Hm(i){return Ho(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function km(i){return Ho(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Dy=256,Gm=256,Fy=512,Nf=class{constructor(e){this._cubeMapGenerator=new wu(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(nc(6/r),16),Dy),a=Math.min(2*o,Gm),c=2/a,l=2/o,u=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Au(o,!1,!1),n.texture.minFilter=mn);let h=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Uy());let f=this._blurMaterial.uniforms;return f.envMap.value=h.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(h.width/a),f.sourceSize.value=a,f.radius.value=o>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Is||e.mapping===Ks?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(nc(s),Gm),Fy);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Au(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Uy(){return Ho("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var We={common:{diffuse:{value:new De(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ht}},envmap:{envMap:{value:null},envMapRotation:{value:new ht},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ht},normalScale:{value:new xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new De(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new De(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0},uvTransform:{value:new ht}},sprite:{diffuse:{value:new De(16777215)},opacity:{value:1},center:{value:new xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}}},ts={basic:{uniforms:Yn([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.fog]),vertexShader:yt.meshbasic_vert,fragmentShader:yt.meshbasic_frag},lambert:{uniforms:Yn([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.fog,We.lights,{emissive:{value:new De(0)},envMapIntensity:{value:1}}]),vertexShader:yt.meshlambert_vert,fragmentShader:yt.meshlambert_frag},phong:{uniforms:Yn([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.fog,We.lights,{emissive:{value:new De(0)},specular:{value:new De(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:yt.meshphong_vert,fragmentShader:yt.meshphong_frag},standard:{uniforms:Yn([We.common,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.roughnessmap,We.metalnessmap,We.fog,We.lights,{emissive:{value:new De(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:yt.meshphysical_vert,fragmentShader:yt.meshphysical_frag},toon:{uniforms:Yn([We.common,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.gradientmap,We.fog,We.lights,{emissive:{value:new De(0)}}]),vertexShader:yt.meshtoon_vert,fragmentShader:yt.meshtoon_frag},matcap:{uniforms:Yn([We.common,We.bumpmap,We.normalmap,We.displacementmap,We.fog,{matcap:{value:null}}]),vertexShader:yt.meshmatcap_vert,fragmentShader:yt.meshmatcap_frag},points:{uniforms:Yn([We.points,We.fog]),vertexShader:yt.points_vert,fragmentShader:yt.points_frag},dashed:{uniforms:Yn([We.common,We.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:yt.linedashed_vert,fragmentShader:yt.linedashed_frag},depth:{uniforms:Yn([We.common,We.displacementmap]),vertexShader:yt.depth_vert,fragmentShader:yt.depth_frag},normal:{uniforms:Yn([We.common,We.bumpmap,We.normalmap,We.displacementmap,{opacity:{value:1}}]),vertexShader:yt.meshnormal_vert,fragmentShader:yt.meshnormal_frag},sprite:{uniforms:Yn([We.sprite,We.fog]),vertexShader:yt.sprite_vert,fragmentShader:yt.sprite_frag},background:{uniforms:{uvTransform:{value:new ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:yt.background_vert,fragmentShader:yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ht}},vertexShader:yt.backgroundCube_vert,fragmentShader:yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:yt.cube_vert,fragmentShader:yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:yt.equirect_vert,fragmentShader:yt.equirect_frag},distance:{uniforms:Yn([We.common,We.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:yt.distance_vert,fragmentShader:yt.distance_frag},shadow:{uniforms:Yn([We.lights,We.fog,{color:{value:new De(0)},opacity:{value:1}}]),vertexShader:yt.shadow_vert,fragmentShader:yt.shadow_frag}};ts.physical={uniforms:Yn([ts.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ht},clearcoatNormalScale:{value:new xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ht},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ht},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ht},sheen:{value:0},sheenColor:{value:new De(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ht},transmissionSamplerSize:{value:new xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ht},attenuationDistance:{value:0},attenuationColor:{value:new De(0)},specularColor:{value:new De(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ht},anisotropyVector:{value:new xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ht}}]),vertexShader:yt.meshphysical_vert,fragmentShader:yt.meshphysical_frag};var Eu={r:0,b:0,g:0},zy=new rt,c0=new ht;c0.set(-1,0,0,0,1,0,0,0,1);function Oy(i,e,t,n,s,r){let o=new De(0),a=s===!0?0:1,c,l,u=null,h=0,f=null,d=new WeakMap,p=null;function M(T){let S=T.isScene===!0?T.background:null;if(S&&S.isTexture){let m=S.mapping;(m===Is||m===Ks||m===qa||m===Xa)&&T.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=v(T):S=e.get(S)}return S}function v(T){let S=T.background,m=d.get(T);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},d.set(T,m));let b=T.backgroundBlurriness;if(m.texture!==S||m.version!==S.pmremVersion||m.blurriness!==b){let R=S.image;if(!(R&&(S.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;p===null&&(p=new Nf(i)),m.renderTarget=p.fromTexture(S,b,m.renderTarget),m.texture!==S&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),S.addEventListener("dispose",m.onTextureDispose),m.texture=S),m.version=S.pmremVersion,m.blurriness=b}return m.renderTarget.texture}function g(T){let S=!1,m=M(T);m===null?E(o,a):m&&m.isColor&&(E(m,1),S=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(T,S){let m=M(S);m&&m.isCubeTexture?(l===void 0&&(l=new gt(new _t(1,1,1),new tn({name:"BackgroundCubeMaterial",uniforms:Fr(ts.backgroundCube.uniforms),vertexShader:ts.backgroundCube.vertexShader,fragmentShader:ts.backgroundCube.fragmentShader,side:zn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(b,R,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=m,l.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(zy.makeRotationFromEuler(S.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(c0),l.material.toneMapped=wt.getTransfer(m.colorSpace)!==Ht,(u!==m||h!==m.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=m,h=m.version,f=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null)):m&&m.isTexture&&(c===void 0&&(c=new gt(new bn(2,2),new tn({name:"BackgroundMaterial",uniforms:Fr(ts.background.uniforms),vertexShader:ts.background.vertexShader,fragmentShader:ts.background.fragmentShader,side:$i,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=m,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=wt.getTransfer(m.colorSpace)!==Ht,m.matrixAutoUpdate===!0&&m.updateMatrix(),c.material.uniforms.uvTransform.value.copy(m.matrix),(u!==m||h!==m.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=m,h=m.version,f=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function E(T,S){T.getRGB(Eu,bf(i)),t.buffers.color.setClear(Eu.r,Eu.g,Eu.b,S,r)}function x(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(T,S=1){o.set(T),a=S,E(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(T){a=T,E(o,a)},render:g,addToRenderList:_,dispose:x}}function By(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(N,G,H,V,I){let U=!1,z=h(N,V,H,G);r!==z&&(r=z,l(r.object)),U=d(N,V,H,I),U&&p(N,V,H,I),I!==null&&e.update(I,i.ELEMENT_ARRAY_BUFFER),(U||o)&&(o=!1,x(N,G,H,V),I!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(I).buffer))}function c(){return i.createVertexArray()}function l(N){return i.bindVertexArray(N)}function u(N){return i.deleteVertexArray(N)}function h(N,G,H,V){let I=V.wireframe===!0,U=n[G.id];U===void 0&&(U={},n[G.id]=U);let z=N.isInstancedMesh===!0?N.id:0,L=U[z];L===void 0&&(L={},U[z]=L);let O=L[H.id];O===void 0&&(O={},L[H.id]=O);let W=O[I];return W===void 0&&(W=f(c()),O[I]=W),W}function f(N){let G=[],H=[],V=[];for(let I=0;I<t;I++)G[I]=0,H[I]=0,V[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:H,attributeDivisors:V,object:N,attributes:{},index:null}}function d(N,G,H,V){let I=r.attributes,U=G.attributes,z=0,L=H.getAttributes();for(let O in L)if(L[O].location>=0){let ee=I[O],ie=U[O];if(ie===void 0&&(O==="instanceMatrix"&&N.instanceMatrix&&(ie=N.instanceMatrix),O==="instanceColor"&&N.instanceColor&&(ie=N.instanceColor)),ee===void 0||ee.attribute!==ie||ie&&ee.data!==ie.data)return!0;z++}return r.attributesNum!==z||r.index!==V}function p(N,G,H,V){let I={},U=G.attributes,z=0,L=H.getAttributes();for(let O in L)if(L[O].location>=0){let ee=U[O];ee===void 0&&(O==="instanceMatrix"&&N.instanceMatrix&&(ee=N.instanceMatrix),O==="instanceColor"&&N.instanceColor&&(ee=N.instanceColor));let ie={};ie.attribute=ee,ee&&ee.data&&(ie.data=ee.data),I[O]=ie,z++}r.attributes=I,r.attributesNum=z,r.index=V}function M(){let N=r.newAttributes;for(let G=0,H=N.length;G<H;G++)N[G]=0}function v(N){g(N,0)}function g(N,G){let H=r.newAttributes,V=r.enabledAttributes,I=r.attributeDivisors;H[N]=1,V[N]===0&&(i.enableVertexAttribArray(N),V[N]=1),I[N]!==G&&(i.vertexAttribDivisor(N,G),I[N]=G)}function _(){let N=r.newAttributes,G=r.enabledAttributes;for(let H=0,V=G.length;H<V;H++)G[H]!==N[H]&&(i.disableVertexAttribArray(H),G[H]=0)}function E(N,G,H,V,I,U,z){z===!0?i.vertexAttribIPointer(N,G,H,I,U):i.vertexAttribPointer(N,G,H,V,I,U)}function x(N,G,H,V){M();let I=V.attributes,U=H.getAttributes(),z=G.defaultAttributeValues;for(let L in U){let O=U[L];if(O.location>=0){let W=I[L];if(W===void 0&&(L==="instanceMatrix"&&N.instanceMatrix&&(W=N.instanceMatrix),L==="instanceColor"&&N.instanceColor&&(W=N.instanceColor)),W!==void 0){let ee=W.normalized,ie=W.itemSize,Ae=e.get(W);if(Ae===void 0)continue;let K=Ae.buffer,ge=Ae.type,Ce=Ae.bytesPerElement,Ge=ge===i.INT||ge===i.UNSIGNED_INT||W.gpuType===Hl;if(W.isInterleavedBufferAttribute){let _e=W.data,Se=_e.isInterleavedBuffer===!0?_e.stride:_e.itemSize,et=W.offset;if(_e.isInstancedInterleavedBuffer||_e.isInstancedBufferAttribute){for(let ze=0;ze<O.locationSize;ze++)g(O.location+ze,_e.meshPerAttribute);N.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let ze=0;ze<O.locationSize;ze++)v(O.location+ze);i.bindBuffer(i.ARRAY_BUFFER,K);for(let ze=0;ze<O.locationSize;ze++)E(O.location+ze,ie/O.locationSize,ge,ee,Se*Ce,(et+ie/O.locationSize*ze)*Ce,Ge)}else{if(W.isInstancedBufferAttribute){for(let _e=0;_e<O.locationSize;_e++)g(O.location+_e,W.meshPerAttribute);N.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let _e=0;_e<O.locationSize;_e++)v(O.location+_e);i.bindBuffer(i.ARRAY_BUFFER,K);for(let _e=0;_e<O.locationSize;_e++)E(O.location+_e,ie/O.locationSize,ge,ee,ie*Ce,ie/O.locationSize*_e*Ce,Ge)}}else if(z!==void 0){let ee=z[L];if(ee!==void 0)switch(ee.length){case 2:i.vertexAttrib2fv(O.location,ee);break;case 3:i.vertexAttrib3fv(O.location,ee);break;case 4:i.vertexAttrib4fv(O.location,ee);break;default:i.vertexAttrib1fv(O.location,ee)}}}}_()}function T(){R();for(let N in n){let G=n[N];for(let H in G){let V=G[H];for(let I in V){let U=V[I];for(let z in U)u(U[z].object),delete U[z];delete V[I]}}delete n[N]}}function S(N){if(n[N.id]===void 0)return;let G=n[N.id];for(let H in G){let V=G[H];for(let I in V){let U=V[I];for(let z in U)u(U[z].object),delete U[z];delete V[I]}}delete n[N.id]}function m(N){for(let G in n){let H=n[G];for(let V in H){let I=H[V];if(I[N.id]===void 0)continue;let U=I[N.id];for(let z in U)u(U[z].object),delete U[z];delete I[N.id]}}}function b(N){for(let G in n){let H=n[G],V=N.isInstancedMesh===!0?N.id:0,I=H[V];if(I!==void 0){for(let U in I){let z=I[U];for(let L in z)u(z[L].object),delete z[L];delete I[U]}delete H[V],Object.keys(H).length===0&&delete n[G]}}}function R(){C(),o=!0,r!==s&&(r=s,l(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:C,dispose:T,releaseStatesOfGeometry:S,releaseStatesOfObject:b,releaseStatesOfProgram:m,initAttributes:M,enableAttribute:v,disableUnusedAttributes:_}}function Hy(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function o(c,l,u){u!==0&&(i.drawArraysInstanced(n,c,l,u),t.update(l,n,u))}function a(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,u);let f=0;for(let d=0;d<u;d++)f+=l[d];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function ky(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let m=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(m){return!(m!==Ti&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(m){let b=m===ti&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(m!==oi&&m!==Xn&&!b&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(m){if(m==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(tt("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&tt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&tt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),v=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:p,maxTextureSize:M,maxCubemapSize:v,maxAttributes:g,maxVertexUniforms:_,maxVaryings:E,maxFragmentUniforms:x,maxSamples:T,samples:S}}function Gy(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Ui,a=new ht,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||s;return s=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let p=h.clippingPlanes,M=h.clipIntersection,v=h.clipShadows,g=i.get(h);if(!s||p===null||p.length===0||r&&!v)r?u(null):l();else{let _=r?0:n,E=_*4,x=g.clippingState||null;c.value=x,x=u(p,f,E,d);for(let T=0;T!==E;++T)x[T]=t[T];g.clippingState=x,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,d,p){let M=h!==null?h.length:0,v=null;if(M!==0){if(v=c.value,p!==!0||v===null){let g=d+M*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(v===null||v.length<g)&&(v=new Float32Array(g));for(let E=0,x=d;E!==M;++E,x+=4)o.copy(h[E]).applyMatrix4(_,a),o.normal.toArray(v,x),v[x+3]=o.constant}c.value=v,c.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,v}}var Vm=256,Vy=3,Wy=20,l0=256,u0=16,qy=3,Xy=new k,Yy=new De,Bo=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new wu(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=Xy}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=c.autoClear,f=c.autoClearColor,d=c.autoClearDepth,p=c.autoClearStencil,M=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,M===null&&(e.background=c.getClearColor(Yy));let v=new Co(n,s,u);return v.position.copy(a),v.update(c,e),c.autoClear=h,c.autoClearColor=f,c.autoClearDepth=d,c.autoClearStencil=p,e.background=M,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Vm,nc(e))}_fromTexture(e,t){e.mapping===Is||e.mapping===Ks?this._setSize(e.image.length===0?Vm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Au(e,!1,!1),n=Math.log2(e)-Vy;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Au(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Zy(),this._integrationMaterial=Ky());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/u0);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-qy)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let c=a>0?Math.log2(t)+.5*Math.log2(6/(l0*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=jy());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function Zy(){return Ho("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${l0}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Ky(){return Ho("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:u0}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function jy(){return Ho("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Wy}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function $y(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===qa||d===Xa)if(e.has(f)){let p=e.get(f).texture;return a(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let M=new rc(p.height);return M.fromEquirectangularTexture(i,f),e.set(f,M),f.addEventListener("dispose",l),a(M.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===qa||d===Xa,M=d===Is||d===Ks;if(p||M){let v=t.get(f),g=v!==void 0?v.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new Bo(i)),v=p?n.fromEquirectangular(f,v):n.fromCubemap(f,v),v.texture.pmremVersion=f.pmremVersion,t.set(f,v),v.texture;if(v!==void 0)return v.texture;{let _=f.image;return p&&_&&_.height>0||M&&_&&c(_)?(n===null&&(n=new Bo(i)),v=p?n.fromEquirectangular(f):n.fromCubemap(f),v.texture.pmremVersion=f.pmremVersion,t.set(f,v),f.addEventListener("dispose",u),v.texture):null}}}return f}function a(f,d){return d===qa?f.mapping=Is:d===Xa&&(f.mapping=Ks),f}function c(f){let d=0,p=6;for(let M=0;M<p;M++)f[M]!==void 0&&d++;return d===p}function l(f){let d=f.target;d.removeEventListener("dispose",l);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(f){let d=f.target;d.removeEventListener("dispose",u);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function Jy(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&bi("WebGLRenderer: "+n+" extension not supported."),s}}}function Qy(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){c(p.target)}function c(p){p.index!==null&&e.remove(p.index);for(let v in p.attributes)e.remove(p.attributes[v]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let M=r.get(p);M&&(e.remove(M),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function l(p,M){return s[M.id]!==void 0||(M.addEventListener("dispose",a),s[M.id]=new WeakRef(M),o.register(M,M.id,M),t.memory.geometries++),M}function u(p){let M=p.attributes;for(let v in M)e.update(M[v],i.ARRAY_BUFFER)}function h(p){let M=p.index,v=p.attributes.position,g=0;if(v===void 0)return;let _=M!==null?M.count:v.count-1,E=v.count>=65535?Mr:yr,x=new E(Math.ceil(_/3)*6,1),T=x.array;if(M!==null){let m=M.array;g=M.version;for(let b=0,R=0;b<_;b+=3){let C=m[b+0],N=m[b+1],G=m[b+2];T[R++]=C,T[R++]=N,T[R++]=N,T[R++]=G,T[R++]=G,T[R++]=C}}else{g=v.version;for(let m=0,b=0;m<_;m+=3){let R=m+0,C=m+1,N=m+2;T[b++]=R,T[b++]=C,T[b++]=C,T[b++]=N,T[b++]=N,T[b++]=R}}x.version=g;let S=r.get(p);S&&e.remove(S),r.set(p,x)}function f(p){let M=r.get(p);if(M){let v=p.index;v!==null&&M.version<v.version&&h(p)}else h(p);return r.get(p)}function d(){for(let p in s){let M=s[p].deref();M!==void 0&&c(M)}}return{get:l,update:u,getWireframeAttribute:f,dispose:d}}function e1(i,e,t){let n;function s(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function c(h,f){i.drawElements(n,f,r,h*o),t.update(f,n,1)}function l(h,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,h*o,d),t.update(f,n,d))}function u(h,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,h,0,d);let M=0;for(let v=0;v<d;v++)M+=f[v];t.update(M,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function t1(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:ot("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function n1(i,e,t){let n=new WeakMap,s=new Et;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==h){let R=function(){m.dispose(),n.delete(a),a.removeEventListener("dispose",R)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,M=a.morphAttributes.color!==void 0,v=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],E=0;d===!0&&(E=1),p===!0&&(E=2),M===!0&&(E=3);let x=a.attributes.position.count*E,T=1;x>e.maxTextureSize&&(T=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let S=new Float32Array(x*T*4*h),m=new ya(S,x,T,h);m.type=Xn,m.needsUpdate=!0;let b=E*4;for(let C=0;C<h;C++){let N=v[C],G=g[C],H=_[C],V=x*T*4*C;for(let I=0;I<N.count;I++){let U=I*b;d===!0&&(s.fromBufferAttribute(N,I),S[V+U+0]=s.x,S[V+U+1]=s.y,S[V+U+2]=s.z,S[V+U+3]=0),p===!0&&(s.fromBufferAttribute(G,I),S[V+U+4]=s.x,S[V+U+5]=s.y,S[V+U+6]=s.z,S[V+U+7]=0),M===!0&&(s.fromBufferAttribute(H,I),S[V+U+8]=s.x,S[V+U+9]=s.y,S[V+U+10]=s.z,S[V+U+11]=H.itemSize===4?s.w:1)}}f={count:h,texture:m,size:new xe(x,T)},n.set(a,f),a.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let M=0;M<l.length;M++)d+=l[M];let p=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",p),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function i1(i,e,t,n,s){let r=new WeakMap;function o(l){let u=s.render.frame,h=l.geometry,f=e.get(l,h);if(r.get(f)!==u&&(e.update(f),r.set(f,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==u&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return f}function a(){r=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var s1={[$h]:"LINEAR_TONE_MAPPING",[Jh]:"REINHARD_TONE_MAPPING",[Qh]:"CINEON_TONE_MAPPING",[ef]:"ACES_FILMIC_TONE_MAPPING",[nf]:"AGX_TONE_MAPPING",[sf]:"NEUTRAL_TONE_MAPPING",[tf]:"CUSTOM_TONE_MAPPING"};function r1(i,e,t,n,s,r){let o=new Fn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,u=new vt;u.setAttribute("position",new nt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new nt([0,2,0,0,2,0],2));let h=new wl({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new gt(u,h),d=new Rs(-1,1,1,-1,0,1),p=null,M=null,v=!1,g,_=null,E=[],x=!1,T=performance.now();this.setSize=function(S,m){o.setSize(S,m),a!==null&&a.setSize(S,m),c!==null&&c.setSize(S,m);for(let b=0;b<E.length;b++){let R=E[b];R.setSize&&R.setSize(S,m)}},this.setEffects=function(S){E=S,x=E.length>0&&E[0].isRenderPass===!0;let m=o.width,b=o.height;E.length>0&&a===null&&(a=new Fn(m,b,{type:ti,depthBuffer:!1,stencilBuffer:!1}),c=new Fn(m,b,{type:ti,depthBuffer:!1,stencilBuffer:!1}));let R=s===!0&&E.some(C=>C.needsDepthTexture===!0);R!==(o.depthTexture!==null)&&(R===!0&&l===null&&(l=new ys(m,b),r===!0&&(l.format=Qi,l.type=Dr)),o.dispose(),o.depthTexture=R?l:null,o.resolveDepthBuffer=R,o.storeMultisampledDepthBuffer=R);for(let C=0;C<E.length;C++){let N=E[C];N.setSize&&N.setSize(m,b),R&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(l)}},this.begin=function(S,m){if(v||S.toneMapping===Ei&&E.length===0)return!1;if(_=m,m!==null){let b=m.width,R=m.height;(o.width!==b||o.height!==R)&&this.setSize(b,R)}return x===!1&&S.setRenderTarget(o),g=S.toneMapping,S.toneMapping=Ei,!0},this.hasRenderPass=function(){return x},this.end=function(S){S.toneMapping=g,v=!0;let m=performance.now(),b=(m-T)/1e3;T=m;let R=o,C=a;for(let N=0;N<E.length;N++){let G=E[N];G.enabled!==!1&&(G.render(S,C,R,b),G.needsSwap!==!1&&(R=C,C=C===a?c:a))}if(p!==S.outputColorSpace||M!==S.toneMapping){p=S.outputColorSpace,M=S.toneMapping,h.defines={},wt.getTransfer(p)===Ht&&(h.defines.SRGB_TRANSFER="");let N=s1[M];N&&(h.defines[N]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=R.texture,S.setRenderTarget(_),S.render(f,d),_=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}var h0=new An,f0=new ys(1,1),d0=new Aa(1),p0=new ya,m0=new xo,g0=new wa,Wm=[],qm=[],Xm=new Float32Array(16),Ym=new Float32Array(9),Zm=new Float32Array(4);function ko(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Wm[s];if(r===void 0&&(r=new Float32Array(s),Wm[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Cn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function In(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Cu(i,e){let t=qm[e];t===void 0&&(t=new Int32Array(e),qm[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function o1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function a1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Cn(t,e))return;i.uniform2fv(this.addr,e),In(t,e)}}function c1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Cn(t,e))return;i.uniform3fv(this.addr,e),In(t,e)}}function l1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Cn(t,e))return;i.uniform4fv(this.addr,e),In(t,e)}}function u1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Cn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),In(t,e)}else{if(Cn(t,n))return;Zm.set(n),i.uniformMatrix2fv(this.addr,!1,Zm),In(t,n)}}function h1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Cn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),In(t,e)}else{if(Cn(t,n))return;Ym.set(n),i.uniformMatrix3fv(this.addr,!1,Ym),In(t,n)}}function f1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Cn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),In(t,e)}else{if(Cn(t,n))return;Xm.set(n),i.uniformMatrix4fv(this.addr,!1,Xm),In(t,n)}}function d1(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function p1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Cn(t,e))return;i.uniform2iv(this.addr,e),In(t,e)}}function m1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Cn(t,e))return;i.uniform3iv(this.addr,e),In(t,e)}}function g1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Cn(t,e))return;i.uniform4iv(this.addr,e),In(t,e)}}function x1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function v1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Cn(t,e))return;i.uniform2uiv(this.addr,e),In(t,e)}}function _1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Cn(t,e))return;i.uniform3uiv(this.addr,e),In(t,e)}}function y1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Cn(t,e))return;i.uniform4uiv(this.addr,e),In(t,e)}}function Iu(i){return i.version===0&&(i.compareFunction=mf,i.needsUpdate=!0),i}function M1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Iu(f0):r=h0,t.setTexture2D(e||r,s)}function b1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||m0,s)}function S1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Iu(d0):r=g0,t.setTextureCube(e||r,s)}function E1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||p0,s)}function T1(i){switch(i){case 5126:return o1;case 35664:return a1;case 35665:return c1;case 35666:return l1;case 35674:return u1;case 35675:return h1;case 35676:return f1;case 5124:case 35670:return d1;case 35667:case 35671:return p1;case 35668:case 35672:return m1;case 35669:case 35673:return g1;case 5125:return x1;case 36294:return v1;case 36295:return _1;case 36296:return y1;case 35678:case 36198:case 36298:case 36306:case 35682:return M1;case 35679:case 36299:case 36307:return b1;case 35680:case 36300:case 36308:case 36293:return S1;case 36289:case 36303:case 36311:case 36292:return E1}}function w1(i,e){i.uniform1fv(this.addr,e)}function A1(i,e){let t=ko(e,this.size,2);i.uniform2fv(this.addr,t)}function R1(i,e){let t=ko(e,this.size,3);i.uniform3fv(this.addr,t)}function C1(i,e){let t=ko(e,this.size,4);i.uniform4fv(this.addr,t)}function I1(i,e){let t=ko(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function P1(i,e){let t=ko(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function L1(i,e){let t=ko(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function N1(i,e){i.uniform1iv(this.addr,e)}function D1(i,e){i.uniform2iv(this.addr,e)}function F1(i,e){i.uniform3iv(this.addr,e)}function U1(i,e){i.uniform4iv(this.addr,e)}function z1(i,e){i.uniform1uiv(this.addr,e)}function O1(i,e){i.uniform2uiv(this.addr,e)}function B1(i,e){i.uniform3uiv(this.addr,e)}function H1(i,e){i.uniform4uiv(this.addr,e)}function k1(i,e,t){let n=this.cache,s=e.length,r=Cu(t,s);Cn(n,r)||(i.uniform1iv(this.addr,r),In(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Iu(f0):o=h0;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function G1(i,e,t){let n=this.cache,s=e.length,r=Cu(t,s);Cn(n,r)||(i.uniform1iv(this.addr,r),In(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||m0,r[o])}function V1(i,e,t){let n=this.cache,s=e.length,r=Cu(t,s);Cn(n,r)||(i.uniform1iv(this.addr,r),In(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Iu(d0):o=g0;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function W1(i,e,t){let n=this.cache,s=e.length,r=Cu(t,s);Cn(n,r)||(i.uniform1iv(this.addr,r),In(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||p0,r[o])}function q1(i){switch(i){case 5126:return w1;case 35664:return A1;case 35665:return R1;case 35666:return C1;case 35674:return I1;case 35675:return P1;case 35676:return L1;case 5124:case 35670:return N1;case 35667:case 35671:return D1;case 35668:case 35672:return F1;case 35669:case 35673:return U1;case 5125:return z1;case 36294:return O1;case 36295:return B1;case 36296:return H1;case 35678:case 36198:case 36298:case 36306:case 35682:return k1;case 35679:case 36299:case 36307:return G1;case 35680:case 36300:case 36308:case 36293:return V1;case 36289:case 36303:case 36311:case 36292:return W1}}var Df=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=T1(t.type)}},Ff=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=q1(t.type)}},Uf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Pf=/(\w+)(\])?(\[|\.)?/g;function Km(i,e){i.seq.push(e),i.map[e.id]=e}function X1(i,e,t){let n=i.name,s=n.length;for(Pf.lastIndex=0;;){let r=Pf.exec(n),o=Pf.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Km(t,l===void 0?new Df(a,i,e):new Ff(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new Uf(a),Km(t,h)),t=h}}}var Oo=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),c=e.getUniformLocation(t,a.name);X1(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function jm(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Y1=37297,Z1=0;function K1(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var $m=new ht;function j1(i){wt._getMatrix($m,wt.workingColorSpace,i);let e=`mat3( ${$m.elements.map(t=>t.toFixed(4))} )`;switch(wt.getTransfer(i)){case va:return[e,"LinearTransferOETF"];case Ht:return[e,"sRGBTransferOETF"];default:return tt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Jm(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+K1(i.getShaderSource(e),a)}else return r}function $1(i,e){let t=j1(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var J1={[$h]:"Linear",[Jh]:"Reinhard",[Qh]:"Cineon",[ef]:"ACESFilmic",[nf]:"AgX",[sf]:"Neutral",[tf]:"Custom"};function Q1(i,e){let t=J1[e];return t===void 0?(tt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Tu=new k;function eM(){wt.getLuminanceCoefficients(Tu);let i=Tu.x.toFixed(4),e=Tu.y.toFixed(4),t=Tu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function tM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(sc).join(`
`)}function nM(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function iM(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function sc(i){return i!==""}function Qm(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function e0(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var sM=/^[ \t]*#include +<([\w\d./]+)>/gm;function zf(i){return i.replace(sM,rM)}function rM(i,e){let t=yt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return zf(t)}var oM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function t0(i){return i.replace(oM,aM)}function aM(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function n0(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var cM={[Ir]:"SHADOWMAP_TYPE_PCF",[Io]:"SHADOWMAP_TYPE_VSM"};function lM(i){return cM[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var uM={[Ks]:"ENVMAP_MODE_REFRACTION"};function hM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":uM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var fM={[Ol]:"ENVMAP_BLENDING_MULTIPLY",[mm]:"ENVMAP_BLENDING_MIX",[gm]:"ENVMAP_BLENDING_ADD"};function dM(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":fM[i.combine]||"ENVMAP_BLENDING_NONE"}function pM(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=lM(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=hM(t),h=dM(t),f=tM(t),d=nM(r),p=s.createProgram(),M,v,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(M=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(sc).join(`
`),M.length>0&&(M+=`
`),v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(sc).join(`
`),v.length>0&&(v+=`
`)):(M=[n0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(sc).join(`
`),v=[n0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ei?"#define TONE_MAPPING":"",t.toneMapping!==Ei?yt.tonemapping_pars_fragment:"",t.toneMapping!==Ei?Q1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",yt.colorspace_pars_fragment,$1("linearToOutputTexel",t.outputColorSpace),eM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(sc).join(`
`)),o=zf(o),o=Qm(o,t),o=e0(o,t),a=zf(a),a=Qm(a,t),a=e0(a,t),o=t0(o),a=t0(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,M=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,v=["#define varying in",t.glslVersion===xf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===xf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let _=g+M+o,E=g+v+a,x=jm(s,s.VERTEX_SHADER,_),T=jm(s,s.FRAGMENT_SHADER,E);s.attachShader(p,x),s.attachShader(p,T),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function S(C){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(p)||"",G=s.getShaderInfoLog(x)||"",H=s.getShaderInfoLog(T)||"",V=N.trim(),I=G.trim(),U=H.trim(),z=!0,L=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,x,T);else{let O=Jm(s,x,"vertex"),W=Jm(s,T,"fragment");ot("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+V+`
`+O+`
`+W)}else V!==""?tt("WebGLProgram: Program Info Log:",V):(I===""||U==="")&&(L=!1);L&&(C.diagnostics={runnable:z,programLog:V,vertexShader:{log:I,prefix:M},fragmentShader:{log:U,prefix:v}})}s.deleteShader(x),s.deleteShader(T),m=new Oo(s,p),b=iM(s,p)}let m;this.getUniforms=function(){return m===void 0&&S(this),m};let b;this.getAttributes=function(){return b===void 0&&S(this),b};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(p,Y1)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Z1++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=x,this.fragmentShader=T,this}var mM=0,Of=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Bf(e),t.set(e,n)),n}},Bf=class{constructor(e){this.id=mM++,this.code=e,this.usedTimes=0}};function gM(i){return i===js||i===Ja||i===Qa}function xM(i,e,t,n,s,r){let o=new Ma,a=new Of,c=new Set,l=[],u=new Map,h=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(m){return c.add(m),m===0?"uv":`uv${m}`}function p(m,b,R,C,N,G){let H=C.fog,V=N.geometry,I=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?C.environment:null,U=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,z=e.get(m.envMap||I,U),L=f[m.type],O=n.precision;m.precision!==null&&(O=n.getMaxPrecision(m.precision),O!==m.precision&&tt("WebGLProgram.getParameters:",m.precision,"not supported, using",O,"instead."));let W=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,ee=W!==void 0?W.length:0,ie=0;V.morphAttributes.position!==void 0&&(ie=1),V.morphAttributes.normal!==void 0&&(ie=2),V.morphAttributes.color!==void 0&&(ie=3);let Ae,K,ge,Ce;if(L){let he=ts[L];Ae=he.vertexShader,K=he.fragmentShader}else{Ae=m.vertexShader,K=m.fragmentShader;let he=a.getVertexShaderStage(m),Oe=a.getFragmentShaderStage(m);a.update(m,he,Oe),ge=he.id,Ce=Oe.id}let Ge=i.getRenderTarget(),_e=i.state.buffers.depth.getReversed(),Se=N.isInstancedMesh===!0,et=N.isBatchedMesh===!0,ze=!!m.map,Ye=!!m.matcap,Ke=!!z,ae=Ke&&z.isPMREMTexture===!0,ye=!!m.aoMap,Re=!!m.lightMap,ke=!!m.bumpMap&&m.wireframe===!1,Pe=!!m.normalMap,at=!!m.displacementMap,Je=!!m.emissiveMap,pt=!!m.metalnessMap,bt=!!m.roughnessMap,It=m.anisotropy>0,q=m.clearcoat>0,Kt=m.diffuseRoughness>0,j=m.dispersion>0,Me=m.retroreflectivity>0,te=m.iridescence>0,Ve=m.sheen>0,Ne=m.transmission>0,Fe=It&&!!m.anisotropyMap,F=q&&!!m.clearcoatMap,A=q&&!!m.clearcoatNormalMap,Z=q&&!!m.clearcoatRoughnessMap,pe=Kt&&!!m.diffuseRoughnessMap,fe=te&&!!m.iridescenceMap,me=te&&!!m.iridescenceThicknessMap,Te=Ve&&!!m.sheenColorMap,re=Ve&&!!m.sheenRoughnessMap,oe=!!m.specularMap,Le=!!m.specularColorMap,Ze=!!m.specularIntensityMap,D=Ne&&!!m.transmissionMap,Y=Ne&&!!m.thicknessMap,se=!!m.gradientMap,ue=!!m.alphaMap,de=m.alphaTest>0,ce=!!m.alphaHash,we=!!m.extensions,B=Ei;m.toneMapped&&(Ge===null||Ge.isXRRenderTarget===!0)&&(B=i.toneMapping);let le=ae?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Q={shaderID:L,shaderType:m.type,shaderName:m.name,vertexShader:Ae,fragmentShader:K,defines:m.defines,customVertexShaderID:ge,customFragmentShaderID:Ce,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:O,batching:et,batchingColor:et&&N._colorsTexture!==null,instancing:Se,instancingColor:Se&&N.instanceColor!==null,instancingMorph:Se&&N.morphTexture!==null,outputColorSpace:Ge===null?i.outputColorSpace:Ge.isXRRenderTarget===!0?Ge.texture.colorSpace:wt.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:ze,matcap:Ye,envMap:Ke,envMapMode:Ke&&z.mapping,envMapPMREM:ae,envMapMaxLod:ae?le.length-1:null,envMapSize:ae?le[0].width:null,aoMap:ye,lightMap:Re,bumpMap:ke,normalMap:Pe,displacementMap:at,emissiveMap:Je,normalMapObjectSpace:Pe&&m.normalMapType===ym,normalMapTangentSpace:Pe&&m.normalMapType===tc,packedNormalMap:Pe&&m.normalMapType===tc&&gM(m.normalMap.format),metalnessMap:pt,roughnessMap:bt,anisotropy:It,anisotropyMap:Fe,clearcoat:q,clearcoatMap:F,clearcoatNormalMap:A,clearcoatRoughnessMap:Z,diffuseRoughness:Kt,diffuseRoughnessMap:pe,dispersion:j,retroreflection:Me,iridescence:te,iridescenceMap:fe,iridescenceThicknessMap:me,sheen:Ve,sheenColorMap:Te,sheenRoughnessMap:re,specularMap:oe,specularColorMap:Le,specularIntensityMap:Ze,transmission:Ne,transmissionMap:D,thicknessMap:Y,gradientMap:se,opaque:m.transparent===!1&&m.blending===Po&&m.alphaToCoverage===!1,alphaMap:ue,alphaTest:de,alphaHash:ce,combine:m.combine,mapUv:ze&&d(m.map.channel),aoMapUv:ye&&d(m.aoMap.channel),lightMapUv:Re&&d(m.lightMap.channel),bumpMapUv:ke&&d(m.bumpMap.channel),normalMapUv:Pe&&d(m.normalMap.channel),displacementMapUv:at&&d(m.displacementMap.channel),emissiveMapUv:Je&&d(m.emissiveMap.channel),metalnessMapUv:pt&&d(m.metalnessMap.channel),roughnessMapUv:bt&&d(m.roughnessMap.channel),anisotropyMapUv:Fe&&d(m.anisotropyMap.channel),clearcoatMapUv:F&&d(m.clearcoatMap.channel),clearcoatNormalMapUv:A&&d(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&d(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:pe&&d(m.diffuseRoughnessMap.channel),iridescenceMapUv:fe&&d(m.iridescenceMap.channel),iridescenceThicknessMapUv:me&&d(m.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&d(m.sheenColorMap.channel),sheenRoughnessMapUv:re&&d(m.sheenRoughnessMap.channel),specularMapUv:oe&&d(m.specularMap.channel),specularColorMapUv:Le&&d(m.specularColorMap.channel),specularIntensityMapUv:Ze&&d(m.specularIntensityMap.channel),transmissionMapUv:D&&d(m.transmissionMap.channel),thicknessMapUv:Y&&d(m.thicknessMap.channel),alphaMapUv:ue&&d(m.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(Pe||It),vertexNormals:!!V.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!V.attributes.uv&&(ze||ue),fog:!!H,useFog:m.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||V.attributes.normal===void 0&&Pe===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:_e,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:V.attributes.position!==void 0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:ie,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:G.filter(he=>he.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:B,decodeVideoTexture:ze&&m.map.isVideoTexture===!0&&wt.getTransfer(m.map.colorSpace)===Ht,decodeVideoTextureEmissive:Je&&m.emissiveMap.isVideoTexture===!0&&wt.getTransfer(m.emissiveMap.colorSpace)===Ht,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===kt,flipSided:m.side===zn,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:we&&m.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(we&&m.extensions.multiDraw===!0||et)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return Q.vertexUv1s=c.has(1),Q.vertexUv2s=c.has(2),Q.vertexUv3s=c.has(3),c.clear(),Q}function M(m){let b=[];if(m.shaderID?b.push(m.shaderID):(b.push(m.customVertexShaderID),b.push(m.customFragmentShaderID)),m.defines!==void 0)for(let R in m.defines)b.push(R),b.push(m.defines[R]);return m.isRawShaderMaterial===!1&&(v(b,m),g(b,m)),b.push(m.customProgramCacheKey),b.join()}function v(m,b){m.push(b.precision),m.push(b.outputColorSpace),m.push(b.envMapMode),m.push(b.envMapPMREM),m.push(b.envMapMaxLod),m.push(b.envMapSize),m.push(b.mapUv),m.push(b.alphaMapUv),m.push(b.lightMapUv),m.push(b.aoMapUv),m.push(b.bumpMapUv),m.push(b.normalMapUv),m.push(b.displacementMapUv),m.push(b.emissiveMapUv),m.push(b.metalnessMapUv),m.push(b.roughnessMapUv),m.push(b.anisotropyMapUv),m.push(b.clearcoatMapUv),m.push(b.clearcoatNormalMapUv),m.push(b.clearcoatRoughnessMapUv),m.push(b.diffuseRoughnessMapUv),m.push(b.iridescenceMapUv),m.push(b.iridescenceThicknessMapUv),m.push(b.sheenColorMapUv),m.push(b.sheenRoughnessMapUv),m.push(b.specularMapUv),m.push(b.specularColorMapUv),m.push(b.specularIntensityMapUv),m.push(b.transmissionMapUv),m.push(b.thicknessMapUv),m.push(b.combine),m.push(b.fogExp2),m.push(b.sizeAttenuation),m.push(b.morphTargetsCount),m.push(b.numSunLights),m.push(b.numDirLights),m.push(b.numPointLights),m.push(b.numSpotLights),m.push(b.numSpotLightMaps),m.push(b.numHemiLights),m.push(b.numRectAreaLights),m.push(b.numSunLightShadows),m.push(b.numDirLightShadows),m.push(b.numPointLightShadows),m.push(b.numSpotLightShadows),m.push(b.numSpotLightShadowsWithMaps),m.push(b.numLightProbeGrids),m.push(b.shadowMapType),m.push(b.toneMapping),m.push(b.numClippingPlanes),m.push(b.numClipIntersection),m.push(b.depthPacking)}function g(m,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),m.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),m.push(o.mask)}function _(m){let b=f[m.type],R;if(b){let C=ts[b];R=zm.clone(C.uniforms)}else R=m.uniforms;return R}function E(m,b){let R=u.get(b);return R!==void 0?++R.usedTimes:(R=new pM(i,b,m,s),l.push(R),u.set(b,R)),R}function x(m){if(--m.usedTimes===0){let b=l.indexOf(m);l[b]=l[l.length-1],l.pop(),u.delete(m.cacheKey),m.destroy()}}function T(m){a.remove(m)}function S(){a.dispose()}return{getParameters:p,getProgramCacheKey:M,getUniforms:_,acquireProgram:E,releaseProgram:x,releaseShaderCache:T,programs:l,dispose:S}}function vM(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function _M(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function i0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function s0(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,p,M,v,g){let _=i[e];return _===void 0?(_={id:f.id,object:f,geometry:d,material:p,materialVariant:o(f),groupOrder:M,renderOrder:f.renderOrder,z:v,group:g},i[e]=_):(_.id=f.id,_.object=f,_.geometry=d,_.material=p,_.materialVariant=o(f),_.groupOrder=M,_.renderOrder=f.renderOrder,_.z=v,_.group=g),e++,_}function c(f,d,p,M,v,g,_){_.reversedDepth===!0&&(v=-v);let E=a(f,d,p,M,v,g);p.transmission>0?n.push(E):p.transparent===!0?s.push(E):t.push(E)}function l(f,d,p,M,v,g){let _=a(f,d,p,M,v,g);p.transmission>0?n.unshift(_):p.transparent===!0?s.unshift(_):t.unshift(_)}function u(f,d){t.length>1&&t.sort(f||_M),n.length>1&&n.sort(d||i0),s.length>1&&s.sort(d||i0)}function h(){for(let f=e,d=i.length;f<d;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:h,sort:u}}function yM(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new s0,i.set(n,[o])):s>=r.length?(o=new s0,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function MM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new k,color:new De};break;case"SpotLight":t={position:new k,direction:new k,color:new De,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new De,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new De,groundColor:new De};break;case"RectAreaLight":t={color:new De,position:new k,halfWidth:new k,halfHeight:new k};break}return i[e.id]=t,t}}}function bM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var SM=0;function EM(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function TM(i){let e=new MM,t=bM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new k,r=new rt,o=new rt;function a(l){let u=0,h=0,f=0,d=0,p=0,M=0,v=0,g=0,_=0,E=0,x=0,T=0,S=0,m=0,b=0,R=0;l.sort(EM);for(let N=0,G=l.length;N<G;N++){let H=l[N],V=H.color,I=H.intensity,U=H.distance,z=null;if(H.shadow&&H.shadow.map&&(H.shadow.map.texture.format===js?z=H.shadow.map.texture:z=H.shadow.map.depthTexture||H.shadow.map.texture),H.isAmbientLight)u+=V.r*I,h+=V.g*I,f+=V.b*I;else if(H.isSunLight){let L=e.get(H);if(L.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){let O=H.shadow,W=t.get(H);W.shadowIntensity=O.intensity,W.shadowBias=O.bias,W.shadowNormalBias=O.normalBias,W.shadowRadius=O.radius,W.shadowMapSize.copy(O.mapSize).multiply(O.getFrameExtents()),n.sunShadow[p]=W,n.sunShadowMap[p]=z;let ee=O.getViewportCount();for(let ie=0;ie<ee;ie++)n.sunShadowMatrix[M+ie]=O.getMatrix(ie),n.sunShadowCascade[M+ie]=O._cascadeData[ie];M+=ee,p++}n.sun[d]=L,d++}else if(H.isDirectionalLight){let L=e.get(H);if(L.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){let O=H.shadow,W=t.get(H);W.shadowIntensity=O.intensity,W.shadowBias=O.bias,W.shadowNormalBias=O.normalBias,W.shadowRadius=O.radius,W.shadowMapSize=O.mapSize,n.directionalShadow[v]=W,n.directionalShadowMap[v]=z,n.directionalShadowMatrix[v]=H.shadow.matrix,T++}n.directional[v]=L,v++}else if(H.isSpotLight){let L=e.get(H);L.position.setFromMatrixPosition(H.matrixWorld),L.color.copy(V).multiplyScalar(I),L.distance=U,L.coneCos=Math.cos(H.angle),L.penumbraCos=Math.cos(H.angle*(1-H.penumbra)),L.decay=H.decay,n.spot[_]=L;let O=H.shadow;if(H.map&&(n.spotLightMap[b]=H.map,b++,O.updateMatrices(H),H.castShadow&&R++),n.spotLightMatrix[_]=O.matrix,H.castShadow){let W=t.get(H);W.shadowIntensity=O.intensity,W.shadowBias=O.bias,W.shadowNormalBias=O.normalBias,W.shadowRadius=O.radius,W.shadowMapSize=O.mapSize,n.spotShadow[_]=W,n.spotShadowMap[_]=z,m++}_++}else if(H.isRectAreaLight){let L=e.get(H);L.color.copy(V).multiplyScalar(I),L.halfWidth.set(H.width*.5,0,0),L.halfHeight.set(0,H.height*.5,0),n.rectArea[E]=L,E++}else if(H.isPointLight){let L=e.get(H);if(L.color.copy(H.color).multiplyScalar(H.intensity),L.distance=H.distance,L.decay=H.decay,H.castShadow){let O=H.shadow,W=t.get(H);W.shadowIntensity=O.intensity,W.shadowBias=O.bias,W.shadowNormalBias=O.normalBias,W.shadowRadius=O.radius,W.shadowMapSize=O.mapSize,W.shadowCameraNear=O.camera.near,W.shadowCameraFar=O.camera.far,n.pointShadow[g]=W,n.pointShadowMap[g]=z,n.pointShadowMatrix[g]=H.shadow.matrix,S++}n.point[g]=L,g++}else if(H.isHemisphereLight){let L=e.get(H);L.skyColor.copy(H.color).multiplyScalar(I),L.groundColor.copy(H.groundColor).multiplyScalar(I),n.hemi[x]=L,x++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=We.LTC_FLOAT_1,n.rectAreaLTC2=We.LTC_FLOAT_2):(n.rectAreaLTC1=We.LTC_HALF_1,n.rectAreaLTC2=We.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let C=n.hash;(C.sunLength!==d||C.directionalLength!==v||C.pointLength!==g||C.spotLength!==_||C.rectAreaLength!==E||C.hemiLength!==x||C.numSunShadows!==p||C.numDirectionalShadows!==T||C.numPointShadows!==S||C.numSpotShadows!==m||C.numSpotMaps!==b)&&(n.sun.length=d,n.directional.length=v,n.spot.length=_,n.rectArea.length=E,n.point.length=g,n.hemi.length=x,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=m,n.spotShadowMap.length=m,n.spotLightMatrix.length=m+b-R,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=R,C.sunLength=d,C.directionalLength=v,C.pointLength=g,C.spotLength=_,C.rectAreaLength=E,C.hemiLength=x,C.numSunShadows=p,C.numDirectionalShadows=T,C.numPointShadows=S,C.numSpotShadows=m,C.numSpotMaps=b,n.version=SM++)}function c(l,u){let h=0,f=0,d=0,p=0,M=0,v=0,g=u.matrixWorldInverse;for(let _=0,E=l.length;_<E;_++){let x=l[_];if(x.isSunLight){let T=n.sun[h];T.direction.setFromMatrixPosition(x.matrixWorld),T.direction.transformDirection(g),h++}else if(x.isDirectionalLight){let T=n.directional[f];T.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),f++}else if(x.isSpotLight){let T=n.spot[p];T.position.setFromMatrixPosition(x.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),p++}else if(x.isRectAreaLight){let T=n.rectArea[M];T.position.setFromMatrixPosition(x.matrixWorld),T.position.applyMatrix4(g),o.identity(),r.copy(x.matrixWorld),r.premultiply(g),o.extractRotation(r),T.halfWidth.set(x.width*.5,0,0),T.halfHeight.set(0,x.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),M++}else if(x.isPointLight){let T=n.point[d];T.position.setFromMatrixPosition(x.matrixWorld),T.position.applyMatrix4(g),d++}else if(x.isHemisphereLight){let T=n.hemi[v];T.direction.setFromMatrixPosition(x.matrixWorld),T.direction.transformDirection(g),v++}}}return{setup:a,setupView:c,state:n}}function r0(i){let e=new TM(i),t=[],n=[],s=[];function r(h){u.camera=h,t.length=0,n.length=0,s.length=0}function o(h){h.isLightProbeGrid?s.push(h):t.push(h)}function a(h){n.push(h)}function c(){e.setup(t),s.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function l(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function wM(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new r0(i),e.set(s,[a])):r>=o.length?(a=new r0(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var AM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,RM=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,CM=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],IM=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],o0=new rt,ic=new k,Lf=new k;function PM(i,e,t){let n=new Ws,s=new xe,r=new xe,o=new Et,a=new Al,c=new Rl,l={},u=t.maxTextureSize,h={[$i]:zn,[zn]:$i,[kt]:kt},f=new tn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xe},radius:{value:4}},vertexShader:AM,fragmentShader:RM}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new vt;p.setAttribute("position",new Xt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new gt(p,f),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ir;let g=this.type;this.render=function(S,m,b){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||S.length===0)return;this.type===Jp&&(tt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ir);let R=i.getRenderTarget(),C=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),G=i.state;G.setBlending(Pr),G.buffers.depth.getReversed()===!0?G.buffers.color.setClear(0,0,0,0):G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let H=g!==this.type;H&&m.traverse(function(V){V.material&&(Array.isArray(V.material)?V.material.forEach(I=>I.needsUpdate=!0):V.material.needsUpdate=!0)});for(let V=0,I=S.length;V<I;V++){let U=S[V],z=U.shadow;if(z===void 0){tt("WebGLShadowMap:",U,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let L=z.getFrameExtents();s.multiply(L),r.copy(z.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/L.x),s.x=r.x*L.x,z.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/L.y),s.y=r.y*L.y,z.mapSize.y=r.y));let O=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=O,z.map===null||H===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Io){if(U.isPointLight){tt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new Fn(s.x,s.y,{format:js,type:ti,minFilter:mn,magFilter:mn,generateMipmaps:!1}),z.map.texture.name=U.name+".shadowMap",z.map.depthTexture=new ys(s.x,s.y,Xn),z.map.depthTexture.name=U.name+".shadowMapDepth",z.map.depthTexture.format=Yi,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Yt,z.map.depthTexture.magFilter=Yt}else U.isPointLight?(z.map=new rc(s.x),z.map.depthTexture=new Aa(s.x,Oi)):(z.map=new Fn(s.x,s.y),z.map.depthTexture=new ys(s.x,s.y,Oi)),z.map.depthTexture.name=U.name+".shadowMap",z.map.depthTexture.format=Yi,this.type===Ir?(z.map.depthTexture.compareFunction=O?pf:df,z.map.depthTexture.minFilter=mn,z.map.depthTexture.magFilter=mn):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Yt,z.map.depthTexture.magFilter=Yt);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let W=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();U.isPointLight!==!0&&z.updateMatrices(U,b);let ee=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:b.layers;for(let ie=0;ie<W;ie++){let Ae=z.getCamera(ie);if(U.isPointLight){let K=z.camera,ge=z.matrix,Ce=U.distance||K.far;Ce!==K.far&&(K.far=Ce,K.updateProjectionMatrix()),ic.setFromMatrixPosition(U.matrixWorld),K.position.copy(ic),Lf.copy(K.position),Lf.add(CM[ie]),K.up.copy(IM[ie]),K.lookAt(Lf),K.updateMatrixWorld(),ge.makeTranslation(-ic.x,-ic.y,-ic.z),o0.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),z._frustum.setFromProjectionMatrix(o0,K.coordinateSystem,K.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,ie),i.clear();else{ie===0&&(i.setRenderTarget(z.map),i.clear());let K=z.getViewport(ie);o.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),G.viewport(o)}n=z.getFrustum(ie),x(m,b,Ae,U,ee,this.type)}z.isPointLightShadow!==!0&&this.type===Io&&_(z,b),z.needsUpdate=!1}g=this.type,v.needsUpdate=!1,i.setRenderTarget(R,C,N)};function _(S,m){let b=e.update(M);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null?S.mapPass=new Fn(s.x,s.y,{format:js,type:ti}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),f.uniforms.shadow_pass.value=S.map.depthTexture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(m,null,b,f,M,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(m,null,b,d,M,null)}function E(S,m,b,R){let C=null,N=b.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(N!==void 0)C=N;else if(C=b.isPointLight===!0?c:a,i.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let G=C.uuid,H=m.uuid,V=l[G];V===void 0&&(V={},l[G]=V);let I=V[H];I===void 0&&(I=C.clone(),V[H]=I,m.addEventListener("dispose",T)),C=I}if(C.visible=m.visible,C.wireframe=m.wireframe,R===Io?C.side=m.shadowSide!==null?m.shadowSide:m.side:C.side=m.shadowSide!==null?m.shadowSide:h[m.side],C.alphaMap=m.alphaMap,C.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,C.map=m.map,C.clipShadows=m.clipShadows,C.clippingPlanes=m.clippingPlanes,C.clipIntersection=m.clipIntersection,C.displacementMap=m.displacementMap,C.displacementScale=m.displacementScale,C.displacementBias=m.displacementBias,C.wireframeLinewidth=m.wireframeLinewidth,C.linewidth=m.linewidth,b.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let G=i.properties.get(C);G.light=b}return C}function x(S,m,b,R,C,N){if(S.visible===!1)return;if(S.layers.test(C)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&N===Io)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,S.matrixWorld);let V=e.update(S),I=S.material;if(Array.isArray(I)){let U=V.groups;for(let z=0,L=U.length;z<L;z++){let O=U[z],W=I[O.materialIndex];if(W&&W.visible){let ee=E(S,W,R,N);S.onBeforeShadow(i,S,m,b,V,ee,O),i.renderBufferDirect(b,null,V,ee,S,O),S.onAfterShadow(i,S,m,b,V,ee,O)}}}else if(I.visible){let U=E(S,I,R,N);S.onBeforeShadow(i,S,m,b,V,U,null),i.renderBufferDirect(b,null,V,U,S,null),S.onAfterShadow(i,S,m,b,V,U,null)}}let H=S.children;for(let V=0,I=H.length;V<I;V++)x(H[V],m,b,R,C,N)}function T(S){S.target.removeEventListener("dispose",T);for(let b in l){let R=l[b],C=S.target.uuid;C in R&&(R[C].dispose(),delete R[C])}}}function LM(i,e){function t(){let D=!1,Y=new Et,se=null,ue=new Et(0,0,0,0);return{setMask:function(de){se!==de&&!D&&(i.colorMask(de,de,de,de),se=de)},setLocked:function(de){D=de},setClear:function(de,ce,we,B,le){le===!0&&(de*=B,ce*=B,we*=B),Y.set(de,ce,we,B),ue.equals(Y)===!1&&(i.clearColor(de,ce,we,B),ue.copy(Y))},reset:function(){D=!1,se=null,ue.set(-1,0,0,0)}}}function n(){let D=!1,Y=!1,se=null,ue=null,de=null;return{setReversed:function(ce){if(Y!==ce){let we=e.get("EXT_clip_control");ce?we.clipControlEXT(we.LOWER_LEFT_EXT,we.ZERO_TO_ONE_EXT):we.clipControlEXT(we.LOWER_LEFT_EXT,we.NEGATIVE_ONE_TO_ONE_EXT),Y=ce;let B=de;de=null,this.setClear(B)}},getReversed:function(){return Y},setTest:function(ce){ce?_e(i.DEPTH_TEST):Se(i.DEPTH_TEST)},setMask:function(ce){se!==ce&&!D&&(i.depthMask(ce),se=ce)},setFunc:function(ce){if(Y&&(ce=Im[ce]),ue!==ce){switch(ce){case cl:i.depthFunc(i.NEVER);break;case ll:i.depthFunc(i.ALWAYS);break;case ul:i.depthFunc(i.LESS);break;case uo:i.depthFunc(i.LEQUAL);break;case hl:i.depthFunc(i.EQUAL);break;case fl:i.depthFunc(i.GEQUAL);break;case dl:i.depthFunc(i.GREATER);break;case pl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ue=ce}},setLocked:function(ce){D=ce},setClear:function(ce){de!==ce&&(de=ce,Y&&(ce=1-ce),i.clearDepth(ce))},reset:function(){D=!1,se=null,ue=null,de=null,Y=!1}}}function s(){let D=!1,Y=null,se=null,ue=null,de=null,ce=null,we=null,B=null,le=null;return{setTest:function(Q){D||(Q?_e(i.STENCIL_TEST):Se(i.STENCIL_TEST))},setMask:function(Q){Y!==Q&&!D&&(i.stencilMask(Q),Y=Q)},setFunc:function(Q,he,Oe){(se!==Q||ue!==he||de!==Oe)&&(i.stencilFunc(Q,he,Oe),se=Q,ue=he,de=Oe)},setOp:function(Q,he,Oe){(ce!==Q||we!==he||B!==Oe)&&(i.stencilOp(Q,he,Oe),ce=Q,we=he,B=Oe)},setLocked:function(Q){D=Q},setClear:function(Q){le!==Q&&(i.clearStencil(Q),le=Q)},reset:function(){D=!1,Y=null,se=null,ue=null,de=null,ce=null,we=null,B=null,le=null}}}let r=new t,o=new n,a=new s,c={},l=new WeakMap,u={},h={},f={},d=new WeakMap,p=[],M=null,v=!1,g=null,_=null,E=null,x=null,T=null,S=null,m=null,b=new De(0,0,0),R=0,C=!1,N=null,G=null,H=null,V=null,I=null,U=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,L=0,O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?(L=parseFloat(/^WebGL (\d)/.exec(O)[1]),z=L>=1):O.indexOf("OpenGL ES")!==-1&&(L=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),z=L>=2);let W=null,ee={},ie=i.getParameter(i.SCISSOR_BOX),Ae=i.getParameter(i.VIEWPORT),K=new Et().fromArray(ie),ge=new Et().fromArray(Ae);function Ce(D,Y,se,ue){let de=new Uint8Array(4),ce=i.createTexture();i.bindTexture(D,ce),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let we=0;we<se;we++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(Y,0,i.RGBA,1,1,ue,0,i.RGBA,i.UNSIGNED_BYTE,de):i.texImage2D(Y+we,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,de);return ce}let Ge={};Ge[i.TEXTURE_2D]=Ce(i.TEXTURE_2D,i.TEXTURE_2D,1),Ge[i.TEXTURE_CUBE_MAP]=Ce(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ge[i.TEXTURE_2D_ARRAY]=Ce(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ge[i.TEXTURE_3D]=Ce(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),_e(i.DEPTH_TEST),o.setFunc(uo),Pe(!1),at(Yh),_e(i.CULL_FACE),Re(Pr);function _e(D){u[D]!==!0&&(i.enable(D),u[D]=!0)}function Se(D){u[D]!==!1&&(i.disable(D),u[D]=!1)}function et(D,Y){return D===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===Y&&f[i.READ_FRAMEBUFFER]===Y?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Y),f[i.DRAW_FRAMEBUFFER]=Y,f[i.READ_FRAMEBUFFER]=Y,!0):f[D]===Y?!1:(i.bindFramebuffer(D,Y),f[D]=Y,!0)}function ze(D){return D===i.FRAMEBUFFER&&(D=i.DRAW_FRAMEBUFFER),f[D]||null}function Ye(D,Y){let se=p,ue=!1;if(D){se=d.get(Y),se===void 0&&(se=[],d.set(Y,se));let de=D.textures;if(se.length!==de.length||se[0]!==i.COLOR_ATTACHMENT0){for(let ce=0,we=de.length;ce<we;ce++)se[ce]=i.COLOR_ATTACHMENT0+ce;se.length=de.length,ue=!0}}else se[0]!==i.BACK&&(se[0]=i.BACK,ue=!0);ue&&i.drawBuffers(se)}function Ke(D){return M!==D?(i.useProgram(D),M=D,!0):!1}let ae={[Lr]:i.FUNC_ADD,[Qp]:i.FUNC_SUBTRACT,[em]:i.FUNC_REVERSE_SUBTRACT};ae[tm]=i.MIN,ae[nm]=i.MAX;let ye={[im]:i.ZERO,[No]:i.ONE,[sm]:i.SRC_COLOR,[jh]:i.SRC_ALPHA,[um]:i.SRC_ALPHA_SATURATE,[cm]:i.DST_COLOR,[om]:i.DST_ALPHA,[rm]:i.ONE_MINUS_SRC_COLOR,[Nr]:i.ONE_MINUS_SRC_ALPHA,[lm]:i.ONE_MINUS_DST_COLOR,[am]:i.ONE_MINUS_DST_ALPHA,[hm]:i.CONSTANT_COLOR,[fm]:i.ONE_MINUS_CONSTANT_COLOR,[dm]:i.CONSTANT_ALPHA,[pm]:i.ONE_MINUS_CONSTANT_ALPHA};function Re(D,Y,se,ue,de,ce,we,B,le,Q){if(D===Pr){v===!0&&(Se(i.BLEND),v=!1);return}if(v===!1&&(_e(i.BLEND),v=!0),D!==Lo){if(D!==g||Q!==C){if((_!==Lr||T!==Lr)&&(i.blendEquation(i.FUNC_ADD),_=Lr,T=Lr),Q)switch(D){case Po:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case qn:i.blendFunc(i.ONE,i.ONE);break;case Zh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Kh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ot("WebGLState: Invalid blending: ",D);break}else switch(D){case Po:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case qn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Zh:ot("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Kh:ot("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ot("WebGLState: Invalid blending: ",D);break}E=null,x=null,S=null,m=null,b.set(0,0,0),R=0,g=D,C=Q}return}de=de||Y,ce=ce||se,we=we||ue,(Y!==_||de!==T)&&(i.blendEquationSeparate(ae[Y],ae[de]),_=Y,T=de),(se!==E||ue!==x||ce!==S||we!==m)&&(i.blendFuncSeparate(ye[se],ye[ue],ye[ce],ye[we]),E=se,x=ue,S=ce,m=we),(B.equals(b)===!1||le!==R)&&(i.blendColor(B.r,B.g,B.b,le),b.copy(B),R=le),g=D,C=!1}function ke(D,Y){D.side===kt?Se(i.CULL_FACE):_e(i.CULL_FACE);let se=D.side===zn;Y&&(se=!se),Pe(se),D.blending===Po&&D.transparent===!1?Re(Pr):Re(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);let ue=D.stencilWrite;a.setTest(ue),ue&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),pt(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?_e(i.SAMPLE_ALPHA_TO_COVERAGE):Se(i.SAMPLE_ALPHA_TO_COVERAGE)}function Pe(D){N!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),N=D)}function at(D){D!==jp?(_e(i.CULL_FACE),D!==G&&(D===Yh?i.cullFace(i.BACK):D===$p?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Se(i.CULL_FACE),G=D}function Je(D){D!==H&&(z&&i.lineWidth(D),H=D)}function pt(D,Y,se){D?(_e(i.POLYGON_OFFSET_FILL),(V!==Y||I!==se)&&(V=Y,I=se,o.getReversed()&&(Y=-Y,se=-se),i.polygonOffset(Y,se))):Se(i.POLYGON_OFFSET_FILL)}function bt(D){D?_e(i.SCISSOR_TEST):Se(i.SCISSOR_TEST)}function It(D){D===void 0&&(D=i.TEXTURE0+U-1),W!==D&&(i.activeTexture(D),W=D)}function q(D,Y,se){se===void 0&&(W===null?se=i.TEXTURE0+U-1:se=W);let ue=ee[se];ue===void 0&&(ue={type:void 0,texture:void 0},ee[se]=ue),(ue.type!==D||ue.texture!==Y)&&(W!==se&&(i.activeTexture(se),W=se),i.bindTexture(D,Y||Ge[D]),ue.type=D,ue.texture=Y)}function Kt(){let D=ee[W];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function j(){try{i.compressedTexImage2D(...arguments)}catch(D){ot("WebGLState:",D)}}function Me(){try{i.compressedTexImage3D(...arguments)}catch(D){ot("WebGLState:",D)}}function te(){try{i.texSubImage2D(...arguments)}catch(D){ot("WebGLState:",D)}}function Ve(){try{i.texSubImage3D(...arguments)}catch(D){ot("WebGLState:",D)}}function Ne(){try{i.compressedTexSubImage2D(...arguments)}catch(D){ot("WebGLState:",D)}}function Fe(){try{i.compressedTexSubImage3D(...arguments)}catch(D){ot("WebGLState:",D)}}function F(){try{i.texStorage2D(...arguments)}catch(D){ot("WebGLState:",D)}}function A(){try{i.texStorage3D(...arguments)}catch(D){ot("WebGLState:",D)}}function Z(){try{i.texImage2D(...arguments)}catch(D){ot("WebGLState:",D)}}function pe(){try{i.texImage3D(...arguments)}catch(D){ot("WebGLState:",D)}}function fe(D){return h[D]!==void 0?h[D]:i.getParameter(D)}function me(D,Y){h[D]!==Y&&(i.pixelStorei(D,Y),h[D]=Y)}function Te(D){K.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),K.copy(D))}function re(D){ge.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),ge.copy(D))}function oe(D,Y){let se=l.get(Y);se===void 0&&(se=new WeakMap,l.set(Y,se));let ue=se.get(D);ue===void 0&&(ue=i.getUniformBlockIndex(Y,D.name),i.uniformBlockBinding(Y,ue,ue),se.set(D,ue))}function Le(D,Y,se){let de=l.get(Y).get(D);c[de]!==se&&(i.bindBufferBase(i.UNIFORM_BUFFER,de,se),c[de]=se)}function Ze(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},W=null,ee={},f={},c={},d=new WeakMap,p=[],M=null,v=!1,g=null,_=null,E=null,x=null,T=null,S=null,m=null,b=new De(0,0,0),R=0,C=!1,N=null,G=null,H=null,V=null,I=null,K.set(0,0,i.canvas.width,i.canvas.height),ge.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:_e,disable:Se,bindFramebuffer:et,getBoundFramebuffer:ze,drawBuffers:Ye,useProgram:Ke,setBlending:Re,setMaterial:ke,setFlipSided:Pe,setCullFace:at,setLineWidth:Je,setPolygonOffset:pt,setScissorTest:bt,activeTexture:It,bindTexture:q,unbindTexture:Kt,compressedTexImage2D:j,compressedTexImage3D:Me,texImage2D:Z,texImage3D:pe,pixelStorei:me,getParameter:fe,updateUBOMapping:oe,uniformBlockBinding:Le,texStorage2D:F,texStorage3D:A,texSubImage2D:te,texSubImage3D:Ve,compressedTexSubImage2D:Ne,compressedTexSubImage3D:Fe,scissor:Te,viewport:re,reset:Ze}}function NM(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new xe,u=new WeakMap,h=new Set,f,d=new WeakMap,p=new Set,M=new FinalizationRegistry(F=>p.delete(F)),v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(F,A){return v?new OffscreenCanvas(F,A):po("canvas")}function _(F,A,Z){let pe=1,fe=Fe(F);if((fe.width>Z||fe.height>Z)&&(pe=Z/Math.max(fe.width,fe.height)),pe<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){let me=Math.floor(pe*fe.width),Te=Math.floor(pe*fe.height);f===void 0&&(f=g(me,Te));let re=A?g(me,Te):f;return re.width=me,re.height=Te,re.getContext("2d").drawImage(F,0,0,me,Te),tt("WebGLRenderer: Texture has been resized from ("+fe.width+"x"+fe.height+") to ("+me+"x"+Te+")."),re}else return"data"in F&&tt("WebGLRenderer: Image in DataTexture is too big ("+fe.width+"x"+fe.height+")."),F;return F}function E(F){return F.type===Xn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:F.generateMipmaps}function x(F){i.generateMipmap(F)}function T(F){return F.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?i.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(F,A,Z,pe,fe,me=!1){if(F!==null){if(i[F]!==void 0)return i[F];tt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let Te;pe&&(Te=e.get("EXT_texture_norm16"),Te||tt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let re=A;if(A===i.RED&&(Z===i.FLOAT&&(re=i.R32F),Z===i.HALF_FLOAT&&(re=i.R16F),Z===i.UNSIGNED_BYTE&&(re=i.R8),Z===i.UNSIGNED_SHORT&&Te&&(re=Te.R16_EXT),Z===i.SHORT&&Te&&(re=Te.R16_SNORM_EXT)),A===i.RED_INTEGER&&(Z===i.UNSIGNED_BYTE&&(re=i.R8UI),Z===i.UNSIGNED_SHORT&&(re=i.R16UI),Z===i.UNSIGNED_INT&&(re=i.R32UI),Z===i.BYTE&&(re=i.R8I),Z===i.SHORT&&(re=i.R16I),Z===i.INT&&(re=i.R32I)),A===i.RG&&(Z===i.FLOAT&&(re=i.RG32F),Z===i.HALF_FLOAT&&(re=i.RG16F),Z===i.UNSIGNED_BYTE&&(re=i.RG8),Z===i.UNSIGNED_SHORT&&Te&&(re=Te.RG16_EXT),Z===i.SHORT&&Te&&(re=Te.RG16_SNORM_EXT)),A===i.RG_INTEGER&&(Z===i.UNSIGNED_BYTE&&(re=i.RG8UI),Z===i.UNSIGNED_SHORT&&(re=i.RG16UI),Z===i.UNSIGNED_INT&&(re=i.RG32UI),Z===i.BYTE&&(re=i.RG8I),Z===i.SHORT&&(re=i.RG16I),Z===i.INT&&(re=i.RG32I)),A===i.RGB_INTEGER&&(Z===i.UNSIGNED_BYTE&&(re=i.RGB8UI),Z===i.UNSIGNED_SHORT&&(re=i.RGB16UI),Z===i.UNSIGNED_INT&&(re=i.RGB32UI),Z===i.BYTE&&(re=i.RGB8I),Z===i.SHORT&&(re=i.RGB16I),Z===i.INT&&(re=i.RGB32I)),A===i.RGBA_INTEGER&&(Z===i.UNSIGNED_BYTE&&(re=i.RGBA8UI),Z===i.UNSIGNED_SHORT&&(re=i.RGBA16UI),Z===i.UNSIGNED_INT&&(re=i.RGBA32UI),Z===i.BYTE&&(re=i.RGBA8I),Z===i.SHORT&&(re=i.RGBA16I),Z===i.INT&&(re=i.RGBA32I)),A===i.RGB&&(Z===i.UNSIGNED_SHORT&&Te&&(re=Te.RGB16_EXT),Z===i.SHORT&&Te&&(re=Te.RGB16_SNORM_EXT),Z===i.UNSIGNED_INT_5_9_9_9_REV&&(re=i.RGB9_E5),Z===i.UNSIGNED_INT_10F_11F_11F_REV&&(re=i.R11F_G11F_B10F)),A===i.RGBA){let oe=me?va:wt.getTransfer(fe);Z===i.FLOAT&&(re=i.RGBA32F),Z===i.HALF_FLOAT&&(re=i.RGBA16F),Z===i.UNSIGNED_BYTE&&(re=oe===Ht?i.SRGB8_ALPHA8:i.RGBA8),Z===i.UNSIGNED_SHORT&&Te&&(re=Te.RGBA16_EXT),Z===i.SHORT&&Te&&(re=Te.RGBA16_SNORM_EXT),Z===i.UNSIGNED_SHORT_4_4_4_4&&(re=i.RGBA4),Z===i.UNSIGNED_SHORT_5_5_5_1&&(re=i.RGB5_A1)}return(re===i.R16F||re===i.R32F||re===i.RG16F||re===i.RG32F||re===i.RGBA16F||re===i.RGBA32F)&&e.get("EXT_color_buffer_float"),re}function m(F,A){let Z;return F?A===null||A===Oi||A===Dr?Z=i.DEPTH24_STENCIL8:A===Xn?Z=i.DEPTH32F_STENCIL8:A===Fo&&(Z=i.DEPTH24_STENCIL8,tt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Oi||A===Dr?Z=i.DEPTH_COMPONENT24:A===Xn?Z=i.DEPTH_COMPONENT32F:A===Fo&&(Z=i.DEPTH_COMPONENT16),Z}function b(F,A){return E(F)===!0||F.isFramebufferTexture&&F.minFilter!==Yt&&F.minFilter!==mn?Math.log2(Math.max(A.width,A.height))+1:F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?A.mipmaps.length:1}function R(F){let A=new WeakRef(F);n.get(F).__ref=A,p.add(A),M.register(F,A,A)}function C(F){let A=n.get(F).__ref;A!==void 0&&(p.delete(A),M.unregister(A))}function N(F){H(F.target)}function G(F){V(F.target)}function H(F){F.removeEventListener("dispose",N),C(F),U(F),F.isVideoTexture&&u.delete(F),F.isHTMLTexture&&h.delete(F)}function V(F){F.removeEventListener("dispose",G),C(F),L(F)}function I(){for(let F of p){let A=F.deref();A!==void 0&&(A.isRenderTarget===!0?V(A):H(A))}p.clear(),h.clear()}function U(F){let A=n.get(F);if(A.__webglInit===void 0)return;let Z=F.source,pe=d.get(Z);if(pe){let fe=pe[A.__cacheKey];fe.usedTimes--,fe.usedTimes===0&&z(F),Object.keys(pe).length===0&&d.delete(Z)}n.remove(F)}function z(F){let A=n.get(F);i.deleteTexture(A.__webglTexture);let Z=F.source,pe=d.get(Z);delete pe[A.__cacheKey],o.memory.textures--}function L(F){let A=n.get(F);A.__depthDisposeCallback&&A.__depthDisposeCallback();let Z=F.depthTexture;if(Z&&Z.renderTarget===F&&H(Z),F.isWebGLCubeRenderTarget)for(let fe=0;fe<6;fe++){if(Array.isArray(A.__webglFramebuffer[fe]))for(let me=0;me<A.__webglFramebuffer[fe].length;me++)i.deleteFramebuffer(A.__webglFramebuffer[fe][me]);else i.deleteFramebuffer(A.__webglFramebuffer[fe]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[fe])}else{if(Array.isArray(A.__webglFramebuffer))for(let fe=0;fe<A.__webglFramebuffer.length;fe++)i.deleteFramebuffer(A.__webglFramebuffer[fe]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let fe=0;fe<A.__webglColorRenderbuffer.length;fe++)A.__webglColorRenderbuffer[fe]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[fe]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let pe=F.textures;for(let fe=0,me=pe.length;fe<me;fe++){let Te=n.get(pe[fe]);Te.__webglTexture&&(i.deleteTexture(Te.__webglTexture),o.memory.textures--),n.remove(pe[fe])}n.remove(F)}let O=0;function W(){O=0}function ee(){return O}function ie(F){O=F}function Ae(){let F=O;return F>=s.maxTextures&&tt("WebGLTextures: Trying to use "+(F+1)+" texture units while this GPU supports only "+s.maxTextures),O+=1,F}function K(F){let A=[];return A.push(F.wrapS),A.push(F.wrapT),A.push(F.wrapR||0),A.push(F.magFilter),A.push(F.minFilter),A.push(F.anisotropy),A.push(F.internalFormat),A.push(F.format),A.push(F.type),A.push(F.generateMipmaps),A.push(F.mipmapsAutoUpdate),A.push(F.premultiplyAlpha),A.push(F.flipY),A.push(F.unpackAlignment),A.push(F.colorSpace),A.join()}function ge(F,A){let Z=n.get(F);if(F.isVideoTexture&&Ve(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&Z.__version!==F.version){let pe=F.image;if(pe===null)tt("WebGLRenderer: Texture marked for update but no image data found.");else if(pe.complete===!1)tt("WebGLRenderer: Texture marked for update but image is incomplete");else{Re(Z,F,A);return}}else F.isExternalTexture&&(Z.__webglTexture=F.sourceTexture?F.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,Z.__webglTexture,i.TEXTURE0+A)}function Ce(F,A){let Z=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&Z.__version!==F.version){Re(Z,F,A);return}else F.isExternalTexture&&(Z.__webglTexture=F.sourceTexture?F.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,Z.__webglTexture,i.TEXTURE0+A)}function Ge(F,A){let Z=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&Z.__version!==F.version){Re(Z,F,A);return}t.bindTexture(i.TEXTURE_3D,Z.__webglTexture,i.TEXTURE0+A)}function _e(F,A){let Z=n.get(F);if(F.version>0&&Z.__version!==F.version){ke(Z,F,A);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture,i.TEXTURE0+A)}let Se={[ii]:i.REPEAT,[yi]:i.CLAMP_TO_EDGE,[ho]:i.MIRRORED_REPEAT},et={[Yt]:i.NEAREST,[Do]:i.NEAREST_MIPMAP_NEAREST,[Ya]:i.NEAREST_MIPMAP_LINEAR,[mn]:i.LINEAR,[Bl]:i.LINEAR_MIPMAP_NEAREST,[Ji]:i.LINEAR_MIPMAP_LINEAR},ze={[bm]:i.NEVER,[mf]:i.ALWAYS,[Sm]:i.LESS,[df]:i.LEQUAL,[Em]:i.EQUAL,[pf]:i.GEQUAL,[Tm]:i.GREATER,[wm]:i.NOTEQUAL};function Ye(F,A){let Z=A.magFilter,pe=A.minFilter;if(A.type===Xn&&A.format!==Yi&&A.format!==Qi&&e.has("OES_texture_float_linear")===!1&&((Z!==Yt||pe!==Yt&&pe!==Do)&&bi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Z=Yt,pe=pe!==Yt&&pe!==mn&&A.mipmaps.length>0?Do:Yt),i.texParameteri(F,i.TEXTURE_WRAP_S,Se[A.wrapS]),i.texParameteri(F,i.TEXTURE_WRAP_T,Se[A.wrapT]),(F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY)&&i.texParameteri(F,i.TEXTURE_WRAP_R,Se[A.wrapR]),i.texParameteri(F,i.TEXTURE_MAG_FILTER,et[Z]),i.texParameteri(F,i.TEXTURE_MIN_FILTER,et[pe]),A.compareFunction&&(i.texParameteri(F,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(F,i.TEXTURE_COMPARE_FUNC,ze[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Yt||A.minFilter!==Ya&&A.minFilter!==Ji||A.type===Xn&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let fe=e.get("EXT_texture_filter_anisotropic");i.texParameterf(F,fe.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function Ke(F,A){let Z=!1;F.__webglInit===void 0&&(F.__webglInit=!0,A.addEventListener("dispose",N),R(A));let pe=A.source,fe=d.get(pe);fe===void 0&&(fe={},d.set(pe,fe));let me=K(A);if(me!==F.__cacheKey){fe[me]===void 0&&(fe[me]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Z=!0),fe[me].usedTimes++;let Te=fe[F.__cacheKey];Te!==void 0&&(fe[F.__cacheKey].usedTimes--,Te.usedTimes===0&&z(A)),F.__cacheKey=me,F.__webglTexture=fe[me].texture}return Z}function ae(F,A,Z){return Math.floor(Math.floor(F/Z)/A)}function ye(F,A,Z,pe){let me=F.updateRanges;if(me.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,Z,pe,A.data);else{me.sort((Ze,D)=>Ze.start-D.start);let Te=0;for(let Ze=1;Ze<me.length;Ze++){let D=me[Te],Y=me[Ze],se=D.start+D.count,ue=ae(Y.start,A.width,4),de=ae(D.start,A.width,4);Y.start<=se+1&&ue===de&&ae(Y.start+Y.count-1,A.width,4)===ue?D.count=Math.max(D.count,Y.start+Y.count-D.start):(++Te,me[Te]=Y)}me.length=Te+1;let re=t.getParameter(i.UNPACK_ROW_LENGTH),oe=t.getParameter(i.UNPACK_SKIP_PIXELS),Le=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let Ze=0,D=me.length;Ze<D;Ze++){let Y=me[Ze],se=Math.floor(Y.start/4),ue=Math.ceil(Y.count/4),de=se%A.width,ce=Math.floor(se/A.width),we=ue,B=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,de),t.pixelStorei(i.UNPACK_SKIP_ROWS,ce),t.texSubImage2D(i.TEXTURE_2D,0,de,ce,we,B,Z,pe,A.data)}F.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,re),t.pixelStorei(i.UNPACK_SKIP_PIXELS,oe),t.pixelStorei(i.UNPACK_SKIP_ROWS,Le)}}function Re(F,A,Z){let pe=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(pe=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(pe=i.TEXTURE_3D);let fe=Ke(F,A),me=A.source;t.bindTexture(pe,F.__webglTexture,i.TEXTURE0+Z);let Te=n.get(me);if(me.version!==Te.__version||fe===!0){if(t.activeTexture(i.TEXTURE0+Z),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let B=wt.getPrimaries(wt.workingColorSpace),le=A.colorSpace===Ps?null:wt.getPrimaries(A.colorSpace),Q=A.colorSpace===Ps||B===le?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q)}t.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment);let oe=_(A.image,!1,s.maxTextureSize);oe=Ne(A,oe);let Le=r.convert(A.format,A.colorSpace),Ze=r.convert(A.type),D=S(A.internalFormat,Le,Ze,A.normalized,A.colorSpace,A.isVideoTexture);Ye(pe,A);let Y,se=A.mipmaps,ue=A.isVideoTexture!==!0,de=Te.__version===void 0||fe===!0,ce=me.dataReady,we=b(A,oe);if(A.isDepthTexture)D=m(A.format===Qi,A.type),de&&(ue?t.texStorage2D(i.TEXTURE_2D,1,D,oe.width,oe.height):t.texImage2D(i.TEXTURE_2D,0,D,oe.width,oe.height,0,Le,Ze,null));else if(A.isDataTexture)if(se.length>0){ue&&de&&t.texStorage2D(i.TEXTURE_2D,we,D,se[0].width,se[0].height);for(let B=0,le=se.length;B<le;B++)Y=se[B],ue?ce&&t.texSubImage2D(i.TEXTURE_2D,B,0,0,Y.width,Y.height,Le,Ze,Y.data):t.texImage2D(i.TEXTURE_2D,B,D,Y.width,Y.height,0,Le,Ze,Y.data);A.generateMipmaps=!1}else ue?(de&&t.texStorage2D(i.TEXTURE_2D,we,D,oe.width,oe.height),ce&&ye(A,oe,Le,Ze)):t.texImage2D(i.TEXTURE_2D,0,D,oe.width,oe.height,0,Le,Ze,oe.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){ue&&de&&t.texStorage3D(i.TEXTURE_2D_ARRAY,we,D,se[0].width,se[0].height,oe.depth);for(let B=0,le=se.length;B<le;B++)if(Y=se[B],A.format!==Ti)if(Le!==null)if(ue){if(ce)if(A.layerUpdates.size>0){let Q=Tf(Y.width,Y.height,A.format,A.type);for(let he of A.layerUpdates){let Oe=Y.data.subarray(he*Q/Y.data.BYTES_PER_ELEMENT,(he+1)*Q/Y.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,B,0,0,he,Y.width,Y.height,1,Le,Oe)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,B,0,0,0,Y.width,Y.height,oe.depth,Le,Y.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,B,D,Y.width,Y.height,oe.depth,0,Y.data,0,0);else tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ue?ce&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,B,0,0,0,Y.width,Y.height,oe.depth,Le,Ze,Y.data):t.texImage3D(i.TEXTURE_2D_ARRAY,B,D,Y.width,Y.height,oe.depth,0,Le,Ze,Y.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{ue&&de&&t.texStorage2D(i.TEXTURE_2D,we,D,se[0].width,se[0].height);for(let B=0,le=se.length;B<le;B++)Y=se[B],A.format!==Ti?Le!==null?ue?ce&&t.compressedTexSubImage2D(i.TEXTURE_2D,B,0,0,Y.width,Y.height,Le,Y.data):t.compressedTexImage2D(i.TEXTURE_2D,B,D,Y.width,Y.height,0,Y.data):tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ue?ce&&t.texSubImage2D(i.TEXTURE_2D,B,0,0,Y.width,Y.height,Le,Ze,Y.data):t.texImage2D(i.TEXTURE_2D,B,D,Y.width,Y.height,0,Le,Ze,Y.data)}else if(A.isDataArrayTexture)if(ue){if(de&&t.texStorage3D(i.TEXTURE_2D_ARRAY,we,D,oe.width,oe.height,oe.depth),ce)if(A.layerUpdates.size>0){let B=Tf(oe.width,oe.height,A.format,A.type);for(let le of A.layerUpdates){let Q=oe.data.subarray(le*B/oe.data.BYTES_PER_ELEMENT,(le+1)*B/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,le,oe.width,oe.height,1,Le,Ze,Q)}A.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,Le,Ze,oe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,D,oe.width,oe.height,oe.depth,0,Le,Ze,oe.data);else if(A.isData3DTexture)ue?(de&&t.texStorage3D(i.TEXTURE_3D,we,D,oe.width,oe.height,oe.depth),ce&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,Le,Ze,oe.data)):t.texImage3D(i.TEXTURE_3D,0,D,oe.width,oe.height,oe.depth,0,Le,Ze,oe.data);else if(A.isFramebufferTexture){if(de)if(ue)t.texStorage2D(i.TEXTURE_2D,we,D,oe.width,oe.height);else{let B=oe.width,le=oe.height;for(let Q=0;Q<we;Q++)t.texImage2D(i.TEXTURE_2D,Q,D,B,le,0,Le,Ze,null),B>>=1,le>>=1}}else if(A.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let B=i.canvas;if(B.getAttribute("content")!=="drawable"&&B.setAttribute("content","drawable"),oe.hasAttribute("drawable")||oe.setAttribute("drawable",""),oe.parentNode!==B){B.appendChild(oe),h.add(A),B.onpaint=Oe=>{let ct=Oe.changedElements;for(let Ft of h)ct.includes(Ft.image)&&(Ft.needsUpdate=!0)},B.requestPaint();return}let le;try{le=B.getElementImageDefaultSize(oe)}catch(Oe){if(Oe.name!=="InvalidStateError")throw Oe;B.requestPaint();return}let Q=Math.ceil(le.width),he=Math.ceil(le.height);if(Q===0||he===0)return;(de||F.__width!==Q||F.__height!==he)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Q,he,0,i.RGBA,i.UNSIGNED_BYTE,null),F.__width=Q,F.__height=he),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,oe,{width:Q,height:he}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(se.length>0){if(ue&&de){let B=Fe(se[0]);t.texStorage2D(i.TEXTURE_2D,we,D,B.width,B.height)}for(let B=0,le=se.length;B<le;B++)Y=se[B],ue?ce&&t.texSubImage2D(i.TEXTURE_2D,B,0,0,Le,Ze,Y):t.texImage2D(i.TEXTURE_2D,B,D,Le,Ze,Y);A.generateMipmaps=!1}else if(ue){if(de){let B=Fe(oe);t.texStorage2D(i.TEXTURE_2D,we,D,B.width,B.height)}ce&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Le,Ze,oe)}else t.texImage2D(i.TEXTURE_2D,0,D,Le,Ze,oe);E(A)&&A.mipmapsAutoUpdate===!0&&x(pe),Te.__version=me.version,A.onUpdate&&A.onUpdate(A)}F.__version=A.version}function ke(F,A,Z){if(A.image.length!==6)return;let pe=Ke(F,A),fe=A.source;t.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+Z);let me=n.get(fe);if(fe.version!==me.__version||pe===!0){t.activeTexture(i.TEXTURE0+Z);let Te=wt.getPrimaries(wt.workingColorSpace),re=A.colorSpace===Ps?null:wt.getPrimaries(A.colorSpace),oe=A.colorSpace===Ps||Te===re?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe);let Le=A.isCompressedTexture||A.image[0].isCompressedTexture,Ze=A.image[0]&&A.image[0].isDataTexture,D=[];for(let he=0;he<6;he++)!Le&&!Ze?D[he]=_(A.image[he],!0,s.maxCubemapSize):D[he]=Ze?A.image[he].image:A.image[he],D[he]=Ne(A,D[he]);let Y=D[0],se=r.convert(A.format,A.colorSpace),ue=r.convert(A.type),de=S(A.internalFormat,se,ue,A.normalized,A.colorSpace),ce=A.isVideoTexture!==!0,we=me.__version===void 0||pe===!0,B=fe.dataReady,le=b(A,Y);Ye(i.TEXTURE_CUBE_MAP,A);let Q;if(A.isDepthTexture){if(de=m(A.format===Qi,A.type),we)if(ce)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,de,Y.width,Y.height);else for(let he=0;he<6;he++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,de,Y.width,Y.height,0,se,ue,null)}else if(Le){ce&&we&&t.texStorage2D(i.TEXTURE_CUBE_MAP,le,de,Y.width,Y.height);for(let he=0;he<6;he++){Q=D[he].mipmaps;for(let Oe=0;Oe<Q.length;Oe++){let ct=Q[Oe];A.format!==Ti?se!==null?ce?B&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Oe,0,0,ct.width,ct.height,se,ct.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Oe,de,ct.width,ct.height,0,ct.data):tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ce?B&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Oe,0,0,ct.width,ct.height,se,ue,ct.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Oe,de,ct.width,ct.height,0,se,ue,ct.data)}}}else{if(Q=A.mipmaps,ce&&we){Q.length>0&&le++;let he=Fe(D[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,le,de,he.width,he.height)}for(let he=0;he<6;he++)if(Ze){ce?B&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,D[he].width,D[he].height,se,ue,D[he].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,de,D[he].width,D[he].height,0,se,ue,D[he].data);for(let Oe=0;Oe<Q.length;Oe++){let Ft=Q[Oe].image[he].image;ce?B&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Oe+1,0,0,Ft.width,Ft.height,se,ue,Ft.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Oe+1,de,Ft.width,Ft.height,0,se,ue,Ft.data)}}else{ce?B&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,se,ue,D[he]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,de,se,ue,D[he]);for(let Oe=0;Oe<Q.length;Oe++){let ct=Q[Oe];ce?B&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Oe+1,0,0,se,ue,ct.image[he]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Oe+1,de,se,ue,ct.image[he])}}}E(A)&&A.mipmapsAutoUpdate===!0&&x(i.TEXTURE_CUBE_MAP),me.__version=fe.version,A.onUpdate&&A.onUpdate(A)}F.__version=A.version}function Pe(F,A,Z,pe,fe,me){let Te=r.convert(Z.format,Z.colorSpace),re=r.convert(Z.type),oe=S(Z.internalFormat,Te,re,Z.normalized,Z.colorSpace),Le=n.get(A),Ze=n.get(Z);if(Ze.__renderTarget=A,!Le.__hasExternalTextures){let D=Math.max(1,A.width>>me),Y=Math.max(1,A.height>>me);fe===i.TEXTURE_3D||fe===i.TEXTURE_2D_ARRAY?t.texImage3D(fe,me,oe,D,Y,A.depth,0,Te,re,null):t.texImage2D(fe,me,oe,D,Y,0,Te,re,null)}t.bindFramebuffer(i.FRAMEBUFFER,F),te(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pe,fe,Ze.__webglTexture,0,Me(A)):(fe===i.TEXTURE_2D||fe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&fe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,pe,fe,Ze.__webglTexture,me),t.bindFramebuffer(i.FRAMEBUFFER,null)}function at(F,A,Z){if(i.bindRenderbuffer(i.RENDERBUFFER,F),A.depthBuffer){let pe=A.depthTexture,fe=pe&&pe.isDepthTexture?pe.type:null,me=m(A.stencilBuffer,fe),Te=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;te(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Me(A),me,A.width,A.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,Me(A),me,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,me,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Te,i.RENDERBUFFER,F)}else{let pe=A.textures;for(let fe=0;fe<pe.length;fe++){let me=pe[fe],Te=r.convert(me.format,me.colorSpace),re=r.convert(me.type),oe=S(me.internalFormat,Te,re,me.normalized,me.colorSpace);te(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Me(A),oe,A.width,A.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,Me(A),oe,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,oe,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Je(F,A,Z){let pe=A.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,F),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let fe=n.get(A.depthTexture);fe.__renderTarget=A;let me=pe?A.depthTexture.image[0]:A.depthTexture.image;(!fe.__webglTexture||me.width!==A.width||me.height!==A.height)&&(me.width=A.width,me.height=A.height,A.depthTexture.needsUpdate=!0),pe?_e(A.depthTexture,0):ge(A.depthTexture,0);let Te=fe.__webglTexture,re=Me(A),oe=pe?i.TEXTURE_CUBE_MAP_POSITIVE_X+Z:i.TEXTURE_2D,Le=A.depthTexture.format===Qi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(A.depthTexture.format===Yi)te(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Le,oe,Te,0,re):i.framebufferTexture2D(i.FRAMEBUFFER,Le,oe,Te,0);else if(A.depthTexture.format===Qi)te(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Le,oe,Te,0,re):i.framebufferTexture2D(i.FRAMEBUFFER,Le,oe,Te,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function pt(F){let A=n.get(F),Z=F.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==F.depthTexture){let pe=F.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),pe){let fe=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,pe.removeEventListener("dispose",fe)};pe.addEventListener("dispose",fe),A.__depthDisposeCallback=fe}A.__boundDepthTexture=pe}if(F.depthTexture&&!A.__autoAllocateDepthBuffer)if(Z)for(let pe=0;pe<6;pe++)Je(A.__webglFramebuffer[pe],F,pe);else F.texture.mipmaps.length>0?Je(A.__webglFramebuffer[0],F,0):Je(A.__webglFramebuffer,F,0);else if(Z){A.__webglDepthbuffer=[];for(let pe=0;pe<6;pe++)if(t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[pe]),A.__webglDepthbuffer[pe]===void 0)A.__webglDepthbuffer[pe]=i.createRenderbuffer(),at(A.__webglDepthbuffer[pe],F,!1);else{let fe=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,me=A.__webglDepthbuffer[pe];i.bindRenderbuffer(i.RENDERBUFFER,me),i.framebufferRenderbuffer(i.FRAMEBUFFER,fe,i.RENDERBUFFER,me)}}else if(F.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),at(A.__webglDepthbuffer,F,!1);else{let fe=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,me=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,me),i.framebufferRenderbuffer(i.FRAMEBUFFER,fe,i.RENDERBUFFER,me)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function bt(F,A,Z){let pe=n.get(F);A!==void 0&&Pe(pe.__webglFramebuffer,F,F.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Z!==void 0&&pt(F)}function It(F){let A=F.texture,Z=n.get(F),pe=n.get(A);F.addEventListener("dispose",G),R(F);let fe=F.textures,me=F.isWebGLCubeRenderTarget===!0,Te=fe.length>1;if(Te||(pe.__webglTexture===void 0&&(pe.__webglTexture=i.createTexture()),pe.__version=A.version,o.memory.textures++),me){Z.__webglFramebuffer=[];for(let re=0;re<6;re++)if(A.mipmaps.length>0){Z.__webglFramebuffer[re]=[];for(let oe=0;oe<A.mipmaps.length;oe++)Z.__webglFramebuffer[re][oe]=i.createFramebuffer()}else Z.__webglFramebuffer[re]=i.createFramebuffer()}else{if(A.mipmaps.length>0){Z.__webglFramebuffer=[];for(let re=0;re<A.mipmaps.length;re++)Z.__webglFramebuffer[re]=i.createFramebuffer()}else Z.__webglFramebuffer=i.createFramebuffer();if(Te)for(let re=0,oe=fe.length;re<oe;re++){let Le=n.get(fe[re]);Le.__webglTexture===void 0&&(Le.__webglTexture=i.createTexture(),o.memory.textures++)}if(F.samples>0&&te(F)===!1){Z.__webglMultisampledFramebuffer=i.createFramebuffer(),Z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let re=0;re<fe.length;re++){let oe=fe[re];Z.__webglColorRenderbuffer[re]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Z.__webglColorRenderbuffer[re]);let Le=r.convert(oe.format,oe.colorSpace),Ze=r.convert(oe.type),D=S(oe.internalFormat,Le,Ze,oe.normalized,oe.colorSpace,F.isXRRenderTarget===!0),Y=Me(F);i.renderbufferStorageMultisample(i.RENDERBUFFER,Y,D,F.width,F.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.RENDERBUFFER,Z.__webglColorRenderbuffer[re])}i.bindRenderbuffer(i.RENDERBUFFER,null),F.depthBuffer&&(Z.__webglDepthRenderbuffer=i.createRenderbuffer(),at(Z.__webglDepthRenderbuffer,F,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(me){t.bindTexture(i.TEXTURE_CUBE_MAP,pe.__webglTexture),Ye(i.TEXTURE_CUBE_MAP,A);for(let re=0;re<6;re++)if(A.mipmaps.length>0)for(let oe=0;oe<A.mipmaps.length;oe++)Pe(Z.__webglFramebuffer[re][oe],F,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+re,oe);else Pe(Z.__webglFramebuffer[re],F,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0);E(A)?x(i.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}else if(Te){for(let re=0,oe=fe.length;re<oe;re++){let Le=fe[re],Ze=n.get(Le),D=i.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(D=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(D,Ze.__webglTexture),Ye(D,Le),Pe(Z.__webglFramebuffer,F,Le,i.COLOR_ATTACHMENT0+re,D,0),E(Le)&&x(D)}t.unbindTexture()}else{let re=i.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(re=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(re,pe.__webglTexture),Ye(re,A),A.mipmaps.length>0)for(let oe=0;oe<A.mipmaps.length;oe++)Pe(Z.__webglFramebuffer[oe],F,A,i.COLOR_ATTACHMENT0,re,oe);else Pe(Z.__webglFramebuffer,F,A,i.COLOR_ATTACHMENT0,re,0);E(A)?x(re):A.mipmaps.length>0&&i.texParameteri(re,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}F.depthBuffer&&pt(F)}function q(F){let A=F.textures;for(let Z=0,pe=A.length;Z<pe;Z++){let fe=A[Z];if(E(fe)&&fe.mipmapsAutoUpdate===!0){let me=T(F),Te=n.get(fe).__webglTexture;t.bindTexture(me,Te),x(me),t.unbindTexture()}}}let Kt=[];function j(F){if(F.samples>0){if(te(F)===!1){let A=F.textures,Z=F.width,pe=F.height,fe=i.COLOR_BUFFER_BIT,me=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Te=n.get(F),re=A.length>1;if(re)for(let Le=0;Le<A.length;Le++)t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer),F.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let Le=0;Le<A.length;Le++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(fe|=i.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(fe|=i.STENCIL_BUFFER_BIT)),re){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Te.__webglColorRenderbuffer[Le]);let Ze=n.get(A[Le]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ze,0)}i.blitFramebuffer(0,0,Z,pe,0,0,Z,pe,fe,i.NEAREST),c===!0&&(Kt.length=0,Kt.push(i.COLOR_ATTACHMENT0+Le),F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&Kt.push(me),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Kt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),re)for(let Le=0;Le<A.length;Le++){t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.RENDERBUFFER,Te.__webglColorRenderbuffer[Le]);let Ze=n.get(A[Le]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.TEXTURE_2D,Ze,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&c){let A=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function Me(F){return Math.min(s.maxSamples,F.samples)}function te(F){let A=n.get(F);return F.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Ve(F){let A=o.render.frame;u.get(F)!==A&&(u.set(F,A),F.update())}function Ne(F,A){let Z=F.colorSpace,pe=F.format,fe=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||Z!==$n&&Z!==Ps&&(wt.getTransfer(Z)===Ht?(pe!==Ti||fe!==oi)&&tt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ot("WebGLTextures: Unsupported texture color space:",Z)),A}function Fe(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(l.width=F.naturalWidth||F.width,l.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(l.width=F.displayWidth,l.height=F.displayHeight):(l.width=F.width,l.height=F.height),l}this.allocateTextureUnit=Ae,this.resetTextureUnits=W,this.getTextureUnits=ee,this.setTextureUnits=ie,this.setTexture2D=ge,this.setTexture2DArray=Ce,this.setTexture3D=Ge,this.setTextureCube=_e,this.rebindTextures=bt,this.setupRenderTarget=It,this.updateRenderTargetMipmap=q,this.updateMultisampleRenderTarget=j,this.setupDepthRenderbuffer=pt,this.setupFrameBufferTexture=Pe,this.useMultisampledRTT=te,this.dispose=I}function DM(i,e){function t(n,s=Ps){let r,o=wt.getTransfer(s);if(n===oi)return i.UNSIGNED_BYTE;if(n===kl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Gl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===cf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===lf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===of)return i.BYTE;if(n===af)return i.SHORT;if(n===Fo)return i.UNSIGNED_SHORT;if(n===Hl)return i.INT;if(n===Oi)return i.UNSIGNED_INT;if(n===Xn)return i.FLOAT;if(n===ti)return i.HALF_FLOAT;if(n===uf)return i.ALPHA;if(n===hf)return i.RGB;if(n===Ti)return i.RGBA;if(n===Yi)return i.DEPTH_COMPONENT;if(n===Qi)return i.DEPTH_STENCIL;if(n===Uo)return i.RED;if(n===Vl)return i.RED_INTEGER;if(n===js)return i.RG;if(n===Wl)return i.RG_INTEGER;if(n===ql)return i.RGBA_INTEGER;if(n===Za||n===Ka||n===ja||n===$a)if(o===Ht)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Za)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ja)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===$a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Za)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ka)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ja)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===$a)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Xl||n===Yl||n===Zl||n===Kl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Xl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Yl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Zl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Kl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===jl||n===$l||n===Jl||n===Ql||n===eu||n===Ja||n===tu)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===jl||n===$l)return o===Ht?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Jl)return o===Ht?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ql)return r.COMPRESSED_R11_EAC;if(n===eu)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ja)return r.COMPRESSED_RG11_EAC;if(n===tu)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===nu||n===iu||n===su||n===ru||n===ou||n===au||n===cu||n===lu||n===uu||n===hu||n===fu||n===du||n===pu||n===mu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===nu)return o===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===iu)return o===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===su)return o===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ru)return o===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ou)return o===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===au)return o===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===cu)return o===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===lu)return o===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===uu)return o===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===hu)return o===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===fu)return o===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===du)return o===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===pu)return o===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===mu)return o===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===gu||n===xu||n===vu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===gu)return o===Ht?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===xu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===vu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===_u||n===yu||n===Qa||n===Mu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===_u)return r.COMPRESSED_RED_RGTC1_EXT;if(n===yu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Qa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Mu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Dr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var FM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,UM=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Hf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ra(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new tn({vertexShader:FM,fragmentShader:UM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new gt(new bn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},kf=class extends Zi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,f=null,d=null,p=null,M=typeof XRWebGLBinding<"u",v=new Hf,g={},_=t.getContextAttributes(),E=null,x=null,T=[],S=[],m=new xe,b=null,R=null,C=new _n;C.viewport=new Et;let N=new _n;N.viewport=new Et;let G=[C,N],H=new Ul,V=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let ge=T[K];return ge===void 0&&(ge=new vo,T[K]=ge),ge.getTargetRaySpace()},this.getControllerGrip=function(K){let ge=T[K];return ge===void 0&&(ge=new vo,T[K]=ge),ge.getGripSpace()},this.getHand=function(K){let ge=T[K];return ge===void 0&&(ge=new vo,T[K]=ge),ge.getHandSpace()};function U(K){let ge=S.indexOf(K.inputSource);if(ge===-1)return;let Ce=T[ge];Ce!==void 0&&(Ce.update(K.inputSource,K.frame,l||o),Ce.dispatchEvent({type:K.type,data:K.inputSource}))}function z(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",L);for(let K=0;K<T.length;K++){let ge=S[K];ge!==null&&(S[K]=null,T[K].disconnect(ge))}V=null,I=null,v.reset();for(let K in g)delete g[K];if(e.setRenderTarget(E),d=null,f=null,h=null,s=null,x=null,Ae.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(m.width,m.height,!1),R!==null){let K=R.camera;K.fov=R.fov,K.zoom=R.zoom,K.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&tt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,n.isPresenting===!0&&tt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&M&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",z),s.addEventListener("inputsourceschange",L),_.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(m),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ce=null,Ge=null,_e=null;_.depth&&(_e=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ce=_.stencil?Qi:Yi,Ge=_.stencil?Dr:Oi);let Se={colorFormat:t.RGBA8,depthFormat:_e,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(Se),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),x=new Fn(f.textureWidth,f.textureHeight,{format:Ti,type:oi,depthTexture:new ys(f.textureWidth,f.textureHeight,Ge,void 0,void 0,void 0,void 0,void 0,void 0,Ce),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Ce={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,Ce),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new Fn(d.framebufferWidth,d.framebufferHeight,{format:Ti,type:oi,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Ae.setContext(s),Ae.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function L(K){for(let ge=0;ge<K.removed.length;ge++){let Ce=K.removed[ge],Ge=S.indexOf(Ce);Ge>=0&&(S[Ge]=null,T[Ge].disconnect(Ce))}for(let ge=0;ge<K.added.length;ge++){let Ce=K.added[ge],Ge=S.indexOf(Ce);if(Ge===-1){for(let Se=0;Se<T.length;Se++)if(Se>=S.length){S.push(Ce),Ge=Se;break}else if(S[Se]===null){S[Se]=Ce,Ge=Se;break}if(Ge===-1)break}let _e=T[Ge];_e&&_e.connect(Ce)}}function O(K,ge){ge===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(ge.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let ge=K.near,Ce=K.far;v.texture!==null&&(v.depthNear>0&&(ge=v.depthNear),v.depthFar>0&&(Ce=v.depthFar)),H.near=N.near=C.near=ge,H.far=N.far=C.far=Ce,(V!==H.near||I!==H.far)&&(s.updateRenderState({depthNear:H.near,depthFar:H.far}),V=H.near,I=H.far),H.layers.mask=K.layers.mask|6,C.layers.mask=H.layers.mask&-5,N.layers.mask=H.layers.mask&-3;let Ge=K.parent,_e=H.cameras;O(H,Ge);for(let Se=0;Se<_e.length;Se++)O(_e[Se],Ge);H.projectionMatrix.copy(C.projectionMatrix),H.projectionMatrixInverse.copy(C.projectionMatrixInverse),R===null&&K.isPerspectiveCamera&&(R={camera:K,fov:K.fov,zoom:K.zoom}),W(K,H,Ge)};function W(K,ge,Ce){Ce===null?K.matrix.copy(ge.matrixWorld):(K.matrix.copy(Ce.matrixWorld),K.matrix.invert(),K.matrix.multiply(ge.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(ge.projectionMatrix),K.projectionMatrixInverse.copy(ge.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=vr*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(K){c=K,f!==null&&(f.fixedFoveation=K),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=K)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(H)},this.getCameraTexture=function(K){return g[K]};let ee=null;function ie(K,ge){if(u=ge.getViewerPose(l||o),p=ge,u!==null){let Ce=u.views;d!==null&&(e.setRenderTargetFramebuffer(x,d.framebuffer),e.setRenderTarget(x));let Ge=!1;Ce.length!==H.cameras.length&&(H.cameras.length=0,Ge=!0);for(let ze=0;ze<Ce.length;ze++){let Ye=Ce[ze],Ke=null;if(d!==null)Ke=d.getViewport(Ye);else{let ye=h.getViewSubImage(f,Ye);Ke=ye.viewport,ze===0&&(e.setRenderTargetTextures(x,ye.colorTexture,ye.depthStencilTexture),e.setRenderTarget(x))}let ae=G[ze];ae===void 0&&(ae=new _n,ae.layers.enable(ze),ae.viewport=new Et,G[ze]=ae),ae.matrix.fromArray(Ye.transform.matrix),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.projectionMatrix.fromArray(Ye.projectionMatrix),ae.projectionMatrixInverse.copy(ae.projectionMatrix).invert(),ae.viewport.set(Ke.x,Ke.y,Ke.width,Ke.height),ze===0&&(H.matrix.copy(ae.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),Ge===!0&&H.cameras.push(ae)}let _e=s.enabledFeatures;if(_e&&_e.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){h=n.getBinding();let ze=h.getDepthInformation(Ce[0]);ze&&ze.isValid&&ze.texture&&v.init(ze,s.renderState)}if(_e&&_e.includes("camera-access")&&M){e.state.unbindTexture(),h=n.getBinding();for(let ze=0;ze<Ce.length;ze++){let Ye=Ce[ze].camera;if(Ye){let Ke=g[Ye];Ke||(Ke=new Ra,g[Ye]=Ke);let ae=h.getCameraImage(Ye);Ke.sourceTexture=ae}}}}for(let Ce=0;Ce<T.length;Ce++){let Ge=S[Ce],_e=T[Ce];Ge!==null&&_e!==void 0&&_e.update(Ge,ge,l||o)}ee&&ee(K,ge),ge.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ge}),p=null}let Ae=new a0;Ae.setAnimationLoop(ie),this.setAnimationLoop=function(K){ee=K},this.dispose=function(){}}},zM=new rt,x0=new ht;x0.set(-1,0,0,0,1,0,0,0,1);function OM(i,e){function t(v,g){v.matrixAutoUpdate===!0&&v.updateMatrix(),g.value.copy(v.matrix)}function n(v,g){g.color.getRGB(v.fogColor.value,bf(i)),g.isFog?(v.fogNear.value=g.near,v.fogFar.value=g.far):g.isFogExp2&&(v.fogDensity.value=g.density)}function s(v,g,_,E,x){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(v,g):g.isMeshLambertMaterial?(r(v,g),g.envMap&&(v.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(v,g),h(v,g)):g.isMeshPhongMaterial?(r(v,g),u(v,g),g.envMap&&(v.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(v,g),f(v,g),g.isMeshPhysicalMaterial&&d(v,g,x)):g.isMeshMatcapMaterial?(r(v,g),p(v,g)):g.isMeshDepthMaterial?r(v,g):g.isMeshDistanceMaterial?(r(v,g),M(v,g)):g.isMeshNormalMaterial?r(v,g):g.isLineBasicMaterial?(o(v,g),g.isLineDashedMaterial&&a(v,g)):g.isPointsMaterial?c(v,g,_,E):g.isSpriteMaterial?l(v,g):g.isShadowMaterial?(v.color.value.copy(g.color),v.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(v,g){v.opacity.value=g.opacity,g.color&&v.diffuse.value.copy(g.color),g.emissive&&v.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(v.map.value=g.map,t(g.map,v.mapTransform)),g.alphaMap&&(v.alphaMap.value=g.alphaMap,t(g.alphaMap,v.alphaMapTransform)),g.bumpMap&&(v.bumpMap.value=g.bumpMap,t(g.bumpMap,v.bumpMapTransform),v.bumpScale.value=g.bumpScale,g.side===zn&&(v.bumpScale.value*=-1)),g.normalMap&&(v.normalMap.value=g.normalMap,t(g.normalMap,v.normalMapTransform),v.normalScale.value.copy(g.normalScale),g.side===zn&&v.normalScale.value.negate()),g.displacementMap&&(v.displacementMap.value=g.displacementMap,t(g.displacementMap,v.displacementMapTransform),v.displacementScale.value=g.displacementScale,v.displacementBias.value=g.displacementBias),g.emissiveMap&&(v.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,v.emissiveMapTransform)),g.specularMap&&(v.specularMap.value=g.specularMap,t(g.specularMap,v.specularMapTransform)),g.alphaTest>0&&(v.alphaTest.value=g.alphaTest);let _=e.get(g),E=_.envMap,x=_.envMapRotation;E&&(v.envMap.value=E,v.envMapRotation.value.setFromMatrix4(zM.makeRotationFromEuler(x)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&v.envMapRotation.value.premultiply(x0),v.reflectivity.value=g.reflectivity,v.ior.value=g.ior,v.refractionRatio.value=g.refractionRatio),g.lightMap&&(v.lightMap.value=g.lightMap,v.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,v.lightMapTransform)),g.aoMap&&(v.aoMap.value=g.aoMap,v.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,v.aoMapTransform))}function o(v,g){v.diffuse.value.copy(g.color),v.opacity.value=g.opacity,g.map&&(v.map.value=g.map,t(g.map,v.mapTransform))}function a(v,g){v.dashSize.value=g.dashSize,v.totalSize.value=g.dashSize+g.gapSize,v.scale.value=g.scale}function c(v,g,_,E){v.diffuse.value.copy(g.color),v.opacity.value=g.opacity,v.size.value=g.size*_,v.scale.value=E*.5,g.map&&(v.map.value=g.map,t(g.map,v.uvTransform)),g.alphaMap&&(v.alphaMap.value=g.alphaMap,t(g.alphaMap,v.alphaMapTransform)),g.alphaTest>0&&(v.alphaTest.value=g.alphaTest)}function l(v,g){v.diffuse.value.copy(g.color),v.opacity.value=g.opacity,v.rotation.value=g.rotation,g.map&&(v.map.value=g.map,t(g.map,v.mapTransform)),g.alphaMap&&(v.alphaMap.value=g.alphaMap,t(g.alphaMap,v.alphaMapTransform)),g.alphaTest>0&&(v.alphaTest.value=g.alphaTest)}function u(v,g){v.specular.value.copy(g.specular),v.shininess.value=Math.max(g.shininess,1e-4)}function h(v,g){g.gradientMap&&(v.gradientMap.value=g.gradientMap)}function f(v,g){v.metalness.value=g.metalness,g.metalnessMap&&(v.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,v.metalnessMapTransform)),v.roughness.value=g.roughness,g.roughnessMap&&(v.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,v.roughnessMapTransform)),g.envMap&&(v.envMapIntensity.value=g.envMapIntensity)}function d(v,g,_){v.ior.value=g.ior,g.diffuseRoughness>0&&(v.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(v.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,v.diffuseRoughnessMapTransform))),g.sheen>0&&(v.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),v.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(v.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,v.sheenColorMapTransform)),g.sheenRoughnessMap&&(v.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,v.sheenRoughnessMapTransform))),g.clearcoat>0&&(v.clearcoat.value=g.clearcoat,v.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(v.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,v.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(v.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===zn&&v.clearcoatNormalScale.value.negate())),g.dispersion>0&&(v.dispersion.value=g.dispersion),g.retroreflectivity>0&&(v.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(v.iridescence.value=g.iridescence,v.iridescenceIOR.value=g.iridescenceIOR,v.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,v.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(v.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,v.iridescenceMapTransform)),g.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),g.transmission>0&&(v.transmission.value=g.transmission,v.transmissionSamplerMap.value=_.texture,v.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(v.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,v.transmissionMapTransform)),v.thickness.value=g.thickness,g.thicknessMap&&(v.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=g.attenuationDistance,v.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(v.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(v.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=g.specularIntensity,v.specularColor.value.copy(g.specularColor),g.specularColorMap&&(v.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,v.specularColorMapTransform)),g.specularIntensityMap&&(v.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,v.specularIntensityMapTransform))}function p(v,g){g.matcap&&(v.matcap.value=g.matcap)}function M(v,g){let _=e.get(g).light;v.referencePosition.value.setFromMatrixPosition(_.matrixWorld),v.nearDistance.value=_.shadow.camera.near,v.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function BM(i,e,t,n){let s={},r={};function o(_,E){let x=E.program;n.uniformBlockBinding(_,x,s[_.id])}function a(_,E){let x=s[_.id];x===void 0&&(p(_),x=c(_),s[_.id]=x,_.addEventListener("dispose",v));let T=E.program;n.updateUBOMapping(_,T);let S=e.render.frame;r[_.id]!==S&&(l(_),r[_.id]=S)}function c(_){let E=i.createBuffer(),x=_.__size,T=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,x,T),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function l(_){let E=s[_.id],x=_.uniforms,T=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let S=0,m=x.length;S<m;S++){let b=x[S];if(Array.isArray(b))for(let R=0,C=b.length;R<C;R++)u(b[R],S,R,T);else u(b,S,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(_,E,x,T){if(f(_,E,x,T)===!0){let S=_.__offset,m=_.value;if(Array.isArray(m)){let b=0;for(let R=0;R<m.length;R++){let C=m[R],N=M(C,!0);h(C,_.__data,b),b+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else h(m,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,_.__data)}}function h(_,E,x){typeof _=="number"||typeof _=="boolean"?E[x]=_:_.isMatrix3?(E[x]=_.elements[0],E[x+1]=_.elements[1],E[x+2]=_.elements[2],E[x+3]=0,E[x+4]=_.elements[3],E[x+5]=_.elements[4],E[x+6]=_.elements[5],E[x+7]=0,E[x+8]=_.elements[6],E[x+9]=_.elements[7],E[x+10]=_.elements[8],E[x+11]=0):ArrayBuffer.isView(_)?E.set(_.subarray(0,E.length-x),x):_.toArray(E,x)}function f(_,E,x,T){let S=_.value,m=E+"_"+x;if(Array.isArray(S)){T[m]===void 0&&(T[m]=[]);let b=T[m],R=!1;for(let C=0;C<S.length;C++)d(S[C],b,C)===!0&&(R=!0);return R}return d(S,T,m)}function d(_,E,x){if(E[x]===void 0)return typeof _=="number"||typeof _=="boolean"?E[x]=_:ArrayBuffer.isView(_)?E[x]=_.slice():E[x]=_.clone(),!0;{let T=E[x];if(typeof _=="number"||typeof _=="boolean"){if(T!==_)return E[x]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(T.equals(_)===!1)return T.copy(_),!0}}return!1}function p(_){let E=_.uniforms,x=0,T=16;for(let m=0,b=E.length;m<b;m++){let R=Array.isArray(E[m])?E[m]:[E[m]];for(let C=0,N=R.length;C<N;C++){let G=R[C],H=Array.isArray(G.value)?G.value:[G.value],V=Array.isArray(E[m])||Array.isArray(G.value),I=x;for(let z=0,L=H.length;z<L;z++){let O=H[z],W=M(O,V),ee=x%T,ie=ee%W.boundary,Ae=ee+ie;x+=ie,Ae!==0&&T-Ae<W.storage&&(x+=T-Ae),z===0&&(I=x),x+=W.storage}let U=G.type==="int"?Int32Array:G.type==="uint"?Uint32Array:Float32Array;G.__data=new U((x-I)/Float32Array.BYTES_PER_ELEMENT),G.__offset=I}}let S=x%T;return S>0&&(x+=T-S),_.__size=x,_.__cache={},this}function M(_,E){let x={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(x.boundary=4,x.storage=4):_.isVector2?(x.boundary=8,x.storage=8):_.isVector3||_.isColor?(x.boundary=16,x.storage=12):_.isVector4?(x.boundary=16,x.storage=16):_.isMatrix3?(x.boundary=16,x.storage=48):_.isMatrix4?(x.boundary=16,x.storage=64):_.isTexture?tt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(x.boundary=16,x.storage=_.byteLength):tt("WebGLRenderer: Unsupported uniform value type.",_),E===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function v(_){let E=_.target;E.removeEventListener("dispose",v),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function g(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:o,update:a,dispose:g}}var HM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),es=null;function kM(){return es===null&&(es=new Mo(HM,16,16,js,ti),es.name="DFG_LUT",es.minFilter=mn,es.magFilter=mn,es.wrapS=yi,es.wrapT=yi,es.generateMipmaps=!1,es.needsUpdate=!0),es}var Ru=class{constructor(e={}){let{canvas:t=Am(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:d=oi}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let M=d,v=new Set([ql,Wl,Vl]),g=new Set([oi,Oi,Fo,Dr,kl,Gl]),_=new Uint32Array(4),E=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,S=null,m=[],b=[],R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ei,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,N=!1,G=null,H=null,V=null,I=null;this._outputColorSpace=Bt;let U=0,z=0,L=null,O=-1,W=null,ee=new Et,ie=new Et,Ae=null,K=new De(0),ge=0,Ce=t.width,Ge=t.height,_e=1,Se=null,et=null,ze=new Et(0,0,Ce,Ge),Ye=new Et(0,0,Ce,Ge),Ke=!1,ae=new Ws,ye=new xl,Re=!1,ke=!1,Pe=new rt,at=new k,Je=new Et,pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},bt=!1;function It(){return L===null?_e:1}let q=n;function Kt(P,X){return t.getContext(P,X)}let j,Me,te,Ve,Ne,Fe,F,A,Z,pe,fe,me,Te,re,oe,Le,Ze,D,Y,se,ue,de,ce;try{let P={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",le,!1),t.addEventListener("webglcontextrestored",Q,!1),t.addEventListener("webglcontextcreationerror",he,!1),q===null){let X="webgl2";if(q=Kt(X,P),q===null)throw Kt(X)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}we()}catch(P){throw t.removeEventListener("webglcontextlost",le,!1),t.removeEventListener("webglcontextrestored",Q,!1),t.removeEventListener("webglcontextcreationerror",he,!1),ot("WebGLRenderer: "+P.message),P}function we(){j=new Jy(q),j.init(),ue=new DM(q,j),Me=new ky(q,j,e,ue),te=new LM(q,j),Me.reversedDepthBuffer&&f&&te.buffers.depth.setReversed(!0),H=q.createFramebuffer(),V=q.createFramebuffer(),I=q.createFramebuffer(),Ve=new t1(q),Ne=new vM,Fe=new NM(q,j,te,Ne,Me,ue,Ve),F=new $y(C),A=new ev(q),de=new By(q,A),Z=new Qy(q,A,Ve,de),pe=new i1(q,Z,A,de,Ve),D=new n1(q,Me,Fe),oe=new Gy(Ne),fe=new xM(C,F,j,Me,de,oe),me=new OM(C,Ne),Te=new yM,re=new wM(j),Ze=new Oy(C,F,te,pe,p,c),Le=new PM(C,pe,Me),ce=new BM(q,Ve,Me,te),Y=new Hy(q,j,Ve),se=new e1(q,j,Ve),Ve.programs=fe.programs,C.capabilities=Me,C.extensions=j,C.properties=Ne,C.renderLists=Te,C.shadowMap=Le,C.state=te,C.info=Ve}M!==oi&&(R=new r1(M,t.width,t.height,a,s,r));let B=new kf(C,q);this.xr=B,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){let P=j.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=j.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return _e},this.setPixelRatio=function(P){P===void 0||P===_e||(_e=P,this.setSize(Ce,Ge,!1))},this.getSize=function(P){return P.set(Ce,Ge)},this.setSize=function(P,X,ne=!0){if(B.isPresenting){tt("WebGLRenderer: Can't change size while VR device is presenting.");return}Ce=P,Ge=X,t.width=Math.floor(P*_e),t.height=Math.floor(X*_e),ne===!0&&(t.style.width=P+"px",t.style.height=X+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,P,X)},this.getDrawingBufferSize=function(P){return P.set(Ce*_e,Ge*_e).floor()},this.setDrawingBufferSize=function(P,X,ne){Ce=P,Ge=X,_e=ne,t.width=Math.floor(P*ne),t.height=Math.floor(X*ne),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,P,X)},this.setEffects=function(P){if(M===oi){ot("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(P){for(let X=0;X<P.length;X++)if(P[X].isOutputPass===!0){tt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(P||[])},this.getCurrentViewport=function(P){return P.copy(ee)},this.getViewport=function(P){return P.copy(ze)},this.setViewport=function(P,X,ne,$){P.isVector4?ze.set(P.x,P.y,P.z,P.w):ze.set(P,X,ne,$),te.viewport(ee.copy(ze).multiplyScalar(It()).round())},this.getScissor=function(P){return P.copy(Ye)},this.setScissor=function(P,X,ne,$){P.isVector4?Ye.set(P.x,P.y,P.z,P.w):Ye.set(P,X,ne,$),te.scissor(ie.copy(Ye).multiplyScalar(It()).round())},this.getScissorTest=function(){return Ke},this.setScissorTest=function(P){te.setScissorTest(Ke=P)},this.setOpaqueSort=function(P){Se=P},this.setTransparentSort=function(P){et=P},this.getClearColor=function(P){return P.copy(Ze.getClearColor())},this.setClearColor=function(){Ze.setClearColor(...arguments)},this.getClearAlpha=function(){return Ze.getClearAlpha()},this.setClearAlpha=function(){Ze.setClearAlpha(...arguments)},this.clear=function(P=!0,X=!0,ne=!0){let $=0;if(P){let J=!1;if(L!==null){let Be=L.texture.format;J=v.has(Be)}if(J){let Be=L.texture.type,je=g.has(Be),He=Ze.getClearColor(),Xe=Ze.getClearAlpha(),it=He.r,ut=He.g,Nt=He.b;je?(_[0]=it,_[1]=ut,_[2]=Nt,_[3]=Xe,q.clearBufferuiv(q.COLOR,0,_)):(E[0]=it,E[1]=ut,E[2]=Nt,E[3]=Xe,q.clearBufferiv(q.COLOR,0,E))}else $|=q.COLOR_BUFFER_BIT}X&&($|=q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ne&&($|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$!==0&&q.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(P){P.setRenderer(this),G=P},this.dispose=function(){t.removeEventListener("webglcontextlost",le,!1),t.removeEventListener("webglcontextrestored",Q,!1),t.removeEventListener("webglcontextcreationerror",he,!1),R!==null&&R.dispose(),Ze.dispose(),Te.dispose(),re.dispose(),Fe.dispose(),Ne.dispose(),F.dispose(),pe.dispose(),Z.dispose(),de.dispose(),ce.dispose(),fe.dispose(),B.dispose(),B.removeEventListener("sessionstart",Zn),B.removeEventListener("sessionend",Us),Gi.stop()};function le(P){P.preventDefault(),_a("WebGLRenderer: Context Lost."),N=!0}function Q(){_a("WebGLRenderer: Context Restored."),N=!1;let P=Ve.autoReset,X=Le.enabled,ne=Le.autoUpdate,$=Le.needsUpdate,J=Le.type;we(),Ve.autoReset=P,Le.enabled=X,Le.autoUpdate=ne,Le.needsUpdate=$,Le.type=J}function he(P){ot("WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function Oe(P){let X=P.target;X.removeEventListener("dispose",Oe),ct(X)}function ct(P){Ft(P),Ne.remove(P)}function Ft(P){let X=Ne.get(P).programs;X!==void 0&&(X.forEach(function(ne){fe.releaseProgram(ne)}),(P.isShaderMaterial||P.isNodeMaterial)&&fe.releaseShaderCache(P))}this.renderBufferDirect=function(P,X,ne,$,J,Be){X===null&&(X=pt);let je=J.isMesh&&J.matrixWorld.determinantAffine()<0,He=Mg(P,X,ne,$,J);te.setMaterial($,je);let Xe=ne.index,it=1;if($.wireframe===!0){if(Xe=Z.getWireframeAttribute(ne),Xe===void 0)return;it=2}let ut=ne.drawRange,Nt=ne.attributes.position,Qe=ut.start*it,Rt=(ut.start+ut.count)*it;Be!==null&&(Qe=Math.max(Qe,Be.start*it),Rt=Math.min(Rt,(Be.start+Be.count)*it)),Xe!==null?(Qe=Math.max(Qe,0),Rt=Math.min(Rt,Xe.count)):Nt!=null&&(Qe=Math.max(Qe,0),Rt=Math.min(Rt,Nt.count));let dn=Rt-Qe;if(dn<0||dn===1/0)return;de.setup(J,$,He,ne,Xe);let qt,Gt=Y;if(Xe!==null&&(qt=A.get(Xe),Gt=se,Gt.setIndex(qt)),J.isMesh)$.wireframe===!0?(te.setLineWidth($.wireframeLinewidth*It()),Gt.setMode(q.LINES)):Gt.setMode(q.TRIANGLES);else if(J.isLine){let Hn=$.linewidth;Hn===void 0&&(Hn=1),te.setLineWidth(Hn*It()),J.isLineSegments?Gt.setMode(q.LINES):J.isLineLoop?Gt.setMode(q.LINE_LOOP):Gt.setMode(q.LINE_STRIP)}else J.isPoints?Gt.setMode(q.POINTS):J.isSprite&&Gt.setMode(q.TRIANGLES);if(J.isBatchedMesh)if(j.get("WEBGL_multi_draw"))Gt.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let Hn=J._multiDrawStarts,$e=J._multiDrawCounts,Kn=J._multiDrawCount,zt=Xe?A.get(Xe).bytesPerElement:1,cr=Ne.get($).currentProgram.getUniforms();for(let kn=0;kn<Kn;kn++)cr.setValue(q,"_gl_DrawID",kn),Gt.render(Hn[kn]/zt,$e[kn])}else if(J.isInstancedMesh)Gt.renderInstances(Qe,dn,J.count);else if(ne.isInstancedBufferGeometry){let Hn=ne._maxInstanceCount!==void 0?ne._maxInstanceCount:1/0,$e=Math.min(ne.instanceCount,Hn);Gt.renderInstances(Qe,dn,$e)}else Gt.render(Qe,dn)};function Pn(P,X,ne,$){G!==null&&P.isNodeMaterial&&G.setObject($,P),Re===!0&&oe.setState(P,ne,!1),P.transparent===!0&&P.side===kt&&P.forceSinglePass===!1?(P.side=zn,P.needsUpdate=!0,Qo(P,X,$),P.side=$i,P.needsUpdate=!0,Qo(P,X,$),P.side=kt):Qo(P,X,$)}this.compile=function(P,X,ne=null){ne===null&&(ne=P),G!==null&&G.renderStart(P,X,ne),S=re.get(ne),S.init(X),b.push(S),ne.traverseVisible(function(J){J.isLight&&J.layers.test(X.layers)&&(S.pushLight(J),J.castShadow&&S.pushShadow(J))}),P!==ne&&P.traverseVisible(function(J){J.isLight&&J.layers.test(X.layers)&&(S.pushLight(J),J.castShadow&&S.pushShadow(J))}),S.setupLights(),G!==null&&G.updateLights(S.state.lightsArray),ke=this.localClippingEnabled,Re=oe.init(this.clippingPlanes,ke),Re===!0&&oe.setGlobalState(this.clippingPlanes,X),G!==null&&Le.render(S.state.shadowsArray,ne,X);let $=new Set;return P.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let Be=J.material;if(Be)if(Array.isArray(Be))for(let je=0;je<Be.length;je++){let He=Be[je];Pn(He,ne,X,J),$.add(He)}else Pn(Be,ne,X,J),$.add(Be)}),S=b.pop(),G!==null&&G.renderEnd(),$},this.compileAsync=function(P,X,ne=null){let $=this.compile(P,X,ne);return new Promise(J=>{function Be(){if($.forEach(function(je){let Xe=Ne.get(je).currentProgram;(Xe===void 0||Xe.isReady())&&$.delete(je)}),$.size===0){J(P);return}setTimeout(Be,10)}j.get("KHR_parallel_shader_compile")!==null?Be():setTimeout(Be,10)})};let pn=null;function Qt(P){pn&&pn(P)}function Zn(){Gi.stop()}function Us(){Gi.start()}let Gi=new a0;Gi.setAnimationLoop(Qt),typeof self<"u"&&Gi.setContext(self),this.setAnimationLoop=function(P){pn=P,B.setAnimationLoop(P),P===null?Gi.stop():Gi.start()},B.addEventListener("sessionstart",Zn),B.addEventListener("sessionend",Us),this.render=function(P,X){if(X!==void 0&&X.isCamera!==!0){ot("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;G!==null&&G.renderStart(P,X);let ne=B.enabled===!0&&B.isPresenting===!0,$=R!==null&&(L===null||ne)&&R.begin(C,L);if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),B.enabled===!0&&B.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(B.cameraAutoUpdate===!0&&B.updateCamera(X),X=B.getCamera()),P.isScene===!0&&P.onBeforeRender(C,P,X,L),S=re.get(P,b.length),S.init(X),S.state.textureUnits=Fe.getTextureUnits(),b.push(S),Pe.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),X.isArrayCamera?ye.setFromArrayCamera(X):ae.setFromProjectionMatrix(Pe,Mi,X.reversedDepth),ke=this.localClippingEnabled,Re=oe.init(this.clippingPlanes,ke),T=Te.get(P,m.length),T.init(),m.push(T),this.info.render.frame++,B.enabled===!0&&B.isPresenting===!0){let je=C.xr.getDepthSensingMesh();je!==null&&Wr(je,X,-1/0,C.sortObjects)}Wr(P,X,0,C.sortObjects),T.finish(),G!==null&&G.updateLights(S.state.lightsArray),C.sortObjects===!0&&T.sort(Se,et),bt=B.enabled===!1||B.isPresenting===!1||B.hasDepthSensing()===!1,bt&&Ze.addToRenderList(T,P),this.info.autoReset===!0&&this.info.reset(),Re===!0&&oe.beginShadows();let J=S.state.shadowsArray;if(Le.render(J,P,X),Re===!0&&oe.endShadows(),($&&R.hasRenderPass())===!1){let je=T.opaque,He=T.transmissive;if(S.setupLights(),X.isArrayCamera){let Xe=X.cameras;if(He.length>0)for(let it=0,ut=Xe.length;it<ut;it++){let Nt=Xe[it];qd(je,He,P,Nt)}bt&&Ze.render(P);for(let it=0,ut=Xe.length;it<ut;it++){let Nt=Xe[it];Jo(T,P,Nt,Nt.viewport)}}else He.length>0&&qd(je,He,P,X),bt&&Ze.render(P),Jo(T,P,X)}L!==null&&z===0&&(Fe.updateMultisampleRenderTarget(L),Fe.updateRenderTargetMipmap(L)),$&&R.end(C),P.isScene===!0&&P.onAfterRender(C,P,X),de.resetDefaultState(),O=-1,W=null,b.pop(),b.length>0?(S=b[b.length-1],Fe.setTextureUnits(S.state.textureUnits),Re===!0&&oe.setGlobalState(C.clippingPlanes,S.state.camera)):S=null,m.pop(),m.length>0?T=m[m.length-1]:T=null,G!==null&&G.renderEnd()};function Wr(P,X,ne,$){if(P.visible===!1)return;if(P.layers.test(X.layers)){if(P.isGroup)ne=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(X);else if(P.isLight)S.pushLight(P),P.castShadow&&S.pushShadow(P);else if(P.isSprite){let je=X.isArrayCamera?ye:ae;if(!P.frustumCulled||P.intersectsFrustum(je)){$&&Je.setFromMatrixPosition(P.matrixWorld).applyMatrix4(Pe);let He=pe.update(P),Xe=P.material;Xe.visible&&T.push(P,He,Xe,ne,Je.z,null,X)}}else if(P.isMesh||P.isLine||P.isPoints){let je=X.isArrayCamera?ye:ae;if(!P.frustumCulled||P.intersectsFrustum(je)){let He=pe.update(P),Xe=P.material;if($&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),Je.copy(P.boundingSphere.center)):(He.boundingSphere===null&&He.computeBoundingSphere(),Je.copy(He.boundingSphere.center)),Je.applyMatrix4(P.matrixWorld).applyMatrix4(Pe)),Array.isArray(Xe)){let it=He.groups;for(let ut=0,Nt=it.length;ut<Nt;ut++){let Qe=it[ut],Rt=Xe[Qe.materialIndex];Rt&&Rt.visible&&T.push(P,He,Rt,ne,Je.z,Qe,X)}}else Xe.visible&&T.push(P,He,Xe,ne,Je.z,null,X)}}}let Be=P.children;for(let je=0,He=Be.length;je<He;je++)Wr(Be[je],X,ne,$)}function Jo(P,X,ne,$){let{opaque:J,transmissive:Be,transparent:je}=P;S.setupLightsView(ne),Re===!0&&oe.setGlobalState(C.clippingPlanes,ne),$&&te.viewport(ee.copy($)),J.length>0&&Sc(J,X,ne),Be.length>0&&Sc(Be,X,ne),je.length>0&&Sc(je,X,ne),te.buffers.depth.setTest(!0),te.buffers.depth.setMask(!0),te.buffers.color.setMask(!0),te.setPolygonOffset(!1)}function qd(P,X,ne,$){if((ne.isScene===!0?ne.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[$.id]===void 0){let Qe=j.has("EXT_color_buffer_half_float")||j.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[$.id]=new Fn(1,1,{generateMipmaps:!0,type:Qe?ti:oi,minFilter:Ji,samples:Math.max(4,Me.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:wt.workingColorSpace})}let Be=S.state.transmissionRenderTarget[$.id],je=$.viewport||ee;Be.setSize(je.z*C.transmissionResolutionScale,je.w*C.transmissionResolutionScale);let He=C.getRenderTarget(),Xe=C.getActiveCubeFace(),it=C.getActiveMipmapLevel();C.setRenderTarget(Be),C.getClearColor(K),ge=C.getClearAlpha(),ge<1&&C.setClearColor(16777215,.5),C.clear(),bt&&Ze.render(ne);let ut=C.toneMapping;C.toneMapping=Ei;let Nt=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),S.setupLightsView($),Re===!0&&oe.setGlobalState(C.clippingPlanes,$),Sc(P,ne,$),Fe.updateMultisampleRenderTarget(Be),Fe.updateRenderTargetMipmap(Be),j.has("WEBGL_multisampled_render_to_texture")===!1){let Qe=!1;for(let Rt=0,dn=X.length;Rt<dn;Rt++){let qt=X[Rt],{object:Gt,geometry:Hn,material:$e,group:Kn}=qt;if($e.side===kt&&Gt.layers.test($.layers)){let zt=$e.side;$e.side=zn,$e.needsUpdate=!0,Xd(Gt,ne,$,Hn,$e,Kn),$e.side=zt,$e.needsUpdate=!0,Qe=!0}}Qe===!0&&(Fe.updateMultisampleRenderTarget(Be),Fe.updateRenderTargetMipmap(Be))}C.setRenderTarget(He,Xe,it),C.setClearColor(K,ge),Nt!==void 0&&($.viewport=Nt),C.toneMapping=ut}function Sc(P,X,ne){let $=X.isScene===!0?X.overrideMaterial:null;for(let J=0,Be=P.length;J<Be;J++){let je=P[J],{object:He,geometry:Xe,group:it}=je,ut=je.material;ut.allowOverride===!0&&$!==null&&(ut=$),He.layers.test(ne.layers)&&Xd(He,X,ne,Xe,ut,it)}}function Xd(P,X,ne,$,J,Be){G!==null&&J.isNodeMaterial&&G.setObject(P,J),P.onBeforeRender(C,X,ne,$,J,Be),P.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),J.onBeforeRender(C,X,ne,$,P,Be),J.transparent===!0&&J.side===kt&&J.forceSinglePass===!1?(J.side=zn,J.needsUpdate=!0,C.renderBufferDirect(ne,X,$,J,P,Be),J.side=$i,J.needsUpdate=!0,C.renderBufferDirect(ne,X,$,J,P,Be),J.side=kt):C.renderBufferDirect(ne,X,$,J,P,Be),P.onAfterRender(C,X,ne,$,J,Be)}function Yd(P){let X=0;for(let ne of P)ne.texture!==null&&X++;return X}function Qo(P,X,ne){X.isScene!==!0&&(X=pt);let $=Ne.get(P),J=S.state.lights,Be=S.state.shadowsArray,je=J.state.version,He=fe.getParameters(P,J.state,Be,X,ne,S.state.lightProbeGridArray),Xe=fe.getProgramCacheKey(He),it=$.programs;$.environment=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?X.environment:null,$.fog=X.fog;let ut=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap;$.envMap=F.get(P.envMap||$.environment,ut),$.envMapRotation=$.environment!==null&&P.envMap===null?X.environmentRotation:P.envMapRotation,it===void 0&&(P.addEventListener("dispose",Oe),it=new Map,$.programs=it,$.programVariants=new Map);let Nt=it.get(Xe);if(Nt!==void 0){if($.currentProgram===Nt&&$.lightsStateVersion===je)return Kd(P,He),Nt}else He.uniforms=fe.getUniforms(P),G!==null&&P.isNodeMaterial&&G.build(P,ne,He),P.onBeforeCompile(He,C),Nt=fe.acquireProgram(He,Xe),it.set(Xe,Nt),$.uniforms=He.uniforms;let Qe=$.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Qe.clippingPlanes=oe.uniform),Kd(P,He),$.needsLights=Sg(P),$.lightsStateVersion=je,$.needsLights&&(Qe.ambientLightColor.value=J.state.ambient,Qe.sunLights.value=J.state.sun,Qe.sunLightShadows.value=J.state.sunShadow,Qe.directionalLights.value=J.state.directional,Qe.directionalLightShadows.value=J.state.directionalShadow,Qe.spotLights.value=J.state.spot,Qe.spotLightShadows.value=J.state.spotShadow,Qe.rectAreaLights.value=J.state.rectArea,Qe.ltc_1.value=J.state.rectAreaLTC1,Qe.ltc_2.value=J.state.rectAreaLTC2,Qe.pointLights.value=J.state.point,Qe.pointLightShadows.value=J.state.pointShadow,Qe.hemisphereLights.value=J.state.hemi,Qe.sunShadowMatrix.value=J.state.sunShadowMatrix,Qe.sunShadowCascade.value=J.state.sunShadowCascade,Qe.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Qe.spotLightMatrix.value=J.state.spotLightMatrix,Qe.spotLightMap.value=J.state.spotLightMap,Qe.pointShadowMatrix.value=J.state.pointShadowMatrix),$.numLightProbeGrids=Yd(S.state.lightProbeGridArray),$.currentProgram=Nt,$.uniformsList=null,Nt}function yg(P,X,ne,$,J){let Be=Ne.get(P),je=Be.currentProgram.id+","+$+","+J,He=Be.programVariants.get(je);return He===void 0?(He=Qo(P,X,ne),Be.programVariants.set(je,He)):(Be.currentProgram=He,Be.uniformsList=null,Be.outputColorSpace=$,Be.toneMapping=J),He}function Zd(P){if(P.uniformsList===null){let X=P.currentProgram.getUniforms();P.uniformsList=Oo.seqWithValue(X.seq,P.uniforms)}return P.uniformsList}function Kd(P,X){let ne=Ne.get(P);ne.outputColorSpace=X.outputColorSpace,ne.batching=X.batching,ne.batchingColor=X.batchingColor,ne.instancing=X.instancing,ne.instancingColor=X.instancingColor,ne.instancingMorph=X.instancingMorph,ne.skinning=X.skinning,ne.morphTargets=X.morphTargets,ne.morphNormals=X.morphNormals,ne.morphColors=X.morphColors,ne.morphTargetsCount=X.morphTargetsCount,ne.numClippingPlanes=X.numClippingPlanes,ne.numIntersection=X.numClipIntersection,ne.vertexAlphas=X.vertexAlphas,ne.vertexTangents=X.vertexTangents,ne.toneMapping=X.toneMapping}function Mg(P,X,ne,$,J){X.isScene!==!0&&(X=pt),Fe.resetTextureUnits();let Be=X.fog,je=$.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial?X.environment:null,He=L===null?C.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:wt.workingColorSpace,Xe=$.isMeshStandardMaterial||$.isMeshLambertMaterial&&!$.envMap||$.isMeshPhongMaterial&&!$.envMap,it=F.get($.envMap||je,Xe),ut=$.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,Nt=!!ne.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Qe=!!ne.morphAttributes.position,Rt=!!ne.morphAttributes.normal,dn=!!ne.morphAttributes.color,qt=Ei;$.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(qt=C.toneMapping);let Gt=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,Hn=Gt!==void 0?Gt.length:0,$e=Ne.get($),Kn=S.state.lights;if(Re===!0&&(ke===!0||P!==W)){let jt=P===W&&$.id===O;oe.setState($,P,jt)}let zt=!1,cr=!1;$.version===$e.__version?$e.needsLights&&$e.lightsStateVersion!==Kn.state.version||J.isBatchedMesh&&$e.batching===!1||!J.isBatchedMesh&&$e.batching===!0||J.isBatchedMesh&&$e.batchingColor===!0&&J._colorsTexture===null||J.isBatchedMesh&&$e.batchingColor===!1&&J._colorsTexture!==null||J.isInstancedMesh&&$e.instancing===!1||!J.isInstancedMesh&&$e.instancing===!0||J.isSkinnedMesh&&$e.skinning===!1||!J.isSkinnedMesh&&$e.skinning===!0||J.isInstancedMesh&&$e.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&$e.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&$e.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&$e.instancingMorph===!1&&J.morphTexture!==null||$e.envMap!==it||$.fog===!0&&$e.fog!==Be||$e.numClippingPlanes!==void 0&&($e.numClippingPlanes!==oe.numPlanes||$e.numIntersection!==oe.numIntersection)||$e.vertexAlphas!==ut||$e.vertexTangents!==Nt||$e.morphTargets!==Qe||$e.morphNormals!==Rt||$e.morphColors!==dn||$e.morphTargetsCount!==Hn||$e.numLightProbeGrids!==Yd(S.state.lightProbeGridArray)?zt=!0:($e.outputColorSpace!==He||$e.toneMapping!==qt)&&(cr=!0):(zt=!0,$e.__version=$.version);let kn=$e.currentProgram;(zt===!0||cr===!0)&&(kn=cr===!0?yg($,X,J,He,qt):Qo($,X,J),G&&$.isNodeMaterial&&G.onUpdateProgram($,kn,$e));let Ec=!1,zs=!1,lr=!1,Ut=kn.getUniforms(),Ln=$e.uniforms;if(te.useProgram(kn.program)&&(Ec=!0,zs=!0,lr=!0),$.id!==O&&(O=$.id,zs=!0),Ec||W!==P){te.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),Ut.setValue(q,"projectionMatrix",P.projectionMatrix),Ut.setValue(q,"viewMatrix",P.matrixWorldInverse);let wn=Ut.map.cameraPosition;wn!==void 0&&wn.setValue(q,at.setFromMatrixPosition(P.matrixWorld)),Me.logarithmicDepthBuffer&&Ut.setValue(q,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&Ut.setValue(q,"isOrthographic",P.isOrthographicCamera===!0),W!==P&&(W=P,zs=!0,lr=!0)}if($e.needsLights&&(Kn.state.sunShadowMap.length>0&&Ut.setValue(q,"sunShadowMap",Kn.state.sunShadowMap,Fe),Kn.state.directionalShadowMap.length>0&&Ut.setValue(q,"directionalShadowMap",Kn.state.directionalShadowMap,Fe),Kn.state.spotShadowMap.length>0&&Ut.setValue(q,"spotShadowMap",Kn.state.spotShadowMap,Fe),Kn.state.pointShadowMap.length>0&&Ut.setValue(q,"pointShadowMap",Kn.state.pointShadowMap,Fe)),J.isSkinnedMesh){Ut.setOptional(q,J,"bindMatrix"),Ut.setOptional(q,J,"bindMatrixInverse");let jt=J.skeleton;jt&&(jt.boneTexture===null&&jt.computeBoneTexture(),Ut.setValue(q,"boneTexture",jt.boneTexture,Fe))}J.isBatchedMesh&&(Ut.setOptional(q,J,"batchingTexture"),Ut.setValue(q,"batchingTexture",J._matricesTexture,Fe),Ut.setOptional(q,J,"batchingIdTexture"),Ut.setValue(q,"batchingIdTexture",J._indirectTexture,Fe),Ut.setOptional(q,J,"batchingColorTexture"),J._colorsTexture!==null&&Ut.setValue(q,"batchingColorTexture",J._colorsTexture,Fe));let Pi=ne.morphAttributes;if((Pi.position!==void 0||Pi.normal!==void 0||Pi.color!==void 0)&&D.update(J,ne,kn),(zs||$e.receiveShadow!==J.receiveShadow)&&($e.receiveShadow=J.receiveShadow,Ut.setValue(q,"receiveShadow",J.receiveShadow)),($.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial)&&$.envMap===null&&X.environment!==null&&(Ln.envMapIntensity.value=X.environmentIntensity),Ln.dfgLUT!==void 0&&(Ln.dfgLUT.value=kM()),zs){if(Ut.setValue(q,"toneMappingExposure",C.toneMappingExposure),$e.needsLights&&bg(Ln,lr),Be&&$.fog===!0&&me.refreshFogUniforms(Ln,Be),me.refreshMaterialUniforms(Ln,$,_e,Ge,S.state.transmissionRenderTarget[P.id]),$e.needsLights&&$e.numLightProbeGrids>0){let jt=x,wn=0;for(let Vi of S.state.lightProbeGridArray)Vi.texture!==null&&(jt.textures[wn]=Vi.texture,jt.min[wn]=Vi.boundingBox.min,jt.max[wn]=Vi.boundingBox.max,jt.resolution[wn]=Vi.resolution,jt.intensity[wn]=Vi.intensity,wn++);for(let Vi in jt)jt[Vi].length=wn;Ln.probesSH.value=jt.textures,Ln.probesMin.value=jt.min,Ln.probesMax.value=jt.max,Ln.probesResolution.value=jt.resolution,Ln.probesIntensity.value=jt.intensity}Oo.upload(q,Zd($e),Ln,Fe)}if($.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Oo.upload(q,Zd($e),Ln,Fe),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&Ut.setValue(q,"center",J.center),Ut.setValue(q,"modelViewMatrix",J.modelViewMatrix),Ut.setValue(q,"normalMatrix",J.normalMatrix),Ut.setValue(q,"modelMatrix",J.matrixWorld),$.uniformsGroups!==void 0){let jt=$.uniformsGroups;for(let wn=0,Vi=jt.length;wn<Vi;wn++){let $d=jt[wn];ce.update($d,kn),ce.bind($d,kn)}}return kn}function bg(P,X){P.ambientLightColor.needsUpdate=X,P.sunLights.needsUpdate=X,P.sunLightShadows.needsUpdate=X,P.directionalLights.needsUpdate=X,P.directionalLightShadows.needsUpdate=X,P.pointLights.needsUpdate=X,P.pointLightShadows.needsUpdate=X,P.spotLights.needsUpdate=X,P.spotLightShadows.needsUpdate=X,P.rectAreaLights.needsUpdate=X,P.hemisphereLights.needsUpdate=X}function Sg(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(P,X,ne){let $=Ne.get(P);$.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),Ne.get(P.texture).__webglTexture=X,Ne.get(P.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:ne,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,X){let ne=Ne.get(P);ne.__webglFramebuffer=X,ne.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(P,X=0,ne=0){L=P,U=X,z=ne;let $=null,J=!1,Be=!1;if(P){let He=Ne.get(P);if(He.__useDefaultFramebuffer!==void 0){te.bindFramebuffer(q.FRAMEBUFFER,He.__webglFramebuffer),ee.copy(P.viewport),ie.copy(P.scissor),Ae=P.scissorTest,te.viewport(ee),te.scissor(ie),te.setScissorTest(Ae),O=-1;return}else if(He.__webglFramebuffer===void 0)Fe.setupRenderTarget(P);else if(He.__hasExternalTextures)Fe.rebindTextures(P,Ne.get(P.texture).__webglTexture,Ne.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let ut=P.depthTexture;if(He.__boundDepthTexture!==ut){if(ut!==null&&Ne.has(ut)&&(P.width!==ut.image.width||P.height!==ut.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Fe.setupDepthRenderbuffer(P)}}let Xe=P.texture;(Xe.isData3DTexture||Xe.isDataArrayTexture||Xe.isCompressedArrayTexture)&&(Be=!0);let it=Ne.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(it[X])?$=it[X][ne]:$=it[X],J=!0):P.samples>0&&Fe.useMultisampledRTT(P)===!1?$=Ne.get(P).__webglMultisampledFramebuffer:Array.isArray(it)?$=it[ne]:$=it,ee.copy(P.viewport),ie.copy(P.scissor),Ae=P.scissorTest}else ee.copy(ze).multiplyScalar(_e).round(),ie.copy(Ye).multiplyScalar(_e).round(),Ae=Ke;if(ne!==0&&($=H),te.bindFramebuffer(q.FRAMEBUFFER,$)&&te.drawBuffers(P,$),te.viewport(ee),te.scissor(ie),te.setScissorTest(Ae),J){let He=Ne.get(P.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+X,He.__webglTexture,ne)}else if(Be){let He=X;for(let Xe=0;Xe<P.textures.length;Xe++){let it=Ne.get(P.textures[Xe]);q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0+Xe,it.__webglTexture,ne,He)}}else if(P!==null&&ne!==0){let He=Ne.get(P.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,He.__webglTexture,ne)}O=-1};function jd(P){let X=Ne.get(P);return(X.__readFormat!==P.format||X.__readType!==P.type)&&(X.__readFormat=P.format,X.__readType=P.type,X.__formatReadable=Me.textureFormatReadable(P.format),X.__typeReadable=Me.textureTypeReadable(P.type)),X}this.readRenderTargetPixels=function(P,X,ne,$,J,Be,je,He=0){if(!(P&&P.isWebGLRenderTarget)){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Xe=Ne.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&je!==void 0&&(Xe=Xe[je]),Array.isArray(Xe)&&(Xe=Xe[0]),Xe){let it=te.getBoundFramebuffer(q.READ_FRAMEBUFFER);te.bindFramebuffer(q.READ_FRAMEBUFFER,Xe);try{let ut=P.textures[He],Nt=ut.format,Qe=ut.type;P.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+He);let Rt=jd(ut);if(Rt.__formatReadable===!1){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Rt.__typeReadable===!1){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=P.width-$&&ne>=0&&ne<=P.height-J&&q.readPixels(X,ne,$,J,ue.convert(Nt),ue.convert(Qe),Be)}finally{te.bindFramebuffer(q.READ_FRAMEBUFFER,it)}}},this.readRenderTargetPixelsAsync=async function(P,X,ne,$,J,Be,je,He=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Xe=Ne.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&je!==void 0&&(Xe=Xe[je]),Array.isArray(Xe)&&(Xe=Xe[0]),Xe)if(X>=0&&X<=P.width-$&&ne>=0&&ne<=P.height-J){let it=te.getBoundFramebuffer(q.READ_FRAMEBUFFER);te.bindFramebuffer(q.READ_FRAMEBUFFER,Xe);let ut=P.textures[He],Nt=ut.format,Qe=ut.type;P.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+He);let Rt=jd(ut);if(Rt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Rt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let dn=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,dn),q.bufferData(q.PIXEL_PACK_BUFFER,Be.byteLength,q.STREAM_READ),q.readPixels(X,ne,$,J,ue.convert(Nt),ue.convert(Qe),0),q.bindBuffer(q.PIXEL_PACK_BUFFER,null),te.bindFramebuffer(q.READ_FRAMEBUFFER,it);let qt=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await Cm(q,qt,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,dn),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,Be),q.bindBuffer(q.PIXEL_PACK_BUFFER,null),q.deleteBuffer(dn),q.deleteSync(qt),Be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,X=null,ne=0){let $=Math.pow(2,-ne),J=Math.floor(P.image.width*$),Be=Math.floor(P.image.height*$),je=X!==null?X.x:0,He=X!==null?X.y:0;Fe.setTexture2D(P,0),te.activeTexture(q.TEXTURE0),q.copyTexSubImage2D(q.TEXTURE_2D,ne,0,0,je,He,J,Be),te.unbindTexture()},this.copyTextureToTexture=function(P,X,ne=null,$=null,J=0,Be=0){let je,He,Xe,it,ut,Nt,Qe,Rt,dn,qt=P.isCompressedTexture?P.mipmaps[Be]:P.image;if(ne!==null)je=ne.max.x-ne.min.x,He=ne.max.y-ne.min.y,Xe=ne.isBox3?ne.max.z-ne.min.z:1,it=ne.min.x,ut=ne.min.y,Nt=ne.isBox3?ne.min.z:0;else{let Ut=Math.pow(2,-J);je=Math.floor(P.width*Ut),He=Math.floor(P.height*Ut),P.isDataArrayTexture?Xe=qt.depth:P.isData3DTexture?Xe=Math.floor(qt.depth*Ut):Xe=1,it=0,ut=0,Nt=0}$!==null?(Qe=$.x,Rt=$.y,dn=$.z):(Qe=0,Rt=0,dn=0);let Gt=ue.convert(X.format),Hn=ue.convert(X.type),$e;X.isData3DTexture?(Fe.setTexture3D(X,0),$e=q.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(Fe.setTexture2DArray(X,0),$e=q.TEXTURE_2D_ARRAY):(Fe.setTexture2D(X,0),$e=q.TEXTURE_2D),te.activeTexture(q.TEXTURE0),te.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,X.flipY),te.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),te.pixelStorei(q.UNPACK_ALIGNMENT,X.unpackAlignment);let Kn=te.getParameter(q.UNPACK_ROW_LENGTH),zt=te.getParameter(q.UNPACK_IMAGE_HEIGHT),cr=te.getParameter(q.UNPACK_SKIP_PIXELS),kn=te.getParameter(q.UNPACK_SKIP_ROWS),Ec=te.getParameter(q.UNPACK_SKIP_IMAGES);te.pixelStorei(q.UNPACK_ROW_LENGTH,qt.width),te.pixelStorei(q.UNPACK_IMAGE_HEIGHT,qt.height),te.pixelStorei(q.UNPACK_SKIP_PIXELS,it),te.pixelStorei(q.UNPACK_SKIP_ROWS,ut),te.pixelStorei(q.UNPACK_SKIP_IMAGES,Nt);let zs=P.isDataArrayTexture||P.isData3DTexture,lr=X.isDataArrayTexture||X.isData3DTexture;if(P.isDepthTexture){let Ut=Ne.get(P),Ln=Ne.get(X),Pi=Ne.get(Ut.__renderTarget),jt=Ne.get(Ln.__renderTarget);te.bindFramebuffer(q.READ_FRAMEBUFFER,Pi.__webglFramebuffer),te.bindFramebuffer(q.DRAW_FRAMEBUFFER,jt.__webglFramebuffer);for(let wn=0;wn<Xe;wn++)zs&&(q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Ne.get(P).__webglTexture,J,Nt+wn),q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Ne.get(X).__webglTexture,Be,dn+wn)),q.blitFramebuffer(it,ut,it+je,ut+He,Qe,Rt,Qe+je,Rt+He,q.DEPTH_BUFFER_BIT,q.NEAREST);te.bindFramebuffer(q.READ_FRAMEBUFFER,null),te.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else if(J!==0||P.isRenderTargetTexture||Ne.has(P)){let Ut=Ne.get(P),Ln=Ne.get(X);te.bindFramebuffer(q.READ_FRAMEBUFFER,V),te.bindFramebuffer(q.DRAW_FRAMEBUFFER,I);for(let Pi=0;Pi<Xe;Pi++)zs?q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Ut.__webglTexture,J,Nt+Pi):q.framebufferTexture2D(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,Ut.__webglTexture,J),lr?q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Ln.__webglTexture,Be,dn+Pi):q.framebufferTexture2D(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,Ln.__webglTexture,Be),J!==0?q.blitFramebuffer(it,ut,it+je,ut+He,Qe,Rt,Qe+je,Rt+He,q.COLOR_BUFFER_BIT,q.NEAREST):lr?q.copyTexSubImage3D($e,Be,Qe,Rt,dn+Pi,it,ut,je,He):q.copyTexSubImage2D($e,Be,Qe,Rt,it,ut,je,He);te.bindFramebuffer(q.READ_FRAMEBUFFER,null),te.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else lr?P.isDataTexture||P.isData3DTexture?q.texSubImage3D($e,Be,Qe,Rt,dn,je,He,Xe,Gt,Hn,qt.data):X.isCompressedArrayTexture?q.compressedTexSubImage3D($e,Be,Qe,Rt,dn,qt.width,qt.height,Xe,Gt,qt.data):q.texSubImage3D($e,Be,Qe,Rt,dn,je,He,Xe,Gt,Hn,qt):P.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,Be,Qe,Rt,je,He,Gt,Hn,qt.data):P.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,Be,Qe,Rt,qt.width,qt.height,Gt,qt.data):q.texSubImage2D(q.TEXTURE_2D,Be,Qe,Rt,je,He,Gt,Hn,qt);te.pixelStorei(q.UNPACK_ROW_LENGTH,Kn),te.pixelStorei(q.UNPACK_IMAGE_HEIGHT,zt),te.pixelStorei(q.UNPACK_SKIP_PIXELS,cr),te.pixelStorei(q.UNPACK_SKIP_ROWS,kn),te.pixelStorei(q.UNPACK_SKIP_IMAGES,Ec),Be===0&&X.generateMipmaps===!0&&X.mipmapsAutoUpdate===!0&&q.generateMipmap($e),te.unbindTexture()},this.initRenderTarget=function(P){Ne.get(P).__webglFramebuffer===void 0&&Fe.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?Fe.setTextureCube(P,0):P.isData3DTexture?Fe.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?Fe.setTexture2DArray(P,0):Fe.setTexture2D(P,0),te.unbindTexture()},this.resetState=function(){U=0,z=0,L=null,te.reset(),de.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=wt._getDrawingBufferColorSpace(e),t.unpackColorSpace=wt._getUnpackColorSpace()}};var $s=(i,e,t)=>(t=Math.min(1,Math.max(0,(t-i)/(e-i))),t*t*(3-2*t)),GM=new k(.8,.36,.3).normalize(),wi=i=>26*Math.sin(i*.0061)+38*Math.sin(i*.0019+.4)-14.8,gn=i=>.1586*Math.cos(i*.0061)+.0722*Math.cos(i*.0019+.4),st={fin:new xe(1e6,0),orn:1,fiss:Array.from({length:6},()=>new Et(-1e6,2.4,1,0)),gouf:-1e6,gd:1},On=(i,e)=>st.fin.y*$s(st.fin.x-280,st.fin.x-40,e)+1.5*Math.sin(i*.011+1)*Math.sin(e*.013)+2.4*Math.sin(e*.0052+i*.003),VM=i=>{let e=Math.abs(i),t=(n,s)=>Math.exp(-(((e-n)/s)**2));return st.orn*(-.17*t(.82,.3)+.05*t(0,.5)+.24*t(3.7,.55))+.12*$s(3.4,4.6,e)},Gf=i=>1.1*Math.sin(i*1.3)+.6*Math.sin(i*3.1+1),Pu=(i,e)=>{let t=i-wi(e),n=0,s=0;for(let a of st.fiss)if(a.w>.01){let c=a.y*a.w;n=Math.max(n,38*(1-$s(c*.55,c,Math.abs(e-a.x+Gf(i+a.x))))*$s(-.5,.2,a.z*t));let l=e-a.x;Math.abs(l)<c+11&&(s+=a.w*$s(-.3,1.2,a.z*t)*(l<0?1.1*$s(-c-10,-c,l):-1.7*(1-$s(c,c+10,l))))}n<1&&(n+=s);let r=st.gouf+3*Gf(i*.35)+Gf(i),o=70*(1-$s(r-5,r,e*st.gd));return o>.01?Math.max(n,o):n},Ls=(i,e)=>On(i,e)+VM((i-wi(e))*Math.cos(Math.atan(gn(e)))),Dn=(i,e)=>Ls(i,e)-(st.gouf>-1e5||st.fiss[0].x>-1e5?Pu(i,e):0),Ue={t:{value:0},cam:{value:new k},tor:{value:new Et(0,0,300,20)},eclair:{value:new Et},vent:{value:1},camion:{value:new Et(0,0,0,0)},pads:{value:[new k,new k,new k,new k]},bruit:{value:null},dens:{value:.0021},th:{value:0},fin:{value:st.fin},fiss:{value:st.fiss},gouf:{value:-1e6},gd:{value:1},voile:{value:0},voC:{value:new De(.4,.385,.36)},front:{value:new Et(0,1,-1e6,30)},mt:{value:new Et(1,.17,0,0)},sun:{value:GM.clone()},swk:{value:1},azB:{value:new xe(.93,.37)},volc:{value:new Et(0,1,0,0)},hzA:{value:new De},hzB:{value:new De},hzC:{value:new De},nuA:{value:new De},nuB:{value:new De},nuC:{value:new De},pouc:{value:new De},vegA:{value:new De(1,1,1)},vegK:{value:new xe(0,1)}},Hi=`
uniform float t;uniform vec3 cam;uniform vec4 tor;uniform vec4 eclair;uniform float vent;uniform vec4 camion;uniform vec3 pads[4];uniform sampler2D bruit;uniform float dens;uniform float th;uniform vec2 fin;uniform vec4 fiss[6];uniform float gouf,gd,voile;uniform vec3 voC;uniform vec4 front;uniform vec4 mt;uniform float swk;uniform vec2 azB;uniform vec4 volc;uniform vec3 hzA,hzB,hzC,nuA,nuB,nuC,pouc;
float Rz(float z){return 26.*sin(z*.0061)+38.*sin(z*.0019+.4)-14.8;}
float dRz(float z){return .1586*cos(z*.0061)+.0722*cos(z*.0019+.4);}
float jag(float x){return 1.1*sin(x*1.3)+.6*sin(x*3.1+1.);}
float creu(vec2 p){float d=p.x-Rz(p.y);float c=0.,b=0.;for(int i=0;i<6;i++)if(fiss[i].w>.01){float w=fiss[i].y*fiss[i].w;c=max(c,38.*(1.-smoothstep(w*.55,w,abs(p.y-fiss[i].x+jag(p.x+fiss[i].x))))*smoothstep(-.5,.2,fiss[i].z*d));float q=p.y-fiss[i].x;if(abs(q)<w+11.)b+=fiss[i].w*smoothstep(-.3,1.2,fiss[i].z*d)*(q<0.?1.1*smoothstep(-w-10.,-w,q):-1.7*(1.-smoothstep(w,w+10.,q)));}if(c<1.)c+=b;float g=gouf+3.*jag(p.x*.35)+jag(p.x);float e=70.*(1.-smoothstep(g-5.,g,p.y*gd));return e>.01?max(c,e):c;}
float Hh(vec2 p){return fin.y*smoothstep(fin.x-280.,fin.x-40.,p.y)+1.5*sin(p.x*.011+1.)*sin(p.y*.013)+2.4*sin(p.y*.0052+p.x*.003);}
float dRoute(vec2 p){float k=dRz(p.y);return (p.x-Rz(p.y))/sqrt(1.+k*k);}
float gs(float a,float m,float w){a=(a-m)/w;return exp(-a*a);}
float prof(float d){float a=abs(d);return mt.x*(-.17*gs(a,.82,.30)+.05*gs(a,0.,.5)+.24*gs(a,3.7,.55))+.12*smoothstep(3.4,4.6,a);}
/* distance devant le front (vague, nu\xE9e, avalanche) */
float dF(vec2 p){return dot(p,front.xy)-front.z;}
/* horizon : bande claire \xE0 gauche, poussi\xE8re ailleurs */
vec3 horizon(vec3 d){vec2 dn=normalize(d.xz+1e-5);float k=smoothstep(-.35,1.,dot(dn,azB));vec3 c=mix(hzA,hzB,k*k);if(th<.5){vec2 q=normalize(tor.xy-cam.xz+1e-4);float dt=length(tor.xy-cam.xz);c=mix(c,hzC,smoothstep(.80,1.,dot(dn,q))*exp(-dt*.0016)*.75);}else if(th>1.5&&th<2.5){c=mix(c,hzC,pow(max(0.,dot(dn,normalize(volc.xy+1e-4))),6.)*.8*volc.w);}return c+eclair.w*vec3(.35,.40,.55);}
vec2 ventAt(vec2 p){if(th>.5)return front.xy*(.55+.9*exp(-max(0.,dF(p))*.02));vec2 r=p-tor.xy;float l=length(r);vec2 v=vec2(-r.y,r.x)/(l+.01)*.8-r/(l+.01)*.6;float k=clamp(150./(l+25.),0.,1.6);return mix(vec2(-.85,-.35),v,clamp(k,0.,1.))*(.55+k);}
`,Lu=yt;Lu.fog_pars_vertex=`#ifdef USE_FOG
varying vec3 vFW;
#endif`;Lu.fog_vertex=`#ifdef USE_FOG
vec4 fw_=vec4(transformed,1.);
#ifdef USE_INSTANCING
fw_=instanceMatrix*fw_;
#endif
vFW=(modelMatrix*fw_).xyz;
#endif`;Lu.fog_pars_fragment=`#ifdef USE_FOG
varying vec3 vFW;
`+Hi+`
#endif`;Lu.fog_fragment=`#ifdef USE_FOG
vec3 fd=vFW-cameraPosition;float fl=length(fd);float nh=exp(-max(0.,vFW.y-2.)*.012);
float dT=th<.5?length(vFW.xz-tor.xy):max(0.,dF(vFW.xz))*2.6+30.;float pou=th>2.5&&th<3.5?exp(-max(0.,vFW.z*gd-gouf)*.05)*.6*step(-1e5,gouf):exp(-dT*.016)*.9;
float ff=1.-exp(-fl*dens*(.55+.6*nh)*(1.+1.2*pou));gl_FragColor.rgb=mix(gl_FragColor.rgb,horizon(fd),ff);
gl_FragColor.rgb=mix(gl_FragColor.rgb,pouc,clamp(pou*nh*smoothstep(4.,90.,fl),0.,.85));
if(voile>.001)gl_FragColor.rgb=mix(gl_FragColor.rgb,voC,(1.-exp(-fl*voile*voile*.075))*min(1.,voile*1.6));
if(th>2.5&&th<3.5)gl_FragColor.rgb*=mix(1.,.07+.93*smoothstep(-20.,-1.5,vFW.y-Hh(vFW.xz)),exp(-fl*.0042));
#endif`;function ft(i,e={}){return i.onBeforeCompile=t=>{for(let n in Ue)t.uniforms[n]=Ue[n];if(Object.assign(t.uniforms,e.u||{}),e.v||e.vp){t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
`+Hi+(e.vp||""));for(let n in e.v||{})t.vertexShader=t.vertexShader.replace(n,e.v[n])}e.fp&&(t.fragmentShader=t.fragmentShader.replace("void main() {",e.fp+`
void main() {`));for(let n in e.f||{})t.fragmentShader=t.fragmentShader.replace(n,e.f[n])},i.customProgramCacheKey=()=>e.k||"w",i}var WM=new As,nn=(i,e,t=1,n=8)=>new Promise((s,r)=>WM.load("tex/"+i,o=>{o.wrapS=o.wrapT=ii,e&&(o.colorSpace=Bt),o.anisotropy=n,s(o)},void 0,r));async function v0(i,e){let[t,n,s,r,o]=await Promise.all([nn("bruit.png"),nn("terre.jpg",1),nn("terre_n.jpg"),nn("champ.jpg",1),nn("ble.webp",1)]);Ue.bruit.value=t;let a=R=>{let C=[];for(let[N,G,H]of R)for(let V=0;V<H;V++)C.push(N+(G-N)*V/H);return C.push(R[R.length-1][1]),C},c=a([[-1500,-430,5],[-430,-60,e>1?24:12],[-60,-12,12],[-12,-5,10],[-5,5,e>1?70:40],[5,12,10],[12,60,12],[60,430,e>1?24:12],[430,1500,5]]),l=a([[-1500,-300,10],[-300,-110,30],[-110,-16,60],[-16,40,e>1?230:130],[40,110,110],[110,300,50],[300,1600,14]]),u=[],h=[];for(let R of l)for(let C of c)u.push(C,0,R);let f=c.length;for(let R=0;R<l.length-1;R++)for(let C=0;C<f-1;C++){let N=R*f+C;h.push(N,N+f,N+1,N+1,N+f,N+f+1)}let d=new vt;d.setAttribute("position",new nt(u,3)),d.setAttribute("normal",new nt(u.map((R,C)=>C%3===1?1:0),3)),d.setIndex(h);let p={value:0},M={terre:{value:n},terreN:{value:s},champ:{value:r},uZ:p},v=new gt(d,ft(new xt({roughness:.95}),{k:"sol",u:M,vp:"uniform float uZ;uniform sampler2D terreN;varying vec3 vP;varying float vD;varying float vC;float ht(vec2 p){float d=dRoute(p);float n=textureLod(terreN,p*.22,1.).b-.5;return Hh(p)+prof(d)+n*mt.y*smoothstep(5.,3.,abs(d))+n*(th<.5?.05:th>3.5?.22:th>2.5?.03:th>1.5?.34:.16)*smoothstep(3.6,6.,abs(d))-creu(p);}",v:{"#include <beginnormal_vertex>":"vec2 wp=vec2(position.x,position.z+uZ);wp.x+=Rz(wp.y);float e_=.12+.004*length(wp-cam.xz);vec3 objectNormal=normalize(vec3(ht(wp-vec2(e_,0.))-ht(wp+vec2(e_,0.)),2.*e_,ht(wp-vec2(0.,e_))-ht(wp+vec2(0.,e_))));","#include <begin_vertex>":"vec3 transformed=vec3(wp.x,ht(wp),wp.y);vP=transformed;vD=dRoute(wp);vC=creu(wp);"},fp:"uniform sampler2D terre,terreN,champ;varying vec3 vP;varying float vD;varying float vC;vec3 tN;float hT;vec3 lave;float hum;float orn_(float a){return gs(a,.82,.34);}",f:{"#include <map_fragment>":`vec2 p=vP.xz;float a=abs(vD);float n1=texture2D(bruit,p*.021).r,n2=texture2D(bruit,p*.11).r;
   vec4 tn=texture2D(terreN,p*.22);vec4 tn2=texture2D(terreN,p.yx*.071+.3);hT=tn.b;vec3 te=texture2D(terre,p*.22).rgb;lave=vec3(0.);hum=0.;if(th<.5){te*=.85+2.1*texture2D(terre,p.yx*.071).r;te=mix(vec3(dot(te,vec3(.4,.45,.15))),te,.78)*vec3(1.42,1.36,1.28);
   float orn=gs(a,.82,.30);te=mix(te,te*vec3(.62,.60,.60),orn*.55);te=mix(te,te*1.35+vec3(.03,.018,.008),gs(a,0.,.42)*.5+gs(a,1.75,.5)*.35);}
   else if(mt.z>.5){/* route goudronn\xE9e : bande us\xE9e, traces, sable qui gagne les bords */te*=1.25+.9*(n1-.5);te=mix(te,te*.72,gs(a,.9,.5)*.6);float us=smoothstep(.25,.6,n2+.35*n1);float li=(1.-smoothstep(.055,.075,a))*step(.45,fract(p.y/7.))+(1.-smoothstep(.05,.07,abs(a-3.05)));te=mix(te,vec3(.62,.58,.50),li*us*.8);}
   else if(th>3.5){te=mix(te*.86,te*vec3(.52,.54,.58),orn_(a));te=mix(te,te*vec3(.72,.66,.60),gs(a,0.,.6)*.35*n1);}
   else{te=te*vec3(2.5,2.25,2.1);te=mix(te,te*.55,gs(a,.82,.30)*.6);}
   vec3 ch=texture2D(champ,p*.13).rgb*(.55+.6*n1);if(th<.5){float far=smoothstep(18.,90.,length(p-cam.xz));float og=texture2D(bruit,p*.0035+vec2(t*.045,t*.018)).r;ch=mix(vec3(dot(ch,vec3(.35,.5,.15))),ch,.78);ch*=mix(.30,.60+.48*smoothstep(.35,.8,og),far);}else ch*=th>3.5?1.05:th>2.5?.95:th>1.5?1.15:1.05;
   float m=smoothstep(3.1,4.3,a+(n2-.5)*1.6+(hT-.5)*.8);for(int i=0;i<4;i++)if(pads[i].z>0.)m*=smoothstep(pads[i].z*.8,pads[i].z,length(p-pads[i].xy)+n2*3.);
   if(th>.5&&th<1.5){hum=smoothstep(.45,.75,n1)*.8;}
   if(th>1.5&&th<2.5){float la=texture2D(bruit,p*.012+.2).b;float lb=texture2D(bruit,p*.05).b;float ve=smoothstep(.955,.995,la+.05*(lb-.5))*smoothstep(7.,16.,a);float pu=.65+.35*sin(t*.8+n1*20.);lave=vec3(2.6,.52,.06)*ve*pu+vec3(.55,.06,.01)*smoothstep(.90,.985,la)*smoothstep(6.,16.,a)*.5;}
   diffuseColor.rgb=mix(te,ch,m);if(vC>.05){float pf=clamp(vC*.05,0.,1.);diffuseColor.rgb=mix(texture2D(terre,vec2(p.x*.2,vP.y*.2)).rgb*vec3(.75,.6,.5),vec3(0.),smoothstep(0.,.55,pf));}tN=vec3((tn.rg-.5)*2.+(tn2.rg-.5)*1.1,0.)*(1.-.75*m)*(1.-smoothstep(25.,120.,length(p-cam.xz))*.6);`,"#include <normal_fragment_maps>":"vec3 wn=normalize(vNormal_());","#include <roughnessmap_fragment>":"float roughnessFactor=mix(roughness,.34,hum);","#include <emissivemap_fragment>":"totalEmissiveRadiance+=lave;"}})),g=v.material.onBeforeCompile;v.material.onBeforeCompile=R=>{g(R),R.fragmentShader=R.fragmentShader.replace("vec3 wn=normalize(vNormal_());","vec3 wn=inverseTransformDirection(normal,viewMatrix);wn=normalize(wn+vec3(tN.x,0.,-tN.y)*.85);normal=normalize((viewMatrix*vec4(wn,0.)).xyz);")},v.frustumCulled=!1,v.receiveShadow=!0,i.add(v);let _=(R=>()=>(R=R*16807%2147483647)/2147483647)(77),E=`attribute vec4 ins;uniform float cote;uniform float av;uniform vec2 vegK;varying float vH;varying float vT;
  vec2 place(out float s){vec2 c=cam.xz+vec2(0.);vec2 dirC=normalize(vec2(-viewMatrix[0].z,-viewMatrix[2].z)+1e-5);c+=dirC*cote*av;vec2 p=mod(ins.xy*cote-c+cote*.5,cote)-cote*.5+c;float d=abs(dRoute(p));float n=textureLod(bruit,p*.11,0.).r;s=smoothstep(3.55,4.7,d+(n-.5)*1.7);for(int i=0;i<4;i++)if(pads[i].z>0.)s*=smoothstep(pads[i].z*.86,pads[i].z,length(p-pads[i].xy)+n*2.);return p;}
  vec3 couche(vec2 p,float h,float k){vec2 v=ventAt(p);float g=textureLod(bruit,p*.0042-v*t*.030,0.).r;float g2=textureLod(bruit,p*.03-v*t*.16,0.).r;float b=(.10+.50*smoothstep(.3,.85,g)+.20*g2)*vent;b=min(b*length(v),1.25);float e=exp(-dot(p-camion.xy,p-camion.xy)*.30)*camion.z;vec2 q=v/(length(v)+.01);float hh=pow(h,1.6);vT=g;return vec3(q.x*b*hh*.95,-(b*b*.42+e*.8)*h*k,q.y*b*hh*.95);}`,x=[],T=[],S=[];function m(R,C,N,G,H,V){let I=new zi;I.index=R.index;for(let L in R.attributes)I.setAttribute(L,R.attributes[L]);let U=new Float32Array(N*4);for(let L=0;L<N;L++)U[L*4]=_(),U[L*4+1]=_(),U[L*4+2]=_()*6.283,U[L*4+3]=_();I.setAttribute("ins",new Rn(U,4)),I.instanceCount=N;let z=new gt(I,C);return z.frustumCulled=!1,z.receiveShadow=V,i.add(z),x.push(z.geometry),(C.alphaTest?S:T).push(z),z}{let R=[],C=[],N=[],G=[],H=e>1?8:6;for(let U=0;U<H;U++){let z=_()*6.28,L=Math.sqrt(_())*.46,O=Math.cos(z)*L,W=Math.sin(z)*L,ee=.8+_()*.32,ie=_()*6.28,Ae=.0075,K=Math.cos(ie)*Ae,ge=Math.sin(ie)*Ae,Ce=(_()-.5)*.16,Ge=(_()-.5)*.16,_e=.75+_()*.4,Se=R.length/3;for(let et=0;et<3;et++){let ze=et/2*.84,Ye=1-ze*.4;for(let Ke of[-1,1])R.push(O+Ce*ze*ze+K*Ke*Ye,ee*ze,W+Ge*ze*ze+ge*Ke*Ye),C.push(_e*(.1+.42*ze),_e*(.065+.285*ze),_e*(.03+.115*ze))}G.push(Se,Se+1,Se+2,Se+2,Se+1,Se+3,Se+2,Se+3,Se+4,Se+4,Se+3,Se+5);for(let et of[0,1]){let ze=Math.cos(ie+et*1.57)*.0135,Ye=Math.sin(ie+et*1.57)*.0135;Se=R.length/3;for(let[Ke,ae]of[[.79,0],[.87,-1],[.87,1],[1.06,0]]){R.push(O+Ce*Ke*Ke+ze*ae,ee*Ke,W+Ge*Ke*Ke+Ye*ae);let ye=_e*(Ke>.9?1.12:.92);C.push(.6*ye,.415*ye,.195*ye)}G.push(Se,Se+1,Se+2,Se+2,Se+1,Se+3)}}for(let U=0;U<R.length;U+=3)N.push(0,1,0);let V=new vt;V.setAttribute("position",new nt(R,3)),V.setAttribute("normal",new nt(N,3)),V.setAttribute("color",new nt(C,3)),V.setIndex(G);let I=e>1?56:42;m(V,ft(new Si({vertexColors:!0,side:kt}),{k:"brin",u:{cote:{value:I},av:{value:.4}},vp:E,v:{"#include <begin_vertex>":"float s_;vec2 p_=place(s_);float ca=cos(ins.z),sa=sin(ins.z);float ta=s_*(.82+.36*ins.w)*vegK.y*step(vegK.x,fract(ins.w*7.31))*smoothstep(cote*.5,cote*.40,length(p_-cam.xz-normalize(vec2(-viewMatrix[0].z,-viewMatrix[2].z)+1e-5)*cote*av));vec3 q_=position*vec3(1.,ta,1.);q_.xz=mat2(ca,sa,-sa,ca)*q_.xz;if(ta<.42*vegK.y||creu(p_)>.3)q_=vec3(0.,-9.,0.);vec3 transformed=vec3(p_.x,Hh(p_)+prof(dRoute(p_))-.03,p_.y)+q_;transformed+=couche(p_,q_.y,1.);vH=position.y;"},fp:"varying float vH;varying float vT;uniform vec3 vegA;",f:{"#include <normal_fragment_begin>":"vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;","#include <color_fragment>":"diffuseColor.rgb*=vegA*vColor.rgb*(.80+.45*smoothstep(.3,.8,vT));","#include <emissivemap_fragment>":"totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.72,.42)*.30*smoothstep(.25,1.,vH);"}}),e>2?17e3:e>1?10500:4200,I,.4,e>1)}{let R=new bn(2.6,1.16,3,3);R.translate(0,.57,0);let C=R.attributes.position,N=R.clone().rotateY(1.57),H=((I,U)=>{let z=new vt;for(let O of["position","normal","uv"]){let W=I.attributes[O].itemSize;z.setAttribute(O,new nt([...I.attributes[O].array,...U.attributes[O].array],W))}let L=I.attributes.position.count;return z.setIndex([...I.index.array,...[...U.index.array].map(O=>O+L)]),z})(R,N),V=(I,U,z,L)=>m(H,ft(new Si({map:o,side:kt,alphaTest:.32}),{k:"carte"+L,u:{cote:{value:I},av:{value:U}},vp:E,v:{"#include <begin_vertex>":`float s_;vec2 p_=place(s_);float ca=cos(ins.z),sa=sin(ins.z);float dc=length(p_-cam.xz);float ta=s_*(.80+.32*ins.w)*smoothstep(cote*.5,cote*.38,length(p_-cam.xz-normalize(vec2(-viewMatrix[0].z,-viewMatrix[2].z)+1e-5)*cote*av))${L?"*smoothstep(12.,20.,dc)*step(.55,s_)":"*smoothstep(38.,55.,dc)*step(.55,s_)"};vec3 q_=position*vec3(${L?"1.":"2.2"},ta,${L?"1.":"2.2"});q_.xz=mat2(ca,sa,-sa,ca)*q_.xz;if(ta<.05)q_=vec3(0.,-9.,0.);vec3 transformed=vec3(p_.x,Hh(p_)+prof(dRoute(p_))-.05,p_.y)+q_;transformed+=couche(p_,q_.y,1.);vH=position.y;`,"#include <beginnormal_vertex>":"vec3 objectNormal=vec3(0.,1.,0.);"},fp:"varying float vH;varying float vT;",f:{"#include <normal_fragment_begin>":"vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;","#include <map_fragment>":"vec4 mt=texture2D(map,vMapUv);mt.a*=1.+.35*max(0.,log2(length(fwidth(vMapUv)*1024.)));diffuseColor=vec4(mix(vec3(dot(mt.rgb,vec3(.35,.5,.15))),mt.rgb,.80)*vec3(.80,.76,.80)*(.82+.5*smoothstep(.3,.8,vT)),mt.a);","#include <emissivemap_fragment>":"totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.72,.42)*.26*smoothstep(.3,1.,vH);"}}),z,I,U,!1);V(e>1?84:64,.42,e>2?5200:e>1?3600:1900,1),V(300,.45,e>2?6500:e>1?4200:1800,0)}let b=new gt(new bs(1,48,32),new tn({side:zn,depthWrite:!1,uniforms:{...Ue},vertexShader:"varying vec3 vd;void main(){vd=position;vec4 q=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position*900.,1.);gl_Position=q.xyww;}",fragmentShader:Hi+`varying vec3 vd;
  float nu(vec2 p){return texture2D(bruit,p).r*.62+texture2D(bruit,p*2.7+.3).r*.26+texture2D(bruit,p*7.1).b*.12;}
  void main(){vec3 d=normalize(vd);vec3 hz=horizon(d);float y=max(d.y,0.);vec2 pl=cam.xz+d.xz*(330./(y+.075));vec2 r=pl-tor.xy*swk;float l=length(r);float an=2.6*exp(-l/420.)+t*.05*exp(-l/500.)+l*.0006;an*=swk;float c=cos(an),s=sin(an);vec2 q=mat2(c,s,-s,c)*r;
   float a=atan(q.y,q.x);vec2 st=vec2(a*.95493,log(l+60.)*.55-t*.004);float n=nu(q*.00065+vec2(t*.0012,0.));float n2=texture2D(bruit,q*vec2(.0019,.0007)+n*.12).b;float ra=nu(st*vec2(1.,.8));float k=mix(n,ra,.55*exp(-l/700.)*swk);
   float br=smoothstep(.30,.85,k)*.75+.25*n2;float coteS=smoothstep(-.8,1.,dot(normalize(d.xz+1e-5),azB));
   vec3 som=nuA,cla=mix(nuB,nuC,coteS);vec3 cl=mix(som,cla,br*br*.9+.05);cl*=1.-.55*exp(-l*l/(260.*260.))*swk;if(volc.w>0.){float vv=max(0.,dot(d,normalize(volc.xzy+1e-4)));cl+=vec3(.62,.13,.03)*pow(vv,9.)*(.12+.9*k*k)*volc.w;}cl+=hzB*vec3(.10,.07,.05)*coteS*smoothstep(.45,.05,y);
   float bande=smoothstep(.015,.17,y+(k-.5)*.075-.03*coteS);vec3 col=mix(hz,cl,bande);
   vec3 ed=normalize(eclair.xyz+1e-4);col+=eclair.w*(vec3(.55,.62,.85)*pow(max(0.,dot(d,ed)),18.)*(.35+k)*2.2+vec3(.05,.055,.07));
   col=mix(col,voC,min(1.,voile*1.35)*min(1.,voile*1.35));gl_FragColor=vec4(col,1.);}`}));return b.frustumCulled=!1,b.renderOrder=-5,i.add(b),{maj(R){p.value=Math.round(R.z/.25)*.25},T:M,brins:T,cartesB:S,sol:v,ciel:b,bruit:t,alleger(){for(let R of x)R.instanceCount=Math.max(700,R.instanceCount*.72|0)}}}function _0(i,e,t){let n={...Ue,force:{value:1},opa:{value:1}},s=e>2?48:e>1?34:20,r=new gt(new bn(1,1),new tn({transparent:!0,depthWrite:!1,uniforms:n,vertexShader:"varying vec3 vW;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:Hi+`varying vec3 vW;uniform vec3 sun;uniform float force,opa;
 vec2 axe(float h){float k=h/200.;return vec2(sin(h*.011-t*.35)*7.+sin(h*.023+t*.6)*3.,cos(h*.013+t*.28)*6.)*smoothstep(0.,.35,k)+vec2(-40.,20.)*k*k*(.8+.2*sin(t*.12));}
 float ray(float h){float k=h/200.;return tor.w*(.86+.95*k+.30*exp(-h*.05)+3.4*k*k*k+2.6*pow(k,8.));}
 vec4 dens3(vec3 p){float h=p.y;vec2 c=p.xz-axe(h);float l=length(c);float R0=ray(h);float a=atan(c.y,c.x)*.159155;
  float tw=h*.0042-t*(.34*force)*(24./(R0+8.));float n=textureLod(bruit,vec2(a*3.+tw,h*.0050-t*.05),0.).g;float n2=textureLod(bruit,vec2(a*5.+tw*2.1+.37,h*.013-t*.11),0.).r;float n3=textureLod(bruit,vec2(a*8.-tw*1.3,h*.030+t*.05),0.).r;
  float R1=R0*(.74+.40*n+.17*n2+.09*(n3-.5));float d=smoothstep(R1*1.04,R1*.66,l);d*=smoothstep(212.,150.,h);
  /* jupe de poussi\xE8re */
  float rs=tor.w*(2.1+2.9*exp(-h*.024))*(1.+.10*sin(t*.7));float ta=t*.20*force*(30./(l+18.));float q1=textureLod(bruit,vec2(a*3.-ta+h*.004,l*.006+h*.010-t*.03),0.).r,q2=textureLod(bruit,vec2(a*7.-ta*2.2,l*.013-h*.024+t*.06),0.).r;float hh=tor.w*4.2*(.45+.95*q1);
  float s=smoothstep(rs,rs*.35,l)*smoothstep(hh,hh*.15,h)*smoothstep(.20,.70,q1*.60+q2*.44);
  return vec4(d,s*.85,n*.6+n2*.4,q1*.5+q2*.5);}
 void main(){vec3 ro=cameraPosition-vec3(tor.x,Hh(tor.xy)-2.,tor.y);vec3 rd=normalize(vW-cameraPosition);
  float A0=dot(rd.xz,rd.xz);float tc=max(0.,-dot(ro.xz,rd.xz)/max(A0,1e-4));float hc=clamp(ro.y+rd.y*tc,0.,205.);vec2 ax0=axe(hc);float jup=tor.w*(2.2+3.0*exp(-hc*.024))*smoothstep(tor.w*4.6,tor.w*3.2,hc);float B=max(ray(hc)*1.32+4.+abs(rd.y)*tor.w*3.,jup);float A=dot(rd.xz,rd.xz),b=dot(ro.xz-ax0,rd.xz),c=dot(ro.xz-ax0,ro.xz-ax0)-B*B;float D=b*b-A*c;if(D<0.)discard;D=sqrt(D);float t0=max(0.,(-b-D)/A),t1=(-b+D)/A;
  if(rd.y>1e-4){t0=max(t0,-ro.y/rd.y);t1=min(t1,(212.-ro.y)/rd.y);}else if(rd.y<-1e-4){t1=min(t1,-ro.y/rd.y);t0=max(t0,(212.-ro.y)/rd.y);}
  if(t1<=t0||t1<0.)discard;
  float dt=(t1-t0)/float(${s});float j=fract(sin(dot(gl_FragCoord.xy+fract(t)*61.,vec2(12.9898,78.233)))*43758.5453);float tt=t0+dt*j;vec3 col=vec3(0.);float al=0.;
  for(int i=0;i<${s};i++){vec3 p=ro+rd*tt;vec4 q=dens3(p);if(q.x+q.y>.004){vec2 cc=p.xz-axe(p.y);vec2 nr=cc/(length(cc)+.01);float nd=dot(nr,normalize(sun.xz));
    float li=smoothstep(-.75,1.,nd+(q.z-.5)*1.5);float k=p.y/200.;
    vec3 fu=mix(vec3(.045,.033,.027),vec3(.34,.235,.150),li*li);fu=mix(fu,fu*vec3(1.05,.80,.62),smoothstep(90.,0.,p.y)*.6);fu=mix(fu,vec3(.085,.068,.062)*(.7+li),smoothstep(.55,1.05,k));fu*=.30+1.25*q.z*q.z*1.3;
    float ls=smoothstep(-1.,1.,nd*.8+(q.w-.45)*2.2);vec3 po=mix(vec3(.12,.064,.032),vec3(.50,.275,.130),ls)*(.55+.45*smoothstep(0.,40.,p.y));
    float de=q.x*.16+q.y*.040;vec3 cx=(fu*q.x*.16+po*q.y*.040)/max(de,1e-5);cx+=eclair.w*vec3(.25,.28,.38);float a=1.-exp(-de*dt*min(1.,30./tor.w+.35));col+=(1.-al)*a*cx;al+=(1.-al)*a;if(al>.985)break;}
   tt+=dt;}
  float dist=length(ro.xz);float f=1.-exp(-dist*dens*.26);vec3 hz=horizon(rd);col=mix(col,hz*al,f);float op=opa;al*=op*(1.-.25*f);gl_FragColor=vec4(col*op,al);}`,blending:Lo,blendSrc:No,blendDst:Nr,premultipliedAlpha:!0}));r.frustumCulled=!1,r.renderOrder=20,i.add(r);let o=e>2?900:e>1?600:260,a=new zi,c=new _t(1,1,1);a.index=c.index;for(let d in c.attributes)a.setAttribute(d,c.attributes[d]);let l=new Float32Array(o*4),u=new Float32Array(o*4);for(let d=0;d<o;d++){l[d*4]=Math.random(),l[d*4+1]=Math.random()**1.7,l[d*4+2]=Math.random()*6.283,l[d*4+3]=Math.random();let p=Math.random();u[d*4]=.12+.3*Math.random(),u[d*4+1]=.05+.08*Math.random(),u[d*4+2]=p<.12?1.6+Math.random()*1.6:.7+2.4*Math.random(),p<.12&&(u[d*4]=1.2+Math.random()),u[d*4+3]=Math.random()}a.setAttribute("ia",new Rn(l,4)),a.setAttribute("ib",new Rn(u,4));let h=new gt(a,ft(new Si({map:t}),{k:"deb",u:{force:n.force,opa:n.opa},vp:"attribute vec4 ia,ib;uniform float force,opa;varying float vR;mat3 rot(vec3 a,float g){float c=cos(g),s=sin(g),o=1.-c;return mat3(c+a.x*a.x*o,a.y*a.x*o+a.z*s,a.z*a.x*o-a.y*s,a.x*a.y*o-a.z*s,c+a.y*a.y*o,a.z*a.y*o+a.x*s,a.x*a.z*o+a.y*s,a.y*a.z*o-a.x*s,c+a.z*a.z*o);}",v:{"#include <beginnormal_vertex>":"float r_=tor.w*(1.0+3.1*sqrt(ia.x));float w_=force*26./(r_+6.)*(.7+.5*ia.w);float an_=ia.z+t*w_*.9;float h_=tor.w*4.6*ia.y*(.55+.45*sin(t*.5*(.4+ia.w)+ia.z*3.))+1.5+2.*sin(t+ia.z*9.);mat3 M_=rot(normalize(vec3(ia.x-.5,ia.y-.3,ia.w-.5)+.01),t*(2.+5.*ib.w)+ia.z);vec3 objectNormal=M_*normal;","#include <begin_vertex>":"vec3 transformed=M_*(position*ib.xyz*opa)+vec3(tor.x+cos(an_)*r_,Hh(tor.xy)+h_,tor.y+sin(an_)*r_);vR=ib.w;"},fp:"varying float vR;",f:{"#include <map_fragment>":"diffuseColor.rgb=texture2D(map,vMapUv).rgb*mix(vec3(.75,.62,.5),vec3(1.05,.42,.30),step(.6,vR));"}}));h.frustumCulled=!1,i.add(h);let f=new k;return{m:r,deb:h,u:n,maj(d){let p=Ue.tor.value;f.set(d.position.x-p.x,0,d.position.z-p.y);let M=f.length();if(r.position.set(p.x-10,120,p.y+6),r.scale.set(qM(p.w,M),260,1),r.rotation.set(0,Math.atan2(f.x,f.z),0),M<p.w*4){let v=new k;d.getWorldDirection(v),r.position.copy(d.position).addScaledVector(v,12),r.scale.set(80,80,1),r.quaternion.copy(d.quaternion)}}}}var qM=(i,e)=>Math.max(420,i*14+160);function ni(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new vt;c.morphTargetsRelative=a;let l=0;for(let u=0;u<i.length;++u){let h=i[u],f=0,d=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in h.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(h.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in h.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(h.morphAttributes[p]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=h.index.count;else if(h.attributes.position!==void 0)p=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,u),l+=p}}if(t){let u=0,h=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let p=0;p<d.count;++p)h.push(d.getX(p)+u);u+=i[f].attributes.position.count}c.setIndex(h)}for(let u in r){let h=y0(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let f=0;f<h;++f){let d=[];for(let M=0;M<o[u].length;++M)d.push(o[u][M][f]);let p=y0(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(p)}}}return c}function y0(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){let u=i[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let h=u.isInterleavedBufferAttribute?Xn:u.gpuType;if(s===-1&&(s=h),s!==h)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let o=new e(r),a=new Xt(o,t,n),c=0;for(let l=0;l<i.length;++l){let u=i[l];if(u.isInterleavedBufferAttribute){let h=c/t;for(let f=0,d=u.count;f<d;f++)for(let p=0;p<t;p++){let M=u.getComponent(f,p);a.setComponent(f+h,p,M)}}else o.set(u.array,c);c+=u.count*t}return s!==void 0&&(a.gpuType=s),a}var S0=new Float64Array(1),M0=new Int32Array(S0.buffer);function E0(i,e=1e-4){e=Math.max(e,Number.EPSILON);let t=i.getIndex(),n=Object.values(i.attributes),s=0;for(let S of n)s+=S.itemSize;let r=n.length>0?n[0].count:0,o=t?t.count:r,a=e*.5,c=Math.pow(10,Math.log10(1/e)),l=a*c,u=new Float64Array(r*s),h=0;for(let S of n){let m=S.itemSize;for(let b=0;b<r;b++)for(let R=0;R<m;R++){let C=Math.trunc(S.getComponent(b,R)*c+l)+0;u[b*s+h+R]=C===C?C:.5}h+=m}let f=1;for(;f<r*2;)f<<=1;let d=f-1,p=new Uint32Array(f).fill(4294967295),M=new Uint32Array(r).fill(4294967295),v=new Uint32Array(r),g=new Uint32Array(o),_=0;for(let S=0;S<o;S++){let m=t?t.getX(S):S,b=M[m];if(b===4294967295){let R=m*s,C=-2128831035;for(let G=0;G<s;G++)S0[0]=u[R+G],C^=M0[0]^M0[1],C=Math.imul(C,2654435761),C^=C>>>16;C=Math.imul(C,2246822507),C^=C>>>13,C=Math.imul(C,3266489909),C^=C>>>16;let N=C&d;for(;;){let G=p[N];if(G===4294967295){v[_]=m,b=_++,p[N]=m;break}let H=G*s,V=!0;for(let I=0;I<s;I++)if(u[H+I]!==u[R+I]){V=!1;break}if(V){b=M[G];break}N=N+1&d}M[m]=b}g[S]=b}let E=v.subarray(0,_),x=new Map,T=i.clone();for(let S in i.attributes)T.setAttribute(S,b0(i.attributes[S],E,x));for(let S in i.morphAttributes)T.morphAttributes[S]=i.morphAttributes[S].map(m=>b0(m,E,x));return T.setIndex(_>65535?new Mr(g.buffer,1):new yr(g,1)),T}function Vf(i,e){if(e===ff)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===zo||e===ec){let t=i.getIndex();if(t===null){let r=[],o=i.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)r.push(a);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===zo)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function b0(i,e,t=new Map){let n=i.isInterleavedBufferAttribute,s=n?i.data:i,r=n?s.stride:i.itemSize,o=n?t.get(s):void 0;if(o===void 0){let c=new s.array.constructor(e.length*r);for(let l=0;l<e.length;l++)for(let u=0;u<r;u++)c[l*r+u]=s.array[e[l]*r+u];o=n?new s.constructor(c,r,s.meshPerAttribute):new i.constructor(c,i.itemSize,i.normalized,i.meshPerAttribute),o.setUsage(s.usage),n&&t.set(s,o)}let a=n?new i.constructor(o,i.itemSize,i.offset,i.normalized):o;return a.name=i.name,n||(a.gpuType=i.gpuType),a}function T0(i){let e=new Map,t=new Map,n=i.clone();return w0(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function w0(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)w0(i.children[n],e.children[n],t)}var ac=class extends ji{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new jf(t)}),this.register(function(t){return new $f(t)}),this.register(function(t){return new Jf(t)}),this.register(function(t){return new ad(t)}),this.register(function(t){return new cd(t)}),this.register(function(t){return new ld(t)}),this.register(function(t){return new ed(t)}),this.register(function(t){return new td(t)}),this.register(function(t){return new nd(t)}),this.register(function(t){return new id(t)}),this.register(function(t){return new Kf(t)}),this.register(function(t){return new sd(t)}),this.register(function(t){return new Qf(t)}),this.register(function(t){return new od(t)}),this.register(function(t){return new rd(t)}),this.register(function(t){return new Yf(t)}),this.register(function(t){return new Nu(t,At.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Nu(t,At.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new ud(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=Cs.extractUrlBase(e);o=Cs.resolveURL(l,this.path)}else o=Cs.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Ao(this.manager);c.setPriority(this.priority),c.setCache(this.cache),c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===P0){try{o[At.KHR_BINARY_GLTF]=new hd(e)}catch(h){s&&s(h);return}r=JSON.parse(o[At.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new vd(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],f=r.extensionsRequired||[];switch(h){case At.KHR_MATERIALS_UNLIT:o[h]=new Zf;break;case At.KHR_DRACO_MESH_COMPRESSION:o[h]=new fd(r,this.dracoLoader);break;case At.KHR_TEXTURE_TRANSFORM:o[h]=new dd;break;case At.KHR_MESH_QUANTIZATION:o[h]=new pd;break;default:f.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function XM(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function ln(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var At={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Yf=class{constructor(e){this.parser=e,this.name=At.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,u=new De(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],$n);let h=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Zs(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Cr(u),l.distance=h;break;case"spot":l=new Rr(u),l.distance=h,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),ns(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},Zf=class{constructor(){this.name=At.KHR_MATERIALS_UNLIT}getMaterialType(){return ui}extendParams(e,t,n){let s=[];e.color=new De(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],$n),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Bt))}return Promise.all(s)}},Kf=class{constructor(e){this.parser=e,this.name=At.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=ln(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},jf=class{constructor(e){this.parser=e,this.name=At.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return ln(this.parser,e,this.name)!==null?ei:null}extendMaterialParams(e,t){let n=ln(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new xe(r,r)}return Promise.all(s)}},$f=class{constructor(e){this.parser=e,this.name=At.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return ln(this.parser,e,this.name)!==null?ei:null}extendMaterialParams(e,t){let n=ln(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},Jf=class{constructor(e){this.parser=e,this.name=At.KHR_MATERIALS_DISPERSION}getMaterialType(e){return ln(this.parser,e,this.name)!==null?ei:null}extendMaterialParams(e,t){let n=ln(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Qf=class{constructor(e){this.parser=e,this.name=At.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return ln(this.parser,e,this.name)!==null?ei:null}extendMaterialParams(e,t){let n=ln(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},ed=class{constructor(e){this.parser=e,this.name=At.KHR_MATERIALS_SHEEN}getMaterialType(e){return ln(this.parser,e,this.name)!==null?ei:null}extendMaterialParams(e,t){let n=ln(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new De(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],$n)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Bt)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},td=class{constructor(e){this.parser=e,this.name=At.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return ln(this.parser,e,this.name)!==null?ei:null}extendMaterialParams(e,t){let n=ln(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},nd=class{constructor(e){this.parser=e,this.name=At.KHR_MATERIALS_VOLUME}getMaterialType(e){return ln(this.parser,e,this.name)!==null?ei:null}extendMaterialParams(e,t){let n=ln(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new De().setRGB(r[0],r[1],r[2],$n),Promise.all(s)}},id=class{constructor(e){this.parser=e,this.name=At.KHR_MATERIALS_IOR}getMaterialType(e){return ln(this.parser,e,this.name)!==null?ei:null}extendMaterialParams(e,t){let n=ln(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},sd=class{constructor(e){this.parser=e,this.name=At.KHR_MATERIALS_SPECULAR}getMaterialType(e){return ln(this.parser,e,this.name)!==null?ei:null}extendMaterialParams(e,t){let n=ln(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new De().setRGB(r[0],r[1],r[2],$n),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Bt)),Promise.all(s)}},rd=class{constructor(e){this.parser=e,this.name=At.EXT_MATERIALS_BUMP}getMaterialType(e){return ln(this.parser,e,this.name)!==null?ei:null}extendMaterialParams(e,t){let n=ln(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},od=class{constructor(e){this.parser=e,this.name=At.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return ln(this.parser,e,this.name)!==null?ei:null}extendMaterialParams(e,t){let n=ln(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},ad=class{constructor(e){this.parser=e,this.name=At.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},cd=class{constructor(e){this.parser=e,this.name=At.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},ld=class{constructor(e){this.parser=e,this.name=At.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},Nu=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=s.byteOffset||0,l=s.byteLength||0,u=s.count,h=s.byteStride,f=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,f,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(d),u,h,f,s.mode,s.filter),d})})}else return null}},ud=class{constructor(e){this.name=At.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==Ai.TRIANGLES&&l.mode!==Ai.TRIANGLE_STRIP&&l.mode!==Ai.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(u=>(c[l]=u,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let u=l.pop(),h=u.isGroup?u.children:[u],f=l[0].count,d=[];for(let p of h){let M=new rt,v=new k,g=new en,_=new k(1,1,1),E=new Qn(p.geometry,p.material,f);for(let T=0;T<f;T++)c.TRANSLATION&&v.fromBufferAttribute(c.TRANSLATION,T),c.ROTATION&&g.fromBufferAttribute(c.ROTATION,T),c.SCALE&&_.fromBufferAttribute(c.SCALE,T),E.setMatrixAt(T,M.compose(v,g,_));let x=null;for(let T in c)if(T==="_COLOR_0"){let S=c[T];E.instanceColor=new Rn(S.array,S.itemSize,S.normalized)}else if(T!=="TRANSLATION"&&T!=="ROTATION"&&T!=="SCALE"){if(x===null){let m=E.geometry;x=new vt,x.name=m.name;for(let b in m.attributes)x.setAttribute(b,m.attributes[b]);for(let b in m.morphAttributes)x.morphAttributes[b]=m.morphAttributes[b];m.index!==null&&x.setIndex(m.index),x.morphTargetsRelative=m.morphTargetsRelative;for(let b of m.groups)x.addGroup(b.start,b.count,b.materialIndex);m.boundingBox!==null&&(x.boundingBox=m.boundingBox.clone()),m.boundingSphere!==null&&(x.boundingSphere=m.boundingSphere.clone()),x.drawRange.start=m.drawRange.start,x.drawRange.count=m.drawRange.count,x.userData=Object.assign({},m.userData),E.geometry=x}let S=c[T];x.setAttribute(T,new Rn(S.array,S.itemSize,S.normalized))}$t.prototype.copy.call(E,p),this.parser.assignFinalMaterial(E),d.push(E)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}},P0="glTF",oc=12,A0={JSON:1313821514,BIN:5130562},hd=class{constructor(e){this.name=At.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,oc),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==P0)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-oc,r=new DataView(e,oc),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===A0.JSON){let l=new Uint8Array(e,oc+o,a);this.content=n.decode(l)}else if(c===A0.BIN){let l=oc+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},fd=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=At.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let u in o){let h=gd[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=gd[u]||u.toLowerCase();if(o[u]!==void 0){let f=n.accessors[e.attributes[u]],d=Go[f.componentType];l[h]=d.name,c[h]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,f){s.decodeDracoFile(u,function(d){for(let p in d.attributes){let M=d.attributes[p],v=c[p];v!==void 0&&(M.normalized=v)}h(d)},a,l,$n,f)})})}},dd=class{constructor(){this.name=At.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},pd=class{constructor(){this.name=At.KHR_MESH_QUANTIZATION}},Du=class extends Ki{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,u=s-t,h=(n-t)/u,f=h*h,d=f*h,p=e*l,M=p-l,v=-2*d+3*f,g=d-f,_=1-v,E=g-f+h;for(let x=0;x!==a;x++){let T=o[M+x+a],S=o[M+x+c]*u,m=o[p+x+a],b=o[p+x]*u;r[x]=_*T+E*S+v*m+g*b}return r}},YM=new en,md=class extends Du{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return YM.fromArray(r).normalize().toArray(r),r}},Ai={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Go={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},R0={9728:Yt,9729:mn,9984:Do,9985:Bl,9986:Ya,9987:Ji},C0={33071:yi,33648:ho,10497:ii},Wf={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},gd={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Js={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},ZM={CUBICSPLINE:void 0,LINEAR:xr,STEP:gr},qf={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function KM(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new xt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:$i})),i.DefaultMaterial}function zr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function ns(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function jM(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,u=e.length;l<u;l++){let h=e[l];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],c=[];for(let l=0,u=e.length;l<u;l++){let h=e[l];if(n){let f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;o.push(f)}if(s){let f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;a.push(f)}if(r){let f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;c.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let u=l[0],h=l[1],f=l[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=h),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function $M(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function JM(i){let e,t=i.extensions&&i.extensions[At.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Xf(t.attributes):e=i.indices+":"+Xf(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Xf(i.targets[n]);return e}function Xf(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function xd(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function QM(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var eb=new rt,vd=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new XM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?(this.textureLoader=new As(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Wa(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ao(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return zr(r,a,s),ns(a,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,u]of o.children.entries())r(u,a.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[At.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(Cs.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=Wf[s.type],a=Go[s.componentType],c=s.normalized===!0,l=new a(s.count*o);return Promise.resolve(new Xt(l,o,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=Wf[s.type],l=Go[s.componentType],u=l.BYTES_PER_ELEMENT,h=u*c,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0,M,v;if(d&&d!==h){let g=Math.floor(f/d),_="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+g+":"+s.count,E=t.cache.get(_);E||(M=new l(a,g*d,s.count*d/u),E=new br(M,d/u),t.cache.add(_,E)),v=new Vs(E,c,f%d/u,p)}else a===null?M=new l(s.count*c):M=new l(a,f,s.count*c),v=new Xt(M,c,p);if(s.sparse!==void 0){let g=Wf.SCALAR,_=Go[s.sparse.indices.componentType],E=s.sparse.indices.byteOffset||0,x=s.sparse.values.byteOffset||0,T=new _(o[1],E,s.sparse.count*g),S=new l(o[2],x,s.sparse.count*c);a!==null&&(v=new Xt(v.array.slice(),v.itemSize,v.normalized)),v.normalized=!1;for(let m=0,b=T.length;m<b;m++){let R=T[m];if(v.setX(R,S[m*c]),c>=2&&v.setY(R,S[m*c+1]),c>=3&&v.setZ(R,S[m*c+2]),c>=4&&v.setW(R,S[m*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}v.normalized=p}return v})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return u.magFilter=R0[f.magFilter]||mn,u.minFilter=R0[f.minFilter]||Ji,u.wrapS=C0[f.wrapS]||ii,u.wrapT=C0[f.wrapT]||ii,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Yt&&u.minFilter!==mn,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());let o=s.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1,u;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)u=n.getDependency("bufferView",o.bufferView).then(function(f){return new Promise(function(d,p){t.parse(f,d,p)})});else{if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(f){l=!0;let d=new Blob([f],{type:o.mimeType});return c=a.createObjectURL(d),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(c).then(function(f){return new Promise(function(d,p){let M=d;t.isImageBitmapLoader===!0&&(M=function(v){let g=new An(v);g.needsUpdate=!0,d(g)}),t.load(Cs.resolveURL(f,r.path),M,void 0,p)})})}let h=u.then(function(f){return l===!0&&a.revokeObjectURL(c),ns(f,o),f.userData.mimeType=o.mimeType||QM(o.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),f});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[At.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[At.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[At.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new bo,Wn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new _s,Wn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return xt}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},c=r.extensions||{},l=[];if(c[At.KHR_MATERIALS_UNLIT]){let h=s[At.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),l.push(h.extendParams(a,r,t))}else{let h=r.pbrMetallicRoughness||{};if(a.color=new De(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let f=h.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],$n),a.opacity=f[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",h.baseColorTexture,Bt)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=kt);let u=r.alphaMode||qf.OPAQUE;if(u===qf.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===qf.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==ui&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new xe(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==ui&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==ui){let h=r.emissiveFactor;a.emissive=new De().setRGB(h[0],h[1],h[2],$n)}return r.emissiveTexture!==void 0&&o!==ui&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Bt)),Promise.all(l).then(function(){let h=new o(a);return r.name&&(h.name=r.name),ns(h,r),t.associations.set(h,{materials:e}),r.extensions&&zr(s,h,r),h})}createUniqueName(e){let t=Vt.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[At.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return I0(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],u=JM(l),h=s[u];if(h)o.push(h.promise);else{let f;l.extensions&&l.extensions[At.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=I0(new vt,l,t),l.mode===Ai.TRIANGLE_STRIP?f=f.then(d=>Vf(d,ec)):l.mode===Ai.TRIANGLE_FAN&&(f=f.then(d=>Vf(d,zo))),s[u]={primitive:l,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let u=o[c].material===void 0?KM(this.cache):this.getDependency("material",o[c].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(async function(c){let l=c.slice(0,c.length-1),u=c[c.length-1],h=[];for(let d=0,p=u.length;d<p;d++){let M=u[d],v=o[d],g,_=l[d];if(v.mode===Ai.TRIANGLES||v.mode===Ai.TRIANGLE_STRIP||v.mode===Ai.TRIANGLE_FAN||v.mode===void 0){let E=r.isSkinnedMesh===!0,x=M.hasAttribute("skinIndex")&&M.hasAttribute("skinWeight");E&&x===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),g=E&&x?new Sa(M,_):new gt(M,_),g.isSkinnedMesh===!0&&g.normalizeSkinWeights()}else if(v.mode===Ai.LINES)g=new qs(M,_);else if(v.mode===Ai.LINE_STRIP)g=new Er(M,_);else if(v.mode===Ai.LINE_LOOP)g=new Ta(M,_);else if(v.mode===Ai.POINTS)g=new Tr(M,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+v.mode);Object.keys(g.geometry.morphAttributes).length>0&&$M(g,r),g.name=t.createUniqueName(r.name||"mesh_"+e),ns(g,r),v.extensions&&zr(s,g,v),t.assignFinalMaterial(g),h.push(g)}for(let d=0,p=h.length;d<p;d++)t.associations.set(h[d],{meshes:e,primitives:d});if(h.length===1)return r.extensions&&zr(s,h[0],r),h[0];let f=new Ct;r.extensions&&zr(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,p=h.length;d<p;d++)f.add(h[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new _n(Su.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Rs(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),ns(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],c=[];for(let l=0,u=o.length;l<u;l++){let h=o[l];if(h){a.push(h);let f=new rt;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Ea(a,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],c=[],l=[],u=[];for(let h=0,f=s.channels.length;h<f;h++){let d=s.channels[h],p=s.samplers[d.sampler],M=d.target,v=M.node,g=s.parameters!==void 0?s.parameters[p.input]:p.input,_=s.parameters!==void 0?s.parameters[p.output]:p.output;M.node!==void 0&&(o.push(this.getDependency("node",v)),a.push(this.getDependency("accessor",g)),c.push(this.getDependency("accessor",_)),l.push(p),u.push(M))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(h){let f=h[0],d=h[1],p=h[2],M=h[3],v=h[4],g=[];for(let E=0,x=f.length;E<x;E++){let T=f[E],S=d[E],m=p[E],b=M[E],R=v[E];if(T===void 0)continue;T.updateMatrix&&T.updateMatrix();let C=n._createAnimationTracks(T,S,m,b,R);if(C)for(let N=0;N<C.length;N++)g.push(C[N])}let _=new ka(r,void 0,g);return ns(_,s),_})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=s.weights.length;c<l;c++)a.morphTargetInfluences[c]=s.weights[c]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let l=0,u=a.length;l<u;l++)o.push(n.getDependency("node",a[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let u=l[0],h=l[1],f=l[2];f!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(f,eb)});for(let d=0,p=h.length;d<p;d++)u.add(h[d]);if(u.userData.pivot!==void 0&&h.length>0){let d=u.userData.pivot,p=h[0];u.pivot=new k().fromArray(d),u.position.x-=d[0],u.position.y-=d[1],u.position.z-=d[2],p.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let u;if(r.isBone===!0?u=new yo:l.length>1?u=new Ct:l.length===1?u=l[0]:u=new $t,u!==l[0])for(let h=0,f=l.length;h<f;h++)u.add(l[h]);if(r.name&&(u.userData.name=r.name,u.name=o),ns(u,r),r.extensions&&zr(n,u,r),r.matrix!==void 0){let h=new rt;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let h=s.associations.get(u);s.associations.set(u,{...h})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new Ct;n.name&&(r.name=s.createUniqueName(n.name)),ns(r,n),n.extensions&&zr(t,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(s.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let u=0,h=c.length;u<h;u++){let f=c[u];f.parent!==null?r.add(T0(f)):r.add(f)}let l=u=>{let h=new Map;for(let[f,d]of s.associations)(f instanceof Wn||f instanceof An)&&h.set(f,d);return u.traverse(f=>{let d=s.associations.get(f);d!=null&&h.set(f,d)}),h};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,c=[];function l(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}Js[r.path]===Js.weights?(l(e),e.isGroup&&e.children.forEach(l)):c.push(a);let u;switch(Js[r.path]){case Js.weights:u=Es;break;case Js.rotation:u=Ts;break;case Js.translation:case Js.scale:u=Ys;break;default:n.itemSize===1?u=Es:u=Ys;break}let h=s.interpolation!==void 0?ZM[s.interpolation]:xr,f=this._getArrayFromAccessor(n);for(let d=0,p=c.length;d<p;d++){let M=new u(c[d]+"."+Js[r.path],t.array,f,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(M),o.push(M)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=xd(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Ts?md:Du;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function tb(i,e,t){let n=e.attributes,s=new Jn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(s.set(new k(c[0],c[1],c[2]),new k(l[0],l[1],l[2])),a.normalized){let u=xd(Go[a.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new k,c=new k;for(let l=0,u=r.length;l<u;l++){let h=r[l];if(h.POSITION!==void 0){let f=t.json.accessors[h.POSITION],d=f.min,p=f.max;if(d!==void 0&&p!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(p[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(p[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(p[2]))),f.normalized){let M=xd(Go[f.componentType]);c.multiplyScalar(M)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new si;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function I0(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){i.setAttribute(a,c)})}for(let o in n){let a=gd[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return wt.workingColorSpace!==$n&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${wt.workingColorSpace}" not supported.`),ns(i,e),tb(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?jM(i,e.targets,t):i})}var is=(i,e,t)=>new k(i,e,t),Bn=(i=1,e=0)=>e+Math.random()*(i-e),Ri=(i,e)=>{let t=gn(i),n=Math.hypot(1,t);return[wi(i)+e/n,i-e*t/n]};async function L0(){let[i,e,t,n,s]=await Promise.all([new ac().loadAsync("tex/pickup.glb"),nn("pick_c.webp",1),nn("pick_g.webp"),nn("roue_c.webp",1),nn("roue_g.webp")]);for(let _ of[e,t,n,s])_.flipY=!1;let r=(_,E)=>ft(new xt({map:_,aoMap:E,roughnessMap:E,metalnessMap:E,roughness:1,metalness:1,envMapIntensity:.9}),{k:"std"}),o={value:new De(.075,.125,.075)},a=(_,E)=>ft(new xt({map:_,aoMap:E,roughnessMap:E,metalnessMap:E,roughness:1,metalness:1,envMapIntensity:.9}),{k:"peint",u:{peint:o},fp:"uniform vec3 peint;",f:{"#include <map_fragment>":"vec4 mp=texture2D(map,vMapUv);{vec3 q=mp.rgb;float v=(q.g-max(q.r,q.b))/(q.g+1e-4);float k=smoothstep(.04,.22,v);q=mix(q,peint*clamp(q.g/.125,.0,2.2),k);mp.rgb=q;}diffuseColor*=mp;"}}),c={atlas:a(e,t),atlasroue:r(n,s),_verre:ft(new xt({color:790546,roughness:.08,metalness:0,transparent:!0,opacity:.62,side:kt,envMapIntensity:2.2}),{k:"std"}),_phare:ft(new xt({color:16773840,emissive:16769704,emissiveIntensity:9}),{k:"std"}),_feu:ft(new xt({color:5900806,emissive:16718344,emissiveIntensity:1.6}),{k:"std"})},l={corps:{},roue:{}};i.scene.updateMatrixWorld(!0),i.scene.traverse(_=>{if(!_.isMesh)return;let E=_;for(;E&&!/^(corps|roue)/.test(E.name);)E=E.parent;let x=E.name.startsWith("roue")?"roue":"corps",T=_.material.name.split(".")[0];(l[x][T]=l[x][T]||[]).push(_.geometry)});let u=_=>{let E=new Ct;for(let x in l[_]){let T=l[_][x].map(m=>{for(let b in m.attributes)/^(position|normal|uv)$/.test(b)||m.deleteAttribute(b);return m}),S=new gt(T.length>1?ni(T):T[0],c[x]);S.castShadow=x[0]!=="_",S.receiveShadow=x[0]!=="_",E.add(S)}return E},h=new Ct,f=u("corps");h.add(f);let d=[];for(let[_,E,x]of[[.75,1.42,1],[-.75,1.42,1],[.78,-1.38,0],[-.78,-1.38,0]]){let T=new Ct,S=u("roue");T.position.set(_,.4,E),T.add(S),T.r=S,T.av=x,h.add(T),d.push(T)}let p=[f],M=[,["fourgon.glb","four"],["coupe.glb","coup"]],v=async _=>{let[E,x,T]=await Promise.all([new ac().loadAsync("tex/"+M[_][0]),nn(M[_][1]+"_c.webp",1),nn(M[_][1]+"_g.webp")]);x.flipY=T.flipY=!1;let S={...c,atlas:a(x,T)},m={};E.scene.updateMatrixWorld(!0),E.scene.traverse(R=>{if(!R.isMesh)return;let C=R;for(;C&&!/^(corps|roue)/.test(C.name);)C=C.parent;if(C.name.startsWith("roue"))return;let N=R.material.name.split(".")[0];(m[N]=m[N]||[]).push(R.geometry)});let b=new Ct;for(let R in m){for(let N of m[R])for(let G in N.attributes)/^(position|normal|uv)$/.test(G)||N.deleteAttribute(G);let C=new gt(m[R].length>1?ni(m[R]):m[R][0],S[R]);C.castShadow=C.receiveShadow=R[0]!=="_",b.add(C)}b.visible=!1,h.add(b),p[_]=b},g=0;return{G:h,corps:f,rs:d,mats:c,peint:o,CO:p,async choisir(_){g=_,p[_]||await v(_),g===_&&p.forEach((E,x)=>E.visible=x===_)},epave(){let _=new Ct,E=u("corps");E.traverse(x=>{x.isMesh&&x.material===c.atlas&&(x.material=r(e,t))}),_.add(E);for(let x of d){let T=u("roue");T.position.copy(x.position),_.add(T)}return _}}}var _d=(i=128,e=2)=>{let t=document.createElement("canvas");t.width=t.height=i;let n=t.getContext("2d"),s=n.createRadialGradient(i/2,i/2,0,i/2,i/2,i/2);for(let r=0;r<=8;r++)s.addColorStop(r/8,`rgba(255,255,255,${(1-r/8)**e})`);return n.fillStyle=s,n.fillRect(0,0,i,i),new hi(t)};function nb(){let e=document.createElement("canvas");e.width=e.height=256;let t=e.getContext("2d");for(let s=0;s<70;s++){let r=Math.random()*6.28,o=Math.random()**.7*70,a=18+Math.random()*34,c=256/2+Math.cos(r)*o,l=256/2+Math.sin(r)*o,u=t.createRadialGradient(c,l,0,c,l,a),h=150+Math.random()*105|0;u.addColorStop(0,`rgba(${h},${h},${h},.20)`),u.addColorStop(1,`rgba(${h},${h},${h},0)`),t.fillStyle=u,t.fillRect(0,0,256,256)}let n=new hi(e);return n.colorSpace=Bt,n}async function N0(i,e){let[t,n,s]=await Promise.all([nn("asphalte.jpg",1),nn("neige.jpg",1),nn("scorie.jpg",1)]),[r,o,a,c]=await Promise.all([nn("bois.jpg",1),nn("champ.jpg",1),nn("beton.jpg",1),nn("terre.jpg",1)]);c.repeat.set(9,4);let l=ft(new xt({map:r,roughness:.9}),{k:"std"}),u=ft(new xt({map:r,roughness:.9}),{k:"std"}),h=ft(new xt({color:4866618,roughness:.6,metalness:.6}),{k:"std"}),f=(D,Y,se=1)=>{let ue=new gt(D,Y);return ue.castShadow=!!se,ue.receiveShadow=!0,ue},d=16,p=42,M=[],v=ni([new Mn(.12,.17,9.6,9).translate(0,4.8,0),new _t(2.3,.13,.13).translate(0,8.9,0),new _t(1,.08,.08).rotateZ(.7).translate(-.42,8.5,.05),new _t(1,.08,.08).rotateZ(-.7).translate(.42,8.5,.05)]),g=ni([-1.05,0,1.05].map(D=>new Mn(.05,.075,.2,8).translate(D,9.06,0))),_=new Mn(.24,.24,.72,12).translate(.42,7.5,0);for(let D=0;D<d;D++){let Y=new Ct;Y.add(f(v,l),f(g,h,0)),D%4===1&&Y.add(f(_,h)),Y.i=-1,i.add(Y),M.push(Y)}let E=9,x=new vt,T=new Float32Array((d-1)*3*E*6);x.setAttribute("position",new Xt(T,3));let S=new qs(x,ft(new _s({color:920330}),{k:"std"}));S.frustumCulled=!1,i.add(S);let m=e>1?110:56,b=3.4,R=new Qn(new _t(.11,1.35,.1).translate(0,.62,0),l,m);R.castShadow=!0,R.frustumCulled=!1,i.add(R);let C=new vt,N=new Float32Array((m-1)*3*6);C.setAttribute("position",new Xt(N,3));let G=new qs(C,ft(new _s({color:2760987}),{k:"std"}));G.frustumCulled=!1,i.add(G);let H=D=>{let Y=Math.sin(D*127.1)*43758.5453;return Y-Math.floor(Y)},V=new rt,I=new en,U=new yn,z=is(1,1,1),L=is(),O=is(),W=null,ee=new Map,ie=[];{let D=(B,le,Q,he,Oe,ct,Ft=0,Pn=0,pn=0,Qt=0)=>ie.push({p:is(B,le,Q),s:is(he,Oe,ct),r:new yn(Ft,Pn,pn),t:Qt}),de=[[6.2,4.4],[4.960000000000001,6.9],[.12400000000000001,8.7]],ce=B=>{B=Math.abs(B);for(let le=0;le<2;le++){let[Q,he]=de[le],[Oe,ct]=de[le+1];if(B<=Q&&B>=Oe)return he+(ct-he)*(Q-B)/(Q-Oe)}return de[2][1]};for(let B of[1,-1]){for(let le=-6.2+.2;le<6.2;le+=.44){let Q=ce(le)-.12;B>0&&Math.abs(le)<1.75?Q>4&&D(le,(Q+3.7)/2,B*8.5,.4,Q-3.7,.05,0,0,Bn(.02,-.02),1):Math.random()>.06&&D(le,Q/2,B*8.5,.4,Q*(Math.random()<.1?.8:1),.05,0,0,Bn(.015,-.015),1)}for(let le=-8.5+.2;le<8.5;le+=.44)Math.random()>.07&&D(B*6.2,4.4/2,le,.05,4.4*(Math.random()<.08?.75:1),.4,Bn(.015,-.015),0,0,1);for(let le=0;le<2;le++){let[Q,he]=de[le],[Oe,ct]=de[le+1],Ft=Math.hypot(Q-Oe,ct-he),Pn=Math.atan2(ct-he,Q-Oe),pn=le?7:4;for(let Qt=0;Qt<pn;Qt++)for(let Zn=-8.5-.2;Zn<8.5+.2;Zn+=2.15){let Us=(Qt+.5)/pn;Math.random()>.1&&D(B*(Q+(Oe-Q)*Us),he+(ct-he)*Us+.08,Zn+1.05,Ft/pn*1.12,.05,2.12,0,0,-B*(Pn-.05),2)}}}for(let B=-8.5+.15;B<=8.5;B+=2.8)for(let le of[1,-1])D(le*(6.2-.2),4.4/2,B,.2,4.4,.2,0,0,0,0),D(le*6.2*.9,4.4+1.2,B,.16,2.75,.16,0,0,le*.46,0),D(le*6.2*.4,4.4+3.3,B,5,.16,.16,0,0,-le*.345,0);for(let B of[.4,4.4]){D(0,B,-8.5+.12,6.2*2,.18,.14,0,0,0,0);for(let le of[1,-1])D(le*(6.2-.12),B,0,.14,.18,8.5*2,0,0,0,0)}let we=8.5+.05;for(let B of[1,-1])D(B*3.9,4.4-.1,we,4.3,.2,.06,0,0,0,3),D(B*1.78,1.9,we,.2,3.8,.06,0,0,0,3),D(B*3.9,.15,we,4.3,.2,.06,0,0,0,3),D(B*3.9,2.1,we,.18,5.7,.05,0,0,.8,3),D(B*3.9,2.1,we,.18,5.7,.05,0,0,-.8,3);D(0,3.75,we,3.7,.2,.06,0,0,0,3),D(0,6.4,we,1.4,1.5,.05,0,0,0,4)}let Ae=2,K=[],ge=new _t(1,1,1);for(let D=0;D<Ae;D++){let Y=new Qn(ge,u,ie.length);Y.castShadow=Y.receiveShadow=!0,Y.frustumCulled=!1;let se=new De;ie.forEach((ue,de)=>{let ce=Bn(1.15,.75);ue.t===1?se.setRGB(1.15*ce,.36*ce,.27*ce):ue.t===2?se.setRGB(.62*ce,.54*ce,.48*ce):ue.t===3?se.setRGB(1.75*ce,1.6*ce,1.4*ce):ue.t===4?se.setRGB(.12,.1,.09):se.setRGB(.85*ce,.72*ce,.6*ce),ue.t===1&&Math.random()<.22&&se.setRGB(.95*ce,.72*ce,.58*ce),Y.setColorAt(de,se)}),i.add(Y),K.push({im:Y,etat:0,P:ie.map(ue=>({p:is(),v:is(),q:new en,w:is(),t:0,l:0})),z:-1e9,poser(ue,de,ce){let[we,B]=Ri(ue,de);this.x=we,this.z=B,this.d=de,this.etat=0;let le=On(we,B)-.05,Q=new rt().compose(is(we,le,B),new en().setFromEuler(new yn(0,ce,0)),z);ie.forEach((he,Oe)=>{V.compose(he.p,I.setFromEuler(he.r),he.s).premultiply(Q),Y.setMatrixAt(Oe,V);let ct=this.P[Oe];ct.p.copy(he.p).applyMatrix4(Q),ct.q.setFromEuler(he.r).premultiply(new en().setFromEuler(new yn(0,ce,0))),ct.l=0}),Y.instanceMatrix.needsUpdate=!0,Y.visible=!0,Ue.pads.value[D].set(we,B,13)},eclate(ue=1){if(this.etat)return;this.etat=1,this.age=0;let de=Ue.tor.value;ie.forEach((ce,we)=>{let B=this.P[we];B.t=(ce.t===2?Bn(1.1):ce.t===4?Bn(.8):Bn(2.4,.5))*(.7+.6*(1-ce.p.y/9)),ce.t===0&&(B.t+=1.2+Bn(1.2)),B.v.set(0,0,0),B.w.set(Bn(8,-8),Bn(8,-8),Bn(8,-8))})},maj(ue){if(this.etat!==1)return;this.age+=ue;let de=Ue.tor.value,ce=0;for(let we=0;we<ie.length;we++){let B=this.P[we],le=ie[we];if(this.age<B.t){ce++,B.t-this.age<.5&&le.t<4&&(L.copy(B.p),L.x+=Bn(.05,-.05),V.compose(L,B.q,le.s),Y.setMatrixAt(we,V));continue}let Q=de.x-B.p.x,he=de.y-B.p.z,Oe=Math.hypot(Q,he)+.1,ct=Q/Oe,Ft=he/Oe,Pn=Math.min(1,90/(Oe+30)),pn=B.p.y<90?1:0;B.v.x+=((-Ft*.75+ct*.85)*42*Pn-B.v.x)*ue*1.7,B.v.z+=((ct*.75+Ft*.85)*42*Pn-B.v.z)*ue*1.7,B.v.y+=((pn?16*Pn+Bn(9,-5):-4)-B.v.y)*ue*1.5,Oe<de.w*1.6&&(B.v.x-=ct*60*ue,B.v.z-=Ft*60*ue),B.p.addScaledVector(B.v,ue);let Qt=On(B.p.x,B.p.z);B.p.y<Qt+.1&&(B.p.y=Qt+.1,B.v.y=Math.abs(B.v.y)*.3);let Zn=B.w.length();I.setFromAxisAngle(L.copy(B.w).divideScalar(Zn+1e-6),Zn*ue),B.q.premultiply(I),ce++,V.compose(B.p,B.q,le.s),Y.setMatrixAt(we,V)}Y.instanceMatrix.needsUpdate=!0,this.age>16&&(this.etat=2,Y.visible=!1)}})}let Ce=ft(new xt({map:o,roughness:1,color:16769200}),{k:"std"}),Ge=new Mn(.85,.85,1.5,22).rotateZ(Math.PI/2),_e=ft(new xt({color:10491920,roughness:.45,metalness:.2,emissive:5900292,emissiveIntensity:.8}),{k:"std"}),Se=ft(new xt({color:9077112,roughness:.5,metalness:.7,side:kt}),{k:"std"}),et=ni([new _t(.52,.66,.24).translate(0,.33,0),new _t(.3,.05,.06).translate(-.05,.78,0),new _t(.05,.12,.06).translate(-.18,.72,0),new _t(.05,.12,.06).translate(.08,.72,0),new Mn(.05,.05,.16,8).rotateZ(-.6).translate(.22,.74,0)]),ze=ni([new Mn(.26,.36,6.4,10).rotateZ(Math.PI/2),new Mn(.08,.13,2.1,7).rotateX(.9).translate(1.3,.6,.6),new Mn(.07,.12,1.8,7).rotateX(-1).translate(-.6,.6,-.6),new Mn(.06,.1,1.7,7).rotateX(.3).translate(2.3,.8,.1)]),Ye=new bn(2.6,1.8,12,1);{let D=Ye.attributes.position;for(let Y=0;Y<D.count;Y++)D.setZ(Y,Math.sin(D.getX(Y)*9)*.05+D.getX(Y)**2*.06);Ye.computeVertexNormals()}let Ke=ft(new xt({map:t,roughness:.9}),{k:"std"}),ae=(D,Y,se=2)=>{let ue=new wo(D,se+2);ue.deleteAttribute("normal");let de=se>1?E0(ue.deleteAttribute("uv")):new wo(D,se),ce=de.attributes.position,we=(B,le,Q)=>Math.sin(B*2.3+1)*Math.sin(le*2.9+Q*1.7)+.5*Math.sin(B*5.1+Q*4.3)*Math.sin(le*5.7);for(let B=0;B<ce.count;B++){let le=1+Y*we(ce.getX(B)/D*1.6,ce.getY(B)/D*1.6,ce.getZ(B)/D*1.6);ce.setXYZ(B,ce.getX(B)*le,ce.getY(B)*le,ce.getZ(B)*le)}if(!de.attributes.uv){let B=[];for(let le=0;le<ce.count;le++)B.push(ce.getX(le)*.42+ce.getY(le)*.2,ce.getZ(le)*.42-ce.getY(le)*.3);de.setAttribute("uv",new nt(B,2))}return de.computeVertexNormals(),de},ye=ae(1,.2),Re=ft(new xt({map:s,color:16777215,roughness:.9,emissiveMap:s,emissive:new De(9,1.3,.12),emissiveIntensity:1}),{k:"std"}),ke=ae(.95,.24,1);ke.computeVertexNormals();let Pe=ft(new xt({map:a,roughness:.95}),{k:"std"}),at=ae(1.15,.1,3),Je=ft(new xt({map:n,roughness:.8}),{k:"std"}),pt=[11024159,2051962,4156234,11567162].map(D=>ft(new xt({color:D,roughness:.55,metalness:.35,map:a}),{k:"std"})),bt=(()=>{let D=[new _t(5.7,2.4,2.2)];for(let Y=0;Y<19;Y++)for(let se of[1,-1])D.push(new _t(.15,2.2,.07).translate(-2.6+Y*.29,0,se*1.13));for(let Y of[-2.85,2.85])for(let se of[-1.1,1.1])D.push(new _t(.14,2.5,.14).translate(Y,0,se));return ni(D)})(),It=(()=>{let se=[],ue=[];for(let we=0;we<=14;we++){let B=we/14*2-1,le=.92*Math.pow(1-Math.pow(Math.abs(B),2.6),.6)+.03;for(let Q=0;Q<=9;Q++){let he=Q/9*Math.PI;se.push(B*2.7,-Math.sin(he)*.72*(1-.35*B*B)+.25*B*B+.35,Math.cos(he)*le)}}for(let we=0;we<14;we++)for(let B=0;B<9;B++){let le=we*10+B;ue.push(le,le+1,le+9+1,le+9+1,le+1,le+9+2)}let de=new vt;de.setAttribute("position",new nt(se,3)),de.setAttribute("uv",new nt(se.flatMap((we,B)=>B%3===0?[se[B]*.4,se[B+2]*.5]:[]),2)),de.setIndex(ue),de.computeVertexNormals();let ce=we=>new _t(.3,.05,1.5).translate(we,.32,0);return ni([de,ce(-1),ce(.9)])})(),q=ft(new xt({map:r,color:10470614,roughness:.7,side:kt}),{k:"std"}),Kt=_d(128,2.2),j=new _t(1.2,1,1.2),Me={bombe:()=>{let D=new Ct;D.add(f(ye,Re));let Y=new Un(new Nn({map:Kt,color:new De(1.3,.3,.04),blending:qn,depthWrite:!1,fog:!1,transparent:!0}));return Y.scale.setScalar(6),D.add(Y),D},bloc:()=>f(ke,Pe),rocher:()=>f(at,Je),conteneur:()=>f(bt,pt[Math.floor(Bn(4))]),barque:()=>f(It,q),paille:()=>f(Ge,Ce),arbre:()=>f(ze,l),tole:()=>f(Ye,Se),jerry:()=>f(et,_e),caisse:()=>f(j,l)},te=new Ct;{let D=ft(new xt({color:16777215,roughness:.92,map:a}),{k:"std"}),Y=(Q,he,Oe,ct,Ft,Pn,pn=D)=>{let Qt=f(new _t(ct,Ft,Pn),pn);return Qt.position.set(Q,he,Oe),te.add(Qt),Qt};for(let Q of[1,-1]){Y(Q*4.6,2.6,6,1.2,5.6,14),Y(Q*8.2,2.2,.3,7,4.8,1.2);let he=Y(Q*7,1,-6,.7,3.4,13);he.rotation.y=Q*.28}Y(0,5.6,6,11,1.1,14),Y(0,6.2,-.4,12.5,1.5,.8),Y(0,2.5,13,9,5.4,.8,ft(new xt({color:1314829,roughness:1}),{k:"std"}));let se=new gt(new bs(1,28,14,0,6.283,0,1.57),ft(new xt({map:c,color:16777215,roughness:1}),{k:"std"}));se.scale.set(26,9.5,20),se.position.set(0,-.6,20),se.receiveShadow=!0,te.add(se);let ue=document.createElement("canvas");ue.width=512,ue.height=96;let de=ue.getContext("2d");de.fillStyle="#d8b23a",de.fillRect(0,0,512,96),de.fillStyle="#15120f",de.font='800 78px "Inter Tight",sans-serif',de.textAlign="center",de.textBaseline="middle",de.fillText("ABRI",256,52);for(let Q=0;Q<5;Q++)for(let he of[0,1]){de.beginPath();let Oe=he?486-Q*30:-4+Q*30;de.moveTo(Oe,96),de.lineTo(Oe+15,96),de.lineTo(Oe+35,0),de.lineTo(Oe+20,0),de.fill()}let ce=new hi(ue);ce.colorSpace=Bt;let we=new gt(new bn(6.2,1.15),ft(new xt({map:ce,emissiveMap:ce,emissive:16777215,emissiveIntensity:.8}),{k:"std"}));we.position.set(0,6.35,-1.08),we.rotation.y=Math.PI,te.add(we);let B=_d(128,2.2);for(let Q of[1,-1])for(let he of[1,6,11]){let Oe=new gt(new _t(.2,.2,.9),new ui({color:new De(9,5.6,2.4)}));Oe.position.set(Q*3.8,4.6,he),te.add(Oe)}for(let Q of[1,-1]){let he=new Un(new Nn({map:B,color:new De(1.6,.5,.15),blending:qn,depthWrite:!1,fog:!1}));he.position.set(Q*4.6,6.9,-1),he.scale.setScalar(4),te.add(he),te.gy=te.gy||[],te.gy.push(he)}let le=new Cr(16756832,120,30,2);le.position.set(0,4,5),te.add(le),te.visible=!1,i.add(te)}let Ve=nb(),Ne=e>1?54:26,Fe=[],F=[0,1,2].map(D=>new Nn({map:Ve,color:[10120517,8016435,12159578][D],transparent:!0,depthWrite:!1,fog:!1,opacity:.3,rotation:D*2})),A=[];for(let D=0;D<Ne;D++){let Y=new Un(F[D%3].clone());Y.visible=!1,Y.renderOrder=22,i.add(Y),A.push({s:Y,l:0,v:is()})}let Z=0,pe=(D,Y,se,ue,de=0,ce=0,we=0,B=1.4,le=.4)=>{let Q=A[Z++%Ne];Q.l=Q.d=B,Q.t=ue,Q.o=le,Q.v.set(de,ce,we),Q.s.position.set(D,Y,se),Ue.th.value?Q.s.material.color.copy(Ue.pouc.value).multiplyScalar(Bn(1.05,.72)):Q.s.material.color.setHex([10120517,8016435,12159578][Z%3]),Q.s.material.rotation=Bn(6.28),Q.s.visible=!0},fe=e>1?520:220,me=new zi,Te=new bn(1,1);me.index=Te.index;for(let D in Te.attributes)me.setAttribute(D,Te.attributes[D]);let re=new Float32Array(fe*4);for(let D=0;D<fe*4;D++)re[D]=Math.random();me.setAttribute("ia",new Rn(re,4));let oe=new gt(me,ft(new ui({color:16777215,transparent:!0,side:kt}),{k:"vol",vp:"attribute vec4 ia;varying float vA;varying float vR;",v:{"#include <begin_vertex>":`vec2 w_=ventAt(cam.xz);float S_=34.;float dq=1.;vec3 vi_=vec3(w_.x,0.,w_.y)*(13.+9.*ia.w);if(th>.5&&th<1.5)vi_=vec3(w_.x*7.,-24.,w_.y*7.);else if(th>1.5&&th<2.5)vi_=vec3(w_.x*3.,ia.w<.45?1.6:-1.5,w_.y*3.);else if(th>3.5)vi_=vec3(w_.x*(6.+4.*ia.w),-2.6-ia.w,w_.y*(6.+4.*ia.w));else if(th>2.5)vi_*=.25;
   vec3 p_=vec3(ia.x*S_,ia.y*11.,ia.z*S_)+vi_*t;p_.y+=sin(t*3.+ia.x*40.)*(th<.5||th>1.5?.7:0.);p_.x+=th>1.5?sin(t*1.3+ia.y*30.)*.8:0.;p_.xz=mod(p_.xz-cam.xz+S_*.5,S_)-S_*.5+cam.xz;p_.y=mod(p_.y,11.)+Hh(p_.xz);vec3 di=normalize(vec3(w_.x,.25*sin(t*5.+ia.w*30.),w_.y));if(th>.5&&th<1.5)di=normalize(vi_);vec3 up=normalize(cross(di,normalize(cameraPosition-p_)));float L_=(.10+.55*ia.w*ia.w)*(.6+.7*length(w_)),e_=.010+.022*ia.z;
   if(th>.5&&th<1.5){L_=.85;e_=.011;}else if(th>1.5){e_=th>3.5?.028+.05*ia.w*ia.w:th>2.5?.012+.03*ia.z:.02+.035*ia.z;L_=e_*1.1;}
   vec3 transformed=p_+di*position.x*L_+up*position.y*e_;vA=smoothstep(.8,3.,length(p_-cameraPosition))*smoothstep(17.,11.,length(p_-cameraPosition))*(th<.5?clamp(vent*.75,0.,1.):th<1.5?.30:th<2.5?.9:th<3.5?.5:.92);vR=ia.w;`},fp:"varying float vA;varying float vR;",f:{"#include <map_fragment>":"vec3 pc=mix(vec3(.75,.50,.24),vec3(.20,.13,.08),step(.55,fract(vR*7.)));if(th>.5)pc=th<1.5?vec3(.75,.82,.85):th<2.5?(vR<.45?vec3(4.5,1.2,.18)*(.6+.4*sin(t*9.+vR*90.)):vec3(.16,.14,.13)):th<3.5?vec3(.55,.48,.40):vec3(1.05,1.08,1.12);diffuseColor=vec4(pc,vA);"}}));oe.frustumCulled=!1,oe.renderOrder=23,i.add(oe);let Le=D=>{let Y=D===0;S.visible=R.visible=G.visible=Y;for(let se of M)se.visible=Y;for(let se of K)se.im.visible=Y&&se.im.visible,Y||(se.etat=2,se.z=-1e9);Y||(Ue.pads.value[0].z=Ue.pads.value[1].z=0),oe.material.side=kt,Ze.v=Y},Ze={v:!0};return{fumee:Ve,goud:Ke,theme:Le,bois:r,types:Me,granges:K,abri:te,nuage:pe,tombe:ee,lueur:_d,pots:M,ob:f,maj(D,Y,se){if(!Ze.v){for(let B of A){if(B.l<=0)continue;if(B.l-=D,B.l<=0){B.s.visible=!1;continue}let le=1-B.l/B.d;B.s.position.addScaledVector(B.v,D),B.s.scale.setScalar(B.t*(.5+1.6*le)),B.s.material.opacity=B.o*Math.min(1,le*6)*(1-le)}return}let ue=Math.floor((Y.z-d*p*.5)/p),de=Ue.tor.value;for(let B=0;B<d;B++){let le=ue+B,Q=M[(le%d+d)%d];if(Q.i!==le){Q.i=le;let[ct,Ft]=Ri(le*p+Bn(3,-3),7.4+H(le)*.8);Q.position.set(ct,On(ct,Ft)-.15,Ft),Q.ry=Math.atan(gn(Ft)),Q.tl=(H(le+9)-.5)*.12,Q.tb=(H(le+4)-.5)*.1,Q.ch=ee.get(le)||0}Math.hypot(Q.position.x-de.x,Q.position.z-de.y)<de.w*2.4&&!Q.ch&&(Q.ch=.01,ee.set(le,1.45)),Q.ch&&Q.ch<1.45&&(Q.ch=Math.min(1.45,Q.ch+D*(.4+Q.ch*2)));let Oe=.012*Math.sin(se*2.3+le)*Math.min(3,Ue.vent.value);Q.rotation.set(Q.tb+Oe,Q.ry,Q.tl-Q.ch,"YXZ"),Q.updateMatrixWorld()}let ce=0;for(let B=0;B<d-1;B++){let le=M[((ue+B)%d+d)%d],Q=M[((ue+B+1)%d+d)%d];for(let he of[-1.05,0,1.05]){L.set(he,9.12,0).applyMatrix4(le.matrixWorld),O.set(he,9.12,0).applyMatrix4(Q.matrixWorld);let Oe=le.ch||Q.ch,ct=Math.sin(se*3.1+B*1.7+he)*.35*Ue.vent.value,Ft=0,Pn=0,pn=0;for(let Qt=0;Qt<=E;Qt++){let Zn=Qt/E,Us=4*Zn*(1-Zn),Gi=L.x+(O.x-L.x)*Zn-Us*(.4+ct),Wr=L.y+(O.y-L.y)*Zn-Us*(Oe?3.2:1.15+he*.15),Jo=L.z+(O.z-L.z)*Zn;Qt&&(T[ce++]=Ft,T[ce++]=Pn,T[ce++]=pn,T[ce++]=Gi,T[ce++]=Wr,T[ce++]=Jo),Ft=Gi,Pn=Wr,pn=Jo}}}x.attributes.position.needsUpdate=!0;let we=Math.floor((Y.z-m*b*.5)/b);if(we!==W){W=we;let B=0,le=[];for(let Q=0;Q<m;Q++){let he=we+Q,[Oe,ct]=Ri(he*b,-5.6+(H(he)-.5)*.3),Ft=On(Oe,ct)+.1,Pn=0;for(let Qt of Ue.pads.value)Qt.z&&Math.hypot(Oe-Qt.x,ct-Qt.y)<Qt.z*.8&&(Pn=1);let pn=Pn||H(he+77)<.05?0:1;V.compose(L.set(Oe,Ft,ct),I.setFromEuler(U.set((H(he+3)-.5)*.24,H(he)*3,(H(he+5)-.5)*.3)),O.set(pn,pn*(.85+.3*H(he+8)),pn)),R.setMatrixAt(Q,V),le.push([Oe,Ft,ct,pn])}for(let Q=0;Q<m-1;Q++){let he=le[Q],Oe=le[Q+1];for(let ct of[.42,.78,1.12]){let Ft=he[3]&&Oe[3]?ct:-2;N[B++]=he[0],N[B++]=he[1]+Ft,N[B++]=he[2],N[B++]=Oe[0],N[B++]=Oe[1]+Ft+(H(Q+we)-.5)*.1,N[B++]=Oe[2]}}C.attributes.position.needsUpdate=!0,R.instanceMatrix.needsUpdate=!0}for(let B of K)B.maj(D);for(let B of A){if(B.l<=0)continue;if(B.l-=D,B.l<=0){B.s.visible=!1;continue}let le=1-B.l/B.d;B.s.position.addScaledVector(B.v,D),B.s.scale.setScalar(B.t*(.5+1.6*le)),B.s.material.opacity=B.o*Math.min(1,le*6)*(1-le)}}}}var Jt=(i=0,e=0,t=0)=>new k(i,e,t),di=(i=1,e=0)=>e+Math.random()*(i-e),sn=i=>{let e=Math.sin(i*127.1+3.7)*43758.5453;return e-Math.floor(e)},D0=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),dt=(i,e,t)=>new De(i,e,t),Md=[{hzA:dt(.3,.215,.15),hzB:dt(1.05,.8,.47),hzC:dt(.5,.29,.155),nuA:dt(.056,.043,.036),nuB:dt(.195,.145,.112),nuC:dt(.46,.345,.25),pouc:dt(.42,.255,.14),mt:[1,.17,0,0],sol:16761466,si:4.6,sun:[.8,.36,.3],hs:10126712,hg:5913634,hi:1.05,vegA:dt(1,1,1),veg:[0,1],env:.75,ex:1,route:["terre","terre"],champ:"champ",rough:.95,vol:[0,0]},{hzA:dt(.27,.32,.34),hzB:dt(.6,.66,.64),hzC:dt(.4,.46,.46),nuA:dt(.04,.05,.057),nuB:dt(.145,.17,.185),nuC:dt(.4,.44,.44),pouc:dt(.5,.56,.56),mt:[0,.02,1,0],sol:15134694,si:3,sun:[.62,.46,.42],hs:10926786,hg:5920330,hi:1.35,vegA:dt(.5,.66,.62),veg:[.55,.72],env:1,ex:1.05,route:["asphalte","asphalte"],champ:"sable",rough:.8,vol:[1,.62]},{hzA:dt(.085,.058,.05),hzB:dt(.3,.135,.075),hzC:dt(.27,.105,.055),nuA:dt(.017,.015,.016),nuB:dt(.072,.056,.053),nuC:dt(.19,.105,.075),pouc:dt(.17,.125,.11),mt:[.8,.14,0,0],sol:16760212,si:3.4,sun:[.6,.42,.62],hs:8153704,hg:2891804,hi:2,vegA:dt(.16,.13,.12),veg:[.72,.62],env:.8,ex:1.35,route:["scorie","scorie"],champ:"scorie",rough:.92,vol:[2,.32]},{hzA:dt(.4,.345,.29),hzB:dt(1,.8,.56),hzC:dt(.5,.43,.35),nuA:dt(.17,.15,.14),nuB:dt(.36,.32,.29),nuC:dt(.66,.57,.48),pouc:dt(.5,.43,.34),mt:[0,.02,1,0],sol:16766624,si:4.6,sun:[.74,.52,-.2],hs:11050128,hg:5917760,hi:1.15,vegA:dt(.55,.6,.42),veg:[.9,.5],env:.8,ex:.95,route:["asphalte","asphalte"],champ:"beton2",rough:.88,vol:[3,.45]},{hzA:dt(.44,.52,.63),hzB:dt(.98,.93,.86),hzC:dt(.7,.76,.85),nuA:dt(.17,.215,.29),nuB:dt(.38,.45,.56),nuC:dt(.8,.8,.82),pouc:dt(.8,.85,.92),mt:[.9,.1,0,1],sol:16769720,si:3.7,sun:[.8,.4,.24],hs:11979752,hg:9346482,hi:1.25,vegA:dt(1,1,1),veg:[2,0],env:.7,ex:.9,route:["neige","neige"],champ:"neige",rough:.75,vol:[4,.75]}];function ib(i,e,t){let n={...Ue,volu:{value:t},lit:{value:dt(1,1,1)},omb:{value:dt(.3,.3,.3)},feu:{value:dt(0,0,0)},haut:{value:60},cr:{value:1}},s=e>2?46:e>1?34:20,r=new gt(new bn(1,1),new tn({transparent:!0,depthWrite:!1,side:kt,uniforms:n,vertexShader:"varying vec3 vW;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:Hi+`varying vec3 vW;uniform vec3 sun,lit,omb,feu;uniform float haut,cr;
 uniform highp sampler3D volu;
 float vol3(float a,float y,float w){vec3 p=vec3(a,y+t*3.2*cr,w+t*2.0*cr);float r=texture(volu,p*.0068).r*.52+texture(volu,p.yzx*.0193+vec3(0.,t*.035*cr,0.)).r*.31;r+=texture(volu,p.zxy*.055+vec3(0.,0.,t*.10*cr)).r*.17;return r;}
 float surf(vec3 p,out float n){float w=-dF(p.xz);float a=dot(p.xz,vec2(front.y,-front.x));float y=max(0.,p.y-Hh(p.xz));n=vol3(a,y,w);float ha=haut*(.55+.75*textureLod(bruit,vec2(a*.0021,t*.004),0.).r);float k=y/ha;float dos=k*k*26.+pow(k,5.)*90.-7.*exp(-pow((y-ha*.16)/(ha*.14),2.));return w-dos+(n-.5)*52.;}
 void main(){vec3 ro=cameraPosition,rd=normalize(vW-ro);float cn=dot(rd.xz,front.xy);float t0=length(vW-ro);if(dF(ro.xz)<13.)t0=.5;float tt=t0;vec3 col=vec3(0.);float al=0.;float j=fract(sin(dot(gl_FragCoord.xy+fract(t)*61.,vec2(12.9898,78.233)))*43758.5453);float n,n2;
  for(int i=0;i<${s};i++){vec3 p=ro+rd*(tt+j*1.2);if(p.y>haut*1.9||tt>t0+700.)break;float d=surf(p,n);if(d<0.){tt+=max(1.6,-d*.62);continue;}
   float de=smoothstep(0.,9.,d);surf(p+sun*6.,n2);float li=clamp(.5+(n-n2)*4.2+dot(sun,vec3(front.x,.35,front.y))*.18,0.,1.);float cav=smoothstep(.30,.72,n);float y=p.y-Hh(p.xz);
   vec3 c=mix(omb,lit,li*(.35+.65*cav))*(.62+.38*smoothstep(0.,haut*.7,y));c+=feu*pow(1.-cav,2.)*smoothstep(haut*.34,0.,y)*(.6+.4*sin(t*3.+n*30.));c+=eclair.w*vec3(.25);
   float a=1.-exp(-de*.34);float f=1.-exp(-tt*dens*.30);c=mix(c,horizon(rd),f);col+=(1.-al)*a*c;al+=(1.-al)*a;if(al>.985)break;tt+=2.6;}
  if(al<.004)discard;gl_FragColor=vec4(col,al);}`,blending:Lo,blendSrc:No,blendDst:Nr,premultipliedAlpha:!0}));r.frustumCulled=!1,r.renderOrder=20,r.visible=!1,i.add(r);let o=Jt();return{m:r,u:n,maj(a){let c=Ue.front.value,l=a.position.x*c.x+a.position.z*c.y-c.z,u=13;if(l<u+3)a.getWorldDirection(o),r.position.copy(a.position).addScaledVector(o,6),r.scale.set(60,60,1),r.quaternion.copy(a.quaternion);else{let h=a.position.x*c.y-a.position.z*c.x;r.position.set(c.x*(c.z+u)+c.y*h,n.haut.value*1,c.y*(c.z+u)-c.x*h),r.rotation.set(0,Math.atan2(c.x,c.y),0),r.scale.set(4200,n.haut.value*2.4,1)}}}}function sb(i,e){let t=[[-16,.15,0],[-9,.5,.05],[-5,1.4,.12],[-2,3.6,.2],[.6,6.6,.3],[2.6,10.5,.4],[3.6,14.5,.5],[3.2,18.4,.6],[1.6,21.8,.7],[-1.2,24.6,.8],[-3,26.2,.88],[-2.4,27.6,.93],[.5,28,1],[5,27.2,1.06],[11,24.6,1.15],[22,21,1.3],[40,19,1.5],[70,18.4,1.8],[120,18,2.2],[220,17.5,3],[420,17,4]],n=[];{let h=e>1?150:90;for(let f=0;f<=h;f++){let d=f/h*2-1;n.push(Math.sign(d)*(Math.abs(d)*90+Math.pow(Math.abs(d),4)*1300))}}let s=[],r=[],o=[];for(let h of n)for(let[f,d,p]of t)s.push(h,d,f),r.push(p);let a=t.length;for(let h=0;h<n.length-1;h++)for(let f=0;f<a-1;f++){let d=h*a+f;o.push(d,d+1,d+a,d+a,d+1,d+a+1)}let c=new vt;c.setAttribute("position",new nt(s,3)),c.setAttribute("s",new nt(r,1)),c.setIndex(o);let l={...Ue,haut:{value:1},orig:{value:new xe}},u=new gt(c,new tn({side:kt,uniforms:l,vertexShader:Hi+"attribute float s;uniform float haut;uniform vec2 orig;varying vec3 vW;varying float vs,va,vb;void main(){float a=position.x+dot(orig,vec2(front.y,-front.x));float n=textureLod(bruit,vec2(a*.0042+t*.006,s*.10-t*.035),0.).r-.5,n2=textureLod(bruit,vec2(a*.019-t*.02,s*.35-t*.13),0.).r-.5,n0=textureLod(bruit,vec2(a*.0013,t*.008),0.).r-.5;float k=smoothstep(.05,.8,s);float y=position.y*haut*(1.+n0*.42)+(n*5.+n2*2.6)*k*haut;float b=position.z*haut+n0*16.+n*7.*k+n2*2.8*k;vec2 q=vec2(front.x,front.y)*(front.z-b)+vec2(front.y,-front.x)*a;vec3 w=vec3(q.x,Hh(q)*smoothstep(3.,0.,s)+y-.1,q.y);vW=w;vs=s;va=a;vb=b;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}",fragmentShader:Hi+`uniform vec3 sun;uniform float haut;varying vec3 vW;varying float vs,va,vb;
 void main(){vec3 N=normalize(cross(dFdx(vW),dFdy(vW)));vec3 rd=normalize(vW-cameraPosition);if(dot(N,rd)>0.)N=-N;
  float mont=t*.55;vec2 c1=vec2(va*.020,vs*.55-mont*.42),c2=vec2(va*.062,vs*1.25-mont*.8),c3=vec2(va*.19,vs*3.1-mont*1.5);if(vs>1.05){c1=vec2(va*.013,vb*.013+t*.03);c2=vec2(va*.045,vb*.045+t*.06);c3=vec2(va*.15,vb*.15+t*.1);}
  float g1=texture2D(bruit,c1).g,r1=texture2D(bruit,c2).r,r2=texture2D(bruit,c3).b,b1=texture2D(bruit,c2+.5).b;
  vec3 T=vec3(front.y,0.,-front.x);N=normalize(N+T*(r1-.5)*.75+vec3(0.,1.,0.)*(g1-.5)*.6+T*(r2-.5)*.35);
  float face=smoothstep(.12,.45,vs)*smoothstep(1.02,.80,vs);float cret=smoothstep(.70,.92,vs)*smoothstep(1.6,1.0,vs);
  vec3 prof_=vec3(.020,.052,.050),boue=vec3(.150,.120,.080),clair=vec3(.13,.29,.24);
  vec3 c=mix(prof_,boue,smoothstep(.62,.02,vs)*.85);c=mix(c,clair,cret*(.35+.65*g1)*.85);c*=.55+.75*g1;
  float dif=max(0.,dot(N,sun));c*=.75+.9*dif;
  float fr=pow(1.-max(0.,dot(N,-rd)),4.);vec3 rf=reflect(rd,N);rf.y=abs(rf.y);c=mix(c,mix(horizon(rf),nuC*.9,smoothstep(0.,.5,rf.y)),.10+.55*fr);c+=vec3(1.)*pow(max(0.,dot(rf,sun)),60.)*.55;
  /* \xE9cume : filets qui montent, cr\xEAte et rouleau au pied */
  float fil=smoothstep(.62,.95,g1*.55+b1*.55)*face*.75;float cr=smoothstep(.40,.80,r1*.5+b1*.35+r2*.25+cret*.42-.16)*cret;float pi=smoothstep(.34,.70,r1*.5+r2*.35+b1*.2+smoothstep(.30,.03,vs)*.32)*smoothstep(.36,.10,vs);float dos=smoothstep(1.,1.3,vs)*smoothstep(.70,.98,b1*.6+r1*.45)*.6;
  float ec=clamp(max(max(fil,cr),max(pi,dos)),0.,1.);vec3 ecu=mix(vec3(.80,.83,.80),vec3(.66,.60,.50),smoothstep(.4,0.,vs)*.7)*(.55+.55*dif+.25*r2);c=mix(c,ecu,ec);
  float dist=length(vW-cameraPosition);c=mix(c,horizon(rd),1.-exp(-dist*dens*.55));c+=eclair.w*vec3(.12);gl_FragColor=vec4(c,smoothstep(0.,.05,vs+r1*.05));}`,transparent:!0}));return u.frustumCulled=!1,u.visible=!1,u.renderOrder=2,i.add(u),{m:u,u:l,maj(h){let f=Ue.front.value,d=h.position.x*f.y-h.position.z*f.x;l.orig.value.set(f.y*d,-f.x*d)}}}function rb(i,e,t){let n=e>1?190:90,s=new _t(1,1,1),r=new zi;r.index=s.index;for(let l in s.attributes)r.setAttribute(l,s.attributes[l]);let o=new Float32Array(n*4),a=new Float32Array(n*4);for(let l=0;l<n;l++){for(let h=0;h<4;h++)o[l*4+h]=Math.random();let u=Math.random();a.set(u<.12?[1.7,1.3,3.9,u]:u<.5?[.35,.35,3+3*Math.random(),u]:[.9*Math.random()+.3,.07,1+2*Math.random(),u],l*4)}r.setAttribute("ia",new Rn(o,4)),r.setAttribute("ib",new Rn(a,4));let c=new gt(r,ft(new Si({map:t}),{k:"char",vp:"attribute vec4 ia,ib;varying float vR;mat3 rot(vec3 a,float g){float c=cos(g),s=sin(g),o=1.-c;return mat3(c+a.x*a.x*o,a.y*a.x*o+a.z*s,a.z*a.x*o-a.y*s,a.x*a.y*o-a.z*s,c+a.y*a.y*o,a.z*a.y*o+a.x*s,a.x*a.z*o+a.y*s,a.y*a.z*o-a.x*s,c+a.z*a.z*o);}",v:{"#include <beginnormal_vertex>":"mat3 M_=rot(normalize(ia.xyz-.5+.01),t*(1.+2.*ia.w)+ia.x*6.);vec3 objectNormal=M_*normal;float S_=240.;float aC=dot(cam.xz,vec2(front.y,-front.x));float a_=mod(ia.x*S_-aC+S_*.5,S_)-S_*.5+aC;float cy=fract(ia.y+t*(.05+.06*ia.w));float up=sin(cy*3.1416);float y_=th<1.5?.4+up*up*front.w*.62:1.+up*front.w*.30;float b_=th<1.5?mix(-4.,5.,up)-1.:-2.+6.*ia.z-up*7.;","#include <begin_vertex>":"vec2 q_=front.xy*(front.z-b_)+vec2(front.y,-front.x)*a_;vec3 transformed=M_*(position*ib.xyz)+vec3(q_.x,Hh(q_)+y_,q_.y);vR=ib.w;"},fp:"varying float vR;",f:{"#include <map_fragment>":"vec3 bo=texture2D(map,vMapUv).rgb;diffuseColor.rgb=vR<.12?mix(vec3(.30,.05,.04),vec3(.08,.13,.22),step(.06,vR)):bo*(th>3.5?vec3(.7,.62,.55):vec3(.9,.8,.7));"}}));return c.frustumCulled=!1,c.visible=!1,i.add(c),c}function ob(i,e,t){let n=new Ct,s=e>1?110:70,r=e>1?46:30,o=[],a=[];for(let E=0;E<=r;E++){let x=E/r;for(let T=0;T<=s;T++){let S=T/s*6.28318,m=48+Math.pow(x,1.55)*760,b=Math.sin(S*9+Math.sin(S*4)*2)*.5+Math.sin(S*21+x*4)*.28+Math.sin(S*37-x*7)*.16,R=m*(1+b*.1*Math.min(1,x*3)),C=360*Math.pow(1-x,1.55)-(E<1?34:0)+b*16*Math.sin(x*3.14)+Math.sin(S*5+1)*9*(1-x);o.push(Math.cos(S)*R*(E<1?.55:1),C-6,Math.sin(S)*R*(E<1?.55:1))}}for(let E=0;E<r;E++)for(let x=0;x<s;x++){let T=E*(s+1)+x;a.push(T,T+1,T+s+1,T+s+1,T+1,T+s+2)}let c=new vt;c.setAttribute("position",new nt(o,3)),c.setIndex(a),c.computeVertexNormals();let l=new gt(c,new tn({side:kt,uniforms:{...Ue},vertexShader:"varying vec3 vN,vL,vW;void main(){vN=normal;vL=position;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:Hi+`uniform vec3 sun;varying vec3 vN,vL,vW;void main(){vec3 n=normalize(vN);float a=atan(vL.z,vL.x);float r=length(vL.xz);float k1=texture2D(bruit,vec2(a*.9549,r*.0016)).r,k2=texture2D(bruit,vec2(a*2.8648,r*.006)).b,k3=texture2D(bruit,vL.xz*.012).r;
  vec3 c=mix(vec3(.030,.024,.022),vec3(.105,.080,.068),k1*.6+k3*.4);c*=.35+1.1*max(0.,dot(n,normalize(sun+vec3(0.,.3,0.))));
  float co=smoothstep(.60,.70,texture2D(bruit,vec2(a*1.9099+.13*sin(r*.016),r*.0007+.31)).g+.10*(k2-.5)+smoothstep(300.,60.,r)*.10);float ba=smoothstep(620.,120.,r);float fl=texture2D(bruit,vec2(a*7.6394,r*.02-t*.10)).r;c+=co*ba*mix(vec3(1.4,.16,.02),vec3(4.8,1.5,.25),fl*smoothstep(420.,60.,r));c+=vec3(1.3,.22,.04)*smoothstep(150.,40.,r)*.55;
  float d=length(vW-cameraPosition);c=mix(c,horizon(normalize(vW-cameraPosition))*.8,1.-exp(-d*dens*.42));c+=eclair.w*vec3(.10);gl_FragColor=vec4(c,1.);}`}));l.frustumCulled=!1,n.add(l);let u=[],h=e>1?46:26;for(let E=0;E<h;E++){let x=new Un(new Nn({map:t,transparent:!0,depthWrite:!1,fog:!1,rotation:di(6.28)}));x.p=E/h,x.r=[di(1,-1),di(1,-1),di(1,-1),di(1.2,.7)],x.renderOrder=-2,n.add(x),u.push(x)}let f=e>1?420:180,d=new vt,p=new Float32Array(f*3);for(let E=0;E<f*3;E++)p[E]=Math.random();d.setAttribute("position",new Xt(p,3));let M=new Tr(d,new tn({transparent:!0,depthWrite:!1,blending:qn,uniforms:{t:Ue.t,px:{value:.55}},vertexShader:"uniform float t,px;varying float vK;void main(){float k=fract(position.x+t*(.10+.08*position.y));float a=position.z*6.2832,s=20.+70.*position.y;float T=k*6.;vec3 p=vec3(cos(a)*s*k*1.6,330.+T*(58.+36.*position.x)-T*T*13.,sin(a)*s*k*1.6);vK=1.-k;vec4 q=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*q;gl_PointSize=px*(5.+9.*position.y)*600./-q.z;}",fragmentShader:"varying float vK;void main(){float d=length(gl_PointCoord-.5);float a=smoothstep(.5,.0,d);gl_FragColor=vec4(mix(vec3(1.1,.16,.02),vec3(3.2,1.1,.2),vK*vK)*a*smoothstep(0.,.25,vK),1.);}"}));M.frustumCulled=!1,M.renderOrder=-1,n.add(M),n.visible=!1,i.add(n);let v=dt(.055,.042,.04),g=dt(.34,.085,.025),_=dt();return{G:n,lv:M,maj(E){for(let x of u){let T=(x.p+E*.012)%1,S=300+Math.pow(T,.8)*640,m=26+170*Math.pow(T,1.1)+(T>.55?(T-.55)*520:0);x.position.set(x.r[0]*m*.55-T*T*260,S+x.r[1]*24,x.r[2]*m*.55),x.scale.setScalar((110+400*T)*x.r[3]),_.copy(g).lerp(v,D0(T*3.2)).multiplyScalar(.8+.5*x.r[3]*(x.r[1]*.3+.7)),x.material.color.copy(_),x.material.opacity=.92*Math.min(1,T*14)*D0((1-T)*4)}}}}function ab(i,e){let t=e>1?150:90,n=e>1?26:16,s=[],r=[],o=(l,u)=>{let h=0,f=1,d=3;for(let p=0;p<6;p++){let M=Math.sin(l*d+p*1.7+u*(1.3+p))*Math.cos(l*d*.63+p*2.9-u*2);h+=(1-Math.abs(M))*f,f*=.52,d*=2.07}return h/2};for(let l=0;l<=n;l++)for(let u=0;u<=t;u++){let h=u/t*6.28318,f=l/n,d=620+f*820,M=Math.sin(f*Math.PI*.62)*(170+330*Math.pow(o(h,f*1.6),2.2))*(.65+.35*Math.sin(h*2+.6));s.push(Math.cos(h)*d,M-14,Math.sin(h)*d)}for(let l=0;l<n;l++)for(let u=0;u<t;u++){let h=l*(t+1)+u;r.push(h,h+1,h+t+1,h+t+1,h+1,h+t+2)}let a=new vt;a.setAttribute("position",new nt(s,3)),a.setIndex(r),a.computeVertexNormals();let c=new gt(a,new tn({side:kt,uniforms:{...Ue},vertexShader:"varying vec3 vN,vL,vW;void main(){vN=normal;vL=position;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:Hi+"uniform vec3 sun;varying vec3 vN,vL,vW;void main(){vec3 n=normalize(vN);if(n.y<0.)n=-n;float k=texture2D(bruit,vL.xz*.0035+vL.y*.002).r,k2=texture2D(bruit,vec2(atan(vL.z,vL.x)*7.6394,vL.y*.011)).g,k3=texture2D(bruit,vL.xz*.016).b;n=normalize(n+vec3(k-.5,0.,k2-.5)*.8);float pe=n.y+.35*(k3-.5)+.2*(k-.5);float nei=smoothstep(.42,.62,pe);float L=max(0.,dot(n,sun));vec3 ro=mix(vec3(.10,.11,.13),vec3(.26,.25,.25),k2);vec3 ne=mix(vec3(.42,.52,.70),vec3(1.05,.98,.90),smoothstep(.1,.75,L));vec3 c=mix(ro*(.5+1.1*L),ne,nei);float d=length(vW-cameraPosition);c=mix(c,horizon(normalize(vW-cameraPosition)),clamp((1.-exp(-d*dens*.30))*smoothstep(420.,-20.,vL.y)*1.15+.10,0.,.92));gl_FragColor=vec4(c,1.);}"}));return c.frustumCulled=!1,c.visible=!1,c.renderOrder=-3,i.add(c),c}function Vo(i,e){let t=i.attributes.position.count,n=new Float32Array(t*3);for(let s=0;s<t;s++){let r=e(i.attributes.position.getX(s),i.attributes.position.getY(s),i.attributes.position.getZ(s),s);n.set(r,s*3)}return i.setAttribute("color",new Xt(n,3)),i.deleteAttribute("uv"),i.index?i.toNonIndexed():i}function cb(){let i=[],e=new Ms([Jt(0,-.3,0),Jt(.25,2.4,0),Jt(.75,5,.1),Jt(1.5,7.6,.15)]);i.push(Vo(new Xs(e,12,.17,8),(t,n,s,r)=>{let o=.75+.35*(Math.floor(n*4)%2);return[.21*o,.17*o,.13*o]}));for(let t=0;t<13;t++){let n=t/13*6.283+.35*sn(t),s=2.7+sn(t+5)*1,r=.55+sn(t+2)*.75,o=[],a=[],c=17,l=d=>[s*d,r*Math.sin(d*2)-1.9*d*d],u=(d,p,M)=>o.push(1.5+Math.cos(n)*d-Math.sin(n)*M,7.65+p,.15+Math.sin(n)*d+Math.cos(n)*M);for(let d=0;d<c;d++){let p=(d+.6)/c,[M,v]=l(p),[g,_]=l(Math.min(1,p+.05)),E=.78*Math.sin(Math.min(1,p*1.05+.1)*3)+.06;for(let x of[1,-1]){u(M,v,0),u(g,_,0),u(M+.34,v-.3*E-.1-.12*sn(d+t*9),x*E);let T=.75+.5*sn(d*3+t*7+(x>0?1:0));a.push([.06*T,.105*T,.04*T],[.06*T,.105*T,.04*T],[.15*T,.19*T,.075*T])}}for(let d=0;d<6;d++){let[p,M]=l(d/6),[v,g]=l((d+1)/6);u(p,M+.01,.035),u(p,M+.01,-.035),u(v,g+.01,0),a.push([.17,.15,.07],[.17,.15,.07],[.17,.15,.07])}let h=new vt;h.setAttribute("position",new nt(o,3)),h.computeVertexNormals();let f=h.attributes.normal;for(let d=0;d<f.count;d++){let p=Math.abs(f.getY(d))+.5,M=Math.hypot(f.getX(d),p,f.getZ(d));f.setXYZ(d,f.getX(d)/M,p/M,f.getZ(d)/M)}h.setAttribute("uv",new nt(new Float32Array(o.length/3*2),2)),i.push(Vo(h,(d,p,M,v)=>a[v]))}return ni(i)}function lb(){let i=[],e=[],t=[],n=[],s=[],r=new Mn(.03,.17,8.6,7,6).translate(0,4,0);{let c=r.attributes.position;for(let l=0;l<c.count;l++)i.push(c.getX(l),c.getY(l),c.getZ(l)),t.push(r.attributes.normal.getX(l),.2,r.attributes.normal.getZ(l)),e.push(.012,.5),n.push(.8,.7,.6);s.push(...r.index.array)}let o=13;for(let c=0;c<o;c++){let l=c/o,u=.95+l*7.7,h=2.75*Math.pow(1-l,.8)+.35,f=Math.round(12-6*l);for(let d=0;d<f;d++){let p=(d+c%2*.5+sn(c*17+d)*.5)/f*6.283,M=h*(.8+.4*sn(c*7+d*3)),v=M*.42+.1,g=Math.cos(p),_=Math.sin(p),E=.26-.34*sn(c+d*5),x=(sn(c*3+d*13)-.5)*.7,T=.62+.5*sn(c*9+d),S=i.length/3;for(let m=0;m<=3;m++){let b=m/3,R=M*b,C=u+R*E*.6-b*b*M*.4;for(let N of[-1,1]){let G=N*v,H=C+G*x*.5-Math.abs(G)*.1;i.push(g*R-_*G,H,_*R+g*G),e.push(b,N*.5+.5);let V=g*.45,I=_*.45;t.push(V,.85,I);let U=T*(.45+.6*b);n.push(U,U*1.01,U*1.03)}}for(let m=0;m<3;m++)s.push(S+m*2,S+m*2+1,S+m*2+2,S+m*2+2,S+m*2+1,S+m*2+3)}}for(let c=0;c<4;c++){let l=c*.785,u=Math.cos(l),h=Math.sin(l),f=i.length/3;for(let[d,p]of[[0,-1],[0,1],[1,-1],[1,1]])i.push(u*p*.42,7.7+d*1.7,h*p*.42),e.push(d,p*.5+.5),t.push(0,1,0),n.push(.9,.92,.95);s.push(f,f+1,f+2,f+2,f+1,f+3)}let a=new vt;return a.setAttribute("position",new nt(i,3)),a.setAttribute("normal",new nt(t,3)),a.setAttribute("uv",new nt(e,2)),a.setAttribute("color",new nt(n,3)),a.setIndex(s),a}function ub(){let i=[],e=(t,n,s,r)=>i.push(Vo(new Xs(new Ms([t,t.clone().lerp(n,.5).add(Jt(di(.2,-.2),0,di(.2,-.2))),n]),5,s,6),(o,a,c,l)=>{let u=sn(l);return[.03+.03*u,.024+.02*u,.022+.018*u]}));e(Jt(0,-.3,0),Jt(.35,5.6,.1),.2);for(let t=0;t<8;t++){let n=1.9+t*.5,s=t*2.4;e(Jt(.02*n,n,0),Jt(Math.cos(s)*(1.8-t*.13),n+1,Math.sin(s)*(1.8-t*.13)),.07)}return ni(i)}function hb(){let i=()=>[.1,.105,.11];return ni([Vo(new Mn(.07,.12,7.4,9).translate(0,3.6,0),i),Vo(new _t(1.9,.09,.12).translate(.9,7.3,0),i),Vo(new _t(.65,.13,.26).translate(1.85,7.24,0),()=>[.5,.48,.42])])}function fb(i,e,t){let n=e>1?130:76,s=ft(new Si({vertexColors:!0,side:kt}),{k:"arbre",f:{"#include <map_fragment>":"{float dc_=length(vFW-cameraPosition);if(dc_<6.5&&fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5)>smoothstep(2.6,6.5,dc_))discard;}"},v:{"#include <begin_vertex>":"vec3 transformed=position;{vec2 vt=ventAt(vec2(instanceMatrix[3].x,instanceMatrix[3].z));float e_=pow(max(0.,position.y)*.12,1.6);transformed.xz+=vt*e_*(.35+.12*sin(t*2.6+instanceMatrix[3].x))*vent*.55;}"},vp:" "}),r=ft(new Si({vertexColors:!0,side:kt,map:t,alphaTest:.38}),{k:"sapin",vp:" ",v:{"#include <begin_vertex>":"vec3 transformed=position;{vec2 vt=ventAt(vec2(instanceMatrix[3].x,instanceMatrix[3].z));float e_=pow(max(0.,position.y)*.12,1.6);transformed.xz+=vt*e_*(.22+.10*sin(t*2.6+instanceMatrix[3].x))*vent*.45;transformed.y+=sin(t*5.+position.x*3.+instanceMatrix[3].z)*.03*length(position.xz);}"},f:{"#include <normal_fragment_begin>":"vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;","#include <map_fragment>":"vec4 mt_=texture2D(map,vMapUv);mt_.a*=1.+.35*max(0.,log2(length(fwidth(vMapUv)*512.)));diffuseColor*=mt_;{float dc_=length(vFW-cameraPosition);if(dc_<8.&&fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5)>smoothstep(3.6,8.,dc_))discard;}"}}),o=[null,cb(),ub(),hb(),lb()],a=o.map((d,p)=>{if(!d)return null;let M=new Qn(d,p===4?r:s,n);return M.castShadow=e>1,M.frustumCulled=!1,M.visible=!1,i.add(M),M}),c=new rt,l=new en,u=new yn,h=null,f=0;return{I:a,T:[],choisir(d){f=d,this.T=[],h=null,a.forEach((p,M)=>p&&(p.visible=M===d))},maj(d){let p=a[f];if(!p)return;let M=f===3?13:2.6,v=Math.floor((d-24)/M);if(v!==h){h=v;for(let g=0;g<n;g++){let _=v+g,E=sn(_)<.5?1:-1,x,T;if(f===3)x=(_%2?1:-1)*4.4,T=1;else{let R=[0,46,52,0,64][f];x=E*(6.4+Math.pow(sn(_+31),1.7)*R),T=(.75+sn(_+7)*.6)*(f===4?1.15:1)}let[S,m]=Ri(_*M,x),b=1;for(let R of Ue.pads.value)R.z&&Math.hypot(S-R.x,m-R.y)<R.z&&(b=0);f===3&&m*st.gd<st.gouf+4&&(b=0),this.T[_-v]=[S,m,b?.45:0],u.set((sn(_+3)-.5)*.1,f===3?Math.atan(gn(m))+(x>0?Math.PI:0):sn(_+9)*6.28,(sn(_+5)-.5)*.1),c.compose(Jt(S,On(S,m)-.1,m),l.setFromEuler(u),Jt(T*b,T*b,T*b)),p.setMatrixAt(g,c)}p.instanceMatrix.needsUpdate=!0}}}}function db(i,e,t){let n=e>1?44:28,s=9,r=3.1,o=new Qn(new _t(1,1,1),ft(new xt({map:t,roughness:.9}),{k:"fac",fp:"varying vec3 vNo;",vp:"varying vec3 vNo;",v:{"#include <begin_vertex>":"vec3 transformed=position;vNo=normal;"},f:{"#include <map_fragment>":"vec4 fm=texture2D(map,vMapUv);if(abs(vNo.y)>.5){vec2 wu=vFW.xz*.16;float g_=texture2D(bruit,wu).r,g2=texture2D(bruit,wu*4.1).b;fm.rgb=mix(vec3(.13,.115,.10),vec3(.40,.36,.31),g_)*(.55+.6*g2);}diffuseColor*=fm;"}}),n*s);o.castShadow=o.receiveShadow=!0,o.frustumCulled=!1,o.visible=!1,i.add(o);let a=new De,c=new rt,l=new en,u=new en,h=new yn,f=Jt(),d=Jt();for(let v=0;v<n*s;v++)o.setColorAt(v,a.setRGB(1,1,1));let p=Array.from({length:n},()=>({i:-1,t:-1})),M=(v,g)=>{let{x:_,z:E,w:x,l:T,n:S,ry:m,co:b,t:R}=v;for(let C=0;C<s;C++){let N=g*s+C;if(C>=S){c.makeScale(0,0,0),o.setMatrixAt(N,c);continue}let G=(C+.5)*r,H=0,V=0,I=1;if(R>=0){let U=Math.max(0,R-.15*C*.4),z=Math.min(1,U*U*.42);G=Math.max((C+.5)*.74,G-z*(G-(C+.5)*.74)*1.02),V=v.c*Math.min(.62,U*U*.16)*(C/S)*1.5+Math.sin(C*5+v.i)*.26*z,H=-v.c*Math.min(1,U*.5)*C*.75,I=1-.8*z}f.set(H,G,Math.sin(C*3.1+v.i)*.5*(R>0?Math.min(1,R):0)),f.applyAxisAngle(Jt(0,1,0),m),h.set(R>0?Math.sin(C*7+v.i)*.2*Math.min(1,R):0,m,V),c.compose(f.add(Jt(_,v.y,E)),l.setFromEuler(h),d.set(x,r*I,T)),o.setMatrixAt(N,c)}o.instanceMatrix.needsUpdate=!0};return{im:o,B:p,raz(){for(let v of p)v.i=-1,v.t=-1},maj(v,g,_,E){if(!o.visible)return;let x=17,T=Math.floor((v-30)/x),S=n/2;for(let m=0;m<n;m++){let b=m%2?1:-1,R=(m-m%2)/2,C=T+(R-T%S+S*4)%S,N=p[m],G=C*2+(b>0?1:0);if(N.i!==G){N.i=G,N.c=b,N.t=-1,N.w=9+sn(G)*4,N.l=12+sn(G+3)*3.2,N.n=3+Math.floor(sn(G+5)*6.9);let H=b*(8.6+N.w/2+sn(G+8)*3),[V,I]=Ri(C*x,H);N.x=V,N.z=I,N.d=H,N.y=On(V,I)-.4,N.ry=Math.atan(gn(I)),N.dec=sn(G+11);let U=1;for(let O of Ue.pads.value)O.z&&Math.hypot(V-O.x,I-O.y)<O.z+9&&(U=0);U||(N.n=0);let z=.75+sn(G+13)*.5,L=Math.floor(sn(G+17)*4);a.setRGB(...[[1.05,.96,.84],[.98,.78,.62],[.86,.88,.9],[1.1,1,.8]][L]||[1,1,1]).multiplyScalar(z);for(let O=0;O<s;O++)o.setColorAt(m*s+O,a);o.instanceColor.needsUpdate=!0,M(N,m)}N.t<0&&N.n&&_!==null&&(N.dec<.46&&(N.z-_)*st.gd<62&&(N.z-_)*st.gd>0||N.z*st.gd<st.gouf+16)&&(N.t=0,E&&E(N)),N.t>=0&&N.t<6&&(N.t+=g,N.z*st.gd<st.gouf+4&&(N.y-=g*14),M(N,m))}}}}var yd=(i,e)=>{let t=Math.sin(i*127.1+e*311.7)*43758.5453;return t-Math.floor(t)},F0=(i,e,t,n)=>{let s=yd(e,t),r=yd(e+57,t-31),o=yd(e-13,t+91);return i===3?o<.12?null:{x:(e+.5)*n+(s-.5)*4,z:(t+.5)*n+(r-.5)*4,w:15+s*8,l:15+r*8,n:2+Math.floor(o*8),h:o}:o<(i===0?.72:.3)?null:{x:(e+.12+.76*s)*n,z:(t+.12+.76*r)*n,s:.8+o*.55,h:s}};function pb(i,e,t,n){let s=[30,24,24,36,e>1?21:27],r=e>2?17:e>1?13:9,o=r*r,a=new rt,c=new en,l=new yn,u=new De,h=[null],f=t.I.map((_,E)=>{if(!_||E===3)return null;let x=new Qn(_.geometry,_.material,o);return x.frustumCulled=!1,x.visible=!1,x.castShadow=!1,i.add(x),x});f[0]=new Qn(t.I[2].geometry,t.I[2].material,o);let d=new _t(1,1,1);d.translate(0,.5,0);let p=d.attributes.uv;f[3]=new Qn(d,ft(new xt({map:n,roughness:.9}),{k:"facl",fp:"varying vec3 vNo;varying vec3 vSc;",vp:"varying vec3 vNo;varying vec3 vSc;",v:{"#include <begin_vertex>":"vec3 transformed=position;vNo=normal;vSc=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));"},f:{"#include <map_fragment>":"vec2 fu=vMapUv;fu.y*=floor(vSc.y/3.1+.5);vec4 fm=textureGrad(map,fract(fu),dFdx(fu),dFdy(fu));if(abs(vNo.y)>.5){fm.rgb=vec3(.26,.235,.21)*(.6+.7*texture2D(bruit,vFW.xz*.16).r);}diffuseColor*=fm;"}}),o);for(let _ of[f[0],f[3]])_.frustumCulled=!1,_.visible=!1,i.add(_);f[3].castShadow=e>1;let M=0,v=null,g=null;return{PA:s,choisir(_){M=_,v=null,f.forEach((E,x)=>E.visible=x===_)},proche(_,E){let x=s[M],T=Math.floor(_/x),S=Math.floor(E/x),m=[];for(let b=-1;b<2;b++)for(let R=-1;R<2;R++){let C=F0(M,T+b,S+R,x);C&&this.libre(C)&&m.push(C)}return m},libre(_){let E=Math.abs(_.x-wi(_.z)),x=M===3?36+_.w/2:M===0?16:46;if(E<x)return!1;for(let T of Ue.pads.value)if(T.z&&Math.hypot(_.x-T.x,_.z-T.y)<T.z+(M===3?16:3))return!1;return!0},maj(_){let E=s[M],x=Math.floor(_.position.x/E),T=Math.floor(_.position.z/E);if(x===v&&T===g)return;v=x,g=T;let S=f[M],m=(r-1)/2,b=0;for(let R=-m;R<=m;R++)for(let C=-m;C<=m;C++){let N=F0(M,x+R,T+C,E);if(!N||!this.libre(N))continue;let G=On(N.x,N.z);if(M===3){a.compose(Jt(N.x,G-.5,N.z),c.setFromEuler(l.set(0,Math.round(N.h*4)*.02,0)),Jt(N.w,N.n*3.1,N.l));let H=.7+.5*N.h;S.setColorAt(b,u.setRGB(...[[1.05,.96,.84],[.98,.78,.62],[.86,.88,.9],[1.1,1,.8]][Math.floor(N.h*3.99)]||[1,1,1]).multiplyScalar(H))}else a.compose(Jt(N.x,G-.1,N.z),c.setFromEuler(l.set(0,N.h*6.28,0)),Jt(N.s,N.s*(M===4?1.2:1),N.s));S.setMatrixAt(b++,a)}S.count=b,S.instanceMatrix.needsUpdate=!0,S.instanceColor&&(S.instanceColor.needsUpdate=!0)}}}async function U0(i,e,t){let n={},s=async b=>{if(n[b])return n[b];let R=b==="beton2"?"beton":b,C={c:await nn(R+".jpg",1)};return/champ|beton/.test(b)||(C.n=await nn(R+"_n.jpg")),n[b]=C},r=await nn("facade.jpg",1),o=new Uint8Array(await(await fetch("tex/vol.bin")).arrayBuffer()),a=new xo(o,64,64,64);a.format=Uo,a.minFilter=a.magFilter=mn,a.wrapS=a.wrapT=a.wrapR=ii,a.unpackAlignment=1,a.needsUpdate=!0;let c=ib(i,e,a),l=sb(i,e),u=rb(i,e,t.bois),h=ob(i,e,t.fumee),f=ab(i,e),d=fb(i,e,await nn("sapin.webp",1)),p=db(i,e,r),M=e>1?60:30,v=new Qn(new _t(1,.35,1),t.goud,M);v.frustumCulled=!1,v.visible=!1,v.castShadow=!0,i.add(v);let g=Array.from({length:M},()=>({t:9,p:Jt(),r:Jt(),w:Jt(),s:1})),_=0,E=0,x=new rt,T=new en,S=new yn,m=pb(i,e,d,r);return{mu:c,va:l,ch:u,vo:h,mo:f,fo:d,vi:p,ep:m,charge:s,eb:v,th:0,vz:{x:1200,z:0},async choisir(b,R,C){this.th=b;let N=Md[b],[G,H]=await Promise.all([s(N.route[0]),s(N.champ)]);R.T.terre.value=G.c,R.T.terreN.value=G.n,R.T.champ.value=H.c,Ue.th.value=b;for(let V of["hzA","hzB","hzC","nuA","nuB","nuC","pouc","vegA"])Ue[V].value.copy(N[V]);Ue.mt.value.set(...N.mt),st.orn=N.mt[0],Ue.vegK.value.set(...N.veg),Ue.swk.value=b?0:1,Ue.sun.value.set(...N.sun).normalize(),Ue.azB.value.set(N.sun[0],N.sun[2]).normalize();for(let V of R.brins)V.visible=b!==3&&b!==4;for(let V of R.cartesB)V.visible=b===0;R.sol.material.roughness=N.rough,c.m.visible=l.m.visible=u.visible=!1,m.choisir(b),h.G.visible=b===2,f.visible=b===4,d.choisir(b),p.im.visible=b===3,v.visible=b===3,p.raz(),b===2&&(c.u.lit.value.setRGB(.27,.215,.19),c.u.omb.value.setRGB(.022,.016,.016),c.u.feu.value.setRGB(1,.16,.02),c.u.haut.value=74,c.u.cr.value=1.25),b===4&&(c.u.lit.value.setRGB(1.02,1,.98),c.u.omb.value.setRGB(.17,.25,.4),c.u.feu.value.setRGB(0,0,0),c.u.haut.value=58,c.u.cr.value=1.1),Ue.front.value.w=b===1?28:b===2?74:58,(b===0||b===3)&&Ue.front.value.set(0,1,-1e6,30),b!==2&&(Ue.volc.value.w=0),b&&Ue.tor.value.set(1e5,1e5,300,1),st.gouf=-1e6,Ue.gouf.value=-1e6;for(let V of st.fiss)V.set(-1e6,2.4,1,0);st.fin.y=0},tomber(b,R){let C=g[_++%M];C.t=0,C.s=di(3.4,1),C.p.set(b,Ls(b,R)-.1,R),C.r.set(0,di(6),0),C.w.set(di(2.4,-2.4),di(1,-1),di(2.4,-2.4)),C.v=di(1.5)},maj(b,R,C,N){(this.th===2||this.th===4)&&(c.u.haut.value=Ue.front.value.w);let G=this.th,H=Ue.front.value.w>.6&&Ue.front.value.z>-1e5;if(c.m.visible=H&&(G===2||G===4),l.m.visible=H&&G===1,u.visible=H&&(G===1||G===4),c.m.visible&&c.maj(b),l.m.visible&&l.maj(b),m.maj(b),G===4&&f.position.set(b.position.x,0,b.position.z),G===2){let V=this.vz.x,I=this.vz.z;h.G.position.set(V,-8,I);let U=Jt(V-b.position.x,230-b.position.y,I-b.position.z).normalize();Ue.volc.value.set(U.x,U.z,U.y,1),h.maj(C)}},pas(b,R,C,N){if(d.maj(R-60),p.maj(R-90,b,C,N),this.th===3){let G=0;for(let H=0;H<M;H++){let V=g[H];V.t>5||(V.t+=b,V.v+=13*b,V.p.y-=V.v*b,V.r.addScaledVector(V.w,b),x.compose(V.p,T.setFromEuler(S.set(V.r.x,V.r.y,V.r.z)),Jt(V.s,1,V.s*.8)),V.t>5&&x.makeScale(0,0,0),v.setMatrixAt(H,x),G=1)}G&&(v.instanceMatrix.needsUpdate=!0)}}}}var cc=new k;function Ci(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;cc.copy(e),cc[n]=0,cc.normalize();let l=.5*o/(o+a),u=1-cc.angleTo(i)/c;return Math.sign(cc[t])===1?u*l:a/(o+a)+l+l*(1-u)}var Fu=class i extends _t{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new k,l=new k,u=new k(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,p=h.length/6,M=new k,v=.5/o;for(let g=0,_=0;g<h.length;g+=3,_+=2)switch(c.fromArray(h,g),l.copy(c),l.x-=Math.sign(l.x)*v,l.y-=Math.sign(l.y)*v,l.z-=Math.sign(l.z)*v,l.normalize(),h[g+0]=u.x*Math.sign(c.x)+l.x*r,h[g+1]=u.y*Math.sign(c.y)+l.y*r,h[g+2]=u.z*Math.sign(c.z)+l.z*r,f[g+0]=l.x,f[g+1]=l.y,f[g+2]=l.z,Math.floor(g/p)){case 0:M.set(1,0,0),d[_+0]=Ci(M,l,"z","y",r,n),d[_+1]=1-Ci(M,l,"y","z",r,t);break;case 1:M.set(-1,0,0),d[_+0]=1-Ci(M,l,"z","y",r,n),d[_+1]=1-Ci(M,l,"y","z",r,t);break;case 2:M.set(0,1,0),d[_+0]=1-Ci(M,l,"x","z",r,e),d[_+1]=Ci(M,l,"z","x",r,n);break;case 3:M.set(0,-1,0),d[_+0]=1-Ci(M,l,"x","z",r,e),d[_+1]=1-Ci(M,l,"z","x",r,n);break;case 4:M.set(0,0,1),d[_+0]=1-Ci(M,l,"x","y",r,e),d[_+1]=1-Ci(M,l,"y","x",r,t);break;case 5:M.set(0,0,-1),d[_+0]=Ci(M,l,"x","y",r,e),d[_+1]=1-Ci(M,l,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var pi=[{id:"moteur",n:"Moteur",t:["Moteur d\u2019origine","V8 de voiture de sport","\xC9chappements de camion","R\xE9acteur d\u2019avion"],e:"Roule plus vite"},{id:"boost",n:"Boost",t:["R\xE9servoir d\u2019origine","Bouteille de voiture de rallye","Cuves de camion-citerne","R\xE9servoirs d\u2019avion de chasse"],e:"Le boost dure plus longtemps"},{id:"roues",n:"Roues",t:["Pneus us\xE9s","Pneus de 4x4","Roues de tracteur","Train d\u2019atterrissage"],e:"Tourne mieux et passe hors de la route"},{id:"blindage",n:"Blindage",t:["T\xF4le rouill\xE9e","Pare-buffle de 4x4","Acier de camion blind\xE9","Fuselage d\u2019avion"],e:"Encaisse mieux les chocs"},{id:"aero",n:"A\xE9rodynamisme",t:["Aucun","Aileron de voiture de course","D\xE9flecteur de camion","Ailes d\u2019avion"],e:"R\xE9siste \xE0 l\u2019aspiration et au vent"}],bd=(i,e,t)=>new k(i,e,t),Ii=Math.PI;async function z0(i,e){let t=new As,n=(I,U)=>t.loadAsync("tex/"+I).then(z=>(z.wrapS=z.wrapT=ii,z.anisotropy=4,U&&(z.colorSpace=Bt),z)),[s,r]=await Promise.all([n("metal.jpg",1),n("metal_g.jpg")]),o=(I,U,z,L={})=>ft(new xt({color:I,map:s,roughnessMap:r,metalnessMap:r,roughness:U,metalness:z,envMapIntensity:1,...L}),{k:"std"}),a={alu:o(12896459,.95,1),chrome:o(15001320,.45,1,{envMapIntensity:1.35}),acier:o(5659228,1.1,.9),noir:o(1842462,1.4,.3),rouge:o(10231572,1.05,.12),bleu:o(2577790,1,.12),blanc:o(14276300,1.05,.08),jaune:o(13802014,1.05,.12),gomme:o(1513242,2.2,0),cuivre:o(10119749,.9,.95),lampe:ft(new xt({color:16771520,emissive:16768926,emissiveIntensity:5}),{k:"std"}),neon:ft(new xt({color:16777215,emissive:16773336,emissiveIntensity:7}),{k:"std"}),chaud:ft(new xt({color:2365974,emissive:16734740,emissiveIntensity:.35,roughness:.8}),{k:"std"})},c=()=>{let I={},U=(z,L)=>((I[z]=I[z]||[]).push(L),L);return{m:I,add:U,bo:(z,L,O,W,ee,ie,Ae,K=0,ge=0,Ce=0,Ge=.02)=>U(z,new Fu(L,O,W,2,Math.min(Ge,L/2.1,O/2.1,W/2.1)).rotateX(K).rotateY(ge).rotateZ(Ce).translate(ee,ie,Ae)),to:(z,L,O,W,ee,ie="z",Ae=28)=>{let K=new Ba(L.map(ge=>new xe(Math.max(5e-4,ge[0]),ge[1])),Ae);return ie==="z"&&K.rotateX(Ii/2),ie==="x"&&K.rotateZ(-Ii/2),U(z,K.translate(O,W,ee))},tu:(z,L,O,W=9,ee=20)=>U(z,new Xs(new Ms(L.map(ie=>bd(...ie)),!1,"catmullrom",.25),ee,O,W,!1)),boul:(z,L,O=.014)=>{for(let W of L)U(z,new bs(O,6,4).translate(...W))}}},l=(I,U=.9)=>{let z=I.attributes.position,L=I.attributes.normal,O=new Float32Array(z.count*2);for(let W=0;W<z.count;W++){let ee=Math.abs(L.getX(W)),ie=Math.abs(L.getY(W)),Ae=Math.abs(L.getZ(W)),K,ge;ee>ie&&ee>Ae?(K=z.getZ(W),ge=z.getY(W)):ie>Ae?(K=z.getX(W),ge=z.getZ(W)):(K=z.getX(W),ge=z.getY(W)),O[W*2]=K*U,O[W*2+1]=ge*U}return I.setAttribute("uv",new Xt(O,2)),I},u=(I,U)=>{let z=new Ct;for(let L in I.m){let O=I.m[L].map(ee=>{let ie=ee.index?ee.toNonIndexed():ee;for(let Ae in ie.attributes)/^(position|normal|uv)$/.test(Ae)||ie.deleteAttribute(Ae);return l(ie,U)}),W=new gt(ni(O),a[L]);W.castShadow=W.receiveShadow=!0,z.add(W)}return z},h=(I,U,z,L,O,W,ee,ie,Ae,K,ge=.12)=>{let _e=[],Se=[];for(let Ye=0;Ye<=6;Ye++){let Ke=Ye/6,ae=Ae+(K-Ae)*Ke;for(let ye=0;ye<=16;ye++){let Re=ye/16*2*Ii,ke=.5+.5*Math.cos(Re),Pe=ge*ae*Math.sin(Re)*(.35+1.1*Math.sqrt(ke)*(1-.35*ke));_e.push(z+(W-z)*Ke,L+(ee-L)*Ke+Pe*.75,O+(ie-O)*Ke+(ke-.5)*ae)}}for(let Ye=0;Ye<6;Ye++)for(let Ke=0;Ke<16;Ke++){let ae=Ye*17+Ke,ye=ae+16+1;W>z?Se.push(ae,ye,ae+1,ye,ye+1,ae+1):Se.push(ae,ae+1,ye,ye,ae+1,ye+1)}let et=new vt;et.setAttribute("position",new nt(_e,3)),et.setIndex(Se),et.computeVertexNormals();let ze=et.toNonIndexed();return I.add(U,ze)},f=(I,U,z,L,O,W,ee,ie="acier")=>{I.to("gomme",[[O*.6,-W/2],[O*.86,-W/2-.012],[O*.97,-W/2+.02],[O,-W/2+.055],[O,W/2-.055],[O*.97,W/2-.02],[O*.86,W/2+.012],[O*.6,W/2]],U,z,L,"x",40);let K=Math.round(O*46);for(let ge=0;ge<K;ge++){let Ce=ge/K*2*Ii,Ge=ge%2?1:-1;I.add("gomme",new _t(W*.52,ee,O*.13).rotateY(Ge*.42).translate(Ge*W*.24,O+ee*.25,0).rotateX(Ce).translate(U,z,L))}I.to(ie,[[0,W*.1],[O*.2,W*.12],[O*.26,W*.02],[O*.5,-W*.02],[O*.58,W*.3],[O*.62,W*.46],[O*.62,-W*.46],[O*.5,-W*.3],[0,-W*.2]],U,z,L,"x",32);for(let ge=0;ge<6;ge++){let Ce=ge/6*2*Ii;I.add("chrome",new Mn(.018,.018,.03,6).rotateZ(Ii/2).translate(U+W*.13,z+Math.cos(Ce)*O*.17,L+Math.sin(Ce)*O*.17))}},d={moteur:[I=>{I.bo("acier",.5,.14,.72,0,1.33,1.18);for(let U of[1,-1]){I.bo("rouge",.17,.1,.7,U*.19,1.42,1.18,0,0,U*-.5,.035);for(let z=0;z<4;z++){let L=1.45-z*.18;I.tu("chrome",[[U*.24,1.35,L],[U*.36,1.38,L],[U*.47,1.33,L-.02],[U*.55,1.22,L-.07]],.03),I.to("noir",[[0,0],[.024,0],[.024,.012]],U*.555,1.212,L-.075,"x",12)}}I.bo("chrome",.24,.12,.52,0,1.49,1.18),I.bo("alu",.36,.17,.36,0,1.62,1.2,0,0,0,.05),I.bo("noir",.31,.115,.03,0,1.625,1.378);for(let U of[1,-1])I.to("alu",[[.052,0],[.058,.012],[.045,.022]],U*.078,1.625,1.392,"z",18);I.tu("noir",[[.05,1.55,1],[.2,1.52,.86],[.3,1.4,.78]],.018)},I=>{for(let U of[1,-1]){let z=U*.64,L=-.82;I.to("chrome",[[.062,1],[.062,2.28],[.066,2.3]],z,0,L,"y",22),I.to("acier",[[.098,1.28],[.104,1.29],[.104,1.96],[.098,1.97]],z,0,L,"y",22);for(let O=0;O<7;O++)for(let W=0;W<8;W++){let ee=W/8*2*Ii;I.add("noir",new _t(.03,.052,.008).translate(0,0,.1045).rotateY(ee).translate(z,1.36+O*.088,L))}I.tu("chrome",[[z,2.27,L],[z,2.38,L],[z+U*.03,2.47,L-.06],[z+U*.05,2.52,L-.16]],.062,16),I.to("noir",[[0,0],[.055,0]],z+U*.05,2.522,L-.165,"z",16),I.tu("chrome",[[z,1.02,L],[z-U*.02,.8,L+.02],[z-U*.1,.62,L+.2]],.058,14),I.bo("acier",.05,.05,.12,z-U*.02,1.62,L+.1)}I.bo("acier",1.18,.05,.05,0,1.62,-.74)},I=>{I.to("blanc",[[.3,.78],[.345,.8],[.385,.74],[.405,.55],[.41,.2],[.395,-.2],[.355,-.46]],0,1.6,-1.36,"z",44),I.to("chrome",[[.3,.7],[.302,.8],[.332,.832],[.372,.8],[.392,.72]],0,1.6,-1.36,"z",44),I.to("noir",[[.3,.76],[.296,.52],[0,.5]],0,1.6,-1.36,"z",36),I.to("alu",[[0,.76],[.035,.73],[.075,.65],[.092,.56]],0,1.6,-1.36,"z",22),I.to("rouge",[[.411,.3],[.4125,.29],[.4125,.2],[.411,.19]],0,1.6,-1.36,"z",44),I.to("cuivre",[[.345,-.44],[.3,-.62],[.262,-.8],[.254,-.8],[.27,-.6]],0,1.6,-1.36,"z",36),I.to("chaud",[[.262,-.62],[0,-.6]],0,1.6,-1.36,"z",28),I.to("acier",[[.15,-.58],[.1,-.76],[0,-.93]],0,1.6,-1.36,"z",22);for(let L=0;L<12;L++){let O=L/12*2*Ii;I.add("alu",new _t(.01,.05,.34).translate(0,.405,.36).rotateZ(O).translate(0,1.6,-1.36))}for(let L of[.36,-.1]){I.to("acier",[[.412,-.022],[.422,-.02],[.422,.02],[.412,.022]],0,1.6,-1.36+L,"z",44);for(let O of[1,-1])I.tu("acier",[[O*.4,1.6-.12,-1.36+L],[O*.52,1.28,-1.36+L],[O*.6,1.02,-1.36+L]],.026)}I.tu("cuivre",[[.28,1.6-.31,-1.36+.5],[.33,1.6-.27,-1.36+.1],[.3,1.6-.27,-1.36-.35]],.014),I.tu("noir",[[-.25,1.6-.34,-1.36+.5],[-.32,1.6-.29,-1.36+.1],[-.2,1.6-.33,-1.36-.3]],.017),I.bo("acier",.22,.13,.3,.14,1.6-.43,-1.36+.12)}],boost:[I=>{I.to("bleu",[[0,-.36],[.07,-.35],[.115,-.3],[.118,.24],[.09,.31],[.035,.35],[.03,.4]],0,1.2,-.86,"x",26),I.to("chrome",[[.02,.4],[.034,.405],[.034,.45],[.012,.47]],0,1.2,-.86,"x",14);for(let U of[-.2,.14])I.to("noir",[[.119,-.02],[.126,-.02],[.126,.02],[.119,.02]],U,1.2,-.86,"x",26);I.tu("chrome",[[.46,1.2,-.86],[.54,1.24,-.82],[.58,1.38,-.76],[.5,1.4,-.72]],.012),I.to("blanc",[[.119,-.04],[.1195,.05]],-.03,1.2,-.86,"x",26)},I=>{for(let U of[1,-1]){let z=U*.93,L=.47;I.to("chrome",[[0,.6],[.1,.585],[.165,.54],[.178,.5],[.178,-.5],[.165,-.54],[.1,-.585],[0,-.6]],z,L,-.02,"z",32);for(let O of[-.34,0,.34])I.to("acier",[[.179,-.022],[.187,-.02],[.187,.02],[.179,.022]],z,L,O,"z",32);I.to("rouge",[[0,.03],[.045,.03],[.045,0]],z,L+.175,.18,"y",16),I.tu("noir",[[z,L+.1,-.56],[z-U*.05,L+.16,-.7],[z-U*.2,.55,-.82]],.017)}},I=>{for(let U of[1,-1]){let z=U*1.02,L=1.24,O=-1.32;I.to("alu",[[0,.98],[.03,.93],[.1,.72],[.16,.44],[.182,.1],[.176,-.24],[.13,-.62],[.05,-.9],[0,-.95]],z,L,O,"z",30),I.to("rouge",[[0,.982],[.031,.932],[.102,.722],[.12,.64]],z,L,O,"z",30);for(let W=0;W<4;W++){let ee=W*Ii/2+Ii/4;I.add("rouge",new _t(.012,.17,.22).translate(0,.14,-.8).rotateZ(ee).translate(z,L,O))}for(let W of[.22,-.26])I.tu("acier",[[z,L,O+W],[z-U*.18,L-.1,O+W],[z-U*.36,.98,O+W]],.022);I.to("jaune",[[.183,-.03],[.1845,.03]],z,L,O+.1,"z",30)}}],roues:[I=>f(I,0,.46,0,.46,.27,.03),I=>f(I,0,.52,0,.52,.3,.07,"jaune"),I=>{f(I,-.15,.44,0,.44,.2,.012,"alu"),f(I,.15,.44,0,.44,.2,.012,"alu"),I.to("chrome",[[.055,.42],[.055,1.02]],0,0,0,"y",20),I.to("blanc",[[.085,.95],[.092,1],[.092,1.55],[.06,1.58]],0,0,0,"y",22),I.tu("acier",[[0,.6,.07],[0,.82,.19],[0,1.05,.09]],.028),I.bo("acier",.36,.07,.07,0,.44,0)}],blindage:[I=>{for(let U of[1,-1])I.tu("noir",[[U*.36,.44,2.24],[U*.37,.85,2.36],[U*.33,1.16,2.34],[U*.22,1.24,2.32]],.036,12),I.tu("noir",[[U*.36,.62,2.3],[U*.72,.6,2.24],[U*.9,.66,2.05],[U*.92,.92,1.86]],.032,12);I.tu("noir",[[-.22,1.24,2.32],[0,1.25,2.335],[.22,1.24,2.32]],.036,12);for(let U of[.62,.9])I.tu("noir",[[-.37,U,2.33],[0,U,2.39],[.37,U,2.33]],.028,12);I.bo("acier",.86,.13,.12,0,.46,2.3);for(let U of[1,-1])I.to("jaune",[[.075,-.03],[.09,.03],[.09,.05]],U*.19,1.08,2.36,"z",20),I.to("chrome",[[0,.045],[.082,.052]],U*.19,1.08,2.36,"z",20)},I=>{for(let U of[1,-1])I.bo("acier",.035,.46,1.16,U*.775,.88,-.02,0,0,0,.012),I.bo("acier",.035,.4,.62,U*.8,.9,-1,0,0,0,.012),I.boul("chrome",[-.5,-.17,.17,.5].flatMap(z=>[[U*.796,1.06,z-.02],[U*.796,.7,z-.02]]),.018),I.bo("acier",.62,.4,.045,U*.3,.62,2.44,-.28,U*.42,0,.012),I.bo("jaune",.62,.05,.05,U*.3,.8,2.395,-.28,U*.42,0,.01);I.bo("acier",1.26,.1,.03,0,1.7,.5,-.5,0,0,.01);for(let U of[-.42,-.14,.14,.42])I.bo("noir",.022,.36,.022,U,1.5,.6,-.42)},I=>{let U=(z,L,O,W,ee,ie,Ae,K=.02)=>{let Ce=[],Ge=[];for(let et=0;et<=26;et++){let ze=L+(O-L)*et/26;for(let[Ye,Ke]of[[z,W],[z,ee],[z-K,ee],[z-K,W]])Ce.push(Math.sin(ze)*Ye,ie+Math.cos(ze)*Ye,Ke)}for(let et=0;et<26;et++)for(let ze=0;ze<4;ze++){let Ye=et*4+ze,Ke=et*4+(ze+1)%4;Ge.push(Ye,Ke,Ye+4,Ke,Ke+4,Ye+4)}let _e=new vt;_e.setAttribute("position",new nt(Ce,3)),_e.setIndex(Ge);let Se=_e.toNonIndexed();Se.computeVertexNormals(),I.add(Ae,Se)};U(1.2,-.6,.6,.3,-.74,.665,"blanc");for(let z of[.27,-.21,-.7])U(1.206,-.605,.605,z+.03,z-.03,.665,"alu",.03);U(1.2025,-.6,.6,.05,-.04,.665,"rouge",.01),I.boul("chrome",[.27,-.21,-.7].flatMap(z=>Array.from({length:13},(L,O)=>{let W=-.56+O*.0933;return[Math.sin(W)*1.21,.665+Math.cos(W)*1.21,z]})),.01);for(let z of[1,-1]){I.bo("blanc",.03,.46,1.02,z*.845,.89,-.02,0,0,0,.012),I.bo("rouge",.034,.05,1.02,z*.846,.76,-.02,0,0,0,.008);for(let L of[-.3,0,.3])I.to("chrome",[[.075,-.004],[.092,.012],[.074,.022]],z*.852,.97,L-.02,"x",22),I.to("noir",[[0,z*.019],[.074,z*.018]],z*.852,.97,L-.02,"x",22)}}],aero:[I=>{h(I,"noir",-.8,1.52,-2.02,.8,1.52,-2.02,.34,.34,.13);for(let U of[1,-1])I.bo("rouge",.02,.2,.42,U*.81,1.52,-2.02,0,0,0,.008),I.bo("alu",.022,.46,.1,U*.42,1.28,-1.98,.12,0,0,.008)},I=>{let z=[],L=[];for(let ee=0;ee<=14;ee++){let ie=ee/14,Ae=.34-ie*.92,K=1.83+.44*Math.pow(ie,.62),ge=.42+.2*Math.sqrt(ie);for(let Ce of[-1,-.9,0,.9,1])z.push(Ce*ge,K-(Math.abs(Ce)>.95?.12+.3*ie:Math.abs(Ce)>.5?.015:0),Ae)}for(let ee=0;ee<14;ee++)for(let ie=0;ie<4;ie++){let Ae=ee*5+ie;L.push(Ae,Ae+1,Ae+5,Ae+1,Ae+6,Ae+5,Ae,Ae+5,Ae+1,Ae+1,Ae+5,Ae+6)}let O=new vt;O.setAttribute("position",new nt(z,3)),O.setIndex(L);let W=O.toNonIndexed();W.computeVertexNormals(),I.add("bleu",W),I.bo("blanc",1.1,.035,.1,0,2.245,-.5,.25);for(let ee of[-.42,.42])I.bo("acier",.04,.42,.04,ee,2.03,-.5);for(let ee of[-.36,-.12,.12,.36])I.bo("jaune",.1,.03,.04,ee,2.3,-.55)},I=>{for(let U of[1,-1])h(I,"blanc",U*.66,1.36,-.56,U*2.02,1.5,-.92,.86,.5,.13),h(I,"rouge",U*1.76,1.482,-.862,U*2.03,1.508,-.926,.56,.505,.14),I.bo("rouge",.03,.36,.42,U*2.05,1.66,-1,-.3,0,U*-.12,.012),I.bo("acier",.14,.12,.66,U*.68,1.32,-.56),I.tu("acier",[[U*.8,.86,-.6],[U*1.15,1.15,-.64],[U*1.42,1.4,-.72]],.022),I.boul("chrome",Array.from({length:9},(z,L)=>[U*(.8+L*.11),1.442+L*.0115,-.5-L*.029]),.009)}]};function p(){let I=c();I.to("blanc",[[1.22,2.6],[1.25,1.2],[1.24,-1],[1.05,-2.8],[.7,-4.6],[.34,-6.2],[.1,-6.7]],0,1.05,0,"z",30),I.to("rouge",[[1.257,.5],[1.259,.48],[1.257,-.2],[1.254,-.22]],0,1.05,0,"z",30),I.to("noir",[[1.19,2.62],[1.12,.4],[0,.3]],0,1.05,0,"z",26);for(let L=0;L<9;L++){let O=L*.698+.2;I.add("alu",new _t(.34,.03,.5+.5*Math.abs(Math.sin(L*2.7))).rotateX(-.25+.4*Math.sin(L*1.9)).translate(0,1.21,2.75).rotateZ(O).translate(0,1.05,0))}for(let L of[1.9,.95,0,-.95,-1.9])I.to("alu",[[1.262,L-.02],[1.268,L],[1.262,L+.02]].map(O=>[O[0]*(L<-1.5?.95:1),O[1]]),0,1.05,0,"z",30);for(let L of[1,-1])for(let O=0;O<6;O++)I.bo("noir",.05,.3,.22,L*1.19,1.42,1.6-O*.55,0,0,L*.3,.06);h(I,"blanc",.8,1,-.2,5.4,.55,-1.5,2.3,1.2,.1),h(I,"blanc",-.3,1.5,-5.9,-2,1.75,-6.4,1.1,.6,.1),h(I,"blanc",.3,1.5,-5.9,1.7,1.5,-6.3,1.1,.6,.1);{let L=new Oa(new Eo([[-5,0],[-6.4,2.1],[-7.1,2.1],[-6.8,0]].map(O=>new xe(...O))),{depth:.12,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03,bevelSegments:1}).rotateY(-Ii/2).translate(.06,1.5,0);I.add("rouge",L)}I.to("alu",[[.42,.7],[.46,.5],[.44,-.5],[.3,-.9]],3,.55,0,"z",22),I.to("noir",[[.4,.68],[0,.55]],3,.55,0,"z",20);let U=u(I);U.rotation.z=.1;let z=new Ct;return z.add(U),z}let M={},v=(I,U)=>{let z=I+"_"+U;if(!M[z]){let L=c();d[pi[I].id][U](L),M[z]=u(L)}return M[z].clone()},g=null,_=()=>{if(!g){let I=c();f(I,-.13,.44,0,.44,.19,.012,"alu"),f(I,.13,.44,0,.44,.19,.012,"alu"),I.to("blanc",[[0,.26],[.1,.24],[.16,.2]],0,.44,0,"x",24),g=u(I)}return g.clone()};function E(I,U){let z=new Ct,L=v(I,U),O=new Jn().setFromObject(L),W=O.getCenter(bd(0,0,0)),ee=O.getSize(bd(0,0,0)),ie=Math.min(1.25,1.75/Math.max(ee.x,ee.y,ee.z));return L.scale.setScalar(ie),L.position.set(-W.x*ie,-O.min.y*ie,-W.z*ie),z.add(L),z}let x=[{},{moteur:[,[0,0,-1.05],[0,.72,0]],boost:[,,[0,.14,0]],aero:[[0,.62,.02],[0,.32,-.55],[0,0,0]],blindage:[,,[0,.34,-.4]]},{moteur:[,[0,-.12,-.62,.92],[0,-.16,.05]],aero:[[0,-.18,.06],[0,-.26,0],[0,-.18,-.05]],blindage:[,[0,-.1,0],[0,-.26,0]],boost:[[0,-.16,0],,[0,-.14,0]]}],T=x[0],S=[],m=i.rs.map(I=>I.r),b=[],R=null,C=[0,0,0,0,0],N=document.createElement("canvas");N.width=N.height=64;{let I=N.getContext("2d"),U=I.createRadialGradient(32,32,0,32,32,32);U.addColorStop(0,"rgba(255,255,255,1)"),U.addColorStop(.35,"rgba(255,255,255,.45)"),U.addColorStop(1,"rgba(255,255,255,0)"),I.fillStyle=U,I.fillRect(0,0,64,64)}let G=new hi(N),H=(I,U,z,L,O)=>{let W=new Ct;W.position.set(I,U,z);for(let ee=0;ee<7;ee++){let ie=new Un(new Nn({map:G,color:new De(...O).multiplyScalar(1-ee*.1),blending:qn,depthWrite:!1,transparent:!0,fog:!1}));ie.position.z=-ee*.2*L,ie.scale.setScalar(L*(.62-ee*.055)),W.add(ie)}return W};function V(I){C=I;for(let L of S)i.G.remove(L);S.length=0;for(let L of b)L.parent&&L.parent.remove(L);b.length=0,I.forEach((L,O)=>{if(pi[O].id!=="roues")for(let W=0;W<L;W++){if(pi[O].id==="aero"&&W===0&&L>2)continue;let ee=v(O,W),ie=T[pi[O].id]&&T[pi[O].id][W];ie&&(ee.position.set(ie[0],ie[1],ie[2]),ie[3]&&ee.scale.setScalar(ie[3])),i.G.add(ee),S.push(ee)}});let U=I[2],z=[1,1.1,1.2,1.2][U];if(i.rs.forEach((L,O)=>{m[O].visible=!U;let W=L.position.x>0?1:-1;if(U){let ee=U===3?_():v(2,U-1),ie=[0,.46,.52,.44][U],Ae=new Ct;ee.position.y=-ie;let K=new Ct;K.add(ee),K.scale.setScalar(.4*z/ie),K.rotation.y=W>0?0:Ii,Ae.add(K),m[O].parent.add(Ae),b.push(Ae),L.r2=Ae}else L.r2=null}),i.leve=.4*(z-1),R&&i.G.remove(R),R=new Ct,I[0]>2)R.add(H(0,1.6+((T.moteur&&T.moteur[2]||[0,0])[1]||0),-2.2,1.25,[2.6,1.2,.35]));else if(I[0]>1)for(let L of[1,-1])R.add(H(L*.69,2.52,-1,.5,[2.4,1,.25]));else if(I[0])for(let L of[1,-1])R.add(H(L*.57,1.2,1.05,.34,[2.2,.9,.25]));i.G.add(R),R.visible=!1}return{lot:c,maille:u,pneu:f,mt:a,route:E,avion:p,hal:G,installe:V,modele(I){T=x[I]},fait:v,maj(I,U,z){if(R){if(R.visible=U>0,U){let L=.8+.35*Math.random();R.children.forEach(O=>O.scale.setScalar(L))}a.chaud.emissiveIntensity+=((U?7:.5)-a.chaud.emissiveIntensity)*Math.min(1,I*6);for(let L of i.rs)L.r2&&(L.r2.rotation.x=i.rot||0)}}}}function O0(i,e,t,n){let s=new Ct,{lot:r,maille:o,pneu:a,mt:c,hal:l}=e,u=r(),h=1.25,f=6.5,d=2.25,p=4.1;u.bo("acier",d*2,.2,f*2,0,h-.1,0);for(let x of[1,-1])u.bo("noir",.16,.3,f*2-.6,x*.62,h-.34,0),u.bo("rouge",.1,.12,f*2,x*(d-.02),h-.12,0);u.bo("blanc",.12,p,f*2,-d,h+p/2,0),u.bo("blanc",d*2,p,.12,0,h+p/2,f),u.bo("blanc",d*2+.12,.14,f*2+.1,0,h+p+.05,0);for(let x=0;x<14;x++)u.bo("alu",.05,p-.1,.07,-d-.07,h+p/2,-f+.45+x*.94,0,0,0,.01);for(let x of[1,-1])for(let T of[h+.02,h+p])u.bo("alu",.13,.16,f*2+.12,x*d,T,0);for(let x of[1,-1])u.bo("alu",.16,p,.16,x*d,h+p/2,-f);u.bo("alu",d*2,.18,.16,0,h+p,-f),u.bo("acier",.05,p-.3,f*2-.4,-d+.1,h+p/2,0);for(let x=0;x<13;x++)u.bo("noir",d*2-.3,.012,.05,0,h+.006,-f+.5+x*1,0,0,0,.004);u.bo("jaune",.07,.014,f*2-1,1.55,h+.008,0,0,0,0,.004),u.bo("jaune",.07,.014,f*2-1,-1.45,h+.008,0,0,0,0,.004);for(let x of[1.55,2.25,2.95])u.bo("alu",.42,.05,4.6,-d+.36,h+x,2.6);for(let x of[.4,4.8])u.bo("alu",.4,2.6,.05,-d+.36,h+1.7,x);let M=["rouge","bleu","jaune","noir","cuivre"];for(let x=0;x<15;x++){let T=[1.55,2.25,2.95][x%3],S=.75+x*.93%3.9,m=M[x%5];x%2?u.bo(m,.26,.24+.06*(x%4),.34,-d+.36,h+T+.16,S):u.to(m==="jaune"?"alu":m,[[0,0],[.12,0],[.12,.3],[.05,.34],[0,.34]],-d+.36,h+T+.03,S,"y",16)}u.bo("rouge",.55,.95,1.5,-d+.42,h+.5,-2.4,0,0,0,.04);for(let x=0;x<4;x++)u.bo("chrome",.02,.03,1.1,-d+.71,h+.24+x*.21,-2.4);u.bo("acier",.6,.05,1.6,-d+.42,h+1,-2.4),u.bo("noir",.05,1.1,1.9,-d+.15,h+1.85,-2.4);for(let x=0;x<9;x++)u.bo(x%3?"chrome":"rouge",.03,.3+.1*(x%4),.055,-d+.2,h+1.9-x%2*.08,-3.15+x*.19,0,0,0,.01);for(let x=0;x<3;x++)a(u,-d+.45,h+.36,-4.6-x*0+x*0,.36,.24,.02);for(let x=0;x<3;x++)u.to("gomme",[[.2,-.11],[.36,-.1],[.38,0],[.36,.1],[.2,.11]],-d+.55,h+.13+x*.24,-5.6,"y",28);u.tu("noir",[[-1.6,h+p-.1,5.6],[-1.5,h+3,5.7],[-1.3,h+2.3,5.6]],.02),u.to("jaune",[[0,-.1],[.09,-.08],[.09,.14],[.03,.18]],-1.3,h+2.2,5.6,"y",14);for(let x of[-4.6,-1.5,1.6,4.7])for(let T of[-1.2,.9])u.bo("noir",.2,.06,1.5,T,h+p-.06,x);for(let x of[1,-1]){for(let T of[-4.9,-3.7])for(let S of[d-.25,d-.62])a(u,x*S,.55,T,.55,.3,.018,"alu");for(let T of[7.5,8.75])for(let S of[1.02,1.36])a(u,x*S,.55,T,.55,.3,.018,"alu");a(u,x*1.18,.55,11.9,.55,.32,.018,"chrome"),u.bo("noir",.05,.5,.7,x*(d-.4),.55,-5.8);for(let T of[-4.3])u.bo("noir",.8,.05,2.9,x*(d-.45),1.16,T)}u.bo("noir",1,.26,6.4,0,.82,9.6),u.bo("rouge",2.36,2.35,2,0,2.25,8.55,0,0,0,.14),u.bo("rouge",2.3,.85,2.2,0,3.65,8.4,.07,0,0,.22),u.bo("rouge",1.72,1.18,2.7,0,1.8,10.85,.035,0,0,.2),u.bo("noir",2.06,.72,.05,0,2.86,9.56,-.1);for(let x of[1,-1])u.bo("noir",.04,.7,.95,x*1.18,2.8,8.95),u.bo("rouge",.62,.42,1.7,x*1.1,1.22,11.75,.06,0,0,.16),u.bo("chrome",.1,.36,.24,x*1.52,2.75,9.55),u.tu("chrome",[[x*1.2,2.6,9.35],[x*1.5,2.6,9.5]],.018),u.to("chrome",[[.085,.9],[.085,4.5],[.1,4.52]],x*1.3,0,7.35,"y",18),u.to("acier",[[.13,1.7],[.135,1.72],[.135,3.2],[.13,3.22]],x*1.3,0,7.35,"y",18),u.to("chrome",[[0,.62],[.26,.6],[.29,.52],[.29,-.52],[.26,-.6],[0,-.62]],x*1.18,.92,10.05,"z",26),u.to("lampe",[[0,.05],[.14,.02],[.15,0]],x*.98,1.52,12.63,"z",18),u.to("chrome",[[.15,0],[.19,.03],[.19,-.12]],x*.98,1.52,12.61,"z",18);u.bo("chrome",1.3,1.05,.07,0,1.78,12.22);for(let x=0;x<8;x++)u.bo("noir",.05,.9,.03,-.49+x*.14,1.78,12.26);u.bo("chrome",2.55,.42,.18,0,.82,12.72,0,0,0,.05);for(let x=0;x<5;x++)u.bo("lampe",.16,.06,.05,-.8+x*.4,4.13,9.35);u.to("noir",[[0,0],[.45,0],[.45,.08],[0,.1]],0,1.02,7.9,"y",24),s.add(o(u,.21));{let x=r();for(let T of[-4.6,-1.5,1.6,4.7])for(let S of[-1.2,.9])x.bo("neon",.12,.03,1.35,S,h+p-.1,T);for(let T of[-f+.2])x.bo("neon",d*2-.6,.04,.05,0,h+p-.16,T);s.add(o(x))}{let x=r();for(let S of[1,-1])x.bo("acier",1.25,.1,5.35,S*.98,0,-2.62);for(let S=0;S<13;S++)x.bo("jaune",3.1,.03,.05,0,.06,-.3-S*.4,0,0,0,.006);let T=o(x);T.position.set(0,h-.04,-f),T.rotation.x=-.232,s.add(T)}let v=new Ct;v.position.set(d,h+p,0);{let x=r();x.bo("blanc",.1,p-.06,f*2-.2,0,-p/2,0);for(let R=0;R<13;R++)x.bo("alu",.05,p-.3,.06,-.06,-p/2,-f+.7+R*.97,0,0,0,.01);x.bo("rouge",.02,.34,f*2-.2,.055,-p+.42,0,0,0,0,.004),v.add(o(x,.17));let T=document.createElement("canvas");T.width=1024,T.height=256;let S=T.getContext("2d");S.fillStyle="#1a1410",S.font='800 190px "Inter Tight",sans-serif',S.textAlign="center",S.textBaseline="middle",S.fillText("GARAGE",512,136);let m=new hi(T);m.colorSpace=Bt,m.anisotropy=8;let b=new gt(new bn(8.4,2.1),ft(new xt({map:m,transparent:!0,roughness:.8,polygonOffset:!0,polygonOffsetFactor:-2}),{k:"std"}));b.rotation.y=Math.PI/2,b.position.set(.062,-1.75,0),v.add(b);for(let R of[-5.6,5.6]){let C=r();C.to("chrome",[[.03,0],[.03,1.7]],0,0,0,"y",10),v.add((()=>{let N=o(C);return N.position.set(-.1,-1.9,R),N.rotation.z=.25,N})())}}s.add(v);let g=[];for(let[x,T,S]of[[d-.2,h+p+.45,-f+.2],[-d+.2,h+p+.45,-f+.2],[0,4.55,8.6]]){let m=new Un(new Nn({map:l,color:new De(2.4,1,.15),blending:qn,depthWrite:!1,transparent:!0,fog:!1}));m.position.set(x,T,S),m.scale.setScalar(2.1),s.add(m),g.push(m)}let _=new Un(new Nn({map:l,color:new De(1.5,1.15,.75),blending:qn,depthWrite:!1,transparent:!0,opacity:.5,fog:!1}));_.position.set(0,h+2.2,-f+.6),_.scale.set(4.2,4.4,1),s.add(_),s.traverse(x=>{x.isMesh&&(x.castShadow=n>1,x.receiveShadow=!0)}),s.visible=!1,i.add(s);let E={G:s,k:null,x:0,y:0,z:0,a:0,ov:0,murs:[[0,0,d+.1,f+.1],[0,10,1.35,2.9]],poser(x,T,S,m){E.k=x;let[b,R]=Ri(S,-12.5*m);E.x=b,E.z=R,E.a=Math.atan(gn(S))+(m>0?0:Math.PI);let C=-9;for(let N of[-12,-6,0,6,12])C=Math.max(C,On(b+Math.sin(E.a)*N,R+Math.cos(E.a)*N));E.y=C+.08,s.position.set(b,E.y,R),s.rotation.y=E.a,s.visible=!0,T.pads.value[2].set(b,R,15),T.pads.value[3].set(b-Math.sin(E.a)*15,R-Math.cos(E.a)*15,9),E.ouvre(0)},ouvre(x){E.ov=x;let T=x*x*(3-2*x);v.rotation.z=T*1.72},maj(x,T){g.forEach((S,m)=>S.material.opacity=.25+.75*Math.pow(Math.max(0,Math.sin(T*5+m*2.1)),4)),_.material.opacity=E.cache?0:.42*(1-E.ov)}};return E}var lt,mi,Zt={},Sd=!0,B0=(i=2,e=0)=>{let t=lt.createBuffer(1,lt.sampleRate*i,lt.sampleRate),n=t.getChannelData(0),s=0;for(let r=0;r<n.length;r++){let o=Math.random()*2-1;e?(s=(s+.02*o)/1.02,n[r]=s*3.4):n[r]=o}return t},lc=(i,e,t,n=.7)=>{let s=lt.createBufferSource();s.buffer=i,s.loop=!0;let r=lt.createBiquadFilter();r.type=e,r.frequency.value=t,r.Q.value=n;let o=lt.createGain();return o.gain.value=0,s.connect(r).connect(o).connect(mi),s.start(0,Math.random()*2),{s,F:r,g:o}},Mt={init(){if(lt){lt.resume();return}let i=window.AudioContext||window.webkitAudioContext;if(!i)return;lt=new i;let e=lt.createDynamicsCompressor();e.threshold.value=-14,mi=lt.createGain(),mi.gain.value=Sd?.9:0,mi.connect(e).connect(lt.destination);let t=B0(3),n=B0(4,1);Zt.bl=t,Zt.br=n,Zt.vent=lc(t,"bandpass",420,.6),Zt.siffle=lc(t,"bandpass",900,7),Zt.gronde=lc(n,"lowpass",140),Zt.train=lc(n,"bandpass",75,1.4),Zt.route=lc(t,"lowpass",500);let s=lt.createGain(),r=lt.createBiquadFilter();s.gain.value=0,r.type="lowpass",r.frequency.value=420,Zt.o=[["sawtooth",1],["square",.5],["sawtooth",1.5]].map(([c,l])=>{let u=lt.createOscillator();u.type=c,u.m=l,u.frequency.value=40*l;let h=lt.createGain();return h.gain.value=c==="square"?.5:.3,u.connect(h).connect(r),u.start(),u}),r.connect(s).connect(mi),Zt.mot={g:s,f:r};let o=lt.createGain();o.gain.value=0;let a=lt.createBiquadFilter();a.type="lowpass",a.frequency.value=320;for(let c of[55,82.4,110.3,54.6]){let l=lt.createOscillator();l.type="sawtooth",l.frequency.value=c,l.connect(a),l.start()}a.connect(o).connect(mi),Zt.nappe={g:o,f:a}},muet(i){Sd=!i,mi&&mi.gain.setTargetAtTime(Sd?.9:0,lt.currentTime,.05)},pause(i){lt&&(i?lt.suspend():lt.resume())},maj(i){if(!lt)return;let e=lt.currentTime,t=(r,o,a=.12)=>r.setTargetAtTime(o,e,a),n=i.pres,s=.5+.5*Math.sin(e*1.3)*Math.sin(e*.47);t(Zt.vent.g.gain,.05+.2*i.vent*(.6+.6*s)),t(Zt.vent.F.frequency,330+300*i.vent*s+260*n),t(Zt.siffle.g.gain,.05*i.vent*s),t(Zt.siffle.F.frequency,700+500*s),t(Zt.gronde.g.gain,.25+1.7*n),t(Zt.gronde.F.frequency,90+260*n),t(Zt.train.g.gain,2.4*n*n*(.75+.25*Math.sin(e*9))),t(Zt.route.g.gain,i.jeu*Math.min(.16,i.v*.0045)*(i.champ?1.9:1)),t(Zt.mot.g.gain,i.jeu*(.055+.05*i.gaz));for(let r of Zt.o)t(r.frequency,(30+i.rpm*62)*r.m,.06);t(Zt.mot.f.frequency,260+i.rpm*900,.06),t(Zt.nappe.g.gain,i.jeu*(.012+.03*n),.5),t(Zt.nappe.f.frequency,180+500*n,.5)},coup(i=1,e=180){if(!lt)return;let t=lt.currentTime,n=lt.createBufferSource();n.buffer=Zt.br;let s=lt.createBiquadFilter(),r=lt.createGain();s.type="lowpass",s.frequency.setValueAtTime(e*6,t),s.frequency.exponentialRampToValueAtTime(e,t+.3),r.gain.setValueAtTime(1.6*i,t),r.gain.exponentialRampToValueAtTime(.001,t+.6),n.connect(s).connect(r).connect(mi),n.start(t,Math.random()*2),n.stop(t+.7)},bois(i=12){if(!lt)return;let e=lt.currentTime;for(let t=0;t<i;t++){let n=lt.createBufferSource();n.buffer=Zt.bl;let s=lt.createBiquadFilter(),r=lt.createGain(),o=e+Math.random()*2.6;s.type="bandpass",s.frequency.value=300+Math.random()*1500,s.Q.value=3,r.gain.setValueAtTime(.7*Math.random(),o),r.gain.exponentialRampToValueAtTime(.001,o+.05+Math.random()*.14),n.connect(s).connect(r).connect(mi),n.start(o,Math.random()*2),n.stop(o+.25)}},tonnerre(i=1){if(!lt)return;let e=lt.currentTime+i,t=lt.createBufferSource();t.buffer=Zt.br,t.loop=!0;let n=lt.createBiquadFilter(),s=lt.createGain();n.type="lowpass",n.frequency.setValueAtTime(900,e),n.frequency.exponentialRampToValueAtTime(90,e+2.5),s.gain.setValueAtTime(.001,e),s.gain.linearRampToValueAtTime(1.5,e+.05);for(let r=1;r<7;r++)s.gain.linearRampToValueAtTime((1.3-.18*r)*(.4+Math.random()*.7),e+r*.4);s.gain.linearRampToValueAtTime(.001,e+3.6),t.connect(n).connect(s).connect(mi),t.start(e),t.stop(e+3.7)},bip(i=660,e=.12,t=.12){if(!lt)return;let n=lt.currentTime,s=lt.createOscillator(),r=lt.createGain();s.type="triangle",s.frequency.setValueAtTime(i,n),s.frequency.exponentialRampToValueAtTime(i*1.5,n+e),r.gain.setValueAtTime(t,n),r.gain.exponentialRampToValueAtTime(.001,n+e*2),s.connect(r).connect(mi),s.start(n),s.stop(n+e*2.1)},sirene(i=6){if(!lt)return;let e=lt.currentTime,t=lt.createOscillator(),n=lt.createGain(),s=lt.createBiquadFilter();s.type="lowpass",s.frequency.value=900,t.type="sawtooth",t.frequency.setValueAtTime(180,e),t.frequency.linearRampToValueAtTime(560,e+2.2),t.frequency.setValueAtTime(560,e+i-2),t.frequency.linearRampToValueAtTime(190,e+i),n.gain.setValueAtTime(.001,e),n.gain.linearRampToValueAtTime(.055,e+1.5),n.gain.setValueAtTime(.055,e+i-1.5),n.gain.linearRampToValueAtTime(.001,e+i),t.connect(s).connect(n).connect(mi),t.start(e),t.stop(e+i)}};var qe=i=>document.getElementById(i),as=(i=0,e=0,t=0)=>new k(i,e,t),Tt=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),Ie=(i=1,e=0)=>e+Math.random()*(i-e),on=(i,e,t)=>i+(e-i)*t,hn=(i,e)=>1-Math.exp(-i*e),W0="avantlimpact",be={q:0,son:1,cat:0,pr:{}};try{Object.assign(be,JSON.parse(localStorage.getItem(W0)||"{}")),be.pr=be.pr||{}}catch{}be.lv=(be.lv||[0,0,0,0,0]).slice(0,5);be.eq=(be.eq||be.lv).slice(0,5);be.pi&&(be.fe=(be.fe||0)+be.pi.reduce((i,e)=>i+e,0),delete be.pi);be.fe=be.fe||0;be.co=be.co||0;be.mo=be.mo||0;be.cos=be.cos||[0,1,2];be.mos=be.mos||[0];be.su=be.su||0;be.k=be.k||0;var rn=null,Fs=()=>{try{localStorage.setItem(W0,JSON.stringify(be))}catch{}},xc=new URLSearchParams(location.search),q0=matchMedia("(pointer:coarse)").matches,mb=[{n:"EF1",t:"Premier signe",L:1900,w:11,kmh:150,vt:27,pl:4,ch:0,dg:"Le vent se l\xE8ve. Rejoins l\u2019abri."},{n:"EF2",t:"Terre arrach\xE9e",L:2300,w:15,kmh:200,vt:28.5,pl:6,ch:1,dg:"Des d\xE9bris tombent du ciel."},{n:"EF3",t:"La ferme s\u2019envole",L:2700,w:19,kmh:265,vt:30,pl:8,ch:2,dg:"Elle avale tout et grossit. Garde du boost."},{n:"EF4",t:"Mur de poussi\xE8re",L:3100,w:24,kmh:330,vt:31,pl:10,ch:3,dg:"On ne voit plus l\u2019horizon."},{n:"EF5",t:"Fin du monde",L:3600,w:30,kmh:480,vt:32,pl:12,ch:4,dg:"Personne n\u2019en est jamais revenu."}],Uu=(i,e,t)=>i.map((n,s)=>({n:"Niveau "+(s+1),t:n,L:1900+s*450,vt:27.4+s*.95,pl:5+s*2,dg:e[s],val:t[s]})),ju=[{id:"tornade",n:"Tornade",p:"La tornade est derri\xE8re toi. Roule le plus loin possible.",mort:"Emport\xE9",but:"l\u2019abri",niv:mb},{id:"tsunami",n:"Tsunami",p:"La mer arrive. Roule le plus loin possible.",mort:"Englouti",cri:"La vague te rattrape !",vu:i=>i+" m de haut",niv:Uu(["La mer se retire","Mar\xE9e noire","La c\xF4te dispara\xEEt","M\xE9gatsunami"],["Prends la route de la colline.","Des conteneurs barrent la route.","Elle est plus rapide que pr\xE9vu.","Trente m\xE8tres d\u2019eau derri\xE8re toi."],[14,19,24,31])},{id:"volcan",n:"Volcan",p:"La montagne explose. La nu\xE9e br\xFBle tout.",mort:"Br\xFBl\xE9 par la nu\xE9e",cri:"La nu\xE9e te rattrape !",vu:i=>i+" \xB0C",niv:Uu(["Le r\xE9veil","Pluie de feu","Nu\xE9e ardente","Super-\xE9ruption"],["\xC9vite les roches en feu.","Regarde le ciel.","La nu\xE9e descend du volcan.","Tout le ciel s\u2019enflamme."],[420,610,820,1080])},{id:"seisme",n:"S\xE9isme",p:"La ville s\u2019ouvre en deux sous tes roues.",mort:"Tomb\xE9 dans la faille",cri:"Le sol s\u2019effondre !",vu:i=>"Magnitude "+String(i).replace(".",","),niv:Uu(["Premi\xE8re secousse","La rue se fend","Tout s\u2019\xE9croule","La grande faille"],["Contourne les fissures.","En boost, tu peux sauter les fissures.","Les immeubles tombent sur la route.","Il ne restera rien de la ville."],[6.4,7.2,8.1,9.3])},{id:"avalanche",n:"Avalanche",p:"Toute la montagne se d\xE9croche.",mort:"Enseveli",cri:"La neige te rattrape !",vu:i=>i+" km/h",niv:Uu(["La plaque se d\xE9tache","Blocs de glace","Mur blanc","La montagne s\u2019effondre"],["Descends vers l\u2019abri.","Des blocs tombent sur la route.","Garde du boost.","Plus rien ne l\u2019arr\xEAte."],[160,220,290,370])}],ve=0,ai=null,ar=qe("c"),Wt=new Ru({canvas:ar,antialias:!1,powerPreference:"high-performance",stencil:!1}),zd="";try{let i=Wt.getContext(),e=i.getExtension("WEBGL_debug_renderer_info");zd=e?i.getParameter(e.UNMASKED_RENDERER_WEBGL):""}catch{}var gb=/Mali-(4|T|G3|G5[12])|Adreno.*\b[2-5]\d\d\b|PowerVR|Intel.*HD/i.test(zd)||(navigator.deviceMemory||8)<=3,Sn=+xc.get("q")||be.q||(gb?1:q0?2:3);Wt.toneMapping=Ei;Wt.shadowMap.enabled=Sn>1;Wt.shadowMap.type=Ir;var Ot=new _r;Ot.fog=new ba(9071176,.002);var mt=new _n(58,1,.15,2600),xi=new Zs(16761466,4.6);Ot.add(xi,xi.target);if(Sn>1){xi.castShadow=!0,xi.shadow.mapSize.set(Sn>2?2048:1024,Sn>2?2048:1024);let i=xi.shadow.camera;i.left=i.bottom=-34,i.right=i.top=34,i.near=1,i.far=160,xi.shadow.bias=-6e-4,xi.shadow.normalBias=.05}var dc=new Ga(10126712,5913634,1.05);Ot.add(dc);var Od=new Zs(12372223,0);Od.position.set(-.3,1,.5);Ot.add(Od);var xb={type:ti,samples:Sn>1?4:0},Hu=new Fn(4,4,xb),nr=new Fn(4,4,{type:ti,depthBuffer:!1}),Rd=nr.clone(),vb=nr.clone(),_b=new Rs(-1,1,1,-1,0,1),Bd=new gt(new bn(2,2)),X0=new _r;Bd.frustumCulled=!1;X0.add(Bd);var Hd="varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",uc=(i,e)=>{Bd.material=i,Wt.setRenderTarget(e),Wt.render(X0,_b)},Qs=new tn({uniforms:{a:{value:null},p:{value:new xe},s:{value:1}},vertexShader:Hd,depthTest:!1,fragmentShader:"varying vec2 u;uniform sampler2D a;uniform vec2 p;uniform float s;void main(){vec3 c=vec3(0.);float w=0.;for(int i=-5;i<=5;i++){float k=exp(-float(i*i)/9.);vec3 q=texture2D(a,u+p*float(i)).rgb;if(s>.5){float l=max(q.r,max(q.g,q.b));q*=smoothstep(1.0,2.4,l);q=min(q,vec3(9.));}c+=q*k;w+=k;}gl_FragColor=vec4(c/w,1.);}"}),cs=new tn({uniforms:{a:{value:null},b:{value:null},t:Ue.t,ex:{value:1},vi:{value:0},no:{value:0},px:{value:new xe},bl:{value:Sn>1?1:0},de:{value:0}},vertexShader:Hd,depthTest:!1,fragmentShader:`varying vec2 u;uniform sampler2D a,b;uniform float t,ex,vi,no,bl,de;uniform vec2 px;float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
 void main(){vec2 q=u-.5;vec3 c;if(vi>.01){c=vec3(0.);for(int i=0;i<6;i++)c+=texture2D(a,u-q*vi*.018*float(i)*dot(q,q)*4.).rgb;c/=6.;}else c=texture2D(a,u).rgb;c+=texture2D(b,u).rgb*.55*bl;c*=ex;
 c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14);float l=dot(c,vec3(.2126,.7152,.0722));
 c=mix(vec3(l),c,.90);c=mix(c*vec3(.97,.98,.99)+vec3(.002,.002,.003),c*vec3(1.06,1.0,.90),smoothstep(.04,.55,l));c=pow(max(c,0.),vec3(1./2.2));c=mix(c,c*c*(3.-2.*c),.42);
 float r=dot(q,q);c*=1.-smoothstep(.10,.62,r)*.62;c=mix(c,c*vec3(.75,.30,.22),de*smoothstep(.12,.5,r));c+=(h(u*px+fract(t)*91.)-.5)*.034;c*=1.-no;gl_FragColor=vec4(c,1.);}`}),Br=1,Hr=1,kr=1,ir=Sn>2?1.5:Sn>1?/Apple/.test(zd)?1.6:1.25:.8,Cd=()=>mt.aspect<1?68:Math.min(56,2*Math.atan(1/mt.aspect)*180/Math.PI*1.04);function qu(){Hr=ar.clientWidth||innerWidth,kr=ar.clientHeight||innerHeight,Br=Math.min(devicePixelRatio||1,ir);let i=Math.round(Hr*Br),e=Math.round(kr*Br);Wt.setPixelRatio(1),Wt.setSize(i,e,!1),Hu.setSize(i,e);let t=Math.max(2,i>>2),n=Math.max(2,e>>2);nr.setSize(t,n),Rd.setSize(t,n),vb.setSize(t,n),cs.uniforms.px.value.set(i,e),mt.aspect=Hr/kr,mt.fov=Cd(),mt.updateProjectionMatrix()}var Xu=()=>{(scrollX||scrollY)&&scrollTo(0,0),(ar.clientWidth!==Hr||ar.clientHeight!==kr)&&qu()};window.ResizeObserver&&new ResizeObserver(Xu).observe(ar);for(let i of["resize","orientationchange","pageshow","fullscreenchange"])addEventListener(i,()=>{Xu();for(let e of[80,300,700,1500])setTimeout(Xu,e)});window.visualViewport&&visualViewport.addEventListener("resize",Xu);var pc=new Fn(320,96,{type:ti}),Ns=new _n(34,3.4,.5,2e3),Y0=new tn({uniforms:{a:{value:pc.texture}},vertexShader:Hd,depthTest:!1,fragmentShader:"varying vec2 u;uniform sampler2D a;void main(){vec3 c=texture2D(a,vec2(1.-u.x,u.y)).rgb*1.15;c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14);c=pow(c,vec3(1./2.2));gl_FragColor=vec4(c,1.);}"}),w={mode:"charge",niv:0,t:0,tm:0},y={x:0,y:0,z:0,a:0,vx:0,vz:0,v:0,st:0,gaz:1,sante:100,boost:50,bo:0,rx:0,rz:0,vy:0,h:0,air:0,inv:0,champ:0},un={g:0,d:0,f:0,b:0,ar:0},Ee={x:0,z:260,vx:0,vz:0,ph:"suit",t:0,cote:1,gap:150,w:18},Pt,En,rr,Dt,Z0=[],vi=[],Or=0,tr=0,gi=as(0,3,-9),er=as(0,1,10),us=0;var zu=3,hc=60,yb=0,ki,Ds=i=>{let[e,t]=Ri(i,0);return e};function Tn(i,e="",t=2.6,n=""){let s=qe("msg");s.innerHTML=`<b>${i}</b>${e?`<span>${e}</span>`:""}`,s.className="on "+n,clearTimeout(Tn.k),Tn.k=setTimeout(()=>s.className=n,t*1e3)}function Mb(){for(let i of vi)Ot.remove(i.m);vi=[]}var Wo={arbre:[3,1],conteneur:[2.7,2],barque:[2.3,1.75],voiture:[2,1.75]},K0=[["paille","paille","arbre","caisse","tole"],["conteneur","barque","voiture","arbre","caisse","barque"],["arbre","bloc","arbre","voiture","bloc"],["voiture","bloc","caisse","bloc","voiture"],["rocher","arbre","rocher","voiture","arbre"]];function Gr(i,e,t,n=0){let s=Pt.types[i](),[r,o]=Ri(e,t),a={k:i,m:s,x:r,z:o,r:{paille:1,arbre:2.6,tole:1,jerry:.9,caisse:.8,bombe:1.1,bloc:1.1,rocher:1.2,conteneur:2.8,barque:2.4,voiture:2.2,piece:.9,avion:3}[i],h:{paille:.83,arbre:.32,tole:.12,jerry:.12,caisse:.5,bombe:.7,bloc:.6,rocher:1,conteneur:1.22,barque:.5,voiture:0,piece:0,avion:-.25}[i],y:0,vx:0,vz:0,vy:0,vol:0,ry:Ie(6.28),w:Ie(3,-3)};if(a.y=Dn(r,o)+a.h,n){a.vol=1,a.y+=n,a.vy=-2;let c=Ie(1);a.w=Ie(6,3)}return i==="arbre"&&(a.ry=Math.atan(gn(o))+Ie(.5,-.5)),Wo[i]&&i!=="arbre"&&(a.ry=Math.atan(gn(o))+Math.PI/2+Ie(.35,-.35)),i==="paille"&&(a.ry=Ie(.6,-.6)),i==="tole"&&(s.rotation.x=-1.5),s.position.set(r,a.y,o),s.rotation.y=a.ry,Ot.add(s),vi.push(a),a}var fn=3e3,bb=[0,1,3,4,2],Vr=["Les Grandes Plaines","La C\xF4te Grise","Le Mont Cendre","La Ville Morte","Le Col Blanc"],mc=["tornade","tsunami","volcan","s\xE9isme","avalanche"],fc=i=>{let e=Math.sin(i*91.7+3.1)*43758.5453;return e-Math.floor(e)},Id=(i,e,t)=>(t=Tt((t-i)/(e-i)),t*t*(3-2*t)),os=i=>Math.floor((i+fn/2)/fn),ls=i=>bb[(i%5+5)%5],Mc=i=>i?Tt(Math.floor(1+Math.abs(i)*.55+fc(i)*1.3),1,5):1,$u=i=>{let e=((i+fn/2)%fn+fn)%fn;return Math.min(e,fn-e)},j0=1300,Sb=Math.random()*1e3,$0=i=>{let e=Math.sin(i*47.3+Sb)*43758.5453;return e-Math.floor(e)},hs=i=>{let e=i*j0+($0(i)-.5)*900,t=((e+fn/2)%fn+fn)%fn;return t<240?e+=240-t:t>fn-240&&(e-=t-(fn-240)),e},J0=i=>$0(i+.37)<.5?1:-1,Zo=i=>{let e=Math.round(i/j0),t=e,n=1e9;for(let s of[e-1,e,e+1]){let r=Math.abs(hs(s)-i);r<n&&(n=r,t=s)}return t},Lt=null,kd=i=>Lt.poser(i,Ue,hs(i),J0(i)),Gd=i=>{ai.vz={x:wi(i*fn)+1050,z:i*fn+1500}};function Pd(i=be.k){Mb(),qo.clear(),w.nv=be.eq.slice(),rn&&rn.installe(w.nv),cs.uniforms.no.value=0,st.fin.x=1e9;let e=hs(i)-26;Object.assign(y,{x:Ds(e),z:e,a:Math.atan(gn(e)),vx:0,vz:0,v:0,st:0,sante:100,boost:100,bo:0,h:0,vy:0,air:0,rx:0,rz:0,inv:0,capt:0,cp:null,saut:0,lev:0}),y.y=Dn(y.x,y.z),Dt.G.visible=!0,Dt.G.scale.setScalar(1),jo(Ie(30,22)),kd(i),w.zi=os(e),w.cap=Math.atan(gn(e)),w.ma=0,w.gain=[],Pt.tombe.clear(),Pt.pots.forEach(t=>t.i=-1),eg(1)}var ku=64,qo=new Map,Q0=new Set,Eb=i=>()=>{i|=0,i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296};function H0(i,e,t,n,s){if(Q0.has(i))return;w.pq=[n,s-1];let r=Gr("piece",e,t);return r.slot=n,r.tier=s,r.id=i,r}function Tb(i){let e=Eb(i*7919+13),t=(i+.5)*ku,n=[];if(qo.set(i,n),Math.abs(t-hs(Zo(t)))<46||$u(t)<30)return;let s=os(t),r=ls(s),o=Mc(s),a=vi.length,c=()=>{let l=e();return Tt(Math.round(.75+o*.45+(l-.5)*1.5),1,3)};if(e()<.3+.05*o){let l=K0[r],u=l[Math.floor(e()*l.length)],h=e()<.5?1:-1;Gr(u,t+e()*20-10,u==="arbre"?h*2.6:Wo[u]?h*(2.1+e()*.7):h*(.6+e()*2.1))}if(e()<.34&&Gr("jerry",t+e()*24+8,e()*4.8-2.4),e()<.3){let l=e()<.5,u=e()<.5?1:-1;H0(i+"a",t-e()*24,l?u*(16+e()*(r===3?14:120)):e()*5-2.5,Math.floor(e()*5),l?Math.min(3,c()+(e()<.3?1:0)):c())}if(r!==3&&e()<.03+.014*o){let l=e()<.5?1:-1,u=l*(17+e()*45),h=Gr("avion",t,u);h.ry=h.m.rotation.y=e()*6.28;for(let f of[0,1])H0(i+"v"+f,t+(f?7:-6),u-l*6.5,Math.floor(e()*5),Math.min(3,Math.max(2,c()+1)))}for(let l=a;l<vi.length;l++)vi[l].c=i,n.push(vi[l])}function eg(i){let e=Math.cos(y.a)>=0,t=Math.floor((y.z-(e?300:430))/ku),n=Math.floor((y.z+(e?430:300))/ku);for(let r=t;r<=n&&!(!qo.has(r)&&(Tb(r),!i));r++);if(i||w.zv===void 0||Math.abs(y.z-w.zv)>40){w.zv=y.z;for(let r of qo.keys())Math.abs((r+.5)*ku-y.z)>520&&qo.delete(r);if(vi=vi.filter(r=>{let o=(r.c===void 0?Math.abs(r.z-y.z)<200:qo.has(r.c))&&!r.pris&&r.y<170&&r.y>-55;return o||Ot.remove(r.m),o}),ve===0)for(let r=0;r<2;r++){let o=Math.round(y.z/420+(r?.5:-.5)),a=(o%2+2)%2,c=Pt.granges[a],l=o*420+130;c.k!==o&&$u(l)>60&&Math.abs(l-hs(Zo(l)))>70&&(c.k=o,c.poser(l,(fc(o)<.5?1:-1)*(27+fc(o+9)*14),fc(o+3)*1.2-.6+(fc(o)<.5?Math.PI:0)))}}let s=Zo(y.z);s!==Lt.k&&kd(s)}var wb=8,Ab=["La tornade grossit !","La vague grandit !","La nu\xE9e gonfle !","La faille s\u2019\xE9largit !","L\u2019avalanche grossit !"],Rb=["La tornade acc\xE9l\xE8re !","La vague acc\xE9l\xE8re !","La nu\xE9e acc\xE9l\xE8re !","Le sol s\u2019ouvre plus vite !","L\u2019avalanche acc\xE9l\xE8re !"],Cb=["La tornade s\u2019\xE9vapore","La vague retombe","La nu\xE9e se dissipe","La terre se calme","L\u2019avalanche s\u2019arr\xEAte"],Ib=["La tornade est l\xE0","La vague est l\xE0","La nu\xE9e est l\xE0","Le sol s\u2019ouvre","L\u2019avalanche est l\xE0"];function Ld(i){if(i.av||i.pris||w.mode!=="jeu"||w.ph!=="actif")return;i.av=1,w.nb++,w.av+=/piece|avion|conteneur|voiture|barque|arbre/.test(i.k)?2:1;let e=Math.min(5,Math.floor(w.av/wb));e>w.ev&&(w.ev=e,Tn(Ab[ve],`Force ${e+1} \xB7 elle a aval\xE9 ${w.nb} objets`,2,"al"),Mt.sirene(2),an=Math.max(an,.3))}function jo(i){w.ph="calme",qe("al").className="",w.tA=i,w.hz=0,w.te=0,w.pal=w.av=w.ev=w.es=w.nb=0,w.dz=0,w.fz=[],w.fi=0,w.zf=void 0,w.G=900,w.cr=0,w.as=0,us=0,st.gouf=Ue.gouf.value=-1e6;for(let e of st.fiss)e.set(-1e6,2.4,1,0);Ee.ph="suit",Ee.t=0}var $o=()=>Mc(w.zi),Pb=()=>Math.cos(y.a-Math.atan(gn(y.z)))>=0?1:-1,or=()=>w.mode==="menu"?1:$o()-1;function tg(){let i=$o();jo(0),w.ph="alerte",w.TE=w.te=13-i,w.dir=Pb(),w.bip=0,w.G=520;let e=w.cap=Math.atan(gn(y.z));st.gd=Ue.gd.value=w.dir,Ee.x=y.x-w.dir*Math.sin(e)*620,Ee.z=y.z-w.dir*Math.cos(e)*620,Ee.vx=Ee.vz=0,qe("al").className="on ale"}function Ju(i,e){if(w.ph==="calme")return;let t=w.ph==="actif";if(w.ph="fin",w.te=6,qe("al").className="",i&&t){let n=$o()*2+w.ev;be.fe+=n,be.su++,w.ma++,y.sante=Math.min(100,y.sante+30),Fs(),Tn(e||Cb[ve],`Tu as surv\xE9cu \xB7 +${n} ferraille`,3),Mt.bip(520,.2,.16)}}function Lb(i){if(w.mode==="panne"&&w.ph!=="actif"){Zu("V\xE9hicule d\xE9truit");return}if(w.mode==="menu"){w.hz=1;return}if(w.mode!=="jeu"&&w.mode!=="panne")return;let e=$o();if(w.ph==="calme")w.tA-=i*(Math.abs(y.v)>3?1:.35),w.tA<0&&$u(y.z)>300&&w.mode==="jeu"&&tg();else if(w.ph==="alerte"){w.te-=i,w.bip-=i,w.bip<0&&(w.bip=2.6,Mt.sirene(2.4),Ko.secoue(.35,.35,220));let t=Tt(1-w.te/w.TE);w.hz=Tt(t*1.4),w.G=on(520,170-e*8,t),ve===3&&Math.random()<i*2&&(an=Math.max(an,.12+t*.2),Mt.coup(.4,60)),w.te<=0&&(w.ph="actif",w.TE=w.te=42+e*8,w.hz=1,Tn(Ib[ve],"Elle est derri\xE8re toi. Fuis !",2.6,"al"),Mt.tonnerre(.1),an=.5,ve<3&&(Or=1))}else if(w.ph==="actif"){w.te-=i,w.dz+=Math.max(0,w.dir*(y.vx*Math.sin(w.cap)+y.vz*Math.cos(w.cap)))*i;let t=Math.floor(w.dz/650);t>w.pal&&(w.pal=t,Tn(Rb[ve],"Garde ton boost",1.9,"al"),Mt.sirene(2),Mt.tonnerre(.1),an=Math.max(an,.35),!ve&&Ee.ph==="calme"&&(Ee.ph="suit",Ee.t=0)),w.te<=0&&w.mode==="jeu"&&Ju(1)}else w.te-=i,w.hz=Math.max(0,w.hz-i/4.5),w.G+=i*32,w.te<=0&&w.mode==="jeu"&&jo(Math.max(16,Ie(52,34)-e*4))}function Nb(i){let e=or(),t=Math.hypot(Ee.x-y.x,Ee.z-y.z);Ee.t+=i,Ee.w=(11+e*4.6)*(1+.075*w.es);let n=Ee.x,s=Ee.z,r=0,o=1.4,a=En.u.opa;if(w.mode==="menu")n=Ds(y.z-150)+5+Math.sin(w.t*.2)*9,s=y.z-165+Math.sin(w.t*.13)*14,r=9,a.value=1;else if(w.mode==="jeu"||w.mode==="fin"){let f=w.cap;if(w.ph==="calme")a.value=0,n=Ee.x=on(Ee.x,y.x-Math.sin(y.a)*1500,hn(.3,i)),s=Ee.z=on(Ee.z,y.z-Math.cos(y.a)*1500,hn(.3,i));else if(w.ph==="alerte")a.value=w.hz,n=y.x-w.dir*Math.sin(f)*w.G,s=y.z-w.dir*Math.cos(f)*w.G,r=70,o=3;else if(w.ph==="actif"){n=y.x+(t>Ee.w*5?Math.sin(w.t*.6)*8:0),s=y.z;let d=25.4+e*1.05+w.pal*.6+w.es*.14;Ee.ph==="suit"?(r=t>175?Math.max(46,Math.abs(y.v)+9):d+(t>115?3.5:0),o=2.2,a.value=on(a.value,1,hn(2,i)),Ee.t>10+e&&(Ee.t=0,Ee.ph="calme",Tn("Elle faiblit","Prends de l\u2019avance !",1.6))):(r=t>150?Math.abs(y.v):d-4.6,a.value=on(a.value,.62,hn(1,i)),Ee.t>Math.max(2.4,5.2-e*.5)&&(Ee.ph="suit",Ee.t=0,Tn("Elle repart sur toi !","",1.4,"al"),Mt.sirene(3)))}else a.value=Math.min(a.value,w.hz),r=6,n=Ee.x-10}else(w.mode==="garage"||w.mode==="entree"||w.mode==="sortie")&&(a.value=Math.max(0,a.value-i*.4));let c=n-Ee.x,l=s-Ee.z,u=Math.hypot(c,l)+.01,h=Math.min(r,u*1.2);Ee.vx+=(c/u*h-Ee.vx)*hn(o,i),Ee.vz+=(l/u*h-Ee.vz)*hn(o,i),Ee.x+=Ee.vx*i,Ee.z+=Ee.vz*i,Ue.tor.value.set(Ee.x,Ee.z,300,Ee.w*(1+.06*Math.sin(w.t*.8))*(.35+.65*a.value)),En.u.force.value=.9+e*.12,En.m.visible=En.deb.visible=a.value>.01;for(let f of Pt.granges)!f.etat&&f.im.visible&&w.mode==="jeu"&&a.value>.5&&Math.hypot(f.x-Ee.x,f.z-Ee.z)<Ee.w*3+45&&(f.eclate(),Mt.bois(26),Ld({k:"avion",x:f.x,z:f.z}),Tn("La grange s\u2019envole !","",1.4));w.ph==="actif"&&w.mode==="jeu"&&e>0&&(tr-=i,tr<0&&(tr=Ie(6.5,3.6)-e*.6,Nd(["paille","caisse","tole","arbre","paille"][Math.floor(Ie(5))],44)))}function Nd(i,e,t=2.8,n=2.1){let s=y.v*n+Ie(30,14),r=y.z+Math.cos(y.a)*s,o=y.x+Math.sin(y.a)*s+Ie(t,-t),a=Gr(i,r,o-wi(r),e);return a.x=o,a.z=r,a.m.position.set(o,a.y,r),a}function Db(i){let e=or(),t=Ue.front.value,n=w.mode==="jeu",s=w.dir*Math.sin(w.cap),r=w.dir*Math.cos(w.cap);if(w.mode==="menu")w.G=[0,46,62,15,52][ve]+Math.sin(w.t*.23)*7,w.dir=1,st.gd=Ue.gd.value=1;else if((n||w.mode==="panne")&&w.ph==="actif"){let a=y.vx*s+y.vz*r,c=25.3+e*1-[0,0,.4,-.2,.5][ve]+w.pal*.72+w.es*.13+(w.G>120?6:0)+(w.G>85?1.4:0);w.G=Math.min(170,w.G+(a-(w.mode==="panne"?26:c))*i*.9),w.G<34&&!w.cr&&(w.cr=1,Tn(ju[ve].cri,"Boost !",1.8,"al")),w.G>60&&(w.cr=0),w.G<(ve===3?2:3.2)&&Yu()}else w.mode==="pris"&&(w.G-=i*7);if(w.cap=w.mode==="menu"?Math.atan(gn(y.z)):on(w.cap,Math.atan(gn(y.z)),hn(1.6,i)),ve!==3&&(t.w=[0,28,74,0,58][ve]*(1+.1*w.es)*(1+.09*e)*Math.max(.001,w.hz)),w.mode!=="pris"&&w.mode!=="fin")if(us=Tt(1-(w.G-6)/62)*(w.ph==="actif"||w.mode==="menu"?1:0),ve===3)if(w.mode==="menu")st.gouf=y.z-w.G;else if(w.ph==="actif"){let a=y.z*w.dir-w.G;st.gouf=st.gouf<-1e5?a:Math.max(st.gouf,a)}else w.ph==="fin"?st.gouf-=i*30:st.gouf=-1e6;else w.hz<=0?t.z=-1e6:(t.x=w.dir*Math.sin(w.cap),t.y=w.dir*Math.cos(w.cap),t.z=y.x*t.x+y.z*t.y-w.G);else ve!==3&&(t.z+=i*(w.mode==="pris"?15:0));let o=w.ph==="actif"||w.mode==="menu";if(ve===3){if(Ue.gouf.value=st.gouf,o&&st.gouf>-1e5&&Math.random()<i*26){let a=st.gouf*st.gd,c=Ds(a)+Ie(26,-26),l=a+Ie(4,-1)*st.gd;ai.tomber(c,l),Math.random()<.45&&Pt.nuage(c,Ls(c,l)+Ie(2),l,Ie(9,4),Ie(3,-3),Ie(5,2),2,2.4,.42)}if(n&&w.ph==="actif"){let a=y.z*w.dir;if(w.zf===void 0&&(w.zf=a+120),a+110>w.zf){w.cf=Ie()<.35?w.cf||1:-(w.cf||1);let c=w.zf*w.dir;Math.abs(c-hs(Zo(c)))>40&&w.fz.push({z:c,c:w.cf,l:Ie(5.4,4)}),w.zf+=Math.max(92,Ie(240,165)-e*20)}}for(let a of w.fz){let c=(a.z-y.z)*w.dir;if(!a.o&&c<96&&(a.o=1,a.k=w.fi++%6,st.fiss[a.k].set(a.z,a.l,a.c,0)),a.o===1&&c<72){a.o=2,Mt.coup(1.1,70),Mt.tonnerre(0),an=Math.max(an,.55),Tn(a.c*w.dir>0?"Fissure ! Passe \xE0 droite":"Fissure ! Passe \xE0 gauche","",1.6);for(let l=0;l<9;l++){let u=Ds(a.z)+a.c*Ie(9);Pt.nuage(u,Ls(u,a.z)+.6,a.z+Ie(2,-2),3,Ie(2,-2),Ie(6,2),Ie(2,-2),1.7,.5)}}a.o===2&&(st.fiss[a.k].w=w.ph==="fin"?Math.max(0,st.fiss[a.k].w-i*.4):Math.min(1,st.fiss[a.k].w+i*1.6))}o&&Math.random()<i*(.1+e*.05)&&w.mode!=="menu"&&(an=Math.max(an,.22),Mt.coup(.5,60))}else if(w.hz>.2){let a=mt.position.x*t.y-mt.position.z*t.x;if(Math.random()<i*(ve===1?30:16)&&w.G<130){let c=a+Ie(70,-70),l=Ie(4,-7),u=t.x*(t.z-l)+t.y*c,h=t.y*(t.z-l)-t.x*c,f=ve===1&&Math.random()<.5?t.w*Ie(1,.8):Ie(3);Pt.nuage(u,Dn(u,h)+f,h,Ie(ve===1?8:15,4),t.x*9,Ie(4),t.y*9,1.9,ve===1?.42:.36)}}if(n&&w.ph==="actif"&&(tr-=i,tr<0))if(ve===2){tr=Math.max(1.3,Ie(3.4,2.2)-e*.25),Nd("bombe",52,3);for(let a=0;a<2;a++){let c=y.z+Ie(110,-30);Gr("bombe",c,y.x-wi(c)+(Ie()<.5?1:-1)*Ie(46,12),Ie(90,50))}}else ve===4?(tr=Ie(6.2,4.2)-e*.55,Nd("rocher",42)):tr=9}function k0(i){let e=Tt(un.g-un.d,-1,1);un.ax?y.st=on(y.st,Tt(-un.ax,-1,1),hn(12,i)):y.st=on(y.st,e,hn(e?7:10,i));let t=(y.x-wi(y.z))/Math.hypot(1,gn(y.z));y.d=t,y.champ=Tt((Math.abs(t)-3.3)/1.2),y.bo=un.b&&y.boost>0&&!un.f&&w.mode==="jeu"?1:0,y.bo&&(y.boost=Math.max(0,y.boost-i*24*[1,.84,.7,.58][w.nv[1]]));{let L=Math.abs(y.d);L>340&&w.mode==="jeu"?(y.vx-=Math.sign(y.d)*Tt((L-340)/60)*30*i,w.li||(w.li=1,Tn("Terrain impraticable","Reviens vers la route",2))):w.li=0}let n=.8+.2*y.sante/100,s=w.nv[0],r=w.nv[2],a=(29+[0,-1.2,1.5][be.mo]+s*.85+y.bo*(13+s))*n*(1-.46*[1,.8,.6,.4][r]*y.champ),c=Math.sin(y.a),l=Math.cos(y.a),u=y.vx*c+y.vz*l,h=y.vx*l-y.vz*c,f=Ee.x-y.x,d=Ee.z-y.z,p=Math.hypot(f,d)+.1,M=ve||w.ph==="calme"?0:En.u.opa.value,v=M*Tt((Ee.w*8-p)/(Ee.w*8));ve||(us=(w.ph==="actif"||w.mode==="menu"?1:0)*M*Tt(1-(p-Ee.w)/(Ee.w*7)));let g=f/p,_=d/p,E=[1,.85,.7,.56][w.nv[4]],x=Math.pow(v,2.4)*(24+or()*2.4)*E,T=(g*.92+_*.42)*x-(ve?0:.45*E*Ue.vent.value*(.5+.5*Math.sin(w.t*1.7))),S=(_*.92-g*.42)*x;if(y.asp=x,x>8&&w.mode==="jeu"&&w.ph==="actif"?(w.as||(w.as=1,Tn("Elle t\u2019aspire !","Boost pour t\u2019arracher",1.7,"al")),Math.random()<i*26&&Pt.nuage(y.x+Ie(4,-4),y.y+Ie(1.5,.2),y.z+Ie(4,-4),Ie(3,1.4),g*(14+x)+_*6,Ie(5,1),_*(14+x)-g*6,1.1,.42)):x<3&&(w.as=0),w.mode==="jeu"){let L=un.a||un.b||be.auto&&!un.f,O;un.f?O=u>.6?-26:u>-8?-9:0:L?O=u<0?22:u<a?(y.bo?15:8.5)*(1+.09*s)*(1-.55*u/a):0:O=-Math.sign(u)*Math.min(Math.abs(u)*4,1.6+Math.abs(u)*.16),u>a&&!un.f&&(O=-(u-a)*1.6),u+=O*i,!L&&!un.f&&Math.abs(u)<.05&&(u=0),u+=(T*c+S*l)*i*.62,h+=(T*l-S*c)*i*1.05;let W=(y.champ?3.4:5.2)*(1+.08*r),ee=h;h*=Math.exp(-W*i);let ie=(1+.05*r)*y.st*Tt(Math.abs(u)/7)*(1.18-.36*Tt(u/40))*Math.sign(u+.01);y.a+=ie*i;let Ae=Math.sin(y.a),K=Math.cos(y.a);y.vx=u*Ae+h*K,y.vz=u*K-h*Ae,y.x+=y.vx*i,y.z+=y.vz*i,y.v=u,y.vl=h,Fb()}y.saut=ve===3&&y.v>33.5?.35:Math.max(0,(y.saut||0)-i);let m=y.saut>0?Ls:Dn,b=(L,O)=>m(y.x+L*Math.cos(y.a)+O*Math.sin(y.a),y.z-L*Math.sin(y.a)+O*Math.cos(y.a)),R=(b(.75,1.4)+b(-.75,1.4))/2,C=(b(.75,-1.4)+b(-.75,-1.4))/2,N=(b(.75,1.4)+b(.75,-1.4))/2,G=(b(-.75,1.4)+b(-.75,-1.4))/2,H=(Math.random()-.5)*Math.abs(y.v)*(9e-4+.0035*y.champ),V=(R+C)/2;y.vy+=((V-y.y)*160-y.vy*15)*i,y.y+=y.vy*i+H,y.y=Math.max(y.y,V-.1),y.lev>.05&&(y.y+=y.lev*i*3);let I=Tt((y.v-(y.v0||0))/i*.0045,-.07,.05);y.v0=y.v;let U=Tt((x-9)/22)*.3;y.lev=on(y.lev||0,U,hn(5,i)),y.rx=on(y.rx,Math.atan2(C-R,2.8)-I+y.lev*(_*l+g*c<0?1:-1)*(.8+.2*Math.sin(w.t*13)),hn(9,i)),y.rz=on(y.rz,Math.atan2(N-G,1.5)+y.st*.05*Tt(y.v/25)+Tt((T*l-S*c)*.01,-.22,.22)+Math.sin(w.t*7)*.012*us,hn(8,i)),rn&&rn.maj(i,y.bo,w.t);let z=Dt.G;z.position.set(y.x,y.y+(Dt.leve||0),y.z),z.rotation.set(y.rx,y.a,y.rz,"YXZ"),Dt.rot=(Dt.rot||0)+y.v*i/(.4+(Dt.leve||0));for(let L of Dt.rs)L.r.rotation.x=Dt.rot,L.av&&(L.rotation.y=y.st*.45);if(Ue.camion.value.set(y.x,y.z,y.champ>.3?1:0,0),Dt.mats._feu.emissiveIntensity=un.f?7:1.6,y.v>4&&Math.random()<i*(14+y.v*.7)){let L=Math.random()<.5?.8:-.8;Pt.nuage(y.x-c*1.8+l*L,y.y+.35,y.z-l*1.8-c*L,1.5+y.v*.05,T*.4+Ie(1,-1),.9,S*.4,1.25,.3*(y.champ?.5:1))}if(y.sante<45&&Math.random()<i*14&&Pt.nuage(y.x+c*1.6,y.y+1.2,y.z+l*1.6,.8,T*.3,1.6,S*.3,1.2,.4),y.inv-=i,w.mode==="jeu"&&y.sante>0&&(y.sante=Math.min(100,y.sante+i*(w.ph==="calme"?1.6:.5))),w.mode==="jeu"){for(let L of vi){let O=L.x-y.x,W=L.z-y.z;if(L.vol||Math.abs(W)>12)continue;let ee=O*c+W*l,ie=O*l-W*c,Ae=L.k==="arbre"?.6:L.r*.8;if(L.k==="piece"){Math.abs(ee)<2.7&&Math.abs(ie)<1.9&&!L.pris&&(L.pris=1,L.m.visible=!1,Q0.add(L.id),ng(L.slot,L.tier));continue}if(L.k==="jerry"){Math.abs(ee)<2.6&&Math.abs(ie)<1.75&&!L.pris&&(L.pris=1,L.m.visible=!1,y.boost=Math.min(100,y.boost+34),Mt.bip(620),Tn("+ Boost","",.9));continue}if(Math.abs(ee)<2.1+(Wo[L.k]?Wo[L.k][0]+.6:Ae)){let K=Math.abs(ie)<.85+(L.k==="arbre"?0:L.r*.8);if(Wo[L.k]){let ge=Math.cos(L.ry),Ce=Math.sin(L.ry),[Ge,_e]=Wo[L.k];K=0;for(let Se=-Ge;Se<=Ge;Se+=.6){let et=L.x+ge*Se-y.x,ze=L.z-Ce*Se-y.z,Ye=et*c+ze*l,Ke=et*l-ze*c;if(Math.abs(Ye)<2+_e*.4&&Math.abs(Ke)<_e){K=1;break}}}if(K&&y.inv<0){let ge=Tt(Math.abs(y.v)/30),Ce={paille:13,arbre:24,tole:8,caisse:12,bombe:18,bloc:18,rocher:15,conteneur:28,barque:17,voiture:25,avion:26}[L.k]*(.2+.6*ge)*[1,.82,.66,.5][w.nv[3]]*[1,.72,1.15][be.mo];y.sante-=Ce,y.inv=.7;let Ge={paille:.55,arbre:.28,tole:.8,caisse:.62,bombe:.6,bloc:.5,rocher:.62,conteneur:.18,barque:.45,voiture:.32,avion:.25}[L.k],_e=on(Ge,1,.13*w.nv[3]),Se=/conteneur|voiture|arbre|avion/.test(L.k);y.vx*=_e,y.vz*=_e,y.vy+=L.k==="tole"?1:2.4,Mt.coup(.5+ge,L.k==="tole"?420:150),L.k==="caisse"&&Mt.bois(8),an=.35*(.4+ge),L.vx=Se?(ie>0?1:-1)*l*4:c*y.v*1.1+Ie(3,-3),L.vz=Se?-(ie>0?1:-1)*c*4+2:l*y.v*1.1,L.vy=Se?.5:3+ge*4,L.lib=1,L.rou=0,Se&&(y.vx-=(ie>0?1:-1)*l*5,y.vz+=(ie>0?1:-1)*c*5);for(let et=0;et<5;et++)Pt.nuage(y.x+c*2.4,y.y+.8,y.z+l*2.4,1.6,Ie(4,-4),Ie(3),Ie(4,-4),1,.5);bc(60)}}}if(!ve&&w.ph==="actif"&&En.u.opa.value>.45&&p<Ee.w*1.6+2)Yu();else if(ve===3&&w.ph!=="calme"&&y.saut<=0&&Pu(y.x+c*.6,y.z+l*.6)>7)Yu();else if(y.sante<=0){if(y.sante=0,w.ph!=="actif"){Zu("V\xE9hicule d\xE9truit");return}w.mode="panne",w.tm=0,Tn("Moteur mort",["La tornade arrive","La vague arrive","La nu\xE9e arrive","Le sol s\u2019ouvre","La neige arrive"][ve],2.5,"al")}}}var an=0,bc=i=>Ko.vib(i);function ng(i,e){if(Mt.bip(420),Mt.coup(.45,420),bc(30),an=Math.max(an,.18),y.sante=Math.min(100,y.sante+12),w.gain.push(pi[i].t[e]),e>be.lv[i]){be.lv[i]=e,be.eq[i]=e,w.nv[i]=e,rn.installe(w.nv);for(let t=0;t<8;t++)Pt.nuage(y.x+Ie(1.2,-1.2)+y.vx*.1,y.y+Ie(1.9,.5),y.z+Ie(1.8,-1.8)+y.vz*.1,1,y.vx*.8+Ie(2,-2),Ie(3,1),y.vz*.8+Ie(2,-2),.7,.4);Tn(pi[i].t[e],pi[i].e+" \xB7 gard\xE9 \xE0 vie",2)}else{let t=e*2;be.fe+=t,Tn("+"+t+" ferraille",pi[i].t[e]+" en double",1.4)}setTimeout(Fs,0)}function Fb(){let i=Math.sin(y.a),e=Math.cos(y.a),t=0,n=0,s=0,r=(a,c,l)=>{for(let u of[1.35,-1.35]){let h=y.x+i*u-a,f=y.z+e*u-c,d=Math.hypot(h,f),p=l+.92;if(d<p&&d>.001){let M=p-d;y.x+=h/d*M,y.z+=f/d*M,t+=h/d,n+=f/d,s=1}}},o=(a,c,l,u,h)=>{if(Math.abs(y.x-a)+Math.abs(y.z-c)>u+h+6)return;let f=Math.cos(l),d=Math.sin(l);for(let p of[1.35,0,-1.35]){let M=y.x+i*p-a,v=y.z+e*p-c,g=M*f-v*d,_=M*d+v*f,E=u+.95-Math.abs(g),x=h+.95-Math.abs(_);if(E>0&&x>0){let T=0,S=0;E<x?T=Math.sign(g)*E:S=Math.sign(_)*x;let m=T*f+S*d,b=-T*d+S*f,R=Math.hypot(m,b)+1e-5;y.x+=m,y.z+=b,t+=m/R,n+=b/R,s=1}}};if(ve!==0)for(let a of ai.fo.T)a&&a[2]&&Math.abs(a[0]-y.x)<5&&Math.abs(a[1]-y.z)<5&&r(a[0],a[1],a[2]*.8);for(let a of ai.ep.proche(y.x,y.z))ve===3?o(a.x,a.z,0,a.w/2,a.l/2):r(a.x,a.z,.38*a.s);if(ve===3)for(let a of ai.vi.B)a.n&&a.y>-3&&o(a.x+(a.t>1?-a.c*1.5:0),a.z,a.ry,a.w/2+(a.t>1?1.4:0),a.l/2);if(ve===0)for(let a of Pt.granges)!a.etat&&a.im.visible&&o(a.x,a.z,0,7,8);{let a=Math.cos(Lt.a),c=Math.sin(Lt.a);for(let[l,u,h,f]of Lt.murs)o(Lt.x+l*a+u*c,Lt.z-l*c+u*a,Lt.a,h,f)}if(s){let a=Math.hypot(t,n)+1e-5;t/=a,n/=a;let c=y.vx*t+y.vz*n;if(c<0){y.vx-=t*c*1.15,y.vz-=n*c*1.15;let l=-c;l>4&&y.inv<0&&(y.sante-=Math.min(26,l*.9)*[1,.82,.66,.5][w.nv[3]],y.inv=.5,Mt.coup(Tt(l/20),140),an=Math.max(an,Tt(l/28)*.5),bc(50))}}}function Ub(i){w.es=on(w.es,w.ev,hn(.8,i));let e=Ue.front.value;for(let t of vi){if(ve&&w.ph==="actif"&&!t.av&&!t.vol&&(ve===3?t.z*st.gd<st.gouf-1:t.x*e.x+t.z*e.y<e.z-2)&&Ld(t),t.rou){t.x+=t.vx*i,t.z+=t.vz*i,t.y=on(t.y,Dn(t.x,t.z)+t.h+Math.abs(Math.sin(w.t*5+t.z))*.25,hn(14,i)),t.m.rotation.z-=t.vx*i/1.1,t.m.position.set(t.x,t.y,t.z),Math.random()<i*9&&Pt.nuage(t.x+1,t.y-.5,t.z,1.8,3,1,0,1,.4),t.x-wi(t.z)<-34&&(t.rou=0,t.pris=1);continue}if(ve===3&&t.z*st.gd<st.gouf-1&&!t.vol){t.vy-=14*i,t.y+=t.vy*i,t.m.position.y=t.y,t.m.rotation.x+=i,t.m.visible=t.y>-60;continue}t.k==="bombe"&&t.vol&&Math.abs(t.z-y.z)<130&&Math.random()<i*24&&Pt.nuage(t.x,t.y+1.5,t.z,2.6,0,1.5,0,1.5,.5);let n=Ee.x-t.x,s=Ee.z-t.z,r=Math.hypot(n,s)+.1;if(!ve&&!t.pris&&En.u.opa.value>.5&&r<Ee.w*2.6&&!t.asp&&(t.asp=1,Ld(t)),t.asp)t.vx+=(-s/r*28+n/r*18-t.vx)*i*1.6,t.vz+=(n/r*28+s/r*18-t.vz)*i*1.6,t.vy+=(12-t.vy)*i,t.x+=t.vx*i,t.z+=t.vz*i,t.y+=t.vy*i,t.m.rotation.x+=i*4,t.m.rotation.z+=i*3;else if(t.vol){t.vy-=16*i,t.y+=t.vy*i,t.m.rotation.x+=t.w*i,t.m.rotation.z+=t.w*.6*i;let o=Dn(t.x,t.z)+t.h;if(t.om||(t.om=1),t.y<=o)if(t.y=o,Math.abs(t.vy)>7&&!t.reb){t.reb=1,t.vy=-t.vy*.22;let a=Tt(1-Math.hypot(t.x-y.x,t.z-y.z)/70);Mt.coup(.9*a+.05,110),an=Math.max(an,.3*a);for(let c=0;c<7;c++)Pt.nuage(t.x+Ie(1,-1),o,t.z+Ie(1,-1),2.4,Ie(5,-5),Ie(3,.5),Ie(5,-5),1.3,.5)}else t.vol=0,t.m.rotation.set(t.k==="tole"?-1.5:0,t.ry,0)}else if(t.lib){t.vy-=14*i,t.x+=t.vx*i,t.z+=t.vz*i,t.y+=t.vy*i,t.m.rotation.x+=t.vz*i*.8;let o=Dn(t.x,t.z)+t.h;t.y<o&&(t.y=o,t.vy=-t.vy*.3,t.vx*=.8,t.vz*=.8,Math.hypot(t.vx,t.vz)<1&&(t.lib=0))}else if(t.k==="piece"){t.m.rotation.y+=i*.9,t.y=Dn(t.x,t.z)+.22+Math.sin(w.t*2.4+t.z)*.06;let o=t.m.children[1];o&&(o.material.opacity=.26+.14*Math.sin(w.t*4+t.z))}else t.k==="jerry"&&(t.m.rotation.y+=i*1.8,t.y=Dn(t.x,t.z)+.28+Math.sin(w.t*3+t.z)*.08);t.m.position.set(t.x,t.y,t.z),t.m.visible=!t.pris&&t.y<160&&Math.abs(t.z-y.z)<460}}function Yu(){w.mode!=="pris"&&(w.mode="pris",w.tm=0,qe("al").className="",qe("cg").hidden=!0,y.an=Math.atan2(y.z-Ee.z,y.x-Ee.x),y.ra=Math.hypot(y.x-Ee.x,y.z-Ee.z),y.hh=Math.max(0,y.y-On(y.x,y.z)),y.cp=null,y.vc=[y.vx,y.vz],qe("hud").className="",Tn(ju[ve].mort,"",2.4,"al"),Mt.coup(1.2,90),bc([80,60,200]))}function Zu(i){qe("msg").className="",w.mode="fin",qe("hud").className="",qe("al").className="",qe("cg").hidden=!0,qe("fin").className="pan on",qe("ft").textContent=typeof i=="string"?i:ju[ve].mort,qe("fs").innerHTML=`Tu gardes tout : tes pi\xE8ces, ta ferraille et ton v\xE9hicule.<br>${w.ma?w.ma+" catastrophe"+(w.ma>1?"s":"")+" de suite. ":""}En tout, tu as surv\xE9cu \xE0 ${be.su}.`,qe("fp").textContent=w.gain.length?"Trouv\xE9 cette fois : "+w.gain.slice(-6).join(", ")+".":"",Fs()}var Ed={},ig=1;async function Ku(i){if(ve=i,!(ai.th===i&&w.pret)){w.pret=1,Pt.theme(i);for(let e of Pt.granges)e.k=void 0;await ai.choisir(i,rr),zb(i)}}function zb(i){let e=Md[i];xi.color.setHex(e.sol),xi.intensity=e.si,dc.color.setHex(e.hs),dc.groundColor.setHex(e.hg),dc.intensity=e.hi,ig=e.ex,Ed[i]||(Ot.environment=null,Zb(),Ed[i]=Ot.environment),Ot.environment=Ed[i],Ot.environmentIntensity=e.env}var Td=0;function Ob(i){let e=os(y.z),t=$u(y.z);Ue.voile.value=w.mode==="menu"?0:1-Id(18,170,t),cs.uniforms.ex.value=on(cs.uniforms.ex.value,ig,hn(1.5,i));let n=or(),s=w.mode==="menu"?1:w.ph==="actif"||w.ph==="alerte"?w.hz:0;if(Ue.vent.value=on(Ue.vent.value,[.55,.7,.5,.25,.7][ve]+s*([.55,.5,.35,.2,.6][ve]+n*.13),hn(1,i)),Ue.dens.value=[.0017,.0021,.0026,.003,.0024][ve]+n*3e-4*(.4+.6*s),w.mode==="menu"){rs.G&&(rs.G.visible=!1);return}if(e!==w.zi&&!Td&&(w.ph!=="calme"&&Ju(w.ph==="actif","Tu lui as \xE9chapp\xE9"),Td=1,w.zi=e,Gd(e),jo(Ie(26,18)),Ku(ls(e)).then(()=>{Td=0,w.annonce=1})),w.annonce&&t>70){w.annonce=0;let r=$o();Tn(Vr[ve],`Danger ${r} sur 5 \xB7 ${mc[ve]}`,3.4,r>3?"al":""),Mt.bip(r>3?300:440,.18,.14)}t<270?rs.poser(Math.round((y.z+fn/2)/fn)):rs.G.visible=!1}var rs={};function Bb(){let i=rs.G=new Ct;i.visible=!1,Ot.add(i),rs.F=[1,-1].map(e=>{let t=document.createElement("canvas");t.width=512,t.height=256;let n=new hi(t);n.colorSpace=Bt,n.anisotropy=4;let s=new Ct,r=new gt(new bn(4.4,2.2),ft(new xt({map:n,emissiveMap:n,emissive:16777215,emissiveIntensity:.3,roughness:.7}),{k:"std"}));r.position.set(0,3.1,0),r.rotation.y=Math.PI;let o=Pt.ob(new Mn(.07,.07,3.4,8),rn.mt.acier),a=o.clone();o.position.set(1.5,1.6,.09),a.position.set(-1.5,1.6,.09);let c=Pt.ob(new _t(4.5,2.3,.06),rn.mt.acier);return c.position.set(0,3.1,.06),s.add(r,o,a,c),i.add(s),{g:s,c:t,t:n,s:e}}),rs.poser=e=>{if(i.visible=!0,rs.k===e)return;rs.k=e;let t=e*fn-fn/2;for(let n of rs.F){let s=n.s>0?e:e-1,r=Mc(s),o=n.c.getContext("2d"),a=t-n.s*185,[c,l]=Ri(a,-n.s*6.4),u=r>1&&r<4?"#17110b":"#f3ead8";o.fillStyle=r>3?"#a8231a":r>1?"#d99a1c":"#36543f",o.fillRect(0,0,512,256),o.strokeStyle=o.fillStyle=u,o.lineWidth=8,o.strokeRect(14,14,484,228),o.textAlign="center";let h=54;do o.font=`800 ${h}px "Inter Tight",sans-serif`,h-=2;while(o.measureText(Vr[ls(s)]).width>440);o.fillText(Vr[ls(s)],256,92),o.font='800 34px "Inter Tight",sans-serif',o.fillText("Danger : "+mc[ls(s)],256,146);for(let f=0;f<5;f++)o.globalAlpha=f<r?1:.28,o.fillRect(92+f*70,178,48,26);o.globalAlpha=1,n.t.needsUpdate=!0,n.g.position.set(c,On(c,l),l),n.g.rotation.y=Math.atan(gn(l))+(n.s>0?0:Math.PI)}}}var G0={},Gu=[];function Hb(){if(G0[ve]||(G0[ve]=1,xc.has("x")))return;let i=Ue.front.value,e=i.clone();ve&&ve!==3&&i.set(0,1,y.z-60,[0,28,74,0,58][ve]),ve||(En.m.visible=En.deb.visible=!0,Ue.tor.value.set(y.x,y.z-120,300,14),En.u.opa.value=1),ai.maj(mt,0,w.t,y);let t=new Ct,n=[],s=[];mt.updateMatrixWorld();let r=c=>{c.position.set(0,0,0),t.add(c),n.push(c)};for(let c of new Set([...K0[ve],"jerry","caisse","paille","tole",ve===2?"bombe":"bloc",ve===4?"rocher":"bloc","avion"]))r(Pt.types[c]());for(let c of Gu)r(c.clone());for(let c=0;c<5;c++)for(let l=0;l<3;l++)w.pq=[c,l],r(Pt.types.piece());t.position.set(y.x,y.y-3,y.z),Ot.add(t);let o=[];t.traverse(c=>{c.frustumCulled=!1}),Ot.traverse(c=>{!c.visible&&c!==Pt.abri&&!c.isLight&&o.push(c)}),rn.installe([3,3,3,3,3]);let a=[1,2].map(c=>[c,c,c,c,c]);Wt.setRenderTarget(pc),Wt.render(Ot,mt);for(let c of a)rn.installe(c),rn.maj(.01,1,0),Wt.render(Ot,mt);rn.maj(.01,0,0),rn.installe(w.nv||be.eq),i.copy(e),Ot.remove(t),w.mir=1,Ns.position.set(y.x,y.y+2,y.z),Ns.updateMatrixWorld(),Wt.render(Ot,Ns),uc(Y0,nr),Wt.setRenderTarget(null)}var sg=()=>{for(let i of["men","fin","pau","reg","gar"])qe(i).className="pan"};async function rg(){sg(),qe("cg").hidden=!0,qe("al").className="";let i=os(hs(be.k)-26);await Ku(ls(i)),Gd(i),Pd()}async function vc(){await rg(),w.mode="menu",document.body.dataset.e="menu",qe("men").className="pan on",qe("hud").className="",qe("msg").className="",qe("sp").textContent=be.su?`${Vr[ve]}. Tu as surv\xE9cu \xE0 ${be.su} catastrophe${be.su>1?"s":""}.`:"Roule o\xF9 tu veux. Quand l\u2019alerte sonne, fuis.",w.hz=1,ve||(Ee.x=Ds(y.z-150)+5,Ee.z=y.z-165),mt.position.set(0,0,0)}async function Qu(){Mt.init(),await rg(),w.mode="jeu",w.tm=0,document.body.dataset.e="jeu",qe("hud").className="on",us=0,sr.neuf=1,Tn(Vr[ve],Ko.aide(),3.6)}function eh(i){i&&w.mode!=="jeu"||!i&&w.mode!=="pause"||(i?(w.mode="pause",qe("pau").className="pan on",Mt.pause(1)):(w.mode="jeu",qe("pau").className="pan",Mt.pause(0)))}var Xo=[["Vert arm\xE9e",.075,.125,.075,0],["Rouge brique",.3,.035,.022,0],["Bleu nuit",.025,.06,.17,0],["Jaune chantier",.55,.27,.02,6],["Blanc sale",.5,.48,.43,6],["Sable",.38,.27,.15,6],["Noir mat",.018,.018,.02,8],["Orange secours",.62,.13,.012,8],["Turquoise pass\xE9",.05,.24,.22,8],["Violet",.1,.03,.17,10]],Vu=[["Pick-up","L\xE9ger et maniable",0],["Fourgon","Lourd, encaisse mieux",25],["Coup\xE9","Bas et rapide",40]],og=[0,8,18,34],_c=(i,e)=>{let t=Math.cos(Lt.a),n=Math.sin(Lt.a);return[Lt.x+i*t+e*n,Lt.z-i*n+e*t]},ag=()=>{let i=Math.cos(Lt.a),e=Math.sin(Lt.a),t=y.x-Lt.x,n=y.z-Lt.z;return[t*i-n*e,t*e+n*i]},cg=()=>{if(w.mode!=="jeu")return 0;let[i,e]=ag();return Math.abs(i)<6&&e<-8&&e>-25};function Vd(){if(!cg())return;let[i,e]=ag();w.mode="entree",Lt.cache=1,w.tm=0,w.vp=void 0,w.e0=[i,e,Math.atan2(Math.sin(y.a-Lt.a),Math.cos(y.a-Lt.a))],qe("cg").hidden=!0,qe("hud").className="",qe("al").className="",w.ph==="actif"&&Ju(1,"\xC0 l\u2019abri dans le camion"),jo(40),be.k=Lt.k,Fs(),Mt.coup(.4,200)}function Wd(){w.mode==="garage"&&(sg(),w.mode="sortie",w.tm=0,w.vp=void 0,Mt.coup(.4,200))}var kb=1.37,yc=-.7;function lg(i,e,t){let[n,s]=_c(i,e),r=Tt((e+11.8)/5.2),o=on(Dn(n,s),Lt.y+kb,r);y.x=n,y.z=s,y.y=o,y.a=Lt.a+t,y.vx=y.vz=y.v=0,Dt.G.position.set(n,o+(Dt.leve||0),s),Dt.G.rotation.set(r>0&&r<1?-.235:0,y.a,0,"YXZ")}function Gb(i){let e=w.mode==="sortie",t=e?1-Tt(w.tm/2.6):Tt(w.tm/2.8),n=e?[0,-17,0]:w.e0,s,r,o=0;if(t<.42){let c=Id(0,1,t/.42);s=n[0]*(1-c),r=on(n[1],-14.5,c),o=n[2]*(1-c)}else s=0,r=on(-14.5,yc,Id(0,1,(t-.42)/.58));let a=r-(w.vp===void 0?r:w.vp);w.vp=r,lg(s,r,o),Dt.rot=(Dt.rot||0)+a/.4;for(let c of Dt.rs)c.r.rotation.x=Dt.rot;rn.maj(i,0,w.t),e?(Lt.ouvre(Tt(1-w.tm/.9)),w.tm>2.6&&(w.mode="jeu",Lt.cache=0,sr.neuf=1,y.vy=0,w.tA=Math.max(w.tA,16),qe("hud").className="on")):(Lt.ouvre(Tt((w.tm-2.1)/1.1)),w.tm>3.2&&(w.mode="garage",y.sante=y.boost=100,ug()))}var Yo=0;function ug(){qe("gar").className="pan on",w.vue=0,th(),qe("ge").textContent="V\xE9hicule r\xE9par\xE9. \xC0 toi de le modifier."}function th(){let i=qe("gl"),e=document.activeElement,t=e&&i.contains(e)?e.dataset.a:null;qe("gf").textContent=be.fe+" ferraille";for(let r of document.querySelectorAll("[data-o]"))r.setAttribute("aria-pressed",+r.dataset.o===Yo);let n=(r,o)=>o?"eq":r?"":"ver",s=(r,o)=>r?"":`<i>${o}</i>`;if(Yo===0?i.innerHTML=pi.map((r,o)=>`<div class="lg"><b>${r.n}</b><small>${r.t[be.eq[o]]}</small><div class="ch">${["Origine","Voiture","Camion","Avion"].map((a,c)=>{let l=c<=be.lv[o];return`<button data-a="p${o}${c}" class="${n(l,be.eq[o]===c)}">${a}${s(l,og[c])}</button>`}).join("")}</div></div>`).join(""):Yo===1?i.innerHTML=`<div class="co">${Xo.map((r,o)=>{let a=be.cos.includes(o),c="#"+new De(r[1],r[2],r[3]).getHexString();return`<button data-a="c${o}" class="${n(a,be.co===o)}"><s style="background:${c}"></s>${r[0]}${s(a,r[4])}</button>`}).join("")}</div>`:i.innerHTML=Vu.map((r,o)=>{let a=be.mos.includes(o);return`<button data-a="m${o}" class="mo ${n(a,be.mo===o)}"><b>${r[0]}</b><small>${r[1]}</small>${s(a,r[2])}</button>`}).join(""),t){let r=i.querySelector(`[data-a="${t}"]`);r&&r.focus({preventScroll:!0})}}function hg(i){let e=i[0],t=+i.slice(1),n=s=>be.fe<s?(qe("ge").textContent=`Il te manque ${s-be.fe} ferraille. ${e==="p"?"Tu peux aussi trouver cette pi\xE8ce en route.":"Ramasse des pi\xE8ces et survis aux catastrophes."}`,Mt.bip(200,.1,.1),0):(be.fe-=s,Mt.bip(520,.16,.14),1);if(e==="p"){let s=Math.floor(t/10),r=t%10;if(w.vue=[[2.6,-1.4,-3.2],[-1,.6,-3],[1.5,1.5,1.5],[3,.5,.6],[-3.6,.4,-1]][s][Math.max(0,r-1)],r>be.lv[s]){if(!n(og[r]))return;be.lv[s]=r}be.eq[s]=r,w.nv=be.eq.slice(),rn.installe(w.nv),Mt.coup(.7,300),qe("ge").textContent=pi[s].t[r]+(r?" mont\xE9. "+pi[s].e+".":".")}else if(e==="c"){if(!be.cos.includes(t)){if(!n(Xo[t][4]))return;be.cos.push(t)}be.co=t,fg(),w.vue=.4,qe("ge").textContent="Couleur : "+Xo[t][0]+"."}else{if(!be.mos.includes(t)){if(!n(Vu[t][2]))return;be.mos.push(t)}be.mo=t,dg(),w.vue=.4,Mt.coup(.7,200),qe("ge").textContent=Vu[t][0]+" : "+Vu[t][1].toLowerCase()+"."}for(let s=0;s<6;s++)Pt.nuage(y.x+Ie(1.4,-1.4),y.y+Ie(1.8,.3),y.z+Ie(2,-2),1,Ie(1,-1),Ie(1.2,.3),Ie(1,-1),1,.22);bc(30),Fs(),th()}var fg=()=>Dt.peint.value.setRGB(Xo[be.co][1],Xo[be.co][2],Xo[be.co][3]),dg=async()=>{let i=be.mo;try{await Dt.choisir(i)}catch{be.mo=0,await Dt.choisir(0)}rn.modele(be.mo),rn.installe(w.nv||be.eq)},gc=as(),Ou=as(),xn=as(),ss=as();function sr(i){let e=Math.sin(y.a),t=Math.cos(y.a),n=mt.aspect<1,s=6,r=9;if(w.mode==="entree"||w.mode==="garage"||w.mode==="sortie"){let l=w.mode==="garage";w.va=on(w.va||0,l?w.vue:0,hn(3,i));let u=Hr/kr,h=n?l?15:19:u>1.9?10.2:11.4,f=yc+w.va*.9+Math.sin(w.t*.25)*.4,d=l?n?0:u>1.9?-3.5:-4:-2,p=_c(h,f+(l?1.6:-6)),M=_c(0,yc+w.va*.35+d);xn.set(p[0],Lt.y+(n?4:3.4),p[1]),xn.y=Math.max(xn.y,Dn(xn.x,xn.z)+1.4),ss.set(M[0],Lt.y+(l?n?-1.6:2.3:2),M[1]),s=3.2,r=3.2}else if(w.mode==="menu"){let l=w.t*.05,u=y.a+(n?.02:.16)+Math.sin(l)*.05,h=n?9.6:7.6;xn.set(y.x+Math.sin(u)*h+t*(n?0:-1.2),0,y.z+Math.cos(u)*h-e*(n?0:-1.2)),xn.y=Dn(xn.x,xn.z)+(n?1.75:1.35)+(ve===3?1.9:0),ss.set(y.x-e*30+t*(n?0:-5),y.y+(ve?n?[0,9,13,4.5,12][ve]:[0,7,10,3.4,9][ve]:n?9.6:7.4),y.z-t*30-e*(n?0:-5)),mt.position.lengthSq()<1&&(gi.copy(xn),er.copy(ss)),s=2,r=2}else if(w.mode==="pris"&&ve)xn.copy(y.cp||mt.position),ss.set(y.x,Math.max(y.y+1,ve===3?y.cp?y.cp.y-15:0:-99),y.z),s=5,r=7;else if(w.mode==="pris")xn.set(Ee.x+Math.cos(y.an0||0)*Ee.w*7,0,Ee.z+Math.sin(y.an0||0)*Ee.w*7),xn.copy(y.cp||mt.position),ss.set(y.x,y.y,y.z),s=1.5,r=5;else if(w.mode==="panne")xn.set(y.x+e*8+t*3,y.y+1.6,y.z+t*8-e*3),ss.set(y.x-e*20,y.y+6,y.z-t*20),s=2.2,r=3;else if(un.v)xn.set(y.x+e*7.6,y.y+2.4,y.z+t*7.6),ss.set(y.x-e*16,y.y+4,y.z-t*16),s=14,r=14;else{let l=n?0:56-Cd(),u=(n?8.6:7.2)+l*.06+y.bo*1.1,h=Math.atan2(y.vx,y.vz),f=y.v>3?y.a*.55+(y.a+Math.atan2(Math.sin(h-y.a),Math.cos(h-y.a)))*.45:y.a;xn.set(y.x-Math.sin(f)*u,0,y.z-Math.cos(f)*u),xn.y=Math.max(y.y+(n?3.5:2.65),Dn(xn.x,xn.z)+1.3),ss.set(y.x+Math.sin(y.a)*11,y.y+(n?2.2:2-l*.1),y.z+Math.cos(y.a)*11),s=9,r=11,sr.neuf&&(sr.neuf=0,gi.copy(xn),er.copy(ss),gi.y=Dn(gi.x,gi.z)+2.6)}w.mode==="jeu"&&!un.v&&(gi.x+=y.vx*i,gi.z+=y.vz*i,er.x+=y.vx*i,er.z+=y.vz*i),un.v!==sr.v&&(sr.v=un.v,s=r=999),gi.lerp(xn,hn(s,i)),er.lerp(ss,hn(r,i)),an=Math.max(0,an-i*1.3);let o=(an*.5+us*us*.16+y.champ*Math.abs(y.v)*.0012+.006*Ue.vent.value)*(w.mode==="menu"?.4:1),a=w.t;mt.position.copy(gi),mt.position.x+=o*(Math.sin(a*31)+Math.sin(a*17.3)),mt.position.y+=o*(Math.sin(a*27.1)+Math.cos(a*13.7)),mt.position.y=Math.max(mt.position.y,Dn(mt.position.x,mt.position.z)+.5),gc.copy(er),mt.lookAt(gc),mt.rotateZ(o*.12*Math.sin(a*9.1)-y.st*.012*Tt(y.v/25)*(w.mode==="jeu"?1:0));let c=Cd()+(w.mode==="jeu"?Tt(y.v/42)*9+y.bo*6:0);Math.abs(mt.fov-c)>.05&&(mt.fov=on(mt.fov,c,hn(5,i)),mt.updateProjectionMatrix())}var pg=qe("seg");pg.innerHTML="<i></i>".repeat(5);var Vb=[...pg.children],Wu=qe("mc"),Wb=Wu.getContext("2d");function qb(i){let e=w.carte,t=e?300:120,n=Math.min(2,devicePixelRatio||1);Wu.width!==t*n&&(Wu.width=Wu.height=t*n);let s=t/2/(e?3600:620),r=Wb;r.setTransform(n,0,0,n,0,0),r.clearRect(0,0,t,t),r.save(),r.beginPath(),r.arc(t/2,t/2,t/2-1,0,6.29),r.fillStyle="rgba(18,12,8,.72)",r.fill(),r.clip(),r.translate(t/2,t/2);let o=e?0:i,a=Math.cos(o),c=Math.sin(o),l=(g,_)=>{let E=g-y.x,x=_-y.z;return[-(E*a-x*c)*s,-(E*c+x*a)*s]},u=t/2/s,h=y.z-u,f=y.z+u,d=["#b98a3a","#5c8f9c","#b5482c","#9a8f80","#cfdbe6"];for(let g=os(h);g<=os(f);g++){let _=g*fn-fn/2,E=_+fn;if(e){let x=l(y.x,Math.min(E,f)),T=l(y.x,Math.max(_,h));r.globalAlpha=.3,r.fillStyle=d[ls(g)],r.fillRect(-t/2,x[1],t,T[1]-x[1]),r.globalAlpha=1}_>h&&(r.strokeStyle="rgba(255,255,255,.45)",r.setLineDash([4,4]),r.lineWidth=1,r.beginPath(),r.moveTo(...l(y.x-u*1.5,_)),r.lineTo(...l(y.x+u*1.5,_)),r.stroke(),r.setLineDash([]))}r.beginPath();let p=e?120:40;for(let g=Math.floor(h/p)*p;g<=f+p;g+=p){let _=l(Ds(g),g);r.lineTo(_[0],_[1])}r.strokeStyle="#f0dcb8",r.lineWidth=e?2.5:3.5,r.stroke();let M=(g,_,E,x,T)=>{let[S,m]=l(g,_),b=Math.hypot(S,m),R=t/2-x-3;if(b>R){if(!T)return;S*=R/b,m*=R/b}r.beginPath(),r.arc(S,m,x,0,6.29),r.fillStyle=E,r.fill(),T&&(r.lineWidth=2,r.strokeStyle="#17110b",r.stroke())};if(!e)for(let g of vi)g.k==="piece"&&!g.pris&&M(g.x,g.z,"#fff",2.4,0);if(w.ph==="actif"||w.ph==="alerte"){let g=ve?w.G:Math.hypot(Ee.x-y.x,Ee.z-y.z),_=ve?y.x-w.dir*Math.sin(w.cap)*g:Ee.x,E=ve?y.z-w.dir*Math.cos(w.cap)*g:Ee.z;M(_,E,"#ff3b24",e?6:8+Math.sin(w.t*8)*1.5,1)}if(e)for(let g=Zo(h)-1;g<=Zo(f)+1;g++){let _=hs(g);_>h&&_<f&&M(Ds(_),_,"#f2a33a",5,1)}else M(Lt.x,Lt.z,"#f2a33a",6.5,1);let v=e?-y.a:-(y.a-i);if(r.rotate(v),r.beginPath(),r.moveTo(0,-8),r.lineTo(5.5,6),r.lineTo(0,3),r.lineTo(-5.5,6),r.closePath(),r.fillStyle="#fff",r.fill(),r.rotate(-v),e){r.textAlign="center",r.fillStyle="#fff",r.font='800 13px "Inter Tight",sans-serif';for(let g=os(h);g<=os(f);g++){let _=l(y.x,Tt(g*fn,h+u*.24,f-u*.24))[1],E=Math.abs(_)<16?_+30:_;r.fillText(Vr[ls(g)],-72,E-3),r.font='500 12px "Inter Tight",sans-serif',r.fillText("danger "+Mc(g),-72,E+11),r.font='800 13px "Inter Tight",sans-serif'}}r.restore(),r.beginPath(),r.arc(t/2,t/2,t/2-1.5,0,6.29),r.lineWidth=2,r.strokeStyle="rgba(240,220,184,.75)",r.stroke()}var mg=()=>{w.carte=w.carte?0:1,qe("mc").classList.toggle("gr",!!w.carte)};function gg(){let i=$o(),e=or();qe("kw").textContent=Vr[ve],Vb.forEach((c,l)=>c.className=l<i?i>3?"r":i>1?"o":"b":""),qe("ef").textContent=be.fe+" ferraille";let t=Math.atan2(er.x-gi.x,er.z-gi.z),n=w.ph==="actif"||w.ph==="alerte";qb(t),qe("cd").textContent=Math.round(Math.hypot(Lt.x-y.x,Lt.z-y.z))+" m";let s=0,r=0;if(n){ve?(r=w.G,s=w.cap+(w.dir>0?Math.PI:0)):(r=Math.hypot(Ee.x-y.x,Ee.z-y.z)-Ee.w,s=Math.atan2(Ee.x-y.x,Ee.z-y.z));let c=1+.07*w.es,l=ve?ve===1?Math.round((14+e*4.5)*c)+" m de haut":ve===2?Math.round((420+e*165)*c)+" \xB0C":ve===3?"magnitude "+(6.4+e*.7+w.es*.1).toFixed(1).replace(".",","):Math.round((160+e*52)*c)+" km/h":Math.round((150+e*78)*c)+" km/h",u=w.ph==="alerte";qe("at").textContent=u?"Alerte "+mc[ve]:mc[ve][0].toUpperCase()+mc[ve].slice(1)+(w.ev?" \xB7 force "+(w.ev+1):""),qe("as").textContent=u?`${l} \xB7 arrive dans ${Math.ceil(w.te)} s`:`${l} \xB7 \xE0 ${Math.max(0,Math.round(r))} m \xB7 tiens ${Math.ceil(w.te)} s`,qe("ab").style.width=Tt(u?w.te/w.TE:1-w.te/w.TE)*100+"%",qe("al").className="on"+(u?" ale":"")}s-=t,qe("km").textContent=Math.round(Math.abs(y.v)*3.6),qe("sa").style.width=y.sante+"%",qe("sa").className=y.sante<35?"r":"",qe("bo").style.width=y.boost+"%";let o=n&&w.hz>.3&&Math.cos(s)<.2&&r<330&&!un.v&&Sn>1;qe("mir").hidden=!o,w.mir=o;let a=!!cg();qe("cg").hidden===a&&(qe("cg").hidden=!a)}var Dd=performance.now();function xg(i){if(w.t+=i,w.tm+=i,Ue.t.value=w.t,isFinite(y.x+y.z+y.vx+y.vz+y.y))w.bon=[y.x,y.y,y.z];else{console.warn("position perdue",w.mode,w.ph,ve);let n=w.bon||[Ds(0),0,0];Object.assign(y,{x:n[0],y:n[1],z:n[2],vx:0,vz:0,vy:0,v:0,vl:0,rx:0,rz:0,st:0,lev:0}),isFinite(y.a)||(y.a=0),isFinite(Ee.x+Ee.z)||(Ee.x=y.x,Ee.z=y.z-900,Ee.vx=Ee.vz=0)}if(w.mode==="pris"&&ve){let n=Ue.front.value,s=Math.sin(y.a),r=Math.cos(y.a);if(!y.cp){let a=ve===3?15:27,c=ve===3?s:n.x,l=ve===3?r:n.y;y.cp=as(y.x+c*a+l*4,0,y.z+l*a-c*4),y.cp.y=Ls(y.cp.x,y.cp.z)+(ve===3?5.4:3.2),y.g0=st.gouf}let o=w.tm;if(ve===3)y.vc[0]*=Math.exp(-3*i),y.vc[1]*=Math.exp(-3*i),y.x+=y.vc[0]*i*.5,y.z+=y.vc[1]*i*.5,st.gouf=Math.min(y.z*st.gd+5.5,Math.max(st.gouf,y.g0)+i*13),o>.35&&(y.vy=Math.min(y.vy,0)-11*i,y.y+=y.vy*i,y.rx-=i*.75,y.rz+=i*.28);else{let a=15-7*Tt((o-1.3)/1.2);y.cp.x+=n.x*i*a,y.cp.z+=n.y*i*a,y.cp.y=Math.max(y.cp.y,Dn(y.cp.x,y.cp.z)+2.6),y.x+=n.x*i*14,y.z+=n.y*i*14,y.hh=on(y.hh,ve===1?7*Math.min(1,o*.9)+Math.sin(o*3)*1.6:3.2,hn(2,i)),y.y=On(y.x,y.z)+y.hh,y.rx+=i*(ve===1?1.7:2.6),y.rz+=i*1.2}Dt.G.position.set(y.x,y.y,y.z),Dt.G.rotation.set(y.rx,y.a+o*.5,y.rz,"YXZ"),cs.uniforms.no.value=Tt((o-1.9)/1.3),o>3.6&&(y.cp=null,y.z=w.zm,Dt.G.visible=!1,Zu(0),cs.uniforms.no.value=0)}else if(w.mode==="pris"){if(y.an+=i*(3-.25*w.tm),y.ra=on(y.ra,Ee.w*(1.35+w.tm*.22),hn(1.8,i)),y.hh+=i*(3+w.tm*5),!y.cp){let n=Math.atan2(mt.position.z-Ee.z,mt.position.x-Ee.x);y.cp=as(Ee.x+Math.cos(n)*Ee.w*6.2,0,Ee.z+Math.sin(n)*Ee.w*6.2),y.cp.y=Dn(y.cp.x,y.cp.z)+3}y.x=Ee.x+Math.cos(y.an)*y.ra,y.z=Ee.z+Math.sin(y.an)*y.ra,y.y=On(y.x,y.z)+y.hh,Dt.G.position.set(y.x,y.y,y.z),Dt.G.rotation.x+=i*2.3,Dt.G.rotation.z+=i*1.7,Dt.G.rotation.y+=i*2,w.tm>5&&(y.cp=null,y.z=w.zm,Zu(0))}else if(w.mode==="panne"){if(y.vx*=Math.exp(-1.2*i),y.vz*=Math.exp(-1.2*i),y.v*=Math.exp(-1.2*i),y.x+=y.vx*i,y.z+=y.vz*i,!ve){let n=y.x-Ee.x,s=y.z-Ee.z,r=Math.hypot(n,s);En.u.opa.value=Math.min(1,En.u.opa.value+i),Ee.x+=n/r*i*46,Ee.z+=s/r*i*46,r<Ee.w*1.7&&Yu()}w.mode==="panne"&&k0(i)}else if(w.mode==="entree"||w.mode==="sortie")Gb(i);else if(w.mode==="garage")lg(0,yc,0),rn.maj(i,0,w.t);else if(w.mode!=="fin"){let n=[y.x,y.z,y.vx,y.vz,y.a,y.v,y.sante,y.st,y.vl,Ee.x,Ee.z,un.ax];k0(i),isFinite(y.x+y.z)||console.warn("position perdue apres camion",n.join(" "),y.vx,y.a,w.nv.join())}if(!isFinite(y.x+y.z+y.y+y.a)){let n=w.bon||[Ds(0),0,0];Object.assign(y,{x:n[0],y:n[1],z:n[2],a:isFinite(y.a)?y.a:0,vx:0,vz:0,vy:0,v:0,vl:0,rx:0,rz:0,st:0,lev:0})}Lb(i),w.mode==="jeu"&&eg(),Ob(i),Lt.maj(i,w.t),ve?(Db(i),En.m.visible=En.deb.visible=!1,Ue.tor.value.set(1e5,1e5,300,1)):(w.cap=on(w.cap,Math.atan(gn(y.z)),hn(1.6,i)),Nb(i)),Ub(i),ai.pas(i,y.z,ve===3&&w.ph==="actif"||w.mode==="menu"?y.z:null,n=>{let s=Tt(1-Math.abs(n.z-y.z)/90);Mt.coup(.9*s,70),Mt.bois(10),an=Math.max(an,.35*s);for(let r=0;r<8;r++)Pt.nuage(n.x-n.c*Ie(8),n.y+Ie(7),n.z+Ie(6,-6),Ie(12,6),-n.c*Ie(8,2),Ie(4),Ie(3,-3),3,.5);w.ph==="actif"&&(n.z-y.z)*w.dir>22&&Math.random()<.1+.04*or()&&Gr("bloc",n.z+Ie(5,-5),n.c*Ie(2.6,-.6),20)}),zu-=i,zu<0&&(zu=ve>2||w.ph==="calme"&&w.mode!=="menu"?4:Ie(9,3)-or()*.5,Or=ve>2||w.ph==="calme"&&w.mode!=="menu"?0:Ie(1,.5),Ue.eclair.value.set(Ie(1,-1),Ie(.5,.12),Ie(1,-1),0),w.mode!=="menu"&&ve<3&&w.ph!=="calme"&&Mt.tonnerre(Ie(2,.3))),Or=Math.max(0,Or-i*2.4);let e=Or*(.55+.45*Math.sin(w.t*60))*(Or>.35&&Or<.5?.1:1);Ue.eclair.value.w=e*.8,Od.intensity=e*2.2,ve>2&&(zu=2);let t=mt.position;if(Pt.maj(i,{x:t.x,z:y.z},w.t),Math.random()<i*(2+Ue.vent.value*3)*(ve===1?.35:ve===3?.5:1)){let n=as();mt.getWorldDirection(n);let s=t.z+n.z*Ie(55,10),r=t.x+n.x*Ie(50,10)+Ie(24,-24),o=Ue.front.value;Pt.nuage(r,Ls(r,s)+Ie(1.6,.3),s,Ie(11,6),(ve?o.x*6:-7)*Ue.vent.value,.3,ve?o.y*5:-2,3,(ve===1?.08:.16)+.03*or())}Mt.maj({pres:us,vent:Ue.vent.value,v:Math.abs(y.v),gaz:un.a||un.b||be.auto?1:.25,rpm:Tt(Math.abs(y.v)%11/11*.6+y.v/60+.1),jeu:w.mode==="jeu"?1:0,champ:y.champ})}var yw=as(),wd=0,V0=0,Xb=()=>((!wd||V0!==Hr+kr*3)&&(V0=Hr+kr*3,wd=parseFloat(getComputedStyle(qe("mir")).top)||70),wd);function Fd(i){sr(i),Ue.cam.value.copy(mt.position),rr.maj(mt.position),!ve&&En.m.visible&&En.maj(mt),ai.maj(mt,i,w.t,y);let e=Dt.G.position;xi.target.position.set(e.x+Math.sin(y.a)*(w.mode==="jeu"?14:-6),e.y,e.z+Math.cos(y.a)*(w.mode==="jeu"?14:-6)),xi.position.copy(xi.target.position).addScaledVector(Ue.sun.value,80);for(let[n,s]of Z0){n.getWorldPosition(gc),Ou.copy(mt.position).sub(gc).normalize();let r=Ou.x*Math.sin(y.a)+Ou.z*Math.cos(y.a);s.position.copy(gc).addScaledVector(Ou,.3),s.material.opacity=Tt(r*1.5-.2)*.95,s.visible=r>.13}if(ki&&(w.mode==="garage"||w.mode==="entree"&&w.tm>2)){let n=_c(9,yc+3);ki.position.set(n[0],Lt.y+6.5,n[1]),ki.target.position.set(y.x,Lt.y+1.6,y.z),ki.intensity=190*Lt.ov}else ki&&(ki.intensity=ve===2?260:90,ki.position.set(y.x+Math.sin(y.a)*2.1,y.y+1.1,y.z+Math.cos(y.a)*2.1),ki.target.position.set(y.x+Math.sin(y.a)*20,y.y+.3,y.z+Math.cos(y.a)*20));Wt.setRenderTarget(Hu),Wt.render(Ot,mt),Sn>1&&(Qs.uniforms.a.value=Hu.texture,Qs.uniforms.s.value=1,Qs.uniforms.p.value.set(2.2/nr.width,0),uc(Qs,nr),Qs.uniforms.s.value=0,Qs.uniforms.a.value=nr.texture,Qs.uniforms.p.value.set(0,2.2/nr.height),uc(Qs,Rd),cs.uniforms.b.value=Rd.texture);let t=cs.uniforms;if(t.a.value=Hu.texture,t.vi.value=w.mode==="jeu"?y.bo*2.4+Tt(y.v/45)*.32:0,t.de.value=w.mode==="jeu"?Tt(us*1.3-.75):0,uc(cs,null),w.mir&&w.mode==="jeu"){if(++yb%2===0||!pc.ok){pc.ok=1,Ns.position.set(y.x,y.y+2,y.z);{let a=Ue.front.value,c=ve&&ve!==3?.55:0;Ns.lookAt(y.x-Math.sin(y.a)*20*(1-c)-a.x*20*c,y.y+4.6,y.z-Math.cos(y.a)*20*(1-c)-a.y*20*c)}Ns.updateMatrixWorld(),ve?ai.maj(Ns,0,w.t,y):En.maj(Ns),Dt.G.visible=!1,Wt.shadowMap.autoUpdate=!1,Wt.setRenderTarget(pc),Wt.render(Ot,Ns),ve?ai.maj(mt,0,w.t,y):En.maj(mt),Wt.shadowMap.autoUpdate=!0,Dt.G.visible=!0}let n=ar.width,s=ar.height,r=Math.round(Math.min(n*.52,s*.6,520*Br)),o=Math.round(r/3.4);Wt.setRenderTarget(null),Wt.autoClear=!1,Wt.setViewport((n-r)/2,s-o-Math.round(Xb()*Br),r,o),uc(Y0,null),Wt.setViewport(0,0,n,s),Wt.autoClear=!0,qe("mir").style.width=r/Br+"px",qe("mir").style.height=o/Br+"px"}}var Bu=0,Yb=0;function vg(i){requestAnimationFrame(vg);let e=Math.min(.05,(i-Dd)/1e3);if(Dd=i,Ko.manette(e),w.mode==="pause"||w.gel)return;let t=Math.ceil(e/.0168);for(let n=0;n<t;n++)xg(e/t);if(Fd(e),w.mode==="jeu"&&(++Yb%3===0&&gg(),Ko.gronde(e,Tt(us*1.25-.35)+Tt(an*.8),y.bo*.22+y.champ*.2)),!xc.has("q")&&e>0){hc+=(1/e-hc)*.03;let n=w.mode==="jeu";(n||w.mode==="menu"&&w.t>2)&&(hc<(n?38:46)?++Bu>(n?110:35)&&(Bu=0,hc=60,ir>.55?(ir=Math.max(.5,ir*.8),qu()):(!w.al||w.al<4)&&(w.al=(w.al||0)+1,rr.alleger()),be.ech=ir,be.al=w.al||0,be.eq=Sn,setTimeout(Fs,0)):Bu=Math.max(0,Bu-1))}}var Ko=Jd({K:un,S:w,sv:be,garde:Fs,pause:eh,menu:()=>{if(w.mode==="garage")return Wd();w.mode==="pause"&&Mt.pause(0),vc()},son:Mt,tact:q0,categorie:i=>{Yo=(Yo+i+3)%3,th()},action:Vd,plan:mg});document.addEventListener("visibilitychange",()=>{document.hidden?(eh(1),Mt.pause(1)):w.mode!=="pause"&&Mt.pause(0)});document.addEventListener("contextmenu",i=>i.preventDefault());qe("bj").onclick=()=>Qu();for(let i of document.querySelectorAll("[data-m]"))i.onclick=()=>vc();qe("br").onclick=()=>Qu();qe("bp").onclick=()=>eh(1);qe("pc").onclick=()=>eh(0);qe("pr2").onclick=()=>{Mt.pause(0),Qu()};qe("pq").onclick=()=>{Mt.pause(0),vc()};qe("cg").onclick=()=>Vd();qe("mc").onclick=()=>mg();qe("gs").onclick=()=>Wd();qe("gl").onclick=i=>{let e=i.target.closest("[data-a]");e&&hg(e.dataset.a)};for(let i of document.querySelectorAll("[data-o]"))i.onclick=()=>{Yo=+i.dataset.o,th()};var _g=()=>{for(let i of document.querySelectorAll("[data-son]"))i.textContent=be.son?"Son activ\xE9":"Son coup\xE9";Mt.muet(!be.son)};for(let i of document.querySelectorAll("[data-son]"))i.onclick=()=>{be.son=be.son?0:1,Fs(),_g()};var Ud=qe("qs");Ud.value=be.q;Ud.onchange=()=>{be.q=+Ud.value,Fs(),location.reload()};qe("bg").onclick=()=>{qe("men").className="pan",qe("reg").className="pan on"};var Ad=null;function Zb(){Ad=Ad||new Bo(Wt);let i=new _r,e=Ue.cam.value.clone(),t=Ue.tor.value.clone();Ue.cam.value.set(0,2,0),ve||Ue.tor.value.set(20,-160,300,18);let n=rr.ciel.parent;i.add(rr.ciel);let s=Ot.environment;Ot.environment=Ad.fromScene(i,0,.1,2e3).texture,s&&s.dispose(),n.add(rr.ciel),Ue.cam.value.copy(e),Ue.tor.value.copy(t),Wt.setRenderTarget(null)}(async()=>{if(!xc.has("q")&&be.eq===Sn&&be.ech&&(ir=Math.min(ir,be.ech*1)),qu(),_g(),rr=await v0(Ot,Sn),Pt=await N0(Ot,Sn),!xc.has("q")&&be.eq===Sn&&be.al)for(let t=0;t<be.al;t++)w.al=t+1,rr.alleger();En=_0(Ot,Sn,Pt.bois),Dt=await L0(),Ot.add(Dt.G),rn=await z0(Dt,Sn),rn.installe(be.eq),Lt=O0(Ot,rn,Pt,Sn),Bb();let i=rn.avion();Pt.types.avion=()=>i.clone(),Pt.types.piece=()=>{let t=rn.route(...w.pq),n=new Un(new Nn({map:rn.hal,color:new De(1.5,.95,.35),blending:qn,depthWrite:!1,transparent:!0,opacity:.5,fog:!1}));n.scale.setScalar(2.9),n.position.y=.6,t.add(n);let s=n.clone();return s.material=n.material,s.scale.set(.9,17,1),s.position.y=7,t.add(s),t};{let t=Pt.lueur(256,2.6);for(let n of[.6,-.6]){let s=new $t;s.position.set(n,.98,2.06),Dt.G.add(s);let r=new Un(new Nn({map:t,color:new De(3.2,2.3,1.3),blending:qn,depthWrite:!1,fog:!1,transparent:!0}));r.scale.setScalar(.8),r.renderOrder=24,Ot.add(r),Z0.push([s,r])}Sn>1&&(ki=new Rr(16767392,90,60,.4,.9,1.3),Ot.add(ki,ki.target))}Gu.length=0;let e=()=>{let t=new Ct,n=Dt.epave(),s=new De().setHSL(Ie(),.35,.55);return n.traverse(r=>{if(r.isMesh){let o=r.material;r.material=ft(o.clone(),{k:"std"}),o.emissiveIntensity>1&&(r.material.emissiveIntensity=0),r.material.color.multiply(s).multiplyScalar(1.7)}}),n.rotation.y=Math.PI/2,t.add(n),t};for(let t=0;t<4;t++)Gu.push(e());Pt.types.voiture=()=>Gu[Math.floor(Ie(4))].clone(),ai=await U0(Ot,Sn,Pt),fg(),be.mo&&await dg();{let t=qe("ct"),n=ls(os(hs(be.k)-26)),s=0;for(let r of[0,1,2,3,4].filter(o=>o!==n).concat(n))t.textContent=`Pr\xE9paration du monde ${++s} sur 5`,await new Promise(o=>setTimeout(o,30)),w.zi=[0,1,4,2,3][r],Gd(w.zi),await Ku(r),Pd(),w.mode="menu",w.hz=1,gi.set(y.x,y.y+2.5,y.z+8),mt.position.copy(gi),mt.lookAt(y.x,y.y+4,y.z-30),Hb()}await vc(),Fd(.016),qe("ch").className="off",requestAnimationFrame(t=>{Dd=t,vg(t)}),window.jeu={C:Ko,loc:_c,cot:J0,poC:kd,PC:rn,garage:ug,choixG:hg,CG:Lt,entrer:Vd,sortir:Wd,alerte:tg,finEv:Ju,zone:os,biome:ls,violence:Mc,zc:hs,calme:jo,ramasse:ng,placer:Pd,CATS:ju,theme:Ku,E:st,creu:Pu,get cat(){return ve},get CT(){return ai},camMaj:sr,objs:()=>vi,S:w,P:y,K:un,tor:Ee,U:Ue,D:Pt,T:En,sv:be,lancer:Qu,menu:vc,pas:xg,image:Fd,cam:mt,rd:Wt,hud:gg,scene:Ot,soleil:xi,hemi:dc,mF:cs,taille:qu,get fps(){return hc},get ech(){return ir}}})().catch(i=>{console.error(i),qe("ct").textContent="Le jeu n\u2019a pas pu d\xE9marrer. Recharge la page."});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
