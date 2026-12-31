(()=>{function Wf({K:i,S:e,sv:t,garde:n,pause:s,menu:r,son:o,tact:a,categorie:l}){let c=ae=>document.getElementById(ae),u=document.body,f="",h=0,d="",m={clav:["Fl\xE8ches ou ZQSD : tourner et freiner \xB7 Espace : boost","Fl\xE8ches ou ZQSD pour tourner et freiner, Espace pour le boost, C pour regarder derri\xE8re, \xC9chap pour la pause, F pour le plein \xE9cran."],ps:["Stick : tourner \xB7 R2 : boost \xB7 L2 : freiner","Stick gauche ou croix pour tourner, R2 ou \u2715 pour le boost, L2 ou \u25CB pour freiner, \u25B3 ou L1 pour regarder derri\xE8re, Options pour la pause."],xb:["Stick : tourner \xB7 RT : boost \xB7 LT : freiner","Stick gauche ou croix pour tourner, RT ou A pour le boost, LT ou B pour freiner, Y ou LB pour regarder derri\xE8re, Menu pour la pause."],tact:["Glisse \xE0 gauche pour tourner","Glisse le pouce sur la moiti\xE9 gauche pour tourner. Le boost, le frein et la vue arri\xE8re sont \xE0 droite."],bout:["Fl\xE8ches \xE0 gauche pour tourner","Les fl\xE8ches \xE0 gauche font tourner. Le boost, le frein et la vue arri\xE8re sont \xE0 droite."]},v=()=>f==="pad"?h?"ps":"xb":f==="tact"?t.di?"bout":"tact":"clav",g=()=>m[v()][0];function x(){u.dataset.in=f,u.classList.toggle("tact",f==="tact"),u.classList.toggle("fleches",!!t.di);for(let ae of document.querySelectorAll(".cmd"))ae.textContent=m[v()][1]}let y=()=>Object.assign(i,{g:0,d:0,f:0,b:0,v:0,ar:0,ax:0});function w(ae){f!==ae&&(f=ae,y(),x())}let S;function A(ae){let Se=c("nt");Se.textContent=ae,Se.className="on",clearTimeout(S),S=setTimeout(()=>Se.className="",2600)}let M=()=>document.querySelector(".pan.on"),p=ae=>[...ae.querySelectorAll("button,select,a")].filter(Se=>!Se.disabled&&!Se.hidden&&Se.offsetParent!==null);function _(ae){if(ae.id==="cho"){let Se=[...ae.querySelectorAll("#li button:not(:disabled)")];return Se[Se.length-1]}return ae.querySelector(".pri:not([hidden])")||p(ae)[0]}function C(ae){ae&&(ae.focus({preventScroll:!0}),ae.scrollIntoView({block:"nearest"}))}let R=(ae,Se)=>{let He=ae.options.length;ae.selectedIndex=(ae.selectedIndex+Se+He)%He,ae.dispatchEvent(new Event("change"))};function L(ae,Se){let He=M();if(!He)return;let ze=p(He),et=document.activeElement;if(!ze.includes(et))return C(_(He));if(ae&&et.tagName==="SELECT")return R(et,ae);let F=et.getBoundingClientRect(),bt=1e9,tt=null;for(let pe of ze){if(pe===et)continue;let Mt=pe.getBoundingClientRect(),Ce,We;if(Se?(Ce=Se>0?Mt.top-F.bottom:F.top-Mt.bottom,We=Math.max(0,Mt.left-F.right,F.left-Mt.right)+Math.abs(Mt.left+Mt.width/2-F.left-F.width/2)*.1):(Ce=ae>0?Mt.left-F.right:F.left-Mt.right,We=Math.max(0,Mt.top-F.bottom,F.top-Mt.bottom)*4),Ce<-4)continue;let P=Math.max(0,Ce)+We*2;ae&&We>0||P<bt&&(bt=P,tt=pe)}let qe=c("ca");tt&&qe.contains(tt)&&!qe.contains(et)&&(tt=qe.querySelector("[aria-pressed=true]")||tt),C(tt)}function O(){let ae=M();if(!ae)return;let Se=document.activeElement;if(!p(ae).includes(Se)){let He=_(ae);He&&He.click();return}Se.tagName==="SELECT"?R(Se,1):Se.click()}function N(){let ae=M();!ae||ae.id==="men"||(ae.id==="pau"?s(0):r())}let B=()=>e.mode==="jeu",V={ArrowLeft:"g",KeyA:"g",ArrowRight:"d",KeyD:"d",ArrowDown:"f",KeyS:"f",Space:"b",ShiftLeft:"b",ShiftRight:"b",ArrowUp:"b",KeyW:"b",KeyC:"v",KeyR:"ar"},H={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]};function W(){let ae=document,Se=ae.documentElement;if(ae.fullscreenElement||ae.webkitFullscreenElement)(ae.exitFullscreen||ae.webkitExitFullscreen).call(ae);else{let He=Se.requestFullscreen||Se.webkitRequestFullscreen;if(He){let ze=He.call(Se);ze&&ze.catch&&ze.catch(()=>{})}}}addEventListener("keydown",ae=>{if(ae.ctrlKey||ae.metaKey||ae.altKey)return;w("clav");let Se=ae.code;if(Se==="Escape"||Se==="KeyP"){ae.repeat||(B()?s(1):N());return}if(Se==="KeyF"&&!ae.repeat)return W();if(B()){let He=V[Se];He&&(i[He]=1,ae.preventDefault());return}if(H[Se]&&M())return ae.preventDefault(),L(...H[Se]);Se==="Enter"&&!ae.repeat&&M()&&(ae.preventDefault(),O())}),addEventListener("keyup",ae=>{let Se=V[ae.code];Se&&f==="clav"&&(i[Se]=0)}),addEventListener("blur",()=>{y(),B()&&s(1)}),addEventListener("pointerdown",ae=>{ae.pointerType==="touch"||ae.pointerType==="pen"?w("tact"):w("clav"),B()&&o.pause(0)},!0);let J=(ae,Se)=>{let He=c(ae),ze=new Set;He.addEventListener("pointerdown",et=>{et.preventDefault();try{He.setPointerCapture(et.pointerId)}catch{}ze.add(et.pointerId),i[Se]=1,He.classList.add("ap")});for(let et of["pointerup","pointercancel","lostpointercapture"])He.addEventListener(et,F=>{ze.delete(F.pointerId),ze.size||(i[Se]=0,He.classList.remove("ap"))})};J("bf","f"),J("bb","b"),J("bv","v"),J("bga","g"),J("bdr","d");{let ae=c("zo"),Se=c("ma"),He=c("mb"),ze=null,et=0,F=()=>{ze=null,i.ax=0,Se.className="to",He.style.transform=""};ae.addEventListener("pointerdown",bt=>{if(ze===null){ze=bt.pointerId;try{ae.setPointerCapture(ze)}catch{}et=bt.clientX,Se.style.left=et+"px",Se.style.top=bt.clientY+"px",Se.className="to on",bt.preventDefault()}}),ae.addEventListener("pointermove",bt=>{if(bt.pointerId!==ze)return;let tt=(bt.clientX-et)/52;Math.abs(tt)>1&&(et=bt.clientX-Math.sign(tt)*52,tt=Math.sign(tt),Se.style.left=et+"px"),i.ax=Math.abs(tt)<.06?1e-6:tt,He.style.transform=`translate(${tt*40}px)`});for(let bt of["pointerup","pointercancel","lostpointercapture"])ae.addEventListener(bt,tt=>{tt.pointerId===ze&&F()})}for(let ae of["gesturestart","dblclick"])document.addEventListener(ae,Se=>Se.preventDefault());document.addEventListener("touchmove",ae=>{(!ae.target.closest||!ae.target.closest(".pan")||ae.touches.length>1)&&ae.preventDefault()},{passive:!1});let Y;addEventListener("pointermove",ae=>{ae.pointerType==="mouse"&&(u.classList.remove("sans"),clearTimeout(Y),Y=setTimeout(()=>u.classList.add("sans"),1800))});let re=ae=>ae?typeof ae=="number"?ae:Math.max(ae.value||0,ae.pressed?1:0):0;function ve(ae){let Se=[...ae.buttons].map(re),He=[...ae.axes];if(ae.mapping==="standard")return[Se,He[0]||0,He[1]||0];let ze=Se.slice();for(;ze.length<17;)ze.push(0);if(/054c|dualsense|dualshock|playstation/i.test(ae.id)&&!/xbox/i.test(ae.id)){ze[0]=Se[1],ze[1]=Se[2],ze[2]=Se[0],ze[12]=ze[13]=ze[14]=ze[15]=0;let et=He[9];if(et!==void 0&&et>=-1.01&&et<=1.01){let F=Math.round((et+1)*3.5);ze[12]=+(F===7||F<2),ze[15]=+(F>0&&F<4),ze[13]=+(F>2&&F<6),ze[14]=+(F>4)}}else Se.length<=11&&He.length>=6&&(ze[9]=Se[7]||0,ze[8]=Se[6]||0,ze[6]=He[2]>0?He[2]:0,ze[7]=He[5]>0?He[5]:0,ze[12]=+(He[7]<-.5),ze[13]=+(He[7]>.5),ze[14]=+(He[6]<-.5),ze[15]=+(He[6]>.5));return[ze.map(et=>et||0),He[0]||0,He[1]||0]}let ge=-1,Ze=[],te=0,ye="",Re=0,Oe="",Me=()=>{try{return[...navigator.getGamepads?navigator.getGamepads():[]].filter(ae=>ae&&ae.connected!==!1)}catch{return[]}},De=ae=>{h=/xbox|xinput|045e/i.test(ae.id)?0:/054c|dualsense|dualshock|playstation|wireless controller/i.test(ae.id)?1:0,d=h?/0ce6|0df2|dualsense/i.test(ae.id)?"Manette PS5":"Manette PlayStation":/xbox|xinput|045e/i.test(ae.id)?"Manette Xbox":"Manette"};function St(ae){let Se=Me();if(!Se.length)return;let He=M()?M().id:e.mode;He!==Oe&&(Oe=He,Re=performance.now());let ze=null;for(let Ce of Se){let[We,P,E]=ve(Ce);if(Math.abs(P)>.3||Math.abs(E)>.3||We.some(q=>q>.4)){ze=Ce;break}}if(ze&&(f!=="pad"||ze.index!==ge)&&(ge=ze.index,De(ze),Ze=ve(ze)[0].map(Ce=>Ce>.4),f="",w("pad")),f!=="pad")return;let et=Se.find(Ce=>Ce.index===ge);if(!et)return;let[F,bt,tt]=ve(et),qe=Ce=>F[Ce]>.4,pe=Ce=>qe(Ce)&&!Ze[Ce],Mt=performance.now()-Re>450;if(B()){let Ce=Math.abs(bt);i.ax=Ce>.12?Math.sign(bt)*Math.pow(Math.min(1,(Ce-.12)/.83),1.25):qe(14)?-1:qe(15)?1:0,i.f=F[6]>.2||qe(1)?1:0,i.b=!i.f&&(F[7]>.2||qe(0)||qe(5))?1:0,i.v=qe(3)||qe(4)?1:0,pe(9)&&s(1)}else{y();let Ce=M();if(Ce){p(Ce).includes(document.activeElement)||C(_(Ce));let We=qe(14)||bt<-.55?-1:qe(15)||bt>.55?1:0,P=qe(12)||tt<-.55?-1:qe(13)||tt>.55?1:0,E=P?"y"+P:We?"x"+We:"";E!==ye?(ye=E,te=.38,E&&L(P?0:We,P)):E&&(te-=ae)<0&&(te=.13,L(P?0:We,P)),pe(9)&&Ce.id==="pau"?s(0):Mt&&(pe(0)?O():pe(1)?N():Ce.id==="cho"&&(pe(4)||pe(5))&&l(pe(5)?1:-1))}}Ze=F.map(Ce=>Ce>.4)}function Fe(ae,Se,He){if(f!=="pad"||t.vi===0)return;let ze=Me().find(F=>F.index===ge),et=ze&&ze.vibrationActuator;if(!(!et||!et.playEffect))try{let F=et.playEffect("dual-rumble",{startDelay:0,duration:He,strongMagnitude:Math.min(1,ae),weakMagnitude:Math.min(1,Se)});F&&F.catch&&F.catch(()=>{})}catch{}}let lt=ae=>{if(t.vi!==0){try{f==="tact"&&navigator.vibrate&&navigator.vibrate(ae)}catch{}Array.isArray(ae)?Fe(1,1,700):Fe(.8,.6,180)}},ut=0,rt=(ae,Se,He)=>{ut-=ae,ut<0&&Se+He>.08&&(ut=.16,Fe(Se*.75,Se*.35+He,200))};addEventListener("gamepadconnected",ae=>{De(ae.gamepad),A(d+" pr\xEAte")}),addEventListener("gamepaddisconnected",ae=>{f==="pad"&&ae.gamepad.index===ge&&(ge=-1,B()&&s(1),w(a?"tact":"clav"),A("Manette d\xE9branch\xE9e"))});let Nt=c("bdi"),Dt=c("bvi"),cn=()=>{Nt.textContent=t.di?"Direction au doigt : fl\xE8ches":"Direction au doigt : glisser",Dt.textContent=t.vi===0?"Vibrations coup\xE9es":"Vibrations activ\xE9es"};Nt.onclick=()=>{t.di=t.di?0:1,n(),cn(),x()},Dt.onclick=()=>{t.vi=t.vi===0?1:0,n(),cn(),lt(60)},cn(),!a&&!navigator.maxTouchPoints&&(Nt.hidden=!0),c("bpl").onclick=W;let Pt=document.documentElement;return!Pt.requestFullscreen&&!Pt.webkitRequestFullscreen&&(c("bpl").hidden=!0,!navigator.standalone&&/iP(hone|ad|od)/.test(navigator.userAgent)&&(c("ios").hidden=!1)),w(a?"tact":"clav"),{manette:St,vib:lt,gronde:rt,aide:g,get src(){return f}}}var zd=0,Zu=1,Hd=2;var lr=1,kd=2,so=3,Bi=0,Sn=1,Lt=2,cr=0,ro=1,zi=2,Ku=3,Ju=4,oo=5;var ur=100,Gd=101,Vd=102,Wd=103,Xd=104,qd=200,ao=201,Yd=202,Zd=203,$u=204,hr=205,Kd=206,Jd=207,$d=208,jd=209,Qd=210,ep=211,tp=212,np=213,ip=214,pl=0,ml=1,gl=2,kr=3,xl=4,vl=5,_l=6,yl=7,ql=0,sp=1,rp=2,mi=0,ju=1,Qu=2,eh=3,th=4,nh=5,ih=6,sh=7,Fu="attached",op="detached",rh=300,us=301,Is=302,oa=303,aa=304,ui=1e3,ai=1001,Gr=1002,Ht=1003,lo=1004;var la=1005;var nn=1006,Yl=1007;var Hi=1008;var qn=1009,oh=1010,ah=1011,co=1012,Zl=1013,Ai=1014,In=1015,On=1016,Kl=1017,Jl=1018,fr=1020,lh=35902,ch=35899,uh=1021,hh=1022,gi=1023,Di=1026,ki=1027,uo=1028,$l=1029,Ps=1030,jl=1031;var Ql=1033,ca=33776,ua=33777,ha=33778,fa=33779,ec=35840,tc=35841,nc=35842,ic=35843,sc=36196,rc=37492,oc=37496,ac=37488,lc=37489,da=37490,cc=37491,uc=37808,hc=37809,fc=37810,dc=37811,pc=37812,mc=37813,gc=37814,xc=37815,vc=37816,_c=37817,yc=37818,Mc=37819,Sc=37820,bc=37821,Ec=36492,Tc=36494,wc=36495,Ac=36283,Rc=36284,pa=36285,Cc=36286;var Xs=2300,qs=2301,fl=2302,Ou=2303,Bu=2400,zu=2401,Hu=2402,ap=2500;var fh=0,ma=1,ho=2,lp=3200;var ga=0,cp=1,hs="",Xt="srgb",Un="srgb-linear",Go="linear",Ct="srgb";var dl=7680;var up=519,hp=512,fp=513,dp=514,dh=515,pp=516,mp=517,ph=518,mh=519,gh=35044;var xh="300 es",li=2e3,Vr=2001;function Hm(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var km={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(km.Float16Array=Float16Array);function Gm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Wr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function gp(){let i=Wr("canvas");return i.style.display="block",i}var Xf={},Xr=null;function Vo(...i){let e="THREE."+i.shift();Xr?Xr("log",e,...i):console.log(e,...i)}function xp(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Xe(...i){i=xp(i);let e="THREE."+i.shift();if(Xr)Xr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Je(...i){i=xp(i);let e="THREE."+i.shift();if(Xr)Xr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function ci(...i){let e=i.join(" ");e in Xf||(Xf[e]=!0,Xe(...i))}function vp(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var _p={[pl]:pl,[gl]:_l,[xl]:xl,[kr]:vl,[ml]:ml,[_l]:gl,[yl]:yl,[vl]:kr},Ui=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},wn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],qf=1234567,Bo=Math.PI/180,Ys=180/Math.PI;function Gi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(wn[i&255]+wn[i>>8&255]+wn[i>>16&255]+wn[i>>24&255]+"-"+wn[e&255]+wn[e>>8&255]+"-"+wn[e>>16&15|64]+wn[e>>24&255]+"-"+wn[t&63|128]+wn[t>>8&255]+"-"+wn[t>>16&255]+wn[t>>24&255]+wn[n&255]+wn[n>>8&255]+wn[n>>16&255]+wn[n>>24&255]).toLowerCase()}function ht(i,e,t){return Math.max(e,Math.min(t,i))}function vh(i,e){return(i%e+e)%e}function Vm(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Wm(i,e,t){return i!==e?(t-i)/(e-i):0}function zo(i,e,t){return(1-t)*i+t*e}function Xm(i,e,t,n){return zo(i,e,1-Math.exp(-t*n))}function qm(i,e=1){return e-Math.abs(vh(i,e*2)-e)}function Ym(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Zm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Km(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Jm(i,e){return i+Math.random()*(e-i)}function $m(i){return i*(.5-Math.random())}function jm(i){i!==void 0&&(qf=i);let e=qf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Qm(i){return i*Bo}function eg(i){return i*Ys}function tg(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function ng(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function xa(i){return Math.pow(2,Math.floor(Math.log2(i)))}function ig(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),u=o((e+n)/2),f=r((e-n)/2),h=o((e-n)/2),d=r((n-e)/2),m=o((n-e)/2);switch(s){case"XYX":i.set(a*u,l*f,l*h,a*c);break;case"YZY":i.set(l*h,a*u,l*f,a*c);break;case"ZXZ":i.set(l*f,l*h,a*u,a*c);break;case"XZX":i.set(a*u,l*m,l*d,a*c);break;case"YXY":i.set(l*d,a*u,l*m,a*c);break;case"ZYZ":i.set(l*m,l*d,a*u,a*c);break;default:Xe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ic(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function _h(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Ic(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function yh(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Ic(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Pc={DEG2RAD:Bo,RAD2DEG:Ys,generateUUID:Gi,clamp:ht,euclideanModulo:vh,mapLinear:Vm,inverseLerp:Wm,lerp:zo,damp:Xm,pingpong:qm,smoothstep:Ym,smootherstep:Zm,randInt:Km,randFloat:Jm,randFloatSpread:$m,seededRandom:jm,degToRad:Qm,radToDeg:eg,isPowerOfTwo:tg,ceilPowerOfTwo:ng,floorPowerOfTwo:xa,setQuaternionFromProperEuler:ig,normalize:yh,denormalize:_h},wh=class wh{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};wh.prototype.isVector2=!0;var Ae=wh,Jt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],f=n[s+3],h=r[o+0],d=r[o+1],m=r[o+2],v=r[o+3];if(f!==v||l!==h||c!==d||u!==m){let g=l*h+c*d+u*m+f*v;g<0&&(h=-h,d=-d,m=-m,v=-v,g=-g);let x=1-a;if(g<.9995){let y=Math.acos(g),w=Math.sin(y);x=Math.sin(x*y)/w,a=Math.sin(a*y)/w,l=l*x+h*a,c=c*x+d*a,u=u*x+m*a,f=f*x+v*a}else{l=l*x+h*a,c=c*x+d*a,u=u*x+m*a,f=f*x+v*a;let y=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=y,c*=y,u*=y,f*=y}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],f=r[o],h=r[o+1],d=r[o+2],m=r[o+3];return e[t]=a*m+u*f+l*d-c*h,e[t+1]=l*m+u*h+c*f-a*d,e[t+2]=c*m+u*d+a*h-l*f,e[t+3]=u*m-a*f-l*h-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),f=a(r/2),h=l(n/2),d=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=h*u*f+c*d*m,this._y=c*d*f-h*u*m,this._z=c*u*m+h*d*f,this._w=c*u*f-h*d*m;break;case"YXZ":this._x=h*u*f+c*d*m,this._y=c*d*f-h*u*m,this._z=c*u*m-h*d*f,this._w=c*u*f+h*d*m;break;case"ZXY":this._x=h*u*f-c*d*m,this._y=c*d*f+h*u*m,this._z=c*u*m+h*d*f,this._w=c*u*f-h*d*m;break;case"ZYX":this._x=h*u*f-c*d*m,this._y=c*d*f+h*u*m,this._z=c*u*m-h*d*f,this._w=c*u*f+h*d*m;break;case"YZX":this._x=h*u*f+c*d*m,this._y=c*d*f+h*u*m,this._z=c*u*m-h*d*f,this._w=c*u*f-h*d*m;break;case"XZY":this._x=h*u*f-c*d*m,this._y=c*d*f-h*u*m,this._z=c*u*m+h*d*f,this._w=c*u*f+h*d*m;break;default:Xe("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],f=t[10],h=n+a+f;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(u-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ht(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Ah=class Ah{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Yf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Yf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),u=2*(a*t-r*s),f=2*(r*n-o*t);return this.x=t+l*c+o*f-a*u,this.y=n+l*u+a*c-r*f,this.z=s+l*f+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ou.copy(this).projectOnVector(e),this.sub(ou)}reflect(e){return this.sub(ou.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ah.prototype.isVector3=!0;var U=Ah,ou=new U,Yf=new Jt,Rh=class Rh{constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],f=n[7],h=n[2],d=n[5],m=n[8],v=s[0],g=s[3],x=s[6],y=s[1],w=s[4],S=s[7],A=s[2],M=s[5],p=s[8];return r[0]=o*v+a*y+l*A,r[3]=o*g+a*w+l*M,r[6]=o*x+a*S+l*p,r[1]=c*v+u*y+f*A,r[4]=c*g+u*w+f*M,r[7]=c*x+u*S+f*p,r[2]=h*v+d*y+m*A,r[5]=h*g+d*w+m*M,r[8]=h*x+d*S+m*p,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=u*o-a*c,h=a*l-u*r,d=c*r-o*l,m=t*f+n*h+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return e[0]=f*v,e[1]=(s*c-u*n)*v,e[2]=(a*n-s*o)*v,e[3]=h*v,e[4]=(u*t-s*l)*v,e[5]=(s*r-a*t)*v,e[6]=d*v,e[7]=(n*l-c*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return ci("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(au.makeScale(e,t)),this}rotate(e){return ci("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(au.makeRotation(-e)),this}translate(e,t){return ci("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(au.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Rh.prototype.isMatrix3=!0;var nt=Rh,au=new nt,Zf=new nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Kf=new nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function sg(){let i={enabled:!0,workingColorSpace:Un,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ct&&(s.r=ts(s.r),s.g=ts(s.g),s.b=ts(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ct&&(s.r=Hr(s.r),s.g=Hr(s.g),s.b=Hr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===hs?Go:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Un]:{primaries:e,whitePoint:n,transfer:Go,toXYZ:Zf,fromXYZ:Kf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Xt},outputColorSpaceConfig:{drawingBufferColorSpace:Xt}},[Xt]:{primaries:e,whitePoint:n,transfer:Ct,toXYZ:Zf,fromXYZ:Kf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Xt}}}),i}var dt=sg();function ts(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Hr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Sr,Ml=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Sr===void 0&&(Sr=Wr("canvas")),Sr.width=e.width,Sr.height=e.height;let s=Sr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Sr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Wr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ts(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ts(t[n]/255)*255):t[n]=ts(t[n]);return{data:t,width:e.width,height:e.height}}else return Xe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},rg=0,qr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:rg++}),this.uuid=Gi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(lu(s[o].image)):r.push(lu(s[o]))}else r=lu(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function lu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ml.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Xe("Texture: Unable to serialize Texture."),{})}var og=0,cu=new U,hn=class i extends Ui{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ai,s=ai,r=nn,o=Hi,a=gi,l=qn,c=i.DEFAULT_ANISOTROPY,u=hs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:og++}),this.uuid=Gi(),this.name="",this.source=new qr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ae(0,0),this.repeat=new Ae(1,1),this.center=new Ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new nt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(cu).x}get height(){return this.source.getSize(cu).y}get depth(){return this.source.getSize(cu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Xe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Xe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==rh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ui:e.x=e.x-Math.floor(e.x);break;case ai:e.x=e.x<0?0:1;break;case Gr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ui:e.y=e.y-Math.floor(e.y);break;case ai:e.y=e.y<0?0:1;break;case Gr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};hn.DEFAULT_IMAGE=null;hn.DEFAULT_MAPPING=rh;hn.DEFAULT_ANISOTROPY=1;var Ch=class Ch{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ht(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],f=l[8],h=l[1],d=l[5],m=l[9],v=l[2],g=l[6],x=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+v)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(c+1)/2,S=(d+1)/2,A=(x+1)/2,M=(u+h)/4,p=(f+v)/4,_=(m+g)/4;return w>S&&w>A?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=M/n,r=p/n):S>A?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=M/s,r=_/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=p/r,s=_/r),this.set(n,s,r,t),this}let y=Math.sqrt((g-m)*(g-m)+(f-v)*(f-v)+(h-u)*(h-u));return Math.abs(y)<.001&&(y=1),this.x=(g-m)/y,this.y=(f-v)/y,this.z=(h-u)/y,this.w=Math.acos((c+d+x-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this.w=ht(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this.w=ht(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Ch.prototype.isVector4=!0;var ct=Ch,Sl=class extends Ui{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:nn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ct(0,0,e,t),this.scissorTest=!1,this.viewport=new ct(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new hn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:nn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new qr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},yn=class extends Sl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Wo=class extends hn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ht,this.minFilter=Ht,this.wrapR=ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Yr=class extends hn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ht,this.minFilter=Ht,this.wrapR=ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Xl=class Xl{constructor(e,t,n,s,r,o,a,l,c,u,f,h,d,m,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,u,f,h,d,m,v,g)}set(e,t,n,s,r,o,a,l,c,u,f,h,d,m,v,g){let x=this.elements;return x[0]=e,x[4]=t,x[8]=n,x[12]=s,x[1]=r,x[5]=o,x[9]=a,x[13]=l,x[2]=c,x[6]=u,x[10]=f,x[14]=h,x[3]=d,x[7]=m,x[11]=v,x[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Xl().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/br.setFromMatrixColumn(e,0).length(),r=1/br.setFromMatrixColumn(e,1).length(),o=1/br.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let h=o*u,d=o*f,m=a*u,v=a*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=d+m*c,t[5]=h-v*c,t[9]=-a*l,t[2]=v-h*c,t[6]=m+d*c,t[10]=o*l}else if(e.order==="YXZ"){let h=l*u,d=l*f,m=c*u,v=c*f;t[0]=h+v*a,t[4]=m*a-d,t[8]=o*c,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=d*a-m,t[6]=v+h*a,t[10]=o*l}else if(e.order==="ZXY"){let h=l*u,d=l*f,m=c*u,v=c*f;t[0]=h-v*a,t[4]=-o*f,t[8]=m+d*a,t[1]=d+m*a,t[5]=o*u,t[9]=v-h*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let h=o*u,d=o*f,m=a*u,v=a*f;t[0]=l*u,t[4]=m*c-d,t[8]=h*c+v,t[1]=l*f,t[5]=v*c+h,t[9]=d*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let h=o*l,d=o*c,m=a*l,v=a*c;t[0]=l*u,t[4]=v-h*f,t[8]=m*f+d,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=d*f+m,t[10]=h-v*f}else if(e.order==="XZY"){let h=o*l,d=o*c,m=a*l,v=a*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=h*f+v,t[5]=o*u,t[9]=d*f-m,t[2]=m*f-d,t[6]=a*u,t[10]=v*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ag,e,lg)}lookAt(e,t,n){let s=this.elements;return Jn.subVectors(e,t),Jn.lengthSq()===0&&(Jn.z=1),Jn.normalize(),ys.crossVectors(n,Jn),ys.lengthSq()===0&&(Math.abs(n.z)===1?Jn.x+=1e-4:Jn.z+=1e-4,Jn.normalize(),ys.crossVectors(n,Jn)),ys.normalize(),Na.crossVectors(Jn,ys),s[0]=ys.x,s[4]=Na.x,s[8]=Jn.x,s[1]=ys.y,s[5]=Na.y,s[9]=Jn.y,s[2]=ys.z,s[6]=Na.z,s[10]=Jn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],f=n[5],h=n[9],d=n[13],m=n[2],v=n[6],g=n[10],x=n[14],y=n[3],w=n[7],S=n[11],A=n[15],M=s[0],p=s[4],_=s[8],C=s[12],R=s[1],L=s[5],O=s[9],N=s[13],B=s[2],V=s[6],H=s[10],W=s[14],J=s[3],Y=s[7],re=s[11],ve=s[15];return r[0]=o*M+a*R+l*B+c*J,r[4]=o*p+a*L+l*V+c*Y,r[8]=o*_+a*O+l*H+c*re,r[12]=o*C+a*N+l*W+c*ve,r[1]=u*M+f*R+h*B+d*J,r[5]=u*p+f*L+h*V+d*Y,r[9]=u*_+f*O+h*H+d*re,r[13]=u*C+f*N+h*W+d*ve,r[2]=m*M+v*R+g*B+x*J,r[6]=m*p+v*L+g*V+x*Y,r[10]=m*_+v*O+g*H+x*re,r[14]=m*C+v*N+g*W+x*ve,r[3]=y*M+w*R+S*B+A*J,r[7]=y*p+w*L+S*V+A*Y,r[11]=y*_+w*O+S*H+A*re,r[15]=y*C+w*N+S*W+A*ve,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],f=e[6],h=e[10],d=e[14],m=e[3],v=e[7],g=e[11],x=e[15],y=l*d-c*h,w=a*d-c*f,S=a*h-l*f,A=o*d-c*u,M=o*h-l*u,p=o*f-a*u;return t*(v*y-g*w+x*S)-n*(m*y-g*A+x*M)+s*(m*w-v*A+x*p)-r*(m*S-v*M+g*p)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-n*(r*u-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=e[9],h=e[10],d=e[11],m=e[12],v=e[13],g=e[14],x=e[15],y=t*a-n*o,w=t*l-s*o,S=t*c-r*o,A=n*l-s*a,M=n*c-r*a,p=s*c-r*l,_=u*v-f*m,C=u*g-h*m,R=u*x-d*m,L=f*g-h*v,O=f*x-d*v,N=h*x-d*g,B=y*N-w*O+S*L+A*R-M*C+p*_;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/B;return e[0]=(a*N-l*O+c*L)*V,e[1]=(s*O-n*N-r*L)*V,e[2]=(v*p-g*M+x*A)*V,e[3]=(h*M-f*p-d*A)*V,e[4]=(l*R-o*N-c*C)*V,e[5]=(t*N-s*R+r*C)*V,e[6]=(g*S-m*p-x*w)*V,e[7]=(u*p-h*S+d*w)*V,e[8]=(o*O-a*R+c*_)*V,e[9]=(n*R-t*O-r*_)*V,e[10]=(m*M-v*S+x*y)*V,e[11]=(f*S-u*M-d*y)*V,e[12]=(a*C-o*L-l*_)*V,e[13]=(t*L-n*C+s*_)*V,e[14]=(v*w-m*A-g*y)*V,e[15]=(u*A-f*w+h*y)*V,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,f=a+a,h=r*c,d=r*u,m=r*f,v=o*u,g=o*f,x=a*f,y=l*c,w=l*u,S=l*f,A=n.x,M=n.y,p=n.z;return s[0]=(1-(v+x))*A,s[1]=(d+S)*A,s[2]=(m-w)*A,s[3]=0,s[4]=(d-S)*M,s[5]=(1-(h+x))*M,s[6]=(g+y)*M,s[7]=0,s[8]=(m+w)*p,s[9]=(g-y)*p,s[10]=(1-(h+v))*p,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=br.set(s[0],s[1],s[2]).length(),a=br.set(s[4],s[5],s[6]).length(),l=br.set(s[8],s[9],s[10]).length();r<0&&(o=-o),yi.copy(this);let c=1/o,u=1/a,f=1/l;return yi.elements[0]*=c,yi.elements[1]*=c,yi.elements[2]*=c,yi.elements[4]*=u,yi.elements[5]*=u,yi.elements[6]*=u,yi.elements[8]*=f,yi.elements[9]*=f,yi.elements[10]*=f,t.setFromRotationMatrix(yi),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=li,l=!1){let c=this.elements,u=2*r/(t-e),f=2*r/(n-s),h=(t+e)/(t-e),d=(n+s)/(n-s),m,v;if(l)m=r/(o-r),v=o*r/(o-r);else if(a===li)m=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===Vr)m=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=li,l=!1){let c=this.elements,u=2/(t-e),f=2/(n-s),h=-(t+e)/(t-e),d=-(n+s)/(n-s),m,v;if(l)m=1/(o-r),v=o/(o-r);else if(a===li)m=-2/(o-r),v=-(o+r)/(o-r);else if(a===Vr)m=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Xl.prototype.isMatrix4=!0;var Ke=Xl,br=new U,yi=new Ke,ag=new U(0,0,0),lg=new U(1,1,1),ys=new U,Na=new U,Jn=new U,Jf=new Ke,$f=new Jt,fn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],f=s[2],h=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(ht(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ht(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ht(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ht(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ht(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:Xe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Jf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Jf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return $f.setFromEuler(this),this.setFromQuaternion($f,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};fn.DEFAULT_ORDER="XYZ";var Xo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},cg=0,jf=new U,Er=new Jt,Ki=new Ke,Da=new U,To=new U,ug=new U,hg=new Jt,Qf=new U(1,0,0),ed=new U(0,1,0),td=new U(0,0,1),nd={type:"added"},fg={type:"removed"},Tr={type:"childadded",child:null},uu={type:"childremoved",child:null},hu=!0,fu=!0,Wt=class i extends Ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:cg++}),this.uuid=Gi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new U,t=new fn,n=new Jt,s=new U(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ke},normalMatrix:{value:new nt}}),this.matrix=new Ke,this.matrixWorld=new Ke,this.matrixAutoUpdate=hu,this.matrixWorldAutoUpdate=fu,this.matrixWorldNeedsUpdate=!1,this.layers=new Xo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Er.setFromAxisAngle(e,t),this.quaternion.multiply(Er),this}rotateOnWorldAxis(e,t){return Er.setFromAxisAngle(e,t),this.quaternion.premultiply(Er),this}rotateX(e){return this.rotateOnAxis(Qf,e)}rotateY(e){return this.rotateOnAxis(ed,e)}rotateZ(e){return this.rotateOnAxis(td,e)}translateOnAxis(e,t){return jf.copy(e).applyQuaternion(this.quaternion),this.position.add(jf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Qf,e)}translateY(e){return this.translateOnAxis(ed,e)}translateZ(e){return this.translateOnAxis(td,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ki.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Da.copy(e):Da.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),To.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ki.lookAt(To,Da,this.up):Ki.lookAt(Da,To,this.up),this.quaternion.setFromRotationMatrix(Ki),s&&(Ki.extractRotation(s.matrixWorld),Er.setFromRotationMatrix(Ki),this.quaternion.premultiply(Er.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Je("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(nd),Tr.child=e,this.dispatchEvent(Tr),Tr.child=null):Je("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(fg),uu.child=e,this.dispatchEvent(uu),uu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ki.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ki.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ki),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(nd),Tr.child=e,this.dispatchEvent(Tr),Tr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(To,e,ug),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(To,hg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),f=o(e.shapes),h=o(e.skeletons),d=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ci('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),hu}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ci('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),hu=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ci('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),fu}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ci('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),fu=e}};Wt.DEFAULT_UP=new U(0,1,0);var Kt=class extends Wt{constructor(){super(),this.isGroup=!0,this.type="Group"}},dg={type:"move"},Zr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Kt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Kt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Kt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let v of e.hand.values()){let g=t.getJointPose(v,n),x=this._getHandJoint(c,v);g!==null&&(x.matrix.fromArray(g.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=g.radius),x.visible=g!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),d=.02,m=.005;c.inputState.pinching&&h>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(dg)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Kt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},yp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Mi={h:0,s:0,l:0},Hs={h:0,s:0,l:0};function du(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Pe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Xt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=dt.workingColorSpace){return this.r=e,this.g=t,this.b=n,dt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=dt.workingColorSpace){if(e=vh(e,1),t=ht(t,0,1),n=ht(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=du(o,r,e+1/3),this.g=du(o,r,e),this.b=du(o,r,e-1/3)}return dt.colorSpaceToWorking(this,s),this}setStyle(e,t=Xt){function n(r){r!==void 0&&parseFloat(r)<1&&Xe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Xe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Xe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Xt){let n=yp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Xe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ts(e.r),this.g=ts(e.g),this.b=ts(e.b),this}copyLinearToSRGB(e){return this.r=Hr(e.r),this.g=Hr(e.g),this.b=Hr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Xt){return dt.workingToColorSpace(An.copy(this),e),Math.round(ht(An.r*255,0,255))*65536+Math.round(ht(An.g*255,0,255))*256+Math.round(ht(An.b*255,0,255))}getHexString(e=Xt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=dt.workingColorSpace){dt.workingToColorSpace(An.copy(this),t);let n=An.r,s=An.g,r=An.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=dt.workingColorSpace){return dt.workingToColorSpace(An.copy(this),t),e.r=An.r,e.g=An.g,e.b=An.b,e}getStyle(e=Xt){dt.workingToColorSpace(An.copy(this),e);let t=An.r,n=An.g,s=An.b;return e!==Xt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Mi),this.setHSL(Mi.h+e,Mi.s+t,Mi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Mi),e.getHSL(Hs),Mi.s===0&&(Mi.h=Hs.h),Hs.s===0&&(Hs.h=Mi.h);let n=zo(Mi.h,Hs.h,t),s=zo(Mi.s,Hs.s,t),r=zo(Mi.l,Hs.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},An=new Pe;Pe.NAMES=yp;var qo=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Pe(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Zs=class extends Wt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fn,this.environmentIntensity=1,this.environmentRotation=new fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Si=new U,Ji=new U,pu=new U,$i=new U,wr=new U,Ar=new U,id=new U,mu=new U,gu=new U,xu=new U,vu=new ct,_u=new ct,yu=new ct,Kr=class i{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Si.subVectors(e,t),s.cross(Si);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Si.subVectors(s,t),Ji.subVectors(n,t),pu.subVectors(e,t);let o=Si.dot(Si),a=Si.dot(Ji),l=Si.dot(pu),c=Ji.dot(Ji),u=Ji.dot(pu),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let h=1/f,d=(c*l-a*u)*h,m=(o*u-a*l)*h;return r.set(1-d-m,m,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,$i)===null?!1:$i.x>=0&&$i.y>=0&&$i.x+$i.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,$i)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,$i.x),l.addScaledVector(o,$i.y),l.addScaledVector(a,$i.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return vu.setScalar(0),_u.setScalar(0),yu.setScalar(0),vu.fromBufferAttribute(e,t),_u.fromBufferAttribute(e,n),yu.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(vu,r.x),o.addScaledVector(_u,r.y),o.addScaledVector(yu,r.z),o}static isFrontFacing(e,t,n,s){return Si.subVectors(n,t),Ji.subVectors(e,t),Si.cross(Ji).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Si.subVectors(this.c,this.b),Ji.subVectors(this.a,this.b),Si.cross(Ji).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;wr.subVectors(s,n),Ar.subVectors(r,n),mu.subVectors(e,n);let l=wr.dot(mu),c=Ar.dot(mu);if(l<=0&&c<=0)return t.copy(n);gu.subVectors(e,s);let u=wr.dot(gu),f=Ar.dot(gu);if(u>=0&&f<=u)return t.copy(s);let h=l*f-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(n).addScaledVector(wr,o);xu.subVectors(e,r);let d=wr.dot(xu),m=Ar.dot(xu);if(m>=0&&d<=m)return t.copy(r);let v=d*c-l*m;if(v<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(n).addScaledVector(Ar,a);let g=u*m-d*f;if(g<=0&&f-u>=0&&d-m>=0)return id.subVectors(r,s),a=(f-u)/(f-u+(d-m)),t.copy(s).addScaledVector(id,a);let x=1/(g+v+h);return o=v*x,a=h*x,t.copy(n).addScaledVector(wr,o).addScaledVector(Ar,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},jn=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(bi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(bi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=bi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,bi):bi.fromBufferAttribute(r,o),bi.applyMatrix4(e.matrixWorld),this.expandByPoint(bi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ua.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ua.copy(n.boundingBox)),Ua.applyMatrix4(e.matrixWorld),this.union(Ua)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,bi),bi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(wo),Fa.subVectors(this.max,wo),Rr.subVectors(e.a,wo),Cr.subVectors(e.b,wo),Ir.subVectors(e.c,wo),!Mu(pg,Rr,Cr,Ir,Fa)))return!1;Ms.subVectors(Cr,Rr),Ss.subVectors(Ir,Cr),ks.subVectors(Rr,Ir);let t=[0,-Ms.z,Ms.y,0,-Ss.z,Ss.y,0,-ks.z,ks.y,Ms.z,0,-Ms.x,Ss.z,0,-Ss.x,ks.z,0,-ks.x,-Ms.y,Ms.x,0,-Ss.y,Ss.x,0,-ks.y,ks.x,0];return Mu(t,Rr,Cr,Ir,Fa)?(Oa.crossVectors(Ms,Ss),t=[Oa.x,Oa.y,Oa.z],Mu(t,Rr,Cr,Ir,Fa)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,bi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(bi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ji),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ji=[new U,new U,new U,new U,new U,new U,new U,new U],bi=new U,Ua=new jn,Rr=new U,Cr=new U,Ir=new U,Ms=new U,Ss=new U,ks=new U,wo=new U,Fa=new U,Oa=new U,Gs=new U,pg=[1,0,0,0,1,0,0,0,1];function Mu(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Gs.fromArray(i,r);let a=s.x*Math.abs(Gs.x)+s.y*Math.abs(Gs.y)+s.z*Math.abs(Gs.z),l=e.dot(Gs),c=t.dot(Gs),u=n.dot(Gs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var on=new U,Ba=new Ae,mg=0,qt=class extends Ui{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:mg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=gh,this.updateRanges=[],this.gpuType=In,this.version=0,this._normalizationScale=e!==void 0?Ic(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ba.fromBufferAttribute(this,t),Ba.applyMatrix3(e),this.setXY(t,Ba.x,Ba.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyMatrix3(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyMatrix4(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyNormalMatrix(e),this.setXYZ(t,on.x,on.y,on.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.transformDirection(e),this.setXYZ(t,on.x,on.y,on.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):_h(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):yh(e,this.array)}};var Ks=class extends qt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Js=class extends qt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var $e=class extends qt{constructor(e,t,n){super(new Float32Array(e),t,n)}},gg=new jn,Ao=new U,Su=new U,Wn=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):gg.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ao.subVectors(e,this.center);let t=Ao.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ao,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Su.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ao.copy(e.center).add(Su)),this.expandByPoint(Ao.copy(e.center).sub(Su))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},xg=0,oi=new Ke,bu=new Wt,Pr=new U,$n=new jn,Ro=new jn,Pi=new U,za=new U,Ha=new U,_t=class i extends Ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:xg++}),this.uuid=Gi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Hm(e)?Js:Ks)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new nt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return oi.makeRotationFromQuaternion(e),this.applyMatrix4(oi),this}rotateX(e){return oi.makeRotationX(e),this.applyMatrix4(oi),this}rotateY(e){return oi.makeRotationY(e),this.applyMatrix4(oi),this}rotateZ(e){return oi.makeRotationZ(e),this.applyMatrix4(oi),this}translate(e,t,n){return oi.makeTranslation(e,t,n),this.applyMatrix4(oi),this}scale(e,t,n){return oi.makeScale(e,t,n),this.applyMatrix4(oi),this}lookAt(e){return bu.lookAt(e),bu.updateMatrix(),this.applyMatrix4(bu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Pr).negate(),this.translate(Pr.x,Pr.y,Pr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new $e(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Xe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new jn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Je("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];$n.setFromBufferAttribute(r),this.morphTargetsRelative?(za.addVectors(this.boundingBox.min,$n.min),Ha.addVectors(this.boundingBox.max,$n.max),this.boundingBox.expandByPoint(za),this.boundingBox.expandByPoint(Ha)):(this.boundingBox.expandByPoint($n.min),this.boundingBox.expandByPoint($n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Je('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Wn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Je("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let n=this.boundingSphere.center;if($n.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Ro.setFromBufferAttribute(a),this.morphTargetsRelative?(za.addVectors($n.min,Ro.min),Ha.addVectors($n.max,Ro.max),$n.expandByPoint(za),$n.expandByPoint(Ha)):($n.expandByPoint(Ro.min),$n.expandByPoint(Ro.max))}$n.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Pi.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Pi));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Pi.fromBufferAttribute(a,c),l&&(Pr.fromBufferAttribute(e,c),Pi.add(Pr)),s=Math.max(s,n.distanceToSquared(Pi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Je('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Je("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new qt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)a[C]=new U,l[C]=new U;let u=new U,f=new U,h=new U,d=new Ae,m=new Ae,v=new Ae,g=new U,x=new U;function y(C,R,L){c[C]=c[R]=c[L]=1,u.fromBufferAttribute(n,C),f.fromBufferAttribute(n,R),h.fromBufferAttribute(n,L),d.fromBufferAttribute(r,C),m.fromBufferAttribute(r,R),v.fromBufferAttribute(r,L),f.sub(u),h.sub(u),m.sub(d),v.sub(d);let O=1/(m.x*v.y-v.x*m.y);isFinite(O)&&(g.copy(f).multiplyScalar(v.y).addScaledVector(h,-m.y).multiplyScalar(O),x.copy(h).multiplyScalar(m.x).addScaledVector(f,-v.x).multiplyScalar(O),a[C].add(g),a[R].add(g),a[L].add(g),l[C].add(x),l[R].add(x),l[L].add(x))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let C=0,R=w.length;C<R;++C){let L=w[C],O=L.start,N=L.count;for(let B=O,V=Math.min(e.count,O+N);B<V;B+=3)y(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let S=new U,A=new U,M=new U,p=new U;function _(C){M.fromBufferAttribute(s,C),p.copy(M);let R=a[C];S.copy(R),S.sub(M.multiplyScalar(M.dot(R))).normalize(),S.lengthSq()===0&&(Math.abs(p.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(p,S).normalize()),A.crossVectors(p,R);let O=A.dot(l[C])<0?-1:1;o.setXYZW(C,S.x,S.y,S.z,O)}for(let C=0,R=n.count;C<R;++C)c[C]&&_(C);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new qt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);let s=new U,r=new U,o=new U,a=new U,l=new U,c=new U,u=new U,f=new U;if(e)for(let h=0,d=e.count;h<d;h+=3){let m=e.getX(h+0),v=e.getX(h+1),g=e.getX(h+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,g),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),a.add(u),l.add(u),c.add(u),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let h=0,d=t.count;h<d;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Pi.fromBufferAttribute(e,t),Pi.normalize(),e.setXYZ(t,Pi.x,Pi.y,Pi.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,f=a.normalized,h=new c.constructor(l.length*u),d=0,m=0;for(let v=0,g=l.length;v<g;v++){a.isInterleavedBufferAttribute?d=l[v]*a.data.stride+a.offset:d=l[v]*u;for(let x=0;x<u;x++)h[m++]=c[d++]}return new qt(h,u,f)}if(this.index===null)return Xe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,f=c.length;u<f;u++){let h=c[u],d=e(h,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){let d=c[f];u.push(d.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],f=r[c];for(let h=0,d=f.length;h<d;h++)u.push(f[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},$s=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=gh,this.updateRanges=[],this.version=0,this.uuid=Gi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=sd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=sd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function sd(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Gi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Dn=new U,Ts=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Ic(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Dn.fromBufferAttribute(this,t),Dn.applyMatrix4(e),this.setXYZ(t,Dn.x,Dn.y,Dn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Dn.fromBufferAttribute(this,t),Dn.applyNormalMatrix(e),this.setXYZ(t,Dn.x,Dn.y,Dn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Dn.fromBufferAttribute(this,t),Dn.transformDirection(e),this.setXYZ(t,Dn.x,Dn.y,Dn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Vo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new qt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Vo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):_h(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):yh(e,this.data.array)}},Eu=new U,vg=new U,_g=new nt,Ei=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Eu.subVectors(n,t).cross(vg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Eu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||_g.getNormalMatrix(e),s=this.coplanarPoint(Eu).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},yg=0,Rn=class extends Ui{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:yg++}),this.uuid=Gi(),this.name="",this.type="Material",this.blending=ro,this.side=Bi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$u,this.blendDst=hr,this.blendEquation=ur,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pe(0,0,0),this.blendAlpha=0,this.depthFunc=kr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=up,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=dl,this.stencilZFail=dl,this.stencilZPass=dl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Xe(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Xe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Pe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Ei().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ae().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ae().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},hi=class extends Rn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Pe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Lr,Co=new U,Nr=new U,Dr=new U,Ur=new Ae,Io=new Ae,Mp=new Ke,ka=new U,Po=new U,Ga=new U,rd=new Ae,Tu=new Ae,od=new Ae,Ti=class extends Wt{constructor(e=new hi){if(super(),this.isSprite=!0,this.type="Sprite",Lr===void 0){Lr=new _t;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new $s(t,5);Lr.setIndex([0,1,2,0,2,3]),Lr.setAttribute("position",new Ts(n,3,0,!1)),Lr.setAttribute("uv",new Ts(n,2,3,!1))}this.geometry=Lr,this.material=e,this.center=new Ae(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Je('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Nr.setFromMatrixScale(this.matrixWorld),Mp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Dr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Nr.multiplyScalar(-Dr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Va(ka.set(-.5,-.5,0),Dr,o,Nr,s,r),Va(Po.set(.5,-.5,0),Dr,o,Nr,s,r),Va(Ga.set(.5,.5,0),Dr,o,Nr,s,r),rd.set(0,0),Tu.set(1,0),od.set(1,1);let a=e.ray.intersectTriangle(ka,Po,Ga,!1,Co);if(a===null&&(Va(Po.set(-.5,.5,0),Dr,o,Nr,s,r),Tu.set(0,1),a=e.ray.intersectTriangle(ka,Ga,Po,!1,Co),a===null))return;let l=e.ray.origin.distanceTo(Co);l<e.near||l>e.far||t.push({distance:l,point:Co.clone(),uv:Kr.getInterpolation(Co,ka,Po,Ga,rd,Tu,od,new Ae),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function Va(i,e,t,n,s,r){Ur.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Io.x=r*Ur.x-s*Ur.y,Io.y=s*Ur.x+r*Ur.y):Io.copy(Ur),i.copy(e),i.x+=Io.x,i.y+=Io.y,i.applyMatrix4(Mp)}var Qi=new U,wu=new U,Wa=new U,Xa=new U,js=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Qi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Qi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Qi.copy(this.origin).addScaledVector(this.direction,t),Qi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){wu.copy(e).add(t).multiplyScalar(.5),Wa.copy(t).sub(e).normalize(),Xa.copy(this.origin).sub(wu);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Wa),a=Xa.dot(this.direction),l=-Xa.dot(Wa),c=Xa.lengthSq(),u=Math.abs(1-o*o),f,h,d,m;if(u>0)if(f=o*l-a,h=o*a-l,m=r*u,f>=0)if(h>=-m)if(h<=m){let v=1/u;f*=v,h*=v,d=f*(f+o*h+2*a)+h*(o*f+h+2*l)+c}else h=r,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*l)+c;else h=-r,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*l)+c;else h<=-m?(f=Math.max(0,-(-o*r+a)),h=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+h*(h+2*l)+c):h<=m?(f=0,h=Math.min(Math.max(-r,-l),r),d=h*(h+2*l)+c):(f=Math.max(0,-(o*r+a)),h=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+h*(h+2*l)+c);else h=o>0?-r:r,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(wu).addScaledVector(Wa,h),d}intersectSphere(e,t){if(e.radius<0)return null;Qi.subVectors(e.center,this.origin);let n=Qi.dot(this.direction),s=Qi.dot(Qi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(e.min.z-h.z)*f,l=(e.max.z-h.z)*f):(a=(e.max.z-h.z)*f,l=(e.min.z-h.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Qi)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,f=e.x-o.x,h=e.y-o.y,d=e.z-o.z,m=t.x-o.x,v=t.y-o.y,g=t.z-o.z,x=n.x-o.x,y=n.y-o.y,w=n.z-o.z,S=Math.abs(l),A=Math.abs(c),M=Math.abs(u),p,_,C,R,L,O,N,B,V,H,W,J;if(S>=A&&S>=M?(C=l,O=f,V=m,J=x,l>=0?(p=c,_=u,R=h,L=d,N=v,B=g,H=y,W=w):(p=u,_=c,R=d,L=h,N=g,B=v,H=w,W=y)):A>=M?(C=c,O=h,V=v,J=y,c>=0?(p=u,_=l,R=d,L=f,N=g,B=m,H=w,W=x):(p=l,_=u,R=f,L=d,N=m,B=g,H=x,W=w)):(C=u,O=d,V=g,J=w,u>=0?(p=l,_=c,R=f,L=h,N=m,B=v,H=x,W=y):(p=c,_=l,R=h,L=f,N=v,B=m,H=y,W=x)),C===0)return null;let Y=p/C,re=_/C,ve=1/C,ge=R-Y*O,Ze=L-re*O,te=N-Y*V,ye=B-re*V,Re=H-Y*J,Oe=W-re*J,Me=Re*ye-Oe*te,De=ge*Oe-Ze*Re,St=te*Ze-ye*ge;if(s){if(Me<0||De<0||St<0)return null}else if((Me<0||De<0||St<0)&&(Me>0||De>0||St>0))return null;let Fe=Me+De+St;if(Fe===0)return null;let lt=ve*(Me*O+De*V+St*J);return(Fe>0?lt<0:lt>0)?null:this.at(lt/Fe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Qn=class extends Rn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.combine=ql,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ad=new Ke,Vs=new js,qa=new Wn,ld=new U,Ya=new U,Za=new U,Ka=new U,cd=new U,ud=new U,hd=new U,Ja=new Ae,$a=new Ae,ja=new Ae,Au=new ct,Qa=new ct,fd=new U,el=new U,gt=class extends Wt{constructor(e=new _t,t=new Qn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){Qa.setScalar(0);for(let c=0,u=o.length;c<u;c++){let f=l[c];f!==0&&(Au.fromBufferAttribute(o[c],t),a?Qa.addScaledVector(Au,f):Qa.addScaledVector(Au.sub(n),f))}n.add(Qa)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),qa.copy(n.boundingSphere),qa.applyMatrix4(r),Vs.copy(e.ray).recast(e.near),!(qa.containsPoint(Vs.origin)===!1&&(Vs.intersectSphere(qa,ld)===null||Vs.origin.distanceToSquared(ld)>(e.far-e.near)**2))&&(ad.copy(r).invert(),Vs.copy(e.ray).applyMatrix4(ad),!(n.boundingBox!==null&&Vs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Vs)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,h=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,v=h.length;m<v;m++){let g=h[m],x=o[g.materialIndex],y=Math.max(g.start,d.start),w=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let S=y,A=w;S<A;S+=3){let M=a.getX(S),p=a.getX(S+1),_=a.getX(S+2);s=tl(this,x,e,n,c,u,f,M,p,_),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let g=m,x=v;g<x;g+=3){let y=a.getX(g),w=a.getX(g+1),S=a.getX(g+2);s=tl(this,o,e,n,c,u,f,y,w,S),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,v=h.length;m<v;m++){let g=h[m],x=o[g.materialIndex],y=Math.max(g.start,d.start),w=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let S=y,A=w;S<A;S+=3){let M=S,p=S+1,_=S+2;s=tl(this,x,e,n,c,u,f,M,p,_),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let g=m,x=v;g<x;g+=3){let y=g,w=g+1,S=g+2;s=tl(this,o,e,n,c,u,f,y,w,S),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Mg(i,e,t,n,s,r,o,a){let l;if(e.side===Sn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===Bi,a),l===null)return null;el.copy(a),el.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(el);return c<t.near||c>t.far?null:{distance:c,point:el.clone(),object:i}}function tl(i,e,t,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,Ya),i.getVertexAttribute("position",l,Za),i.getVertexAttribute("position",c,Ka);let u=Mg(i,e,t,n,Ya,Za,Ka,fd);if(u){let f=new U;Kr.getBarycoord(fd,Ya,Za,Ka,f),s&&(i.getVertexAttribute("uv",a,Ja),i.getVertexAttribute("uv",l,$a),i.getVertexAttribute("uv",c,ja),u.uv=new Ae().addScaledVector(Ja,f.x).addScaledVector($a,f.y).addScaledVector(ja,f.z)),r&&(i.getVertexAttribute("uv1",a,Ja),i.getVertexAttribute("uv1",l,$a),i.getVertexAttribute("uv1",c,ja),u.uv1=new Ae().addScaledVector(Ja,f.x).addScaledVector($a,f.y).addScaledVector(ja,f.z)),o&&(i.getVertexAttribute("normal",a,cd),i.getVertexAttribute("normal",l,ud),i.getVertexAttribute("normal",c,hd),u.normal=new U().addScaledVector(cd,f.x).addScaledVector(ud,f.y).addScaledVector(hd,f.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new U,materialIndex:0};Kr.getNormal(Ya,Za,Ka,h.normal),u.face=h,u.barycoord=f}return u}var Lo=new ct,dd=new ct,pd=new ct,md=new ct,No=new ct,nl=new U,Ru=new Wn,gd=new Ke,Cu=new js,Yo=class extends gt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Fu,this.bindMatrix=new Ke,this.bindMatrixInverse=new Ke,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new jn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,nl),this.boundingBox.expandByPoint(nl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Wn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,nl),this.boundingSphere.expandByPoint(nl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ru.copy(this.boundingSphere),Ru.applyMatrix4(s),e.ray.intersectsSphere(Ru)!==!1&&(gd.copy(s).invert(),Cu.copy(e.ray).applyMatrix4(gd),!(this.boundingBox!==null&&Cu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Cu)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(No.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,No),n.x=No.x,n.y=No.y,n.z=No.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ct,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Fu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===op?this.bindMatrixInverse.copy(this.bindMatrix).invert():Xe("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;dd.fromBufferAttribute(s.attributes.skinIndex,e),pd.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Lo.copy(t),t.set(0,0,0,0)):(Lo.set(t.x,t.y,t.z,1),t.set(0,0,0)),Lo.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=pd.getComponent(r);if(o!==0){let a=dd.getComponent(r);md.copy(Lo).applyMatrix4(n.boneInverses[a]).applyMatrix4(n.bones[a].matrixWorld),t.addScaledVector(md,o)}}return t.isVector4&&(t.w=Lo.w),t.applyMatrix4(this.bindMatrixInverse)}},Jr=class extends Wt{constructor(){super(),this.isBone=!0,this.type="Bone"}},$r=class extends hn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=Ht,u=Ht,f,h){super(null,o,a,l,c,u,s,r,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},xd=new Ke,Sg=new Ke,Zo=class i{constructor(e=[],t=[]){this.uuid=Gi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Xe("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Ke)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ke;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:Sg;xd.multiplyMatrices(a,t[r]),xd.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new $r(t,e,e,gi,In);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(Xe("Skeleton: No bone found with UUID:",r),o=new Jr),this.bones.push(o),this.boneInverses.push(new Ke().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},dn=class extends qt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Fr=new Ke,vd=new Ke,il=[],_d=new jn,bg=new Ke,Do=new gt,Uo=new Wn,fi=class extends gt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new dn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,bg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new jn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Fr),_d.copy(e.boundingBox).applyMatrix4(Fr),this.boundingBox.union(_d)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Wn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Fr),Uo.copy(e.boundingSphere).applyMatrix4(Fr),this.boundingSphere.union(Uo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Do.geometry=this.geometry,Do.material=this.material,Do.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Uo.copy(this.boundingSphere),Uo.applyMatrix4(n),e.ray.intersectsSphere(Uo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Fr),vd.multiplyMatrices(n,Fr),Do.matrixWorld=vd,Do.raycast(e,il);for(let o=0,a=il.length;o<a;o++){let l=il[o];l.instanceId=r,l.object=this,t.push(l)}il.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new dn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new $r(new Float32Array(s*this.count),s,this.count,uo,In));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ws=new Wn,Eg=new Ae(.5,.5),sl=new U,ws=class{constructor(e=new Ei,t=new Ei,n=new Ei,s=new Ei,r=new Ei,o=new Ei){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=li,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],f=r[5],h=r[6],d=r[7],m=r[8],v=r[9],g=r[10],x=r[11],y=r[12],w=r[13],S=r[14],A=r[15];if(s[0].setComponents(c-o,d-u,x-m,A-y).normalize(),s[1].setComponents(c+o,d+u,x+m,A+y).normalize(),s[2].setComponents(c+a,d+f,x+v,A+w).normalize(),s[3].setComponents(c-a,d-f,x-v,A-w).normalize(),n)s[4].setComponents(l,h,g,S).normalize(),s[5].setComponents(c-l,d-h,x-g,A-S).normalize();else if(s[4].setComponents(c-l,d-h,x-g,A-S).normalize(),t===li)s[5].setComponents(c+l,d+h,x+g,A+S).normalize();else if(t===Vr)s[5].setComponents(l,h,g,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ws.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ws.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ws)}intersectsSprite(e){Ws.center.set(0,0,0);let t=Eg.distanceTo(e.center);return Ws.radius=.7071067811865476+t,Ws.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ws)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(sl.x=s.normal.x>0?e.max.x:e.min.x,sl.y=s.normal.y>0?e.max.y:e.min.y,sl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(sl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},yd=new Ke,bl=class i{constructor(){this.coordinateSystem=li,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];yd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ws),n[s].setFromProjectionMatrix(yd,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ws),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var ns=class extends Rn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Pe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},El=new U,Tl=new U,Md=new Ke,Fo=new js,rl=new Wn,Iu=new U,Sd=new U,Qs=class extends Wt{constructor(e=new _t,t=new ns){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)El.fromBufferAttribute(t,s-1),Tl.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=El.distanceTo(Tl);e.setAttribute("lineDistance",new $e(n,1))}else Xe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),rl.copy(n.boundingSphere),rl.applyMatrix4(s),rl.radius+=r,e.ray.intersectsSphere(rl)===!1)return;Md.copy(s).invert(),Fo.copy(e.ray).applyMatrix4(Md);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){let d=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let v=d,g=m-1;v<g;v+=c){let x=u.getX(v),y=u.getX(v+1),w=ol(this,e,Fo,l,x,y,v);w&&t.push(w)}if(this.isLineLoop){let v=u.getX(m-1),g=u.getX(d),x=ol(this,e,Fo,l,v,g,m-1);x&&t.push(x)}}else{let d=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let v=d,g=m-1;v<g;v+=c){let x=ol(this,e,Fo,l,v,v+1,v);x&&t.push(x)}if(this.isLineLoop){let v=ol(this,e,Fo,l,m-1,d,m-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ol(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(El.fromBufferAttribute(a,s),Tl.fromBufferAttribute(a,r),t.distanceSqToSegment(El,Tl,Iu,Sd)>n)return;Iu.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Iu);if(!(c<e.near||c>e.far))return{distance:c,point:Sd.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var bd=new U,Ed=new U,As=class extends Qs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)bd.fromBufferAttribute(t,s),Ed.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+bd.distanceTo(Ed);e.setAttribute("lineDistance",new $e(n,1))}else Xe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ko=class extends Qs{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},jr=class extends Rn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Pe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Td=new Ke,ku=new js,al=new Wn,ll=new U,er=class extends Wt{constructor(e=new _t,t=new jr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),al.copy(n.boundingSphere),al.applyMatrix4(s),al.radius+=r,e.ray.intersectsSphere(al)===!1)return;Td.copy(s).invert(),ku.copy(e.ray).applyMatrix4(Td);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=n.index,f=n.attributes.position;if(c!==null){let h=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let m=h,v=d;m<v;m++){let g=c.getX(m);ll.fromBufferAttribute(f,g),wd(ll,g,l,s,e,t,this)}}else{let h=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let m=h,v=d;m<v;m++)ll.fromBufferAttribute(f,m),wd(ll,m,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function wd(i,e,t,n,s,r,o){let a=ku.distanceSqToPoint(i);if(a<t){let l=new U;ku.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Jo=class extends hn{constructor(e=[],t=us,n,s,r,o,a,l,c,u){super(e,t,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},tr=class extends hn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var is=class extends hn{constructor(e,t,n=Ai,s,r,o,a=Ht,l=Ht,c,u=Di,f=1){if(u!==Di&&u!==ki)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:f};super(h,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new qr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},$o=class extends is{constructor(e,t=Ai,n=us,s,r,o=Ht,a=Ht,l,c=Di){let u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,n,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},jo=class extends hn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},At=class i extends _t{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],f=[],h=0,d=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,s,o,2),m("x","z","y",1,-1,e,n,-t,s,o,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new $e(c,3)),this.setAttribute("normal",new $e(u,3)),this.setAttribute("uv",new $e(f,2));function m(v,g,x,y,w,S,A,M,p,_,C){let R=S/p,L=A/_,O=S/2,N=A/2,B=M/2,V=p+1,H=_+1,W=0,J=0,Y=new U;for(let re=0;re<H;re++){let ve=re*L-N;for(let ge=0;ge<V;ge++){let Ze=ge*R-O;Y[v]=Ze*y,Y[g]=ve*w,Y[x]=B,c.push(Y.x,Y.y,Y.z),Y[v]=0,Y[g]=0,Y[x]=M>0?1:-1,u.push(Y.x,Y.y,Y.z),f.push(ge/p),f.push(1-re/_),W+=1}}for(let re=0;re<_;re++)for(let ve=0;ve<p;ve++){let ge=h+ve+V*re,Ze=h+ve+V*(re+1),te=h+(ve+1)+V*(re+1),ye=h+(ve+1)+V*re;l.push(ge,Ze,ye),l.push(Ze,te,ye),J+=6}a.addGroup(d,J,C),d+=J,h+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Cn=class i extends _t{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],h=[],d=[],m=0,v=[],g=n/2,x=0;y(),o===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(u),this.setAttribute("position",new $e(f,3)),this.setAttribute("normal",new $e(h,3)),this.setAttribute("uv",new $e(d,2));function y(){let S=new U,A=new U,M=0,p=(t-e)/n;for(let _=0;_<=r;_++){let C=[],R=_/r,L=R*(t-e)+e;for(let O=0;O<=s;O++){let N=O/s,B=N*l+a,V=Math.sin(B),H=Math.cos(B);A.x=L*V,A.y=-R*n+g,A.z=L*H,f.push(A.x,A.y,A.z),S.set(V,p,H).normalize(),h.push(S.x,S.y,S.z),d.push(N,1-R),C.push(m++)}v.push(C)}for(let _=0;_<s;_++)for(let C=0;C<r;C++){let R=v[C][_],L=v[C+1][_],O=v[C+1][_+1],N=v[C][_+1];(e>0||C!==0)&&(u.push(R,L,N),M+=3),(t>0||C!==r-1)&&(u.push(L,O,N),M+=3)}c.addGroup(x,M,0),x+=M}function w(S){let A=m,M=new Ae,p=new U,_=0,C=S===!0?e:t,R=S===!0?1:-1;for(let O=1;O<=s;O++)f.push(0,g*R,0),h.push(0,R,0),d.push(.5,.5),m++;let L=m;for(let O=0;O<=s;O++){let B=O/s*l+a,V=Math.cos(B),H=Math.sin(B);p.x=C*H,p.y=g*R,p.z=C*V,f.push(p.x,p.y,p.z),h.push(0,R,0),M.x=V*.5+.5,M.y=H*.5*R+.5,d.push(M.x,M.y),m++}for(let O=0;O<s;O++){let N=A+O,B=L+O;S===!0?u.push(B,B+1,N):u.push(B+1,B,N),_+=3}c.addGroup(x,_,S===!0?1:2),x+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var wl=class i extends _t{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),u(),this.setAttribute("position",new $e(r,3)),this.setAttribute("normal",new $e(r.slice(),3)),this.setAttribute("uv",new $e(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let w=new U,S=new U,A=new U;for(let M=0;M<t.length;M+=3)d(t[M+0],w),d(t[M+1],S),d(t[M+2],A),l(w,S,A,y)}function l(y,w,S,A){let M=A+1,p=[];for(let _=0;_<=M;_++){p[_]=[];let C=y.clone().lerp(S,_/M),R=w.clone().lerp(S,_/M),L=M-_;for(let O=0;O<=L;O++)O===0&&_===M?p[_][O]=C:p[_][O]=C.clone().lerp(R,O/L)}for(let _=0;_<M;_++)for(let C=0;C<2*(M-_)-1;C++){let R=Math.floor(C/2);C%2===0?(h(p[_][R+1]),h(p[_+1][R]),h(p[_][R])):(h(p[_][R+1]),h(p[_+1][R+1]),h(p[_+1][R]))}}function c(y){let w=new U;for(let S=0;S<r.length;S+=3)w.x=r[S+0],w.y=r[S+1],w.z=r[S+2],w.normalize().multiplyScalar(y),r[S+0]=w.x,r[S+1]=w.y,r[S+2]=w.z}function u(){let y=new U;for(let w=0;w<r.length;w+=3){y.x=r[w+0],y.y=r[w+1],y.z=r[w+2];let S=g(y)/2/Math.PI+.5,A=x(y)/Math.PI+.5;o.push(S,1-A)}m(),f()}function f(){for(let y=0;y<o.length;y+=6){let w=o[y+0],S=o[y+2],A=o[y+4],M=Math.max(w,S,A),p=Math.min(w,S,A);M>.9&&p<.1&&(w<.2&&(o[y+0]+=1),S<.2&&(o[y+2]+=1),A<.2&&(o[y+4]+=1))}}function h(y){r.push(y.x,y.y,y.z)}function d(y,w){let S=y*3;w.x=e[S+0],w.y=e[S+1],w.z=e[S+2]}function m(){let y=new U,w=new U,S=new U,A=new U,M=new Ae,p=new Ae,_=new Ae;for(let C=0,R=0;C<r.length;C+=9,R+=6){y.set(r[C+0],r[C+1],r[C+2]),w.set(r[C+3],r[C+4],r[C+5]),S.set(r[C+6],r[C+7],r[C+8]),M.set(o[R+0],o[R+1]),p.set(o[R+2],o[R+3]),_.set(o[R+4],o[R+5]),A.copy(y).add(w).add(S).divideScalar(3);let L=g(A);v(M,R+0,y,L),v(p,R+2,w,L),v(_,R+4,S,L)}}function v(y,w,S,A){A<0&&y.x===1&&(o[w]=y.x-1),S.x===0&&S.z===0&&(o[w]=A/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function x(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var di=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Xe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let u=n[s],h=n[s+1]-u,d=(o-u)/h;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new Ae:new U);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new U,s=[],r=[],o=[],a=new U,l=new Ke;for(let d=0;d<=e;d++){let m=d/e;s[d]=this.getTangentAt(m,new U)}r[0]=new U,o[0]=new U;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),h<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(ht(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,m))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(ht(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],d*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Qo=class extends di{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Ae){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=l-this.aX,d=c-this.aY;l=h*u-d*f+this.aX,c=h*f+d*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Al=class extends Qo{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Mh(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,f){let h=(o-r)/c-(a-r)/(c+u)+(a-o)/u,d=(a-o)/u-(l-o)/(u+f)+(l-a)/f;h*=u,d*=u,s(o,a,h,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Ad=new U,Rd=new U,Pu=new Mh,Lu=new Mh,Nu=new Mh,nr=class extends di{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new U){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(Rd.subVectors(s[0],s[1]).add(s[0]),c=Rd);let f=s[a%r],h=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Ad.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Ad),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(f),d),v=Math.pow(f.distanceToSquared(h),d),g=Math.pow(h.distanceToSquared(u),d);v<1e-4&&(v=1),m<1e-4&&(m=v),g<1e-4&&(g=v),Pu.initNonuniformCatmullRom(c.x,f.x,h.x,u.x,m,v,g),Lu.initNonuniformCatmullRom(c.y,f.y,h.y,u.y,m,v,g),Nu.initNonuniformCatmullRom(c.z,f.z,h.z,u.z,m,v,g)}else this.curveType==="catmullrom"&&(Pu.initCatmullRom(c.x,f.x,h.x,u.x,this.tension),Lu.initCatmullRom(c.y,f.y,h.y,u.y,this.tension),Nu.initCatmullRom(c.z,f.z,h.z,u.z,this.tension));return n.set(Pu.calc(l),Lu.calc(l),Nu.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new U().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Cd(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function Tg(i,e){let t=1-i;return t*t*e}function wg(i,e){return 2*(1-i)*i*e}function Ag(i,e){return i*i*e}function Ho(i,e,t,n){return Tg(i,e)+wg(i,t)+Ag(i,n)}function Rg(i,e){let t=1-i;return t*t*t*e}function Cg(i,e){let t=1-i;return 3*t*t*i*e}function Ig(i,e){return 3*(1-i)*i*i*e}function Pg(i,e){return i*i*i*e}function ko(i,e,t,n,s){return Rg(i,e)+Cg(i,t)+Ig(i,n)+Pg(i,s)}var Rl=class extends di{constructor(e=new Ae,t=new Ae,n=new Ae,s=new Ae){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Ae){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ko(e,s.x,r.x,o.x,a.x),ko(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Cl=class extends di{constructor(e=new U,t=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new U){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ko(e,s.x,r.x,o.x,a.x),ko(e,s.y,r.y,o.y,a.y),ko(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Il=class extends di{constructor(e=new Ae,t=new Ae){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ae){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ae){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Pl=class extends di{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ll=class extends di{constructor(e=new Ae,t=new Ae,n=new Ae){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ae){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Ho(e,s.x,r.x,o.x),Ho(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ea=class extends di{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Ho(e,s.x,r.x,o.x),Ho(e,s.y,r.y,o.y),Ho(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Nl=class extends di{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ae){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(Cd(a,l.x,c.x,u.x,f.x),Cd(a,l.y,c.y,u.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Ae().fromArray(s))}return this}},Lg=Object.freeze({__proto__:null,ArcCurve:Al,CatmullRomCurve3:nr,CubicBezierCurve:Rl,CubicBezierCurve3:Cl,EllipseCurve:Qo,LineCurve:Il,LineCurve3:Pl,QuadraticBezierCurve:Ll,QuadraticBezierCurve3:ea,SplineCurve:Nl});var Qr=class i extends wl{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Mn=class i extends _t{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,f=e/a,h=t/l,d=[],m=[],v=[],g=[];for(let x=0;x<u;x++){let y=x*h-o;for(let w=0;w<c;w++){let S=w*f-r;m.push(S,-y,0),v.push(0,0,1),g.push(w/a),g.push(1-x/l)}}for(let x=0;x<l;x++)for(let y=0;y<a;y++){let w=y+c*x,S=y+c*(x+1),A=y+1+c*(x+1),M=y+1+c*x;d.push(w,S,M),d.push(S,A,M)}this.setIndex(d),this.setAttribute("position",new $e(m,3)),this.setAttribute("normal",new $e(v,3)),this.setAttribute("uv",new $e(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var ir=class i extends _t{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],f=new U,h=new U,d=[],m=[],v=[],g=[];for(let x=0;x<=n;x++){let y=[],w=x/n,S=o+w*a,A=e*Math.cos(S),M=Math.sqrt(e*e-A*A),p=0;x===0&&o===0?p=.5/t:x===n&&l===Math.PI&&(p=-.5/t);for(let _=0;_<=t;_++){let C=_/t,R=s+C*r;f.x=-M*Math.cos(R),f.y=A,f.z=M*Math.sin(R),m.push(f.x,f.y,f.z),h.copy(f).normalize(),v.push(h.x,h.y,h.z),g.push(C+p,1-w),y.push(c++)}u.push(y)}for(let x=0;x<n;x++)for(let y=0;y<t;y++){let w=u[x][y+1],S=u[x][y],A=u[x+1][y],M=u[x+1][y+1];(x!==0||o>0)&&d.push(w,S,M),(x!==n-1||l<Math.PI)&&d.push(S,A,M)}this.setIndex(d),this.setAttribute("position",new $e(m,3)),this.setAttribute("normal",new $e(v,3)),this.setAttribute("uv",new $e(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var eo=class i extends _t{constructor(e=new ea(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new U,l=new U,c=new Ae,u=new U,f=[],h=[],d=[],m=[];v(),this.setIndex(m),this.setAttribute("position",new $e(f,3)),this.setAttribute("normal",new $e(h,3)),this.setAttribute("uv",new $e(d,2));function v(){for(let w=0;w<t;w++)g(w);g(r===!1?t:0),y(),x()}function g(w){u=e.getPointAt(w/t,u);let S=o.normals[w],A=o.binormals[w];for(let M=0;M<=s;M++){let p=M/s*Math.PI*2,_=Math.sin(p),C=-Math.cos(p);l.x=C*S.x+_*A.x,l.y=C*S.y+_*A.y,l.z=C*S.z+_*A.z,l.normalize(),h.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,f.push(a.x,a.y,a.z)}}function x(){for(let w=1;w<=t;w++)for(let S=1;S<=s;S++){let A=(s+1)*(w-1)+(S-1),M=(s+1)*w+(S-1),p=(s+1)*w+S,_=(s+1)*(w-1)+S;m.push(A,M,_),m.push(M,p,_)}}function y(){for(let w=0;w<=t;w++)for(let S=0;S<=s;S++)c.x=w/t,c.y=S/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Lg[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function dr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Id(s))s.isRenderTargetTexture?(Xe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Id(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Pn(i){let e={};for(let t=0;t<i.length;t++){let n=dr(i[t]);for(let s in n)e[s]=n[s]}return e}function Id(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Ng(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Sh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:dt.workingColorSpace}var Sp={clone:dr,merge:Pn},Dg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ug=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Yt=class extends Rn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Dg,this.fragmentShader=Ug,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=dr(e.uniforms),this.uniformsGroups=Ng(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Pe().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ae().fromArray(s.value);break;case"v3":this.uniforms[n].value=new U().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ct().fromArray(s.value);break;case"m3":this.uniforms[n].value=new nt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ke().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Dl=class extends Yt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Tt=class extends Rn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Pe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ga,this.normalScale=new Ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Fn=class extends Tt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ae(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Pe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Pe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Pe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return ht(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return ci('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){ci('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var pi=class extends Rn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ga,this.normalScale=new Ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.combine=ql,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ul=class extends Rn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=lp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Fl=class extends Rn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Es(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Oo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function Fg(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Pd(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=i[a+l]}return s}function Og(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var Fi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ol=class extends Fi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Bu,endingEnd:Bu}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case zu:r=e,a=2*t-n;break;case Hu:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case zu:o=e,l=2*n-t;break;case Hu:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,d=this._weightNext,m=(n-t)/(s-t),v=m*m,g=v*m,x=-h*g+2*h*v-h*m,y=(1+h)*g+(-1.5-2*h)*v+(-.5+h)*m+1,w=(-1-d)*g+(1.5+d)*v+.5*m,S=d*g-d*v;for(let A=0;A!==a;++A)r[A]=x*o[u+A]+y*o[c+A]+w*o[l+A]+S*o[f+A];return r}},Bl=class extends Fi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(s-t),f=1-u;for(let h=0;h!==a;++h)r[h]=o[c+h]*f+o[l+h]*u;return r}},zl=class extends Fi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Hl=class extends Fi{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,f=this.outTangents;if(!u||!f){let m=(n-t)/(s-t),v=1-m;for(let g=0;g!==a;++g)r[g]=o[c+g]*v+o[l+g]*m;return r}let h=a*2,d=e-1;for(let m=0;m!==a;++m){let v=o[c+m],g=o[l+m],x=d*h+m*2,y=f[x],w=f[x+1],S=e*h+m*2,A=u[S],M=u[S+1],p=zg(n,t,y,A,s);r[m]=bp(p,v,w,M,g)}return r}};function bp(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Bg(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function zg(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=bp(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Bg(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Xn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Es(t,this.TimeBufferType),this.values=Es(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Es(e.times,Array),values:Es(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Oo(e.settings)&&(n.settings={inTangents:Es(e.settings.inTangents,Array),outTangents:Es(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new zl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Bl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ol(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Hl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Xs:t=this.InterpolantFactoryMethodDiscrete;break;case qs:t=this.InterpolantFactoryMethodLinear;break;case fl:t=this.InterpolantFactoryMethodSmooth;break;case Ou:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Xe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Xs;case this.InterpolantFactoryMethodLinear:return qs;case this.InterpolantFactoryMethodSmooth:return fl;case this.InterpolantFactoryMethodBezier:return Ou}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Oo(this.settings)&&(Ld(this.settings.inTangents,e),Ld(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Oo(this.settings)&&(Nd(this.settings.inTangents,e),Nd(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Je("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Je("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Je("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){Je("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Gm(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Je("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===fl,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)l=!0;else{let f=a*n,h=f-n,d=f+n;for(let m=0;m!==n;++m){let v=t[f+m];if(v!==t[h+m]||v!==t[d+m]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let f=a*n,h=o*n;for(let d=0;d!==n;++d)t[h+d]=t[f+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Oo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Ld(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Nd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Xn.prototype.ValueTypeName="";Xn.prototype.TimeBufferType=Float32Array;Xn.prototype.ValueBufferType=Float32Array;Xn.prototype.DefaultInterpolation=qs;var ss=class extends Xn{constructor(e,t,n){super(e,t,n)}};ss.prototype.ValueTypeName="bool";ss.prototype.ValueBufferType=Array;ss.prototype.DefaultInterpolation=Xs;ss.prototype.InterpolantFactoryMethodLinear=void 0;ss.prototype.InterpolantFactoryMethodSmooth=void 0;var ta=class extends Xn{constructor(e,t,n,s){super(e,t,n,s)}};ta.prototype.ValueTypeName="color";var rs=class extends Xn{constructor(e,t,n,s){super(e,t,n,s)}};rs.prototype.ValueTypeName="number";var kl=class extends Fi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let u=c+a;c!==u;c+=4)Jt.slerpFlat(r,0,o,c-a,o,c,l);return r}},os=class extends Xn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new kl(this.times,this.values,this.getValueSize(),e)}};os.prototype.ValueTypeName="quaternion";os.prototype.InterpolantFactoryMethodSmooth=void 0;var as=class extends Xn{constructor(e,t,n){super(e,t,n)}};as.prototype.ValueTypeName="string";as.prototype.ValueBufferType=Array;as.prototype.DefaultInterpolation=Xs;as.prototype.InterpolantFactoryMethodLinear=void 0;as.prototype.InterpolantFactoryMethodSmooth=void 0;var Rs=class extends Xn{constructor(e,t,n,s){super(e,t,n,s)}};Rs.prototype.ValueTypeName="vector";var na=class{constructor(e="",t=-1,n=[],s=ap){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Gi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(kg(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(Xn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let u=Fg(l);l=Pd(l,1,u),c=Pd(c,1,u),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new rs(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],u=c.name.match(r);if(u&&u.length>1){let f=u[1],h=s[f];h||(s[f]=h=[]),h.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Hg(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return rs;case"vector":case"vector2":case"vector3":case"vector4":return Rs;case"color":return ta;case"quaternion":return os;case"bool":case"boolean":return ss;case"string":return as}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function kg(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Hg(i.type);if(i.times===void 0){let n=[],s=[];Og(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),Oo(i.settings)&&(t.settings={inTangents:Es(i.settings.inTangents,Float32Array),outTangents:Es(i.settings.outTangents,Float32Array)}),t}var Ni={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Dd(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Dd(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Dd(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Gl=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=c.length;f<h;f+=2){let d=c[f],m=c[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ep=new Gl,Oi=class{constructor(e){this.manager=e!==void 0?e:Ep,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Oi.DEFAULT_MATERIAL_NAME="__DEFAULT";var es={},Gu=class extends Error{constructor(e,t){super(e),this.response=t}},to=class extends Oi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Ni.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(es[e]!==void 0){es[e].push({onLoad:t,onProgress:n,onError:s});return}es[e]=[],es[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Xe("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=es[e],f=c.body.getReader(),h=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=h?parseInt(h):0,m=d!==0,v=0,g=new ReadableStream({start(x){y();function y(){f.read().then(({done:w,value:S})=>{if(w)x.close();else{v+=S.byteLength;let A=new ProgressEvent("progress",{lengthComputable:m,loaded:v,total:d});for(let M=0,p=u.length;M<p;M++){let _=u[M];_.onProgress&&_.onProgress(A)}x.enqueue(S),y()}},w=>{x.error(w)})}}});return new Response(g)}else throw new Gu(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return c.json();default:if(a==="")return c.text();{let f=/charset="?([^;"\s]*)"?/i.exec(a),h=f&&f[1]?f[1].toLowerCase():void 0,d=new TextDecoder(h);return c.arrayBuffer().then(m=>d.decode(m))}}}).then(c=>{Ni.add(`file:${e}`,c);let u=es[e];delete es[e];for(let f=0,h=u.length;f<h;f++){let d=u[f];d.onLoad&&d.onLoad(c)}}).catch(c=>{let u=es[e];if(u===void 0)throw this.manager.itemError(e),c;delete es[e];for(let f=0,h=u.length;f<h;f++){let d=u[f];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Or=new WeakMap,Vl=class extends Oi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Ni.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let f=Or.get(o);f===void 0&&(f=[],Or.set(o,f)),f.push({onLoad:t,onError:s})}return o}let a=Wr("img");function l(){u(),t&&t(this);let f=Or.get(this)||[];for(let h=0;h<f.length;h++){let d=f[h];d.onLoad&&d.onLoad(this)}Or.delete(this),r.manager.itemEnd(e)}function c(f){u(),s&&s(f),Ni.remove(`image:${e}`);let h=Or.get(this)||[];for(let d=0;d<h.length;d++){let m=h[d];m.onError&&m.onError(f)}Or.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Ni.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var sr=class extends Oi{constructor(e){super(e)}load(e,t,n,s){let r=new hn,o=new Vl(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},rr=class extends Wt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Pe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ia=class extends rr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Wt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Pe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Du=new Ke,Ud=new U,Fd=new U,no=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ae(512,512),this.mapType=qn,this.map=null,this.mapPass=null,this.matrix=new Ke,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ws,this._frameExtents=new Ae(1,1),this._viewportCount=1,this._viewports=[new ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Ud.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ud),Fd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Fd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Du.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Du,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Vr||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Du)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},cl=new U,ul=new Jt,Li=new U,sa=class extends Wt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ke,this.projectionMatrix=new Ke,this.projectionMatrixInverse=new Ke,this.coordinateSystem=li,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(cl,ul,Li),Li.x===1&&Li.y===1&&Li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(cl,ul,Li.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(cl,ul,Li),Li.x===1&&Li.y===1&&Li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(cl,ul,Li.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},bs=new U,Od=new Ae,Bd=new Ae,an=class extends sa{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ys*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Bo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ys*2*Math.atan(Math.tan(Bo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){bs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(bs.x,bs.y).multiplyScalar(-e/bs.z),bs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(bs.x,bs.y).multiplyScalar(-e/bs.z)}getViewSize(e,t){return this.getViewBounds(e,Od,Bd),t.subVectors(Bd,Od)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Bo*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Vu=class extends no{constructor(){super(new an(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Ys*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},or=class extends rr{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Wt.DEFAULT_UP),this.updateMatrix(),this.target=new Wt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Vu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Wu=class extends no{constructor(){super(new an(90,1,.5,500)),this.isPointLightShadow=!0}},ar=class extends rr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Wu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},ls=class extends sa{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Xu=class extends no{constructor(){super(new ls(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Cs=class extends rr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Wt.DEFAULT_UP),this.updateMatrix(),this.target=new Wt,this.shadow=new Xu}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var cs=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},wi=class extends _t{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Uu=new WeakMap,ra=class extends Oi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Xe("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Xe("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Ni.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{Uu.has(o)===!0?(s&&s(Uu.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}let a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Ni.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Uu.set(l,c),Ni.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Ni.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Br=-90,zr=1,io=class extends Wt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new an(Br,zr,e,t);s.layers=this.layers,this.add(s);let r=new an(Br,zr,e,t);r.layers=this.layers,this.add(r);let o=new an(Br,zr,e,t);o.layers=this.layers,this.add(o);let a=new an(Br,zr,e,t);a.layers=this.layers,this.add(a);let l=new an(Br,zr,e,t);l.layers=this.layers,this.add(l);let c=new an(Br,zr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===li)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Vr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,h,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Wl=class extends an{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var bh="\\[\\]\\.:\\/",Gg=new RegExp("["+bh+"]","g"),Eh="[^"+bh+"]",Vg="[^"+bh.replace("\\.","")+"]",Wg=/((?:WC+[\/:])*)/.source.replace("WC",Eh),Xg=/(WCOD+)?/.source.replace("WCOD",Vg),qg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Eh),Yg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Eh),Zg=new RegExp("^"+Wg+Xg+qg+Yg+"$"),Kg=["material","materials","bones","map"],hl=["__proto__","constructor","prototype"],qu=class{constructor(e,t,n){let s=n||Ot.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ot=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Gg,"")}static parseTrackName(e){let t=Zg.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Kg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Xe("PropertyBinding: No target node found for track: "+this.path+".");return}if(hl.includes(n)||hl.includes(t.objectIndex)||hl.includes(s)||hl.includes(r)){Je("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Je("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Je("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Je("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Je("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Je("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;Je("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){Je("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ot.Composite=qu;Ot.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ot.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ot.prototype.GetterByBindingType=[Ot.prototype._getValue_direct,Ot.prototype._getValue_array,Ot.prototype._getValue_arrayElement,Ot.prototype._getValue_toArray];Ot.prototype.SetterByBindingTypeAndVersioning=[[Ot.prototype._setValue_direct,Ot.prototype._setValue_direct_setNeedsUpdate,Ot.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_array,Ot.prototype._setValue_array_setNeedsUpdate,Ot.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_arrayElement,Ot.prototype._setValue_arrayElement_setNeedsUpdate,Ot.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_fromArray,Ot.prototype._setValue_fromArray_setNeedsUpdate,Ot.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var RM=new Float32Array(1);var Ih=class Ih{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Ih.prototype.isMatrix2=!0;var Yu=Ih;function Th(i,e,t,n){let s=Jg(n);switch(t){case uh:return i*e;case uo:return i*e/s.components*s.byteLength;case $l:return i*e/s.components*s.byteLength;case Ps:return i*e*2/s.components*s.byteLength;case jl:return i*e*2/s.components*s.byteLength;case hh:return i*e*3/s.components*s.byteLength;case gi:return i*e*4/s.components*s.byteLength;case Ql:return i*e*4/s.components*s.byteLength;case ca:case ua:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ha:case fa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case tc:case ic:return Math.max(i,16)*Math.max(e,8)/4;case ec:case nc:return Math.max(i,8)*Math.max(e,8)/2;case sc:case rc:case ac:case lc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case oc:case da:case cc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case uc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case hc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case fc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case dc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case pc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case mc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case gc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case xc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case vc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case _c:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case yc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Mc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Sc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case bc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ec:case Tc:case wc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ac:case Rc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case pa:case Cc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Jg(i){switch(i){case qn:case oh:return{byteLength:1,components:1};case co:case ah:case On:return{byteLength:2,components:1};case Kl:case Jl:return{byteLength:2,components:4};case Ai:case Zl:case In:return{byteLength:4,components:1};case lh:case ch:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Xe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function qp(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function jg(i){let e=new WeakMap;function t(l,c){let u=l.array,f=l.usage,h=u.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,u,f),l.onUploadCallback();let m;if(u instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)m=i.HALF_FLOAT;else if(u instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)m=i.SHORT;else if(u instanceof Uint32Array)m=i.UNSIGNED_INT;else if(u instanceof Int32Array)m=i.INT;else if(u instanceof Int8Array)m=i.BYTE;else if(u instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:m,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function n(l,c,u){let f=c.array,h=c.updateRanges;if(i.bindBuffer(u,l),h.length===0)i.bufferSubData(u,0,f);else{h.sort(s);let d=0;for(let m=1;m<h.length;m++){let v=h[d],g=h[m];g.start<=v.start+v.count+1?v.count=Math.max(v.count,g.start+g.count-v.start):(++d,h[d]=g)}h.length=d+1;for(let m=0,v=h.length;m<v;m++){let g=h[m];i.bufferSubData(u,g.start*f.BYTES_PER_ELEMENT,f,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=e.get(l);(!f||f.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:o,update:a}}var Qg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,e0=`#ifdef USE_ALPHAHASH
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
#endif`,t0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,n0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,i0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,s0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,r0=`#ifdef USE_AOMAP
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
#endif`,o0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,a0=`#ifdef USE_BATCHING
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
#endif`,l0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,c0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,u0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,h0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,f0=`#ifdef USE_IRIDESCENCE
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
#endif`,d0=`#ifdef USE_BUMPMAP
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
#endif`,p0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,m0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,g0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,x0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,v0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,_0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,y0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,M0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,S0=`#define PI 3.141592653589793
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
} // validated`,b0=`vec3 transformedNormal = objectNormal;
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
#endif`,E0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,T0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,w0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,A0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,R0="gl_FragColor = linearToOutputTexel( gl_FragColor );",C0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,I0=`#ifdef USE_ENVMAP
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
#endif`,P0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,L0=`#ifdef USE_ENVMAP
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
#endif`,N0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,D0=`#ifdef USE_ENVMAP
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
#endif`,U0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,F0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,O0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,B0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,z0=`#ifdef USE_GRADIENTMAP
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
}`,H0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,k0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,G0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,V0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,W0=`#ifdef USE_ANISOTROPY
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
#endif`,X0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,q0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Y0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Z0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,K0=`PhysicalMaterial material;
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
#endif`,J0=`uniform sampler2D dfgLUT;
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
}`,$0=`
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
#endif`,j0=`#if defined( RE_IndirectDiffuse )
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
#endif`,Q0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ex=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,tx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,nx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ix=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,rx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ox=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ax=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,lx=`#if defined( USE_POINTS_UV )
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
#endif`,cx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ux=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,hx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,fx=`#if defined( USE_MORPHCOLORS )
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
#endif`,dx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,px=`#ifdef USE_MORPHTARGETS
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
#endif`,mx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,xx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,vx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_x=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Mx=`#ifdef USE_NORMALMAP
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
#endif`,Sx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,bx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ex=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Tx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,wx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ax=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Rx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Cx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ix=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Px=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Lx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Nx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Dx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ux=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Fx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ox=`float getShadowMask() {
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
}`,Bx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,zx=`#ifdef USE_SKINNING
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
#endif`,Hx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,kx=`#ifdef USE_SKINNING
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
#endif`,Gx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Vx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Wx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Xx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,qx=`#ifdef USE_TRANSMISSION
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
#endif`,Yx=`#ifdef USE_TRANSMISSION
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
#endif`,Zx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$x=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,jx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Qx=`uniform sampler2D t2D;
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
}`,ev=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tv=`uniform float backgroundBlurriness;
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
}`,nv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,iv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sv=`#include <common>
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
}`,rv=`#if DEPTH_PACKING == 3200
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
}`,ov=`#define DISTANCE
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
}`,av=`#define DISTANCE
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
}`,lv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,cv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,uv=`uniform float scale;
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
}`,hv=`uniform vec3 diffuse;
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
}`,fv=`#include <common>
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
}`,dv=`uniform vec3 diffuse;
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
}`,pv=`#define LAMBERT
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
}`,mv=`#define LAMBERT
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
}`,gv=`#define MATCAP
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
}`,xv=`#define MATCAP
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
}`,vv=`#define NORMAL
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
}`,_v=`#define NORMAL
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
}`,yv=`#define PHONG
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
}`,Mv=`#define PHONG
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
}`,Sv=`#define STANDARD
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
}`,bv=`#define STANDARD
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
}`,Ev=`#define TOON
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
}`,Tv=`#define TOON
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
}`,wv=`uniform float size;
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
}`,Av=`uniform vec3 diffuse;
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
}`,Rv=`#include <common>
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
}`,Cv=`uniform vec3 color;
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
}`,Iv=`uniform float rotation;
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
}`,Pv=`uniform vec3 diffuse;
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
}`,at={alphahash_fragment:Qg,alphahash_pars_fragment:e0,alphamap_fragment:t0,alphamap_pars_fragment:n0,alphatest_fragment:i0,alphatest_pars_fragment:s0,aomap_fragment:r0,aomap_pars_fragment:o0,batching_pars_vertex:a0,batching_vertex:l0,begin_vertex:c0,beginnormal_vertex:u0,bsdfs:h0,iridescence_fragment:f0,bumpmap_pars_fragment:d0,clipping_planes_fragment:p0,clipping_planes_pars_fragment:m0,clipping_planes_pars_vertex:g0,clipping_planes_vertex:x0,color_fragment:v0,color_pars_fragment:_0,color_pars_vertex:y0,color_vertex:M0,common:S0,defaultnormal_vertex:b0,displacementmap_pars_vertex:E0,displacementmap_vertex:T0,emissivemap_fragment:w0,emissivemap_pars_fragment:A0,colorspace_fragment:R0,colorspace_pars_fragment:C0,envmap_fragment:I0,envmap_common_pars_fragment:P0,envmap_pars_fragment:L0,envmap_pars_vertex:N0,envmap_physical_pars_fragment:W0,envmap_vertex:D0,fog_vertex:U0,fog_pars_vertex:F0,fog_fragment:O0,fog_pars_fragment:B0,gradientmap_pars_fragment:z0,lightmap_pars_fragment:H0,lights_lambert_fragment:k0,lights_lambert_pars_fragment:G0,lights_pars_begin:V0,lights_toon_fragment:X0,lights_toon_pars_fragment:q0,lights_phong_fragment:Y0,lights_phong_pars_fragment:Z0,lights_physical_fragment:K0,lights_physical_pars_fragment:J0,lights_fragment_begin:$0,lights_fragment_maps:j0,lights_fragment_end:Q0,lightprobes_pars_fragment:ex,logdepthbuf_fragment:tx,logdepthbuf_pars_fragment:nx,logdepthbuf_pars_vertex:ix,logdepthbuf_vertex:sx,map_fragment:rx,map_pars_fragment:ox,map_particle_fragment:ax,map_particle_pars_fragment:lx,metalnessmap_fragment:cx,metalnessmap_pars_fragment:ux,morphinstance_vertex:hx,morphcolor_vertex:fx,morphnormal_vertex:dx,morphtarget_pars_vertex:px,morphtarget_vertex:mx,normal_fragment_begin:gx,normal_fragment_maps:xx,normal_pars_fragment:vx,normal_pars_vertex:_x,normal_vertex:yx,normalmap_pars_fragment:Mx,clearcoat_normal_fragment_begin:Sx,clearcoat_normal_fragment_maps:bx,clearcoat_pars_fragment:Ex,iridescence_pars_fragment:Tx,opaque_fragment:wx,packing:Ax,premultiplied_alpha_fragment:Rx,project_vertex:Cx,dithering_fragment:Ix,dithering_pars_fragment:Px,roughnessmap_fragment:Lx,roughnessmap_pars_fragment:Nx,shadowmap_pars_fragment:Dx,shadowmap_pars_vertex:Ux,shadowmap_vertex:Fx,shadowmask_pars_fragment:Ox,skinbase_vertex:Bx,skinning_pars_vertex:zx,skinning_vertex:Hx,skinnormal_vertex:kx,specularmap_fragment:Gx,specularmap_pars_fragment:Vx,tonemapping_fragment:Wx,tonemapping_pars_fragment:Xx,transmission_fragment:qx,transmission_pars_fragment:Yx,uv_pars_fragment:Zx,uv_pars_vertex:Kx,uv_vertex:Jx,worldpos_vertex:$x,background_vert:jx,background_frag:Qx,backgroundCube_vert:ev,backgroundCube_frag:tv,cube_vert:nv,cube_frag:iv,depth_vert:sv,depth_frag:rv,distance_vert:ov,distance_frag:av,equirect_vert:lv,equirect_frag:cv,linedashed_vert:uv,linedashed_frag:hv,meshbasic_vert:fv,meshbasic_frag:dv,meshlambert_vert:pv,meshlambert_frag:mv,meshmatcap_vert:gv,meshmatcap_frag:xv,meshnormal_vert:vv,meshnormal_frag:_v,meshphong_vert:yv,meshphong_frag:Mv,meshphysical_vert:Sv,meshphysical_frag:bv,meshtoon_vert:Ev,meshtoon_frag:Tv,points_vert:wv,points_frag:Av,shadow_vert:Rv,shadow_frag:Cv,sprite_vert:Iv,sprite_frag:Pv},ya=class extends yn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Jo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new At(5,5,5),r=new Yt({name:"CubemapFromEquirect",uniforms:dr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Sn,blending:cr});r.uniforms.tEquirect.value=t;let o=new gt(s,r),a=t.minFilter;return t.minFilter===Hi&&(t.minFilter=nn),new io(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Dc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new io(1,10,null),this._boxMesh=new gt(new At(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===us||e.mapping===Is?(this._cubemapMaterial===null&&(this._cubemapMaterial=wp(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Tp(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Tp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Uc(i,e,t){return new ya(i,{minFilter:Hi,generateMipmaps:e,type:On,colorSpace:Un,depthBuffer:t})}function mo(i,e,t){return new Yt({name:i,uniforms:e,vertexShader:at.cube_vert,fragmentShader:t,side:Sn,blending:cr,depthTest:!1,depthWrite:!1})}function Tp(i){return mo(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function wp(i){return mo(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Lv=256,Ap=256,Nv=512,Nh=class{constructor(e){this._cubeMapGenerator=new Dc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(xa(6/r),16),Lv),a=Math.min(2*o,Ap),l=2/a,c=2/o,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Uc(o,!1,!1),n.texture.minFilter=nn);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Dv());let h=this._blurMaterial.uniforms;return h.envMap.value=f.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(f.width/a),h.sourceSize.value=a,h.radius.value=o>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===us||e.mapping===Is?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(xa(s),Ap),Nv);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Uc(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Dv(){return mo("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Le={common:{diffuse:{value:new Pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new nt}},envmap:{envMap:{value:null},envMapRotation:{value:new nt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new nt},normalScale:{value:new Ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0},uvTransform:{value:new nt}},sprite:{diffuse:{value:new Pe(16777215)},opacity:{value:1},center:{value:new Ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}}},Wi={basic:{uniforms:Pn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.fog]),vertexShader:at.meshbasic_vert,fragmentShader:at.meshbasic_frag},lambert:{uniforms:Pn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new Pe(0)},envMapIntensity:{value:1}}]),vertexShader:at.meshlambert_vert,fragmentShader:at.meshlambert_frag},phong:{uniforms:Pn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new Pe(0)},specular:{value:new Pe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:at.meshphong_vert,fragmentShader:at.meshphong_frag},standard:{uniforms:Pn([Le.common,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.roughnessmap,Le.metalnessmap,Le.fog,Le.lights,{emissive:{value:new Pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag},toon:{uniforms:Pn([Le.common,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.gradientmap,Le.fog,Le.lights,{emissive:{value:new Pe(0)}}]),vertexShader:at.meshtoon_vert,fragmentShader:at.meshtoon_frag},matcap:{uniforms:Pn([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,{matcap:{value:null}}]),vertexShader:at.meshmatcap_vert,fragmentShader:at.meshmatcap_frag},points:{uniforms:Pn([Le.points,Le.fog]),vertexShader:at.points_vert,fragmentShader:at.points_frag},dashed:{uniforms:Pn([Le.common,Le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:at.linedashed_vert,fragmentShader:at.linedashed_frag},depth:{uniforms:Pn([Le.common,Le.displacementmap]),vertexShader:at.depth_vert,fragmentShader:at.depth_frag},normal:{uniforms:Pn([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,{opacity:{value:1}}]),vertexShader:at.meshnormal_vert,fragmentShader:at.meshnormal_frag},sprite:{uniforms:Pn([Le.sprite,Le.fog]),vertexShader:at.sprite_vert,fragmentShader:at.sprite_frag},background:{uniforms:{uvTransform:{value:new nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:at.background_vert,fragmentShader:at.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new nt}},vertexShader:at.backgroundCube_vert,fragmentShader:at.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:at.cube_vert,fragmentShader:at.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:at.equirect_vert,fragmentShader:at.equirect_frag},distance:{uniforms:Pn([Le.common,Le.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:at.distance_vert,fragmentShader:at.distance_frag},shadow:{uniforms:Pn([Le.lights,Le.fog,{color:{value:new Pe(0)},opacity:{value:1}}]),vertexShader:at.shadow_vert,fragmentShader:at.shadow_frag}};Wi.physical={uniforms:Pn([Wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new nt},clearcoatNormalScale:{value:new Ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new nt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new nt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new nt},sheen:{value:0},sheenColor:{value:new Pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new nt},transmissionSamplerSize:{value:new Ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new nt},attenuationDistance:{value:0},attenuationColor:{value:new Pe(0)},specularColor:{value:new Pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new nt},anisotropyVector:{value:new Ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new nt}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag};var Lc={r:0,b:0,g:0},Uv=new Ke,Yp=new nt;Yp.set(-1,0,0,0,1,0,0,0,1);function Fv(i,e,t,n,s,r){let o=new Pe(0),a=s===!0?0:1,l,c,u=null,f=0,h=null,d=new WeakMap,m=null;function v(A){let M=A.isScene===!0?A.background:null;if(M&&M.isTexture){let p=M.mapping;(p===us||p===Is||p===oa||p===aa)&&A.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=g(A):M=e.get(M)}return M}function g(A){let M=A.background,p=d.get(A);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},d.set(A,p));let _=A.backgroundBlurriness;if(p.texture!==M||p.version!==M.pmremVersion||p.blurriness!==_){let C=M.image;if(!(C&&(M.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;m===null&&(m=new Nh(i)),p.renderTarget=m.fromTexture(M,_,p.renderTarget),p.texture!==M&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),M.addEventListener("dispose",p.onTextureDispose),p.texture=M),p.version=M.pmremVersion,p.blurriness=_}return p.renderTarget.texture}function x(A){let M=!1,p=v(A);p===null?w(o,a):p&&p.isColor&&(w(p,1),M=!0);let _=i.xr.getEnvironmentBlendMode();_==="additive"?t.buffers.color.setClear(0,0,0,1,r):_==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(A,M){let p=v(M);p&&p.isCubeTexture?(c===void 0&&(c=new gt(new At(1,1,1),new Yt({name:"BackgroundCubeMaterial",uniforms:dr(Wi.backgroundCube.uniforms),vertexShader:Wi.backgroundCube.vertexShader,fragmentShader:Wi.backgroundCube.fragmentShader,side:Sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(_,C,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=p,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Uv.makeRotationFromEuler(M.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Yp),c.material.toneMapped=dt.getTransfer(p.colorSpace)!==Ct,(u!==p||f!==p.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=p,f=p.version,h=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):p&&p.isTexture&&(l===void 0&&(l=new gt(new Mn(2,2),new Yt({name:"BackgroundMaterial",uniforms:dr(Wi.background.uniforms),vertexShader:Wi.background.vertexShader,fragmentShader:Wi.background.fragmentShader,side:Bi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=p,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=dt.getTransfer(p.colorSpace)!==Ct,p.matrixAutoUpdate===!0&&p.updateMatrix(),l.material.uniforms.uvTransform.value.copy(p.matrix),(u!==p||f!==p.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=p,f=p.version,h=i.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function w(A,M){A.getRGB(Lc,Sh(i)),t.buffers.color.setClear(Lc.r,Lc.g,Lc.b,M,r)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return o},setClearColor:function(A,M=1){o.set(A),a=M,w(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(A){a=A,w(o,a)},render:x,addToRenderList:y,dispose:S}}function Ov(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,o=!1;function a(L,O,N,B,V){let H=!1,W=f(L,B,N,O);r!==W&&(r=W,c(r.object)),H=d(L,B,N,V),H&&m(L,B,N,V),V!==null&&e.update(V,i.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,S(L,O,N,B),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return i.createVertexArray()}function c(L){return i.bindVertexArray(L)}function u(L){return i.deleteVertexArray(L)}function f(L,O,N,B){let V=B.wireframe===!0,H=n[O.id];H===void 0&&(H={},n[O.id]=H);let W=L.isInstancedMesh===!0?L.id:0,J=H[W];J===void 0&&(J={},H[W]=J);let Y=J[N.id];Y===void 0&&(Y={},J[N.id]=Y);let re=Y[V];return re===void 0&&(re=h(l()),Y[V]=re),re}function h(L){let O=[],N=[],B=[];for(let V=0;V<t;V++)O[V]=0,N[V]=0,B[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:N,attributeDivisors:B,object:L,attributes:{},index:null}}function d(L,O,N,B){let V=r.attributes,H=O.attributes,W=0,J=N.getAttributes();for(let Y in J)if(J[Y].location>=0){let ve=V[Y],ge=H[Y];if(ge===void 0&&(Y==="instanceMatrix"&&L.instanceMatrix&&(ge=L.instanceMatrix),Y==="instanceColor"&&L.instanceColor&&(ge=L.instanceColor)),ve===void 0||ve.attribute!==ge||ge&&ve.data!==ge.data)return!0;W++}return r.attributesNum!==W||r.index!==B}function m(L,O,N,B){let V={},H=O.attributes,W=0,J=N.getAttributes();for(let Y in J)if(J[Y].location>=0){let ve=H[Y];ve===void 0&&(Y==="instanceMatrix"&&L.instanceMatrix&&(ve=L.instanceMatrix),Y==="instanceColor"&&L.instanceColor&&(ve=L.instanceColor));let ge={};ge.attribute=ve,ve&&ve.data&&(ge.data=ve.data),V[Y]=ge,W++}r.attributes=V,r.attributesNum=W,r.index=B}function v(){let L=r.newAttributes;for(let O=0,N=L.length;O<N;O++)L[O]=0}function g(L){x(L,0)}function x(L,O){let N=r.newAttributes,B=r.enabledAttributes,V=r.attributeDivisors;N[L]=1,B[L]===0&&(i.enableVertexAttribArray(L),B[L]=1),V[L]!==O&&(i.vertexAttribDivisor(L,O),V[L]=O)}function y(){let L=r.newAttributes,O=r.enabledAttributes;for(let N=0,B=O.length;N<B;N++)O[N]!==L[N]&&(i.disableVertexAttribArray(N),O[N]=0)}function w(L,O,N,B,V,H,W){W===!0?i.vertexAttribIPointer(L,O,N,V,H):i.vertexAttribPointer(L,O,N,B,V,H)}function S(L,O,N,B){v();let V=B.attributes,H=N.getAttributes(),W=O.defaultAttributeValues;for(let J in H){let Y=H[J];if(Y.location>=0){let re=V[J];if(re===void 0&&(J==="instanceMatrix"&&L.instanceMatrix&&(re=L.instanceMatrix),J==="instanceColor"&&L.instanceColor&&(re=L.instanceColor)),re!==void 0){let ve=re.normalized,ge=re.itemSize,Ze=e.get(re);if(Ze===void 0)continue;let te=Ze.buffer,ye=Ze.type,Re=Ze.bytesPerElement,Oe=ye===i.INT||ye===i.UNSIGNED_INT||re.gpuType===Zl;if(re.isInterleavedBufferAttribute){let Me=re.data,De=Me.isInterleavedBuffer===!0?Me.stride:Me.itemSize,St=re.offset;if(Me.isInstancedInterleavedBuffer||Me.isInstancedBufferAttribute){for(let Fe=0;Fe<Y.locationSize;Fe++)x(Y.location+Fe,Me.meshPerAttribute);L.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=Me.meshPerAttribute*Me.count)}else for(let Fe=0;Fe<Y.locationSize;Fe++)g(Y.location+Fe);i.bindBuffer(i.ARRAY_BUFFER,te);for(let Fe=0;Fe<Y.locationSize;Fe++)w(Y.location+Fe,ge/Y.locationSize,ye,ve,De*Re,(St+ge/Y.locationSize*Fe)*Re,Oe)}else{if(re.isInstancedBufferAttribute){for(let Me=0;Me<Y.locationSize;Me++)x(Y.location+Me,re.meshPerAttribute);L.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let Me=0;Me<Y.locationSize;Me++)g(Y.location+Me);i.bindBuffer(i.ARRAY_BUFFER,te);for(let Me=0;Me<Y.locationSize;Me++)w(Y.location+Me,ge/Y.locationSize,ye,ve,ge*Re,ge/Y.locationSize*Me*Re,Oe)}}else if(W!==void 0){let ve=W[J];if(ve!==void 0)switch(ve.length){case 2:i.vertexAttrib2fv(Y.location,ve);break;case 3:i.vertexAttrib3fv(Y.location,ve);break;case 4:i.vertexAttrib4fv(Y.location,ve);break;default:i.vertexAttrib1fv(Y.location,ve)}}}}y()}function A(){C();for(let L in n){let O=n[L];for(let N in O){let B=O[N];for(let V in B){let H=B[V];for(let W in H)u(H[W].object),delete H[W];delete B[V]}}delete n[L]}}function M(L){if(n[L.id]===void 0)return;let O=n[L.id];for(let N in O){let B=O[N];for(let V in B){let H=B[V];for(let W in H)u(H[W].object),delete H[W];delete B[V]}}delete n[L.id]}function p(L){for(let O in n){let N=n[O];for(let B in N){let V=N[B];if(V[L.id]===void 0)continue;let H=V[L.id];for(let W in H)u(H[W].object),delete H[W];delete V[L.id]}}}function _(L){for(let O in n){let N=n[O],B=L.isInstancedMesh===!0?L.id:0,V=N[B];if(V!==void 0){for(let H in V){let W=V[H];for(let J in W)u(W[J].object),delete W[J];delete V[H]}delete N[B],Object.keys(N).length===0&&delete n[O]}}}function C(){R(),o=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:R,dispose:A,releaseStatesOfGeometry:M,releaseStatesOfObject:_,releaseStatesOfProgram:p,initAttributes:v,enableAttribute:g,disableUnusedAttributes:y}}function Bv(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let d=0;d<u;d++)h+=c[d];t.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function zv(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let p=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(p){return!(p!==gi&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(p){let _=p===On&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(p!==qn&&p!==In&&!_&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(p){if(p==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(Xe("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&Xe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&Xe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:y,maxVaryings:w,maxFragmentUniforms:S,maxSamples:A,samples:M}}function Hv(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Ei,a=new nt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let d=f.length!==0||h||n!==0||s;return s=h,n=f.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,d){let m=f.clippingPlanes,v=f.clipIntersection,g=f.clipShadows,x=i.get(f);if(!s||m===null||m.length===0||r&&!g)r?u(null):c();else{let y=r?0:n,w=y*4,S=x.clippingState||null;l.value=S,S=u(m,h,w,d);for(let A=0;A!==w;++A)S[A]=t[A];x.clippingState=S,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,h,d,m){let v=f!==null?f.length:0,g=null;if(v!==0){if(g=l.value,m!==!0||g===null){let x=d+v*4,y=h.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<x)&&(g=new Float32Array(x));for(let w=0,S=d;w!==v;++w,S+=4)o.copy(f[w]).applyMatrix4(y,a),o.normal.toArray(g,S),g[S+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}var Rp=256,kv=3,Gv=20,Zp=256,Kp=16,Vv=3,Wv=new U,Xv=new Pe,po=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Dc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=Wv}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,h=l.autoClearColor,d=l.autoClearDepth,m=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(Xv));let g=new io(n,s,u);return g.position.copy(a),g.update(l,e),l.autoClear=f,l.autoClearColor=h,l.autoClearDepth=d,l.autoClearStencil=m,e.background=v,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Rp,xa(e))}_fromTexture(e,t){e.mapping===us||e.mapping===Is?this._setSize(e.image.length===0?Rp:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Uc(e,!1,!1),n=Math.log2(e)-kv;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Uc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=qv(),this._integrationMaterial=Yv());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Kp);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Vv)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(Zp*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Zv());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function qv(){return mo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Zp}u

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
	`)}function Yv(){return mo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Kp}},`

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
	`)}function Zv(){return mo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Gv}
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
	`)}function Kv(i){let e=new WeakMap,t=new WeakMap,n=null;function s(h,d=!1){return h==null?null:d?o(h):r(h)}function r(h){if(h&&h.isTexture){let d=h.mapping;if(d===oa||d===aa)if(e.has(h)){let m=e.get(h).texture;return a(m,h.mapping)}else{let m=h.image;if(m&&m.height>0){let v=new ya(m.height);return v.fromEquirectangularTexture(i,h),e.set(h,v),h.addEventListener("dispose",c),a(v.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let d=h.mapping,m=d===oa||d===aa,v=d===us||d===Is;if(m||v){let g=t.get(h),x=g!==void 0?g.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==x)return n===null&&(n=new po(i)),g=m?n.fromEquirectangular(h,g):n.fromCubemap(h,g),g.texture.pmremVersion=h.pmremVersion,t.set(h,g),g.texture;if(g!==void 0)return g.texture;{let y=h.image;return m&&y&&y.height>0||v&&y&&l(y)?(n===null&&(n=new po(i)),g=m?n.fromEquirectangular(h):n.fromCubemap(h),g.texture.pmremVersion=h.pmremVersion,t.set(h,g),h.addEventListener("dispose",u),g.texture):null}}}return h}function a(h,d){return d===oa?h.mapping=us:d===aa&&(h.mapping=Is),h}function l(h){let d=0,m=6;for(let v=0;v<m;v++)h[v]!==void 0&&d++;return d===m}function c(h){let d=h.target;d.removeEventListener("dispose",c);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function u(h){let d=h.target;d.removeEventListener("dispose",u);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function Jv(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ci("WebGLRenderer: "+n+" extension not supported."),s}}}function $v(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function a(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(let g in m.attributes)e.remove(m.attributes[g]);m.removeEventListener("dispose",a),delete s[m.id],o.unregister(m);let v=r.get(m);v&&(e.remove(v),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,v){return s[v.id]!==void 0||(v.addEventListener("dispose",a),s[v.id]=new WeakRef(v),o.register(v,v.id,v),t.memory.geometries++),v}function u(m){let v=m.attributes;for(let g in v)e.update(v[g],i.ARRAY_BUFFER)}function f(m){let v=m.index,g=m.attributes.position,x=0;if(g===void 0)return;let y=v!==null?v.count:g.count-1,w=g.count>=65535?Js:Ks,S=new w(Math.ceil(y/3)*6,1),A=S.array;if(v!==null){let p=v.array;x=v.version;for(let _=0,C=0;_<y;_+=3){let R=p[_+0],L=p[_+1],O=p[_+2];A[C++]=R,A[C++]=L,A[C++]=L,A[C++]=O,A[C++]=O,A[C++]=R}}else{x=g.version;for(let p=0,_=0;p<y;p+=3){let C=p+0,R=p+1,L=p+2;A[_++]=C,A[_++]=R,A[_++]=R,A[_++]=L,A[_++]=L,A[_++]=C}}S.version=x;let M=r.get(m);M&&e.remove(M),r.set(m,S)}function h(m){let v=r.get(m);if(v){let g=m.index;g!==null&&v.version<g.version&&f(m)}else f(m);return r.get(m)}function d(){for(let m in s){let v=s[m].deref();v!==void 0&&l(v)}}return{get:c,update:u,getWireframeAttribute:h,dispose:d}}function jv(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,h){i.drawElements(n,h,r,f*o),t.update(h,n,1)}function c(f,h,d){d!==0&&(i.drawElementsInstanced(n,h,r,f*o,d),t.update(h,n,d))}function u(f,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,f,0,d);let v=0;for(let g=0;g<d;g++)v+=h[g];t.update(v,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Qv(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:Je("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function e_(i,e,t){let n=new WeakMap,s=new ct;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,h=n.get(a);if(h===void 0||h.count!==f){let C=function(){p.dispose(),n.delete(a),a.removeEventListener("dispose",C)};h!==void 0&&h.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],w=0;d===!0&&(w=1),m===!0&&(w=2),v===!0&&(w=3);let S=a.attributes.position.count*w,A=1;S>e.maxTextureSize&&(A=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let M=new Float32Array(S*A*4*f),p=new Wo(M,S,A,f);p.type=In,p.needsUpdate=!0;let _=w*4;for(let R=0;R<f;R++){let L=g[R],O=x[R],N=y[R],B=S*A*4*R;for(let V=0;V<L.count;V++){let H=V*_;d===!0&&(s.fromBufferAttribute(L,V),M[B+H+0]=s.x,M[B+H+1]=s.y,M[B+H+2]=s.z,M[B+H+3]=0),m===!0&&(s.fromBufferAttribute(O,V),M[B+H+4]=s.x,M[B+H+5]=s.y,M[B+H+6]=s.z,M[B+H+7]=0),v===!0&&(s.fromBufferAttribute(N,V),M[B+H+8]=s.x,M[B+H+9]=s.y,M[B+H+10]=s.z,M[B+H+11]=N.itemSize===4?s.w:1)}}h={count:f,texture:p,size:new Ae(S,A)},n.set(a,h),a.addEventListener("dispose",C)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let m=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function t_(i,e,t,n,s){let r=new WeakMap;function o(c){let u=s.render.frame,f=c.geometry,h=e.get(c,f);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return h}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var n_={[ju]:"LINEAR_TONE_MAPPING",[Qu]:"REINHARD_TONE_MAPPING",[eh]:"CINEON_TONE_MAPPING",[th]:"ACES_FILMIC_TONE_MAPPING",[ih]:"AGX_TONE_MAPPING",[sh]:"NEUTRAL_TONE_MAPPING",[nh]:"CUSTOM_TONE_MAPPING"};function i_(i,e,t,n,s,r){let o=new yn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new _t;u.setAttribute("position",new $e([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new $e([0,2,0,0,2,0],2));let f=new Dl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new gt(u,f),d=new ls(-1,1,1,-1,0,1),m=null,v=null,g=!1,x,y=null,w=[],S=!1,A=performance.now();this.setSize=function(M,p){o.setSize(M,p),a!==null&&a.setSize(M,p),l!==null&&l.setSize(M,p);for(let _=0;_<w.length;_++){let C=w[_];C.setSize&&C.setSize(M,p)}},this.setEffects=function(M){w=M,S=w.length>0&&w[0].isRenderPass===!0;let p=o.width,_=o.height;w.length>0&&a===null&&(a=new yn(p,_,{type:On,depthBuffer:!1,stencilBuffer:!1}),l=new yn(p,_,{type:On,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&w.some(R=>R.needsDepthTexture===!0);C!==(o.depthTexture!==null)&&(C===!0&&c===null&&(c=new is(p,_),r===!0&&(c.format=ki,c.type=fr)),o.dispose(),o.depthTexture=C?c:null,o.resolveDepthBuffer=C,o.storeMultisampledDepthBuffer=C);for(let R=0;R<w.length;R++){let L=w[R];L.setSize&&L.setSize(p,_),C&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(M,p){if(g||M.toneMapping===mi&&w.length===0)return!1;if(y=p,p!==null){let _=p.width,C=p.height;(o.width!==_||o.height!==C)&&this.setSize(_,C)}return S===!1&&M.setRenderTarget(o),x=M.toneMapping,M.toneMapping=mi,!0},this.hasRenderPass=function(){return S},this.end=function(M){M.toneMapping=x,g=!0;let p=performance.now(),_=(p-A)/1e3;A=p;let C=o,R=a;for(let L=0;L<w.length;L++){let O=w[L];O.enabled!==!1&&(O.render(M,R,C,_),O.needsSwap!==!1&&(C=R,R=R===a?l:a))}if(m!==M.outputColorSpace||v!==M.toneMapping){m=M.outputColorSpace,v=M.toneMapping,f.defines={},dt.getTransfer(m)===Ct&&(f.defines.SRGB_TRANSFER="");let L=n_[v];L&&(f.defines[L]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=C.texture,M.setRenderTarget(y),M.render(h,d),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),f.dispose()}}var Jp=new hn,$p=new is(1,1),jp=new $o(1),Qp=new Wo,em=new Yr,tm=new Jo,Cp=[],Ip=[],Pp=new Float32Array(16),Lp=new Float32Array(9),Np=new Float32Array(4);function go(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Cp[s];if(r===void 0&&(r=new Float32Array(s),Cp[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function pn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function mn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Oc(i,e){let t=Ip[e];t===void 0&&(t=new Int32Array(e),Ip[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function s_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function r_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;i.uniform2fv(this.addr,e),mn(t,e)}}function o_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(pn(t,e))return;i.uniform3fv(this.addr,e),mn(t,e)}}function a_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;i.uniform4fv(this.addr,e),mn(t,e)}}function l_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(pn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,n))return;Np.set(n),i.uniformMatrix2fv(this.addr,!1,Np),mn(t,n)}}function c_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(pn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,n))return;Lp.set(n),i.uniformMatrix3fv(this.addr,!1,Lp),mn(t,n)}}function u_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(pn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,n))return;Pp.set(n),i.uniformMatrix4fv(this.addr,!1,Pp),mn(t,n)}}function h_(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function f_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;i.uniform2iv(this.addr,e),mn(t,e)}}function d_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(pn(t,e))return;i.uniform3iv(this.addr,e),mn(t,e)}}function p_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;i.uniform4iv(this.addr,e),mn(t,e)}}function m_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function g_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;i.uniform2uiv(this.addr,e),mn(t,e)}}function x_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(pn(t,e))return;i.uniform3uiv(this.addr,e),mn(t,e)}}function v_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;i.uniform4uiv(this.addr,e),mn(t,e)}}function Bc(i){return i.version===0&&(i.compareFunction=mh,i.needsUpdate=!0),i}function __(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Bc($p):r=Jp,t.setTexture2D(e||r,s)}function y_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||em,s)}function M_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Bc(jp):r=tm,t.setTextureCube(e||r,s)}function S_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Qp,s)}function b_(i){switch(i){case 5126:return s_;case 35664:return r_;case 35665:return o_;case 35666:return a_;case 35674:return l_;case 35675:return c_;case 35676:return u_;case 5124:case 35670:return h_;case 35667:case 35671:return f_;case 35668:case 35672:return d_;case 35669:case 35673:return p_;case 5125:return m_;case 36294:return g_;case 36295:return x_;case 36296:return v_;case 35678:case 36198:case 36298:case 36306:case 35682:return __;case 35679:case 36299:case 36307:return y_;case 35680:case 36300:case 36308:case 36293:return M_;case 36289:case 36303:case 36311:case 36292:return S_}}function E_(i,e){i.uniform1fv(this.addr,e)}function T_(i,e){let t=go(e,this.size,2);i.uniform2fv(this.addr,t)}function w_(i,e){let t=go(e,this.size,3);i.uniform3fv(this.addr,t)}function A_(i,e){let t=go(e,this.size,4);i.uniform4fv(this.addr,t)}function R_(i,e){let t=go(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function C_(i,e){let t=go(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function I_(i,e){let t=go(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function P_(i,e){i.uniform1iv(this.addr,e)}function L_(i,e){i.uniform2iv(this.addr,e)}function N_(i,e){i.uniform3iv(this.addr,e)}function D_(i,e){i.uniform4iv(this.addr,e)}function U_(i,e){i.uniform1uiv(this.addr,e)}function F_(i,e){i.uniform2uiv(this.addr,e)}function O_(i,e){i.uniform3uiv(this.addr,e)}function B_(i,e){i.uniform4uiv(this.addr,e)}function z_(i,e,t){let n=this.cache,s=e.length,r=Oc(t,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Bc($p):o=Jp;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function H_(i,e,t){let n=this.cache,s=e.length,r=Oc(t,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||em,r[o])}function k_(i,e,t){let n=this.cache,s=e.length,r=Oc(t,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Bc(jp):o=tm;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function G_(i,e,t){let n=this.cache,s=e.length,r=Oc(t,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Qp,r[o])}function V_(i){switch(i){case 5126:return E_;case 35664:return T_;case 35665:return w_;case 35666:return A_;case 35674:return R_;case 35675:return C_;case 35676:return I_;case 5124:case 35670:return P_;case 35667:case 35671:return L_;case 35668:case 35672:return N_;case 35669:case 35673:return D_;case 5125:return U_;case 36294:return F_;case 36295:return O_;case 36296:return B_;case 35678:case 36198:case 36298:case 36306:case 35682:return z_;case 35679:case 36299:case 36307:return H_;case 35680:case 36300:case 36308:case 36293:return k_;case 36289:case 36303:case 36311:case 36292:return G_}}var Dh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=b_(t.type)}},Uh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=V_(t.type)}},Fh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Ph=/(\w+)(\])?(\[|\.)?/g;function Dp(i,e){i.seq.push(e),i.map[e.id]=e}function W_(i,e,t){let n=i.name,s=n.length;for(Ph.lastIndex=0;;){let r=Ph.exec(n),o=Ph.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Dp(t,c===void 0?new Dh(a,i,e):new Uh(a,i,e));break}else{let f=t.map[a];f===void 0&&(f=new Fh(a),Dp(t,f)),t=f}}}var fo=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);W_(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Up(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var X_=37297,q_=0;function Y_(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Fp=new nt;function Z_(i){dt._getMatrix(Fp,dt.workingColorSpace,i);let e=`mat3( ${Fp.elements.map(t=>t.toFixed(4))} )`;switch(dt.getTransfer(i)){case Go:return[e,"LinearTransferOETF"];case Ct:return[e,"sRGBTransferOETF"];default:return Xe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Op(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Y_(i.getShaderSource(e),a)}else return r}function K_(i,e){let t=Z_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var J_={[ju]:"Linear",[Qu]:"Reinhard",[eh]:"Cineon",[th]:"ACESFilmic",[ih]:"AgX",[sh]:"Neutral",[nh]:"Custom"};function $_(i,e){let t=J_[e];return t===void 0?(Xe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Nc=new U;function j_(){dt.getLuminanceCoefficients(Nc);let i=Nc.x.toFixed(4),e=Nc.y.toFixed(4),t=Nc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Q_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_a).join(`
`)}function ey(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function ty(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function _a(i){return i!==""}function Bp(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function zp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var ny=/^[ \t]*#include +<([\w\d./]+)>/gm;function Oh(i){return i.replace(ny,iy)}function iy(i,e){let t=at[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Oh(t)}var sy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Hp(i){return i.replace(sy,ry)}function ry(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function kp(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var oy={[lr]:"SHADOWMAP_TYPE_PCF",[so]:"SHADOWMAP_TYPE_VSM"};function ay(i){return oy[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var ly={[Is]:"ENVMAP_MODE_REFRACTION"};function cy(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":ly[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var uy={[ql]:"ENVMAP_BLENDING_MULTIPLY",[sp]:"ENVMAP_BLENDING_MIX",[rp]:"ENVMAP_BLENDING_ADD"};function hy(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":uy[i.combine]||"ENVMAP_BLENDING_NONE"}function fy(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=ay(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=cy(t),f=hy(t),h=Q_(t),d=ey(r),m=s.createProgram(),v,g,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(_a).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(_a).join(`
`),g.length>0&&(g+=`
`)):(v=[kp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_a).join(`
`),g=[kp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==mi?"#define TONE_MAPPING":"",t.toneMapping!==mi?at.tonemapping_pars_fragment:"",t.toneMapping!==mi?$_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",at.colorspace_pars_fragment,K_("linearToOutputTexel",t.outputColorSpace),j_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(_a).join(`
`)),o=Oh(o),o=Bp(o,t),o=zp(o,t),a=Oh(a),a=Bp(a,t),a=zp(a,t),o=Hp(o),a=Hp(a),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,v=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",t.glslVersion===xh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===xh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let y=x+v+o,w=x+g+a,S=Up(s,s.VERTEX_SHADER,y),A=Up(s,s.FRAGMENT_SHADER,w);s.attachShader(m,S),s.attachShader(m,A),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function M(R){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(m)||"",O=s.getShaderInfoLog(S)||"",N=s.getShaderInfoLog(A)||"",B=L.trim(),V=O.trim(),H=N.trim(),W=!0,J=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,S,A);else{let Y=Op(s,S,"vertex"),re=Op(s,A,"fragment");Je("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+B+`
`+Y+`
`+re)}else B!==""?Xe("WebGLProgram: Program Info Log:",B):(V===""||H==="")&&(J=!1);J&&(R.diagnostics={runnable:W,programLog:B,vertexShader:{log:V,prefix:v},fragmentShader:{log:H,prefix:g}})}s.deleteShader(S),s.deleteShader(A),p=new fo(s,m),_=ty(s,m)}let p;this.getUniforms=function(){return p===void 0&&M(this),p};let _;this.getAttributes=function(){return _===void 0&&M(this),_};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(m,X_)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=q_++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=S,this.fragmentShader=A,this}var dy=0,Bh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new zh(e),t.set(e,n)),n}},zh=class{constructor(e){this.id=dy++,this.code=e,this.usedTimes=0}};function py(i){return i===Ps||i===da||i===pa}function my(i,e,t,n,s,r){let o=new Xo,a=new Bh,l=new Set,c=[],u=new Map,f=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(p){return l.add(p),p===0?"uv":`uv${p}`}function m(p,_,C,R,L,O){let N=R.fog,B=L.geometry,V=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?R.environment:null,H=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,W=e.get(p.envMap||V,H),J=h[p.type],Y=n.precision;p.precision!==null&&(Y=n.getMaxPrecision(p.precision),Y!==p.precision&&Xe("WebGLProgram.getParameters:",p.precision,"not supported, using",Y,"instead."));let re=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,ve=re!==void 0?re.length:0,ge=0;B.morphAttributes.position!==void 0&&(ge=1),B.morphAttributes.normal!==void 0&&(ge=2),B.morphAttributes.color!==void 0&&(ge=3);let Ze,te,ye,Re;if(J){let ue=Wi[J];Ze=ue.vertexShader,te=ue.fragmentShader}else{Ze=p.vertexShader,te=p.fragmentShader;let ue=a.getVertexShaderStage(p),Ue=a.getFragmentShaderStage(p);a.update(p,ue,Ue),ye=ue.id,Re=Ue.id}let Oe=i.getRenderTarget(),Me=i.state.buffers.depth.getReversed(),De=L.isInstancedMesh===!0,St=L.isBatchedMesh===!0,Fe=!!p.map,lt=!!p.matcap,ut=!!W,rt=ut&&W.isPMREMTexture===!0,Nt=!!p.aoMap,Dt=!!p.lightMap,cn=!!p.bumpMap&&p.wireframe===!1,Pt=!!p.normalMap,ae=!!p.displacementMap,Se=!!p.emissiveMap,He=!!p.metalnessMap,ze=!!p.roughnessMap,et=p.anisotropy>0,F=p.clearcoat>0,bt=p.diffuseRoughness>0,tt=p.dispersion>0,qe=p.retroreflectivity>0,pe=p.iridescence>0,Mt=p.sheen>0,Ce=p.transmission>0,We=et&&!!p.anisotropyMap,P=F&&!!p.clearcoatMap,E=F&&!!p.clearcoatNormalMap,q=F&&!!p.clearcoatRoughnessMap,de=bt&&!!p.diffuseRoughnessMap,le=pe&&!!p.iridescenceMap,_e=pe&&!!p.iridescenceThicknessMap,Ee=Mt&&!!p.sheenColorMap,se=Mt&&!!p.sheenRoughnessMap,oe=!!p.specularMap,be=!!p.specularColorMap,j=!!p.specularIntensityMap,I=Ce&&!!p.transmissionMap,X=Ce&&!!p.thicknessMap,Q=!!p.gradientMap,ne=!!p.alphaMap,ee=p.alphaTest>0,ce=!!p.alphaHash,k=!!p.extensions,G=mi;p.toneMapped&&(Oe===null||Oe.isXRRenderTarget===!0)&&(G=i.toneMapping);let ie=rt?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,he={shaderID:J,shaderType:p.type,shaderName:p.name,vertexShader:Ze,fragmentShader:te,defines:p.defines,customVertexShaderID:ye,customFragmentShaderID:Re,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:Y,batching:St,batchingColor:St&&L._colorsTexture!==null,instancing:De,instancingColor:De&&L.instanceColor!==null,instancingMorph:De&&L.morphTexture!==null,outputColorSpace:Oe===null?i.outputColorSpace:Oe.isXRRenderTarget===!0?Oe.texture.colorSpace:dt.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:Fe,matcap:lt,envMap:ut,envMapMode:ut&&W.mapping,envMapPMREM:rt,envMapMaxLod:rt?ie.length-1:null,envMapSize:rt?ie[0].width:null,aoMap:Nt,lightMap:Dt,bumpMap:cn,normalMap:Pt,displacementMap:ae,emissiveMap:Se,normalMapObjectSpace:Pt&&p.normalMapType===cp,normalMapTangentSpace:Pt&&p.normalMapType===ga,packedNormalMap:Pt&&p.normalMapType===ga&&py(p.normalMap.format),metalnessMap:He,roughnessMap:ze,anisotropy:et,anisotropyMap:We,clearcoat:F,clearcoatMap:P,clearcoatNormalMap:E,clearcoatRoughnessMap:q,diffuseRoughness:bt,diffuseRoughnessMap:de,dispersion:tt,retroreflection:qe,iridescence:pe,iridescenceMap:le,iridescenceThicknessMap:_e,sheen:Mt,sheenColorMap:Ee,sheenRoughnessMap:se,specularMap:oe,specularColorMap:be,specularIntensityMap:j,transmission:Ce,transmissionMap:I,thicknessMap:X,gradientMap:Q,opaque:p.transparent===!1&&p.blending===ro&&p.alphaToCoverage===!1,alphaMap:ne,alphaTest:ee,alphaHash:ce,combine:p.combine,mapUv:Fe&&d(p.map.channel),aoMapUv:Nt&&d(p.aoMap.channel),lightMapUv:Dt&&d(p.lightMap.channel),bumpMapUv:cn&&d(p.bumpMap.channel),normalMapUv:Pt&&d(p.normalMap.channel),displacementMapUv:ae&&d(p.displacementMap.channel),emissiveMapUv:Se&&d(p.emissiveMap.channel),metalnessMapUv:He&&d(p.metalnessMap.channel),roughnessMapUv:ze&&d(p.roughnessMap.channel),anisotropyMapUv:We&&d(p.anisotropyMap.channel),clearcoatMapUv:P&&d(p.clearcoatMap.channel),clearcoatNormalMapUv:E&&d(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&d(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:de&&d(p.diffuseRoughnessMap.channel),iridescenceMapUv:le&&d(p.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&d(p.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&d(p.sheenColorMap.channel),sheenRoughnessMapUv:se&&d(p.sheenRoughnessMap.channel),specularMapUv:oe&&d(p.specularMap.channel),specularColorMapUv:be&&d(p.specularColorMap.channel),specularIntensityMapUv:j&&d(p.specularIntensityMap.channel),transmissionMapUv:I&&d(p.transmissionMap.channel),thicknessMapUv:X&&d(p.thicknessMap.channel),alphaMapUv:ne&&d(p.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(Pt||et),vertexNormals:!!B.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!B.attributes.uv&&(Fe||ne),fog:!!N,useFog:p.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||B.attributes.normal===void 0&&Pt===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Me,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:ve,morphTextureStride:ge,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(ue=>ue.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:G,decodeVideoTexture:Fe&&p.map.isVideoTexture===!0&&dt.getTransfer(p.map.colorSpace)===Ct,decodeVideoTextureEmissive:Se&&p.emissiveMap.isVideoTexture===!0&&dt.getTransfer(p.emissiveMap.colorSpace)===Ct,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===Lt,flipSided:p.side===Sn,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:k&&p.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(k&&p.extensions.multiDraw===!0||St)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return he.vertexUv1s=l.has(1),he.vertexUv2s=l.has(2),he.vertexUv3s=l.has(3),l.clear(),he}function v(p){let _=[];if(p.shaderID?_.push(p.shaderID):(_.push(p.customVertexShaderID),_.push(p.customFragmentShaderID)),p.defines!==void 0)for(let C in p.defines)_.push(C),_.push(p.defines[C]);return p.isRawShaderMaterial===!1&&(g(_,p),x(_,p)),_.push(p.customProgramCacheKey),_.join()}function g(p,_){p.push(_.precision),p.push(_.outputColorSpace),p.push(_.envMapMode),p.push(_.envMapPMREM),p.push(_.envMapMaxLod),p.push(_.envMapSize),p.push(_.mapUv),p.push(_.alphaMapUv),p.push(_.lightMapUv),p.push(_.aoMapUv),p.push(_.bumpMapUv),p.push(_.normalMapUv),p.push(_.displacementMapUv),p.push(_.emissiveMapUv),p.push(_.metalnessMapUv),p.push(_.roughnessMapUv),p.push(_.anisotropyMapUv),p.push(_.clearcoatMapUv),p.push(_.clearcoatNormalMapUv),p.push(_.clearcoatRoughnessMapUv),p.push(_.diffuseRoughnessMapUv),p.push(_.iridescenceMapUv),p.push(_.iridescenceThicknessMapUv),p.push(_.sheenColorMapUv),p.push(_.sheenRoughnessMapUv),p.push(_.specularMapUv),p.push(_.specularColorMapUv),p.push(_.specularIntensityMapUv),p.push(_.transmissionMapUv),p.push(_.thicknessMapUv),p.push(_.combine),p.push(_.fogExp2),p.push(_.sizeAttenuation),p.push(_.morphTargetsCount),p.push(_.numSunLights),p.push(_.numDirLights),p.push(_.numPointLights),p.push(_.numSpotLights),p.push(_.numSpotLightMaps),p.push(_.numHemiLights),p.push(_.numRectAreaLights),p.push(_.numSunLightShadows),p.push(_.numDirLightShadows),p.push(_.numPointLightShadows),p.push(_.numSpotLightShadows),p.push(_.numSpotLightShadowsWithMaps),p.push(_.numLightProbeGrids),p.push(_.shadowMapType),p.push(_.toneMapping),p.push(_.numClippingPlanes),p.push(_.numClipIntersection),p.push(_.depthPacking)}function x(p,_){o.disableAll(),_.instancing&&o.enable(0),_.instancingColor&&o.enable(1),_.instancingMorph&&o.enable(2),_.matcap&&o.enable(3),_.envMap&&o.enable(4),_.normalMapObjectSpace&&o.enable(5),_.normalMapTangentSpace&&o.enable(6),_.clearcoat&&o.enable(7),_.iridescence&&o.enable(8),_.alphaTest&&o.enable(9),_.vertexColors&&o.enable(10),_.vertexAlphas&&o.enable(11),_.vertexUv1s&&o.enable(12),_.vertexUv2s&&o.enable(13),_.vertexUv3s&&o.enable(14),_.vertexTangents&&o.enable(15),_.anisotropy&&o.enable(16),_.alphaHash&&o.enable(17),_.batching&&o.enable(18),_.dispersion&&o.enable(19),_.retroreflection&&o.enable(24),_.diffuseRoughness&&o.enable(25),_.batchingColor&&o.enable(20),_.gradientMap&&o.enable(21),_.packedNormalMap&&o.enable(22),_.vertexNormals&&o.enable(23),p.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reversedDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),_.numLightProbeGrids>0&&o.enable(22),_.hasPositionAttribute&&o.enable(23),p.push(o.mask)}function y(p){let _=h[p.type],C;if(_){let R=Wi[_];C=Sp.clone(R.uniforms)}else C=p.uniforms;return C}function w(p,_){let C=u.get(_);return C!==void 0?++C.usedTimes:(C=new fy(i,_,p,s),c.push(C),u.set(_,C)),C}function S(p){if(--p.usedTimes===0){let _=c.indexOf(p);c[_]=c[c.length-1],c.pop(),u.delete(p.cacheKey),p.destroy()}}function A(p){a.remove(p)}function M(){a.dispose()}return{getParameters:m,getProgramCacheKey:v,getUniforms:y,acquireProgram:w,releaseProgram:S,releaseShaderCache:A,programs:c,dispose:M}}function gy(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function xy(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Gp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Vp(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function a(h,d,m,v,g,x){let y=i[e];return y===void 0?(y={id:h.id,object:h,geometry:d,material:m,materialVariant:o(h),groupOrder:v,renderOrder:h.renderOrder,z:g,group:x},i[e]=y):(y.id=h.id,y.object=h,y.geometry=d,y.material=m,y.materialVariant=o(h),y.groupOrder=v,y.renderOrder=h.renderOrder,y.z=g,y.group=x),e++,y}function l(h,d,m,v,g,x,y){y.reversedDepth===!0&&(g=-g);let w=a(h,d,m,v,g,x);m.transmission>0?n.push(w):m.transparent===!0?s.push(w):t.push(w)}function c(h,d,m,v,g,x){let y=a(h,d,m,v,g,x);m.transmission>0?n.unshift(y):m.transparent===!0?s.unshift(y):t.unshift(y)}function u(h,d){t.length>1&&t.sort(h||xy),n.length>1&&n.sort(d||Gp),s.length>1&&s.sort(d||Gp)}function f(){for(let h=e,d=i.length;h<d;h++){let m=i[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:u}}function vy(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Vp,i.set(n,[o])):s>=r.length?(o=new Vp,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function _y(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new U,color:new Pe};break;case"SpotLight":t={position:new U,direction:new U,color:new Pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new Pe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new Pe,groundColor:new Pe};break;case"RectAreaLight":t={color:new Pe,position:new U,halfWidth:new U,halfHeight:new U};break}return i[e.id]=t,t}}}function yy(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var My=0;function Sy(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function by(i){let e=new _y,t=yy(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new U,r=new Ke,o=new Ke;function a(c){let u=0,f=0,h=0,d=0,m=0,v=0,g=0,x=0,y=0,w=0,S=0,A=0,M=0,p=0,_=0,C=0;c.sort(Sy);for(let L=0,O=c.length;L<O;L++){let N=c[L],B=N.color,V=N.intensity,H=N.distance,W=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===Ps?W=N.shadow.map.texture:W=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)u+=B.r*V,f+=B.g*V,h+=B.b*V;else if(N.isSunLight){let J=e.get(N);if(J.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let Y=N.shadow,re=t.get(N);re.shadowIntensity=Y.intensity,re.shadowBias=Y.bias,re.shadowNormalBias=Y.normalBias,re.shadowRadius=Y.radius,re.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),n.sunShadow[m]=re,n.sunShadowMap[m]=W;let ve=Y.getViewportCount();for(let ge=0;ge<ve;ge++)n.sunShadowMatrix[v+ge]=Y.getMatrix(ge),n.sunShadowCascade[v+ge]=Y._cascadeData[ge];v+=ve,m++}n.sun[d]=J,d++}else if(N.isDirectionalLight){let J=e.get(N);if(J.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let Y=N.shadow,re=t.get(N);re.shadowIntensity=Y.intensity,re.shadowBias=Y.bias,re.shadowNormalBias=Y.normalBias,re.shadowRadius=Y.radius,re.shadowMapSize=Y.mapSize,n.directionalShadow[g]=re,n.directionalShadowMap[g]=W,n.directionalShadowMatrix[g]=N.shadow.matrix,A++}n.directional[g]=J,g++}else if(N.isSpotLight){let J=e.get(N);J.position.setFromMatrixPosition(N.matrixWorld),J.color.copy(B).multiplyScalar(V),J.distance=H,J.coneCos=Math.cos(N.angle),J.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),J.decay=N.decay,n.spot[y]=J;let Y=N.shadow;if(N.map&&(n.spotLightMap[_]=N.map,_++,Y.updateMatrices(N),N.castShadow&&C++),n.spotLightMatrix[y]=Y.matrix,N.castShadow){let re=t.get(N);re.shadowIntensity=Y.intensity,re.shadowBias=Y.bias,re.shadowNormalBias=Y.normalBias,re.shadowRadius=Y.radius,re.shadowMapSize=Y.mapSize,n.spotShadow[y]=re,n.spotShadowMap[y]=W,p++}y++}else if(N.isRectAreaLight){let J=e.get(N);J.color.copy(B).multiplyScalar(V),J.halfWidth.set(N.width*.5,0,0),J.halfHeight.set(0,N.height*.5,0),n.rectArea[w]=J,w++}else if(N.isPointLight){let J=e.get(N);if(J.color.copy(N.color).multiplyScalar(N.intensity),J.distance=N.distance,J.decay=N.decay,N.castShadow){let Y=N.shadow,re=t.get(N);re.shadowIntensity=Y.intensity,re.shadowBias=Y.bias,re.shadowNormalBias=Y.normalBias,re.shadowRadius=Y.radius,re.shadowMapSize=Y.mapSize,re.shadowCameraNear=Y.camera.near,re.shadowCameraFar=Y.camera.far,n.pointShadow[x]=re,n.pointShadowMap[x]=W,n.pointShadowMatrix[x]=N.shadow.matrix,M++}n.point[x]=J,x++}else if(N.isHemisphereLight){let J=e.get(N);J.skyColor.copy(N.color).multiplyScalar(V),J.groundColor.copy(N.groundColor).multiplyScalar(V),n.hemi[S]=J,S++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Le.LTC_FLOAT_1,n.rectAreaLTC2=Le.LTC_FLOAT_2):(n.rectAreaLTC1=Le.LTC_HALF_1,n.rectAreaLTC2=Le.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=h;let R=n.hash;(R.sunLength!==d||R.directionalLength!==g||R.pointLength!==x||R.spotLength!==y||R.rectAreaLength!==w||R.hemiLength!==S||R.numSunShadows!==m||R.numDirectionalShadows!==A||R.numPointShadows!==M||R.numSpotShadows!==p||R.numSpotMaps!==_)&&(n.sun.length=d,n.directional.length=g,n.spot.length=y,n.rectArea.length=w,n.point.length=x,n.hemi.length=S,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=p,n.spotShadowMap.length=p,n.spotLightMatrix.length=p+_-C,n.spotLightMap.length=_,n.numSpotLightShadowsWithMaps=C,R.sunLength=d,R.directionalLength=g,R.pointLength=x,R.spotLength=y,R.rectAreaLength=w,R.hemiLength=S,R.numSunShadows=m,R.numDirectionalShadows=A,R.numPointShadows=M,R.numSpotShadows=p,R.numSpotMaps=_,n.version=My++)}function l(c,u){let f=0,h=0,d=0,m=0,v=0,g=0,x=u.matrixWorldInverse;for(let y=0,w=c.length;y<w;y++){let S=c[y];if(S.isSunLight){let A=n.sun[f];A.direction.setFromMatrixPosition(S.matrixWorld),A.direction.transformDirection(x),f++}else if(S.isDirectionalLight){let A=n.directional[h];A.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(x),h++}else if(S.isSpotLight){let A=n.spot[m];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(x),A.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(x),m++}else if(S.isRectAreaLight){let A=n.rectArea[v];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(x),o.identity(),r.copy(S.matrixWorld),r.premultiply(x),o.extractRotation(r),A.halfWidth.set(S.width*.5,0,0),A.halfHeight.set(0,S.height*.5,0),A.halfWidth.applyMatrix4(o),A.halfHeight.applyMatrix4(o),v++}else if(S.isPointLight){let A=n.point[d];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(x),d++}else if(S.isHemisphereLight){let A=n.hemi[g];A.direction.setFromMatrixPosition(S.matrixWorld),A.direction.transformDirection(x),g++}}}return{setup:a,setupView:l,state:n}}function Wp(i){let e=new by(i),t=[],n=[],s=[];function r(f){u.camera=f,t.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):t.push(f)}function a(f){n.push(f)}function l(){e.setup(t),s.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function c(f){e.setupView(t,f)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Ey(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Wp(i),e.set(s,[a])):r>=o.length?(a=new Wp(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Ty=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,wy=`uniform sampler2D shadow_pass;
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
}`,Ay=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],Ry=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],Xp=new Ke,va=new U,Lh=new U;function Cy(i,e,t){let n=new ws,s=new Ae,r=new Ae,o=new ct,a=new Ul,l=new Fl,c={},u=t.maxTextureSize,f={[Bi]:Sn,[Sn]:Bi,[Lt]:Lt},h=new Yt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ae},radius:{value:4}},vertexShader:Ty,fragmentShader:wy}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let m=new _t;m.setAttribute("position",new qt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new gt(m,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=lr;let x=this.type;this.render=function(M,p,_){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;this.type===kd&&(Xe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=lr);let C=i.getRenderTarget(),R=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),O=i.state;O.setBlending(cr),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let N=x!==this.type;N&&p.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(V=>V.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,V=M.length;B<V;B++){let H=M[B],W=H.shadow;if(W===void 0){Xe("WebGLShadowMap:",H,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let J=W.getFrameExtents();s.multiply(J),r.copy(W.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/J.x),s.x=r.x*J.x,W.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/J.y),s.y=r.y*J.y,W.mapSize.y=r.y));let Y=i.state.buffers.depth.getReversed();if(W.camera._reversedDepth=Y,W.map===null||N===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===so){if(H.isPointLight){Xe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new yn(s.x,s.y,{format:Ps,type:On,minFilter:nn,magFilter:nn,generateMipmaps:!1}),W.map.texture.name=H.name+".shadowMap",W.map.depthTexture=new is(s.x,s.y,In),W.map.depthTexture.name=H.name+".shadowMapDepth",W.map.depthTexture.format=Di,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Ht,W.map.depthTexture.magFilter=Ht}else H.isPointLight?(W.map=new ya(s.x),W.map.depthTexture=new $o(s.x,Ai)):(W.map=new yn(s.x,s.y),W.map.depthTexture=new is(s.x,s.y,Ai)),W.map.depthTexture.name=H.name+".shadowMap",W.map.depthTexture.format=Di,this.type===lr?(W.map.depthTexture.compareFunction=Y?ph:dh,W.map.depthTexture.minFilter=nn,W.map.depthTexture.magFilter=nn):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Ht,W.map.depthTexture.magFilter=Ht);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==s.x||W.map.height!==s.y)&&W.map.setSize(s.x,s.y);let re=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();H.isPointLight!==!0&&W.updateMatrices(H,_);let ve=(W.camera.layers.mask&4294967294)!==0?W.camera.layers:_.layers;for(let ge=0;ge<re;ge++){let Ze=W.getCamera(ge);if(H.isPointLight){let te=W.camera,ye=W.matrix,Re=H.distance||te.far;Re!==te.far&&(te.far=Re,te.updateProjectionMatrix()),va.setFromMatrixPosition(H.matrixWorld),te.position.copy(va),Lh.copy(te.position),Lh.add(Ay[ge]),te.up.copy(Ry[ge]),te.lookAt(Lh),te.updateMatrixWorld(),ye.makeTranslation(-va.x,-va.y,-va.z),Xp.multiplyMatrices(te.projectionMatrix,te.matrixWorldInverse),W._frustum.setFromProjectionMatrix(Xp,te.coordinateSystem,te.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)i.setRenderTarget(W.map,ge),i.clear();else{ge===0&&(i.setRenderTarget(W.map),i.clear());let te=W.getViewport(ge);o.set(r.x*te.x,r.y*te.y,r.x*te.z,r.y*te.w),O.viewport(o)}n=W.getFrustum(ge),S(p,_,Ze,H,ve,this.type)}W.isPointLightShadow!==!0&&this.type===so&&y(W,_),W.needsUpdate=!1}x=this.type,g.needsUpdate=!1,i.setRenderTarget(C,R,L)};function y(M,p){let _=e.update(v);h.defines.VSM_SAMPLES!==M.blurSamples&&(h.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null?M.mapPass=new yn(s.x,s.y,{format:Ps,type:On}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),h.uniforms.shadow_pass.value=M.map.depthTexture,h.uniforms.resolution.value.set(M.map.width,M.map.height),h.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(p,null,_,h,v,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(p,null,_,d,v,null)}function w(M,p,_,C){let R=null,L=_.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(L!==void 0)R=L;else if(R=_.isPointLight===!0?l:a,i.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let O=R.uuid,N=p.uuid,B=c[O];B===void 0&&(B={},c[O]=B);let V=B[N];V===void 0&&(V=R.clone(),B[N]=V,p.addEventListener("dispose",A)),R=V}if(R.visible=p.visible,R.wireframe=p.wireframe,C===so?R.side=p.shadowSide!==null?p.shadowSide:p.side:R.side=p.shadowSide!==null?p.shadowSide:f[p.side],R.alphaMap=p.alphaMap,R.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,R.map=p.map,R.clipShadows=p.clipShadows,R.clippingPlanes=p.clippingPlanes,R.clipIntersection=p.clipIntersection,R.displacementMap=p.displacementMap,R.displacementScale=p.displacementScale,R.displacementBias=p.displacementBias,R.wireframeLinewidth=p.wireframeLinewidth,R.linewidth=p.linewidth,_.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let O=i.properties.get(R);O.light=_}return R}function S(M,p,_,C,R,L){if(M.visible===!1)return;if(M.layers.test(R)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&L===so)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,M.matrixWorld);let B=e.update(M),V=M.material;if(Array.isArray(V)){let H=B.groups;for(let W=0,J=H.length;W<J;W++){let Y=H[W],re=V[Y.materialIndex];if(re&&re.visible){let ve=w(M,re,C,L);M.onBeforeShadow(i,M,p,_,B,ve,Y),i.renderBufferDirect(_,null,B,ve,M,Y),M.onAfterShadow(i,M,p,_,B,ve,Y)}}}else if(V.visible){let H=w(M,V,C,L);M.onBeforeShadow(i,M,p,_,B,H,null),i.renderBufferDirect(_,null,B,H,M,null),M.onAfterShadow(i,M,p,_,B,H,null)}}let N=M.children;for(let B=0,V=N.length;B<V;B++)S(N[B],p,_,C,R,L)}function A(M){M.target.removeEventListener("dispose",A);for(let _ in c){let C=c[_],R=M.target.uuid;R in C&&(C[R].dispose(),delete C[R])}}}function Iy(i,e){function t(){let I=!1,X=new ct,Q=null,ne=new ct(0,0,0,0);return{setMask:function(ee){Q!==ee&&!I&&(i.colorMask(ee,ee,ee,ee),Q=ee)},setLocked:function(ee){I=ee},setClear:function(ee,ce,k,G,ie){ie===!0&&(ee*=G,ce*=G,k*=G),X.set(ee,ce,k,G),ne.equals(X)===!1&&(i.clearColor(ee,ce,k,G),ne.copy(X))},reset:function(){I=!1,Q=null,ne.set(-1,0,0,0)}}}function n(){let I=!1,X=!1,Q=null,ne=null,ee=null;return{setReversed:function(ce){if(X!==ce){let k=e.get("EXT_clip_control");ce?k.clipControlEXT(k.LOWER_LEFT_EXT,k.ZERO_TO_ONE_EXT):k.clipControlEXT(k.LOWER_LEFT_EXT,k.NEGATIVE_ONE_TO_ONE_EXT),X=ce;let G=ee;ee=null,this.setClear(G)}},getReversed:function(){return X},setTest:function(ce){ce?Me(i.DEPTH_TEST):De(i.DEPTH_TEST)},setMask:function(ce){Q!==ce&&!I&&(i.depthMask(ce),Q=ce)},setFunc:function(ce){if(X&&(ce=_p[ce]),ne!==ce){switch(ce){case pl:i.depthFunc(i.NEVER);break;case ml:i.depthFunc(i.ALWAYS);break;case gl:i.depthFunc(i.LESS);break;case kr:i.depthFunc(i.LEQUAL);break;case xl:i.depthFunc(i.EQUAL);break;case vl:i.depthFunc(i.GEQUAL);break;case _l:i.depthFunc(i.GREATER);break;case yl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ne=ce}},setLocked:function(ce){I=ce},setClear:function(ce){ee!==ce&&(ee=ce,X&&(ce=1-ce),i.clearDepth(ce))},reset:function(){I=!1,Q=null,ne=null,ee=null,X=!1}}}function s(){let I=!1,X=null,Q=null,ne=null,ee=null,ce=null,k=null,G=null,ie=null;return{setTest:function(he){I||(he?Me(i.STENCIL_TEST):De(i.STENCIL_TEST))},setMask:function(he){X!==he&&!I&&(i.stencilMask(he),X=he)},setFunc:function(he,ue,Ue){(Q!==he||ne!==ue||ee!==Ue)&&(i.stencilFunc(he,ue,Ue),Q=he,ne=ue,ee=Ue)},setOp:function(he,ue,Ue){(ce!==he||k!==ue||G!==Ue)&&(i.stencilOp(he,ue,Ue),ce=he,k=ue,G=Ue)},setLocked:function(he){I=he},setClear:function(he){ie!==he&&(i.clearStencil(he),ie=he)},reset:function(){I=!1,X=null,Q=null,ne=null,ee=null,ce=null,k=null,G=null,ie=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,u={},f={},h={},d=new WeakMap,m=[],v=null,g=!1,x=null,y=null,w=null,S=null,A=null,M=null,p=null,_=new Pe(0,0,0),C=0,R=!1,L=null,O=null,N=null,B=null,V=null,H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,J=0,Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(Y)[1]),W=J>=1):Y.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),W=J>=2);let re=null,ve={},ge=i.getParameter(i.SCISSOR_BOX),Ze=i.getParameter(i.VIEWPORT),te=new ct().fromArray(ge),ye=new ct().fromArray(Ze);function Re(I,X,Q,ne){let ee=new Uint8Array(4),ce=i.createTexture();i.bindTexture(I,ce),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let k=0;k<Q;k++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(X,0,i.RGBA,1,1,ne,0,i.RGBA,i.UNSIGNED_BYTE,ee):i.texImage2D(X+k,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ee);return ce}let Oe={};Oe[i.TEXTURE_2D]=Re(i.TEXTURE_2D,i.TEXTURE_2D,1),Oe[i.TEXTURE_CUBE_MAP]=Re(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Oe[i.TEXTURE_2D_ARRAY]=Re(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Oe[i.TEXTURE_3D]=Re(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Me(i.DEPTH_TEST),o.setFunc(kr),Pt(!1),ae(Zu),Me(i.CULL_FACE),Dt(cr);function Me(I){u[I]!==!0&&(i.enable(I),u[I]=!0)}function De(I){u[I]!==!1&&(i.disable(I),u[I]=!1)}function St(I,X){return I===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===X&&h[i.READ_FRAMEBUFFER]===X?!1:(i.bindFramebuffer(i.FRAMEBUFFER,X),h[i.DRAW_FRAMEBUFFER]=X,h[i.READ_FRAMEBUFFER]=X,!0):h[I]===X?!1:(i.bindFramebuffer(I,X),h[I]=X,!0)}function Fe(I){return I===i.FRAMEBUFFER&&(I=i.DRAW_FRAMEBUFFER),h[I]||null}function lt(I,X){let Q=m,ne=!1;if(I){Q=d.get(X),Q===void 0&&(Q=[],d.set(X,Q));let ee=I.textures;if(Q.length!==ee.length||Q[0]!==i.COLOR_ATTACHMENT0){for(let ce=0,k=ee.length;ce<k;ce++)Q[ce]=i.COLOR_ATTACHMENT0+ce;Q.length=ee.length,ne=!0}}else Q[0]!==i.BACK&&(Q[0]=i.BACK,ne=!0);ne&&i.drawBuffers(Q)}function ut(I){return v!==I?(i.useProgram(I),v=I,!0):!1}let rt={[ur]:i.FUNC_ADD,[Gd]:i.FUNC_SUBTRACT,[Vd]:i.FUNC_REVERSE_SUBTRACT};rt[Wd]=i.MIN,rt[Xd]=i.MAX;let Nt={[qd]:i.ZERO,[ao]:i.ONE,[Yd]:i.SRC_COLOR,[$u]:i.SRC_ALPHA,[Qd]:i.SRC_ALPHA_SATURATE,[$d]:i.DST_COLOR,[Kd]:i.DST_ALPHA,[Zd]:i.ONE_MINUS_SRC_COLOR,[hr]:i.ONE_MINUS_SRC_ALPHA,[jd]:i.ONE_MINUS_DST_COLOR,[Jd]:i.ONE_MINUS_DST_ALPHA,[ep]:i.CONSTANT_COLOR,[tp]:i.ONE_MINUS_CONSTANT_COLOR,[np]:i.CONSTANT_ALPHA,[ip]:i.ONE_MINUS_CONSTANT_ALPHA};function Dt(I,X,Q,ne,ee,ce,k,G,ie,he){if(I===cr){g===!0&&(De(i.BLEND),g=!1);return}if(g===!1&&(Me(i.BLEND),g=!0),I!==oo){if(I!==x||he!==R){if((y!==ur||A!==ur)&&(i.blendEquation(i.FUNC_ADD),y=ur,A=ur),he)switch(I){case ro:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case zi:i.blendFunc(i.ONE,i.ONE);break;case Ku:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ju:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Je("WebGLState: Invalid blending: ",I);break}else switch(I){case ro:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case zi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ku:Je("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ju:Je("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Je("WebGLState: Invalid blending: ",I);break}w=null,S=null,M=null,p=null,_.set(0,0,0),C=0,x=I,R=he}return}ee=ee||X,ce=ce||Q,k=k||ne,(X!==y||ee!==A)&&(i.blendEquationSeparate(rt[X],rt[ee]),y=X,A=ee),(Q!==w||ne!==S||ce!==M||k!==p)&&(i.blendFuncSeparate(Nt[Q],Nt[ne],Nt[ce],Nt[k]),w=Q,S=ne,M=ce,p=k),(G.equals(_)===!1||ie!==C)&&(i.blendColor(G.r,G.g,G.b,ie),_.copy(G),C=ie),x=I,R=!1}function cn(I,X){I.side===Lt?De(i.CULL_FACE):Me(i.CULL_FACE);let Q=I.side===Sn;X&&(Q=!Q),Pt(Q),I.blending===ro&&I.transparent===!1?Dt(cr):Dt(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),o.setFunc(I.depthFunc),o.setTest(I.depthTest),o.setMask(I.depthWrite),r.setMask(I.colorWrite);let ne=I.stencilWrite;a.setTest(ne),ne&&(a.setMask(I.stencilWriteMask),a.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),a.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),He(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?Me(i.SAMPLE_ALPHA_TO_COVERAGE):De(i.SAMPLE_ALPHA_TO_COVERAGE)}function Pt(I){L!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),L=I)}function ae(I){I!==zd?(Me(i.CULL_FACE),I!==O&&(I===Zu?i.cullFace(i.BACK):I===Hd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):De(i.CULL_FACE),O=I}function Se(I){I!==N&&(W&&i.lineWidth(I),N=I)}function He(I,X,Q){I?(Me(i.POLYGON_OFFSET_FILL),(B!==X||V!==Q)&&(B=X,V=Q,o.getReversed()&&(X=-X,Q=-Q),i.polygonOffset(X,Q))):De(i.POLYGON_OFFSET_FILL)}function ze(I){I?Me(i.SCISSOR_TEST):De(i.SCISSOR_TEST)}function et(I){I===void 0&&(I=i.TEXTURE0+H-1),re!==I&&(i.activeTexture(I),re=I)}function F(I,X,Q){Q===void 0&&(re===null?Q=i.TEXTURE0+H-1:Q=re);let ne=ve[Q];ne===void 0&&(ne={type:void 0,texture:void 0},ve[Q]=ne),(ne.type!==I||ne.texture!==X)&&(re!==Q&&(i.activeTexture(Q),re=Q),i.bindTexture(I,X||Oe[I]),ne.type=I,ne.texture=X)}function bt(){let I=ve[re];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function tt(){try{i.compressedTexImage2D(...arguments)}catch(I){Je("WebGLState:",I)}}function qe(){try{i.compressedTexImage3D(...arguments)}catch(I){Je("WebGLState:",I)}}function pe(){try{i.texSubImage2D(...arguments)}catch(I){Je("WebGLState:",I)}}function Mt(){try{i.texSubImage3D(...arguments)}catch(I){Je("WebGLState:",I)}}function Ce(){try{i.compressedTexSubImage2D(...arguments)}catch(I){Je("WebGLState:",I)}}function We(){try{i.compressedTexSubImage3D(...arguments)}catch(I){Je("WebGLState:",I)}}function P(){try{i.texStorage2D(...arguments)}catch(I){Je("WebGLState:",I)}}function E(){try{i.texStorage3D(...arguments)}catch(I){Je("WebGLState:",I)}}function q(){try{i.texImage2D(...arguments)}catch(I){Je("WebGLState:",I)}}function de(){try{i.texImage3D(...arguments)}catch(I){Je("WebGLState:",I)}}function le(I){return f[I]!==void 0?f[I]:i.getParameter(I)}function _e(I,X){f[I]!==X&&(i.pixelStorei(I,X),f[I]=X)}function Ee(I){te.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),te.copy(I))}function se(I){ye.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),ye.copy(I))}function oe(I,X){let Q=c.get(X);Q===void 0&&(Q=new WeakMap,c.set(X,Q));let ne=Q.get(I);ne===void 0&&(ne=i.getUniformBlockIndex(X,I.name),i.uniformBlockBinding(X,ne,ne),Q.set(I,ne))}function be(I,X,Q){let ee=c.get(X).get(I);l[ee]!==Q&&(i.bindBufferBase(i.UNIFORM_BUFFER,ee,Q),l[ee]=Q)}function j(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},f={},re=null,ve={},h={},l={},d=new WeakMap,m=[],v=null,g=!1,x=null,y=null,w=null,S=null,A=null,M=null,p=null,_=new Pe(0,0,0),C=0,R=!1,L=null,O=null,N=null,B=null,V=null,te.set(0,0,i.canvas.width,i.canvas.height),ye.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Me,disable:De,bindFramebuffer:St,getBoundFramebuffer:Fe,drawBuffers:lt,useProgram:ut,setBlending:Dt,setMaterial:cn,setFlipSided:Pt,setCullFace:ae,setLineWidth:Se,setPolygonOffset:He,setScissorTest:ze,activeTexture:et,bindTexture:F,unbindTexture:bt,compressedTexImage2D:tt,compressedTexImage3D:qe,texImage2D:q,texImage3D:de,pixelStorei:_e,getParameter:le,updateUBOMapping:oe,uniformBlockBinding:be,texStorage2D:P,texStorage3D:E,texSubImage2D:pe,texSubImage3D:Mt,compressedTexSubImage2D:Ce,compressedTexSubImage3D:We,scissor:Ee,viewport:se,reset:j}}function Py(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ae,u=new WeakMap,f=new Set,h,d=new WeakMap,m=new Set,v=new FinalizationRegistry(P=>m.delete(P)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(P,E){return g?new OffscreenCanvas(P,E):Wr("canvas")}function y(P,E,q){let de=1,le=We(P);if((le.width>q||le.height>q)&&(de=q/Math.max(le.width,le.height)),de<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let _e=Math.floor(de*le.width),Ee=Math.floor(de*le.height);h===void 0&&(h=x(_e,Ee));let se=E?x(_e,Ee):h;return se.width=_e,se.height=Ee,se.getContext("2d").drawImage(P,0,0,_e,Ee),Xe("WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+_e+"x"+Ee+")."),se}else return"data"in P&&Xe("WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+")."),P;return P}function w(P){return P.type===In&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function S(P){i.generateMipmap(P)}function A(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(P,E,q,de,le,_e=!1){if(P!==null){if(i[P]!==void 0)return i[P];Xe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Ee;de&&(Ee=e.get("EXT_texture_norm16"),Ee||Xe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let se=E;if(E===i.RED&&(q===i.FLOAT&&(se=i.R32F),q===i.HALF_FLOAT&&(se=i.R16F),q===i.UNSIGNED_BYTE&&(se=i.R8),q===i.UNSIGNED_SHORT&&Ee&&(se=Ee.R16_EXT),q===i.SHORT&&Ee&&(se=Ee.R16_SNORM_EXT)),E===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(se=i.R8UI),q===i.UNSIGNED_SHORT&&(se=i.R16UI),q===i.UNSIGNED_INT&&(se=i.R32UI),q===i.BYTE&&(se=i.R8I),q===i.SHORT&&(se=i.R16I),q===i.INT&&(se=i.R32I)),E===i.RG&&(q===i.FLOAT&&(se=i.RG32F),q===i.HALF_FLOAT&&(se=i.RG16F),q===i.UNSIGNED_BYTE&&(se=i.RG8),q===i.UNSIGNED_SHORT&&Ee&&(se=Ee.RG16_EXT),q===i.SHORT&&Ee&&(se=Ee.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(se=i.RG8UI),q===i.UNSIGNED_SHORT&&(se=i.RG16UI),q===i.UNSIGNED_INT&&(se=i.RG32UI),q===i.BYTE&&(se=i.RG8I),q===i.SHORT&&(se=i.RG16I),q===i.INT&&(se=i.RG32I)),E===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(se=i.RGB8UI),q===i.UNSIGNED_SHORT&&(se=i.RGB16UI),q===i.UNSIGNED_INT&&(se=i.RGB32UI),q===i.BYTE&&(se=i.RGB8I),q===i.SHORT&&(se=i.RGB16I),q===i.INT&&(se=i.RGB32I)),E===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(se=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(se=i.RGBA16UI),q===i.UNSIGNED_INT&&(se=i.RGBA32UI),q===i.BYTE&&(se=i.RGBA8I),q===i.SHORT&&(se=i.RGBA16I),q===i.INT&&(se=i.RGBA32I)),E===i.RGB&&(q===i.UNSIGNED_SHORT&&Ee&&(se=Ee.RGB16_EXT),q===i.SHORT&&Ee&&(se=Ee.RGB16_SNORM_EXT),q===i.UNSIGNED_INT_5_9_9_9_REV&&(se=i.RGB9_E5),q===i.UNSIGNED_INT_10F_11F_11F_REV&&(se=i.R11F_G11F_B10F)),E===i.RGBA){let oe=_e?Go:dt.getTransfer(le);q===i.FLOAT&&(se=i.RGBA32F),q===i.HALF_FLOAT&&(se=i.RGBA16F),q===i.UNSIGNED_BYTE&&(se=oe===Ct?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT&&Ee&&(se=Ee.RGBA16_EXT),q===i.SHORT&&Ee&&(se=Ee.RGBA16_SNORM_EXT),q===i.UNSIGNED_SHORT_4_4_4_4&&(se=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(se=i.RGB5_A1)}return(se===i.R16F||se===i.R32F||se===i.RG16F||se===i.RG32F||se===i.RGBA16F||se===i.RGBA32F)&&e.get("EXT_color_buffer_float"),se}function p(P,E){let q;return P?E===null||E===Ai||E===fr?q=i.DEPTH24_STENCIL8:E===In?q=i.DEPTH32F_STENCIL8:E===co&&(q=i.DEPTH24_STENCIL8,Xe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Ai||E===fr?q=i.DEPTH_COMPONENT24:E===In?q=i.DEPTH_COMPONENT32F:E===co&&(q=i.DEPTH_COMPONENT16),q}function _(P,E){return w(P)===!0||P.isFramebufferTexture&&P.minFilter!==Ht&&P.minFilter!==nn?Math.log2(Math.max(E.width,E.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?E.mipmaps.length:1}function C(P){let E=new WeakRef(P);n.get(P).__ref=E,m.add(E),v.register(P,E,E)}function R(P){let E=n.get(P).__ref;E!==void 0&&(m.delete(E),v.unregister(E))}function L(P){N(P.target)}function O(P){B(P.target)}function N(P){P.removeEventListener("dispose",L),R(P),H(P),P.isVideoTexture&&u.delete(P),P.isHTMLTexture&&f.delete(P)}function B(P){P.removeEventListener("dispose",O),R(P),J(P)}function V(){for(let P of m){let E=P.deref();E!==void 0&&(E.isRenderTarget===!0?B(E):N(E))}m.clear(),f.clear()}function H(P){let E=n.get(P);if(E.__webglInit===void 0)return;let q=P.source,de=d.get(q);if(de){let le=de[E.__cacheKey];le.usedTimes--,le.usedTimes===0&&W(P),Object.keys(de).length===0&&d.delete(q)}n.remove(P)}function W(P){let E=n.get(P);i.deleteTexture(E.__webglTexture);let q=P.source,de=d.get(q);delete de[E.__cacheKey],o.memory.textures--}function J(P){let E=n.get(P);E.__depthDisposeCallback&&E.__depthDisposeCallback();let q=P.depthTexture;if(q&&q.renderTarget===P&&N(q),P.isWebGLCubeRenderTarget)for(let le=0;le<6;le++){if(Array.isArray(E.__webglFramebuffer[le]))for(let _e=0;_e<E.__webglFramebuffer[le].length;_e++)i.deleteFramebuffer(E.__webglFramebuffer[le][_e]);else i.deleteFramebuffer(E.__webglFramebuffer[le]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[le])}else{if(Array.isArray(E.__webglFramebuffer))for(let le=0;le<E.__webglFramebuffer.length;le++)i.deleteFramebuffer(E.__webglFramebuffer[le]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let le=0;le<E.__webglColorRenderbuffer.length;le++)E.__webglColorRenderbuffer[le]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[le]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let de=P.textures;for(let le=0,_e=de.length;le<_e;le++){let Ee=n.get(de[le]);Ee.__webglTexture&&(i.deleteTexture(Ee.__webglTexture),o.memory.textures--),n.remove(de[le])}n.remove(P)}let Y=0;function re(){Y=0}function ve(){return Y}function ge(P){Y=P}function Ze(){let P=Y;return P>=s.maxTextures&&Xe("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),Y+=1,P}function te(P){let E=[];return E.push(P.wrapS),E.push(P.wrapT),E.push(P.wrapR||0),E.push(P.magFilter),E.push(P.minFilter),E.push(P.anisotropy),E.push(P.internalFormat),E.push(P.format),E.push(P.type),E.push(P.generateMipmaps),E.push(P.mipmapsAutoUpdate),E.push(P.premultiplyAlpha),E.push(P.flipY),E.push(P.unpackAlignment),E.push(P.colorSpace),E.join()}function ye(P,E){let q=n.get(P);if(P.isVideoTexture&&Mt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&q.__version!==P.version){let de=P.image;if(de===null)Xe("WebGLRenderer: Texture marked for update but no image data found.");else if(de.complete===!1)Xe("WebGLRenderer: Texture marked for update but image is incomplete");else{Dt(q,P,E);return}}else P.isExternalTexture&&(q.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+E)}function Re(P,E){let q=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&q.__version!==P.version){Dt(q,P,E);return}else P.isExternalTexture&&(q.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+E)}function Oe(P,E){let q=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&q.__version!==P.version){Dt(q,P,E);return}t.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+E)}function Me(P,E){let q=n.get(P);if(P.version>0&&q.__version!==P.version){cn(q,P,E);return}t.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+E)}let De={[ui]:i.REPEAT,[ai]:i.CLAMP_TO_EDGE,[Gr]:i.MIRRORED_REPEAT},St={[Ht]:i.NEAREST,[lo]:i.NEAREST_MIPMAP_NEAREST,[la]:i.NEAREST_MIPMAP_LINEAR,[nn]:i.LINEAR,[Yl]:i.LINEAR_MIPMAP_NEAREST,[Hi]:i.LINEAR_MIPMAP_LINEAR},Fe={[hp]:i.NEVER,[mh]:i.ALWAYS,[fp]:i.LESS,[dh]:i.LEQUAL,[dp]:i.EQUAL,[ph]:i.GEQUAL,[pp]:i.GREATER,[mp]:i.NOTEQUAL};function lt(P,E){let q=E.magFilter,de=E.minFilter;if(E.type===In&&E.format!==Di&&E.format!==ki&&e.has("OES_texture_float_linear")===!1&&((q!==Ht||de!==Ht&&de!==lo)&&ci("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),q=Ht,de=de!==Ht&&de!==nn&&E.mipmaps.length>0?lo:Ht),i.texParameteri(P,i.TEXTURE_WRAP_S,De[E.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,De[E.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,De[E.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,St[q]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,St[de]),E.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,Fe[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Ht||E.minFilter!==la&&E.minFilter!==Hi||E.type===In&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let le=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,le.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function ut(P,E){let q=!1;P.__webglInit===void 0&&(P.__webglInit=!0,E.addEventListener("dispose",L),C(E));let de=E.source,le=d.get(de);le===void 0&&(le={},d.set(de,le));let _e=te(E);if(_e!==P.__cacheKey){le[_e]===void 0&&(le[_e]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,q=!0),le[_e].usedTimes++;let Ee=le[P.__cacheKey];Ee!==void 0&&(le[P.__cacheKey].usedTimes--,Ee.usedTimes===0&&W(E)),P.__cacheKey=_e,P.__webglTexture=le[_e].texture}return q}function rt(P,E,q){return Math.floor(Math.floor(P/q)/E)}function Nt(P,E,q,de){let _e=P.updateRanges;if(_e.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,q,de,E.data);else{_e.sort((j,I)=>j.start-I.start);let Ee=0;for(let j=1;j<_e.length;j++){let I=_e[Ee],X=_e[j],Q=I.start+I.count,ne=rt(X.start,E.width,4),ee=rt(I.start,E.width,4);X.start<=Q+1&&ne===ee&&rt(X.start+X.count-1,E.width,4)===ne?I.count=Math.max(I.count,X.start+X.count-I.start):(++Ee,_e[Ee]=X)}_e.length=Ee+1;let se=t.getParameter(i.UNPACK_ROW_LENGTH),oe=t.getParameter(i.UNPACK_SKIP_PIXELS),be=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let j=0,I=_e.length;j<I;j++){let X=_e[j],Q=Math.floor(X.start/4),ne=Math.ceil(X.count/4),ee=Q%E.width,ce=Math.floor(Q/E.width),k=ne,G=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ee),t.pixelStorei(i.UNPACK_SKIP_ROWS,ce),t.texSubImage2D(i.TEXTURE_2D,0,ee,ce,k,G,q,de,E.data)}P.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,se),t.pixelStorei(i.UNPACK_SKIP_PIXELS,oe),t.pixelStorei(i.UNPACK_SKIP_ROWS,be)}}function Dt(P,E,q){let de=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(de=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(de=i.TEXTURE_3D);let le=ut(P,E),_e=E.source;t.bindTexture(de,P.__webglTexture,i.TEXTURE0+q);let Ee=n.get(_e);if(_e.version!==Ee.__version||le===!0){if(t.activeTexture(i.TEXTURE0+q),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let G=dt.getPrimaries(dt.workingColorSpace),ie=E.colorSpace===hs?null:dt.getPrimaries(E.colorSpace),he=E.colorSpace===hs||G===ie?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,he)}t.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let oe=y(E.image,!1,s.maxTextureSize);oe=Ce(E,oe);let be=r.convert(E.format,E.colorSpace),j=r.convert(E.type),I=M(E.internalFormat,be,j,E.normalized,E.colorSpace,E.isVideoTexture);lt(de,E);let X,Q=E.mipmaps,ne=E.isVideoTexture!==!0,ee=Ee.__version===void 0||le===!0,ce=_e.dataReady,k=_(E,oe);if(E.isDepthTexture)I=p(E.format===ki,E.type),ee&&(ne?t.texStorage2D(i.TEXTURE_2D,1,I,oe.width,oe.height):t.texImage2D(i.TEXTURE_2D,0,I,oe.width,oe.height,0,be,j,null));else if(E.isDataTexture)if(Q.length>0){ne&&ee&&t.texStorage2D(i.TEXTURE_2D,k,I,Q[0].width,Q[0].height);for(let G=0,ie=Q.length;G<ie;G++)X=Q[G],ne?ce&&t.texSubImage2D(i.TEXTURE_2D,G,0,0,X.width,X.height,be,j,X.data):t.texImage2D(i.TEXTURE_2D,G,I,X.width,X.height,0,be,j,X.data);E.generateMipmaps=!1}else ne?(ee&&t.texStorage2D(i.TEXTURE_2D,k,I,oe.width,oe.height),ce&&Nt(E,oe,be,j)):t.texImage2D(i.TEXTURE_2D,0,I,oe.width,oe.height,0,be,j,oe.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){ne&&ee&&t.texStorage3D(i.TEXTURE_2D_ARRAY,k,I,Q[0].width,Q[0].height,oe.depth);for(let G=0,ie=Q.length;G<ie;G++)if(X=Q[G],E.format!==gi)if(be!==null)if(ne){if(ce)if(E.layerUpdates.size>0){let he=Th(X.width,X.height,E.format,E.type);for(let ue of E.layerUpdates){let Ue=X.data.subarray(ue*he/X.data.BYTES_PER_ELEMENT,(ue+1)*he/X.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,G,0,0,ue,X.width,X.height,1,be,Ue)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,G,0,0,0,X.width,X.height,oe.depth,be,X.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,G,I,X.width,X.height,oe.depth,0,X.data,0,0);else Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ne?ce&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,G,0,0,0,X.width,X.height,oe.depth,be,j,X.data):t.texImage3D(i.TEXTURE_2D_ARRAY,G,I,X.width,X.height,oe.depth,0,be,j,X.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{ne&&ee&&t.texStorage2D(i.TEXTURE_2D,k,I,Q[0].width,Q[0].height);for(let G=0,ie=Q.length;G<ie;G++)X=Q[G],E.format!==gi?be!==null?ne?ce&&t.compressedTexSubImage2D(i.TEXTURE_2D,G,0,0,X.width,X.height,be,X.data):t.compressedTexImage2D(i.TEXTURE_2D,G,I,X.width,X.height,0,X.data):Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ne?ce&&t.texSubImage2D(i.TEXTURE_2D,G,0,0,X.width,X.height,be,j,X.data):t.texImage2D(i.TEXTURE_2D,G,I,X.width,X.height,0,be,j,X.data)}else if(E.isDataArrayTexture)if(ne){if(ee&&t.texStorage3D(i.TEXTURE_2D_ARRAY,k,I,oe.width,oe.height,oe.depth),ce)if(E.layerUpdates.size>0){let G=Th(oe.width,oe.height,E.format,E.type);for(let ie of E.layerUpdates){let he=oe.data.subarray(ie*G/oe.data.BYTES_PER_ELEMENT,(ie+1)*G/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ie,oe.width,oe.height,1,be,j,he)}E.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,be,j,oe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,I,oe.width,oe.height,oe.depth,0,be,j,oe.data);else if(E.isData3DTexture)ne?(ee&&t.texStorage3D(i.TEXTURE_3D,k,I,oe.width,oe.height,oe.depth),ce&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,be,j,oe.data)):t.texImage3D(i.TEXTURE_3D,0,I,oe.width,oe.height,oe.depth,0,be,j,oe.data);else if(E.isFramebufferTexture){if(ee)if(ne)t.texStorage2D(i.TEXTURE_2D,k,I,oe.width,oe.height);else{let G=oe.width,ie=oe.height;for(let he=0;he<k;he++)t.texImage2D(i.TEXTURE_2D,he,I,G,ie,0,be,j,null),G>>=1,ie>>=1}}else if(E.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let G=i.canvas;if(G.getAttribute("content")!=="drawable"&&G.setAttribute("content","drawable"),oe.hasAttribute("drawable")||oe.setAttribute("drawable",""),oe.parentNode!==G){G.appendChild(oe),f.add(E),G.onpaint=Ue=>{let ot=Ue.changedElements;for(let Ut of f)ot.includes(Ut.image)&&(Ut.needsUpdate=!0)},G.requestPaint();return}let ie;try{ie=G.getElementImageDefaultSize(oe)}catch(Ue){if(Ue.name!=="InvalidStateError")throw Ue;G.requestPaint();return}let he=Math.ceil(ie.width),ue=Math.ceil(ie.height);if(he===0||ue===0)return;(ee||P.__width!==he||P.__height!==ue)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,he,ue,0,i.RGBA,i.UNSIGNED_BYTE,null),P.__width=he,P.__height=ue),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,oe,{width:he,height:ue}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Q.length>0){if(ne&&ee){let G=We(Q[0]);t.texStorage2D(i.TEXTURE_2D,k,I,G.width,G.height)}for(let G=0,ie=Q.length;G<ie;G++)X=Q[G],ne?ce&&t.texSubImage2D(i.TEXTURE_2D,G,0,0,be,j,X):t.texImage2D(i.TEXTURE_2D,G,I,be,j,X);E.generateMipmaps=!1}else if(ne){if(ee){let G=We(oe);t.texStorage2D(i.TEXTURE_2D,k,I,G.width,G.height)}ce&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,be,j,oe)}else t.texImage2D(i.TEXTURE_2D,0,I,be,j,oe);w(E)&&E.mipmapsAutoUpdate===!0&&S(de),Ee.__version=_e.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function cn(P,E,q){if(E.image.length!==6)return;let de=ut(P,E),le=E.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+q);let _e=n.get(le);if(le.version!==_e.__version||de===!0){t.activeTexture(i.TEXTURE0+q);let Ee=dt.getPrimaries(dt.workingColorSpace),se=E.colorSpace===hs?null:dt.getPrimaries(E.colorSpace),oe=E.colorSpace===hs||Ee===se?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe);let be=E.isCompressedTexture||E.image[0].isCompressedTexture,j=E.image[0]&&E.image[0].isDataTexture,I=[];for(let ue=0;ue<6;ue++)!be&&!j?I[ue]=y(E.image[ue],!0,s.maxCubemapSize):I[ue]=j?E.image[ue].image:E.image[ue],I[ue]=Ce(E,I[ue]);let X=I[0],Q=r.convert(E.format,E.colorSpace),ne=r.convert(E.type),ee=M(E.internalFormat,Q,ne,E.normalized,E.colorSpace),ce=E.isVideoTexture!==!0,k=_e.__version===void 0||de===!0,G=le.dataReady,ie=_(E,X);lt(i.TEXTURE_CUBE_MAP,E);let he;if(E.isDepthTexture){if(ee=p(E.format===ki,E.type),k)if(ce)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ee,X.width,X.height);else for(let ue=0;ue<6;ue++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,ee,X.width,X.height,0,Q,ne,null)}else if(be){ce&&k&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ie,ee,X.width,X.height);for(let ue=0;ue<6;ue++){he=I[ue].mipmaps;for(let Ue=0;Ue<he.length;Ue++){let ot=he[Ue];E.format!==gi?Q!==null?ce?G&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ue,0,0,ot.width,ot.height,Q,ot.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ue,ee,ot.width,ot.height,0,ot.data):Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ce?G&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ue,0,0,ot.width,ot.height,Q,ne,ot.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ue,ee,ot.width,ot.height,0,Q,ne,ot.data)}}}else{if(he=E.mipmaps,ce&&k){he.length>0&&ie++;let ue=We(I[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ie,ee,ue.width,ue.height)}for(let ue=0;ue<6;ue++)if(j){ce?G&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,I[ue].width,I[ue].height,Q,ne,I[ue].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,ee,I[ue].width,I[ue].height,0,Q,ne,I[ue].data);for(let Ue=0;Ue<he.length;Ue++){let Ut=he[Ue].image[ue].image;ce?G&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ue+1,0,0,Ut.width,Ut.height,Q,ne,Ut.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ue+1,ee,Ut.width,Ut.height,0,Q,ne,Ut.data)}}else{ce?G&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,Q,ne,I[ue]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,ee,Q,ne,I[ue]);for(let Ue=0;Ue<he.length;Ue++){let ot=he[Ue];ce?G&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ue+1,0,0,Q,ne,ot.image[ue]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ue+1,ee,Q,ne,ot.image[ue])}}}w(E)&&E.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),_e.__version=le.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function Pt(P,E,q,de,le,_e){let Ee=r.convert(q.format,q.colorSpace),se=r.convert(q.type),oe=M(q.internalFormat,Ee,se,q.normalized,q.colorSpace),be=n.get(E),j=n.get(q);if(j.__renderTarget=E,!be.__hasExternalTextures){let I=Math.max(1,E.width>>_e),X=Math.max(1,E.height>>_e);le===i.TEXTURE_3D||le===i.TEXTURE_2D_ARRAY?t.texImage3D(le,_e,oe,I,X,E.depth,0,Ee,se,null):t.texImage2D(le,_e,oe,I,X,0,Ee,se,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),pe(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,de,le,j.__webglTexture,0,qe(E)):(le===i.TEXTURE_2D||le>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,de,le,j.__webglTexture,_e),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ae(P,E,q){if(i.bindRenderbuffer(i.RENDERBUFFER,P),E.depthBuffer){let de=E.depthTexture,le=de&&de.isDepthTexture?de.type:null,_e=p(E.stencilBuffer,le),Ee=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;pe(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,qe(E),_e,E.width,E.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,qe(E),_e,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,_e,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ee,i.RENDERBUFFER,P)}else{let de=E.textures;for(let le=0;le<de.length;le++){let _e=de[le],Ee=r.convert(_e.format,_e.colorSpace),se=r.convert(_e.type),oe=M(_e.internalFormat,Ee,se,_e.normalized,_e.colorSpace);pe(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,qe(E),oe,E.width,E.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,qe(E),oe,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,oe,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Se(P,E,q){let de=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let le=n.get(E.depthTexture);le.__renderTarget=E;let _e=de?E.depthTexture.image[0]:E.depthTexture.image;(!le.__webglTexture||_e.width!==E.width||_e.height!==E.height)&&(_e.width=E.width,_e.height=E.height,E.depthTexture.needsUpdate=!0),de?Me(E.depthTexture,0):ye(E.depthTexture,0);let Ee=le.__webglTexture,se=qe(E),oe=de?i.TEXTURE_CUBE_MAP_POSITIVE_X+q:i.TEXTURE_2D,be=E.depthTexture.format===ki?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===Di)pe(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,be,oe,Ee,0,se):i.framebufferTexture2D(i.FRAMEBUFFER,be,oe,Ee,0);else if(E.depthTexture.format===ki)pe(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,be,oe,Ee,0,se):i.framebufferTexture2D(i.FRAMEBUFFER,be,oe,Ee,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function He(P){let E=n.get(P),q=P.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==P.depthTexture){let de=P.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),de){let le=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,de.removeEventListener("dispose",le)};de.addEventListener("dispose",le),E.__depthDisposeCallback=le}E.__boundDepthTexture=de}if(P.depthTexture&&!E.__autoAllocateDepthBuffer)if(q)for(let de=0;de<6;de++)Se(E.__webglFramebuffer[de],P,de);else P.texture.mipmaps.length>0?Se(E.__webglFramebuffer[0],P,0):Se(E.__webglFramebuffer,P,0);else if(q){E.__webglDepthbuffer=[];for(let de=0;de<6;de++)if(t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[de]),E.__webglDepthbuffer[de]===void 0)E.__webglDepthbuffer[de]=i.createRenderbuffer(),ae(E.__webglDepthbuffer[de],P,!1);else{let le=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=E.__webglDepthbuffer[de];i.bindRenderbuffer(i.RENDERBUFFER,_e),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,_e)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),ae(E.__webglDepthbuffer,P,!1);else{let le=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,_e),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,_e)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ze(P,E,q){let de=n.get(P);E!==void 0&&Pt(de.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&He(P)}function et(P){let E=P.texture,q=n.get(P),de=n.get(E);P.addEventListener("dispose",O),C(P);let le=P.textures,_e=P.isWebGLCubeRenderTarget===!0,Ee=le.length>1;if(Ee||(de.__webglTexture===void 0&&(de.__webglTexture=i.createTexture()),de.__version=E.version,o.memory.textures++),_e){q.__webglFramebuffer=[];for(let se=0;se<6;se++)if(E.mipmaps.length>0){q.__webglFramebuffer[se]=[];for(let oe=0;oe<E.mipmaps.length;oe++)q.__webglFramebuffer[se][oe]=i.createFramebuffer()}else q.__webglFramebuffer[se]=i.createFramebuffer()}else{if(E.mipmaps.length>0){q.__webglFramebuffer=[];for(let se=0;se<E.mipmaps.length;se++)q.__webglFramebuffer[se]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(Ee)for(let se=0,oe=le.length;se<oe;se++){let be=n.get(le[se]);be.__webglTexture===void 0&&(be.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&pe(P)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let se=0;se<le.length;se++){let oe=le[se];q.__webglColorRenderbuffer[se]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[se]);let be=r.convert(oe.format,oe.colorSpace),j=r.convert(oe.type),I=M(oe.internalFormat,be,j,oe.normalized,oe.colorSpace,P.isXRRenderTarget===!0),X=qe(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,X,I,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+se,i.RENDERBUFFER,q.__webglColorRenderbuffer[se])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),ae(q.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(_e){t.bindTexture(i.TEXTURE_CUBE_MAP,de.__webglTexture),lt(i.TEXTURE_CUBE_MAP,E);for(let se=0;se<6;se++)if(E.mipmaps.length>0)for(let oe=0;oe<E.mipmaps.length;oe++)Pt(q.__webglFramebuffer[se][oe],P,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+se,oe);else Pt(q.__webglFramebuffer[se],P,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0);w(E)?S(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(Ee){for(let se=0,oe=le.length;se<oe;se++){let be=le[se],j=n.get(be),I=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(I=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(I,j.__webglTexture),lt(I,be),Pt(q.__webglFramebuffer,P,be,i.COLOR_ATTACHMENT0+se,I,0),w(be)&&S(I)}t.unbindTexture()}else{let se=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(se=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(se,de.__webglTexture),lt(se,E),E.mipmaps.length>0)for(let oe=0;oe<E.mipmaps.length;oe++)Pt(q.__webglFramebuffer[oe],P,E,i.COLOR_ATTACHMENT0,se,oe);else Pt(q.__webglFramebuffer,P,E,i.COLOR_ATTACHMENT0,se,0);w(E)?S(se):E.mipmaps.length>0&&i.texParameteri(se,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&He(P)}function F(P){let E=P.textures;for(let q=0,de=E.length;q<de;q++){let le=E[q];if(w(le)&&le.mipmapsAutoUpdate===!0){let _e=A(P),Ee=n.get(le).__webglTexture;t.bindTexture(_e,Ee),S(_e),t.unbindTexture()}}}let bt=[];function tt(P){if(P.samples>0){if(pe(P)===!1){let E=P.textures,q=P.width,de=P.height,le=i.COLOR_BUFFER_BIT,_e=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ee=n.get(P),se=E.length>1;if(se)for(let be=0;be<E.length;be++)t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let be=0;be<E.length;be++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(le|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(le|=i.STENCIL_BUFFER_BIT)),se){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ee.__webglColorRenderbuffer[be]);let j=n.get(E[be]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,j,0)}i.blitFramebuffer(0,0,q,de,0,0,q,de,le,i.NEAREST),l===!0&&(bt.length=0,bt.push(i.COLOR_ATTACHMENT0+be),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&bt.push(_e),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,bt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),se)for(let be=0;be<E.length;be++){t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,Ee.__webglColorRenderbuffer[be]);let j=n.get(E[be]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,j,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let E=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function qe(P){return Math.min(s.maxSamples,P.samples)}function pe(P){let E=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Mt(P){let E=o.render.frame;u.get(P)!==E&&(u.set(P,E),P.update())}function Ce(P,E){let q=P.colorSpace,de=P.format,le=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||q!==Un&&q!==hs&&(dt.getTransfer(q)===Ct?(de!==gi||le!==qn)&&Xe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Je("WebGLTextures: Unsupported texture color space:",q)),E}function We(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=Ze,this.resetTextureUnits=re,this.getTextureUnits=ve,this.setTextureUnits=ge,this.setTexture2D=ye,this.setTexture2DArray=Re,this.setTexture3D=Oe,this.setTextureCube=Me,this.rebindTextures=ze,this.setupRenderTarget=et,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=tt,this.setupDepthRenderbuffer=He,this.setupFrameBufferTexture=Pt,this.useMultisampledRTT=pe,this.dispose=V}function Ly(i,e){function t(n,s=hs){let r,o=dt.getTransfer(s);if(n===qn)return i.UNSIGNED_BYTE;if(n===Kl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Jl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===lh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ch)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===oh)return i.BYTE;if(n===ah)return i.SHORT;if(n===co)return i.UNSIGNED_SHORT;if(n===Zl)return i.INT;if(n===Ai)return i.UNSIGNED_INT;if(n===In)return i.FLOAT;if(n===On)return i.HALF_FLOAT;if(n===uh)return i.ALPHA;if(n===hh)return i.RGB;if(n===gi)return i.RGBA;if(n===Di)return i.DEPTH_COMPONENT;if(n===ki)return i.DEPTH_STENCIL;if(n===uo)return i.RED;if(n===$l)return i.RED_INTEGER;if(n===Ps)return i.RG;if(n===jl)return i.RG_INTEGER;if(n===Ql)return i.RGBA_INTEGER;if(n===ca||n===ua||n===ha||n===fa)if(o===Ct)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ca)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ca)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ua)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ha)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===fa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ec||n===tc||n===nc||n===ic)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ec)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===tc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===nc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ic)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===sc||n===rc||n===oc||n===ac||n===lc||n===da||n===cc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===sc||n===rc)return o===Ct?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===oc)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ac)return r.COMPRESSED_R11_EAC;if(n===lc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===da)return r.COMPRESSED_RG11_EAC;if(n===cc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===uc||n===hc||n===fc||n===dc||n===pc||n===mc||n===gc||n===xc||n===vc||n===_c||n===yc||n===Mc||n===Sc||n===bc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===uc)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===hc)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===fc)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===dc)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===pc)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===mc)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===gc)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===xc)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===vc)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===_c)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===yc)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Mc)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Sc)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===bc)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ec||n===Tc||n===wc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ec)return o===Ct?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Tc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===wc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ac||n===Rc||n===pa||n===Cc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ac)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Rc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===pa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Cc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===fr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Ny=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Dy=`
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

}`,Hh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new jo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Yt({vertexShader:Ny,fragmentShader:Dy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new gt(new Mn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},kh=class extends Ui{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,f=null,h=null,d=null,m=null,v=typeof XRWebGLBinding<"u",g=new Hh,x={},y=t.getContextAttributes(),w=null,S=null,A=[],M=[],p=new Ae,_=null,C=null,R=new an;R.viewport=new ct;let L=new an;L.viewport=new ct;let O=[R,L],N=new Wl,B=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(te){let ye=A[te];return ye===void 0&&(ye=new Zr,A[te]=ye),ye.getTargetRaySpace()},this.getControllerGrip=function(te){let ye=A[te];return ye===void 0&&(ye=new Zr,A[te]=ye),ye.getGripSpace()},this.getHand=function(te){let ye=A[te];return ye===void 0&&(ye=new Zr,A[te]=ye),ye.getHandSpace()};function H(te){let ye=M.indexOf(te.inputSource);if(ye===-1)return;let Re=A[ye];Re!==void 0&&(Re.update(te.inputSource,te.frame,c||o),Re.dispatchEvent({type:te.type,data:te.inputSource}))}function W(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",J);for(let te=0;te<A.length;te++){let ye=M[te];ye!==null&&(M[te]=null,A[te].disconnect(ye))}B=null,V=null,g.reset();for(let te in x)delete x[te];if(e.setRenderTarget(w),d=null,h=null,f=null,s=null,S=null,Ze.stop(),n.isPresenting=!1,e.setPixelRatio(_),e.setSize(p.width,p.height,!1),C!==null){let te=C.camera;te.fov=C.fov,te.zoom=C.zoom,te.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(te){r=te,n.isPresenting===!0&&Xe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(te){a=te,n.isPresenting===!0&&Xe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(te){c=te},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(te){if(s=te,s!==null){if(w=e.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",W),s.addEventListener("inputsourceschange",J),y.xrCompatible!==!0&&await t.makeXRCompatible(),_=e.getPixelRatio(),e.getSize(p),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Re=null,Oe=null,Me=null;y.depth&&(Me=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Re=y.stencil?ki:Di,Oe=y.stencil?fr:Ai);let De={colorFormat:t.RGBA8,depthFormat:Me,scaleFactor:r};f=this.getBinding(),h=f.createProjectionLayer(De),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),S=new yn(h.textureWidth,h.textureHeight,{format:gi,type:qn,depthTexture:new is(h.textureWidth,h.textureHeight,Oe,void 0,void 0,void 0,void 0,void 0,void 0,Re),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let Re={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,Re),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),S=new yn(d.framebufferWidth,d.framebufferHeight,{format:gi,type:qn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Ze.setContext(s),Ze.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function J(te){for(let ye=0;ye<te.removed.length;ye++){let Re=te.removed[ye],Oe=M.indexOf(Re);Oe>=0&&(M[Oe]=null,A[Oe].disconnect(Re))}for(let ye=0;ye<te.added.length;ye++){let Re=te.added[ye],Oe=M.indexOf(Re);if(Oe===-1){for(let De=0;De<A.length;De++)if(De>=M.length){M.push(Re),Oe=De;break}else if(M[De]===null){M[De]=Re,Oe=De;break}if(Oe===-1)break}let Me=A[Oe];Me&&Me.connect(Re)}}function Y(te,ye){ye===null?te.matrixWorld.copy(te.matrix):te.matrixWorld.multiplyMatrices(ye.matrixWorld,te.matrix),te.matrixWorldInverse.copy(te.matrixWorld).invert()}this.updateCamera=function(te){if(s===null)return;let ye=te.near,Re=te.far;g.texture!==null&&(g.depthNear>0&&(ye=g.depthNear),g.depthFar>0&&(Re=g.depthFar)),N.near=L.near=R.near=ye,N.far=L.far=R.far=Re,(B!==N.near||V!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),B=N.near,V=N.far),N.layers.mask=te.layers.mask|6,R.layers.mask=N.layers.mask&-5,L.layers.mask=N.layers.mask&-3;let Oe=te.parent,Me=N.cameras;Y(N,Oe);for(let De=0;De<Me.length;De++)Y(Me[De],Oe);N.projectionMatrix.copy(R.projectionMatrix),N.projectionMatrixInverse.copy(R.projectionMatrixInverse),C===null&&te.isPerspectiveCamera&&(C={camera:te,fov:te.fov,zoom:te.zoom}),re(te,N,Oe)};function re(te,ye,Re){Re===null?te.matrix.copy(ye.matrixWorld):(te.matrix.copy(Re.matrixWorld),te.matrix.invert(),te.matrix.multiply(ye.matrixWorld)),te.matrix.decompose(te.position,te.quaternion,te.scale),te.updateMatrixWorld(!0),te.projectionMatrix.copy(ye.projectionMatrix),te.projectionMatrixInverse.copy(ye.projectionMatrixInverse),te.isPerspectiveCamera&&(te.fov=Ys*2*Math.atan(1/te.projectionMatrix.elements[5]),te.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(h===null&&d===null))return l},this.setFoveation=function(te){l=te,h!==null&&(h.fixedFoveation=te),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=te)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(N)},this.getCameraTexture=function(te){return x[te]};let ve=null;function ge(te,ye){if(u=ye.getViewerPose(c||o),m=ye,u!==null){let Re=u.views;d!==null&&(e.setRenderTargetFramebuffer(S,d.framebuffer),e.setRenderTarget(S));let Oe=!1;Re.length!==N.cameras.length&&(N.cameras.length=0,Oe=!0);for(let Fe=0;Fe<Re.length;Fe++){let lt=Re[Fe],ut=null;if(d!==null)ut=d.getViewport(lt);else{let Nt=f.getViewSubImage(h,lt);ut=Nt.viewport,Fe===0&&(e.setRenderTargetTextures(S,Nt.colorTexture,Nt.depthStencilTexture),e.setRenderTarget(S))}let rt=O[Fe];rt===void 0&&(rt=new an,rt.layers.enable(Fe),rt.viewport=new ct,O[Fe]=rt),rt.matrix.fromArray(lt.transform.matrix),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale),rt.projectionMatrix.fromArray(lt.projectionMatrix),rt.projectionMatrixInverse.copy(rt.projectionMatrix).invert(),rt.viewport.set(ut.x,ut.y,ut.width,ut.height),Fe===0&&(N.matrix.copy(rt.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Oe===!0&&N.cameras.push(rt)}let Me=s.enabledFeatures;if(Me&&Me.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){f=n.getBinding();let Fe=f.getDepthInformation(Re[0]);Fe&&Fe.isValid&&Fe.texture&&g.init(Fe,s.renderState)}if(Me&&Me.includes("camera-access")&&v){e.state.unbindTexture(),f=n.getBinding();for(let Fe=0;Fe<Re.length;Fe++){let lt=Re[Fe].camera;if(lt){let ut=x[lt];ut||(ut=new jo,x[lt]=ut);let rt=f.getCameraImage(lt);ut.sourceTexture=rt}}}}for(let Re=0;Re<A.length;Re++){let Oe=M[Re],Me=A[Re];Oe!==null&&Me!==void 0&&Me.update(Oe,ye,c||o)}ve&&ve(te,ye),ye.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ye}),m=null}let Ze=new qp;Ze.setAnimationLoop(ge),this.setAnimationLoop=function(te){ve=te},this.dispose=function(){}}},Uy=new Ke,nm=new nt;nm.set(-1,0,0,0,1,0,0,0,1);function Fy(i,e){function t(g,x){g.matrixAutoUpdate===!0&&g.updateMatrix(),x.value.copy(g.matrix)}function n(g,x){x.color.getRGB(g.fogColor.value,Sh(i)),x.isFog?(g.fogNear.value=x.near,g.fogFar.value=x.far):x.isFogExp2&&(g.fogDensity.value=x.density)}function s(g,x,y,w,S){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(g,x):x.isMeshLambertMaterial?(r(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(g,x),f(g,x)):x.isMeshPhongMaterial?(r(g,x),u(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(g,x),h(g,x),x.isMeshPhysicalMaterial&&d(g,x,S)):x.isMeshMatcapMaterial?(r(g,x),m(g,x)):x.isMeshDepthMaterial?r(g,x):x.isMeshDistanceMaterial?(r(g,x),v(g,x)):x.isMeshNormalMaterial?r(g,x):x.isLineBasicMaterial?(o(g,x),x.isLineDashedMaterial&&a(g,x)):x.isPointsMaterial?l(g,x,y,w):x.isSpriteMaterial?c(g,x):x.isShadowMaterial?(g.color.value.copy(x.color),g.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(g,x){g.opacity.value=x.opacity,x.color&&g.diffuse.value.copy(x.color),x.emissive&&g.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(g.map.value=x.map,t(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,t(x.alphaMap,g.alphaMapTransform)),x.bumpMap&&(g.bumpMap.value=x.bumpMap,t(x.bumpMap,g.bumpMapTransform),g.bumpScale.value=x.bumpScale,x.side===Sn&&(g.bumpScale.value*=-1)),x.normalMap&&(g.normalMap.value=x.normalMap,t(x.normalMap,g.normalMapTransform),g.normalScale.value.copy(x.normalScale),x.side===Sn&&g.normalScale.value.negate()),x.displacementMap&&(g.displacementMap.value=x.displacementMap,t(x.displacementMap,g.displacementMapTransform),g.displacementScale.value=x.displacementScale,g.displacementBias.value=x.displacementBias),x.emissiveMap&&(g.emissiveMap.value=x.emissiveMap,t(x.emissiveMap,g.emissiveMapTransform)),x.specularMap&&(g.specularMap.value=x.specularMap,t(x.specularMap,g.specularMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest);let y=e.get(x),w=y.envMap,S=y.envMapRotation;w&&(g.envMap.value=w,g.envMapRotation.value.setFromMatrix4(Uy.makeRotationFromEuler(S)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(nm),g.reflectivity.value=x.reflectivity,g.ior.value=x.ior,g.refractionRatio.value=x.refractionRatio),x.lightMap&&(g.lightMap.value=x.lightMap,g.lightMapIntensity.value=x.lightMapIntensity,t(x.lightMap,g.lightMapTransform)),x.aoMap&&(g.aoMap.value=x.aoMap,g.aoMapIntensity.value=x.aoMapIntensity,t(x.aoMap,g.aoMapTransform))}function o(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,x.map&&(g.map.value=x.map,t(x.map,g.mapTransform))}function a(g,x){g.dashSize.value=x.dashSize,g.totalSize.value=x.dashSize+x.gapSize,g.scale.value=x.scale}function l(g,x,y,w){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.size.value=x.size*y,g.scale.value=w*.5,x.map&&(g.map.value=x.map,t(x.map,g.uvTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,t(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function c(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.rotation.value=x.rotation,x.map&&(g.map.value=x.map,t(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,t(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function u(g,x){g.specular.value.copy(x.specular),g.shininess.value=Math.max(x.shininess,1e-4)}function f(g,x){x.gradientMap&&(g.gradientMap.value=x.gradientMap)}function h(g,x){g.metalness.value=x.metalness,x.metalnessMap&&(g.metalnessMap.value=x.metalnessMap,t(x.metalnessMap,g.metalnessMapTransform)),g.roughness.value=x.roughness,x.roughnessMap&&(g.roughnessMap.value=x.roughnessMap,t(x.roughnessMap,g.roughnessMapTransform)),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)}function d(g,x,y){g.ior.value=x.ior,x.diffuseRoughness>0&&(g.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=x.diffuseRoughnessMap,t(x.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),x.sheen>0&&(g.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),g.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(g.sheenColorMap.value=x.sheenColorMap,t(x.sheenColorMap,g.sheenColorMapTransform)),x.sheenRoughnessMap&&(g.sheenRoughnessMap.value=x.sheenRoughnessMap,t(x.sheenRoughnessMap,g.sheenRoughnessMapTransform))),x.clearcoat>0&&(g.clearcoat.value=x.clearcoat,g.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(g.clearcoatMap.value=x.clearcoatMap,t(x.clearcoatMap,g.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,t(x.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(g.clearcoatNormalMap.value=x.clearcoatNormalMap,t(x.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===Sn&&g.clearcoatNormalScale.value.negate())),x.dispersion>0&&(g.dispersion.value=x.dispersion),x.retroreflectivity>0&&(g.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(g.iridescence.value=x.iridescence,g.iridescenceIOR.value=x.iridescenceIOR,g.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(g.iridescenceMap.value=x.iridescenceMap,t(x.iridescenceMap,g.iridescenceMapTransform)),x.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=x.iridescenceThicknessMap,t(x.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),x.transmission>0&&(g.transmission.value=x.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),x.transmissionMap&&(g.transmissionMap.value=x.transmissionMap,t(x.transmissionMap,g.transmissionMapTransform)),g.thickness.value=x.thickness,x.thicknessMap&&(g.thicknessMap.value=x.thicknessMap,t(x.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=x.attenuationDistance,g.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(g.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(g.anisotropyMap.value=x.anisotropyMap,t(x.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=x.specularIntensity,g.specularColor.value.copy(x.specularColor),x.specularColorMap&&(g.specularColorMap.value=x.specularColorMap,t(x.specularColorMap,g.specularColorMapTransform)),x.specularIntensityMap&&(g.specularIntensityMap.value=x.specularIntensityMap,t(x.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,x){x.matcap&&(g.matcap.value=x.matcap)}function v(g,x){let y=e.get(x).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Oy(i,e,t,n){let s={},r={};function o(y,w){let S=w.program;n.uniformBlockBinding(y,S,s[y.id])}function a(y,w){let S=s[y.id];S===void 0&&(m(y),S=l(y),s[y.id]=S,y.addEventListener("dispose",g));let A=w.program;n.updateUBOMapping(y,A);let M=e.render.frame;r[y.id]!==M&&(c(y),r[y.id]=M)}function l(y){let w=i.createBuffer(),S=y.__size,A=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,S,A),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function c(y){let w=s[y.id],S=y.uniforms,A=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let M=0,p=S.length;M<p;M++){let _=S[M];if(Array.isArray(_))for(let C=0,R=_.length;C<R;C++)u(_[C],M,C,A);else u(_,M,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(y,w,S,A){if(h(y,w,S,A)===!0){let M=y.__offset,p=y.value;if(Array.isArray(p)){let _=0;for(let C=0;C<p.length;C++){let R=p[C],L=v(R,!0);f(R,y.__data,_),_+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else f(p,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,y.__data)}}function f(y,w,S){typeof y=="number"||typeof y=="boolean"?w[S]=y:y.isMatrix3?(w[S]=y.elements[0],w[S+1]=y.elements[1],w[S+2]=y.elements[2],w[S+3]=0,w[S+4]=y.elements[3],w[S+5]=y.elements[4],w[S+6]=y.elements[5],w[S+7]=0,w[S+8]=y.elements[6],w[S+9]=y.elements[7],w[S+10]=y.elements[8],w[S+11]=0):ArrayBuffer.isView(y)?w.set(y.subarray(0,w.length-S),S):y.toArray(w,S)}function h(y,w,S,A){let M=y.value,p=w+"_"+S;if(Array.isArray(M)){A[p]===void 0&&(A[p]=[]);let _=A[p],C=!1;for(let R=0;R<M.length;R++)d(M[R],_,R)===!0&&(C=!0);return C}return d(M,A,p)}function d(y,w,S){if(w[S]===void 0)return typeof y=="number"||typeof y=="boolean"?w[S]=y:ArrayBuffer.isView(y)?w[S]=y.slice():w[S]=y.clone(),!0;{let A=w[S];if(typeof y=="number"||typeof y=="boolean"){if(A!==y)return w[S]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(A.equals(y)===!1)return A.copy(y),!0}}return!1}function m(y){let w=y.uniforms,S=0,A=16;for(let p=0,_=w.length;p<_;p++){let C=Array.isArray(w[p])?w[p]:[w[p]];for(let R=0,L=C.length;R<L;R++){let O=C[R],N=Array.isArray(O.value)?O.value:[O.value],B=Array.isArray(w[p])||Array.isArray(O.value),V=S;for(let W=0,J=N.length;W<J;W++){let Y=N[W],re=v(Y,B),ve=S%A,ge=ve%re.boundary,Ze=ve+ge;S+=ge,Ze!==0&&A-Ze<re.storage&&(S+=A-Ze),W===0&&(V=S),S+=re.storage}let H=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new H((S-V)/Float32Array.BYTES_PER_ELEMENT),O.__offset=V}}let M=S%A;return M>0&&(S+=A-M),y.__size=S,y.__cache={},this}function v(y,w){let S={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(S.boundary=4,S.storage=4):y.isVector2?(S.boundary=8,S.storage=8):y.isVector3||y.isColor?(S.boundary=16,S.storage=12):y.isVector4?(S.boundary=16,S.storage=16):y.isMatrix3?(S.boundary=16,S.storage=48):y.isMatrix4?(S.boundary=16,S.storage=64):y.isTexture?Xe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(S.boundary=16,S.storage=y.byteLength):Xe("WebGLRenderer: Unsupported uniform value type.",y),w===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function g(y){let w=y.target;w.removeEventListener("dispose",g),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function x(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:x}}var By=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Vi=null;function zy(){return Vi===null&&(Vi=new $r(By,16,16,Ps,On),Vi.name="DFG_LUT",Vi.minFilter=nn,Vi.magFilter=nn,Vi.wrapS=ai,Vi.wrapT=ai,Vi.generateMipmaps=!1,Vi.needsUpdate=!0),Vi}var Fc=class{constructor(e={}){let{canvas:t=gp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:d=qn}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let v=d,g=new Set([Ql,jl,$l]),x=new Set([qn,Ai,co,fr,Kl,Jl]),y=new Uint32Array(4),w=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,M=null,p=[],_=[],C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=mi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,L=!1,O=null,N=null,B=null,V=null;this._outputColorSpace=Xt;let H=0,W=0,J=null,Y=-1,re=null,ve=new ct,ge=new ct,Ze=null,te=new Pe(0),ye=0,Re=t.width,Oe=t.height,Me=1,De=null,St=null,Fe=new ct(0,0,Re,Oe),lt=new ct(0,0,Re,Oe),ut=!1,rt=new ws,Nt=new bl,Dt=!1,cn=!1,Pt=new Ke,ae=new U,Se=new ct,He={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ze=!1;function et(){return J===null?Me:1}let F=n;function bt(T,z){return t.getContext(T,z)}let tt,qe,pe,Mt,Ce,We,P,E,q,de,le,_e,Ee,se,oe,be,j,I,X,Q,ne,ee,ce;try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",ie,!1),t.addEventListener("webglcontextrestored",he,!1),t.addEventListener("webglcontextcreationerror",ue,!1),F===null){let z="webgl2";if(F=bt(z,T),F===null)throw bt(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}k()}catch(T){throw t.removeEventListener("webglcontextlost",ie,!1),t.removeEventListener("webglcontextrestored",he,!1),t.removeEventListener("webglcontextcreationerror",ue,!1),Je("WebGLRenderer: "+T.message),T}function k(){tt=new Jv(F),tt.init(),ne=new Ly(F,tt),qe=new zv(F,tt,e,ne),pe=new Iy(F,tt),qe.reversedDepthBuffer&&h&&pe.buffers.depth.setReversed(!0),N=F.createFramebuffer(),B=F.createFramebuffer(),V=F.createFramebuffer(),Mt=new Qv(F),Ce=new gy,We=new Py(F,tt,pe,Ce,qe,ne,Mt),P=new Kv(R),E=new jg(F),ee=new Ov(F,E),q=new $v(F,E,Mt,ee),de=new t_(F,q,E,ee,Mt),I=new e_(F,qe,We),oe=new Hv(Ce),le=new my(R,P,tt,qe,ee,oe),_e=new Fy(R,Ce),Ee=new vy,se=new Ey(tt),j=new Fv(R,P,pe,de,m,l),be=new Cy(R,de,qe),ce=new Oy(F,Mt,qe,pe),X=new Bv(F,tt,Mt),Q=new jv(F,tt,Mt),Mt.programs=le.programs,R.capabilities=qe,R.extensions=tt,R.properties=Ce,R.renderLists=Ee,R.shadowMap=be,R.state=pe,R.info=Mt}v!==qn&&(C=new i_(v,t.width,t.height,a,s,r));let G=new kh(R,F);this.xr=G,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let T=tt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=tt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return Me},this.setPixelRatio=function(T){T===void 0||T===Me||(Me=T,this.setSize(Re,Oe,!1))},this.getSize=function(T){return T.set(Re,Oe)},this.setSize=function(T,z,$=!0){if(G.isPresenting){Xe("WebGLRenderer: Can't change size while VR device is presenting.");return}Re=T,Oe=z,t.width=Math.floor(T*Me),t.height=Math.floor(z*Me),$===!0&&(t.style.width=T+"px",t.style.height=z+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,T,z)},this.getDrawingBufferSize=function(T){return T.set(Re*Me,Oe*Me).floor()},this.setDrawingBufferSize=function(T,z,$){Re=T,Oe=z,Me=$,t.width=Math.floor(T*$),t.height=Math.floor(z*$),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,T,z)},this.setEffects=function(T){if(v===qn){Je("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let z=0;z<T.length;z++)if(T[z].isOutputPass===!0){Xe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(ve)},this.getViewport=function(T){return T.copy(Fe)},this.setViewport=function(T,z,$,Z){T.isVector4?Fe.set(T.x,T.y,T.z,T.w):Fe.set(T,z,$,Z),pe.viewport(ve.copy(Fe).multiplyScalar(et()).round())},this.getScissor=function(T){return T.copy(lt)},this.setScissor=function(T,z,$,Z){T.isVector4?lt.set(T.x,T.y,T.z,T.w):lt.set(T,z,$,Z),pe.scissor(ge.copy(lt).multiplyScalar(et()).round())},this.getScissorTest=function(){return ut},this.setScissorTest=function(T){pe.setScissorTest(ut=T)},this.setOpaqueSort=function(T){De=T},this.setTransparentSort=function(T){St=T},this.getClearColor=function(T){return T.copy(j.getClearColor())},this.setClearColor=function(){j.setClearColor(...arguments)},this.getClearAlpha=function(){return j.getClearAlpha()},this.setClearAlpha=function(){j.setClearAlpha(...arguments)},this.clear=function(T=!0,z=!0,$=!0){let Z=0;if(T){let K=!1;if(J!==null){let Te=J.texture.format;K=g.has(Te)}if(K){let Te=J.texture.type,ke=x.has(Te),we=j.getClearColor(),Ne=j.getClearAlpha(),Ye=we.r,Qe=we.g,vt=we.b;ke?(y[0]=Ye,y[1]=Qe,y[2]=vt,y[3]=Ne,F.clearBufferuiv(F.COLOR,0,y)):(w[0]=Ye,w[1]=Qe,w[2]=vt,w[3]=Ne,F.clearBufferiv(F.COLOR,0,w))}else Z|=F.COLOR_BUFFER_BIT}z&&(Z|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(Z|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&F.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),O=T},this.dispose=function(){t.removeEventListener("webglcontextlost",ie,!1),t.removeEventListener("webglcontextrestored",he,!1),t.removeEventListener("webglcontextcreationerror",ue,!1),C!==null&&C.dispose(),j.dispose(),Ee.dispose(),se.dispose(),We.dispose(),Ce.dispose(),P.dispose(),de.dispose(),q.dispose(),ee.dispose(),ce.dispose(),le.dispose(),G.dispose(),G.removeEventListener("sessionstart",vs),G.removeEventListener("sessionend",bo),Ci.stop()};function ie(T){T.preventDefault(),Vo("WebGLRenderer: Context Lost."),L=!0}function he(){Vo("WebGLRenderer: Context Restored."),L=!1;let T=Mt.autoReset,z=be.enabled,$=be.autoUpdate,Z=be.needsUpdate,K=be.type;k(),Mt.autoReset=T,be.enabled=z,be.autoUpdate=$,be.needsUpdate=Z,be.type=K}function ue(T){Je("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Ue(T){let z=T.target;z.removeEventListener("dispose",Ue),ot(z)}function ot(T){Ut(T),Ce.remove(T)}function Ut(T){let z=Ce.get(T).programs;z!==void 0&&(z.forEach(function($){le.releaseProgram($)}),(T.isShaderMaterial||T.isNodeMaterial)&&le.releaseShaderCache(T))}this.renderBufferDirect=function(T,z,$,Z,K,Te){z===null&&(z=He);let ke=K.isMesh&&K.matrixWorld.determinantAffine()<0,we=Om(T,z,$,Z,K);pe.setMaterial(Z,ke);let Ne=$.index,Ye=1;if(Z.wireframe===!0){if(Ne=q.getWireframeAttribute($),Ne===void 0)return;Ye=2}let Qe=$.drawRange,vt=$.attributes.position,Ve=Qe.start*Ye,mt=(Qe.start+Qe.count)*Ye;Te!==null&&(Ve=Math.max(Ve,Te.start*Ye),mt=Math.min(mt,(Te.start+Te.count)*Ye)),Ne!==null?(Ve=Math.max(Ve,0),mt=Math.min(mt,Ne.count)):vt!=null&&(Ve=Math.max(Ve,0),mt=Math.min(mt,vt.count));let jt=mt-Ve;if(jt<0||jt===1/0)return;ee.setup(K,Z,we,$,Ne);let zt,Ft=X;if(Ne!==null&&(zt=E.get(Ne),Ft=Q,Ft.setIndex(zt)),K.isMesh)Z.wireframe===!0?(pe.setLineWidth(Z.wireframeLinewidth*et()),Ft.setMode(F.LINES)):Ft.setMode(F.TRIANGLES);else if(K.isLine){let En=Z.linewidth;En===void 0&&(En=1),pe.setLineWidth(En*et()),K.isLineSegments?Ft.setMode(F.LINES):K.isLineLoop?Ft.setMode(F.LINE_LOOP):Ft.setMode(F.LINE_STRIP)}else K.isPoints?Ft.setMode(F.POINTS):K.isSprite&&Ft.setMode(F.TRIANGLES);if(K.isBatchedMesh)if(tt.get("WEBGL_multi_draw"))Ft.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let En=K._multiDrawStarts,Ge=K._multiDrawCounts,Nn=K._multiDrawCount,wt=Ne?E.get(Ne).bytesPerElement:1,Bs=Ce.get(Z).currentProgram.getUniforms();for(let Tn=0;Tn<Nn;Tn++)Bs.setValue(F,"_gl_DrawID",Tn),Ft.render(En[Tn]/wt,Ge[Tn])}else if(K.isInstancedMesh)Ft.renderInstances(Ve,jt,K.count);else if($.isInstancedBufferGeometry){let En=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Ge=Math.min($.instanceCount,En);Ft.renderInstances(Ve,jt,Ge)}else Ft.render(Ve,jt)};function rn(T,z,$,Z){O!==null&&T.isNodeMaterial&&O.setObject(Z,T),Dt===!0&&oe.setState(T,$,!1),T.transparent===!0&&T.side===Lt&&T.forceSinglePass===!1?(T.side=Sn,T.needsUpdate=!0,Eo(T,z,Z),T.side=Bi,T.needsUpdate=!0,Eo(T,z,Z),T.side=Lt):Eo(T,z,Z)}this.compile=function(T,z,$=null){$===null&&($=T),O!==null&&O.renderStart(T,z,$),M=se.get($),M.init(z),_.push(M),$.traverseVisible(function(K){K.isLight&&K.layers.test(z.layers)&&(M.pushLight(K),K.castShadow&&M.pushShadow(K))}),T!==$&&T.traverseVisible(function(K){K.isLight&&K.layers.test(z.layers)&&(M.pushLight(K),K.castShadow&&M.pushShadow(K))}),M.setupLights(),O!==null&&O.updateLights(M.state.lightsArray),cn=this.localClippingEnabled,Dt=oe.init(this.clippingPlanes,cn),Dt===!0&&oe.setGlobalState(this.clippingPlanes,z),O!==null&&be.render(M.state.shadowsArray,$,z);let Z=new Set;return T.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let Te=K.material;if(Te)if(Array.isArray(Te))for(let ke=0;ke<Te.length;ke++){let we=Te[ke];rn(we,$,z,K),Z.add(we)}else rn(Te,$,z,K),Z.add(Te)}),M=_.pop(),O!==null&&O.renderEnd(),Z},this.compileAsync=function(T,z,$=null){let Z=this.compile(T,z,$);return new Promise(K=>{function Te(){if(Z.forEach(function(ke){let Ne=Ce.get(ke).currentProgram;(Ne===void 0||Ne.isReady())&&Z.delete(ke)}),Z.size===0){K(T);return}setTimeout(Te,10)}tt.get("KHR_parallel_shader_compile")!==null?Te():setTimeout(Te,10)})};let Bt=null;function Vn(T){Bt&&Bt(T)}function vs(){Ci.stop()}function bo(){Ci.start()}let Ci=new qp;Ci.setAnimationLoop(Vn),typeof self<"u"&&Ci.setContext(self),this.setAnimationLoop=function(T){Bt=T,G.setAnimationLoop(T),T===null?Ci.stop():Ci.start()},G.addEventListener("sessionstart",vs),G.addEventListener("sessionend",bo),this.render=function(T,z){if(z!==void 0&&z.isCamera!==!0){Je("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;O!==null&&O.renderStart(T,z);let $=G.enabled===!0&&G.isPresenting===!0,Z=C!==null&&(J===null||$)&&C.begin(R,J);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),G.enabled===!0&&G.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(G.cameraAutoUpdate===!0&&G.updateCamera(z),z=G.getCamera()),T.isScene===!0&&T.onBeforeRender(R,T,z,J),M=se.get(T,_.length),M.init(z),M.state.textureUnits=We.getTextureUnits(),_.push(M),Pt.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?Nt.setFromArrayCamera(z):rt.setFromProjectionMatrix(Pt,li,z.reversedDepth),cn=this.localClippingEnabled,Dt=oe.init(this.clippingPlanes,cn),A=Ee.get(T,p.length),A.init(),p.push(A),this.info.render.frame++,G.enabled===!0&&G.isPresenting===!0){let ke=R.xr.getDepthSensingMesh();ke!==null&&Mr(ke,z,-1/0,R.sortObjects)}Mr(T,z,0,R.sortObjects),A.finish(),O!==null&&O.updateLights(M.state.lightsArray),R.sortObjects===!0&&A.sort(De,St),ze=G.enabled===!1||G.isPresenting===!1||G.hasDepthSensing()===!1,ze&&j.addToRenderList(A,T),this.info.autoReset===!0&&this.info.reset(),Dt===!0&&oe.beginShadows();let K=M.state.shadowsArray;if(be.render(K,T,z),Dt===!0&&oe.endShadows(),(Z&&C.hasRenderPass())===!1){let ke=A.opaque,we=A.transmissive;if(M.setupLights(),z.isArrayCamera){let Ne=z.cameras;if(we.length>0)for(let Ye=0,Qe=Ne.length;Ye<Qe;Ye++){let vt=Ne[Ye];Of(ke,we,T,vt)}ze&&j.render(T);for(let Ye=0,Qe=Ne.length;Ye<Qe;Ye++){let vt=Ne[Ye];Ff(A,T,vt,vt.viewport)}}else we.length>0&&Of(ke,we,T,z),ze&&j.render(T),Ff(A,T,z)}J!==null&&W===0&&(We.updateMultisampleRenderTarget(J),We.updateRenderTargetMipmap(J)),Z&&C.end(R),T.isScene===!0&&T.onAfterRender(R,T,z),ee.resetDefaultState(),Y=-1,re=null,_.pop(),_.length>0?(M=_[_.length-1],We.setTextureUnits(M.state.textureUnits),Dt===!0&&oe.setGlobalState(R.clippingPlanes,M.state.camera)):M=null,p.pop(),p.length>0?A=p[p.length-1]:A=null,O!==null&&O.renderEnd()};function Mr(T,z,$,Z){if(T.visible===!1)return;if(T.layers.test(z.layers)){if(T.isGroup)$=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(z);else if(T.isLight)M.pushLight(T),T.castShadow&&M.pushShadow(T);else if(T.isSprite){let ke=z.isArrayCamera?Nt:rt;if(!T.frustumCulled||T.intersectsFrustum(ke)){Z&&Se.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Pt);let we=de.update(T),Ne=T.material;Ne.visible&&A.push(T,we,Ne,$,Se.z,null,z)}}else if(T.isMesh||T.isLine||T.isPoints){let ke=z.isArrayCamera?Nt:rt;if(!T.frustumCulled||T.intersectsFrustum(ke)){let we=de.update(T),Ne=T.material;if(Z&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Se.copy(T.boundingSphere.center)):(we.boundingSphere===null&&we.computeBoundingSphere(),Se.copy(we.boundingSphere.center)),Se.applyMatrix4(T.matrixWorld).applyMatrix4(Pt)),Array.isArray(Ne)){let Ye=we.groups;for(let Qe=0,vt=Ye.length;Qe<vt;Qe++){let Ve=Ye[Qe],mt=Ne[Ve.materialIndex];mt&&mt.visible&&A.push(T,we,mt,$,Se.z,Ve,z)}}else Ne.visible&&A.push(T,we,Ne,$,Se.z,null,z)}}}let Te=T.children;for(let ke=0,we=Te.length;ke<we;ke++)Mr(Te[ke],z,$,Z)}function Ff(T,z,$,Z){let{opaque:K,transmissive:Te,transparent:ke}=T;M.setupLightsView($),Dt===!0&&oe.setGlobalState(R.clippingPlanes,$),Z&&pe.viewport(ve.copy(Z)),K.length>0&&Pa(K,z,$),Te.length>0&&Pa(Te,z,$),ke.length>0&&Pa(ke,z,$),pe.buffers.depth.setTest(!0),pe.buffers.depth.setMask(!0),pe.buffers.color.setMask(!0),pe.setPolygonOffset(!1)}function Of(T,z,$,Z){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[Z.id]===void 0){let Ve=tt.has("EXT_color_buffer_half_float")||tt.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[Z.id]=new yn(1,1,{generateMipmaps:!0,type:Ve?On:qn,minFilter:Hi,samples:Math.max(4,qe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:dt.workingColorSpace})}let Te=M.state.transmissionRenderTarget[Z.id],ke=Z.viewport||ve;Te.setSize(ke.z*R.transmissionResolutionScale,ke.w*R.transmissionResolutionScale);let we=R.getRenderTarget(),Ne=R.getActiveCubeFace(),Ye=R.getActiveMipmapLevel();R.setRenderTarget(Te),R.getClearColor(te),ye=R.getClearAlpha(),ye<1&&R.setClearColor(16777215,.5),R.clear(),ze&&j.render($);let Qe=R.toneMapping;R.toneMapping=mi;let vt=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),M.setupLightsView(Z),Dt===!0&&oe.setGlobalState(R.clippingPlanes,Z),Pa(T,$,Z),We.updateMultisampleRenderTarget(Te),We.updateRenderTargetMipmap(Te),tt.has("WEBGL_multisampled_render_to_texture")===!1){let Ve=!1;for(let mt=0,jt=z.length;mt<jt;mt++){let zt=z[mt],{object:Ft,geometry:En,material:Ge,group:Nn}=zt;if(Ge.side===Lt&&Ft.layers.test(Z.layers)){let wt=Ge.side;Ge.side=Sn,Ge.needsUpdate=!0,Bf(Ft,$,Z,En,Ge,Nn),Ge.side=wt,Ge.needsUpdate=!0,Ve=!0}}Ve===!0&&(We.updateMultisampleRenderTarget(Te),We.updateRenderTargetMipmap(Te))}R.setRenderTarget(we,Ne,Ye),R.setClearColor(te,ye),vt!==void 0&&(Z.viewport=vt),R.toneMapping=Qe}function Pa(T,z,$){let Z=z.isScene===!0?z.overrideMaterial:null;for(let K=0,Te=T.length;K<Te;K++){let ke=T[K],{object:we,geometry:Ne,group:Ye}=ke,Qe=ke.material;Qe.allowOverride===!0&&Z!==null&&(Qe=Z),we.layers.test($.layers)&&Bf(we,z,$,Ne,Qe,Ye)}}function Bf(T,z,$,Z,K,Te){O!==null&&K.isNodeMaterial&&O.setObject(T,K),T.onBeforeRender(R,z,$,Z,K,Te),T.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),K.onBeforeRender(R,z,$,Z,T,Te),K.transparent===!0&&K.side===Lt&&K.forceSinglePass===!1?(K.side=Sn,K.needsUpdate=!0,R.renderBufferDirect($,z,Z,K,T,Te),K.side=Bi,K.needsUpdate=!0,R.renderBufferDirect($,z,Z,K,T,Te),K.side=Lt):R.renderBufferDirect($,z,Z,K,T,Te),T.onAfterRender(R,z,$,Z,K,Te)}function zf(T){let z=0;for(let $ of T)$.texture!==null&&z++;return z}function Eo(T,z,$){z.isScene!==!0&&(z=He);let Z=Ce.get(T),K=M.state.lights,Te=M.state.shadowsArray,ke=K.state.version,we=le.getParameters(T,K.state,Te,z,$,M.state.lightProbeGridArray),Ne=le.getProgramCacheKey(we),Ye=Z.programs;Z.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?z.environment:null,Z.fog=z.fog;let Qe=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;Z.envMap=P.get(T.envMap||Z.environment,Qe),Z.envMapRotation=Z.environment!==null&&T.envMap===null?z.environmentRotation:T.envMapRotation,Ye===void 0&&(T.addEventListener("dispose",Ue),Ye=new Map,Z.programs=Ye,Z.programVariants=new Map);let vt=Ye.get(Ne);if(vt!==void 0){if(Z.currentProgram===vt&&Z.lightsStateVersion===ke)return kf(T,we),vt}else we.uniforms=le.getUniforms(T),O!==null&&T.isNodeMaterial&&O.build(T,$,we),T.onBeforeCompile(we,R),vt=le.acquireProgram(we,Ne),Ye.set(Ne,vt),Z.uniforms=we.uniforms;let Ve=Z.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ve.clippingPlanes=oe.uniform),kf(T,we),Z.needsLights=zm(T),Z.lightsStateVersion=ke,Z.needsLights&&(Ve.ambientLightColor.value=K.state.ambient,Ve.sunLights.value=K.state.sun,Ve.sunLightShadows.value=K.state.sunShadow,Ve.directionalLights.value=K.state.directional,Ve.directionalLightShadows.value=K.state.directionalShadow,Ve.spotLights.value=K.state.spot,Ve.spotLightShadows.value=K.state.spotShadow,Ve.rectAreaLights.value=K.state.rectArea,Ve.ltc_1.value=K.state.rectAreaLTC1,Ve.ltc_2.value=K.state.rectAreaLTC2,Ve.pointLights.value=K.state.point,Ve.pointLightShadows.value=K.state.pointShadow,Ve.hemisphereLights.value=K.state.hemi,Ve.sunShadowMatrix.value=K.state.sunShadowMatrix,Ve.sunShadowCascade.value=K.state.sunShadowCascade,Ve.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Ve.spotLightMatrix.value=K.state.spotLightMatrix,Ve.spotLightMap.value=K.state.spotLightMap,Ve.pointShadowMatrix.value=K.state.pointShadowMatrix),Z.numLightProbeGrids=zf(M.state.lightProbeGridArray),Z.currentProgram=vt,Z.uniformsList=null,vt}function Fm(T,z,$,Z,K){let Te=Ce.get(T),ke=Te.currentProgram.id+","+Z+","+K,we=Te.programVariants.get(ke);return we===void 0?(we=Eo(T,z,$),Te.programVariants.set(ke,we)):(Te.currentProgram=we,Te.uniformsList=null,Te.outputColorSpace=Z,Te.toneMapping=K),we}function Hf(T){if(T.uniformsList===null){let z=T.currentProgram.getUniforms();T.uniformsList=fo.seqWithValue(z.seq,T.uniforms)}return T.uniformsList}function kf(T,z){let $=Ce.get(T);$.outputColorSpace=z.outputColorSpace,$.batching=z.batching,$.batchingColor=z.batchingColor,$.instancing=z.instancing,$.instancingColor=z.instancingColor,$.instancingMorph=z.instancingMorph,$.skinning=z.skinning,$.morphTargets=z.morphTargets,$.morphNormals=z.morphNormals,$.morphColors=z.morphColors,$.morphTargetsCount=z.morphTargetsCount,$.numClippingPlanes=z.numClippingPlanes,$.numIntersection=z.numClipIntersection,$.vertexAlphas=z.vertexAlphas,$.vertexTangents=z.vertexTangents,$.toneMapping=z.toneMapping}function Om(T,z,$,Z,K){z.isScene!==!0&&(z=He),We.resetTextureUnits();let Te=z.fog,ke=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?z.environment:null,we=J===null?R.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:dt.workingColorSpace,Ne=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,Ye=P.get(Z.envMap||ke,Ne),Qe=Z.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,vt=!!$.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Ve=!!$.morphAttributes.position,mt=!!$.morphAttributes.normal,jt=!!$.morphAttributes.color,zt=mi;Z.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(zt=R.toneMapping);let Ft=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,En=Ft!==void 0?Ft.length:0,Ge=Ce.get(Z),Nn=M.state.lights;if(Dt===!0&&(cn===!0||T!==re)){let Vt=T===re&&Z.id===Y;oe.setState(Z,T,Vt)}let wt=!1,Bs=!1;Z.version===Ge.__version?Ge.needsLights&&Ge.lightsStateVersion!==Nn.state.version||K.isBatchedMesh&&Ge.batching===!1||!K.isBatchedMesh&&Ge.batching===!0||K.isBatchedMesh&&Ge.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&Ge.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&Ge.instancing===!1||!K.isInstancedMesh&&Ge.instancing===!0||K.isSkinnedMesh&&Ge.skinning===!1||!K.isSkinnedMesh&&Ge.skinning===!0||K.isInstancedMesh&&Ge.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Ge.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Ge.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Ge.instancingMorph===!1&&K.morphTexture!==null||Ge.envMap!==Ye||Z.fog===!0&&Ge.fog!==Te||Ge.numClippingPlanes!==void 0&&(Ge.numClippingPlanes!==oe.numPlanes||Ge.numIntersection!==oe.numIntersection)||Ge.vertexAlphas!==Qe||Ge.vertexTangents!==vt||Ge.morphTargets!==Ve||Ge.morphNormals!==mt||Ge.morphColors!==jt||Ge.morphTargetsCount!==En||Ge.numLightProbeGrids!==zf(M.state.lightProbeGridArray)?wt=!0:(Ge.outputColorSpace!==we||Ge.toneMapping!==zt)&&(Bs=!0):(wt=!0,Ge.__version=Z.version);let Tn=Ge.currentProgram;(wt===!0||Bs===!0)&&(Tn=Bs===!0?Fm(Z,z,K,we,zt):Eo(Z,z,K),O&&Z.isNodeMaterial&&O.onUpdateProgram(Z,Tn,Ge));let La=!1,_s=!1,zs=!1,Et=Tn.getUniforms(),vn=Ge.uniforms;if(pe.useProgram(Tn.program)&&(La=!0,_s=!0,zs=!0),Z.id!==Y&&(Y=Z.id,_s=!0),La||re!==T){pe.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Et.setValue(F,"projectionMatrix",T.projectionMatrix),Et.setValue(F,"viewMatrix",T.matrixWorldInverse);let un=Et.map.cameraPosition;un!==void 0&&un.setValue(F,ae.setFromMatrixPosition(T.matrixWorld)),qe.logarithmicDepthBuffer&&Et.setValue(F,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&Et.setValue(F,"isOrthographic",T.isOrthographicCamera===!0),re!==T&&(re=T,_s=!0,zs=!0)}if(Ge.needsLights&&(Nn.state.sunShadowMap.length>0&&Et.setValue(F,"sunShadowMap",Nn.state.sunShadowMap,We),Nn.state.directionalShadowMap.length>0&&Et.setValue(F,"directionalShadowMap",Nn.state.directionalShadowMap,We),Nn.state.spotShadowMap.length>0&&Et.setValue(F,"spotShadowMap",Nn.state.spotShadowMap,We),Nn.state.pointShadowMap.length>0&&Et.setValue(F,"pointShadowMap",Nn.state.pointShadowMap,We)),K.isSkinnedMesh){Et.setOptional(F,K,"bindMatrix"),Et.setOptional(F,K,"bindMatrixInverse");let Vt=K.skeleton;Vt&&(Vt.boneTexture===null&&Vt.computeBoneTexture(),Et.setValue(F,"boneTexture",Vt.boneTexture,We))}K.isBatchedMesh&&(Et.setOptional(F,K,"batchingTexture"),Et.setValue(F,"batchingTexture",K._matricesTexture,We),Et.setOptional(F,K,"batchingIdTexture"),Et.setValue(F,"batchingIdTexture",K._indirectTexture,We),Et.setOptional(F,K,"batchingColorTexture"),K._colorsTexture!==null&&Et.setValue(F,"batchingColorTexture",K._colorsTexture,We));let _i=$.morphAttributes;if((_i.position!==void 0||_i.normal!==void 0||_i.color!==void 0)&&I.update(K,$,Tn),(_s||Ge.receiveShadow!==K.receiveShadow)&&(Ge.receiveShadow=K.receiveShadow,Et.setValue(F,"receiveShadow",K.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&z.environment!==null&&(vn.envMapIntensity.value=z.environmentIntensity),vn.dfgLUT!==void 0&&(vn.dfgLUT.value=zy()),_s){if(Et.setValue(F,"toneMappingExposure",R.toneMappingExposure),Ge.needsLights&&Bm(vn,zs),Te&&Z.fog===!0&&_e.refreshFogUniforms(vn,Te),_e.refreshMaterialUniforms(vn,Z,Me,Oe,M.state.transmissionRenderTarget[T.id]),Ge.needsLights&&Ge.numLightProbeGrids>0){let Vt=S,un=0;for(let Ii of M.state.lightProbeGridArray)Ii.texture!==null&&(Vt.textures[un]=Ii.texture,Vt.min[un]=Ii.boundingBox.min,Vt.max[un]=Ii.boundingBox.max,Vt.resolution[un]=Ii.resolution,Vt.intensity[un]=Ii.intensity,un++);for(let Ii in Vt)Vt[Ii].length=un;vn.probesSH.value=Vt.textures,vn.probesMin.value=Vt.min,vn.probesMax.value=Vt.max,vn.probesResolution.value=Vt.resolution,vn.probesIntensity.value=Vt.intensity}fo.upload(F,Hf(Ge),vn,We)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(fo.upload(F,Hf(Ge),vn,We),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&Et.setValue(F,"center",K.center),Et.setValue(F,"modelViewMatrix",K.modelViewMatrix),Et.setValue(F,"normalMatrix",K.normalMatrix),Et.setValue(F,"modelMatrix",K.matrixWorld),Z.uniformsGroups!==void 0){let Vt=Z.uniformsGroups;for(let un=0,Ii=Vt.length;un<Ii;un++){let Vf=Vt[un];ce.update(Vf,Tn),ce.bind(Vf,Tn)}}return Tn}function Bm(T,z){T.ambientLightColor.needsUpdate=z,T.sunLights.needsUpdate=z,T.sunLightShadows.needsUpdate=z,T.directionalLights.needsUpdate=z,T.directionalLightShadows.needsUpdate=z,T.pointLights.needsUpdate=z,T.pointLightShadows.needsUpdate=z,T.spotLights.needsUpdate=z,T.spotLightShadows.needsUpdate=z,T.rectAreaLights.needsUpdate=z,T.hemisphereLights.needsUpdate=z}function zm(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(T,z,$){let Z=Ce.get(T);Z.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),Ce.get(T.texture).__webglTexture=z,Ce.get(T.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:$,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,z){let $=Ce.get(T);$.__webglFramebuffer=z,$.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(T,z=0,$=0){J=T,H=z,W=$;let Z=null,K=!1,Te=!1;if(T){let we=Ce.get(T);if(we.__useDefaultFramebuffer!==void 0){pe.bindFramebuffer(F.FRAMEBUFFER,we.__webglFramebuffer),ve.copy(T.viewport),ge.copy(T.scissor),Ze=T.scissorTest,pe.viewport(ve),pe.scissor(ge),pe.setScissorTest(Ze),Y=-1;return}else if(we.__webglFramebuffer===void 0)We.setupRenderTarget(T);else if(we.__hasExternalTextures)We.rebindTextures(T,Ce.get(T.texture).__webglTexture,Ce.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Qe=T.depthTexture;if(we.__boundDepthTexture!==Qe){if(Qe!==null&&Ce.has(Qe)&&(T.width!==Qe.image.width||T.height!==Qe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");We.setupDepthRenderbuffer(T)}}let Ne=T.texture;(Ne.isData3DTexture||Ne.isDataArrayTexture||Ne.isCompressedArrayTexture)&&(Te=!0);let Ye=Ce.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ye[z])?Z=Ye[z][$]:Z=Ye[z],K=!0):T.samples>0&&We.useMultisampledRTT(T)===!1?Z=Ce.get(T).__webglMultisampledFramebuffer:Array.isArray(Ye)?Z=Ye[$]:Z=Ye,ve.copy(T.viewport),ge.copy(T.scissor),Ze=T.scissorTest}else ve.copy(Fe).multiplyScalar(Me).round(),ge.copy(lt).multiplyScalar(Me).round(),Ze=ut;if($!==0&&(Z=N),pe.bindFramebuffer(F.FRAMEBUFFER,Z)&&pe.drawBuffers(T,Z),pe.viewport(ve),pe.scissor(ge),pe.setScissorTest(Ze),K){let we=Ce.get(T.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+z,we.__webglTexture,$)}else if(Te){let we=z;for(let Ne=0;Ne<T.textures.length;Ne++){let Ye=Ce.get(T.textures[Ne]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Ne,Ye.__webglTexture,$,we)}}else if(T!==null&&$!==0){let we=Ce.get(T.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,we.__webglTexture,$)}Y=-1};function Gf(T){let z=Ce.get(T);return(z.__readFormat!==T.format||z.__readType!==T.type)&&(z.__readFormat=T.format,z.__readType=T.type,z.__formatReadable=qe.textureFormatReadable(T.format),z.__typeReadable=qe.textureTypeReadable(T.type)),z}this.readRenderTargetPixels=function(T,z,$,Z,K,Te,ke,we=0){if(!(T&&T.isWebGLRenderTarget)){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ne=Ce.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ke!==void 0&&(Ne=Ne[ke]),Array.isArray(Ne)&&(Ne=Ne[0]),Ne){let Ye=pe.getBoundFramebuffer(F.READ_FRAMEBUFFER);pe.bindFramebuffer(F.READ_FRAMEBUFFER,Ne);try{let Qe=T.textures[we],vt=Qe.format,Ve=Qe.type;T.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+we);let mt=Gf(Qe);if(mt.__formatReadable===!1){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(mt.__typeReadable===!1){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=T.width-Z&&$>=0&&$<=T.height-K&&F.readPixels(z,$,Z,K,ne.convert(vt),ne.convert(Ve),Te)}finally{pe.bindFramebuffer(F.READ_FRAMEBUFFER,Ye)}}},this.readRenderTargetPixelsAsync=async function(T,z,$,Z,K,Te,ke,we=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ne=Ce.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ke!==void 0&&(Ne=Ne[ke]),Array.isArray(Ne)&&(Ne=Ne[0]),Ne)if(z>=0&&z<=T.width-Z&&$>=0&&$<=T.height-K){let Ye=pe.getBoundFramebuffer(F.READ_FRAMEBUFFER);pe.bindFramebuffer(F.READ_FRAMEBUFFER,Ne);let Qe=T.textures[we],vt=Qe.format,Ve=Qe.type;T.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+we);let mt=Gf(Qe);if(mt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(mt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let jt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,jt),F.bufferData(F.PIXEL_PACK_BUFFER,Te.byteLength,F.STREAM_READ),F.readPixels(z,$,Z,K,ne.convert(vt),ne.convert(Ve),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),pe.bindFramebuffer(F.READ_FRAMEBUFFER,Ye);let zt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await vp(F,zt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,jt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,Te),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(jt),F.deleteSync(zt),Te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,z=null,$=0){let Z=Math.pow(2,-$),K=Math.floor(T.image.width*Z),Te=Math.floor(T.image.height*Z),ke=z!==null?z.x:0,we=z!==null?z.y:0;We.setTexture2D(T,0),pe.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,$,0,0,ke,we,K,Te),pe.unbindTexture()},this.copyTextureToTexture=function(T,z,$=null,Z=null,K=0,Te=0){let ke,we,Ne,Ye,Qe,vt,Ve,mt,jt,zt=T.isCompressedTexture?T.mipmaps[Te]:T.image;if($!==null)ke=$.max.x-$.min.x,we=$.max.y-$.min.y,Ne=$.isBox3?$.max.z-$.min.z:1,Ye=$.min.x,Qe=$.min.y,vt=$.isBox3?$.min.z:0;else{let Et=Math.pow(2,-K);ke=Math.floor(T.width*Et),we=Math.floor(T.height*Et),T.isDataArrayTexture?Ne=zt.depth:T.isData3DTexture?Ne=Math.floor(zt.depth*Et):Ne=1,Ye=0,Qe=0,vt=0}Z!==null?(Ve=Z.x,mt=Z.y,jt=Z.z):(Ve=0,mt=0,jt=0);let Ft=ne.convert(z.format),En=ne.convert(z.type),Ge;z.isData3DTexture?(We.setTexture3D(z,0),Ge=F.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(We.setTexture2DArray(z,0),Ge=F.TEXTURE_2D_ARRAY):(We.setTexture2D(z,0),Ge=F.TEXTURE_2D),pe.activeTexture(F.TEXTURE0),pe.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,z.flipY),pe.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),pe.pixelStorei(F.UNPACK_ALIGNMENT,z.unpackAlignment);let Nn=pe.getParameter(F.UNPACK_ROW_LENGTH),wt=pe.getParameter(F.UNPACK_IMAGE_HEIGHT),Bs=pe.getParameter(F.UNPACK_SKIP_PIXELS),Tn=pe.getParameter(F.UNPACK_SKIP_ROWS),La=pe.getParameter(F.UNPACK_SKIP_IMAGES);pe.pixelStorei(F.UNPACK_ROW_LENGTH,zt.width),pe.pixelStorei(F.UNPACK_IMAGE_HEIGHT,zt.height),pe.pixelStorei(F.UNPACK_SKIP_PIXELS,Ye),pe.pixelStorei(F.UNPACK_SKIP_ROWS,Qe),pe.pixelStorei(F.UNPACK_SKIP_IMAGES,vt);let _s=T.isDataArrayTexture||T.isData3DTexture,zs=z.isDataArrayTexture||z.isData3DTexture;if(T.isDepthTexture){let Et=Ce.get(T),vn=Ce.get(z),_i=Ce.get(Et.__renderTarget),Vt=Ce.get(vn.__renderTarget);pe.bindFramebuffer(F.READ_FRAMEBUFFER,_i.__webglFramebuffer),pe.bindFramebuffer(F.DRAW_FRAMEBUFFER,Vt.__webglFramebuffer);for(let un=0;un<Ne;un++)_s&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ce.get(T).__webglTexture,K,vt+un),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ce.get(z).__webglTexture,Te,jt+un)),F.blitFramebuffer(Ye,Qe,Ye+ke,Qe+we,Ve,mt,Ve+ke,mt+we,F.DEPTH_BUFFER_BIT,F.NEAREST);pe.bindFramebuffer(F.READ_FRAMEBUFFER,null),pe.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(K!==0||T.isRenderTargetTexture||Ce.has(T)){let Et=Ce.get(T),vn=Ce.get(z);pe.bindFramebuffer(F.READ_FRAMEBUFFER,B),pe.bindFramebuffer(F.DRAW_FRAMEBUFFER,V);for(let _i=0;_i<Ne;_i++)_s?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Et.__webglTexture,K,vt+_i):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Et.__webglTexture,K),zs?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,vn.__webglTexture,Te,jt+_i):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,vn.__webglTexture,Te),K!==0?F.blitFramebuffer(Ye,Qe,Ye+ke,Qe+we,Ve,mt,Ve+ke,mt+we,F.COLOR_BUFFER_BIT,F.NEAREST):zs?F.copyTexSubImage3D(Ge,Te,Ve,mt,jt+_i,Ye,Qe,ke,we):F.copyTexSubImage2D(Ge,Te,Ve,mt,Ye,Qe,ke,we);pe.bindFramebuffer(F.READ_FRAMEBUFFER,null),pe.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else zs?T.isDataTexture||T.isData3DTexture?F.texSubImage3D(Ge,Te,Ve,mt,jt,ke,we,Ne,Ft,En,zt.data):z.isCompressedArrayTexture?F.compressedTexSubImage3D(Ge,Te,Ve,mt,jt,zt.width,zt.height,Ne,Ft,zt.data):F.texSubImage3D(Ge,Te,Ve,mt,jt,ke,we,Ne,Ft,En,zt):T.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,Te,Ve,mt,ke,we,Ft,En,zt.data):T.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,Te,Ve,mt,zt.width,zt.height,Ft,zt.data):F.texSubImage2D(F.TEXTURE_2D,Te,Ve,mt,ke,we,Ft,En,zt);pe.pixelStorei(F.UNPACK_ROW_LENGTH,Nn),pe.pixelStorei(F.UNPACK_IMAGE_HEIGHT,wt),pe.pixelStorei(F.UNPACK_SKIP_PIXELS,Bs),pe.pixelStorei(F.UNPACK_SKIP_ROWS,Tn),pe.pixelStorei(F.UNPACK_SKIP_IMAGES,La),Te===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&F.generateMipmap(Ge),pe.unbindTexture()},this.initRenderTarget=function(T){Ce.get(T).__webglFramebuffer===void 0&&We.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?We.setTextureCube(T,0):T.isData3DTexture?We.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?We.setTexture2DArray(T,0):We.setTexture2D(T,0),pe.unbindTexture()},this.resetState=function(){H=0,W=0,J=null,pe.reset(),ee.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return li}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=dt._getUnpackColorSpace()}};var Ls=(i,e,t)=>(t=Math.min(1,Math.max(0,(t-i)/(e-i))),t*t*(3-2*t)),Hy=new U(.8,.36,.3).normalize(),fs=i=>26*Math.sin(i*.0061)+38*Math.sin(i*.0019+.4)-14.8,Bn=i=>.1586*Math.cos(i*.0061)+.0722*Math.cos(i*.0019+.4),xt={fin:new Ae(1e6,0),orn:1,fiss:Array.from({length:6},()=>new ct(-1e6,2.4,1,0)),gouf:-1e6},Yn=(i,e)=>xt.fin.y*Ls(xt.fin.x-280,xt.fin.x-40,e)+1.5*Math.sin(i*.011+1)*Math.sin(e*.013)+2.4*Math.sin(e*.0052+i*.003),ky=i=>{let e=Math.abs(i),t=(n,s)=>Math.exp(-(((e-n)/s)**2));return xt.orn*(-.17*t(.82,.3)+.05*t(0,.5)+.24*t(3.7,.55))+.12*Ls(3.4,4.6,e)},Gh=i=>1.1*Math.sin(i*1.3)+.6*Math.sin(i*3.1+1),zc=(i,e)=>{let t=i-fs(e),n=0,s=0;for(let a of xt.fiss)if(a.w>.01){let l=a.y*a.w;n=Math.max(n,38*(1-Ls(l*.55,l,Math.abs(e-a.x+Gh(i+a.x))))*Ls(-.5,.2,a.z*t));let c=e-a.x;Math.abs(c)<l+11&&(s+=a.w*Ls(-.3,1.2,a.z*t)*(c<0?1.1*Ls(-l-10,-l,c):-1.7*(1-Ls(l,l+10,c))))}n<1&&(n+=s);let r=xt.gouf+3*Gh(i*.35)+Gh(i),o=70*(1-Ls(r-5,r,e));return o>.01?Math.max(n,o):n},ds=(i,e)=>Yn(i,e)+ky((i-fs(e))*Math.cos(Math.atan(Bn(e)))),zn=(i,e)=>ds(i,e)-(xt.gouf>-1e5||xt.fiss[0].x>-1e5?zc(i,e):0),Ie={t:{value:0},cam:{value:new U},tor:{value:new ct(0,0,300,20)},eclair:{value:new ct},vent:{value:1},camion:{value:new ct(0,0,0,0)},pads:{value:[new U,new U,new U,new U]},bruit:{value:null},dens:{value:.0021},th:{value:0},fin:{value:xt.fin},fiss:{value:xt.fiss},gouf:{value:-1e6},front:{value:new ct(0,1,-1e6,30)},mt:{value:new ct(1,.17,0,0)},sun:{value:Hy.clone()},swk:{value:1},azB:{value:new Ae(.93,.37)},volc:{value:new ct(0,1,0,0)},hzA:{value:new Pe},hzB:{value:new Pe},hzC:{value:new Pe},nuA:{value:new Pe},nuB:{value:new Pe},nuC:{value:new Pe},pouc:{value:new Pe},vegA:{value:new Pe(1,1,1)},vegK:{value:new Ae(0,1)}},Ri=`
uniform float t;uniform vec3 cam;uniform vec4 tor;uniform vec4 eclair;uniform float vent;uniform vec4 camion;uniform vec3 pads[4];uniform sampler2D bruit;uniform float dens;uniform float th;uniform vec2 fin;uniform vec4 fiss[6];uniform float gouf;uniform vec4 front;uniform vec4 mt;uniform float swk;uniform vec2 azB;uniform vec4 volc;uniform vec3 hzA,hzB,hzC,nuA,nuB,nuC,pouc;
float Rz(float z){return 26.*sin(z*.0061)+38.*sin(z*.0019+.4)-14.8;}
float dRz(float z){return .1586*cos(z*.0061)+.0722*cos(z*.0019+.4);}
float jag(float x){return 1.1*sin(x*1.3)+.6*sin(x*3.1+1.);}
float creu(vec2 p){float d=p.x-Rz(p.y);float c=0.,b=0.;for(int i=0;i<6;i++)if(fiss[i].w>.01){float w=fiss[i].y*fiss[i].w;c=max(c,38.*(1.-smoothstep(w*.55,w,abs(p.y-fiss[i].x+jag(p.x+fiss[i].x))))*smoothstep(-.5,.2,fiss[i].z*d));float q=p.y-fiss[i].x;if(abs(q)<w+11.)b+=fiss[i].w*smoothstep(-.3,1.2,fiss[i].z*d)*(q<0.?1.1*smoothstep(-w-10.,-w,q):-1.7*(1.-smoothstep(w,w+10.,q)));}if(c<1.)c+=b;float g=gouf+3.*jag(p.x*.35)+jag(p.x);float e=70.*(1.-smoothstep(g-5.,g,p.y));return e>.01?max(c,e):c;}
float Hh(vec2 p){return fin.y*smoothstep(fin.x-280.,fin.x-40.,p.y)+1.5*sin(p.x*.011+1.)*sin(p.y*.013)+2.4*sin(p.y*.0052+p.x*.003);}
float dRoute(vec2 p){float k=dRz(p.y);return (p.x-Rz(p.y))/sqrt(1.+k*k);}
float gs(float a,float m,float w){a=(a-m)/w;return exp(-a*a);}
float prof(float d){float a=abs(d);return mt.x*(-.17*gs(a,.82,.30)+.05*gs(a,0.,.5)+.24*gs(a,3.7,.55))+.12*smoothstep(3.4,4.6,a);}
/* distance devant le front (vague, nu\xE9e, avalanche) */
float dF(vec2 p){return dot(p,front.xy)-front.z;}
/* horizon : bande claire \xE0 gauche, poussi\xE8re ailleurs */
vec3 horizon(vec3 d){vec2 dn=normalize(d.xz+1e-5);float k=smoothstep(-.35,1.,dot(dn,azB));vec3 c=mix(hzA,hzB,k*k);if(th<.5){vec2 q=normalize(tor.xy-cam.xz+1e-4);float dt=length(tor.xy-cam.xz);c=mix(c,hzC,smoothstep(.80,1.,dot(dn,q))*exp(-dt*.0016)*.75);}else if(th>1.5&&th<2.5){c=mix(c,hzC,pow(max(0.,dot(dn,normalize(volc.xy+1e-4))),6.)*.8*volc.w);}return c+eclair.w*vec3(.35,.40,.55);}
vec2 ventAt(vec2 p){if(th>.5)return front.xy*(.55+.9*exp(-max(0.,dF(p))*.02));vec2 r=p-tor.xy;float l=length(r);vec2 v=vec2(-r.y,r.x)/(l+.01)*.8-r/(l+.01)*.6;float k=clamp(150./(l+25.),0.,1.6);return mix(vec2(-.85,-.35),v,clamp(k,0.,1.))*(.55+k);}
`,Hc=at;Hc.fog_pars_vertex=`#ifdef USE_FOG
varying vec3 vFW;
#endif`;Hc.fog_vertex=`#ifdef USE_FOG
vec4 fw_=vec4(transformed,1.);
#ifdef USE_INSTANCING
fw_=instanceMatrix*fw_;
#endif
vFW=(modelMatrix*fw_).xyz;
#endif`;Hc.fog_pars_fragment=`#ifdef USE_FOG
varying vec3 vFW;
`+Ri+`
#endif`;Hc.fog_fragment=`#ifdef USE_FOG
vec3 fd=vFW-cameraPosition;float fl=length(fd);float nh=exp(-max(0.,vFW.y-2.)*.012);
float dT=th<.5?length(vFW.xz-tor.xy):max(0.,dF(vFW.xz))*2.6+30.;float pou=th>2.5&&th<3.5?exp(-max(0.,vFW.z-gouf)*.05)*.6*step(-1e5,gouf):exp(-dT*.016)*.9;
float ff=1.-exp(-fl*dens*(.55+.6*nh)*(1.+1.2*pou));gl_FragColor.rgb=mix(gl_FragColor.rgb,horizon(fd),ff);
gl_FragColor.rgb=mix(gl_FragColor.rgb,pouc,clamp(pou*nh*smoothstep(4.,90.,fl),0.,.85));
if(th>2.5&&th<3.5)gl_FragColor.rgb*=mix(1.,.07+.93*smoothstep(-20.,-1.5,vFW.y-Hh(vFW.xz)),exp(-fl*.0042));
#endif`;function yt(i,e={}){return i.onBeforeCompile=t=>{for(let n in Ie)t.uniforms[n]=Ie[n];if(Object.assign(t.uniforms,e.u||{}),e.v||e.vp){t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
`+Ri+(e.vp||""));for(let n in e.v||{})t.vertexShader=t.vertexShader.replace(n,e.v[n])}e.fp&&(t.fragmentShader=t.fragmentShader.replace("void main() {",e.fp+`
void main() {`));for(let n in e.f||{})t.fragmentShader=t.fragmentShader.replace(n,e.f[n])},i.customProgramCacheKey=()=>e.k||"w",i}var Gy=new sr,Qt=(i,e,t=1,n=8)=>new Promise((s,r)=>Gy.load("tex/"+i,o=>{o.wrapS=o.wrapT=ui,e&&(o.colorSpace=Xt),o.anisotropy=n,s(o)},void 0,r));async function im(i,e){let[t,n,s,r,o]=await Promise.all([Qt("bruit.png"),Qt("terre.jpg",1),Qt("terre_n.jpg"),Qt("champ.jpg",1),Qt("ble.webp",1)]);Ie.bruit.value=t;let a=C=>{let R=[];for(let[L,O,N]of C)for(let B=0;B<N;B++)R.push(L+(O-L)*B/N);return R.push(C[C.length-1][1]),R},l=a([[-1500,-300,6],[-300,-60,10],[-60,-12,12],[-12,-5,10],[-5,5,e>1?70:40],[5,12,10],[12,60,12],[60,300,10],[300,1500,6]]),c=a([[-1400,-300,7],[-300,-60,14],[-60,-16,24],[-16,40,e>1?230:130],[40,110,110],[110,300,50],[300,1600,14]]),u=[],f=[];for(let C of c)for(let R of l)u.push(R,0,C);let h=l.length;for(let C=0;C<c.length-1;C++)for(let R=0;R<h-1;R++){let L=C*h+R;f.push(L,L+h,L+1,L+1,L+h,L+h+1)}let d=new _t;d.setAttribute("position",new $e(u,3)),d.setAttribute("normal",new $e(u.map((C,R)=>R%3===1?1:0),3)),d.setIndex(f);let m={value:0},v={terre:{value:n},terreN:{value:s},champ:{value:r},uZ:m},g=new gt(d,yt(new Tt({roughness:.95}),{k:"sol",u:v,vp:"uniform float uZ;uniform sampler2D terreN;varying vec3 vP;varying float vD;varying float vC;float ht(vec2 p){float d=dRoute(p);float n=textureLod(terreN,p*.22,1.).b-.5;return Hh(p)+prof(d)+n*mt.y*smoothstep(5.,3.,abs(d))+n*(th<.5?.05:th>3.5?.22:th>2.5?.03:th>1.5?.34:.16)*smoothstep(3.6,6.,abs(d))-creu(p);}",v:{"#include <beginnormal_vertex>":"vec2 wp=vec2(position.x,position.z+uZ);wp.x+=Rz(wp.y);float e_=.12+.004*length(wp-cam.xz);vec3 objectNormal=normalize(vec3(ht(wp-vec2(e_,0.))-ht(wp+vec2(e_,0.)),2.*e_,ht(wp-vec2(0.,e_))-ht(wp+vec2(0.,e_))));","#include <begin_vertex>":"vec3 transformed=vec3(wp.x,ht(wp),wp.y);vP=transformed;vD=dRoute(wp);vC=creu(wp);"},fp:"uniform sampler2D terre,terreN,champ;varying vec3 vP;varying float vD;varying float vC;vec3 tN;float hT;vec3 lave;float hum;float orn_(float a){return gs(a,.82,.34);}",f:{"#include <map_fragment>":`vec2 p=vP.xz;float a=abs(vD);float n1=texture2D(bruit,p*.021).r,n2=texture2D(bruit,p*.11).r;
   vec4 tn=texture2D(terreN,p*.22);vec4 tn2=texture2D(terreN,p.yx*.071+.3);hT=tn.b;vec3 te=texture2D(terre,p*.22).rgb;lave=vec3(0.);hum=0.;if(th<.5){te*=.85+2.1*texture2D(terre,p.yx*.071).r;te=mix(vec3(dot(te,vec3(.4,.45,.15))),te,.78)*vec3(1.42,1.36,1.28);
   float orn=gs(a,.82,.30);te=mix(te,te*vec3(.62,.60,.60),orn*.55);te=mix(te,te*1.35+vec3(.03,.018,.008),gs(a,0.,.42)*.5+gs(a,1.75,.5)*.35);}
   else if(mt.z>.5){/* route goudronn\xE9e : bande us\xE9e, traces, sable qui gagne les bords */te*=1.25+.9*(n1-.5);te=mix(te,te*.72,gs(a,.9,.5)*.6);float us=smoothstep(.25,.6,n2+.35*n1);float li=(1.-smoothstep(.055,.075,a))*step(.45,fract(p.y/7.))+(1.-smoothstep(.05,.07,abs(a-3.05)));te=mix(te,vec3(.62,.58,.50),li*us*.8);}
   else if(th>3.5){te=mix(te*.86,te*vec3(.52,.54,.58),orn_(a));te=mix(te,te*vec3(.72,.66,.60),gs(a,0.,.6)*.35*n1);}
   else{te=te*vec3(2.5,2.25,2.1);te=mix(te,te*.55,gs(a,.82,.30)*.6);}
   vec3 ch=texture2D(champ,p*.13).rgb*(.55+.6*n1);if(th<.5){float far=smoothstep(18.,90.,length(p-cam.xz));float og=texture2D(bruit,p*.0035+vec2(t*.045,t*.018)).r;ch=mix(vec3(dot(ch,vec3(.35,.5,.15))),ch,.78);ch*=mix(.30,.60+.48*smoothstep(.35,.8,og),far);}else ch*=th>3.5?1.05:th>2.5?.95:th>1.5?1.15:1.05;
   float m=smoothstep(3.1,4.3,a+(n2-.5)*1.6+(hT-.5)*.8);for(int i=0;i<4;i++)if(pads[i].z>0.)m*=smoothstep(pads[i].z*.8,pads[i].z,length(p-pads[i].xy)+n2*3.);
   if(th>.5&&th<1.5){hum=smoothstep(.45,.75,n1)*.8;}
   if(th>1.5&&th<2.5){float la=texture2D(bruit,p*.012+.2).b;float lb=texture2D(bruit,p*.05).b;float ve=smoothstep(.955,.995,la+.05*(lb-.5))*smoothstep(7.,16.,a);float pu=.65+.35*sin(t*.8+n1*20.);lave=vec3(2.6,.52,.06)*ve*pu+vec3(.55,.06,.01)*smoothstep(.90,.985,la)*smoothstep(6.,16.,a)*.5;}
   diffuseColor.rgb=mix(te,ch,m);if(vC>.05){float pf=clamp(vC*.05,0.,1.);diffuseColor.rgb=mix(texture2D(terre,vec2(p.x*.2,vP.y*.2)).rgb*vec3(.75,.6,.5),vec3(0.),smoothstep(0.,.55,pf));}tN=vec3((tn.rg-.5)*2.+(tn2.rg-.5)*1.1,0.)*(1.-.75*m)*(1.-smoothstep(25.,120.,length(p-cam.xz))*.6);`,"#include <normal_fragment_maps>":"vec3 wn=normalize(vNormal_());","#include <roughnessmap_fragment>":"float roughnessFactor=mix(roughness,.34,hum);","#include <emissivemap_fragment>":"totalEmissiveRadiance+=lave;"}})),x=g.material.onBeforeCompile;g.material.onBeforeCompile=C=>{x(C),C.fragmentShader=C.fragmentShader.replace("vec3 wn=normalize(vNormal_());","vec3 wn=inverseTransformDirection(normal,viewMatrix);wn=normalize(wn+vec3(tN.x,0.,-tN.y)*.85);normal=normalize((viewMatrix*vec4(wn,0.)).xyz);")},g.frustumCulled=!1,g.receiveShadow=!0,i.add(g);let y=(C=>()=>(C=C*16807%2147483647)/2147483647)(77),w=`attribute vec4 ins;uniform float cote;uniform float av;uniform vec2 vegK;varying float vH;varying float vT;
  vec2 place(out float s){vec2 c=cam.xz+vec2(0.);vec2 dirC=normalize(vec2(-viewMatrix[0].z,-viewMatrix[2].z)+1e-5);c+=dirC*cote*av;vec2 p=mod(ins.xy*cote-c+cote*.5,cote)-cote*.5+c;float d=abs(dRoute(p));float n=textureLod(bruit,p*.11,0.).r;s=smoothstep(3.55,4.7,d+(n-.5)*1.7);for(int i=0;i<4;i++)if(pads[i].z>0.)s*=smoothstep(pads[i].z*.86,pads[i].z,length(p-pads[i].xy)+n*2.);return p;}
  vec3 couche(vec2 p,float h,float k){vec2 v=ventAt(p);float g=textureLod(bruit,p*.0042-v*t*.030,0.).r;float g2=textureLod(bruit,p*.03-v*t*.16,0.).r;float b=(.10+.50*smoothstep(.3,.85,g)+.20*g2)*vent;b=min(b*length(v),1.25);float e=exp(-dot(p-camion.xy,p-camion.xy)*.30)*camion.z;vec2 q=v/(length(v)+.01);float hh=pow(h,1.6);vT=g;return vec3(q.x*b*hh*.95,-(b*b*.42+e*.8)*h*k,q.y*b*hh*.95);}`,S=[],A=[],M=[];function p(C,R,L,O,N,B){let V=new wi;V.index=C.index;for(let J in C.attributes)V.setAttribute(J,C.attributes[J]);let H=new Float32Array(L*4);for(let J=0;J<L;J++)H[J*4]=y(),H[J*4+1]=y(),H[J*4+2]=y()*6.283,H[J*4+3]=y();V.setAttribute("ins",new dn(H,4)),V.instanceCount=L;let W=new gt(V,R);return W.frustumCulled=!1,W.receiveShadow=B,i.add(W),S.push(W.geometry),(R.alphaTest?M:A).push(W),W}{let C=[],R=[],L=[],O=[],N=e>1?8:6;for(let H=0;H<N;H++){let W=y()*6.28,J=Math.sqrt(y())*.46,Y=Math.cos(W)*J,re=Math.sin(W)*J,ve=.8+y()*.32,ge=y()*6.28,Ze=.0075,te=Math.cos(ge)*Ze,ye=Math.sin(ge)*Ze,Re=(y()-.5)*.16,Oe=(y()-.5)*.16,Me=.75+y()*.4,De=C.length/3;for(let St=0;St<3;St++){let Fe=St/2*.84,lt=1-Fe*.4;for(let ut of[-1,1])C.push(Y+Re*Fe*Fe+te*ut*lt,ve*Fe,re+Oe*Fe*Fe+ye*ut*lt),R.push(Me*(.1+.42*Fe),Me*(.065+.285*Fe),Me*(.03+.115*Fe))}O.push(De,De+1,De+2,De+2,De+1,De+3,De+2,De+3,De+4,De+4,De+3,De+5);for(let St of[0,1]){let Fe=Math.cos(ge+St*1.57)*.0135,lt=Math.sin(ge+St*1.57)*.0135;De=C.length/3;for(let[ut,rt]of[[.79,0],[.87,-1],[.87,1],[1.06,0]]){C.push(Y+Re*ut*ut+Fe*rt,ve*ut,re+Oe*ut*ut+lt*rt);let Nt=Me*(ut>.9?1.12:.92);R.push(.6*Nt,.415*Nt,.195*Nt)}O.push(De,De+1,De+2,De+2,De+1,De+3)}}for(let H=0;H<C.length;H+=3)L.push(0,1,0);let B=new _t;B.setAttribute("position",new $e(C,3)),B.setAttribute("normal",new $e(L,3)),B.setAttribute("color",new $e(R,3)),B.setIndex(O);let V=e>1?56:42;p(B,yt(new pi({vertexColors:!0,side:Lt}),{k:"brin",u:{cote:{value:V},av:{value:.4}},vp:w,v:{"#include <begin_vertex>":"float s_;vec2 p_=place(s_);float ca=cos(ins.z),sa=sin(ins.z);float ta=s_*(.82+.36*ins.w)*vegK.y*step(vegK.x,fract(ins.w*7.31))*smoothstep(cote*.5,cote*.40,length(p_-cam.xz-normalize(vec2(-viewMatrix[0].z,-viewMatrix[2].z)+1e-5)*cote*av));vec3 q_=position*vec3(1.,ta,1.);q_.xz=mat2(ca,sa,-sa,ca)*q_.xz;if(ta<.42*vegK.y||creu(p_)>.3)q_=vec3(0.,-9.,0.);vec3 transformed=vec3(p_.x,Hh(p_)+prof(dRoute(p_))-.03,p_.y)+q_;transformed+=couche(p_,q_.y,1.);vH=position.y;"},fp:"varying float vH;varying float vT;uniform vec3 vegA;",f:{"#include <normal_fragment_begin>":"vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;","#include <color_fragment>":"diffuseColor.rgb*=vegA*vColor.rgb*(.80+.45*smoothstep(.3,.8,vT));","#include <emissivemap_fragment>":"totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.72,.42)*.30*smoothstep(.25,1.,vH);"}}),e>2?17e3:e>1?10500:4200,V,.4,e>1)}{let C=new Mn(2.6,1.16,3,3);C.translate(0,.57,0);let R=C.attributes.position,L=C.clone().rotateY(1.57),N=((V,H)=>{let W=new _t;for(let Y of["position","normal","uv"]){let re=V.attributes[Y].itemSize;W.setAttribute(Y,new $e([...V.attributes[Y].array,...H.attributes[Y].array],re))}let J=V.attributes.position.count;return W.setIndex([...V.index.array,...[...H.index.array].map(Y=>Y+J)]),W})(C,L),B=(V,H,W,J)=>p(N,yt(new pi({map:o,side:Lt,alphaTest:.32}),{k:"carte"+J,u:{cote:{value:V},av:{value:H}},vp:w,v:{"#include <begin_vertex>":`float s_;vec2 p_=place(s_);float ca=cos(ins.z),sa=sin(ins.z);float dc=length(p_-cam.xz);float ta=s_*(.80+.32*ins.w)*smoothstep(cote*.5,cote*.38,length(p_-cam.xz-normalize(vec2(-viewMatrix[0].z,-viewMatrix[2].z)+1e-5)*cote*av))${J?"*smoothstep(12.,20.,dc)*step(.55,s_)":"*smoothstep(38.,55.,dc)*step(.55,s_)"};vec3 q_=position*vec3(${J?"1.":"2.2"},ta,${J?"1.":"2.2"});q_.xz=mat2(ca,sa,-sa,ca)*q_.xz;if(ta<.05)q_=vec3(0.,-9.,0.);vec3 transformed=vec3(p_.x,Hh(p_)+prof(dRoute(p_))-.05,p_.y)+q_;transformed+=couche(p_,q_.y,1.);vH=position.y;`,"#include <beginnormal_vertex>":"vec3 objectNormal=vec3(0.,1.,0.);"},fp:"varying float vH;varying float vT;",f:{"#include <normal_fragment_begin>":"vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;","#include <map_fragment>":"vec4 mt=texture2D(map,vMapUv);mt.a*=1.+.35*max(0.,log2(length(fwidth(vMapUv)*1024.)));diffuseColor=vec4(mix(vec3(dot(mt.rgb,vec3(.35,.5,.15))),mt.rgb,.80)*vec3(.80,.76,.80)*(.82+.5*smoothstep(.3,.8,vT)),mt.a);","#include <emissivemap_fragment>":"totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.72,.42)*.26*smoothstep(.3,1.,vH);"}}),W,V,H,!1);B(e>1?84:64,.42,e>2?5200:e>1?3600:1900,1),B(300,.45,e>2?6500:e>1?4200:1800,0)}let _=new gt(new ir(1,48,32),new Yt({side:Sn,depthWrite:!1,uniforms:{...Ie},vertexShader:"varying vec3 vd;void main(){vd=position;vec4 q=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position*900.,1.);gl_Position=q.xyww;}",fragmentShader:Ri+`varying vec3 vd;
  float nu(vec2 p){return texture2D(bruit,p).r*.62+texture2D(bruit,p*2.7+.3).r*.26+texture2D(bruit,p*7.1).b*.12;}
  void main(){vec3 d=normalize(vd);vec3 hz=horizon(d);float y=max(d.y,0.);vec2 pl=cam.xz+d.xz*(330./(y+.075));vec2 r=pl-tor.xy*swk;float l=length(r);float an=2.6*exp(-l/420.)+t*.05*exp(-l/500.)+l*.0006;an*=swk;float c=cos(an),s=sin(an);vec2 q=mat2(c,s,-s,c)*r;
   float a=atan(q.y,q.x);vec2 st=vec2(a*.95493,log(l+60.)*.55-t*.004);float n=nu(q*.00065+vec2(t*.0012,0.));float n2=texture2D(bruit,q*vec2(.0019,.0007)+n*.12).b;float ra=nu(st*vec2(1.,.8));float k=mix(n,ra,.55*exp(-l/700.)*swk);
   float br=smoothstep(.30,.85,k)*.75+.25*n2;float coteS=smoothstep(-.8,1.,dot(normalize(d.xz+1e-5),azB));
   vec3 som=nuA,cla=mix(nuB,nuC,coteS);vec3 cl=mix(som,cla,br*br*.9+.05);cl*=1.-.55*exp(-l*l/(260.*260.))*swk;if(volc.w>0.){float vv=max(0.,dot(d,normalize(volc.xzy+1e-4)));cl+=vec3(.62,.13,.03)*pow(vv,9.)*(.12+.9*k*k)*volc.w;}cl+=hzB*vec3(.10,.07,.05)*coteS*smoothstep(.45,.05,y);
   float bande=smoothstep(.015,.17,y+(k-.5)*.075-.03*coteS);vec3 col=mix(hz,cl,bande);
   vec3 ed=normalize(eclair.xyz+1e-4);col+=eclair.w*(vec3(.55,.62,.85)*pow(max(0.,dot(d,ed)),18.)*(.35+k)*2.2+vec3(.05,.055,.07));
   gl_FragColor=vec4(col,1.);}`}));return _.frustumCulled=!1,_.renderOrder=-5,i.add(_),{maj(C){m.value=Math.round(C.z/.25)*.25},T:v,brins:A,cartesB:M,sol:g,ciel:_,bruit:t,alleger(){for(let C of S)C.instanceCount=Math.max(700,C.instanceCount*.72|0)}}}function sm(i,e,t){let n={...Ie,force:{value:1},opa:{value:1}},s=e>2?48:e>1?34:20,r=new gt(new Mn(1,1),new Yt({transparent:!0,depthWrite:!1,uniforms:n,vertexShader:"varying vec3 vW;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:Ri+`varying vec3 vW;uniform vec3 sun;uniform float force,opa;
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
  float dist=length(ro.xz);float f=1.-exp(-dist*dens*.26);vec3 hz=horizon(rd);col=mix(col,hz*al,f);float op=opa;al*=op*(1.-.25*f);gl_FragColor=vec4(col*op,al);}`,blending:oo,blendSrc:ao,blendDst:hr,premultipliedAlpha:!0}));r.frustumCulled=!1,r.renderOrder=20,i.add(r);let o=e>2?900:e>1?600:260,a=new wi,l=new At(1,1,1);a.index=l.index;for(let d in l.attributes)a.setAttribute(d,l.attributes[d]);let c=new Float32Array(o*4),u=new Float32Array(o*4);for(let d=0;d<o;d++){c[d*4]=Math.random(),c[d*4+1]=Math.random()**1.7,c[d*4+2]=Math.random()*6.283,c[d*4+3]=Math.random();let m=Math.random();u[d*4]=.12+.3*Math.random(),u[d*4+1]=.05+.08*Math.random(),u[d*4+2]=m<.12?1.6+Math.random()*1.6:.7+2.4*Math.random(),m<.12&&(u[d*4]=1.2+Math.random()),u[d*4+3]=Math.random()}a.setAttribute("ia",new dn(c,4)),a.setAttribute("ib",new dn(u,4));let f=new gt(a,yt(new pi({map:t}),{k:"deb",u:{force:n.force,opa:n.opa},vp:"attribute vec4 ia,ib;uniform float force,opa;varying float vR;mat3 rot(vec3 a,float g){float c=cos(g),s=sin(g),o=1.-c;return mat3(c+a.x*a.x*o,a.y*a.x*o+a.z*s,a.z*a.x*o-a.y*s,a.x*a.y*o-a.z*s,c+a.y*a.y*o,a.z*a.y*o+a.x*s,a.x*a.z*o+a.y*s,a.y*a.z*o-a.x*s,c+a.z*a.z*o);}",v:{"#include <beginnormal_vertex>":"float r_=tor.w*(1.0+3.1*sqrt(ia.x));float w_=force*26./(r_+6.)*(.7+.5*ia.w);float an_=ia.z+t*w_*.9;float h_=tor.w*4.6*ia.y*(.55+.45*sin(t*.5*(.4+ia.w)+ia.z*3.))+1.5+2.*sin(t+ia.z*9.);mat3 M_=rot(normalize(vec3(ia.x-.5,ia.y-.3,ia.w-.5)+.01),t*(2.+5.*ib.w)+ia.z);vec3 objectNormal=M_*normal;","#include <begin_vertex>":"vec3 transformed=M_*(position*ib.xyz*opa)+vec3(tor.x+cos(an_)*r_,Hh(tor.xy)+h_,tor.y+sin(an_)*r_);vR=ib.w;"},fp:"varying float vR;",f:{"#include <map_fragment>":"diffuseColor.rgb=texture2D(map,vMapUv).rgb*mix(vec3(.75,.62,.5),vec3(1.05,.42,.30),step(.6,vR));"}}));f.frustumCulled=!1,i.add(f);let h=new U;return{m:r,deb:f,u:n,maj(d){let m=Ie.tor.value;h.set(d.position.x-m.x,0,d.position.z-m.y);let v=h.length();if(r.position.set(m.x-10,120,m.y+6),r.scale.set(Vy(m.w,v),260,1),r.rotation.set(0,Math.atan2(h.x,h.z),0),v<m.w*4){let g=new U;d.getWorldDirection(g),r.position.copy(d.position).addScaledVector(g,12),r.scale.set(80,80,1),r.quaternion.copy(d.quaternion)}}}}var Vy=(i,e)=>Math.max(420,i*14+160);function xi(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new _t;l.morphTargetsRelative=a;let c=0;for(let u=0;u<i.length;++u){let f=i[u],h=0,d=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in f.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(f.attributes[m]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in f.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[m].length!==i[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;o[m]===void 0&&(o[m]=[]),o[m].push(f.morphAttributes[m]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=f.index.count;else if(f.attributes.position!==void 0)m=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,u),c+=m}}if(t){let u=0,f=[];for(let h=0;h<i.length;++h){let d=i[h].index;for(let m=0;m<d.count;++m)f.push(d.getX(m)+u);u+=i[h].attributes.position.count}l.setIndex(f)}for(let u in r){let f=rm(r[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,f)}for(let u in o){let f=o[u][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let h=0;h<f;++h){let d=[];for(let v=0;v<o[u].length;++v)d.push(o[u][v][h]);let m=rm(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(m)}}}return l}function rm(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let u=i[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=u.isInterleavedBufferAttribute?In:u.gpuType;if(s===-1&&(s=f),s!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let o=new e(r),a=new qt(o,t,n),l=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let f=l/t;for(let h=0,d=u.count;h<d;h++)for(let m=0;m<t;m++){let v=u.getComponent(h,m);a.setComponent(h+f,m,v)}}else o.set(u.array,l);l+=u.count*t}return s!==void 0&&(a.gpuType=s),a}var lm=new Float64Array(1),om=new Int32Array(lm.buffer);function cm(i,e=1e-4){e=Math.max(e,Number.EPSILON);let t=i.getIndex(),n=Object.values(i.attributes),s=0;for(let M of n)s+=M.itemSize;let r=n.length>0?n[0].count:0,o=t?t.count:r,a=e*.5,l=Math.pow(10,Math.log10(1/e)),c=a*l,u=new Float64Array(r*s),f=0;for(let M of n){let p=M.itemSize;for(let _=0;_<r;_++)for(let C=0;C<p;C++){let R=Math.trunc(M.getComponent(_,C)*l+c)+0;u[_*s+f+C]=R===R?R:.5}f+=p}let h=1;for(;h<r*2;)h<<=1;let d=h-1,m=new Uint32Array(h).fill(4294967295),v=new Uint32Array(r).fill(4294967295),g=new Uint32Array(r),x=new Uint32Array(o),y=0;for(let M=0;M<o;M++){let p=t?t.getX(M):M,_=v[p];if(_===4294967295){let C=p*s,R=-2128831035;for(let O=0;O<s;O++)lm[0]=u[C+O],R^=om[0]^om[1],R=Math.imul(R,2654435761),R^=R>>>16;R=Math.imul(R,2246822507),R^=R>>>13,R=Math.imul(R,3266489909),R^=R>>>16;let L=R&d;for(;;){let O=m[L];if(O===4294967295){g[y]=p,_=y++,m[L]=p;break}let N=O*s,B=!0;for(let V=0;V<s;V++)if(u[N+V]!==u[C+V]){B=!1;break}if(B){_=v[O];break}L=L+1&d}v[p]=_}x[M]=_}let w=g.subarray(0,y),S=new Map,A=i.clone();for(let M in i.attributes)A.setAttribute(M,am(i.attributes[M],w,S));for(let M in i.morphAttributes)A.morphAttributes[M]=i.morphAttributes[M].map(p=>am(p,w,S));return A.setIndex(y>65535?new Js(x.buffer,1):new Ks(x,1)),A}function Vh(i,e){if(e===fh)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===ho||e===ma){let t=i.getIndex();if(t===null){let r=[],o=i.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)r.push(a);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===ho)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function am(i,e,t=new Map){let n=i.isInterleavedBufferAttribute,s=n?i.data:i,r=n?s.stride:i.itemSize,o=n?t.get(s):void 0;if(o===void 0){let l=new s.array.constructor(e.length*r);for(let c=0;c<e.length;c++)for(let u=0;u<r;u++)l[c*r+u]=s.array[e[c]*r+u];o=n?new s.constructor(l,r,s.meshPerAttribute):new i.constructor(l,i.itemSize,i.normalized,i.meshPerAttribute),o.setUsage(s.usage),n&&t.set(s,o)}let a=n?new i.constructor(o,i.itemSize,i.offset,i.normalized):o;return a.name=i.name,n||(a.gpuType=i.gpuType),a}function um(i){let e=new Map,t=new Map,n=i.clone();return hm(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function hm(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)hm(i.children[n],e.children[n],t)}var kc=class extends Oi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Jh(t)}),this.register(function(t){return new $h(t)}),this.register(function(t){return new jh(t)}),this.register(function(t){return new lf(t)}),this.register(function(t){return new cf(t)}),this.register(function(t){return new uf(t)}),this.register(function(t){return new ef(t)}),this.register(function(t){return new tf(t)}),this.register(function(t){return new nf(t)}),this.register(function(t){return new sf(t)}),this.register(function(t){return new Kh(t)}),this.register(function(t){return new rf(t)}),this.register(function(t){return new Qh(t)}),this.register(function(t){return new af(t)}),this.register(function(t){return new of(t)}),this.register(function(t){return new Yh(t)}),this.register(function(t){return new Gc(t,pt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Gc(t,pt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new hf(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=cs.extractUrlBase(e);o=cs.resolveURL(c,this.path)}else o=cs.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new to(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===gm){try{o[pt.KHR_BINARY_GLTF]=new ff(e)}catch(f){s&&s(f);return}r=JSON.parse(o[pt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new _f(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let f=this.pluginCallbacks[u](c);f.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[f.name]=f,o[f.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let f=r.extensionsUsed[u],h=r.extensionsRequired||[];switch(f){case pt.KHR_MATERIALS_UNLIT:o[f]=new Zh;break;case pt.KHR_DRACO_MESH_COMPRESSION:o[f]=new df(r,this.dracoLoader);break;case pt.KHR_TEXTURE_TRANSFORM:o[f]=new pf;break;case pt.KHR_MESH_QUANTIZATION:o[f]=new mf;break;default:h.indexOf(f)>=0&&a[f]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+f+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function Wy(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function $t(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var pt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Yh=class{constructor(e){this.parser=e,this.name=pt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,u=new Pe(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],Un);let f=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Cs(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new ar(u),c.distance=f;break;case"spot":c=new or(u),c.distance=f,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Xi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},Zh=class{constructor(){this.name=pt.KHR_MATERIALS_UNLIT}getMaterialType(){return Qn}extendParams(e,t,n){let s=[];e.color=new Pe(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Un),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Xt))}return Promise.all(s)}},Kh=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=$t(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Jh=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return $t(this.parser,e,this.name)!==null?Fn:null}extendMaterialParams(e,t){let n=$t(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ae(r,r)}return Promise.all(s)}},$h=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return $t(this.parser,e,this.name)!==null?Fn:null}extendMaterialParams(e,t){let n=$t(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},jh=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return $t(this.parser,e,this.name)!==null?Fn:null}extendMaterialParams(e,t){let n=$t(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Qh=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return $t(this.parser,e,this.name)!==null?Fn:null}extendMaterialParams(e,t){let n=$t(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},ef=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_SHEEN}getMaterialType(e){return $t(this.parser,e,this.name)!==null?Fn:null}extendMaterialParams(e,t){let n=$t(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new Pe(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Un)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Xt)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},tf=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return $t(this.parser,e,this.name)!==null?Fn:null}extendMaterialParams(e,t){let n=$t(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},nf=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_VOLUME}getMaterialType(e){return $t(this.parser,e,this.name)!==null?Fn:null}extendMaterialParams(e,t){let n=$t(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Pe().setRGB(r[0],r[1],r[2],Un),Promise.all(s)}},sf=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_IOR}getMaterialType(e){return $t(this.parser,e,this.name)!==null?Fn:null}extendMaterialParams(e,t){let n=$t(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},rf=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return $t(this.parser,e,this.name)!==null?Fn:null}extendMaterialParams(e,t){let n=$t(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Pe().setRGB(r[0],r[1],r[2],Un),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Xt)),Promise.all(s)}},of=class{constructor(e){this.parser=e,this.name=pt.EXT_MATERIALS_BUMP}getMaterialType(e){return $t(this.parser,e,this.name)!==null?Fn:null}extendMaterialParams(e,t){let n=$t(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},af=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return $t(this.parser,e,this.name)!==null?Fn:null}extendMaterialParams(e,t){let n=$t(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},lf=class{constructor(e){this.parser=e,this.name=pt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},cf=class{constructor(e){this.parser=e,this.name=pt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},uf=class{constructor(e){this.parser=e,this.name=pt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},Gc=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,u=s.count,f=s.byteStride,h=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,f,h,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(u*f);return o.decodeGltfBuffer(new Uint8Array(d),u,f,h,s.mode,s.filter),d})})}else return null}},hf=class{constructor(e){this.name=pt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==vi.TRIANGLES&&c.mode!==vi.TRIANGLE_STRIP&&c.mode!==vi.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(u=>(l[c]=u,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let u=c.pop(),f=u.isGroup?u.children:[u],h=c[0].count,d=[];for(let m of f){let v=new Ke,g=new U,x=new Jt,y=new U(1,1,1),w=new fi(m.geometry,m.material,h);for(let A=0;A<h;A++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,A),l.ROTATION&&x.fromBufferAttribute(l.ROTATION,A),l.SCALE&&y.fromBufferAttribute(l.SCALE,A),w.setMatrixAt(A,v.compose(g,x,y));let S=null;for(let A in l)if(A==="_COLOR_0"){let M=l[A];w.instanceColor=new dn(M.array,M.itemSize,M.normalized)}else if(A!=="TRANSLATION"&&A!=="ROTATION"&&A!=="SCALE"){if(S===null){let p=w.geometry;S=new _t,S.name=p.name;for(let _ in p.attributes)S.setAttribute(_,p.attributes[_]);for(let _ in p.morphAttributes)S.morphAttributes[_]=p.morphAttributes[_];p.index!==null&&S.setIndex(p.index),S.morphTargetsRelative=p.morphTargetsRelative;for(let _ of p.groups)S.addGroup(_.start,_.count,_.materialIndex);p.boundingBox!==null&&(S.boundingBox=p.boundingBox.clone()),p.boundingSphere!==null&&(S.boundingSphere=p.boundingSphere.clone()),S.drawRange.start=p.drawRange.start,S.drawRange.count=p.drawRange.count,S.userData=Object.assign({},p.userData),w.geometry=S}let M=l[A];S.setAttribute(A,new dn(M.array,M.itemSize,M.normalized))}Wt.prototype.copy.call(w,m),this.parser.assignFinalMaterial(w),d.push(w)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}},gm="glTF",Sa=12,fm={JSON:1313821514,BIN:5130562},ff=class{constructor(e){this.name=pt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Sa),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==gm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Sa,r=new DataView(e,Sa),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===fm.JSON){let c=new Uint8Array(e,Sa+o,a);this.content=n.decode(c)}else if(l===fm.BIN){let c=Sa+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},df=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=pt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let u in o){let f=xf[u]||u.toLowerCase();a[f]=o[u]}for(let u in e.attributes){let f=xf[u]||u.toLowerCase();if(o[u]!==void 0){let h=n.accessors[e.attributes[u]],d=xo[h.componentType];c[f]=d.name,l[f]=h.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(f,h){s.decodeDracoFile(u,function(d){for(let m in d.attributes){let v=d.attributes[m],g=l[m];g!==void 0&&(v.normalized=g)}f(d)},a,c,Un,h)})})}},pf=class{constructor(){this.name=pt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},mf=class{constructor(){this.name=pt.KHR_MESH_QUANTIZATION}},Vc=class extends Fi{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,u=s-t,f=(n-t)/u,h=f*f,d=h*f,m=e*c,v=m-c,g=-2*d+3*h,x=d-h,y=1-g,w=x-h+f;for(let S=0;S!==a;S++){let A=o[v+S+a],M=o[v+S+l]*u,p=o[m+S+a],_=o[m+S]*u;r[S]=y*A+w*M+g*p+x*_}return r}},Xy=new Jt,gf=class extends Vc{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return Xy.fromArray(r).normalize().toArray(r),r}},vi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},xo={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},dm={9728:Ht,9729:nn,9984:lo,9985:Yl,9986:la,9987:Hi},pm={33071:ai,33648:Gr,10497:ui},Wh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},xf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ns={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},qy={CUBICSPLINE:void 0,LINEAR:qs,STEP:Xs},Xh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Yy(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Tt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Bi})),i.DefaultMaterial}function pr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Xi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Zy(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,u=e.length;c<u;c++){let f=e[c];if(f.POSITION!==void 0&&(n=!0),f.NORMAL!==void 0&&(s=!0),f.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],l=[];for(let c=0,u=e.length;c<u;c++){let f=e[c];if(n){let h=f.POSITION!==void 0?t.getDependency("accessor",f.POSITION):i.attributes.position;o.push(h)}if(s){let h=f.NORMAL!==void 0?t.getDependency("accessor",f.NORMAL):i.attributes.normal;a.push(h)}if(r){let h=f.COLOR_0!==void 0?t.getDependency("accessor",f.COLOR_0):i.attributes.color;l.push(h)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let u=c[0],f=c[1],h=c[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=f),r&&(i.morphAttributes.color=h),i.morphTargetsRelative=!0,i})}function Ky(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Jy(i){let e,t=i.extensions&&i.extensions[pt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+qh(t.attributes):e=i.indices+":"+qh(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+qh(i.targets[n]);return e}function qh(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function vf(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function $y(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var jy=new Ke,_f=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Wy,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?(this.textureLoader=new sr(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new ra(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new to(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return pr(r,a,s),Xi(a,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,u]of o.children.entries())r(u,a.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[pt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(cs.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=Wh[s.type],a=xo[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new qt(c,o,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=Wh[s.type],c=xo[s.componentType],u=c.BYTES_PER_ELEMENT,f=u*l,h=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,m=s.normalized===!0,v,g;if(d&&d!==f){let x=Math.floor(h/d),y="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+x+":"+s.count,w=t.cache.get(y);w||(v=new c(a,x*d,s.count*d/u),w=new $s(v,d/u),t.cache.add(y,w)),g=new Ts(w,l,h%d/u,m)}else a===null?v=new c(s.count*l):v=new c(a,h,s.count*l),g=new qt(v,l,m);if(s.sparse!==void 0){let x=Wh.SCALAR,y=xo[s.sparse.indices.componentType],w=s.sparse.indices.byteOffset||0,S=s.sparse.values.byteOffset||0,A=new y(o[1],w,s.sparse.count*x),M=new c(o[2],S,s.sparse.count*l);a!==null&&(g=new qt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let p=0,_=A.length;p<_;p++){let C=A[p];if(g.setX(C,M[p*l]),l>=2&&g.setY(C,M[p*l+1]),l>=3&&g.setZ(C,M[p*l+2]),l>=4&&g.setW(C,M[p*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let h=(r.samplers||{})[o.sampler]||{};return u.magFilter=dm[h.magFilter]||nn,u.minFilter=dm[h.minFilter]||Hi,u.wrapS=pm[h.wrapS]||ui,u.wrapT=pm[h.wrapT]||ui,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Ht&&u.minFilter!==nn,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let o=s.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1,u;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)u=n.getDependency("bufferView",o.bufferView).then(function(h){return new Promise(function(d,m){t.parse(h,d,m)})});else{if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(h){c=!0;let d=new Blob([h],{type:o.mimeType});return l=a.createObjectURL(d),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(l).then(function(h){return new Promise(function(d,m){let v=d;t.isImageBitmapLoader===!0&&(v=function(g){let x=new hn(g);x.needsUpdate=!0,d(x)}),t.load(cs.resolveURL(h,r.path),v,void 0,m)})})}let f=u.then(function(h){return c===!0&&a.revokeObjectURL(l),Xi(h,o),h.userData.mimeType=o.mimeType||$y(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),h});return this.sourceCache[e]=f,f}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[pt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[pt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[pt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new jr,Rn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new ns,Rn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Tt}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[pt.KHR_MATERIALS_UNLIT]){let f=s[pt.KHR_MATERIALS_UNLIT];o=f.getMaterialType(),c.push(f.extendParams(a,r,t))}else{let f=r.pbrMetallicRoughness||{};if(a.color=new Pe(1,1,1),a.opacity=1,Array.isArray(f.baseColorFactor)){let h=f.baseColorFactor;a.color.setRGB(h[0],h[1],h[2],Un),a.opacity=h[3]}f.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",f.baseColorTexture,Xt)),a.metalness=f.metallicFactor!==void 0?f.metallicFactor:1,a.roughness=f.roughnessFactor!==void 0?f.roughnessFactor:1,f.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",f.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",f.metallicRoughnessTexture))),o=this._invokeOne(function(h){return h.getMaterialType&&h.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(h){return h.extendMaterialParams&&h.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Lt);let u=r.alphaMode||Xh.OPAQUE;if(u===Xh.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===Xh.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Qn&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Ae(1,1),r.normalTexture.scale!==void 0)){let f=r.normalTexture.scale;a.normalScale.set(f,f)}if(r.occlusionTexture!==void 0&&o!==Qn&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Qn){let f=r.emissiveFactor;a.emissive=new Pe().setRGB(f[0],f[1],f[2],Un)}return r.emissiveTexture!==void 0&&o!==Qn&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Xt)),Promise.all(c).then(function(){let f=new o(a);return r.name&&(f.name=r.name),Xi(f,r),t.associations.set(f,{materials:e}),r.extensions&&pr(s,f,r),f})}createUniqueName(e){let t=Ot.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[pt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return mm(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],u=Jy(c),f=s[u];if(f)o.push(f.promise);else{let h;c.extensions&&c.extensions[pt.KHR_DRACO_MESH_COMPRESSION]?h=r(c):h=mm(new _t,c,t),c.mode===vi.TRIANGLE_STRIP?h=h.then(d=>Vh(d,ma)):c.mode===vi.TRIANGLE_FAN&&(h=h.then(d=>Vh(d,ho))),s[u]={primitive:c,promise:h},o.push(h)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let u=o[l].material===void 0?Yy(this.cache):this.getDependency("material",o[l].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(async function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],f=[];for(let d=0,m=u.length;d<m;d++){let v=u[d],g=o[d],x,y=c[d];if(g.mode===vi.TRIANGLES||g.mode===vi.TRIANGLE_STRIP||g.mode===vi.TRIANGLE_FAN||g.mode===void 0){let w=r.isSkinnedMesh===!0,S=v.hasAttribute("skinIndex")&&v.hasAttribute("skinWeight");w&&S===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),x=w&&S?new Yo(v,y):new gt(v,y),x.isSkinnedMesh===!0&&x.normalizeSkinWeights()}else if(g.mode===vi.LINES)x=new As(v,y);else if(g.mode===vi.LINE_STRIP)x=new Qs(v,y);else if(g.mode===vi.LINE_LOOP)x=new Ko(v,y);else if(g.mode===vi.POINTS)x=new er(v,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(x.geometry.morphAttributes).length>0&&Ky(x,r),x.name=t.createUniqueName(r.name||"mesh_"+e),Xi(x,r),g.extensions&&pr(s,x,g),t.assignFinalMaterial(x),f.push(x)}for(let d=0,m=f.length;d<m;d++)t.associations.set(f[d],{meshes:e,primitives:d});if(f.length===1)return r.extensions&&pr(s,f[0],r),f[0];let h=new Kt;r.extensions&&pr(s,h,r),t.associations.set(h,{meshes:e});for(let d=0,m=f.length;d<m;d++)h.add(f[d]);return h})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new an(Pc.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new ls(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Xi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],l=[];for(let c=0,u=o.length;c<u;c++){let f=o[c];if(f){a.push(f);let h=new Ke;r!==null&&h.fromArray(r.array,c*16),l.push(h)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Zo(a,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],u=[];for(let f=0,h=s.channels.length;f<h;f++){let d=s.channels[f],m=s.samplers[d.sampler],v=d.target,g=v.node,x=s.parameters!==void 0?s.parameters[m.input]:m.input,y=s.parameters!==void 0?s.parameters[m.output]:m.output;v.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",x)),l.push(this.getDependency("accessor",y)),c.push(m),u.push(v))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(f){let h=f[0],d=f[1],m=f[2],v=f[3],g=f[4],x=[];for(let w=0,S=h.length;w<S;w++){let A=h[w],M=d[w],p=m[w],_=v[w],C=g[w];if(A===void 0)continue;A.updateMatrix&&A.updateMatrix();let R=n._createAnimationTracks(A,M,p,_,C);if(R)for(let L=0;L<R.length;L++)x.push(R[L])}let y=new na(r,void 0,x);return Xi(y,s),y})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,u=a.length;c<u;c++)o.push(n.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let u=c[0],f=c[1],h=c[2];h!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(h,jy)});for(let d=0,m=f.length;d<m;d++)u.add(f[d]);if(u.userData.pivot!==void 0&&f.length>0){let d=u.userData.pivot,m=f[0];u.pivot=new U().fromArray(d),u.position.x-=d[0],u.position.y-=d[1],u.position.z-=d[2],m.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let u;if(r.isBone===!0?u=new Jr:c.length>1?u=new Kt:c.length===1?u=c[0]:u=new Wt,u!==c[0])for(let f=0,h=c.length;f<h;f++)u.add(c[f]);if(r.name&&(u.userData.name=r.name,u.name=o),Xi(u,r),r.extensions&&pr(n,u,r),r.matrix!==void 0){let f=new Ke;f.fromArray(r.matrix),u.applyMatrix4(f)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let f=s.associations.get(u);s.associations.set(u,{...f})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new Kt;n.name&&(r.name=s.createUniqueName(n.name)),Xi(r,n),n.extensions&&pr(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let u=0,f=l.length;u<f;u++){let h=l[u];h.parent!==null?r.add(um(h)):r.add(h)}let c=u=>{let f=new Map;for(let[h,d]of s.associations)(h instanceof Rn||h instanceof hn)&&f.set(h,d);return u.traverse(h=>{let d=s.associations.get(h);d!=null&&f.set(h,d)}),f};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,l=[];function c(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}Ns[r.path]===Ns.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(a);let u;switch(Ns[r.path]){case Ns.weights:u=rs;break;case Ns.rotation:u=os;break;case Ns.translation:case Ns.scale:u=Rs;break;default:n.itemSize===1?u=rs:u=Rs;break}let f=s.interpolation!==void 0?qy[s.interpolation]:qs,h=this._getArrayFromAccessor(n);for(let d=0,m=l.length;d<m;d++){let v=new u(l[d]+"."+Ns[r.path],t.array,h,f);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(v),o.push(v)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=vf(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof os?gf:Vc;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Qy(i,e,t){let n=e.attributes,s=new jn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new U(l[0],l[1],l[2]),new U(c[0],c[1],c[2])),a.normalized){let u=vf(xo[a.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new U,l=new U;for(let c=0,u=r.length;c<u;c++){let f=r[c];if(f.POSITION!==void 0){let h=t.json.accessors[f.POSITION],d=h.min,m=h.max;if(d!==void 0&&m!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(m[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(m[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(m[2]))),h.normalized){let v=vf(xo[h.componentType]);l.multiplyScalar(v)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new Wn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function mm(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){i.setAttribute(a,l)})}for(let o in n){let a=xf[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return dt.workingColorSpace!==Un&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${dt.workingColorSpace}" not supported.`),Xi(i,e),Qy(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?Zy(i,e.targets,t):i})}var qi=(i,e,t)=>new U(i,e,t),bn=(i=1,e=0)=>e+Math.random()*(i-e),Yi=(i,e)=>{let t=Bn(i),n=Math.hypot(1,t);return[fs(i)+e/n,i-e*t/n]};async function xm(){let[i,e,t,n,s]=await Promise.all([new kc().loadAsync("tex/pickup.glb"),Qt("pick_c.webp",1),Qt("pick_g.webp"),Qt("roue_c.webp",1),Qt("roue_g.webp")]);for(let h of[e,t,n,s])h.flipY=!1;let r=(h,d)=>yt(new Tt({map:h,aoMap:d,roughnessMap:d,metalnessMap:d,roughness:1,metalness:1,envMapIntensity:.9}),{k:"std"}),o={atlas:r(e,t),atlasroue:r(n,s),_verre:yt(new Tt({color:790546,roughness:.08,metalness:0,transparent:!0,opacity:.62,side:Lt,envMapIntensity:2.2}),{k:"std"}),_phare:yt(new Tt({color:16773840,emissive:16769704,emissiveIntensity:9}),{k:"std"}),_feu:yt(new Tt({color:5900806,emissive:16718344,emissiveIntensity:1.6}),{k:"std"})},a={corps:{},roue:{}};i.scene.updateMatrixWorld(!0),i.scene.traverse(h=>{if(!h.isMesh)return;let d=h;for(;d&&!/^(corps|roue)/.test(d.name);)d=d.parent;let m=d.name.startsWith("roue")?"roue":"corps",v=h.material.name.split(".")[0];(a[m][v]=a[m][v]||[]).push(h.geometry)});let l=h=>{let d=new Kt;for(let m in a[h]){let v=a[h][m].map(x=>{for(let y in x.attributes)/^(position|normal|uv)$/.test(y)||x.deleteAttribute(y);return x}),g=new gt(v.length>1?xi(v):v[0],o[m]);g.castShadow=m[0]!=="_",g.receiveShadow=m[0]!=="_",d.add(g)}return d},c=new Kt,u=l("corps");c.add(u);let f=[];for(let[h,d,m]of[[.75,1.42,1],[-.75,1.42,1],[.78,-1.38,0],[-.78,-1.38,0]]){let v=new Kt,g=l("roue");v.position.set(h,.4,d),v.add(g),v.r=g,v.av=m,c.add(v),f.push(v)}return{G:c,corps:u,rs:f,mats:o,epave(){let h=new Kt,d=l("corps");h.add(d);for(let m of f){let v=l("roue");v.position.copy(m.position),h.add(v)}return h}}}var yf=(i=128,e=2)=>{let t=document.createElement("canvas");t.width=t.height=i;let n=t.getContext("2d"),s=n.createRadialGradient(i/2,i/2,0,i/2,i/2,i/2);for(let r=0;r<=8;r++)s.addColorStop(r/8,`rgba(255,255,255,${(1-r/8)**e})`);return n.fillStyle=s,n.fillRect(0,0,i,i),new tr(t)};function eM(){let e=document.createElement("canvas");e.width=e.height=256;let t=e.getContext("2d");for(let s=0;s<70;s++){let r=Math.random()*6.28,o=Math.random()**.7*70,a=18+Math.random()*34,l=256/2+Math.cos(r)*o,c=256/2+Math.sin(r)*o,u=t.createRadialGradient(l,c,0,l,c,a),f=150+Math.random()*105|0;u.addColorStop(0,`rgba(${f},${f},${f},.20)`),u.addColorStop(1,`rgba(${f},${f},${f},0)`),t.fillStyle=u,t.fillRect(0,0,256,256)}let n=new tr(e);return n.colorSpace=Xt,n}async function vm(i,e){let[t,n,s]=await Promise.all([Qt("asphalte.jpg",1),Qt("neige.jpg",1),Qt("scorie.jpg",1)]),[r,o,a,l]=await Promise.all([Qt("bois.jpg",1),Qt("champ.jpg",1),Qt("beton.jpg",1),Qt("terre.jpg",1)]);l.repeat.set(9,4);let c=yt(new Tt({map:r,roughness:.9}),{k:"std"}),u=yt(new Tt({map:r,roughness:.9}),{k:"std"}),f=yt(new Tt({color:4866618,roughness:.6,metalness:.6}),{k:"std"}),h=(j,I,X=1)=>{let Q=new gt(j,I);return Q.castShadow=!!X,Q.receiveShadow=!0,Q},d=12,m=42,v=[],g=xi([new Cn(.12,.17,9.6,9).translate(0,4.8,0),new At(2.3,.13,.13).translate(0,8.9,0),new At(1,.08,.08).rotateZ(.7).translate(-.42,8.5,.05),new At(1,.08,.08).rotateZ(-.7).translate(.42,8.5,.05)]),x=xi([-1.05,0,1.05].map(j=>new Cn(.05,.075,.2,8).translate(j,9.06,0))),y=new Cn(.24,.24,.72,12).translate(.42,7.5,0);for(let j=0;j<d;j++){let I=new Kt;I.add(h(g,c),h(x,f,0)),j%4===1&&I.add(h(y,f)),I.i=-1,i.add(I),v.push(I)}let w=9,S=new _t,A=new Float32Array((d-1)*3*w*6);S.setAttribute("position",new qt(A,3));let M=new As(S,yt(new ns({color:920330}),{k:"std"}));M.frustumCulled=!1,i.add(M);let p=e>1?70:40,_=3.4,C=new fi(new At(.11,1.35,.1).translate(0,.62,0),c,p);C.castShadow=!0,C.frustumCulled=!1,i.add(C);let R=new _t,L=new Float32Array((p-1)*3*6);R.setAttribute("position",new qt(L,3));let O=new As(R,yt(new ns({color:2760987}),{k:"std"}));O.frustumCulled=!1,i.add(O);let N=j=>{let I=Math.sin(j*127.1)*43758.5453;return I-Math.floor(I)},B=new Ke,V=new Jt,H=new fn,W=qi(1,1,1),J=qi(),Y=qi(),re=null,ve=new Map,ge=[];{let j=(k,G,ie,he,ue,Ue,ot=0,Ut=0,rn=0,Bt=0)=>ge.push({p:qi(k,G,ie),s:qi(he,ue,Ue),r:new fn(ot,Ut,rn),t:Bt}),ne=[[6.2,4.4],[4.960000000000001,6.9],[.12400000000000001,8.7]],ee=k=>{k=Math.abs(k);for(let G=0;G<2;G++){let[ie,he]=ne[G],[ue,Ue]=ne[G+1];if(k<=ie&&k>=ue)return he+(Ue-he)*(ie-k)/(ie-ue)}return ne[2][1]};for(let k of[1,-1]){for(let G=-6.2+.2;G<6.2;G+=.44){let ie=ee(G)-.12;k>0&&Math.abs(G)<1.75?ie>4&&j(G,(ie+3.7)/2,k*8.5,.4,ie-3.7,.05,0,0,bn(.02,-.02),1):Math.random()>.06&&j(G,ie/2,k*8.5,.4,ie*(Math.random()<.1?.8:1),.05,0,0,bn(.015,-.015),1)}for(let G=-8.5+.2;G<8.5;G+=.44)Math.random()>.07&&j(k*6.2,4.4/2,G,.05,4.4*(Math.random()<.08?.75:1),.4,bn(.015,-.015),0,0,1);for(let G=0;G<2;G++){let[ie,he]=ne[G],[ue,Ue]=ne[G+1],ot=Math.hypot(ie-ue,Ue-he),Ut=Math.atan2(Ue-he,ie-ue),rn=G?7:4;for(let Bt=0;Bt<rn;Bt++)for(let Vn=-8.5-.2;Vn<8.5+.2;Vn+=2.15){let vs=(Bt+.5)/rn;Math.random()>.1&&j(k*(ie+(ue-ie)*vs),he+(Ue-he)*vs+.08,Vn+1.05,ot/rn*1.12,.05,2.12,0,0,-k*(Ut-.05),2)}}}for(let k=-8.5+.15;k<=8.5;k+=2.8)for(let G of[1,-1])j(G*(6.2-.2),4.4/2,k,.2,4.4,.2,0,0,0,0),j(G*6.2*.9,4.4+1.2,k,.16,2.75,.16,0,0,G*.46,0),j(G*6.2*.4,4.4+3.3,k,5,.16,.16,0,0,-G*.345,0);for(let k of[.4,4.4]){j(0,k,-8.5+.12,6.2*2,.18,.14,0,0,0,0);for(let G of[1,-1])j(G*(6.2-.12),k,0,.14,.18,8.5*2,0,0,0,0)}let ce=8.5+.05;for(let k of[1,-1])j(k*3.9,4.4-.1,ce,4.3,.2,.06,0,0,0,3),j(k*1.78,1.9,ce,.2,3.8,.06,0,0,0,3),j(k*3.9,.15,ce,4.3,.2,.06,0,0,0,3),j(k*3.9,2.1,ce,.18,5.7,.05,0,0,.8,3),j(k*3.9,2.1,ce,.18,5.7,.05,0,0,-.8,3);j(0,3.75,ce,3.7,.2,.06,0,0,0,3),j(0,6.4,ce,1.4,1.5,.05,0,0,0,4)}let Ze=2,te=[],ye=new At(1,1,1);for(let j=0;j<Ze;j++){let I=new fi(ye,u,ge.length);I.castShadow=I.receiveShadow=!0,I.frustumCulled=!1;let X=new Pe;ge.forEach((Q,ne)=>{let ee=bn(1.15,.75);Q.t===1?X.setRGB(1.15*ee,.36*ee,.27*ee):Q.t===2?X.setRGB(.62*ee,.54*ee,.48*ee):Q.t===3?X.setRGB(1.75*ee,1.6*ee,1.4*ee):Q.t===4?X.setRGB(.12,.1,.09):X.setRGB(.85*ee,.72*ee,.6*ee),Q.t===1&&Math.random()<.22&&X.setRGB(.95*ee,.72*ee,.58*ee),I.setColorAt(ne,X)}),i.add(I),te.push({im:I,etat:0,P:ge.map(Q=>({p:qi(),v:qi(),q:new Jt,w:qi(),t:0,l:0})),z:-1e9,poser(Q,ne,ee){let[ce,k]=Yi(Q,ne);this.x=ce,this.z=k,this.d=ne,this.etat=0;let G=Yn(ce,k)-.05,ie=new Ke().compose(qi(ce,G,k),new Jt().setFromEuler(new fn(0,ee,0)),W);ge.forEach((he,ue)=>{B.compose(he.p,V.setFromEuler(he.r),he.s).premultiply(ie),I.setMatrixAt(ue,B);let Ue=this.P[ue];Ue.p.copy(he.p).applyMatrix4(ie),Ue.q.setFromEuler(he.r).premultiply(new Jt().setFromEuler(new fn(0,ee,0))),Ue.l=0}),I.instanceMatrix.needsUpdate=!0,I.visible=!0,Ie.pads.value[j].set(ce,k,13)},eclate(Q=1){if(this.etat)return;this.etat=1,this.age=0;let ne=Ie.tor.value;ge.forEach((ee,ce)=>{let k=this.P[ce];k.t=(ee.t===2?bn(1.1):ee.t===4?bn(.8):bn(2.4,.5))*(.7+.6*(1-ee.p.y/9)),ee.t===0&&(k.t+=1.2+bn(1.2)),k.v.set(0,0,0),k.w.set(bn(8,-8),bn(8,-8),bn(8,-8))})},maj(Q){if(this.etat!==1)return;this.age+=Q;let ne=Ie.tor.value,ee=0;for(let ce=0;ce<ge.length;ce++){let k=this.P[ce],G=ge[ce];if(this.age<k.t){ee++,k.t-this.age<.5&&G.t<4&&(J.copy(k.p),J.x+=bn(.05,-.05),B.compose(J,k.q,G.s),I.setMatrixAt(ce,B));continue}let ie=ne.x-k.p.x,he=ne.y-k.p.z,ue=Math.hypot(ie,he)+.1,Ue=ie/ue,ot=he/ue,Ut=Math.min(1,90/(ue+30)),rn=k.p.y<90?1:0;k.v.x+=((-ot*.75+Ue*.85)*42*Ut-k.v.x)*Q*1.7,k.v.z+=((Ue*.75+ot*.85)*42*Ut-k.v.z)*Q*1.7,k.v.y+=((rn?16*Ut+bn(9,-5):-4)-k.v.y)*Q*1.5,ue<ne.w*1.6&&(k.v.x-=Ue*60*Q,k.v.z-=ot*60*Q),k.p.addScaledVector(k.v,Q);let Bt=Yn(k.p.x,k.p.z);k.p.y<Bt+.1&&(k.p.y=Bt+.1,k.v.y=Math.abs(k.v.y)*.3);let Vn=k.w.length();V.setFromAxisAngle(J.copy(k.w).divideScalar(Vn+1e-6),Vn*Q),k.q.premultiply(V),ee++,B.compose(k.p,k.q,G.s),I.setMatrixAt(ce,B)}I.instanceMatrix.needsUpdate=!0,this.age>16&&(this.etat=2,I.visible=!1)}})}let Re=yt(new Tt({map:o,roughness:1,color:16769200}),{k:"std"}),Oe=new Cn(.85,.85,1.5,22).rotateZ(Math.PI/2),Me=yt(new Tt({color:10491920,roughness:.45,metalness:.2,emissive:5900292,emissiveIntensity:.8}),{k:"std"}),De=yt(new Tt({color:9077112,roughness:.5,metalness:.7,side:Lt}),{k:"std"}),St=xi([new At(.52,.66,.24).translate(0,.33,0),new At(.3,.05,.06).translate(-.05,.78,0),new At(.05,.12,.06).translate(-.18,.72,0),new At(.05,.12,.06).translate(.08,.72,0),new Cn(.05,.05,.16,8).rotateZ(-.6).translate(.22,.74,0)]),Fe=xi([new Cn(.26,.36,6.4,10).rotateZ(Math.PI/2),new Cn(.08,.13,2.1,7).rotateX(.9).translate(1.3,.6,.6),new Cn(.07,.12,1.8,7).rotateX(-1).translate(-.6,.6,-.6),new Cn(.06,.1,1.7,7).rotateX(.3).translate(2.3,.8,.1)]),lt=new Mn(2.6,1.8,12,1);{let j=lt.attributes.position;for(let I=0;I<j.count;I++)j.setZ(I,Math.sin(j.getX(I)*9)*.05+j.getX(I)**2*.06);lt.computeVertexNormals()}let ut=yt(new Tt({map:t,roughness:.9}),{k:"std"}),rt=(j,I,X=2)=>{let Q=new Qr(j,X+2);Q.deleteAttribute("normal");let ne=X>1?cm(Q.deleteAttribute("uv")):new Qr(j,X),ee=ne.attributes.position,ce=(k,G,ie)=>Math.sin(k*2.3+1)*Math.sin(G*2.9+ie*1.7)+.5*Math.sin(k*5.1+ie*4.3)*Math.sin(G*5.7);for(let k=0;k<ee.count;k++){let G=1+I*ce(ee.getX(k)/j*1.6,ee.getY(k)/j*1.6,ee.getZ(k)/j*1.6);ee.setXYZ(k,ee.getX(k)*G,ee.getY(k)*G,ee.getZ(k)*G)}if(!ne.attributes.uv){let k=[];for(let G=0;G<ee.count;G++)k.push(ee.getX(G)*.42+ee.getY(G)*.2,ee.getZ(G)*.42-ee.getY(G)*.3);ne.setAttribute("uv",new $e(k,2))}return ne.computeVertexNormals(),ne},Nt=rt(1,.2),Dt=yt(new Tt({map:s,color:16777215,roughness:.9,emissiveMap:s,emissive:new Pe(9,1.3,.12),emissiveIntensity:1}),{k:"std"}),cn=rt(.95,.24,1);cn.computeVertexNormals();let Pt=yt(new Tt({map:a,roughness:.95}),{k:"std"}),ae=rt(1.15,.1,3),Se=yt(new Tt({map:n,roughness:.8}),{k:"std"}),He=[11024159,2051962,4156234,11567162].map(j=>yt(new Tt({color:j,roughness:.55,metalness:.35,map:a}),{k:"std"})),ze=(()=>{let j=[new At(5.7,2.4,2.2)];for(let I=0;I<19;I++)for(let X of[1,-1])j.push(new At(.15,2.2,.07).translate(-2.6+I*.29,0,X*1.13));for(let I of[-2.85,2.85])for(let X of[-1.1,1.1])j.push(new At(.14,2.5,.14).translate(I,0,X));return xi(j)})(),et=(()=>{let X=[],Q=[];for(let ce=0;ce<=14;ce++){let k=ce/14*2-1,G=.92*Math.pow(1-Math.pow(Math.abs(k),2.6),.6)+.03;for(let ie=0;ie<=9;ie++){let he=ie/9*Math.PI;X.push(k*2.7,-Math.sin(he)*.72*(1-.35*k*k)+.25*k*k+.35,Math.cos(he)*G)}}for(let ce=0;ce<14;ce++)for(let k=0;k<9;k++){let G=ce*10+k;Q.push(G,G+1,G+9+1,G+9+1,G+1,G+9+2)}let ne=new _t;ne.setAttribute("position",new $e(X,3)),ne.setAttribute("uv",new $e(X.flatMap((ce,k)=>k%3===0?[X[k]*.4,X[k+2]*.5]:[]),2)),ne.setIndex(Q),ne.computeVertexNormals();let ee=ce=>new At(.3,.05,1.5).translate(ce,.32,0);return xi([ne,ee(-1),ee(.9)])})(),F=yt(new Tt({map:r,color:10470614,roughness:.7,side:Lt}),{k:"std"}),bt=yf(128,2.2),tt={bombe:()=>{let j=new Kt;j.add(h(Nt,Dt));let I=new Ti(new hi({map:bt,color:new Pe(1.3,.3,.04),blending:zi,depthWrite:!1,fog:!1,transparent:!0}));return I.scale.setScalar(6),j.add(I),j},bloc:()=>h(cn,Pt),rocher:()=>h(ae,Se),conteneur:()=>h(ze,He[Math.floor(bn(4))]),barque:()=>h(et,F),paille:()=>h(Oe,Re),arbre:()=>h(Fe,c),tole:()=>h(lt,De),jerry:()=>h(St,Me),caisse:()=>h(new At(1.2,1,1.2),c)},qe=new Kt;{let j=yt(new Tt({color:16777215,roughness:.92,map:a}),{k:"std"}),I=(ie,he,ue,Ue,ot,Ut,rn=j)=>{let Bt=h(new At(Ue,ot,Ut),rn);return Bt.position.set(ie,he,ue),qe.add(Bt),Bt};for(let ie of[1,-1]){I(ie*4.6,2.6,6,1.2,5.6,14),I(ie*8.2,2.2,.3,7,4.8,1.2);let he=I(ie*7,1,-6,.7,3.4,13);he.rotation.y=ie*.28}I(0,5.6,6,11,1.1,14),I(0,6.2,-.4,12.5,1.5,.8),I(0,2.5,13,9,5.4,.8,yt(new Tt({color:1314829,roughness:1}),{k:"std"}));let X=new gt(new ir(1,28,14,0,6.283,0,1.57),yt(new Tt({map:l,color:16777215,roughness:1}),{k:"std"}));X.scale.set(26,9.5,20),X.position.set(0,-.6,20),X.receiveShadow=!0,qe.add(X);let Q=document.createElement("canvas");Q.width=512,Q.height=96;let ne=Q.getContext("2d");ne.fillStyle="#d8b23a",ne.fillRect(0,0,512,96),ne.fillStyle="#15120f",ne.font='800 78px "Inter Tight",sans-serif',ne.textAlign="center",ne.textBaseline="middle",ne.fillText("ABRI",256,52);for(let ie=0;ie<5;ie++)for(let he of[0,1]){ne.beginPath();let ue=he?486-ie*30:-4+ie*30;ne.moveTo(ue,96),ne.lineTo(ue+15,96),ne.lineTo(ue+35,0),ne.lineTo(ue+20,0),ne.fill()}let ee=new tr(Q);ee.colorSpace=Xt;let ce=new gt(new Mn(6.2,1.15),yt(new Tt({map:ee,emissiveMap:ee,emissive:16777215,emissiveIntensity:.8}),{k:"std"}));ce.position.set(0,6.35,-1.08),ce.rotation.y=Math.PI,qe.add(ce);let k=yf(128,2.2);for(let ie of[1,-1])for(let he of[1,6,11]){let ue=new gt(new At(.2,.2,.9),new Qn({color:new Pe(9,5.6,2.4)}));ue.position.set(ie*3.8,4.6,he),qe.add(ue)}for(let ie of[1,-1]){let he=new Ti(new hi({map:k,color:new Pe(1.6,.5,.15),blending:zi,depthWrite:!1,fog:!1}));he.position.set(ie*4.6,6.9,-1),he.scale.setScalar(4),qe.add(he),qe.gy=qe.gy||[],qe.gy.push(he)}let G=new ar(16756832,120,30,2);G.position.set(0,4,5),qe.add(G),qe.visible=!1,i.add(qe)}let pe=eM(),Mt=e>1?54:26,Ce=[],We=[0,1,2].map(j=>new hi({map:pe,color:[10120517,8016435,12159578][j],transparent:!0,depthWrite:!1,fog:!1,opacity:.3,rotation:j*2})),P=[];for(let j=0;j<Mt;j++){let I=new Ti(We[j%3].clone());I.visible=!1,I.renderOrder=22,i.add(I),P.push({s:I,l:0,v:qi()})}let E=0,q=(j,I,X,Q,ne=0,ee=0,ce=0,k=1.4,G=.4)=>{let ie=P[E++%Mt];ie.l=ie.d=k,ie.t=Q,ie.o=G,ie.v.set(ne,ee,ce),ie.s.position.set(j,I,X),Ie.th.value?ie.s.material.color.copy(Ie.pouc.value).multiplyScalar(bn(1.05,.72)):ie.s.material.color.setHex([10120517,8016435,12159578][E%3]),ie.s.material.rotation=bn(6.28),ie.s.visible=!0},de=e>1?520:220,le=new wi,_e=new Mn(1,1);le.index=_e.index;for(let j in _e.attributes)le.setAttribute(j,_e.attributes[j]);let Ee=new Float32Array(de*4);for(let j=0;j<de*4;j++)Ee[j]=Math.random();le.setAttribute("ia",new dn(Ee,4));let se=new gt(le,yt(new Qn({color:16777215,transparent:!0,side:Lt}),{k:"vol",vp:"attribute vec4 ia;varying float vA;varying float vR;",v:{"#include <begin_vertex>":`vec2 w_=ventAt(cam.xz);float S_=34.;float dq=1.;vec3 vi_=vec3(w_.x,0.,w_.y)*(13.+9.*ia.w);if(th>.5&&th<1.5)vi_=vec3(w_.x*7.,-24.,w_.y*7.);else if(th>1.5&&th<2.5)vi_=vec3(w_.x*3.,ia.w<.45?1.6:-1.5,w_.y*3.);else if(th>3.5)vi_=vec3(w_.x*(6.+4.*ia.w),-2.6-ia.w,w_.y*(6.+4.*ia.w));else if(th>2.5)vi_*=.25;
   vec3 p_=vec3(ia.x*S_,ia.y*11.,ia.z*S_)+vi_*t;p_.y+=sin(t*3.+ia.x*40.)*(th<.5||th>1.5?.7:0.);p_.x+=th>1.5?sin(t*1.3+ia.y*30.)*.8:0.;p_.xz=mod(p_.xz-cam.xz+S_*.5,S_)-S_*.5+cam.xz;p_.y=mod(p_.y,11.)+Hh(p_.xz);vec3 di=normalize(vec3(w_.x,.25*sin(t*5.+ia.w*30.),w_.y));if(th>.5&&th<1.5)di=normalize(vi_);vec3 up=normalize(cross(di,normalize(cameraPosition-p_)));float L_=(.10+.55*ia.w*ia.w)*(.6+.7*length(w_)),e_=.010+.022*ia.z;
   if(th>.5&&th<1.5){L_=.85;e_=.011;}else if(th>1.5){e_=th>3.5?.028+.05*ia.w*ia.w:th>2.5?.012+.03*ia.z:.02+.035*ia.z;L_=e_*1.1;}
   vec3 transformed=p_+di*position.x*L_+up*position.y*e_;vA=smoothstep(.8,3.,length(p_-cameraPosition))*smoothstep(17.,11.,length(p_-cameraPosition))*(th<.5?clamp(vent*.75,0.,1.):th<1.5?.30:th<2.5?.9:th<3.5?.5:.92);vR=ia.w;`},fp:"varying float vA;varying float vR;",f:{"#include <map_fragment>":"vec3 pc=mix(vec3(.75,.50,.24),vec3(.20,.13,.08),step(.55,fract(vR*7.)));if(th>.5)pc=th<1.5?vec3(.75,.82,.85):th<2.5?(vR<.45?vec3(4.5,1.2,.18)*(.6+.4*sin(t*9.+vR*90.)):vec3(.16,.14,.13)):th<3.5?vec3(.55,.48,.40):vec3(1.05,1.08,1.12);diffuseColor=vec4(pc,vA);"}}));se.frustumCulled=!1,se.renderOrder=23,i.add(se);let oe=j=>{let I=j===0;M.visible=C.visible=O.visible=I;for(let X of v)X.visible=I;for(let X of te)X.im.visible=I&&X.im.visible,I||(X.etat=2,X.z=-1e9);I||(Ie.pads.value[0].z=Ie.pads.value[1].z=0),se.material.side=Lt,be.v=I},be={v:!0};return{fumee:pe,goud:ut,theme:oe,bois:r,types:tt,granges:te,abri:qe,nuage:q,tombe:ve,lueur:yf,pots:v,ob:h,maj(j,I,X){if(!be.v){for(let k of P){if(k.l<=0)continue;if(k.l-=j,k.l<=0){k.s.visible=!1;continue}let G=1-k.l/k.d;k.s.position.addScaledVector(k.v,j),k.s.scale.setScalar(k.t*(.5+1.6*G)),k.s.material.opacity=k.o*Math.min(1,G*6)*(1-G)}return}let Q=Math.floor((I.z-70)/m),ne=Ie.tor.value;for(let k=0;k<d;k++){let G=Q+k,ie=v[(G%d+d)%d];if(ie.i!==G){ie.i=G;let[Ue,ot]=Yi(G*m+bn(3,-3),7.4+N(G)*.8);ie.position.set(Ue,Yn(Ue,ot)-.15,ot),ie.ry=Math.atan(Bn(ot)),ie.tl=(N(G+9)-.5)*.12,ie.tb=(N(G+4)-.5)*.1,ie.ch=ve.get(G)||0}Math.hypot(ie.position.x-ne.x,ie.position.z-ne.y)<ne.w*2.4&&!ie.ch&&(ie.ch=.01,ve.set(G,1.45)),ie.ch&&ie.ch<1.45&&(ie.ch=Math.min(1.45,ie.ch+j*(.4+ie.ch*2)));let ue=.012*Math.sin(X*2.3+G)*Math.min(3,Ie.vent.value);ie.rotation.set(ie.tb+ue,ie.ry,ie.tl-ie.ch,"YXZ"),ie.updateMatrixWorld()}let ee=0;for(let k=0;k<d-1;k++){let G=v[((Q+k)%d+d)%d],ie=v[((Q+k+1)%d+d)%d];for(let he of[-1.05,0,1.05]){J.set(he,9.12,0).applyMatrix4(G.matrixWorld),Y.set(he,9.12,0).applyMatrix4(ie.matrixWorld);let ue=G.ch||ie.ch,Ue=Math.sin(X*3.1+k*1.7+he)*.35*Ie.vent.value,ot=0,Ut=0,rn=0;for(let Bt=0;Bt<=w;Bt++){let Vn=Bt/w,vs=4*Vn*(1-Vn),bo=J.x+(Y.x-J.x)*Vn-vs*(.4+Ue),Ci=J.y+(Y.y-J.y)*Vn-vs*(ue?3.2:1.15+he*.15),Mr=J.z+(Y.z-J.z)*Vn;Bt&&(A[ee++]=ot,A[ee++]=Ut,A[ee++]=rn,A[ee++]=bo,A[ee++]=Ci,A[ee++]=Mr),ot=bo,Ut=Ci,rn=Mr}}}S.attributes.position.needsUpdate=!0;let ce=Math.floor((I.z-34)/_);if(ce!==re){re=ce;let k=0,G=[];for(let ie=0;ie<p;ie++){let he=ce+ie,[ue,Ue]=Yi(he*_,-5.6+(N(he)-.5)*.3),ot=Yn(ue,Ue)+.1,Ut=0;for(let Bt of Ie.pads.value)Bt.z&&Math.hypot(ue-Bt.x,Ue-Bt.y)<Bt.z*.8&&(Ut=1);let rn=Ut||N(he+77)<.05?0:1;B.compose(J.set(ue,ot,Ue),V.setFromEuler(H.set((N(he+3)-.5)*.24,N(he)*3,(N(he+5)-.5)*.3)),Y.set(rn,rn*(.85+.3*N(he+8)),rn)),C.setMatrixAt(ie,B),G.push([ue,ot,Ue,rn])}for(let ie=0;ie<p-1;ie++){let he=G[ie],ue=G[ie+1];for(let Ue of[.42,.78,1.12]){let ot=he[3]&&ue[3]?Ue:-2;L[k++]=he[0],L[k++]=he[1]+ot,L[k++]=he[2],L[k++]=ue[0],L[k++]=ue[1]+ot+(N(ie+ce)-.5)*.1,L[k++]=ue[2]}}R.attributes.position.needsUpdate=!0,C.instanceMatrix.needsUpdate=!0}for(let k of te)k.maj(j);for(let k of P){if(k.l<=0)continue;if(k.l-=j,k.l<=0){k.s.visible=!1;continue}let G=1-k.l/k.d;k.s.position.addScaledVector(k.v,j),k.s.scale.setScalar(k.t*(.5+1.6*G)),k.s.material.opacity=k.o*Math.min(1,G*6)*(1-G)}}}}var sn=(i=0,e=0,t=0)=>new U(i,e,t),ei=(i=1,e=0)=>e+Math.random()*(i-e),Zt=i=>{let e=Math.sin(i*127.1+3.7)*43758.5453;return e-Math.floor(e)},_m=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),it=(i,e,t)=>new Pe(i,e,t),Mf=[{hzA:it(.3,.215,.15),hzB:it(1.05,.8,.47),hzC:it(.5,.29,.155),nuA:it(.056,.043,.036),nuB:it(.195,.145,.112),nuC:it(.46,.345,.25),pouc:it(.42,.255,.14),mt:[1,.17,0,0],sol:16761466,si:4.6,sun:[.8,.36,.3],hs:10126712,hg:5913634,hi:1.05,vegA:it(1,1,1),veg:[0,1],env:.75,ex:1,route:["terre","terre"],champ:"champ",rough:.95,vol:[0,0]},{hzA:it(.27,.32,.34),hzB:it(.6,.66,.64),hzC:it(.4,.46,.46),nuA:it(.04,.05,.057),nuB:it(.145,.17,.185),nuC:it(.4,.44,.44),pouc:it(.5,.56,.56),mt:[0,.02,1,0],sol:15134694,si:3,sun:[.62,.46,.42],hs:10926786,hg:5920330,hi:1.35,vegA:it(.5,.66,.62),veg:[.55,.72],env:1,ex:1.05,route:["asphalte","asphalte"],champ:"sable",rough:.8,vol:[1,.62]},{hzA:it(.085,.058,.05),hzB:it(.3,.135,.075),hzC:it(.27,.105,.055),nuA:it(.017,.015,.016),nuB:it(.072,.056,.053),nuC:it(.19,.105,.075),pouc:it(.17,.125,.11),mt:[.8,.14,0,0],sol:16760212,si:3.4,sun:[.6,.42,.62],hs:8153704,hg:2891804,hi:2,vegA:it(.16,.13,.12),veg:[.72,.62],env:.8,ex:1.35,route:["scorie","scorie"],champ:"scorie",rough:.92,vol:[2,.32]},{hzA:it(.4,.345,.29),hzB:it(1,.8,.56),hzC:it(.5,.43,.35),nuA:it(.17,.15,.14),nuB:it(.36,.32,.29),nuC:it(.66,.57,.48),pouc:it(.5,.43,.34),mt:[0,.02,1,0],sol:16766624,si:4.6,sun:[.74,.52,-.2],hs:11050128,hg:5917760,hi:1.15,vegA:it(.55,.6,.42),veg:[.9,.5],env:.8,ex:.95,route:["asphalte","asphalte"],champ:"beton2",rough:.88,vol:[3,.45]},{hzA:it(.44,.52,.63),hzB:it(.98,.93,.86),hzC:it(.7,.76,.85),nuA:it(.17,.215,.29),nuB:it(.38,.45,.56),nuC:it(.8,.8,.82),pouc:it(.8,.85,.92),mt:[.9,.1,0,1],sol:16769720,si:3.7,sun:[.8,.4,.24],hs:11979752,hg:9346482,hi:1.25,vegA:it(1,1,1),veg:[2,0],env:.7,ex:.9,route:["neige","neige"],champ:"neige",rough:.75,vol:[4,.75]}];function tM(i,e,t){let n={...Ie,volu:{value:t},lit:{value:it(1,1,1)},omb:{value:it(.3,.3,.3)},feu:{value:it(0,0,0)},haut:{value:60},cr:{value:1}},s=e>2?46:e>1?34:20,r=new gt(new Mn(1,1),new Yt({transparent:!0,depthWrite:!1,side:Lt,uniforms:n,vertexShader:"varying vec3 vW;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:Ri+`varying vec3 vW;uniform vec3 sun,lit,omb,feu;uniform float haut,cr;
 uniform highp sampler3D volu;
 float vol3(float a,float y,float w){vec3 p=vec3(a,y+t*3.2*cr,w+t*2.0*cr);float r=texture(volu,p*.0068).r*.52+texture(volu,p.yzx*.0193+vec3(0.,t*.035*cr,0.)).r*.31;r+=texture(volu,p.zxy*.055+vec3(0.,0.,t*.10*cr)).r*.17;return r;}
 float surf(vec3 p,out float n){float w=-dF(p.xz);float a=dot(p.xz,vec2(front.y,-front.x));float y=max(0.,p.y-Hh(p.xz));n=vol3(a,y,w);float ha=haut*(.55+.75*textureLod(bruit,vec2(a*.0021,t*.004),0.).r);float k=y/ha;float dos=k*k*26.+pow(k,5.)*90.-7.*exp(-pow((y-ha*.16)/(ha*.14),2.));return w-dos+(n-.5)*52.;}
 void main(){vec3 ro=cameraPosition,rd=normalize(vW-ro);float cn=dot(rd.xz,front.xy);float t0=length(vW-ro);if(dF(ro.xz)<13.)t0=.5;float tt=t0;vec3 col=vec3(0.);float al=0.;float j=fract(sin(dot(gl_FragCoord.xy+fract(t)*61.,vec2(12.9898,78.233)))*43758.5453);float n,n2;
  for(int i=0;i<${s};i++){vec3 p=ro+rd*(tt+j*1.2);if(p.y>haut*1.9||tt>t0+700.)break;float d=surf(p,n);if(d<0.){tt+=max(1.6,-d*.62);continue;}
   float de=smoothstep(0.,9.,d);surf(p+sun*6.,n2);float li=clamp(.5+(n-n2)*4.2+dot(sun,vec3(front.x,.35,front.y))*.18,0.,1.);float cav=smoothstep(.30,.72,n);float y=p.y-Hh(p.xz);
   vec3 c=mix(omb,lit,li*(.35+.65*cav))*(.62+.38*smoothstep(0.,haut*.7,y));c+=feu*pow(1.-cav,2.)*smoothstep(haut*.34,0.,y)*(.6+.4*sin(t*3.+n*30.));c+=eclair.w*vec3(.25);
   float a=1.-exp(-de*.34);float f=1.-exp(-tt*dens*.30);c=mix(c,horizon(rd),f);col+=(1.-al)*a*c;al+=(1.-al)*a;if(al>.985)break;tt+=2.6;}
  if(al<.004)discard;gl_FragColor=vec4(col,al);}`,blending:oo,blendSrc:ao,blendDst:hr,premultipliedAlpha:!0}));r.frustumCulled=!1,r.renderOrder=20,r.visible=!1,i.add(r);let o=sn();return{m:r,u:n,maj(a){let l=Ie.front.value,c=a.position.x*l.x+a.position.z*l.y-l.z,u=13;if(c<u+3)a.getWorldDirection(o),r.position.copy(a.position).addScaledVector(o,6),r.scale.set(60,60,1),r.quaternion.copy(a.quaternion);else{let f=a.position.x*l.y-a.position.z*l.x;r.position.set(l.x*(l.z+u)+l.y*f,n.haut.value*1,l.y*(l.z+u)-l.x*f),r.rotation.set(0,Math.atan2(l.x,l.y),0),r.scale.set(4200,n.haut.value*2.4,1)}}}}function nM(i,e){let t=[[-16,.15,0],[-9,.5,.05],[-5,1.4,.12],[-2,3.6,.2],[.6,6.6,.3],[2.6,10.5,.4],[3.6,14.5,.5],[3.2,18.4,.6],[1.6,21.8,.7],[-1.2,24.6,.8],[-3,26.2,.88],[-2.4,27.6,.93],[.5,28,1],[5,27.2,1.06],[11,24.6,1.15],[22,21,1.3],[40,19,1.5],[70,18.4,1.8],[120,18,2.2],[220,17.5,3],[420,17,4]],n=[];{let f=e>1?150:90;for(let h=0;h<=f;h++){let d=h/f*2-1;n.push(Math.sign(d)*(Math.abs(d)*90+Math.pow(Math.abs(d),4)*1300))}}let s=[],r=[],o=[];for(let f of n)for(let[h,d,m]of t)s.push(f,d,h),r.push(m);let a=t.length;for(let f=0;f<n.length-1;f++)for(let h=0;h<a-1;h++){let d=f*a+h;o.push(d,d+1,d+a,d+a,d+1,d+a+1)}let l=new _t;l.setAttribute("position",new $e(s,3)),l.setAttribute("s",new $e(r,1)),l.setIndex(o);let c={...Ie,haut:{value:1},orig:{value:new Ae}},u=new gt(l,new Yt({side:Lt,uniforms:c,vertexShader:Ri+"attribute float s;uniform float haut;uniform vec2 orig;varying vec3 vW;varying float vs,va,vb;void main(){float a=position.x+dot(orig,vec2(front.y,-front.x));float n=textureLod(bruit,vec2(a*.0042+t*.006,s*.10-t*.035),0.).r-.5,n2=textureLod(bruit,vec2(a*.019-t*.02,s*.35-t*.13),0.).r-.5,n0=textureLod(bruit,vec2(a*.0013,t*.008),0.).r-.5;float k=smoothstep(.05,.8,s);float y=position.y*haut*(1.+n0*.42)+(n*5.+n2*2.6)*k*haut;float b=position.z*haut+n0*16.+n*7.*k+n2*2.8*k;vec2 q=vec2(front.x,front.y)*(front.z-b)+vec2(front.y,-front.x)*a;vec3 w=vec3(q.x,Hh(q)*smoothstep(3.,0.,s)+y-.1,q.y);vW=w;vs=s;va=a;vb=b;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}",fragmentShader:Ri+`uniform vec3 sun;uniform float haut;varying vec3 vW;varying float vs,va,vb;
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
  float dist=length(vW-cameraPosition);c=mix(c,horizon(rd),1.-exp(-dist*dens*.55));c+=eclair.w*vec3(.12);gl_FragColor=vec4(c,smoothstep(0.,.05,vs+r1*.05));}`,transparent:!0}));return u.frustumCulled=!1,u.visible=!1,u.renderOrder=2,i.add(u),{m:u,u:c,maj(f){let h=Ie.front.value,d=f.position.x*h.y-f.position.z*h.x;c.orig.value.set(h.y*d,-h.x*d)}}}function iM(i,e,t){let n=e>1?190:90,s=new At(1,1,1),r=new wi;r.index=s.index;for(let c in s.attributes)r.setAttribute(c,s.attributes[c]);let o=new Float32Array(n*4),a=new Float32Array(n*4);for(let c=0;c<n;c++){for(let f=0;f<4;f++)o[c*4+f]=Math.random();let u=Math.random();a.set(u<.12?[1.7,1.3,3.9,u]:u<.5?[.35,.35,3+3*Math.random(),u]:[.9*Math.random()+.3,.07,1+2*Math.random(),u],c*4)}r.setAttribute("ia",new dn(o,4)),r.setAttribute("ib",new dn(a,4));let l=new gt(r,yt(new pi({map:t}),{k:"char",vp:"attribute vec4 ia,ib;varying float vR;mat3 rot(vec3 a,float g){float c=cos(g),s=sin(g),o=1.-c;return mat3(c+a.x*a.x*o,a.y*a.x*o+a.z*s,a.z*a.x*o-a.y*s,a.x*a.y*o-a.z*s,c+a.y*a.y*o,a.z*a.y*o+a.x*s,a.x*a.z*o+a.y*s,a.y*a.z*o-a.x*s,c+a.z*a.z*o);}",v:{"#include <beginnormal_vertex>":"mat3 M_=rot(normalize(ia.xyz-.5+.01),t*(1.+2.*ia.w)+ia.x*6.);vec3 objectNormal=M_*normal;float S_=240.;float aC=dot(cam.xz,vec2(front.y,-front.x));float a_=mod(ia.x*S_-aC+S_*.5,S_)-S_*.5+aC;float cy=fract(ia.y+t*(.05+.06*ia.w));float up=sin(cy*3.1416);float y_=th<1.5?.4+up*up*front.w*.62:1.+up*front.w*.30;float b_=th<1.5?mix(-4.,5.,up)-1.:-2.+6.*ia.z-up*7.;","#include <begin_vertex>":"vec2 q_=front.xy*(front.z-b_)+vec2(front.y,-front.x)*a_;vec3 transformed=M_*(position*ib.xyz)+vec3(q_.x,Hh(q_)+y_,q_.y);vR=ib.w;"},fp:"varying float vR;",f:{"#include <map_fragment>":"vec3 bo=texture2D(map,vMapUv).rgb;diffuseColor.rgb=vR<.12?mix(vec3(.30,.05,.04),vec3(.08,.13,.22),step(.06,vR)):bo*(th>3.5?vec3(.7,.62,.55):vec3(.9,.8,.7));"}}));return l.frustumCulled=!1,l.visible=!1,i.add(l),l}function sM(i,e,t){let n=new Kt,s=e>1?110:70,r=e>1?46:30,o=[],a=[];for(let w=0;w<=r;w++){let S=w/r;for(let A=0;A<=s;A++){let M=A/s*6.28318,p=48+Math.pow(S,1.55)*760,_=Math.sin(M*9+Math.sin(M*4)*2)*.5+Math.sin(M*21+S*4)*.28+Math.sin(M*37-S*7)*.16,C=p*(1+_*.1*Math.min(1,S*3)),R=360*Math.pow(1-S,1.55)-(w<1?34:0)+_*16*Math.sin(S*3.14)+Math.sin(M*5+1)*9*(1-S);o.push(Math.cos(M)*C*(w<1?.55:1),R-6,Math.sin(M)*C*(w<1?.55:1))}}for(let w=0;w<r;w++)for(let S=0;S<s;S++){let A=w*(s+1)+S;a.push(A,A+1,A+s+1,A+s+1,A+1,A+s+2)}let l=new _t;l.setAttribute("position",new $e(o,3)),l.setIndex(a),l.computeVertexNormals();let c=new gt(l,new Yt({side:Lt,uniforms:{...Ie},vertexShader:"varying vec3 vN,vL,vW;void main(){vN=normal;vL=position;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:Ri+`uniform vec3 sun;varying vec3 vN,vL,vW;void main(){vec3 n=normalize(vN);float a=atan(vL.z,vL.x);float r=length(vL.xz);float k1=texture2D(bruit,vec2(a*.9549,r*.0016)).r,k2=texture2D(bruit,vec2(a*2.8648,r*.006)).b,k3=texture2D(bruit,vL.xz*.012).r;
  vec3 c=mix(vec3(.030,.024,.022),vec3(.105,.080,.068),k1*.6+k3*.4);c*=.35+1.1*max(0.,dot(n,normalize(sun+vec3(0.,.3,0.))));
  float co=smoothstep(.60,.70,texture2D(bruit,vec2(a*1.9099+.13*sin(r*.016),r*.0007+.31)).g+.10*(k2-.5)+smoothstep(300.,60.,r)*.10);float ba=smoothstep(620.,120.,r);float fl=texture2D(bruit,vec2(a*7.6394,r*.02-t*.10)).r;c+=co*ba*mix(vec3(1.4,.16,.02),vec3(4.8,1.5,.25),fl*smoothstep(420.,60.,r));c+=vec3(1.3,.22,.04)*smoothstep(150.,40.,r)*.55;
  float d=length(vW-cameraPosition);c=mix(c,horizon(normalize(vW-cameraPosition))*.8,1.-exp(-d*dens*.42));c+=eclair.w*vec3(.10);gl_FragColor=vec4(c,1.);}`}));c.frustumCulled=!1,n.add(c);let u=[],f=e>1?46:26;for(let w=0;w<f;w++){let S=new Ti(new hi({map:t,transparent:!0,depthWrite:!1,fog:!1,rotation:ei(6.28)}));S.p=w/f,S.r=[ei(1,-1),ei(1,-1),ei(1,-1),ei(1.2,.7)],S.renderOrder=-2,n.add(S),u.push(S)}let h=e>1?420:180,d=new _t,m=new Float32Array(h*3);for(let w=0;w<h*3;w++)m[w]=Math.random();d.setAttribute("position",new qt(m,3));let v=new er(d,new Yt({transparent:!0,depthWrite:!1,blending:zi,uniforms:{t:Ie.t,px:{value:.55}},vertexShader:"uniform float t,px;varying float vK;void main(){float k=fract(position.x+t*(.10+.08*position.y));float a=position.z*6.2832,s=20.+70.*position.y;float T=k*6.;vec3 p=vec3(cos(a)*s*k*1.6,330.+T*(58.+36.*position.x)-T*T*13.,sin(a)*s*k*1.6);vK=1.-k;vec4 q=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*q;gl_PointSize=px*(5.+9.*position.y)*600./-q.z;}",fragmentShader:"varying float vK;void main(){float d=length(gl_PointCoord-.5);float a=smoothstep(.5,.0,d);gl_FragColor=vec4(mix(vec3(1.1,.16,.02),vec3(3.2,1.1,.2),vK*vK)*a*smoothstep(0.,.25,vK),1.);}"}));v.frustumCulled=!1,v.renderOrder=-1,n.add(v),n.visible=!1,i.add(n);let g=it(.055,.042,.04),x=it(.34,.085,.025),y=it();return{G:n,lv:v,maj(w){for(let S of u){let A=(S.p+w*.012)%1,M=300+Math.pow(A,.8)*640,p=26+170*Math.pow(A,1.1)+(A>.55?(A-.55)*520:0);S.position.set(S.r[0]*p*.55-A*A*260,M+S.r[1]*24,S.r[2]*p*.55),S.scale.setScalar((110+400*A)*S.r[3]),y.copy(x).lerp(g,_m(A*3.2)).multiplyScalar(.8+.5*S.r[3]*(S.r[1]*.3+.7)),S.material.color.copy(y),S.material.opacity=.92*Math.min(1,A*14)*_m((1-A)*4)}}}}function rM(i,e){let t=e>1?150:90,n=e>1?26:16,s=[],r=[],o=(c,u)=>{let f=0,h=1,d=3;for(let m=0;m<6;m++){let v=Math.sin(c*d+m*1.7+u*(1.3+m))*Math.cos(c*d*.63+m*2.9-u*2);f+=(1-Math.abs(v))*h,h*=.52,d*=2.07}return f/2};for(let c=0;c<=n;c++)for(let u=0;u<=t;u++){let f=u/t*6.28318,h=c/n,d=620+h*820,v=Math.sin(h*Math.PI*.62)*(170+330*Math.pow(o(f,h*1.6),2.2))*(.65+.35*Math.sin(f*2+.6));s.push(Math.cos(f)*d,v-14,Math.sin(f)*d)}for(let c=0;c<n;c++)for(let u=0;u<t;u++){let f=c*(t+1)+u;r.push(f,f+1,f+t+1,f+t+1,f+1,f+t+2)}let a=new _t;a.setAttribute("position",new $e(s,3)),a.setIndex(r),a.computeVertexNormals();let l=new gt(a,new Yt({side:Lt,uniforms:{...Ie},vertexShader:"varying vec3 vN,vL,vW;void main(){vN=normal;vL=position;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:Ri+"uniform vec3 sun;varying vec3 vN,vL,vW;void main(){vec3 n=normalize(vN);if(n.y<0.)n=-n;float k=texture2D(bruit,vL.xz*.0035+vL.y*.002).r,k2=texture2D(bruit,vec2(atan(vL.z,vL.x)*7.6394,vL.y*.011)).g,k3=texture2D(bruit,vL.xz*.016).b;n=normalize(n+vec3(k-.5,0.,k2-.5)*.8);float pe=n.y+.35*(k3-.5)+.2*(k-.5);float nei=smoothstep(.42,.62,pe);float L=max(0.,dot(n,sun));vec3 ro=mix(vec3(.10,.11,.13),vec3(.26,.25,.25),k2);vec3 ne=mix(vec3(.42,.52,.70),vec3(1.05,.98,.90),smoothstep(.1,.75,L));vec3 c=mix(ro*(.5+1.1*L),ne,nei);float d=length(vW-cameraPosition);c=mix(c,horizon(normalize(vW-cameraPosition)),clamp((1.-exp(-d*dens*.30))*smoothstep(420.,-20.,vL.y)*1.15+.10,0.,.92));gl_FragColor=vec4(c,1.);}"}));return l.frustumCulled=!1,l.visible=!1,l.renderOrder=-3,i.add(l),l}function vo(i,e){let t=i.attributes.position.count,n=new Float32Array(t*3);for(let s=0;s<t;s++){let r=e(i.attributes.position.getX(s),i.attributes.position.getY(s),i.attributes.position.getZ(s),s);n.set(r,s*3)}return i.setAttribute("color",new qt(n,3)),i.deleteAttribute("uv"),i.index?i.toNonIndexed():i}function oM(){let i=[],e=new nr([sn(0,-.3,0),sn(.25,2.4,0),sn(.75,5,.1),sn(1.5,7.6,.15)]);i.push(vo(new eo(e,12,.17,8),(t,n,s,r)=>{let o=.75+.35*(Math.floor(n*4)%2);return[.21*o,.17*o,.13*o]}));for(let t=0;t<13;t++){let n=t/13*6.283+.35*Zt(t),s=2.7+Zt(t+5)*1,r=.55+Zt(t+2)*.75,o=[],a=[],l=17,c=d=>[s*d,r*Math.sin(d*2)-1.9*d*d],u=(d,m,v)=>o.push(1.5+Math.cos(n)*d-Math.sin(n)*v,7.65+m,.15+Math.sin(n)*d+Math.cos(n)*v);for(let d=0;d<l;d++){let m=(d+.6)/l,[v,g]=c(m),[x,y]=c(Math.min(1,m+.05)),w=.78*Math.sin(Math.min(1,m*1.05+.1)*3)+.06;for(let S of[1,-1]){u(v,g,0),u(x,y,0),u(v+.34,g-.3*w-.1-.12*Zt(d+t*9),S*w);let A=.75+.5*Zt(d*3+t*7+(S>0?1:0));a.push([.06*A,.105*A,.04*A],[.06*A,.105*A,.04*A],[.15*A,.19*A,.075*A])}}for(let d=0;d<6;d++){let[m,v]=c(d/6),[g,x]=c((d+1)/6);u(m,v+.01,.035),u(m,v+.01,-.035),u(g,x+.01,0),a.push([.17,.15,.07],[.17,.15,.07],[.17,.15,.07])}let f=new _t;f.setAttribute("position",new $e(o,3)),f.computeVertexNormals();let h=f.attributes.normal;for(let d=0;d<h.count;d++){let m=Math.abs(h.getY(d))+.5,v=Math.hypot(h.getX(d),m,h.getZ(d));h.setXYZ(d,h.getX(d)/v,m/v,h.getZ(d)/v)}f.setAttribute("uv",new $e(new Float32Array(o.length/3*2),2)),i.push(vo(f,(d,m,v,g)=>a[g]))}return xi(i)}function aM(){let i=[],e=[],t=[],n=[],s=[],r=new Cn(.03,.17,8.6,7,6).translate(0,4,0);{let l=r.attributes.position;for(let c=0;c<l.count;c++)i.push(l.getX(c),l.getY(c),l.getZ(c)),t.push(r.attributes.normal.getX(c),.2,r.attributes.normal.getZ(c)),e.push(.012,.5),n.push(.8,.7,.6);s.push(...r.index.array)}let o=13;for(let l=0;l<o;l++){let c=l/o,u=.95+c*7.7,f=2.75*Math.pow(1-c,.8)+.35,h=Math.round(12-6*c);for(let d=0;d<h;d++){let m=(d+l%2*.5+Zt(l*17+d)*.5)/h*6.283,v=f*(.8+.4*Zt(l*7+d*3)),g=v*.42+.1,x=Math.cos(m),y=Math.sin(m),w=.26-.34*Zt(l+d*5),S=(Zt(l*3+d*13)-.5)*.7,A=.62+.5*Zt(l*9+d),M=i.length/3;for(let p=0;p<=3;p++){let _=p/3,C=v*_,R=u+C*w*.6-_*_*v*.4;for(let L of[-1,1]){let O=L*g,N=R+O*S*.5-Math.abs(O)*.1;i.push(x*C-y*O,N,y*C+x*O),e.push(_,L*.5+.5);let B=x*.45,V=y*.45;t.push(B,.85,V);let H=A*(.45+.6*_);n.push(H,H*1.01,H*1.03)}}for(let p=0;p<3;p++)s.push(M+p*2,M+p*2+1,M+p*2+2,M+p*2+2,M+p*2+1,M+p*2+3)}}for(let l=0;l<4;l++){let c=l*.785,u=Math.cos(c),f=Math.sin(c),h=i.length/3;for(let[d,m]of[[0,-1],[0,1],[1,-1],[1,1]])i.push(u*m*.42,7.7+d*1.7,f*m*.42),e.push(d,m*.5+.5),t.push(0,1,0),n.push(.9,.92,.95);s.push(h,h+1,h+2,h+2,h+1,h+3)}let a=new _t;return a.setAttribute("position",new $e(i,3)),a.setAttribute("normal",new $e(t,3)),a.setAttribute("uv",new $e(e,2)),a.setAttribute("color",new $e(n,3)),a.setIndex(s),a}function lM(){let i=[],e=(t,n,s,r)=>i.push(vo(new eo(new nr([t,t.clone().lerp(n,.5).add(sn(ei(.2,-.2),0,ei(.2,-.2))),n]),5,s,6),(o,a,l,c)=>{let u=Zt(c);return[.03+.03*u,.024+.02*u,.022+.018*u]}));e(sn(0,-.3,0),sn(.35,5.6,.1),.2);for(let t=0;t<8;t++){let n=1.9+t*.5,s=t*2.4;e(sn(.02*n,n,0),sn(Math.cos(s)*(1.8-t*.13),n+1,Math.sin(s)*(1.8-t*.13)),.07)}return xi(i)}function cM(){let i=()=>[.1,.105,.11];return xi([vo(new Cn(.07,.12,7.4,9).translate(0,3.6,0),i),vo(new At(1.9,.09,.12).translate(.9,7.3,0),i),vo(new At(.65,.13,.26).translate(1.85,7.24,0),()=>[.5,.48,.42])])}function uM(i,e,t){let n=e>1?110:60,s=yt(new pi({vertexColors:!0,side:Lt}),{k:"arbre",v:{"#include <begin_vertex>":"vec3 transformed=position;{vec2 vt=ventAt(vec2(instanceMatrix[3].x,instanceMatrix[3].z));float e_=pow(max(0.,position.y)*.12,1.6);transformed.xz+=vt*e_*(.35+.12*sin(t*2.6+instanceMatrix[3].x))*vent*.55;}"},vp:" "}),r=yt(new pi({vertexColors:!0,side:Lt,map:t,alphaTest:.38}),{k:"sapin",vp:" ",v:{"#include <begin_vertex>":"vec3 transformed=position;{vec2 vt=ventAt(vec2(instanceMatrix[3].x,instanceMatrix[3].z));float e_=pow(max(0.,position.y)*.12,1.6);transformed.xz+=vt*e_*(.22+.10*sin(t*2.6+instanceMatrix[3].x))*vent*.45;transformed.y+=sin(t*5.+position.x*3.+instanceMatrix[3].z)*.03*length(position.xz);}"},f:{"#include <normal_fragment_begin>":"vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;","#include <map_fragment>":"vec4 mt_=texture2D(map,vMapUv);mt_.a*=1.+.35*max(0.,log2(length(fwidth(vMapUv)*512.)));diffuseColor*=mt_;"}}),o=[null,oM(),lM(),cM(),aM()],a=o.map((d,m)=>{if(!d)return null;let v=new fi(d,m===4?r:s,n);return v.castShadow=e>1,v.frustumCulled=!1,v.visible=!1,i.add(v),v}),l=new Ke,c=new Jt,u=new fn,f=null,h=0;return{I:a,choisir(d){h=d,f=null,a.forEach((m,v)=>m&&(m.visible=v===d))},maj(d){let m=a[h];if(!m)return;let v=h===3?13:2.6,g=Math.floor((d-24)/v);if(g!==f){f=g;for(let x=0;x<n;x++){let y=g+x,w=Zt(y)<.5?1:-1,S,A;if(h===3)S=(y%2?1:-1)*4.4,A=1;else{let C=[0,46,52,0,64][h];S=w*(6.4+Math.pow(Zt(y+31),1.7)*C),A=(.75+Zt(y+7)*.6)*(h===4?1.15:1)}let[M,p]=Yi(y*v,S),_=1;for(let C of Ie.pads.value)C.z&&Math.hypot(M-C.x,p-C.y)<C.z&&(_=0);h===3&&p<xt.gouf+4&&(_=0),u.set((Zt(y+3)-.5)*.1,h===3?Math.atan(Bn(p))+(S>0?Math.PI:0):Zt(y+9)*6.28,(Zt(y+5)-.5)*.1),l.compose(sn(M,Yn(M,p)-.1,p),c.setFromEuler(u),sn(A*_,A*_,A*_)),m.setMatrixAt(x,l)}m.instanceMatrix.needsUpdate=!0}}}}function hM(i,e,t){let n=e>1?30:20,s=9,r=3.1,o=new fi(new At(1,1,1),yt(new Tt({map:t,roughness:.9}),{k:"fac",fp:"varying vec3 vNo;",vp:"varying vec3 vNo;",v:{"#include <begin_vertex>":"vec3 transformed=position;vNo=normal;"},f:{"#include <map_fragment>":"vec4 fm=texture2D(map,vMapUv);if(abs(vNo.y)>.5){vec2 wu=vFW.xz*.16;float g_=texture2D(bruit,wu).r,g2=texture2D(bruit,wu*4.1).b;fm.rgb=mix(vec3(.13,.115,.10),vec3(.40,.36,.31),g_)*(.55+.6*g2);}diffuseColor*=fm;"}}),n*s);o.castShadow=o.receiveShadow=!0,o.frustumCulled=!1,o.visible=!1,i.add(o);let a=new Pe,l=new Ke,c=new Jt,u=new Jt,f=new fn,h=sn(),d=sn();for(let g=0;g<n*s;g++)o.setColorAt(g,a.setRGB(1,1,1));let m=Array.from({length:n},()=>({i:-1,t:-1})),v=(g,x)=>{let{x:y,z:w,w:S,l:A,n:M,ry:p,co:_,t:C}=g;for(let R=0;R<s;R++){let L=x*s+R;if(R>=M){l.makeScale(0,0,0),o.setMatrixAt(L,l);continue}let O=(R+.5)*r,N=0,B=0,V=1;if(C>=0){let H=Math.max(0,C-.15*R*.4),W=Math.min(1,H*H*.42);O=Math.max((R+.5)*.74,O-W*(O-(R+.5)*.74)*1.02),B=g.c*Math.min(.62,H*H*.16)*(R/M)*1.5+Math.sin(R*5+g.i)*.26*W,N=-g.c*Math.min(1,H*.5)*R*.75,V=1-.8*W}h.set(N,O,Math.sin(R*3.1+g.i)*.5*(C>0?Math.min(1,C):0)),h.applyAxisAngle(sn(0,1,0),p),f.set(C>0?Math.sin(R*7+g.i)*.2*Math.min(1,C):0,p,B),l.compose(h.add(sn(y,g.y,w)),c.setFromEuler(f),d.set(S,r*V,A)),o.setMatrixAt(L,l)}o.instanceMatrix.needsUpdate=!0};return{im:o,B:m,raz(){for(let g of m)g.i=-1,g.t=-1},maj(g,x,y,w){if(!o.visible)return;let S=17,A=Math.floor((g-30)/S),M=n/2;for(let p=0;p<n;p++){let _=p%2?1:-1,C=(p-p%2)/2,R=A+(C-A%M+M*4)%M,L=m[p],O=R*2+(_>0?1:0);if(L.i!==O){L.i=O,L.c=_,L.t=-1,L.w=9+Zt(O)*4,L.l=12+Zt(O+3)*3.2,L.n=3+Math.floor(Zt(O+5)*6.9);let N=_*(8.6+L.w/2+Zt(O+8)*3),[B,V]=Yi(R*S,N);L.x=B,L.z=V,L.d=N,L.y=Yn(B,V)-.4,L.ry=Math.atan(Bn(V)),L.dec=Zt(O+11);let H=1;for(let Y of Ie.pads.value)Y.z&&Math.hypot(B-Y.x,V-Y.y)<Y.z+9&&(H=0);H||(L.n=0);let W=.75+Zt(O+13)*.5,J=Math.floor(Zt(O+17)*4);a.setRGB(...[[1.05,.96,.84],[.98,.78,.62],[.86,.88,.9],[1.1,1,.8]][J]).multiplyScalar(W);for(let Y=0;Y<s;Y++)o.setColorAt(p*s+Y,a);o.instanceColor.needsUpdate=!0,v(L,p)}L.t<0&&L.n&&y>=0&&(L.dec<.46&&L.z-y<62&&L.z>y||L.z<xt.gouf+16)&&(L.t=0,w&&w(L)),y===-2&&L.t<0&&L.n&&L.z<g+137&&L.dec<.66&&(L.t=.001),!(y===-2&&L.t>1.75+L.dec)&&L.t>=0&&L.t<6&&(L.t+=x,L.z<xt.gouf+4&&y>=0&&(L.y-=x*14),v(L,p))}}}}async function ym(i,e,t){let n={},s=async p=>{if(n[p])return n[p];let _=p==="beton2"?"beton":p,C={c:await Qt(_+".jpg",1)};return/champ|beton/.test(p)||(C.n=await Qt(_+"_n.jpg")),n[p]=C},r=await Qt("facade.jpg",1),o=new Uint8Array(await(await fetch("tex/vol.bin")).arrayBuffer()),a=new Yr(o,64,64,64);a.format=uo,a.minFilter=a.magFilter=nn,a.wrapS=a.wrapT=a.wrapR=ui,a.unpackAlignment=1,a.needsUpdate=!0;let l=tM(i,e,a),c=nM(i,e),u=iM(i,e,t.bois),f=sM(i,e,t.fumee),h=rM(i,e),d=uM(i,e,await Qt("sapin.webp",1)),m=hM(i,e,r),v=e>1?60:30,g=new fi(new At(1,.35,1),t.goud,v);g.frustumCulled=!1,g.visible=!1,g.castShadow=!0,i.add(g);let x=Array.from({length:v},()=>({t:9,p:sn(),r:sn(),w:sn(),s:1})),y=0,w=0,S=new Ke,A=new Jt,M=new fn;return{mu:l,va:c,ch:u,vo:f,mo:h,fo:d,vi:m,charge:s,eb:g,th:0,async choisir(p,_,C){this.th=p;let R=Mf[p],[L,O]=await Promise.all([s(R.route[0]),s(R.champ)]);_.T.terre.value=L.c,_.T.terreN.value=L.n,_.T.champ.value=O.c,Ie.th.value=p;for(let N of["hzA","hzB","hzC","nuA","nuB","nuC","pouc","vegA"])Ie[N].value.copy(R[N]);Ie.mt.value.set(...R.mt),xt.orn=R.mt[0],Ie.vegK.value.set(...R.veg),Ie.swk.value=p?0:1,Ie.sun.value.set(...R.sun).normalize(),Ie.azB.value.set(R.sun[0],R.sun[2]).normalize();for(let N of _.brins)N.visible=p!==3&&p!==4;for(let N of _.cartesB)N.visible=p===0;_.sol.material.roughness=R.rough,l.m.visible=p===2||p===4,c.m.visible=p===1,u.visible=p===1||p===4,f.G.visible=p===2,h.visible=p===4,d.choisir(p),m.im.visible=p===3,g.visible=p===3,m.raz(),p===2&&(l.u.lit.value.setRGB(.27,.215,.19),l.u.omb.value.setRGB(.022,.016,.016),l.u.feu.value.setRGB(1,.16,.02),l.u.haut.value=74,l.u.cr.value=1.25),p===4&&(l.u.lit.value.setRGB(1.02,1,.98),l.u.omb.value.setRGB(.17,.25,.4),l.u.feu.value.setRGB(0,0,0),l.u.haut.value=58,l.u.cr.value=1.1),Ie.front.value.w=p===1?28:p===2?74:58,(p===0||p===3)&&Ie.front.value.set(0,1,-1e6,30),p!==2&&(Ie.volc.value.w=0),p&&Ie.tor.value.set(1e5,1e5,300,1),xt.gouf=-1e6,Ie.gouf.value=-1e6;for(let N of xt.fiss)N.set(-1e6,2.4,1,0);xt.fin.y=p===1?24:0},tomber(p,_){let C=x[y++%v];C.t=0,C.s=ei(3.4,1),C.p.set(p,ds(p,_)-.1,_),C.r.set(0,ei(6),0),C.w.set(ei(2.4,-2.4),ei(1,-1),ei(2.4,-2.4)),C.v=ei(1.5)},maj(p,_,C,R){let L=this.th;if((L===2||L===4)&&l.maj(p),L===1&&c.maj(p),L===4&&h.position.set(p.position.x,0,p.position.z),L===2){let O=fs(R.z)+470,N=R.z*.72+900;f.G.position.set(O,-8,N);let B=sn(O-p.position.x,230-p.position.y,N-p.position.z).normalize();Ie.volc.value.set(B.x,B.z,B.y,1),f.maj(C)}},pas(p,_,C,R){if(d.maj(_),m.maj(_,p,C,R),this.th===3){let L=0;for(let O=0;O<v;O++){let N=x[O];N.t>5||(N.t+=p,N.v+=13*p,N.p.y-=N.v*p,N.r.addScaledVector(N.w,p),S.compose(N.p,A.setFromEuler(M.set(N.r.x,N.r.y,N.r.z)),sn(N.s,1,N.s*.8)),N.t>5&&S.makeScale(0,0,0),g.setMatrixAt(O,S),L=1)}L&&(g.instanceMatrix.needsUpdate=!0)}}}}var je,ti,kt={},Sf=!0,Mm=(i=2,e=0)=>{let t=je.createBuffer(1,je.sampleRate*i,je.sampleRate),n=t.getChannelData(0),s=0;for(let r=0;r<n.length;r++){let o=Math.random()*2-1;e?(s=(s+.02*o)/1.02,n[r]=s*3.4):n[r]=o}return t},ba=(i,e,t,n=.7)=>{let s=je.createBufferSource();s.buffer=i,s.loop=!0;let r=je.createBiquadFilter();r.type=e,r.frequency.value=t,r.Q.value=n;let o=je.createGain();return o.gain.value=0,s.connect(r).connect(o).connect(ti),s.start(0,Math.random()*2),{s,F:r,g:o}},Rt={init(){if(je){je.resume();return}let i=window.AudioContext||window.webkitAudioContext;if(!i)return;je=new i;let e=je.createDynamicsCompressor();e.threshold.value=-14,ti=je.createGain(),ti.gain.value=Sf?.9:0,ti.connect(e).connect(je.destination);let t=Mm(3),n=Mm(4,1);kt.bl=t,kt.br=n,kt.vent=ba(t,"bandpass",420,.6),kt.siffle=ba(t,"bandpass",900,7),kt.gronde=ba(n,"lowpass",140),kt.train=ba(n,"bandpass",75,1.4),kt.route=ba(t,"lowpass",500);let s=je.createGain(),r=je.createBiquadFilter();s.gain.value=0,r.type="lowpass",r.frequency.value=420,kt.o=[["sawtooth",1],["square",.5],["sawtooth",1.5]].map(([l,c])=>{let u=je.createOscillator();u.type=l,u.m=c,u.frequency.value=40*c;let f=je.createGain();return f.gain.value=l==="square"?.5:.3,u.connect(f).connect(r),u.start(),u}),r.connect(s).connect(ti),kt.mot={g:s,f:r};let o=je.createGain();o.gain.value=0;let a=je.createBiquadFilter();a.type="lowpass",a.frequency.value=320;for(let l of[55,82.4,110.3,54.6]){let c=je.createOscillator();c.type="sawtooth",c.frequency.value=l,c.connect(a),c.start()}a.connect(o).connect(ti),kt.nappe={g:o,f:a}},muet(i){Sf=!i,ti&&ti.gain.setTargetAtTime(Sf?.9:0,je.currentTime,.05)},pause(i){je&&(i?je.suspend():je.resume())},maj(i){if(!je)return;let e=je.currentTime,t=(r,o,a=.12)=>r.setTargetAtTime(o,e,a),n=i.pres,s=.5+.5*Math.sin(e*1.3)*Math.sin(e*.47);t(kt.vent.g.gain,.05+.2*i.vent*(.6+.6*s)),t(kt.vent.F.frequency,330+300*i.vent*s+260*n),t(kt.siffle.g.gain,.05*i.vent*s),t(kt.siffle.F.frequency,700+500*s),t(kt.gronde.g.gain,.25+1.7*n),t(kt.gronde.F.frequency,90+260*n),t(kt.train.g.gain,2.4*n*n*(.75+.25*Math.sin(e*9))),t(kt.route.g.gain,i.jeu*Math.min(.16,i.v*.0045)*(i.champ?1.9:1)),t(kt.mot.g.gain,i.jeu*(.055+.05*i.gaz));for(let r of kt.o)t(r.frequency,(30+i.rpm*62)*r.m,.06);t(kt.mot.f.frequency,260+i.rpm*900,.06),t(kt.nappe.g.gain,i.jeu*(.012+.03*n),.5),t(kt.nappe.f.frequency,180+500*n,.5)},coup(i=1,e=180){if(!je)return;let t=je.currentTime,n=je.createBufferSource();n.buffer=kt.br;let s=je.createBiquadFilter(),r=je.createGain();s.type="lowpass",s.frequency.setValueAtTime(e*6,t),s.frequency.exponentialRampToValueAtTime(e,t+.3),r.gain.setValueAtTime(1.6*i,t),r.gain.exponentialRampToValueAtTime(.001,t+.6),n.connect(s).connect(r).connect(ti),n.start(t,Math.random()*2),n.stop(t+.7)},bois(i=12){if(!je)return;let e=je.currentTime;for(let t=0;t<i;t++){let n=je.createBufferSource();n.buffer=kt.bl;let s=je.createBiquadFilter(),r=je.createGain(),o=e+Math.random()*2.6;s.type="bandpass",s.frequency.value=300+Math.random()*1500,s.Q.value=3,r.gain.setValueAtTime(.7*Math.random(),o),r.gain.exponentialRampToValueAtTime(.001,o+.05+Math.random()*.14),n.connect(s).connect(r).connect(ti),n.start(o,Math.random()*2),n.stop(o+.25)}},tonnerre(i=1){if(!je)return;let e=je.currentTime+i,t=je.createBufferSource();t.buffer=kt.br,t.loop=!0;let n=je.createBiquadFilter(),s=je.createGain();n.type="lowpass",n.frequency.setValueAtTime(900,e),n.frequency.exponentialRampToValueAtTime(90,e+2.5),s.gain.setValueAtTime(.001,e),s.gain.linearRampToValueAtTime(1.5,e+.05);for(let r=1;r<7;r++)s.gain.linearRampToValueAtTime((1.3-.18*r)*(.4+Math.random()*.7),e+r*.4);s.gain.linearRampToValueAtTime(.001,e+3.6),t.connect(n).connect(s).connect(ti),t.start(e),t.stop(e+3.7)},bip(i=660,e=.12,t=.12){if(!je)return;let n=je.currentTime,s=je.createOscillator(),r=je.createGain();s.type="triangle",s.frequency.setValueAtTime(i,n),s.frequency.exponentialRampToValueAtTime(i*1.5,n+e),r.gain.setValueAtTime(t,n),r.gain.exponentialRampToValueAtTime(.001,n+e*2),s.connect(r).connect(ti),s.start(n),s.stop(n+e*2.1)},sirene(i=6){if(!je)return;let e=je.currentTime,t=je.createOscillator(),n=je.createGain(),s=je.createBiquadFilter();s.type="lowpass",s.frequency.value=900,t.type="sawtooth",t.frequency.setValueAtTime(180,e),t.frequency.linearRampToValueAtTime(560,e+2.2),t.frequency.setValueAtTime(560,e+i-2),t.frequency.linearRampToValueAtTime(190,e+i),n.gain.setValueAtTime(.001,e),n.gain.linearRampToValueAtTime(.055,e+1.5),n.gain.setValueAtTime(.055,e+i-1.5),n.gain.linearRampToValueAtTime(.001,e+i),t.connect(s).connect(n).connect(ti),t.start(e),t.stop(e+i)}};var Be=i=>document.getElementById(i),Zi=(i=0,e=0,t=0)=>new U(i,e,t),It=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),me=(i=1,e=0)=>e+Math.random()*(i-e),ni=(i,e,t)=>i+(e-i)*t,Hn=(i,e)=>1-Math.exp(-i*e),bm="avantlimpact",Gt={q:0,son:1,cat:0,pr:{}};try{Object.assign(Gt,JSON.parse(localStorage.getItem(bm)||"{}")),Gt.pr=Gt.pr||{}}catch{}var Ia=()=>{try{localStorage.setItem(bm,JSON.stringify(Gt))}catch{}},Em=new URLSearchParams(location.search),Tm=matchMedia("(pointer:coarse)").matches,fM=[{n:"EF1",t:"Premier signe",L:1900,w:11,kmh:150,vt:27,pl:4,ch:0,dg:"Le vent se l\xE8ve. Rejoins l\u2019abri."},{n:"EF2",t:"Terre arrach\xE9e",L:2300,w:15,kmh:200,vt:28.5,pl:6,ch:1,dg:"Des d\xE9bris tombent du ciel."},{n:"EF3",t:"La ferme s\u2019envole",L:2700,w:19,kmh:265,vt:30,pl:8,ch:2,dg:"Elle traverse la route. Garde du boost."},{n:"EF4",t:"Mur de poussi\xE8re",L:3100,w:24,kmh:330,vt:31,pl:10,ch:3,dg:"On ne voit plus l\u2019horizon."},{n:"EF5",t:"Fin du monde",L:3600,w:30,kmh:480,vt:32,pl:12,ch:4,dg:"Personne n\u2019en est jamais revenu."}],Wc=(i,e,t)=>i.map((n,s)=>({n:"Niveau "+(s+1),t:n,L:1900+s*450,vt:27.4+s*.95,pl:5+s*2,dg:e[s],val:t[s]})),Ln=[{id:"tornade",n:"Tornade",p:"La tornade est derri\xE8re toi. L\u2019abri est devant.",mort:"Emport\xE9",but:"l\u2019abri",niv:fM},{id:"tsunami",n:"Tsunami",p:"La mer arrive. Monte \xE0 l\u2019abri avant elle.",mort:"Englouti",cri:"La vague te rattrape !",vu:i=>i+" m de haut",niv:Wc(["La mer se retire","Mar\xE9e noire","La c\xF4te dispara\xEEt","M\xE9gatsunami"],["Prends la route de la colline.","Des conteneurs barrent la route.","Elle est plus rapide que pr\xE9vu.","Trente m\xE8tres d\u2019eau derri\xE8re toi."],[14,19,24,31])},{id:"volcan",n:"Volcan",p:"La montagne explose. La nu\xE9e br\xFBle tout.",mort:"Br\xFBl\xE9 par la nu\xE9e",cri:"La nu\xE9e te rattrape !",vu:i=>i+" \xB0C",niv:Wc(["Le r\xE9veil","Pluie de feu","Nu\xE9e ardente","Super-\xE9ruption"],["\xC9vite les roches en feu.","Regarde le ciel.","La nu\xE9e descend du volcan.","Tout le ciel s\u2019enflamme."],[420,610,820,1080])},{id:"seisme",n:"S\xE9isme",p:"La ville s\u2019ouvre en deux sous tes roues.",mort:"Tomb\xE9 dans la faille",cri:"Le sol s\u2019effondre !",vu:i=>"Magnitude "+String(i).replace(".",","),niv:Wc(["Premi\xE8re secousse","La rue se fend","Tout s\u2019\xE9croule","La grande faille"],["Contourne les fissures.","En boost, tu peux sauter les fissures.","Les immeubles tombent sur la route.","Il ne restera rien de la ville."],[6.4,7.2,8.1,9.3])},{id:"avalanche",n:"Avalanche",p:"Toute la montagne se d\xE9croche.",mort:"Enseveli",cri:"La neige te rattrape !",vu:i=>i+" km/h",niv:Wc(["La plaque se d\xE9tache","Blocs de glace","Mur blanc","La montagne s\u2019effondre"],["Descends vers l\u2019abri.","Des blocs traversent la route.","Garde du boost.","Plus rien ne l\u2019arr\xEAte."],[160,220,290,370])}],xe=0,Gn=Ln[0].niv,gs=null;Gt.et&&!Gt.pr.tornade&&(Gt.pr.tornade={n:Gt.n||1,et:Gt.et},delete Gt.n,delete Gt.et);var iu=(i=xe)=>Gt.pr[Ln[i].id]||(Gt.pr[Ln[i].id]={n:1,et:{}}),Os=Be("c"),en=new Fc({canvas:Os,antialias:!1,powerPreference:"high-performance",stencil:!1}),If="";try{let i=en.getContext(),e=i.getExtension("WEBGL_debug_renderer_info");If=e?i.getParameter(e.UNMASKED_RENDERER_WEBGL):""}catch{}var dM=/Mali-(4|T|G3|G5[12])|Adreno.*\b[2-5]\d\d\b|PowerVR|Intel.*HD/i.test(If)||(navigator.deviceMemory||8)<=3,kn=+Em.get("q")||Gt.q||(dM?1:Tm?2:3);en.toneMapping=mi;en.shadowMap.enabled=kn>1;en.shadowMap.type=lr;var xn=new Zs;xn.fog=new qo(9071176,.002);var ft=new an(58,1,.15,2600),ii=new Cs(16761466,4.6);xn.add(ii,ii.target);if(kn>1){ii.castShadow=!0,ii.shadow.mapSize.set(kn>2?2048:1024,kn>2?2048:1024);let i=ii.shadow.camera;i.left=i.bottom=-34,i.right=i.top=34,i.near=1,i.far=160,ii.shadow.bias=-6e-4,ii.shadow.normalBias=.05}var Ea=new ia(10126712,5913634,1.05);xn.add(Ea);var Pf=new Cs(12372223,0);Pf.position.set(-.3,1,.5);xn.add(Pf);var pM={type:On,samples:kn>1?4:0},Kc=new yn(4,4,pM),xr=new yn(4,4,{type:On,depthBuffer:!1}),Tf=xr.clone(),mM=xr.clone(),gM=new ls(-1,1,1,-1,0,1),Lf=new gt(new Mn(2,2)),wm=new Zs;Lf.frustumCulled=!1;wm.add(Lf);var Nf="varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",Xc=(i,e)=>{Lf.material=i,en.setRenderTarget(e),en.render(wm,gM)},Ds=new Yt({uniforms:{a:{value:null},p:{value:new Ae},s:{value:1}},vertexShader:Nf,depthTest:!1,fragmentShader:"varying vec2 u;uniform sampler2D a;uniform vec2 p;uniform float s;void main(){vec3 c=vec3(0.);float w=0.;for(int i=-5;i<=5;i++){float k=exp(-float(i*i)/9.);vec3 q=texture2D(a,u+p*float(i)).rgb;if(s>.5){float l=max(q.r,max(q.g,q.b));q*=smoothstep(1.0,2.4,l);q=min(q,vec3(9.));}c+=q*k;w+=k;}gl_FragColor=vec4(c/w,1.);}"}),xs=new Yt({uniforms:{a:{value:null},b:{value:null},t:Ie.t,ex:{value:1},vi:{value:0},no:{value:0},px:{value:new Ae},bl:{value:kn>1?1:0},de:{value:0}},vertexShader:Nf,depthTest:!1,fragmentShader:`varying vec2 u;uniform sampler2D a,b;uniform float t,ex,vi,no,bl,de;uniform vec2 px;float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
 void main(){vec2 q=u-.5;vec3 c;if(vi>.01){c=vec3(0.);for(int i=0;i<6;i++)c+=texture2D(a,u-q*vi*.018*float(i)*dot(q,q)*4.).rgb;c/=6.;}else c=texture2D(a,u).rgb;c+=texture2D(b,u).rgb*.55*bl;c*=ex;
 c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14);float l=dot(c,vec3(.2126,.7152,.0722));
 c=mix(vec3(l),c,.90);c=mix(c*vec3(.97,.98,.99)+vec3(.002,.002,.003),c*vec3(1.06,1.0,.90),smoothstep(.04,.55,l));c=pow(max(c,0.),vec3(1./2.2));c=mix(c,c*c*(3.-2.*c),.42);
 float r=dot(q,q);c*=1.-smoothstep(.10,.62,r)*.62;c=mix(c,c*vec3(.75,.30,.22),de*smoothstep(.12,.5,r));c+=(h(u*px+fract(t)*91.)-.5)*.034;c*=1.-no;gl_FragColor=vec4(c,1.);}`}),vr=1,Jc=1,$c=1,Ta=kn>2?1.5:kn>1?/Apple/.test(If)?1.6:1.25:.8,wf=()=>ft.aspect<1?68:Math.min(56,2*Math.atan(1/ft.aspect)*180/Math.PI*1.04);function eu(){Jc=Os.clientWidth||innerWidth,$c=Os.clientHeight||innerHeight,vr=Math.min(devicePixelRatio||1,Ta);let i=Math.round(Jc*vr),e=Math.round($c*vr);en.setPixelRatio(1),en.setSize(i,e,!1),Kc.setSize(i,e);let t=Math.max(2,i>>2),n=Math.max(2,e>>2);xr.setSize(t,n),Tf.setSize(t,n),mM.setSize(t,n),xs.uniforms.px.value.set(i,e),ft.aspect=Jc/$c,ft.fov=wf(),ft.updateProjectionMatrix()}var tu=()=>{(Os.clientWidth!==Jc||Os.clientHeight!==$c)&&eu()};window.ResizeObserver&&new ResizeObserver(tu).observe(Os);for(let i of["resize","orientationchange","pageshow","fullscreenchange"])addEventListener(i,()=>{tu();for(let e of[80,300,700,1500])setTimeout(tu,e)});window.visualViewport&&visualViewport.addEventListener("resize",tu);var jc=new yn(320,96,{type:On}),_o=new an(34,3.4,.5,2e3),xM=new Yt({uniforms:{a:{value:jc.texture}},vertexShader:Nf,depthTest:!1,fragmentShader:"varying vec2 u;uniform sampler2D a;void main(){vec3 c=texture2D(a,vec2(1.-u.x,u.y)).rgb*1.15;c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14);c=pow(c,vec3(1./2.2));gl_FragColor=vec4(c,1.);}"}),D={mode:"charge",niv:0,t:0,tm:0},b={x:0,y:0,z:0,a:0,vx:0,vz:0,v:0,st:0,gaz:1,sante:100,boost:50,bo:0,rx:0,rz:0,vy:0,h:0,air:0,inv:0,champ:0},ln={g:0,d:0,f:0,b:0,ar:0},fe={x:0,z:260,vx:0,vz:0,ph:"suit",t:0,cote:1,gap:150,w:18},st,_n,_r,tn,Am=[],Mo=[],Us=0,ms=0,mr=Zi(0,3,-9),gr=Zi(0,1,10),si=0;var qc=3,Qc=60,vM=0,Fs,ri=i=>{let[e,t]=Yi(i,0);return e};function Kn(i,e="",t=2.6,n=""){let s=Be("msg");s.innerHTML=`<b>${i}</b>${e?`<span>${e}</span>`:""}`,s.className="on "+n,clearTimeout(Kn.k),Kn.k=setTimeout(()=>s.className=n,t*1e3)}function _M(){for(let i of Mo)xn.remove(i.m);Mo=[]}var yo={arbre:[3,1],conteneur:[2.7,2],barque:[2.3,1.75],voiture:[2,1.75]},yM=[["paille","paille","arbre","caisse","tole"],["conteneur","barque","voiture","arbre","caisse","barque"],["arbre","bloc","arbre","voiture","bloc"],["voiture","bloc","caisse","bloc","voiture"],["rocher","arbre","rocher","voiture","arbre"]];function yr(i,e,t,n=0){let s=st.types[i](),[r,o]=Yi(e,t),a={k:i,m:s,x:r,z:o,r:{paille:1,arbre:2.6,tole:1,jerry:.9,caisse:.8,bombe:1.1,bloc:1.1,rocher:1.2,conteneur:2.8,barque:2.4,voiture:2.2}[i],h:{paille:.83,arbre:.32,tole:.12,jerry:.12,caisse:.5,bombe:.7,bloc:.6,rocher:1,conteneur:1.22,barque:.5,voiture:0}[i],y:0,vx:0,vz:0,vy:0,vol:0,ry:me(6.28),w:me(3,-3)};if(a.y=zn(r,o)+a.h,n){a.vol=1,a.y+=n,a.vy=-2;let l=me(1);a.w=me(6,3)}return i==="arbre"&&(a.ry=Math.atan(Bn(o))+me(.5,-.5)),yo[i]&&i!=="arbre"&&(a.ry=Math.atan(Bn(o))+Math.PI/2+me(.35,-.35)),i==="paille"&&(a.ry=me(.6,-.6)),i==="tole"&&(s.rotation.x=-1.5),s.position.set(r,a.y,o),s.rotation.y=a.ry,xn.add(s),Mo.push(a),a}function Df(i){D.niv=i;let e=Gn[i];if(_M(),D.G=150,D.phi=.45,D.fz=[],D.fi=0,b.saut=0,xs.uniforms.no.value=0,xt.fin.x=e.L,st.tombe.clear(),st.pots.forEach(o=>o.i=-1),Object.assign(b,{x:ri(0),z:0,a:Math.atan(Bn(0)),vx:0,vz:0,v:0,st:0,sante:100,boost:50,bo:0,h:0,vy:0,air:0,rx:0,rz:0,inv:0,capt:0}),b.y=zn(b.x,b.z),tn.G.visible=!0,tn.G.scale.setScalar(1),Object.assign(fe,{x:ri(-190)+30,z:-215,vx:0,vz:0,ph:"suit",t:0,gap:170,w:e.w||18,cote:Math.random()<.5?1:-1,n:0}),Ie.vent.value=xe?[0,1.1,.7,.35,1.2][xe]+i*.08:1+i*.16,Ie.dens.value=xe?[0,.0021,.0026,.003,.0024][xe]+i*3e-4:.0017+i*42e-5,xe&&(Ie.tor.value.set(1e5,1e5,300,1),fe.x=fe.z=1e5),_n.m.visible=_n.deb.visible=!xe,_n.u.opa.value=1,xe===3){for(let l of xt.fiss)l.set(-1e6,2.4,1,0);let o=300,a=1;for(;o<e.L-170;)D.fz.push({z:o,c:me()<.35?a:a=-a,l:me(5.4,4)}),o+=me(250,170)-i*18}xt.gouf=Ie.gouf.value=-1e6,xe||(st.granges[0].poser(-62,-25,Math.PI*0+.25),st.granges[0].im.visible=!0,st.gz=[420+me(120),0].concat([]),st.granges[1].poser(st.gz[0],me()<.5?27:-25,me(.6,-.6)+Math.PI),st.gp=1);let[t,n]=Yi(e.L,0);st.abri.position.set(t,Yn(t,n)-.05,n),st.abri.rotation.y=Math.atan(Bn(e.L)),Ie.pads.value[2].set(t,n+13,24),Ie.pads.value[3].set(0,0,0);for(let o=160;o<e.L-120;o+=me(210,150))yr("jerry",o,me(2.4,-2.4));let s=230,r=(e.L-420)/(e.pl+6);for(let o=0;o<e.pl+6&&(s+=r*me(1.25,.75),!(s>e.L-140));o++){let a=yM[xe],l=a[Math.floor(me(a.length))],c=me()<.5?1:-1;xe===3&&D.fz.some(u=>Math.abs(u.z-s)<26)||yr(l,s,l==="arbre"?c*2.6:yo[l]?c*me(2.7,2):c*me(2.7,.6))}}function MM(i){let e=Gn[D.niv];fe.t+=i;let t,n,s=26,r=.9,o=fe.z-b.z;if(D.mode==="intro"||D.mode==="menu")t=ri(b.z-150)+25+Math.sin(D.t*.2)*20,n=b.z-165+Math.sin(D.t*.13)*14,s=9;else if(D.mode==="gagne")t=fe.x+4,n=st.abri.position.z+60,s=22;else if(D.mode==="jeu"){let h=_n.u.opa;if(fe.ph==="suit"){t=ri(fe.z+20)+Math.sin(D.t*.6)*5;let d=Math.hypot(fe.x-b.x,o);d<fe.w*5?(t=b.x,n=b.z):n=fe.z+60,s=o<-170?48:27.5+D.niv*.55+(o<-110?4:0),r=2.2,h.value=Math.min(1,h.value+i*.8),fe.t>13+D.niv&&d>fe.w*3.4&&b.z<e.L-520&&(fe.ph="leve",fe.t=0,Kn("Elle se soul\xE8ve\u2026","",1.8))}else if(fe.ph==="leve"){if(t=fe.x,n=fe.z+20,s=16,h.value=Math.max(0,h.value-i*.6),h.value<=0){fe.ph="touche",fe.t=0,fe.cote=me()<.5?1:-1;let d=b.z+250+b.v*2.2;fe.x=ri(d)+fe.cote*(150+me(35)),fe.z=d,fe.vx=fe.vz=0,Kn("Elle retouche le sol devant toi !","Passe avant qu\u2019elle arrive !",3,"al"),Rt.sirene(5),Rt.tonnerre(.1),Us=1,t=fe.x,n=fe.z}}else{h.value=Math.min(1,h.value+i*.75);let d=Math.hypot(fe.x-b.x,o),m=Math.min(4,Math.abs(o)/Math.max(8,b.v));t=d<fe.w*5?b.x:ri(fe.z),n=d<fe.w*5?b.z:b.z+b.v*m,s=fe.t<1.2?3:10.5+D.niv*1.2,r=1.6,o<-fe.w*.5&&(fe.ph="suit",fe.t=0)}}else t=fe.x,n=fe.z;let a=t-fe.x,l=n-fe.z,c=Math.hypot(a,l)+.01,u=Math.min(s,c*1.2);fe.vx+=(a/c*u-fe.vx)*Hn(r,i),fe.vz+=(l/c*u-fe.vz)*Hn(r,i),fe.x+=fe.vx*i,fe.z+=fe.vz*i;let f=fe.w*(1+.06*Math.sin(D.t*.8));Ie.tor.value.set(fe.x,fe.z,300,f*(.35+.65*_n.u.opa.value)),_n.u.force.value=.9+D.niv*.12;for(let h of st.granges)if(!h.etat&&h.im.visible&&D.mode==="jeu"){let d=Math.hypot(h.x-fe.x,h.z-fe.z);(_n.u.opa.value>.5&&d<fe.w*3+55||h===st.granges[1]&&D.mode==="jeu"&&h.z-b.z<95&&h.z>b.z&&st.gp<9&&D.niv>0)&&(h.eclate(),Rt.bois(26),Kn("La grange s\u2019envole !","",1.8))}if(st.granges[1].z<b.z-60&&D.mode==="jeu"){let h=b.z+me(420,320);h<e.L-160?(st.gp++,st.granges[1].poser(h,me()<.5?27:-25,me(.6,-.6)+Math.PI)):Ie.pads.value[1].z=0}if(D.mode==="jeu"&&D.niv>0&&(ms-=i,ms<0)){ms=me(6.5,3.6)-D.niv*.55;let h=b.z+b.v*2.1+me(34,18);h<e.L-60&&yr(["paille","caisse","tole","arbre","paille"][Math.floor(me(5))],h,me(2.8,-2.8),44)}}function SM(i){let e=Gn[D.niv],t=Ie.front.value,n=D.mode==="jeu";if(D.mode==="menu")D.G=[0,46,62,15,52][xe]+Math.sin(D.t*.23)*7,D.phi=.3;else if(D.mode==="intro")D.G=ni(150,[0,74,86,40,80][xe],It(D.tm/4.6)),D.phi=.3;else if(n){let s=Math.max(-6,b.v),r=e.vt-[0,0,.5,0,.6][xe]+(D.G>120?5:0)+(D.G>85?1.2:0);D.G=Math.min(165,D.G+(s-r)*i*.85),D.phi=ni(D.phi,xe===3?0:1.02,Hn(.35,i)),D.G<34&&!D.cr&&(D.cr=1,Kn(Ln[xe].cri,"Boost !",1.8,"al")),D.G>60&&(D.cr=0),D.G<(xe===3?2:3.2)&&Aa()}else D.mode==="gagne"||D.mode==="fin"&&D.et?D.G=Math.max(xe===1?34:20,D.G-i*9):D.mode==="panne"?D.G-=i*26:D.mode==="pris"&&(D.G-=i*7);if(D.mode==="panne"&&D.G<3&&Aa(),D.mode!=="pris"&&D.mode!=="fin")if(si=It(1-(D.G-6)/62),xe===3){let s=b.z-D.G;xt.gouf=xt.gouf<-1e5?s:Math.max(xt.gouf,s)}else{let s=xe===1?1:-1,r=s*Math.sin(D.phi),o=Math.cos(D.phi);t.x=r,t.y=o,t.z=b.x*r+b.z*o-D.G}else xe!==3&&(t.z+=i*(D.mode==="pris"?15:0));if(xe===3){if(D.mode==="menu"&&(xt.gouf=b.z-D.G),Ie.gouf.value=xt.gouf,Math.random()<i*26){let s=ri(xt.gouf)+me(26,-26),r=xt.gouf+me(4,-1);gs.tomber(s,r),Math.random()<.45&&st.nuage(s,ds(s,r)+me(2),r,me(9,4),me(3,-3),me(5,2),2,2.4,.42)}if(n||D.mode==="panne")for(let s of D.fz){let r=s.z-b.z;if(!s.o&&r<96&&(s.o=1,s.k=D.fi++%6,xt.fiss[s.k].set(s.z,s.l,s.c,0)),s.o===1&&r<70){s.o=2,Rt.coup(1.1,70),Rt.tonnerre(0),Zn=Math.max(Zn,.55),Kn(s.c>0?"Fissure ! Passe \xE0 droite":"Fissure ! Passe \xE0 gauche","",1.6);for(let o=0;o<9;o++){let a=ri(s.z)+s.c*me(9);st.nuage(a,ds(a,s.z)+.6,s.z+me(2,-2),3,me(2,-2),me(6,2),me(2,-2),1.7,.5)}}s.o===2&&(xt.fiss[s.k].w=Math.min(1,xt.fiss[s.k].w+i*1.6))}Math.random()<i*(.1+D.niv*.05)&&D.mode!=="menu"&&(Zn=Math.max(Zn,.22),Rt.coup(.5,60))}else{let s={x:t.y,z:-t.x},r=ft.position.x*t.y-ft.position.z*t.x;if(Math.random()<i*(xe===1?30:16)&&D.G<130){let o=r+me(70,-70),a=me(4,-7),l=t.x*(t.z-a)+t.y*o,c=t.y*(t.z-a)-t.x*o,u=xe===1&&Math.random()<.5?Ie.front.value.w*me(1,.8):me(3);st.nuage(l,zn(l,c)+u,c,me(xe===1?8:15,4),t.x*9,me(4),t.y*9,1.9,xe===1?.42:.36)}}if(n&&(ms-=i,ms<0)){let s=b.z+b.v*2.2+me(30,16),r=s<e.L-70;if(xe===2){ms=me(3.2,1.9)-D.niv*.3,r&&yr("bombe",s,me(3,-3),52);for(let o=0;o<2;o++)yr("bombe",b.z+me(120,30),(me()<.5?1:-1)*me(46,9),me(90,50))}else if(xe===4){if(ms=me(6.2,4.2)-D.niv*.55,r){let o=yr("rocher",b.z+b.v*2.6+me(30,5),25);o.rou=1,o.vx=-9.6*Math.cos(Bn(o.z)),o.vz=0}}else ms=9}}function Sm(i){let e=Gn[D.niv],t=D.mode==="jeu"||D.mode==="gagne",n=It(ln.g-ln.d,-1,1);ln.ax?b.st=ni(b.st,It(-ln.ax,-1,1),Hn(12,i)):b.st=ni(b.st,n,Hn(n?7:10,i));let s=(b.x-fs(b.z))/Math.hypot(1,Bn(b.z));b.d=s,b.champ=It((Math.abs(s)-3.3)/1.2),b.bo=ln.b&&b.boost>0&&!ln.f&&D.mode==="jeu"?1:0,b.bo&&(b.boost=Math.max(0,b.boost-i*24));let r=.8+.2*b.sante/100,o=(29+b.bo*13)*r*(1-.46*b.champ),a=Math.sin(b.a),l=Math.cos(b.a),c=b.vx*a+b.vz*l,u=b.vx*l-b.vz*a,f=fe.x-b.x,h=fe.z-b.z,d=Math.hypot(f,h)+.1,m=xe?0:_n.u.opa.value,v=m*It((fe.w*8-d)/(fe.w*8));xe||(si=m*It(1-(d-fe.w)/(fe.w*7)));let g=f/d,x=h/d,y=Math.pow(v,2.4)*(25+D.niv*2),w=(g*.92+x*.42)*y-(xe?0:.45*Ie.vent.value*(.5+.5*Math.sin(D.t*1.7))),S=(x*.92-g*.42)*y;if(b.asp=y,y>8&&D.mode==="jeu"?(D.as||(D.as=1,Kn("Elle t\u2019aspire !","Boost pour t\u2019arracher",1.7,"al")),Math.random()<i*26&&st.nuage(b.x+me(4,-4),b.y+me(1.5,.2),b.z+me(4,-4),me(3,1.4),g*(14+y)+x*6,me(5,1),x*(14+y)-g*6,1.1,.42)):y<3&&(D.as=0),D.mode==="jeu"||D.mode==="gagne"){let H=ln.f?-26:c<o?(b.bo?15:8.5)*(1-.55*c/o):-(c-o)*1.6;ln.f&&c<.3&&(H=0),ln.ar&&(H=c>-7?-9:0),D.mode==="gagne"&&(H=-c*1.1),c+=H*i,ln.f&&c<0&&!ln.ar&&(c=0),c+=(w*a+S*l)*i*.62,u+=(w*l-S*a)*i*1.05;let W=b.champ?3.4:5.2,J=u;u*=Math.exp(-W*i);let Y=b.st*It(Math.abs(c)/7)*(1.18-.36*It(c/40))*Math.sign(c+.01);b.a+=Y*i;let re=Math.sin(b.a),ve=Math.cos(b.a);b.vx=c*re+u*ve,b.vz=c*ve-u*re,b.x+=b.vx*i,b.z+=b.vz*i,b.v=c,b.vl=u}b.saut=xe===3&&b.v>33.5?.35:Math.max(0,(b.saut||0)-i);let A=b.saut>0?ds:zn,M=(H,W)=>A(b.x+H*Math.cos(b.a)+W*Math.sin(b.a),b.z-H*Math.sin(b.a)+W*Math.cos(b.a)),p=(M(.75,1.4)+M(-.75,1.4))/2,_=(M(.75,-1.4)+M(-.75,-1.4))/2,C=(M(.75,1.4)+M(.75,-1.4))/2,R=(M(-.75,1.4)+M(-.75,-1.4))/2,L=(Math.random()-.5)*Math.abs(b.v)*(9e-4+.0035*b.champ),O=(p+_)/2;b.vy+=((O-b.y)*160-b.vy*15)*i,b.y+=b.vy*i+L,b.y=Math.max(b.y,O-.1),b.lev>.05&&(b.y+=b.lev*i*3);let N=It((b.v-(b.v0||0))/i*.0045,-.07,.05);b.v0=b.v;let B=It((y-9)/22)*.3;b.lev=ni(b.lev||0,B,Hn(5,i)),b.rx=ni(b.rx,Math.atan2(_-p,2.8)-N+b.lev*(x*l+g*a<0?1:-1)*(.8+.2*Math.sin(D.t*13)),Hn(9,i)),b.rz=ni(b.rz,Math.atan2(C-R,1.5)+b.st*.05*It(b.v/25)+It((w*l-S*a)*.01,-.22,.22)+Math.sin(D.t*7)*.012*si,Hn(8,i));let V=tn.G;V.position.set(b.x,b.y,b.z),V.rotation.set(b.rx,b.a,b.rz,"YXZ"),tn.rot=(tn.rot||0)+b.v*i/.4;for(let H of tn.rs)H.r.rotation.x=tn.rot,H.av&&(H.rotation.y=b.st*.45);if(Ie.camion.value.set(b.x,b.z,b.champ>.3?1:0,0),tn.mats._feu.emissiveIntensity=ln.f?7:1.6,b.v>4&&Math.random()<i*(14+b.v*.7)){let H=Math.random()<.5?.8:-.8;st.nuage(b.x-a*1.8+l*H,b.y+.35,b.z-l*1.8-a*H,1.5+b.v*.05,w*.4+me(1,-1),.9,S*.4,1.25,.3*(b.champ?.5:1))}if(b.sante<45&&Math.random()<i*14&&st.nuage(b.x+a*1.6,b.y+1.2,b.z+l*1.6,.8,w*.3,1.6,S*.3,1.2,.4),b.inv-=i,D.mode==="jeu"&&b.sante>0&&(b.sante=Math.min(100,b.sante+i*.5)),D.mode==="jeu"){for(let H of Mo){let W=H.x-b.x,J=H.z-b.z;if(H.vol||Math.abs(J)>12)continue;let Y=W*a+J*l,re=W*l-J*a,ve=H.k==="arbre"?.6:H.r*.8;if(H.k==="jerry"){Math.abs(Y)<2.6&&Math.abs(re)<1.75&&!H.pris&&(H.pris=1,H.m.visible=!1,b.boost=Math.min(100,b.boost+34),D.j=(D.j||0)+1,Rt.bip(620),Kn("+ Boost","",.9));continue}if(Math.abs(Y)<2.1+(yo[H.k]?yo[H.k][0]+.6:ve)){let ge=Math.abs(re)<.85+(H.k==="arbre"?0:H.r*.8);if(yo[H.k]){let Ze=Math.cos(H.ry),te=Math.sin(H.ry),[ye,Re]=yo[H.k];ge=0;for(let Oe=-ye;Oe<=ye;Oe+=.6){let Me=H.x+Ze*Oe-b.x,De=H.z-te*Oe-b.z,St=Me*a+De*l,Fe=Me*l-De*a;if(Math.abs(St)<2+Re*.4&&Math.abs(Fe)<Re){ge=1;break}}}if(ge&&b.inv<0){let Ze=It(Math.abs(b.v)/30),te={paille:13,arbre:24,tole:8,caisse:12,bombe:18,bloc:18,rocher:15,conteneur:28,barque:17,voiture:25}[H.k]*(.2+.6*Ze);b.sante-=te,b.inv=.7;let ye={paille:.55,arbre:.28,tole:.8,caisse:.62,bombe:.6,bloc:.5,rocher:.62,conteneur:.18,barque:.45,voiture:.32}[H.k],Re=/conteneur|voiture|arbre/.test(H.k);b.vx*=ye,b.vz*=ye,b.vy+=H.k==="tole"?1:2.4,Rt.coup(.5+Ze,H.k==="tole"?420:150),H.k==="caisse"&&Rt.bois(8),Zn=.35*(.4+Ze),H.vx=Re?(re>0?1:-1)*l*4:a*b.v*1.1+me(3,-3),H.vz=Re?-(re>0?1:-1)*a*4+2:l*b.v*1.1,H.vy=Re?.5:3+Ze*4,H.lib=1,H.rou=0,Re&&(b.vx-=(re>0?1:-1)*l*5,b.vz+=(re>0?1:-1)*a*5);for(let Oe=0;Oe<5;Oe++)st.nuage(b.x+a*2.4,b.y+.8,b.z+l*2.4,1.6,me(4,-4),me(3),me(4,-4),1,.5);Rm(60)}}}!xe&&_n.u.opa.value>.45&&d<fe.w*1.6+2||xe===3&&b.saut<=0&&zc(b.x+a*.6,b.z+l*.6)>7?Aa():b.sante<=0&&(b.sante=0,D.mode="panne",D.tm=0,Kn("Moteur mort","La tornade arrive",2.5,"al")),b.z>e.L+2&&EM()}}var Zn=0,Rm=i=>Ca.vib(i);function bM(i){for(let e of Mo){if(e.rou){e.x+=e.vx*i,e.z+=e.vz*i,e.y=ni(e.y,zn(e.x,e.z)+e.h+Math.abs(Math.sin(D.t*5+e.z))*.25,Hn(14,i)),e.m.rotation.z-=e.vx*i/1.1,e.m.position.set(e.x,e.y,e.z),Math.random()<i*9&&st.nuage(e.x+1,e.y-.5,e.z,1.8,3,1,0,1,.4),e.x-fs(e.z)<-34&&(e.rou=0,e.pris=1);continue}if(xe===3&&e.z<xt.gouf-1&&!e.vol){e.vy-=14*i,e.y+=e.vy*i,e.m.position.y=e.y,e.m.rotation.x+=i,e.m.visible=e.y>-60;continue}e.k==="bombe"&&e.vol&&Math.abs(e.z-b.z)<130&&Math.random()<i*24&&st.nuage(e.x,e.y+1.5,e.z,2.6,0,1.5,0,1.5,.5);let t=fe.x-e.x,n=fe.z-e.z,s=Math.hypot(t,n)+.1;if(!xe&&e.k!=="jerry"&&_n.u.opa.value>.5&&s<fe.w*2.6&&!e.asp&&(e.asp=1),e.asp)e.vx+=(-n/s*28+t/s*18-e.vx)*i*1.6,e.vz+=(t/s*28+n/s*18-e.vz)*i*1.6,e.vy+=(12-e.vy)*i,e.x+=e.vx*i,e.z+=e.vz*i,e.y+=e.vy*i,e.m.rotation.x+=i*4,e.m.rotation.z+=i*3;else if(e.vol){e.vy-=16*i,e.y+=e.vy*i,e.m.rotation.x+=e.w*i,e.m.rotation.z+=e.w*.6*i;let r=zn(e.x,e.z)+e.h;if(e.om||(e.om=1),e.y<=r)if(e.y=r,Math.abs(e.vy)>7&&!e.reb){e.reb=1,e.vy=-e.vy*.22;let o=It(1-Math.hypot(e.x-b.x,e.z-b.z)/70);Rt.coup(.9*o+.05,110),Zn=Math.max(Zn,.3*o);for(let a=0;a<7;a++)st.nuage(e.x+me(1,-1),r,e.z+me(1,-1),2.4,me(5,-5),me(3,.5),me(5,-5),1.3,.5)}else e.vol=0,e.m.rotation.set(e.k==="tole"?-1.5:0,e.ry,0)}else if(e.lib){e.vy-=14*i,e.x+=e.vx*i,e.z+=e.vz*i,e.y+=e.vy*i,e.m.rotation.x+=e.vz*i*.8;let r=zn(e.x,e.z)+e.h;e.y<r&&(e.y=r,e.vy=-e.vy*.3,e.vx*=.8,e.vz*=.8,Math.hypot(e.vx,e.vz)<1&&(e.lib=0))}else e.k==="jerry"&&(e.m.rotation.y+=i*1.8,e.y=zn(e.x,e.z)+.28+Math.sin(D.t*3+e.z)*.08);e.m.position.set(e.x,e.y,e.z),e.m.visible=!e.pris&&e.y<160&&Math.abs(e.z-b.z)<420}}function Aa(){D.mode!=="pris"&&(D.mode="pris",D.tm=0,b.an=Math.atan2(b.z-fe.z,b.x-fe.x),b.ra=Math.hypot(b.x-fe.x,b.z-fe.z),b.hh=Math.max(0,b.y-Yn(b.x,b.z)),b.cp=null,b.vc=[b.vx,b.vz],Be("hud").className="",Kn(Ln[xe].mort,"",2.4,"al"),Rt.coup(1.2,90),Rm([80,60,200]))}function EM(){D.mode="gagne",D.tm=0,Be("hud").className="";let i=1+(b.sante>=60?1:0)+((D.j||0)>=6||b.sante>=95?1:0);D.et=i;let e=iu(),t=e.et[D.niv]||0;i>t&&(e.et[D.niv]=i),e.n<D.niv+2&&(e.n=Math.min(Gn.length,D.niv+2)),Ia(),Kn("\xC0 l\u2019abri","",2.2),Rt.bip(520,.2,.16)}function bf(i){i||(D.et=0),Be("msg").className="",D.mode="fin",Be("fin").className="pan on";let e=Gn[D.niv];Be("ft").textContent=i?"Tu as surv\xE9cu":Ln[xe].mort,Be("fs").innerHTML=i?`${Ln[xe].n} \xB7 ${e.n} \xB7 ${e.t}`:`Il restait ${Math.max(0,Math.round((e.L-b.z)/10)*10)} m jusqu\u2019\xE0 l\u2019abri`,Be("fe").innerHTML=i?[1,2,3].map(n=>`<i class="${n<=D.et?"on":""}"></i>`).join(""):"",Be("fd").textContent=i?D.et<3?"Arrive avec moins de d\xE9g\xE2ts et plus de jerricans pour les 3 m\xE9dailles.":"Parcours parfait.":"";let t=i&&D.niv<Gn.length-1;Be("bs").hidden=!t,Be("bs").textContent=t?`Continuer vers ${Gn[D.niv+1].n}`:"",Be("br").className=t?"":"pri"}async function su(i){if(xe=i,Gn=Ln[i].niv,Gt.cat=i,Ia(),gs.th===i&&D.pret)return;D.pret=1,st.theme(i),await gs.choisir(i,_r);let e=Mf[i];ii.color.setHex(e.sol),ii.intensity=e.si,Ea.color.setHex(e.hs),Ea.groundColor.setHex(e.hg),Ea.intensity=e.hi,xs.uniforms.ex.value=e.ex,wM(),xn.environmentIntensity=e.env,Fs&&(Fs.intensity=i===2?260:90)}var Cm=()=>{for(let i of["men","fin","cho","pau","reg"])Be(i).className="pan"};async function Ra(i=Gt.cat){Cm(),await su(i),D.mode="menu",document.body.dataset.e="menu",Be("men").className="pan on",Be("hud").className="",Be("msg").className="",Be("sp").textContent=Ln[i].p,Be("bj").textContent=Ln[i].n==="Tornade"?"Fuir la tornade":{tsunami:"Fuir le tsunami",volcan:"Fuir le volcan",seisme:"Fuir le s\xE9isme",avalanche:"Fuir l\u2019avalanche"}[Ln[i].id],Df(Math.min(iu().n,Gn.length)-1),xe||(fe.x=ri(-150)+22,fe.z=-165,st.granges[0].poser(-52,-24,.25)),ft.position.set(0,0,0)}async function So(i,e=xe){Rt.init(),Cm(),await su(e),D.j=0,Df(i),D.mode="intro",D.tm=0,document.body.dataset.e="jeu";let t=Gn[i];xe||(fe.x=ri(-150)+22,fe.z=-165,st.granges[0].poser(-52,-24,.25)),D.ex=0,D.as=0,D.cr=0,Kn(xe?t.t:`${t.n} \u2014 ${t.t}`,t.dg,3),Rt.sirene(6),ms=5}function ru(i){i&&D.mode!=="jeu"||!i&&D.mode!=="pause"||(i?(D.av=D.mode,D.mode="pause",Be("pau").className="pan on",Rt.pause(1)):(D.mode="jeu",Be("pau").className="pan",Rt.pause(0)))}var wa=Zi(),Yc=Zi(),gn=Zi(),ps=Zi();function nu(i){let e=Math.sin(b.a),t=Math.cos(b.a),n=ft.aspect<1,s=6,r=9;if(D.mode==="menu"||D.mode==="intro"&&D.tm<4.4){let c=D.mode==="menu"?D.t*.05:0,u=b.a+(n?.02:.16)+Math.sin(c)*.05,f=D.mode==="menu"?n?9.6:7.6:ni(n?14:12,n?8.2:7.2,It(D.tm/4.4));gn.set(b.x+Math.sin(u)*f+t*(n?0:-1.2),0,b.z+Math.cos(u)*f-e*(n?0:-1.2)),gn.y=zn(gn.x,gn.z)+(n?1.75:1.35)+(xe===3?1.9:0),ps.set(b.x-e*30+t*(n?0:-5),b.y+(xe?n?[0,9,13,4.5,12][xe]:[0,7,10,3.4,9][xe]:n?9.6:7.4),b.z-t*30-e*(n?0:-5)),D.mode==="menu"?(ft.position.lengthSq()<1&&(mr.copy(gn),gr.copy(ps)),s=2,r=2):(s=30,r=30)}else if(D.mode==="pris"&&xe)gn.copy(b.cp||ft.position),ps.set(b.x,Math.max(b.y+1,xe===3?b.cp?b.cp.y-15:0:-99),b.z),s=5,r=7;else if(D.mode==="pris")gn.set(fe.x+Math.cos(b.an0||0)*fe.w*7,0,fe.z+Math.sin(b.an0||0)*fe.w*7),gn.copy(b.cp||ft.position),ps.set(b.x,b.y,b.z),s=1.5,r=5;else if(D.mode==="gagne"||D.mode==="fin"&&D.et){let c=st.abri;gn.set(c.position.x+Math.sin(b.a+2.75)*17,0,c.position.z+Math.cos(b.a+2.75)*17-4),gn.y=zn(gn.x,gn.z)+3.2,ps.set(c.position.x,c.position.y+5+D.tm*.8,c.position.z+6),s=1.6,r=2}else if(D.mode==="panne")gn.set(b.x+e*8+t*3,b.y+1.6,b.z+t*8-e*3),ps.set(b.x-e*20,b.y+6,b.z-t*20),s=2.2,r=3;else if(ln.v)gn.set(b.x+e*7.6,b.y+2.4,b.z+t*7.6),ps.set(b.x-e*16,b.y+4,b.z-t*16),s=14,r=14;else{let c=n?0:56-wf(),u=(n?8.6:7.2)+c*.06+b.bo*1.1,f=Math.atan2(b.vx,b.vz),h=b.v>3?b.a*.55+(b.a+Math.atan2(Math.sin(f-b.a),Math.cos(f-b.a)))*.45:b.a;gn.set(b.x-Math.sin(h)*u,0,b.z-Math.cos(h)*u),gn.y=Math.max(b.y+(n?3.5:2.65),zn(gn.x,gn.z)+1.3),ps.set(b.x+Math.sin(b.a)*11,b.y+(n?2.2:2-c*.1),b.z+Math.cos(b.a)*11),s=D.mode==="intro"?3.2:9,r=D.mode==="intro"?4:11}D.mode==="jeu"&&!ln.v&&(mr.x+=b.vx*i,mr.z+=b.vz*i,gr.x+=b.vx*i,gr.z+=b.vz*i),ln.v!==nu.v&&(nu.v=ln.v,s=r=999),mr.lerp(gn,Hn(s,i)),gr.lerp(ps,Hn(r,i)),Zn=Math.max(0,Zn-i*1.3);let o=(Zn*.5+si*si*.16+b.champ*Math.abs(b.v)*.0012+.006*Ie.vent.value)*(D.mode==="menu"?.4:1),a=D.t;ft.position.copy(mr),ft.position.x+=o*(Math.sin(a*31)+Math.sin(a*17.3)),ft.position.y+=o*(Math.sin(a*27.1)+Math.cos(a*13.7)),ft.position.y=Math.max(ft.position.y,zn(ft.position.x,ft.position.z)+.5),wa.copy(gr),ft.lookAt(wa),ft.rotateZ(o*.12*Math.sin(a*9.1)-b.st*.012*It(b.v/25)*(D.mode==="jeu"?1:0));let l=wf()+(D.mode==="jeu"?It(b.v/42)*9+b.bo*6:0);Math.abs(ft.fov-l)>.05&&(ft.fov=ni(ft.fov,l,Hn(5,i)),ft.updateProjectionMatrix())}var Im=Be("seg");Im.innerHTML="<i></i>".repeat(14);var TM=[...Im.children];function Pm(){let i=Gn[D.niv],e,t,n;if(xe){e=D.G,t=Math.round(3+11*si);let o=Ie.front.value,a=i.val;Be("kw").textContent=xe===1?Math.round(a*(.75+.25*si))+" m":xe===2?Math.round(a*(.45+.55*si)+Math.sin(D.t*3)*4)+" \xB0C":xe===3?(a-.4+.4*si+.05*Math.sin(D.t*2)).toFixed(1).replace(".",","):Math.round(a*(.8+.2*si)+Math.sin(D.t*2)*3)+" km/h",Be("ef").textContent=["","Vague","Nu\xE9e","S\xE9isme","Neige"][xe],n=xe===3?Math.PI:Math.atan2(-o.x,-o.y),D.voit=1}else{e=Math.hypot(fe.x-b.x,fe.z-b.z);let o=_n.u.opa.value,a=Math.round(Math.min(i.kmh,38+i.kmh*o*Math.pow(It(1.25-e/(fe.w*16)),1.5)+Math.sin(D.t*2)*3));t=Math.round(a/480*14),Be("kw").textContent=a+" km/h",Be("ef").textContent=a>322?"EF5":a>267?"EF4":a>218?"EF3":a>178?"EF2":a>138?"EF1":"EF0",n=Math.atan2(fe.x-b.x,fe.z-b.z),e-=fe.w,D.voit=o>.3}TM.forEach((o,a)=>o.className=a<t?a>10?"r":a>6?"o":"b":""),Be("km").textContent=Math.round(Math.abs(b.v)*3.6);let s=Math.max(0,i.L-b.z);Be("di").textContent=s>=1e3?(s/1e3).toFixed(1).replace(".",",")+" km":Math.round(s/10)*10+" m",Be("pr").style.width=It(b.z/i.L)*100+"%",Be("pt").style.left=It((xe?b.z-D.G:fe.z)/i.L)*100+"%",Be("sa").style.width=b.sante+"%",Be("sa").className=b.sante<35?"r":"",Be("bo").style.width=b.boost+"%",n-=Math.atan2(gr.x-mr.x,gr.z-mr.z),Be("rad").style.visibility=D.voit?"":"hidden",Be("fl").style.transform=`rotate(${-n}rad)`,Be("fm").textContent=Math.max(0,Math.round(e))+" m",Be("rad").className=e<(xe?34:fe.w*4)?"r":"";let r=(Math.cos(n)<.2||xe)&&e<330&&!ln.v&&kn>1&&D.voit;Be("mir").hidden=!r,D.mir=r}var Af=performance.now();function Lm(i){if(D.t+=i,D.tm+=i,Ie.t.value=D.t,D.mode==="intro"){b.v=ni(b.v,D.tm>1?15:3,Hn(1.2,i));let n=b.z+b.v*i;if(b.z=n,b.x=ri(n),b.a=Math.atan(Bn(n)),b.vx=Math.sin(b.a)*b.v,b.vz=Math.cos(b.a)*b.v,D.tm>1.7&&!D.ex&&(D.ex=1,xe?(Rt.coup(1.3,60),Zn=.5):(st.granges[0].eclate(),Rt.bois(40)),Rt.tonnerre(.1),xe<3&&(Us=1)),D.tm>5.4){D.mode="jeu",fe.t=0,fe.ph="suit",xe||(fe.z=b.z-Math.max(115,fe.w*5),fe.x=ri(fe.z)),D.G=Math.max(D.G,78-D.niv*4),Be("hud").className="on",Kn("Fonce !",Ca.aide(),2.6);let s=Be("aide");s&&(s.className="")}}if(D.mode==="pris"&&xe){let n=Ie.front.value,s=Math.sin(b.a),r=Math.cos(b.a);if(!b.cp){let a=xe===3?15:27,l=xe===3?s:n.x,c=xe===3?r:n.y;b.cp=Zi(b.x+l*a+c*4,0,b.z+c*a-l*4),b.cp.y=ds(b.cp.x,b.cp.z)+(xe===3?5.4:3.2),b.g0=xt.gouf}let o=D.tm;if(xe===3)b.vc[0]*=Math.exp(-3*i),b.vc[1]*=Math.exp(-3*i),b.x+=b.vc[0]*i*.5,b.z+=b.vc[1]*i*.5,xt.gouf=Math.min(b.z+5.5,Math.max(xt.gouf,b.g0)+i*13),o>.35&&(b.vy=Math.min(b.vy,0)-11*i,b.y+=b.vy*i,b.rx-=i*.75,b.rz+=i*.28);else{let a=15-7*It((o-1.3)/1.2);b.cp.x+=n.x*i*a,b.cp.z+=n.y*i*a,b.cp.y=Math.max(b.cp.y,zn(b.cp.x,b.cp.z)+2.6),b.x+=n.x*i*14,b.z+=n.y*i*14,b.hh=ni(b.hh,xe===1?7*Math.min(1,o*.9)+Math.sin(o*3)*1.6:3.2,Hn(2,i)),b.y=Yn(b.x,b.z)+b.hh,b.rx+=i*(xe===1?1.7:2.6),b.rz+=i*1.2}tn.G.position.set(b.x,b.y,b.z),tn.G.rotation.set(b.rx,b.a+o*.5,b.rz,"YXZ"),xs.uniforms.no.value=It((o-1.9)/1.3),o>3.6&&(b.cp=null,b.z=D.zm,tn.G.visible=!1,bf(0),xs.uniforms.no.value=0)}else if(D.mode==="pris"){if(b.an+=i*(3-.25*D.tm),b.ra=ni(b.ra,fe.w*(1.35+D.tm*.22),Hn(1.8,i)),b.hh+=i*(3+D.tm*5),!b.cp){let n=Math.atan2(ft.position.z-fe.z,ft.position.x-fe.x);b.cp=Zi(fe.x+Math.cos(n)*fe.w*6.2,0,fe.z+Math.sin(n)*fe.w*6.2),b.cp.y=zn(b.cp.x,b.cp.z)+3}b.x=fe.x+Math.cos(b.an)*b.ra,b.z=fe.z+Math.sin(b.an)*b.ra,b.y=Yn(b.x,b.z)+b.hh,tn.G.position.set(b.x,b.y,b.z),tn.G.rotation.x+=i*2.3,tn.G.rotation.z+=i*1.7,tn.G.rotation.y+=i*2,D.tm>5&&(b.cp=null,b.z=D.zm,bf(0))}else if(D.mode==="panne"){if(b.vx*=Math.exp(-1.2*i),b.vz*=Math.exp(-1.2*i),b.v*=Math.exp(-1.2*i),b.x+=b.vx*i,b.z+=b.vz*i,!xe){let n=b.x-fe.x,s=b.z-fe.z,r=Math.hypot(n,s);_n.u.opa.value=Math.min(1,_n.u.opa.value+i),fe.x+=n/r*i*46,fe.z+=s/r*i*46,r<fe.w*1.7&&Aa()}D.mode==="panne"&&Sm(i)}else D.mode!=="fin"&&(Sm(i),D.mode==="jeu"&&(D.zm=b.z));D.mode==="gagne"&&D.tm>5.2&&bf(1),xe?SM(i):MM(i),bM(i),gs.pas(i,Math.min(ft.position.z,b.z)-(D.mode==="menu"||D.mode==="intro"?150:0),D.mode==="jeu"||D.mode==="panne"?b.z:D.mode==="menu"||D.mode==="intro"?-2:-1,n=>{let s=It(1-Math.abs(n.z-b.z)/90);Rt.coup(.9*s,70),Rt.bois(10),Zn=Math.max(Zn,.35*s);for(let r=0;r<8;r++)st.nuage(n.x-n.c*me(8),n.y+me(7),n.z+me(6,-6),me(12,6),-n.c*me(8,2),me(4),me(3,-3),3,.5);n.z>b.z+22&&n.z<Gn[D.niv].L-60&&D.niv>0&&Math.random()<.4+.15*D.niv&&yr("bloc",n.z+me(5,-5),n.c*me(2.6,-.6),20)}),qc-=i,qc<0&&(qc=xe>2?1e9:me(9,3)-D.niv*.5,Us=me(1,.5),Ie.eclair.value.set(me(1,-1),me(.5,.12),me(1,-1),0),D.mode!=="menu"&&xe<3&&Rt.tonnerre(me(2,.3))),Us=Math.max(0,Us-i*2.4);let e=Us*(.55+.45*Math.sin(D.t*60))*(Us>.35&&Us<.5?.1:1);Ie.eclair.value.w=e*.8,Pf.intensity=e*2.2,xe>2&&(qc=2);let t=ft.position;if(st.maj(i,{x:t.x,z:Math.min(t.z,b.z)},D.t),Math.random()<i*(2+Ie.vent.value*3)*(xe===1?.35:xe===3?.5:1)){let n=Zi();ft.getWorldDirection(n);let s=t.z+n.z*me(55,10),r=t.x+n.x*me(50,10)+me(24,-24),o=Ie.front.value;st.nuage(r,ds(r,s)+me(1.6,.3),s,me(11,6),(xe?o.x*6:-7)*Ie.vent.value,.3,xe?o.y*5:-2,3,(xe===1?.08:.16)+.05*D.niv)}Be("abr"),st.abri.visible=st.abri.position.z-t.z<700;for(let n of st.abri.gy)n.material.opacity=.35+.65*Math.pow(Math.max(0,Math.sin(D.t*5)),3);Rt.maj({pres:si,vent:Ie.vent.value,v:Math.abs(b.v),gaz:ln.f?0:1,rpm:It(Math.abs(b.v)%11/11*.6+b.v/60+.1),jeu:D.mode==="jeu"||D.mode==="intro"?1:0,champ:b.champ})}var qb=Zi();function Rf(i){nu(i),Ie.cam.value.copy(ft.position),_r.maj(ft.position),xe||_n.maj(ft),gs.maj(ft,i,D.t,b);let e=tn.G.position;ii.target.position.set(e.x+Math.sin(b.a)*(D.mode==="jeu"?14:-6),e.y,e.z+Math.cos(b.a)*(D.mode==="jeu"?14:-6)),ii.position.copy(ii.target.position).addScaledVector(Ie.sun.value,80);for(let[n,s]of Am){n.getWorldPosition(wa),Yc.copy(ft.position).sub(wa).normalize();let r=Yc.x*Math.sin(b.a)+Yc.z*Math.cos(b.a);s.position.copy(wa).addScaledVector(Yc,.3),s.material.opacity=It(r*1.5-.2)*.95,s.visible=r>.13}Fs&&(Fs.position.set(b.x+Math.sin(b.a)*2.1,b.y+1.1,b.z+Math.cos(b.a)*2.1),Fs.target.position.set(b.x+Math.sin(b.a)*20,b.y+.3,b.z+Math.cos(b.a)*20)),en.setRenderTarget(Kc),en.render(xn,ft),kn>1&&(Ds.uniforms.a.value=Kc.texture,Ds.uniforms.s.value=1,Ds.uniforms.p.value.set(2.2/xr.width,0),Xc(Ds,xr),Ds.uniforms.s.value=0,Ds.uniforms.a.value=xr.texture,Ds.uniforms.p.value.set(0,2.2/xr.height),Xc(Ds,Tf),xs.uniforms.b.value=Tf.texture);let t=xs.uniforms;if(t.a.value=Kc.texture,t.vi.value=D.mode==="jeu"?b.bo*2.4+It(b.v/45)*.32:0,t.de.value=D.mode==="jeu"?It(si*1.3-.75):0,Xc(xs,null),D.mir&&D.mode==="jeu"){if(++vM%2===0||!jc.ok){jc.ok=1,_o.position.set(b.x,b.y+2,b.z);{let a=Ie.front.value,l=xe&&xe!==3?.55:0;_o.lookAt(b.x-Math.sin(b.a)*20*(1-l)-a.x*20*l,b.y+4.6,b.z-Math.cos(b.a)*20*(1-l)-a.y*20*l)}_o.updateMatrixWorld(),xe?gs.maj(_o,0,D.t,b):_n.maj(_o),tn.G.visible=!1,en.shadowMap.autoUpdate=!1,en.setRenderTarget(jc),en.render(xn,_o),xe?gs.maj(ft,0,D.t,b):_n.maj(ft),en.shadowMap.autoUpdate=!0,tn.G.visible=!0}let n=Os.width,s=Os.height,r=Math.round(Math.min(n*.52,s*.6,520*vr)),o=Math.round(r/3.4);en.setRenderTarget(null),en.autoClear=!1,en.setViewport((n-r)/2,s-o-Math.round((parseFloat(getComputedStyle(Be("mir")).top)||70)*vr),r,o),Xc(xM,null),en.setViewport(0,0,n,s),en.autoClear=!0,Be("mir").style.width=r/vr+"px",Be("mir").style.height=o/vr+"px"}}var Zc=0;function Nm(i){requestAnimationFrame(Nm);let e=Math.min(.05,(i-Af)/1e3);if(Af=i,Ca.manette(e),D.mode==="pause"||D.gel)return;let t=Math.ceil(e/.0168);for(let n=0;n<t;n++)Lm(e/t);Rf(e),D.mode==="jeu"&&(Pm(),Ca.gronde(e,It(si*1.25-.35)+It(Zn*.8),b.bo*.22+b.champ*.2)),!Em.has("q")&&e>0&&(Qc+=(1/e-Qc)*.03,D.mode==="jeu"&&(Qc<40?++Zc>50&&(Zc=0,Ta>.55?(Ta=Math.max(.5,Ta*.86),eu()):(!D.al||D.al<4)&&(D.al=(D.al||0)+1,_r.alleger())):Zc=Math.max(0,Zc-1)))}var Ca=Wf({K:ln,S:D,sv:Gt,garde:Ia,pause:ru,menu:()=>{D.mode==="pause"&&Rt.pause(0),Ra()},son:Rt,tact:Tm,categorie:i=>{let e=Ln.length;Be("ca").children[(Uf+i+e)%e].click()}});document.addEventListener("visibilitychange",()=>{document.hidden?(ru(1),Rt.pause(1)):D.mode!=="pause"&&Rt.pause(0)});document.addEventListener("contextmenu",i=>i.preventDefault());var Uf=0;function Dm(i=xe){let e=Be("ca").contains(document.activeElement);Uf=i,Be("men").className="pan",Be("cho").className="pan on",Be("ca").innerHTML=Ln.map((s,r)=>`<button data-c="${r}" aria-pressed="${r===i}" style="background-image:linear-gradient(transparent 35%,rgba(12,8,6,.85)),url(ui/c_${s.id}.jpg)"><b>${s.n}</b></button>`).join("");let t=Ln[i],n=iu(i);Be("li").innerHTML=t.niv.map((s,r)=>`<button data-n="${r}" ${r+1>n.n?"disabled":""}><b>${i?r+1:s.n}</b><span>${s.t}<small>${r+1>n.n?"Termine le niveau d\u2019avant":(s.L/1e3).toFixed(1).replace(".",",")+" km \xB7 "+(i?t.vu(s.val):s.kmh+" km/h")}</small></span><em>${[1,2,3].map(o=>`<i class="${o<=(n.et[r]||0)?"on":""}"></i>`).join("")}</em></button>`).join(""),e&&Be("ca").children[i].focus({preventScroll:!0})}Be("ca").onclick=i=>{let e=i.target.closest("button");if(e){let t=+e.dataset.c;Dm(t),su(t).then(()=>{D.mode==="menu"&&(Df(0),xe||(fe.x=ri(-150)+22,fe.z=-165,st.granges[0].poser(-52,-24,.25)),ft.position.set(0,0,0))})}};Be("li").onclick=i=>{let e=i.target.closest("button");e&&!e.disabled&&So(+e.dataset.n,Uf)};Be("bj").onclick=()=>So(Math.min(iu().n,Gn.length)-1);Be("bn").onclick=()=>Dm();for(let i of document.querySelectorAll("[data-m]"))i.onclick=()=>Ra();Be("br").onclick=()=>So(D.niv);Be("bs").onclick=()=>So(D.niv+1);Be("bp").onclick=()=>ru(1);Be("pc").onclick=()=>ru(0);Be("pr2").onclick=()=>{Rt.pause(0),So(D.niv)};Be("pq").onclick=()=>{Rt.pause(0),Ra()};var Um=()=>{for(let i of document.querySelectorAll("[data-son]"))i.textContent=Gt.son?"Son activ\xE9":"Son coup\xE9";Rt.muet(!Gt.son)};for(let i of document.querySelectorAll("[data-son]"))i.onclick=()=>{Gt.son=Gt.son?0:1,Ia(),Um()};var Cf=Be("qs");Cf.value=Gt.q;Cf.onchange=()=>{Gt.q=+Cf.value,Ia(),location.reload()};Be("bg").onclick=()=>{Be("men").className="pan",Be("reg").className="pan on"};var Ef=null;function wM(){Ef=Ef||new po(en);let i=new Zs,e=Ie.cam.value.clone(),t=Ie.tor.value.clone();Ie.cam.value.set(0,2,0),xe||Ie.tor.value.set(20,-160,300,18);let n=_r.ciel.parent;i.add(_r.ciel);let s=xn.environment;xn.environment=Ef.fromScene(i,0,.1,2e3).texture,s&&s.dispose(),n.add(_r.ciel),Ie.cam.value.copy(e),Ie.tor.value.copy(t),en.setRenderTarget(null)}(async()=>{eu(),Um(),_r=await im(xn,kn),st=await vm(xn,kn),_n=sm(xn,kn,st.bois),tn=await xm(),xn.add(tn.G);{let i=st.lueur(256,2.6);for(let e of[.6,-.6]){let t=new Wt;t.position.set(e,.98,2.06),tn.G.add(t);let n=new Ti(new hi({map:i,color:new Pe(3.2,2.3,1.3),blending:zi,depthWrite:!1,fog:!1,transparent:!0}));n.scale.setScalar(.8),n.renderOrder=24,xn.add(n),Am.push([t,n])}kn>1&&(Fs=new or(16767392,90,60,.4,.9,1.3),xn.add(Fs,Fs.target))}st.types.voiture=()=>{let i=new Kt,e=tn.epave(),t=new Pe().setHSL(me(),.35,.55);return e.traverse(n=>{if(n.isMesh){let s=n.material;n.material=yt(s.clone(),{k:"std"}),s.emissiveIntensity>1&&(n.material.emissiveIntensity=0),n.material.color.multiply(t).multiplyScalar(1.7)}}),e.rotation.y=Math.PI/2,i.add(e),i},gs=await ym(xn,kn,st),await Ra(Ln[Gt.cat]?Gt.cat:0),Rf(.016),Be("ch").className="off",requestAnimationFrame(i=>{Af=i,Nm(i)}),window.jeu={C:Ca,CATS:Ln,theme:su,E:xt,creu:zc,get cat(){return xe},get CT(){return gs},camMaj:nu,objs:()=>Mo,S:D,P:b,K:ln,tor:fe,U:Ie,D:st,T:_n,get NIV(){return Gn},sv:Gt,lancer:So,menu:Ra,pas:Lm,image:Rf,cam:ft,rd:en,hud:Pm,scene:xn,soleil:ii,hemi:Ea,mF:xs,taille:eu,get fps(){return Qc},get ech(){return Ta}}})().catch(i=>{console.error(i),Be("ct").textContent="Le jeu n\u2019a pas pu d\xE9marrer. Recharge la page."});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
