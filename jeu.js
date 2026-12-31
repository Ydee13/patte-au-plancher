(()=>{function yd({K:i,S:e,sv:t,garde:n,pause:s,menu:r,son:o,tact:a,categorie:c}){let l=$=>document.getElementById($),u=document.body,h="",f=0,d="",m={clav:["Fl\xE8ches ou ZQSD : tourner et freiner \xB7 Espace : boost","Fl\xE8ches ou ZQSD pour tourner et freiner, Espace pour le boost, C pour regarder derri\xE8re, \xC9chap pour la pause, F pour le plein \xE9cran."],ps:["Stick : tourner \xB7 R2 : boost \xB7 L2 : freiner","Stick gauche ou croix pour tourner, R2 ou \u2715 pour le boost, L2 ou \u25CB pour freiner, \u25B3 ou L1 pour regarder derri\xE8re, Options pour la pause."],xb:["Stick : tourner \xB7 RT : boost \xB7 LT : freiner","Stick gauche ou croix pour tourner, RT ou A pour le boost, LT ou B pour freiner, Y ou LB pour regarder derri\xE8re, Menu pour la pause."],tact:["Glisse \xE0 gauche pour tourner","Glisse le pouce sur la moiti\xE9 gauche pour tourner. Le boost, le frein et la vue arri\xE8re sont \xE0 droite."],bout:["Fl\xE8ches \xE0 gauche pour tourner","Les fl\xE8ches \xE0 gauche font tourner. Le boost, le frein et la vue arri\xE8re sont \xE0 droite."]},v=()=>h==="pad"?f?"ps":"xb":h==="tact"?t.di?"bout":"tact":"clav",g=()=>m[v()][0];function x(){u.dataset.in=h,u.classList.toggle("tact",h==="tact"),u.classList.toggle("fleches",!!t.di);for(let $ of document.querySelectorAll(".cmd"))$.textContent=m[v()][1]}let y=()=>Object.assign(i,{g:0,d:0,f:0,b:0,v:0,ar:0,ax:0});function T($){h!==$&&(h=$,y(),x())}let _;function A($){let B=l("nt");B.textContent=$,B.className="on",clearTimeout(_),_=setTimeout(()=>B.className="",2600)}let M=()=>document.querySelector(".pan.on"),p=$=>[...$.querySelectorAll("button,select,a")].filter(B=>!B.disabled&&!B.hidden&&B.offsetParent!==null);function b($){if($.id==="cho"){let B=[...$.querySelectorAll("#li button:not(:disabled)")];return B[B.length-1]}return $.querySelector(".pri:not([hidden])")||p($)[0]}function P($){$&&($.focus({preventScroll:!0}),$.scrollIntoView({block:"nearest"}))}let C=($,B)=>{let ze=$.options.length;$.selectedIndex=($.selectedIndex+B+ze)%ze,$.dispatchEvent(new Event("change"))};function O($,B){let ze=M();if(!ze)return;let Re=p(ze),Ve=document.activeElement;if(!Re.includes(Ve))return P(b(ze));if($&&Ve.tagName==="SELECT")return C(Ve,$);let he=Ve.getBoundingClientRect(),pt=1e9,We=null;for(let N of Re){if(N===Ve)continue;let w=N.getBoundingClientRect(),Y,pe;if(B?(Y=B>0?w.top-he.bottom:he.top-w.bottom,pe=Math.max(0,w.left-he.right,he.left-w.right)+Math.abs(w.left+w.width/2-he.left-he.width/2)*.1):(Y=$>0?w.left-he.right:he.left-w.right,pe=Math.max(0,w.top-he.bottom,he.top-w.bottom)*4),Y<-4)continue;let re=Math.max(0,Y)+pe*2;$&&pe>0||re<pt&&(pt=re,We=N)}let Ye=l("ca");We&&Ye.contains(We)&&!Ye.contains(Ve)&&(We=Ye.querySelector("[aria-pressed=true]")||We),P(We)}function V(){let $=M();if(!$||performance.now()<L)return;let B=document.activeElement;if(!p($).includes(B)){let ze=b($);ze&&ze.click();return}B.tagName==="SELECT"?C(B,1):B.click()}function S(){let $=M();!$||$.id==="men"||($.id==="pau"?s(0):r())}let I=()=>e.mode==="jeu",L=0,U=0;addEventListener("pointerdown",$=>{U=$.timeStamp},!0);let z=new MutationObserver($=>{for(let B of $)B.target.classList.contains("on")&&!/\bon\b/.test(B.oldValue||"")&&(L=1/0,requestAnimationFrame(()=>requestAnimationFrame(()=>{L=performance.now()+320})))});for(let $ of document.querySelectorAll(".pan"))z.observe($,{attributes:!0,attributeFilter:["class"],attributeOldValue:!0});let k=null;addEventListener("click",$=>{if(!$.isTrusted||!$.clientX&&!$.clientY||!$.target.closest)return;let B=$.target.closest(".pan");if(!B)return;let ze=$.timeStamp;if(Math.min(ze,U||1e15)<L||k&&k.p!==B.id&&ze-k.t<1500&&Math.hypot($.clientX-k.x,$.clientY-k.y)<70){k&&(k.t=ze),$.preventDefault(),$.stopPropagation();return}k={p:B.id,t:ze,x:$.clientX,y:$.clientY}},!0);let H={ArrowLeft:"g",KeyA:"g",ArrowRight:"d",KeyD:"d",ArrowDown:"f",KeyS:"f",Space:"b",ShiftLeft:"b",ShiftRight:"b",ArrowUp:"b",KeyW:"b",KeyC:"v",KeyR:"ar"},K={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]};function ce(){let $=document,B=$.documentElement;if($.fullscreenElement||$.webkitFullscreenElement)($.exitFullscreen||$.webkitExitFullscreen).call($);else{let ze=B.requestFullscreen||B.webkitRequestFullscreen;if(ze){let Re=ze.call(B);Re&&Re.catch&&Re.catch(()=>{})}}}addEventListener("keydown",$=>{if($.ctrlKey||$.metaKey||$.altKey)return;T("clav");let B=$.code;if(B==="Escape"||B==="KeyP"){$.repeat||(I()?s(1):S());return}if(B==="KeyF"&&!$.repeat)return ce();if(I()){let ze=H[B];ze&&(i[ze]=1,$.preventDefault());return}if(K[B]&&M())return $.preventDefault(),O(...K[B]);B==="Enter"&&!$.repeat&&M()&&($.preventDefault(),V())}),addEventListener("keyup",$=>{let B=H[$.code];B&&h==="clav"&&(i[B]=0)}),addEventListener("blur",()=>{y(),I()&&s(1)}),addEventListener("pointerdown",$=>{$.pointerType==="touch"||$.pointerType==="pen"?T("tact"):T("clav"),I()&&o.pause(0)},!0);let de=($,B)=>{let ze=l($),Re=new Set;ze.addEventListener("pointerdown",Ve=>{Ve.preventDefault();try{ze.setPointerCapture(Ve.pointerId)}catch{}Re.add(Ve.pointerId),i[B]=1,ze.classList.add("ap")});for(let Ve of["pointerup","pointercancel","lostpointercapture"])ze.addEventListener(Ve,he=>{Re.delete(he.pointerId),Re.size||(i[B]=0,ze.classList.remove("ap"))})};de("bf","f"),de("bb","b"),de("bv","v"),de("bga","g"),de("bdr","d");{let $=l("zo"),B=l("ma"),ze=l("mb"),Re=null,Ve=0,he=()=>{Re=null,i.ax=0,B.className="to",ze.style.transform=""};$.addEventListener("pointerdown",pt=>{if(Re===null){Re=pt.pointerId;try{$.setPointerCapture(Re)}catch{}Ve=pt.clientX,B.style.left=Ve+"px",B.style.top=pt.clientY+"px",B.className="to on",pt.preventDefault()}}),$.addEventListener("pointermove",pt=>{if(pt.pointerId!==Re)return;let We=(pt.clientX-Ve)/52;Math.abs(We)>1&&(Ve=pt.clientX-Math.sign(We)*52,We=Math.sign(We),B.style.left=Ve+"px"),i.ax=Math.abs(We)<.06?1e-6:We,ze.style.transform=`translate(${We*40}px)`});for(let pt of["pointerup","pointercancel","lostpointercapture"])$.addEventListener(pt,We=>{We.pointerId===Re&&he()})}for(let $ of["gesturestart","dblclick"])document.addEventListener($,B=>B.preventDefault());document.addEventListener("touchmove",$=>{(!$.target.closest||!$.target.closest(".pan")||$.touches.length>1)&&$.preventDefault()},{passive:!1});let Ie;addEventListener("pointermove",$=>{$.pointerType==="mouse"&&(u.classList.remove("sans"),clearTimeout(Ie),Ie=setTimeout(()=>u.classList.add("sans"),1800))});let Q=$=>$?typeof $=="number"?$:Math.max($.value||0,$.pressed?1:0):0;function _e($){let B=[...$.buttons].map(Q),ze=[...$.axes];if($.mapping==="standard")return[B,ze[0]||0,ze[1]||0];let Re=B.slice();for(;Re.length<17;)Re.push(0);if(/054c|dualsense|dualshock|playstation/i.test($.id)&&!/xbox/i.test($.id)){Re[0]=B[1],Re[1]=B[2],Re[2]=B[0],Re[12]=Re[13]=Re[14]=Re[15]=0;let Ve=ze[9];if(Ve!==void 0&&Ve>=-1.01&&Ve<=1.01){let he=Math.round((Ve+1)*3.5);Re[12]=+(he===7||he<2),Re[15]=+(he>0&&he<4),Re[13]=+(he>2&&he<6),Re[14]=+(he>4)}}else B.length<=11&&ze.length>=6&&(Re[9]=B[7]||0,Re[8]=B[6]||0,Re[6]=ze[2]>0?ze[2]:0,Re[7]=ze[5]>0?ze[5]:0,Re[12]=+(ze[7]<-.5),Re[13]=+(ze[7]>.5),Re[14]=+(ze[6]<-.5),Re[15]=+(ze[6]>.5));return[Re.map(Ve=>Ve||0),ze[0]||0,ze[1]||0]}let Te=-1,Be=[],ve=0,we="",je=0,Ce="",Ze=()=>{try{return[...navigator.getGamepads?navigator.getGamepads():[]].filter($=>$&&$.connected!==!1)}catch{return[]}},Je=$=>{f=/xbox|xinput|045e/i.test($.id)?0:/054c|dualsense|dualshock|playstation|wireless controller/i.test($.id)?1:0,d=f?/0ce6|0df2|dualsense/i.test($.id)?"Manette PS5":"Manette PlayStation":/xbox|xinput|045e/i.test($.id)?"Manette Xbox":"Manette"};function le($){let B=Ze();if(!B.length)return;let ze=M()?M().id:e.mode;ze!==Ce&&(Ce=ze,je=performance.now());let Re=null;for(let Y of B){let[pe,re,Se]=_e(Y);if(Math.abs(re)>.3||Math.abs(Se)>.3||pe.some(Pe=>Pe>.4)){Re=Y;break}}if(Re&&(h!=="pad"||Re.index!==Te)&&(Te=Re.index,Je(Re),Be=_e(Re)[0].map(Y=>Y>.4),h="",T("pad")),h!=="pad")return;let Ve=B.find(Y=>Y.index===Te);if(!Ve)return;let[he,pt,We]=_e(Ve),Ye=Y=>he[Y]>.4,N=Y=>Ye(Y)&&!Be[Y],w=performance.now()-je>450;if(I()){let Y=Math.abs(pt);i.ax=Y>.12?Math.sign(pt)*Math.pow(Math.min(1,(Y-.12)/.83),1.25):Ye(14)?-1:Ye(15)?1:0,i.f=he[6]>.2||Ye(1)?1:0,i.b=!i.f&&(he[7]>.2||Ye(0)||Ye(5))?1:0,i.v=Ye(3)||Ye(4)?1:0,N(9)&&s(1)}else{y();let Y=M();if(Y){p(Y).includes(document.activeElement)||P(b(Y));let pe=Ye(14)||pt<-.55?-1:Ye(15)||pt>.55?1:0,re=Ye(12)||We<-.55?-1:Ye(13)||We>.55?1:0,Se=re?"y"+re:pe?"x"+pe:"";Se!==we?(we=Se,ve=.38,Se&&O(re?0:pe,re)):Se&&(ve-=$)<0&&(ve=.13,O(re?0:pe,re)),N(9)&&Y.id==="pau"?s(0):w&&(N(0)?V():N(1)?S():Y.id==="cho"&&(N(4)||N(5))&&c(N(5)?1:-1))}}Be=he.map(Y=>Y>.4)}function be($,B,ze){if(h!=="pad"||t.vi===0)return;let Re=Ze().find(he=>he.index===Te),Ve=Re&&Re.vibrationActuator;if(!(!Ve||!Ve.playEffect))try{let he=Ve.playEffect("dual-rumble",{startDelay:0,duration:ze,strongMagnitude:Math.min(1,$),weakMagnitude:Math.min(1,B)});he&&he.catch&&he.catch(()=>{})}catch{}}let Ae=$=>{if(t.vi!==0){try{h==="tact"&&navigator.vibrate&&navigator.vibrate($)}catch{}Array.isArray($)?be(1,1,700):be(.8,.6,180)}},Ge=0,Ne=($,B,ze)=>{Ge-=$,Ge<0&&B+ze>.08&&(Ge=.16,be(B*.75,B*.35+ze,200))};addEventListener("gamepadconnected",$=>{Je($.gamepad),A(d+" pr\xEAte")}),addEventListener("gamepaddisconnected",$=>{h==="pad"&&$.gamepad.index===Te&&(Te=-1,I()&&s(1),T(a?"tact":"clav"),A("Manette d\xE9branch\xE9e"))});let at=l("bdi"),Qe=l("bvi"),dt=()=>{at.textContent=t.di?"Direction au doigt : fl\xE8ches":"Direction au doigt : glisser",Qe.textContent=t.vi===0?"Vibrations coup\xE9es":"Vibrations activ\xE9es"};at.onclick=()=>{t.di=t.di?0:1,n(),dt(),x()},Qe.onclick=()=>{t.vi=t.vi===0?1:0,n(),dt(),Ae(60)},dt(),!a&&!navigator.maxTouchPoints&&(at.hidden=!0),l("bpl").onclick=ce;let vt=document.documentElement;return!vt.requestFullscreen&&!vt.webkitRequestFullscreen&&(l("bpl").hidden=!0,!navigator.standalone&&/iP(hone|ad|od)/.test(navigator.userAgent)&&(l("ios").hidden=!1)),T(a?"tact":"clav"),{manette:le,vib:Ae,gronde:Ne,aide:g,get src(){return h}}}var vp=0,Mh=1,_p=2;var vr=1,yp=2,vo=3,Wi=0,An=1,Ot=2,_r=0,_o=1,ci=2,bh=3,Sh=4,yo=5;var yr=100,Mp=101,bp=102,Sp=103,Ep=104,Tp=200,Mo=201,wp=202,Ap=203,Eh=204,Mr=205,Rp=206,Cp=207,Ip=208,Pp=209,Lp=210,Np=211,Dp=212,Fp=213,Up=214,Hc=0,kc=1,Gc=2,Jr=3,Vc=4,Wc=5,Xc=6,qc=7,gl=0,Op=1,Bp=2,yi=0,Th=1,wh=2,Ah=3,Rh=4,Ch=5,Ih=6,Ph=7,oh="attached",zp="detached",Lh=300,bs=301,Vs=302,Ia=303,Pa=304,jn=1e3,mi=1001,Qr=1002,Xt=1003,bo=1004;var La=1005;var on=1006,xl=1007;var Xi=1008;var ti=1009,Nh=1010,Dh=1011,So=1012,vl=1013,Li=1014,zn=1015,Kn=1016,_l=1017,yl=1018,br=1020,Fh=35902,Uh=35899,Oh=1021,Bh=1022,Mi=1023,Hi=1026,qi=1027,Eo=1028,Ml=1029,Ws=1030,bl=1031;var Sl=1033,Na=33776,Da=33777,Fa=33778,Ua=33779,El=35840,Tl=35841,wl=35842,Al=35843,Rl=36196,Cl=37492,Il=37496,Pl=37488,Ll=37489,Oa=37490,Nl=37491,Dl=37808,Fl=37809,Ul=37810,Ol=37811,Bl=37812,zl=37813,Hl=37814,kl=37815,Gl=37816,Vl=37817,Wl=37818,Xl=37819,ql=37820,Yl=37821,Zl=36492,Kl=36494,$l=36495,jl=36283,Jl=36284,Ba=36285,Ql=36286;var sr=2300,rr=2301,Bc=2302,ah=2303,ch=2400,lh=2401,uh=2402,Hp=2500;var zh=0,za=1,To=2,kp=3200;var Ha=0,Gp=1,Ss="",Vt="srgb",Xn="srgb-linear",ia="linear",Ft="srgb";var zc=7680;var Vp=519,Wp=512,Xp=513,qp=514,Hh=515,Yp=516,Zp=517,kh=518,Gh=519,Vh=35044;var Wh="300 es",gi=2e3,eo=2001;function A0(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var R0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(R0.Float16Array=Float16Array);function C0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function to(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Kp(){let i=to("canvas");return i.style.display="block",i}var Md={},no=null;function sa(...i){let e="THREE."+i.shift();no?no("log",e,...i):console.log(e,...i)}function $p(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function tt(...i){i=$p(i);let e="THREE."+i.shift();if(no)no("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function rt(...i){i=$p(i);let e="THREE."+i.shift();if(no)no("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function xi(...i){let e=i.join(" ");e in Md||(Md[e]=!0,tt(...i))}function jp(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Jp={[Hc]:Hc,[Gc]:Xc,[Vc]:Vc,[Jr]:Wc,[kc]:kc,[Xc]:Gc,[qc]:qc,[Wc]:Jr},ki=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],bd=1234567,Qo=Math.PI/180,or=180/Math.PI;function Ni(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Un[i&255]+Un[i>>8&255]+Un[i>>16&255]+Un[i>>24&255]+"-"+Un[e&255]+Un[e>>8&255]+"-"+Un[e>>16&15|64]+Un[e>>24&255]+"-"+Un[t&63|128]+Un[t>>8&255]+"-"+Un[t>>16&255]+Un[t>>24&255]+Un[n&255]+Un[n>>8&255]+Un[n>>16&255]+Un[n>>24&255]).toLowerCase()}function _t(i,e,t){return Math.max(e,Math.min(t,i))}function Xh(i,e){return(i%e+e)%e}function I0(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function P0(i,e,t){return i!==e?(t-i)/(e-i):0}function ea(i,e,t){return(1-t)*i+t*e}function L0(i,e,t,n){return ea(i,e,1-Math.exp(-t*n))}function N0(i,e=1){return e-Math.abs(Xh(i,e*2)-e)}function D0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function F0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function U0(i,e){return i+Math.floor(Math.random()*(e-i+1))}function O0(i,e){return i+Math.random()*(e-i)}function B0(i){return i*(.5-Math.random())}function z0(i){i!==void 0&&(bd=i);let e=bd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function H0(i){return i*Qo}function k0(i){return i*or}function G0(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function V0(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function ka(i){return Math.pow(2,Math.floor(Math.log2(i)))}function W0(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),m=o((n-e)/2);switch(s){case"XYX":i.set(a*u,c*h,c*f,a*l);break;case"YZY":i.set(c*f,a*u,c*h,a*l);break;case"ZXZ":i.set(c*h,c*f,a*u,a*l);break;case"XZX":i.set(a*u,c*m,c*d,a*l);break;case"YXY":i.set(c*d,a*u,c*m,a*l);break;case"ZYZ":i.set(c*m,c*d,a*u,a*l);break;default:tt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function eu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function qh(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=eu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Yh(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=eu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var tu={DEG2RAD:Qo,RAD2DEG:or,generateUUID:Ni,clamp:_t,euclideanModulo:Xh,mapLinear:I0,inverseLerp:P0,lerp:ea,damp:L0,pingpong:N0,smoothstep:D0,smootherstep:F0,randInt:U0,randFloat:O0,randFloatSpread:B0,seededRandom:z0,degToRad:H0,radToDeg:k0,isPowerOfTwo:G0,ceilPowerOfTwo:V0,floorPowerOfTwo:ka,setQuaternionFromProperEuler:W0,normalize:Yh,denormalize:qh},Qh=class Qh{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_t(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(_t(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Qh.prototype.isVector2=!0;var xe=Qh,en=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],u=n[s+2],h=n[s+3],f=r[o+0],d=r[o+1],m=r[o+2],v=r[o+3];if(h!==v||c!==f||l!==d||u!==m){let g=c*f+l*d+u*m+h*v;g<0&&(f=-f,d=-d,m=-m,v=-v,g=-g);let x=1-a;if(g<.9995){let y=Math.acos(g),T=Math.sin(y);x=Math.sin(x*y)/T,a=Math.sin(a*y)/T,c=c*x+f*a,l=l*x+d*a,u=u*x+m*a,h=h*x+v*a}else{c=c*x+f*a,l=l*x+d*a,u=u*x+m*a,h=h*x+v*a;let y=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=y,l*=y,u*=y,h*=y}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],h=r[o],f=r[o+1],d=r[o+2],m=r[o+3];return e[t]=a*m+u*h+c*d-l*f,e[t+1]=c*m+u*f+l*h-a*d,e[t+2]=l*m+u*d+a*f-c*h,e[t+3]=u*m-a*h-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),h=a(r/2),f=c(n/2),d=c(s/2),m=c(r/2);switch(o){case"XYZ":this._x=f*u*h+l*d*m,this._y=l*d*h-f*u*m,this._z=l*u*m+f*d*h,this._w=l*u*h-f*d*m;break;case"YXZ":this._x=f*u*h+l*d*m,this._y=l*d*h-f*u*m,this._z=l*u*m-f*d*h,this._w=l*u*h+f*d*m;break;case"ZXY":this._x=f*u*h-l*d*m,this._y=l*d*h+f*u*m,this._z=l*u*m+f*d*h,this._w=l*u*h-f*d*m;break;case"ZYX":this._x=f*u*h-l*d*m,this._y=l*d*h+f*u*m,this._z=l*u*m-f*d*h,this._w=l*u*h+f*d*m;break;case"YZX":this._x=f*u*h+l*d*m,this._y=l*d*h+f*u*m,this._z=l*u*m-f*d*h,this._w=l*u*h-f*d*m;break;case"XZY":this._x=f*u*h-l*d*m,this._y=l*d*h-f*u*m,this._z=l*u*m+f*d*h,this._w=l*u*h+f*d*m;break;default:tt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],f=n+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(u-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+u)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(_t(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-s*a,this._w=o*u-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-t;if(a<.9995){let l=Math.acos(a),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ef=class ef{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Sd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Sd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),u=2*(a*t-r*s),h=2*(r*n-o*t);return this.x=t+c*l+o*h-a*u,this.y=n+c*u+a*l-r*h,this.z=s+c*h+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this.z=_t(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this.z=_t(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_t(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Iu.copy(this).projectOnVector(e),this.sub(Iu)}reflect(e){return this.sub(Iu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(_t(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};ef.prototype.isVector3=!0;var G=ef,Iu=new G,Sd=new en,tf=class tf{constructor(e,t,n,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],f=n[2],d=n[5],m=n[8],v=s[0],g=s[3],x=s[6],y=s[1],T=s[4],_=s[7],A=s[2],M=s[5],p=s[8];return r[0]=o*v+a*y+c*A,r[3]=o*g+a*T+c*M,r[6]=o*x+a*_+c*p,r[1]=l*v+u*y+h*A,r[4]=l*g+u*T+h*M,r[7]=l*x+u*_+h*p,r[2]=f*v+d*y+m*A,r[5]=f*g+d*T+m*M,r[8]=f*x+d*_+m*p,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*r*u+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,f=a*c-u*r,d=l*r-o*c,m=t*h+n*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return e[0]=h*v,e[1]=(s*l-u*n)*v,e[2]=(a*n-s*o)*v,e[3]=f*v,e[4]=(u*t-s*c)*v,e[5]=(s*r-a*t)*v,e[6]=d*v,e[7]=(n*c-l*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return xi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Pu.makeScale(e,t)),this}rotate(e){return xi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Pu.makeRotation(-e)),this}translate(e,t){return xi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Pu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};tf.prototype.isMatrix3=!0;var ht=tf,Pu=new ht,Ed=new ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Td=new ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function X0(){let i={enabled:!0,workingColorSpace:Xn,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ft&&(s.r=ls(s.r),s.g=ls(s.g),s.b=ls(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ft&&(s.r=jr(s.r),s.g=jr(s.g),s.b=jr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ss?ia:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Xn]:{primaries:e,whitePoint:n,transfer:ia,toXYZ:Ed,fromXYZ:Td,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Vt},outputColorSpaceConfig:{drawingBufferColorSpace:Vt}},[Vt]:{primaries:e,whitePoint:n,transfer:Ft,toXYZ:Ed,fromXYZ:Td,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Vt}}}),i}var bt=X0();function ls(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function jr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Nr,Yc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Nr===void 0&&(Nr=to("canvas")),Nr.width=e.width,Nr.height=e.height;let s=Nr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Nr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=to("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ls(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ls(t[n]/255)*255):t[n]=ls(t[n]);return{data:t,width:e.width,height:e.height}}else return tt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},q0=0,io=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:q0++}),this.uuid=Ni(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Lu(s[o].image)):r.push(Lu(s[o]))}else r=Lu(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Lu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Yc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(tt("Texture: Unable to serialize Texture."),{})}var Y0=0,Nu=new G,pn=class i extends ki{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=mi,s=mi,r=on,o=Xi,a=Mi,c=ti,l=i.DEFAULT_ANISOTROPY,u=Ss){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Y0++}),this.uuid=Ni(),this.name="",this.source=new io(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new xe(0,0),this.repeat=new xe(1,1),this.center=new xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ht,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Nu).x}get height(){return this.source.getSize(Nu).y}get depth(){return this.source.getSize(Nu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){tt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){tt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Lh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case jn:e.x=e.x-Math.floor(e.x);break;case mi:e.x=e.x<0?0:1;break;case Qr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case jn:e.y=e.y-Math.floor(e.y);break;case mi:e.y=e.y<0?0:1;break;case Qr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};pn.DEFAULT_IMAGE=null;pn.DEFAULT_MAPPING=Lh;pn.DEFAULT_ANISOTROPY=1;var nf=class nf{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=_t(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],u=c[4],h=c[8],f=c[1],d=c[5],m=c[9],v=c[2],g=c[6],x=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+v)<.1&&Math.abs(m+g)<.1&&Math.abs(l+d+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(l+1)/2,_=(d+1)/2,A=(x+1)/2,M=(u+f)/4,p=(h+v)/4,b=(m+g)/4;return T>_&&T>A?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=M/n,r=p/n):_>A?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=M/s,r=b/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=p/r,s=b/r),this.set(n,s,r,t),this}let y=Math.sqrt((g-m)*(g-m)+(h-v)*(h-v)+(f-u)*(f-u));return Math.abs(y)<.001&&(y=1),this.x=(g-m)/y,this.y=(h-v)/y,this.z=(f-u)/y,this.w=Math.acos((l+d+x-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this.z=_t(this.z,e.z,t.z),this.w=_t(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this.z=_t(this.z,e,t),this.w=_t(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_t(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};nf.prototype.isVector4=!0;var yt=nf,Zc=class extends ki{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:on,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new yt(0,0,e,t),this.scissorTest=!1,this.viewport=new yt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new pn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:on,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],c=a.images?a.images[0]:a.image;c.width=e,c.height=t,c.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new io(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Tn=class extends Zc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ra=class extends pn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Xt,this.minFilter=Xt,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var so=class extends pn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Xt,this.minFilter=Xt,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ml=class ml{constructor(e,t,n,s,r,o,a,c,l,u,h,f,d,m,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,u,h,f,d,m,v,g)}set(e,t,n,s,r,o,a,c,l,u,h,f,d,m,v,g){let x=this.elements;return x[0]=e,x[4]=t,x[8]=n,x[12]=s,x[1]=r,x[5]=o,x[9]=a,x[13]=c,x[2]=l,x[6]=u,x[10]=h,x[14]=f,x[3]=d,x[7]=m,x[11]=v,x[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ml().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Dr.setFromMatrixColumn(e,0).length(),r=1/Dr.setFromMatrixColumn(e,1).length(),o=1/Dr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=o*u,d=o*h,m=a*u,v=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=d+m*l,t[5]=f-v*l,t[9]=-a*c,t[2]=v-f*l,t[6]=m+d*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*u,d=c*h,m=l*u,v=l*h;t[0]=f+v*a,t[4]=m*a-d,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-m,t[6]=v+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*u,d=c*h,m=l*u,v=l*h;t[0]=f-v*a,t[4]=-o*h,t[8]=m+d*a,t[1]=d+m*a,t[5]=o*u,t[9]=v-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*u,d=o*h,m=a*u,v=a*h;t[0]=c*u,t[4]=m*l-d,t[8]=f*l+v,t[1]=c*h,t[5]=v*l+f,t[9]=d*l-m,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,d=o*l,m=a*c,v=a*l;t[0]=c*u,t[4]=v-f*h,t[8]=m*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=d*h+m,t[10]=f-v*h}else if(e.order==="XZY"){let f=o*c,d=o*l,m=a*c,v=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=f*h+v,t[5]=o*u,t[9]=d*h-m,t[2]=m*h-d,t[6]=a*u,t[10]=v*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Z0,e,K0)}lookAt(e,t,n){let s=this.elements;return si.subVectors(e,t),si.lengthSq()===0&&(si.z=1),si.normalize(),Ls.crossVectors(n,si),Ls.lengthSq()===0&&(Math.abs(n.z)===1?si.x+=1e-4:si.z+=1e-4,si.normalize(),Ls.crossVectors(n,si)),Ls.normalize(),ic.crossVectors(si,Ls),s[0]=Ls.x,s[4]=ic.x,s[8]=si.x,s[1]=Ls.y,s[5]=ic.y,s[9]=si.y,s[2]=Ls.z,s[6]=ic.z,s[10]=si.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],f=n[9],d=n[13],m=n[2],v=n[6],g=n[10],x=n[14],y=n[3],T=n[7],_=n[11],A=n[15],M=s[0],p=s[4],b=s[8],P=s[12],C=s[1],O=s[5],V=s[9],S=s[13],I=s[2],L=s[6],U=s[10],z=s[14],k=s[3],H=s[7],K=s[11],ce=s[15];return r[0]=o*M+a*C+c*I+l*k,r[4]=o*p+a*O+c*L+l*H,r[8]=o*b+a*V+c*U+l*K,r[12]=o*P+a*S+c*z+l*ce,r[1]=u*M+h*C+f*I+d*k,r[5]=u*p+h*O+f*L+d*H,r[9]=u*b+h*V+f*U+d*K,r[13]=u*P+h*S+f*z+d*ce,r[2]=m*M+v*C+g*I+x*k,r[6]=m*p+v*O+g*L+x*H,r[10]=m*b+v*V+g*U+x*K,r[14]=m*P+v*S+g*z+x*ce,r[3]=y*M+T*C+_*I+A*k,r[7]=y*p+T*O+_*L+A*H,r[11]=y*b+T*V+_*U+A*K,r[15]=y*P+T*S+_*z+A*ce,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],f=e[10],d=e[14],m=e[3],v=e[7],g=e[11],x=e[15],y=c*d-l*f,T=a*d-l*h,_=a*f-c*h,A=o*d-l*u,M=o*f-c*u,p=o*h-a*u;return t*(v*y-g*T+x*_)-n*(m*y-g*A+x*M)+s*(m*T-v*A+x*p)-r*(m*_-v*M+g*p)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],c=e[2],l=e[6],u=e[10];return t*(o*u-a*l)-n*(r*u-a*c)+s*(r*l-o*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],f=e[10],d=e[11],m=e[12],v=e[13],g=e[14],x=e[15],y=t*a-n*o,T=t*c-s*o,_=t*l-r*o,A=n*c-s*a,M=n*l-r*a,p=s*l-r*c,b=u*v-h*m,P=u*g-f*m,C=u*x-d*m,O=h*g-f*v,V=h*x-d*v,S=f*x-d*g,I=y*S-T*V+_*O+A*C-M*P+p*b;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/I;return e[0]=(a*S-c*V+l*O)*L,e[1]=(s*V-n*S-r*O)*L,e[2]=(v*p-g*M+x*A)*L,e[3]=(f*M-h*p-d*A)*L,e[4]=(c*C-o*S-l*P)*L,e[5]=(t*S-s*C+r*P)*L,e[6]=(g*_-m*p-x*T)*L,e[7]=(u*p-f*_+d*T)*L,e[8]=(o*V-a*C+l*b)*L,e[9]=(n*C-t*V-r*b)*L,e[10]=(m*M-v*_+x*y)*L,e[11]=(h*_-u*M-d*y)*L,e[12]=(a*P-o*O-c*b)*L,e[13]=(t*O-n*P+s*b)*L,e[14]=(v*T-m*A-g*y)*L,e[15]=(u*A-h*T+f*y)*L,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,h=a+a,f=r*l,d=r*u,m=r*h,v=o*u,g=o*h,x=a*h,y=c*l,T=c*u,_=c*h,A=n.x,M=n.y,p=n.z;return s[0]=(1-(v+x))*A,s[1]=(d+_)*A,s[2]=(m-T)*A,s[3]=0,s[4]=(d-_)*M,s[5]=(1-(f+x))*M,s[6]=(g+y)*M,s[7]=0,s[8]=(m+T)*p,s[9]=(g-y)*p,s[10]=(1-(f+v))*p,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Dr.set(s[0],s[1],s[2]).length(),a=Dr.set(s[4],s[5],s[6]).length(),c=Dr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),wi.copy(this);let l=1/o,u=1/a,h=1/c;return wi.elements[0]*=l,wi.elements[1]*=l,wi.elements[2]*=l,wi.elements[4]*=u,wi.elements[5]*=u,wi.elements[6]*=u,wi.elements[8]*=h,wi.elements[9]*=h,wi.elements[10]*=h,t.setFromRotationMatrix(wi),n.x=o,n.y=a,n.z=c,this}makePerspective(e,t,n,s,r,o,a=gi,c=!1){let l=this.elements,u=2*r/(t-e),h=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),m,v;if(c)m=r/(o-r),v=o*r/(o-r);else if(a===gi)m=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===eo)m=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=gi,c=!1){let l=this.elements,u=2/(t-e),h=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),m,v;if(c)m=1/(o-r),v=o/(o-r);else if(a===gi)m=-2/(o-r),v=-(o+r)/(o-r);else if(a===eo)m=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=m,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};ml.prototype.isMatrix4=!0;var ot=ml,Dr=new G,wi=new ot,Z0=new G(0,0,0),K0=new G(1,1,1),Ls=new G,ic=new G,si=new G,wd=new ot,Ad=new en,mn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(_t(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-_t(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(_t(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-_t(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(_t(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-_t(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:tt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return wd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(wd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ad.setFromEuler(this),this.setFromQuaternion(Ad,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};mn.DEFAULT_ORDER="XYZ";var oa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},$0=0,Rd=new G,Fr=new en,is=new ot,sc=new G,zo=new G,j0=new G,J0=new en,Cd=new G(1,0,0),Id=new G(0,1,0),Pd=new G(0,0,1),Ld={type:"added"},Q0={type:"removed"},Ur={type:"childadded",child:null},Du={type:"childremoved",child:null},Fu=!0,Uu=!0,Zt=class i extends ki{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$0++}),this.uuid=Ni(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new G,t=new mn,n=new en,s=new G(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ot},normalMatrix:{value:new ht}}),this.matrix=new ot,this.matrixWorld=new ot,this.matrixAutoUpdate=Fu,this.matrixWorldAutoUpdate=Uu,this.matrixWorldNeedsUpdate=!1,this.layers=new oa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Fr.setFromAxisAngle(e,t),this.quaternion.multiply(Fr),this}rotateOnWorldAxis(e,t){return Fr.setFromAxisAngle(e,t),this.quaternion.premultiply(Fr),this}rotateX(e){return this.rotateOnAxis(Cd,e)}rotateY(e){return this.rotateOnAxis(Id,e)}rotateZ(e){return this.rotateOnAxis(Pd,e)}translateOnAxis(e,t){return Rd.copy(e).applyQuaternion(this.quaternion),this.position.add(Rd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Cd,e)}translateY(e){return this.translateOnAxis(Id,e)}translateZ(e){return this.translateOnAxis(Pd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(is.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?sc.copy(e):sc.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),zo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?is.lookAt(zo,sc,this.up):is.lookAt(sc,zo,this.up),this.quaternion.setFromRotationMatrix(is),s&&(is.extractRotation(s.matrixWorld),Fr.setFromRotationMatrix(is),this.quaternion.premultiply(Fr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(rt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ld),Ur.child=e,this.dispatchEvent(Ur),Ur.child=null):rt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Q0),Du.child=e,this.dispatchEvent(Du),Du.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),is.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),is.multiply(e.parent.matrixWorld)),e.applyMatrix4(is),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ld),Ur.child=e,this.dispatchEvent(Ur),Ur.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zo,e,j0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zo,J0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return xi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Fu}static set DEFAULT_MATRIX_AUTO_UPDATE(e){xi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Fu=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return xi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Uu}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){xi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Uu=e}};Zt.DEFAULT_UP=new G(0,1,0);var Dt=class extends Zt{constructor(){super(),this.isGroup=!0,this.type="Group"}},eg={type:"move"},ro=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Dt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Dt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Dt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let v of e.hand.values()){let g=t.getJointPose(v,n),x=this._getHandJoint(l,v);g!==null&&(x.matrix.fromArray(g.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=g.radius),x.visible=g!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,m=.005;l.inputState.pinching&&f>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(eg)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Dt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Qp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ai={h:0,s:0,l:0},Js={h:0,s:0,l:0};function Ou(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Oe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Vt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,bt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=bt.workingColorSpace){return this.r=e,this.g=t,this.b=n,bt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=bt.workingColorSpace){if(e=Xh(e,1),t=_t(t,0,1),n=_t(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Ou(o,r,e+1/3),this.g=Ou(o,r,e),this.b=Ou(o,r,e-1/3)}return bt.colorSpaceToWorking(this,s),this}setStyle(e,t=Vt){function n(r){r!==void 0&&parseFloat(r)<1&&tt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:tt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);tt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Vt){let n=Qp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):tt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ls(e.r),this.g=ls(e.g),this.b=ls(e.b),this}copyLinearToSRGB(e){return this.r=jr(e.r),this.g=jr(e.g),this.b=jr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Vt){return bt.workingToColorSpace(On.copy(this),e),Math.round(_t(On.r*255,0,255))*65536+Math.round(_t(On.g*255,0,255))*256+Math.round(_t(On.b*255,0,255))}getHexString(e=Vt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=bt.workingColorSpace){bt.workingToColorSpace(On.copy(this),t);let n=On.r,s=On.g,r=On.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=bt.workingColorSpace){return bt.workingToColorSpace(On.copy(this),t),e.r=On.r,e.g=On.g,e.b=On.b,e}getStyle(e=Vt){bt.workingToColorSpace(On.copy(this),e);let t=On.r,n=On.g,s=On.b;return e!==Vt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ai),this.setHSL(Ai.h+e,Ai.s+t,Ai.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ai),e.getHSL(Js),Ai.s===0&&(Ai.h=Js.h),Js.s===0&&(Js.h=Ai.h);let n=ea(Ai.h,Js.h,t),s=ea(Ai.s,Js.s,t),r=ea(Ai.l,Js.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},On=new Oe;Oe.NAMES=Qp;var aa=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Oe(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ar=class extends Zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mn,this.environmentIntensity=1,this.environmentRotation=new mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ri=new G,ss=new G,Bu=new G,rs=new G,Or=new G,Br=new G,Nd=new G,zu=new G,Hu=new G,ku=new G,Gu=new yt,Vu=new yt,Wu=new yt,oo=class i{constructor(e=new G,t=new G,n=new G){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Ri.subVectors(e,t),s.cross(Ri);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Ri.subVectors(s,t),ss.subVectors(n,t),Bu.subVectors(e,t);let o=Ri.dot(Ri),a=Ri.dot(ss),c=Ri.dot(Bu),l=ss.dot(ss),u=ss.dot(Bu),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(l*c-a*u)*f,m=(o*u-a*c)*f;return r.set(1-d-m,m,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,rs)===null?!1:rs.x>=0&&rs.y>=0&&rs.x+rs.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,rs)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,rs.x),c.addScaledVector(o,rs.y),c.addScaledVector(a,rs.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return Gu.setScalar(0),Vu.setScalar(0),Wu.setScalar(0),Gu.fromBufferAttribute(e,t),Vu.fromBufferAttribute(e,n),Wu.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Gu,r.x),o.addScaledVector(Vu,r.y),o.addScaledVector(Wu,r.z),o}static isFrontFacing(e,t,n,s){return Ri.subVectors(n,t),ss.subVectors(e,t),Ri.cross(ss).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ri.subVectors(this.c,this.b),ss.subVectors(this.a,this.b),Ri.cross(ss).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Or.subVectors(s,n),Br.subVectors(r,n),zu.subVectors(e,n);let c=Or.dot(zu),l=Br.dot(zu);if(c<=0&&l<=0)return t.copy(n);Hu.subVectors(e,s);let u=Or.dot(Hu),h=Br.dot(Hu);if(u>=0&&h<=u)return t.copy(s);let f=c*h-u*l;if(f<=0&&c>=0&&u<=0&&c-u>0)return o=c/(c-u),t.copy(n).addScaledVector(Or,o);ku.subVectors(e,r);let d=Or.dot(ku),m=Br.dot(ku);if(m>=0&&d<=m)return t.copy(r);let v=d*l-c*m;if(v<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(n).addScaledVector(Br,a);let g=u*m-d*h;if(g<=0&&h-u>=0&&d-m>=0)return Nd.subVectors(r,s),a=(h-u)/(h-u+(d-m)),t.copy(s).addScaledVector(Nd,a);let x=1/(g+v+f);return o=v*x,a=f*x,t.copy(n).addScaledVector(Or,o).addScaledVector(Br,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},qn=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ci.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ci.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ci.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ci):Ci.fromBufferAttribute(r,o),Ci.applyMatrix4(e.matrixWorld),this.expandByPoint(Ci);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),rc.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),rc.copy(n.boundingBox)),rc.applyMatrix4(e.matrixWorld),this.union(rc)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Ci),Ci.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Ho),oc.subVectors(this.max,Ho),zr.subVectors(e.a,Ho),Hr.subVectors(e.b,Ho),kr.subVectors(e.c,Ho),!Xu(tg,zr,Hr,kr,oc)))return!1;Ns.subVectors(Hr,zr),Ds.subVectors(kr,Hr),Qs.subVectors(zr,kr);let t=[0,-Ns.z,Ns.y,0,-Ds.z,Ds.y,0,-Qs.z,Qs.y,Ns.z,0,-Ns.x,Ds.z,0,-Ds.x,Qs.z,0,-Qs.x,-Ns.y,Ns.x,0,-Ds.y,Ds.x,0,-Qs.y,Qs.x,0];return Xu(t,zr,Hr,kr,oc)?(ac.crossVectors(Ns,Ds),t=[ac.x,ac.y,ac.z],Xu(t,zr,Hr,kr,oc)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ci).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ci).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(os[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),os[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),os[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),os[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),os[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),os[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),os[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),os[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(os),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},os=[new G,new G,new G,new G,new G,new G,new G,new G],Ci=new G,rc=new qn,zr=new G,Hr=new G,kr=new G,Ns=new G,Ds=new G,Qs=new G,Ho=new G,oc=new G,ac=new G,er=new G,tg=[1,0,0,0,1,0,0,0,1];function Xu(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){er.fromArray(i,r);let a=s.x*Math.abs(er.x)+s.y*Math.abs(er.y)+s.z*Math.abs(er.z),c=e.dot(er),l=t.dot(er),u=n.dot(er);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var ln=new G,cc=new xe,ng=0,Wt=class extends ki{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ng++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Vh,this.updateRanges=[],this.gpuType=zn,this.version=0,this._normalizationScale=e!==void 0?eu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)cc.fromBufferAttribute(this,t),cc.applyMatrix3(e),this.setXY(t,cc.x,cc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.applyMatrix3(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.applyMatrix4(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.applyNormalMatrix(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.transformDirection(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):qh(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Yh(e,this.array)}};var cr=class extends Wt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var lr=class extends Wt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var nt=class extends Wt{constructor(e,t,n){super(new Float32Array(e),t,n)}},ig=new qn,ko=new G,qu=new G,Jn=class{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):ig.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ko.subVectors(e,this.center);let t=ko.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ko,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(qu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ko.copy(e.center).add(qu)),this.expandByPoint(ko.copy(e.center).sub(qu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},sg=0,pi=new ot,Yu=new Zt,Gr=new G,ri=new qn,Go=new qn,Oi=new G,lc=new G,uc=new G,gt=class i extends ki{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sg++}),this.uuid=Ni(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(A0(e)?lr:cr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ht().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return pi.makeRotationFromQuaternion(e),this.applyMatrix4(pi),this}rotateX(e){return pi.makeRotationX(e),this.applyMatrix4(pi),this}rotateY(e){return pi.makeRotationY(e),this.applyMatrix4(pi),this}rotateZ(e){return pi.makeRotationZ(e),this.applyMatrix4(pi),this}translate(e,t,n){return pi.makeTranslation(e,t,n),this.applyMatrix4(pi),this}scale(e,t,n){return pi.makeScale(e,t,n),this.applyMatrix4(pi),this}lookAt(e){return Yu.lookAt(e),Yu.updateMatrix(),this.applyMatrix4(Yu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gr).negate(),this.translate(Gr.x,Gr.y,Gr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new nt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&tt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){rt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];ri.setFromBufferAttribute(r),this.morphTargetsRelative?(lc.addVectors(this.boundingBox.min,ri.min),uc.addVectors(this.boundingBox.max,ri.max),this.boundingBox.expandByPoint(lc),this.boundingBox.expandByPoint(uc)):(this.boundingBox.expandByPoint(ri.min),this.boundingBox.expandByPoint(ri.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&rt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Jn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){rt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(e){let n=this.boundingSphere.center;if(ri.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Go.setFromBufferAttribute(a),this.morphTargetsRelative?(lc.addVectors(ri.min,Go.min),uc.addVectors(ri.max,Go.max),ri.expandByPoint(lc),ri.expandByPoint(uc)):(ri.expandByPoint(Go.min),ri.expandByPoint(Go.max))}ri.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Oi.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Oi));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Oi.fromBufferAttribute(a,l),c&&(Gr.fromBufferAttribute(e,l),Oi.add(Gr)),s=Math.max(s,n.distanceToSquared(Oi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&rt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){rt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Wt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(n.count);for(let P=0;P<n.count;P++)a[P]=new G,c[P]=new G;let u=new G,h=new G,f=new G,d=new xe,m=new xe,v=new xe,g=new G,x=new G;function y(P,C,O){l[P]=l[C]=l[O]=1,u.fromBufferAttribute(n,P),h.fromBufferAttribute(n,C),f.fromBufferAttribute(n,O),d.fromBufferAttribute(r,P),m.fromBufferAttribute(r,C),v.fromBufferAttribute(r,O),h.sub(u),f.sub(u),m.sub(d),v.sub(d);let V=1/(m.x*v.y-v.x*m.y);isFinite(V)&&(g.copy(h).multiplyScalar(v.y).addScaledVector(f,-m.y).multiplyScalar(V),x.copy(f).multiplyScalar(m.x).addScaledVector(h,-v.x).multiplyScalar(V),a[P].add(g),a[C].add(g),a[O].add(g),c[P].add(x),c[C].add(x),c[O].add(x))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let P=0,C=T.length;P<C;++P){let O=T[P],V=O.start,S=O.count;for(let I=V,L=Math.min(e.count,V+S);I<L;I+=3)y(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let _=new G,A=new G,M=new G,p=new G;function b(P){M.fromBufferAttribute(s,P),p.copy(M);let C=a[P];_.copy(C),_.sub(M.multiplyScalar(M.dot(C))).normalize(),_.lengthSq()===0&&(Math.abs(p.x)<.9?_.set(1,0,0):_.set(0,1,0),_.crossVectors(p,_).normalize()),A.crossVectors(p,C);let V=A.dot(c[P])<0?-1:1;o.setXYZW(P,_.x,_.y,_.z,V)}for(let P=0,C=n.count;P<C;++P)l[P]&&b(P);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Wt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new G,r=new G,o=new G,a=new G,c=new G,l=new G,u=new G,h=new G;if(e)for(let f=0,d=e.count;f<d;f+=3){let m=e.getX(f+0),v=e.getX(f+1),g=e.getX(f+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,g),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,g),a.add(u),c.add(u),l.add(u),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Oi.fromBufferAttribute(e,t),Oi.normalize(),e.setXYZ(t,Oi.x,Oi.y,Oi.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,h=a.normalized,f=new l.constructor(c.length*u),d=0,m=0;for(let v=0,g=c.length;v<g;v++){a.isInterleavedBufferAttribute?d=c[v]*a.data.stride+a.offset:d=c[v]*u;for(let x=0;x<u;x++)f[m++]=l[d++]}return new Wt(f,u,h)}if(this.index===null)return tt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){let f=l[u],d=e(f,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){let d=l[h];u.push(d.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],h=r[l];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ur=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Vh,this.updateRanges=[],this.version=0,this.uuid=Ni()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Dd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Dd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Dd(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ni()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Wn=new G,Os=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?eu(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Wn.fromBufferAttribute(this,t),Wn.applyMatrix4(e),this.setXYZ(t,Wn.x,Wn.y,Wn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Wn.fromBufferAttribute(this,t),Wn.applyNormalMatrix(e),this.setXYZ(t,Wn.x,Wn.y,Wn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Wn.fromBufferAttribute(this,t),Wn.transformDirection(e),this.setXYZ(t,Wn.x,Wn.y,Wn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){sa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Wt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){sa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):qh(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Yh(e,this.data.array)}},Zu=new G,rg=new G,og=new ht,Ii=class{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Zu.subVectors(n,t).cross(rg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Zu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||og.getNormalMatrix(e),s=this.coplanarPoint(Zu).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},ag=0,Bn=class extends ki{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ag++}),this.uuid=Ni(),this.name="",this.type="Material",this.blending=_o,this.side=Wi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Eh,this.blendDst=Mr,this.blendEquation=yr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Oe(0,0,0),this.blendAlpha=0,this.depthFunc=Jr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=zc,this.stencilZFail=zc,this.stencilZPass=zc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){tt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){tt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Oe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Ii().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new xe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new xe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Yn=class extends Bn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Oe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Vr,Vo=new G,Wr=new G,Xr=new G,qr=new xe,Wo=new xe,em=new ot,hc=new G,Xo=new G,fc=new G,Fd=new xe,Ku=new xe,Ud=new xe,Qn=class extends Zt{constructor(e=new Yn){if(super(),this.isSprite=!0,this.type="Sprite",Vr===void 0){Vr=new gt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ur(t,5);Vr.setIndex([0,1,2,0,2,3]),Vr.setAttribute("position",new Os(n,3,0,!1)),Vr.setAttribute("uv",new Os(n,2,3,!1))}this.geometry=Vr,this.material=e,this.center=new xe(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&rt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Wr.setFromMatrixScale(this.matrixWorld),em.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Xr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Wr.multiplyScalar(-Xr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;dc(hc.set(-.5,-.5,0),Xr,o,Wr,s,r),dc(Xo.set(.5,-.5,0),Xr,o,Wr,s,r),dc(fc.set(.5,.5,0),Xr,o,Wr,s,r),Fd.set(0,0),Ku.set(1,0),Ud.set(1,1);let a=e.ray.intersectTriangle(hc,Xo,fc,!1,Vo);if(a===null&&(dc(Xo.set(-.5,.5,0),Xr,o,Wr,s,r),Ku.set(0,1),a=e.ray.intersectTriangle(hc,fc,Xo,!1,Vo),a===null))return;let c=e.ray.origin.distanceTo(Vo);c<e.near||c>e.far||t.push({distance:c,point:Vo.clone(),uv:oo.getInterpolation(Vo,hc,Xo,fc,Fd,Ku,Ud,new xe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function dc(i,e,t,n,s,r){qr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Wo.x=r*qr.x-s*qr.y,Wo.y=s*qr.x+r*qr.y):Wo.copy(qr),i.copy(e),i.x+=Wo.x,i.y+=Wo.y,i.applyMatrix4(em)}var as=new G,$u=new G,pc=new G,mc=new G,hr=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,as)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=as.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(as.copy(this.origin).addScaledVector(this.direction,t),as.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){$u.copy(e).add(t).multiplyScalar(.5),pc.copy(t).sub(e).normalize(),mc.copy(this.origin).sub($u);let r=e.distanceTo(t)*.5,o=-this.direction.dot(pc),a=mc.dot(this.direction),c=-mc.dot(pc),l=mc.lengthSq(),u=Math.abs(1-o*o),h,f,d,m;if(u>0)if(h=o*c-a,f=o*a-c,m=r*u,h>=0)if(f>=-m)if(f<=m){let v=1/u;h*=v,f*=v,d=h*(h+o*f+2*a)+f*(o*h+f+2*c)+l}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f<=-m?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l):f<=m?(h=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy($u).addScaledVector(pc,f),d}intersectSphere(e,t){if(e.radius<0)return null;as.subVectors(e.center,this.origin);let n=as.dot(this.direction),s=as.dot(as)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-f.z)*h,c=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,c=(e.min.z-f.z)*h),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,as)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,u=a.z,h=e.x-o.x,f=e.y-o.y,d=e.z-o.z,m=t.x-o.x,v=t.y-o.y,g=t.z-o.z,x=n.x-o.x,y=n.y-o.y,T=n.z-o.z,_=Math.abs(c),A=Math.abs(l),M=Math.abs(u),p,b,P,C,O,V,S,I,L,U,z,k;if(_>=A&&_>=M?(P=c,V=h,L=m,k=x,c>=0?(p=l,b=u,C=f,O=d,S=v,I=g,U=y,z=T):(p=u,b=l,C=d,O=f,S=g,I=v,U=T,z=y)):A>=M?(P=l,V=f,L=v,k=y,l>=0?(p=u,b=c,C=d,O=h,S=g,I=m,U=T,z=x):(p=c,b=u,C=h,O=d,S=m,I=g,U=x,z=T)):(P=u,V=d,L=g,k=T,u>=0?(p=c,b=l,C=h,O=f,S=m,I=v,U=x,z=y):(p=l,b=c,C=f,O=h,S=v,I=m,U=y,z=x)),P===0)return null;let H=p/P,K=b/P,ce=1/P,de=C-H*V,Ie=O-K*V,Q=S-H*L,_e=I-K*L,Te=U-H*k,Be=z-K*k,ve=Te*_e-Be*Q,we=de*Be-Ie*Te,je=Q*Ie-_e*de;if(s){if(ve<0||we<0||je<0)return null}else if((ve<0||we<0||je<0)&&(ve>0||we>0||je>0))return null;let Ce=ve+we+je;if(Ce===0)return null;let Ze=ce*(ve*V+we*L+je*k);return(Ce>0?Ze<0:Ze>0)?null:this.at(Ze/Ce,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},oi=class extends Bn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=gl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Od=new ot,tr=new hr,gc=new Jn,Bd=new G,xc=new G,vc=new G,_c=new G,zd=new G,Hd=new G,kd=new G,yc=new xe,Mc=new xe,bc=new xe,ju=new yt,Sc=new yt,Gd=new G,Ec=new G,St=class extends Zt{constructor(e=new gt,t=new oi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let c=this.morphTargetInfluences;if(o&&c){Sc.setScalar(0);for(let l=0,u=o.length;l<u;l++){let h=c[l];h!==0&&(ju.fromBufferAttribute(o[l],t),a?Sc.addScaledVector(ju,h):Sc.addScaledVector(ju.sub(n),h))}n.add(Sc)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),gc.copy(n.boundingSphere),gc.applyMatrix4(r),tr.copy(e.ray).recast(e.near),!(gc.containsPoint(tr.origin)===!1&&(tr.intersectSphere(gc,Bd)===null||tr.origin.distanceToSquared(Bd)>(e.far-e.near)**2))&&(Od.copy(r).invert(),tr.copy(e.ray).applyMatrix4(Od),!(n.boundingBox!==null&&tr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,tr)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,v=f.length;m<v;m++){let g=f[m],x=o[g.materialIndex],y=Math.max(g.start,d.start),T=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let _=y,A=T;_<A;_+=3){let M=a.getX(_),p=a.getX(_+1),b=a.getX(_+2);s=Tc(this,x,e,n,l,u,h,M,p,b),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let g=m,x=v;g<x;g+=3){let y=a.getX(g),T=a.getX(g+1),_=a.getX(g+2);s=Tc(this,o,e,n,l,u,h,y,T,_),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,v=f.length;m<v;m++){let g=f[m],x=o[g.materialIndex],y=Math.max(g.start,d.start),T=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let _=y,A=T;_<A;_+=3){let M=_,p=_+1,b=_+2;s=Tc(this,x,e,n,l,u,h,M,p,b),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),v=Math.min(c.count,d.start+d.count);for(let g=m,x=v;g<x;g+=3){let y=g,T=g+1,_=g+2;s=Tc(this,o,e,n,l,u,h,y,T,_),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function cg(i,e,t,n,s,r,o,a){let c;if(e.side===An?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===Wi,a),c===null)return null;Ec.copy(a),Ec.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Ec);return l<t.near||l>t.far?null:{distance:l,point:Ec.clone(),object:i}}function Tc(i,e,t,n,s,r,o,a,c,l){i.getVertexAttribute("position",a,xc),i.getVertexAttribute("position",c,vc),i.getVertexAttribute("position",l,_c);let u=cg(i,e,t,n,xc,vc,_c,Gd);if(u){let h=new G;oo.getBarycoord(Gd,xc,vc,_c,h),s&&(i.getVertexAttribute("uv",a,yc),i.getVertexAttribute("uv",c,Mc),i.getVertexAttribute("uv",l,bc),u.uv=new xe().addScaledVector(yc,h.x).addScaledVector(Mc,h.y).addScaledVector(bc,h.z)),r&&(i.getVertexAttribute("uv1",a,yc),i.getVertexAttribute("uv1",c,Mc),i.getVertexAttribute("uv1",l,bc),u.uv1=new xe().addScaledVector(yc,h.x).addScaledVector(Mc,h.y).addScaledVector(bc,h.z)),o&&(i.getVertexAttribute("normal",a,zd),i.getVertexAttribute("normal",c,Hd),i.getVertexAttribute("normal",l,kd),u.normal=new G().addScaledVector(zd,h.x).addScaledVector(Hd,h.y).addScaledVector(kd,h.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new G,materialIndex:0};oo.getNormal(xc,vc,_c,f.normal),u.face=f,u.barycoord=h}return u}var qo=new yt,Vd=new yt,Wd=new yt,Xd=new yt,Yo=new yt,wc=new G,Ju=new Jn,qd=new ot,Qu=new hr,ca=class extends St{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=oh,this.bindMatrix=new ot,this.bindMatrixInverse=new ot,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new qn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,wc),this.boundingBox.expandByPoint(wc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Jn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,wc),this.boundingSphere.expandByPoint(wc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ju.copy(this.boundingSphere),Ju.applyMatrix4(s),e.ray.intersectsSphere(Ju)!==!1&&(qd.copy(s).invert(),Qu.copy(e.ray).applyMatrix4(qd),!(this.boundingBox!==null&&Qu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Qu)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(Yo.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,Yo),n.x=Yo.x,n.y=Yo.y,n.z=Yo.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new yt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===oh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===zp?this.bindMatrixInverse.copy(this.bindMatrix).invert():tt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Vd.fromBufferAttribute(s.attributes.skinIndex,e),Wd.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(qo.copy(t),t.set(0,0,0,0)):(qo.set(t.x,t.y,t.z,1),t.set(0,0,0)),qo.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=Wd.getComponent(r);if(o!==0){let a=Vd.getComponent(r);Xd.copy(qo).applyMatrix4(n.boneInverses[a]).applyMatrix4(n.bones[a].matrixWorld),t.addScaledVector(Xd,o)}}return t.isVector4&&(t.w=qo.w),t.applyMatrix4(this.bindMatrixInverse)}},ao=class extends Zt{constructor(){super(),this.isBone=!0,this.type="Bone"}},co=class extends pn{constructor(e=null,t=1,n=1,s,r,o,a,c,l=Xt,u=Xt,h,f){super(null,o,a,c,l,u,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Yd=new ot,lg=new ot,la=class i{constructor(e=[],t=[]){this.uuid=Ni(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){tt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new ot)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new ot;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:lg;Yd.multiplyMatrices(a,t[r]),Yd.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new co(t,e,e,Mi,zn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(tt("Skeleton: No bone found with UUID:",r),o=new ao),this.bones.push(o),this.boneInverses.push(new ot().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},gn=class extends Wt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Yr=new ot,Zd=new ot,Ac=[],Kd=new qn,ug=new ot,Zo=new St,Ko=new Jn,vi=class extends St{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new gn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,ug)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new qn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Yr),Kd.copy(e.boundingBox).applyMatrix4(Yr),this.boundingBox.union(Kd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Jn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Yr),Ko.copy(e.boundingSphere).applyMatrix4(Yr),this.boundingSphere.union(Ko)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Zo.geometry=this.geometry,Zo.material=this.material,Zo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ko.copy(this.boundingSphere),Ko.applyMatrix4(n),e.ray.intersectsSphere(Ko)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Yr),Zd.multiplyMatrices(n,Yr),Zo.matrixWorld=Zd,Zo.raycast(e,Ac);for(let o=0,a=Ac.length;o<a;o++){let c=Ac[o];c.instanceId=r,c.object=this,t.push(c)}Ac.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new gn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new co(new Float32Array(s*this.count),s,this.count,Eo,zn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;return r[c]=a,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},nr=new Jn,hg=new xe(.5,.5),Rc=new G,Bs=class{constructor(e=new Ii,t=new Ii,n=new Ii,s=new Ii,r=new Ii,o=new Ii){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=gi,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],h=r[5],f=r[6],d=r[7],m=r[8],v=r[9],g=r[10],x=r[11],y=r[12],T=r[13],_=r[14],A=r[15];if(s[0].setComponents(l-o,d-u,x-m,A-y).normalize(),s[1].setComponents(l+o,d+u,x+m,A+y).normalize(),s[2].setComponents(l+a,d+h,x+v,A+T).normalize(),s[3].setComponents(l-a,d-h,x-v,A-T).normalize(),n)s[4].setComponents(c,f,g,_).normalize(),s[5].setComponents(l-c,d-f,x-g,A-_).normalize();else if(s[4].setComponents(l-c,d-f,x-g,A-_).normalize(),t===gi)s[5].setComponents(l+c,d+f,x+g,A+_).normalize();else if(t===eo)s[5].setComponents(c,f,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),nr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),nr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(nr)}intersectsSprite(e){nr.center.set(0,0,0);let t=hg.distanceTo(e.center);return nr.radius=.7071067811865476+t,nr.applyMatrix4(e.matrixWorld),this.intersectsSphere(nr)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Rc.x=s.normal.x>0?e.max.x:e.min.x,Rc.y=s.normal.y>0?e.max.y:e.min.y,Rc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Rc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},$d=new ot,Kc=class i{constructor(){this.coordinateSystem=gi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];$d.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Bs),n[s].setFromProjectionMatrix($d,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Bs),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var us=class extends Bn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Oe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},$c=new G,jc=new G,jd=new ot,$o=new hr,Cc=new Jn,eh=new G,Jd=new G,fr=class extends Zt{constructor(e=new gt,t=new us){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)$c.fromBufferAttribute(t,s-1),jc.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=$c.distanceTo(jc);e.setAttribute("lineDistance",new nt(n,1))}else tt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Cc.copy(n.boundingSphere),Cc.applyMatrix4(s),Cc.radius+=r,e.ray.intersectsSphere(Cc)===!1)return;jd.copy(s).invert(),$o.copy(e.ray).applyMatrix4(jd);let a=r/s.getMaxScaleOnAxis(),c=a*a,l=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let d=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let v=d,g=m-1;v<g;v+=l){let x=u.getX(v),y=u.getX(v+1),T=Ic(this,e,$o,c,x,y,v);T&&t.push(T)}if(this.isLineLoop){let v=u.getX(m-1),g=u.getX(d),x=Ic(this,e,$o,c,v,g,m-1);x&&t.push(x)}}else{let d=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let v=d,g=m-1;v<g;v+=l){let x=Ic(this,e,$o,c,v,v+1,v);x&&t.push(x)}if(this.isLineLoop){let v=Ic(this,e,$o,c,m-1,d,m-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ic(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if($c.fromBufferAttribute(a,s),jc.fromBufferAttribute(a,r),t.distanceSqToSegment($c,jc,eh,Jd)>n)return;eh.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(eh);if(!(l<e.near||l>e.far))return{distance:l,point:Jd.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Qd=new G,ep=new G,zs=class extends fr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Qd.fromBufferAttribute(t,s),ep.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Qd.distanceTo(ep);e.setAttribute("lineDistance",new nt(n,1))}else tt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},ua=class extends fr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},lo=class extends Bn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Oe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},tp=new ot,hh=new hr,Pc=new Jn,Lc=new G,dr=class extends Zt{constructor(e=new gt,t=new lo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Pc.copy(n.boundingSphere),Pc.applyMatrix4(s),Pc.radius+=r,e.ray.intersectsSphere(Pc)===!1)return;tp.copy(s).invert(),hh.copy(e.ray).applyMatrix4(tp);let a=r/s.getMaxScaleOnAxis(),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let m=f,v=d;m<v;m++){let g=l.getX(m);Lc.fromBufferAttribute(h,g),np(Lc,g,c,s,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let m=f,v=d;m<v;m++)Lc.fromBufferAttribute(h,m),np(Lc,m,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function np(i,e,t,n,s,r,o){let a=hh.distanceSqToPoint(i);if(a<t){let c=new G;hh.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var ha=class extends pn{constructor(e=[],t=bs,n,s,r,o,a,c,l,u){super(e,t,n,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},hs=class extends pn{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var fs=class extends pn{constructor(e,t,n=Li,s,r,o,a=Xt,c=Xt,l,u=Hi,h=1){if(u!==Hi&&u!==qi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,s,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new io(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},fa=class extends fs{constructor(e,t=Li,n=bs,s,r,o=Xt,a=Xt,c,l=Hi){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,s,r,o,a,c,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},da=class extends pn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Et=class i extends gt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],h=[],f=0,d=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,s,o,2),m("x","z","y",1,-1,e,n,-t,s,o,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new nt(l,3)),this.setAttribute("normal",new nt(u,3)),this.setAttribute("uv",new nt(h,2));function m(v,g,x,y,T,_,A,M,p,b,P){let C=_/p,O=A/b,V=_/2,S=A/2,I=M/2,L=p+1,U=b+1,z=0,k=0,H=new G;for(let K=0;K<U;K++){let ce=K*O-S;for(let de=0;de<L;de++){let Ie=de*C-V;H[v]=Ie*y,H[g]=ce*T,H[x]=I,l.push(H.x,H.y,H.z),H[v]=0,H[g]=0,H[x]=M>0?1:-1,u.push(H.x,H.y,H.z),h.push(de/p),h.push(1-K/b),z+=1}}for(let K=0;K<b;K++)for(let ce=0;ce<p;ce++){let de=f+ce+L*K,Ie=f+ce+L*(K+1),Q=f+(ce+1)+L*(K+1),_e=f+(ce+1)+L*K;c.push(de,Ie,_e),c.push(Ie,Q,_e),k+=6}a.addGroup(d,k,P),d+=k,f+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var bn=class i extends gt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],d=[],m=0,v=[],g=n/2,x=0;y(),o===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(u),this.setAttribute("position",new nt(h,3)),this.setAttribute("normal",new nt(f,3)),this.setAttribute("uv",new nt(d,2));function y(){let _=new G,A=new G,M=0,p=(t-e)/n;for(let b=0;b<=r;b++){let P=[],C=b/r,O=C*(t-e)+e;for(let V=0;V<=s;V++){let S=V/s,I=S*c+a,L=Math.sin(I),U=Math.cos(I);A.x=O*L,A.y=-C*n+g,A.z=O*U,h.push(A.x,A.y,A.z),_.set(L,p,U).normalize(),f.push(_.x,_.y,_.z),d.push(S,1-C),P.push(m++)}v.push(P)}for(let b=0;b<s;b++)for(let P=0;P<r;P++){let C=v[P][b],O=v[P+1][b],V=v[P+1][b+1],S=v[P][b+1];(e>0||P!==0)&&(u.push(C,O,S),M+=3),(t>0||P!==r-1)&&(u.push(O,V,S),M+=3)}l.addGroup(x,M,0),x+=M}function T(_){let A=m,M=new xe,p=new G,b=0,P=_===!0?e:t,C=_===!0?1:-1;for(let V=1;V<=s;V++)h.push(0,g*C,0),f.push(0,C,0),d.push(.5,.5),m++;let O=m;for(let V=0;V<=s;V++){let I=V/s*c+a,L=Math.cos(I),U=Math.sin(I);p.x=P*U,p.y=g*C,p.z=P*L,h.push(p.x,p.y,p.z),f.push(0,C,0),M.x=L*.5+.5,M.y=U*.5*C+.5,d.push(M.x,M.y),m++}for(let V=0;V<s;V++){let S=A+V,I=O+V;_===!0?u.push(I,I+1,S):u.push(I+1,I,S),b+=3}l.addGroup(x,b,_===!0?1:2),x+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Jc=class i extends gt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),l(n),u(),this.setAttribute("position",new nt(r,3)),this.setAttribute("normal",new nt(r.slice(),3)),this.setAttribute("uv",new nt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let T=new G,_=new G,A=new G;for(let M=0;M<t.length;M+=3)d(t[M+0],T),d(t[M+1],_),d(t[M+2],A),c(T,_,A,y)}function c(y,T,_,A){let M=A+1,p=[];for(let b=0;b<=M;b++){p[b]=[];let P=y.clone().lerp(_,b/M),C=T.clone().lerp(_,b/M),O=M-b;for(let V=0;V<=O;V++)V===0&&b===M?p[b][V]=P:p[b][V]=P.clone().lerp(C,V/O)}for(let b=0;b<M;b++)for(let P=0;P<2*(M-b)-1;P++){let C=Math.floor(P/2);P%2===0?(f(p[b][C+1]),f(p[b+1][C]),f(p[b][C])):(f(p[b][C+1]),f(p[b+1][C+1]),f(p[b+1][C]))}}function l(y){let T=new G;for(let _=0;_<r.length;_+=3)T.x=r[_+0],T.y=r[_+1],T.z=r[_+2],T.normalize().multiplyScalar(y),r[_+0]=T.x,r[_+1]=T.y,r[_+2]=T.z}function u(){let y=new G;for(let T=0;T<r.length;T+=3){y.x=r[T+0],y.y=r[T+1],y.z=r[T+2];let _=g(y)/2/Math.PI+.5,A=x(y)/Math.PI+.5;o.push(_,1-A)}m(),h()}function h(){for(let y=0;y<o.length;y+=6){let T=o[y+0],_=o[y+2],A=o[y+4],M=Math.max(T,_,A),p=Math.min(T,_,A);M>.9&&p<.1&&(T<.2&&(o[y+0]+=1),_<.2&&(o[y+2]+=1),A<.2&&(o[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function d(y,T){let _=y*3;T.x=e[_+0],T.y=e[_+1],T.z=e[_+2]}function m(){let y=new G,T=new G,_=new G,A=new G,M=new xe,p=new xe,b=new xe;for(let P=0,C=0;P<r.length;P+=9,C+=6){y.set(r[P+0],r[P+1],r[P+2]),T.set(r[P+3],r[P+4],r[P+5]),_.set(r[P+6],r[P+7],r[P+8]),M.set(o[C+0],o[C+1]),p.set(o[C+2],o[C+3]),b.set(o[C+4],o[C+5]),A.copy(y).add(T).add(_).divideScalar(3);let O=g(A);v(M,C+0,y,O),v(p,C+2,T,O),v(b,C+4,_,O)}}function v(y,T,_,A){A<0&&y.x===1&&(o[T]=y.x-1),_.x===0&&_.z===0&&(o[T]=A/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function x(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var ai=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){tt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let u=n[s],f=n[s+1]-u,d=(o-u)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new xe:new G);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new G,s=[],r=[],o=[],a=new G,c=new ot;for(let d=0;d<=e;d++){let m=d/e;s[d]=this.getTangentAt(m,new G)}r[0]=new G,o[0]=new G;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(_t(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,m))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(_t(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let m=1;m<=e;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],d*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},uo=class extends ai{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new xe){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*u-d*h+this.aX,l=f*h+d*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Qc=class extends uo{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Zh(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,h){let f=(o-r)/l-(a-r)/(l+u)+(a-o)/u,d=(a-o)/u-(c-o)/(u+h)+(c-a)/h;f*=u,d*=u,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var ip=new G,sp=new G,th=new Zh,nh=new Zh,ih=new Zh,ds=class extends ai{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new G){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(sp.subVectors(s[0],s[1]).add(s[0]),l=sp);let h=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(ip.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=ip),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(h),d),v=Math.pow(h.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(u),d);v<1e-4&&(v=1),m<1e-4&&(m=v),g<1e-4&&(g=v),th.initNonuniformCatmullRom(l.x,h.x,f.x,u.x,m,v,g),nh.initNonuniformCatmullRom(l.y,h.y,f.y,u.y,m,v,g),ih.initNonuniformCatmullRom(l.z,h.z,f.z,u.z,m,v,g)}else this.curveType==="catmullrom"&&(th.initCatmullRom(l.x,h.x,f.x,u.x,this.tension),nh.initCatmullRom(l.y,h.y,f.y,u.y,this.tension),ih.initCatmullRom(l.z,h.z,f.z,u.z,this.tension));return n.set(th.calc(c),nh.calc(c),ih.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new G().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function rp(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function fg(i,e){let t=1-i;return t*t*e}function dg(i,e){return 2*(1-i)*i*e}function pg(i,e){return i*i*e}function ta(i,e,t,n){return fg(i,e)+dg(i,t)+pg(i,n)}function mg(i,e){let t=1-i;return t*t*t*e}function gg(i,e){let t=1-i;return 3*t*t*i*e}function xg(i,e){return 3*(1-i)*i*i*e}function vg(i,e){return i*i*i*e}function na(i,e,t,n,s){return mg(i,e)+gg(i,t)+xg(i,n)+vg(i,s)}var pa=class extends ai{constructor(e=new xe,t=new xe,n=new xe,s=new xe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new xe){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(na(e,s.x,r.x,o.x,a.x),na(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},el=class extends ai{constructor(e=new G,t=new G,n=new G,s=new G){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new G){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(na(e,s.x,r.x,o.x,a.x),na(e,s.y,r.y,o.y,a.y),na(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ma=class extends ai{constructor(e=new xe,t=new xe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new xe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new xe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},tl=class extends ai{constructor(e=new G,t=new G){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new G){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new G){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ga=class extends ai{constructor(e=new xe,t=new xe,n=new xe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new xe){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(ta(e,s.x,r.x,o.x),ta(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xa=class extends ai{constructor(e=new G,t=new G,n=new G){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new G){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(ta(e,s.x,r.x,o.x),ta(e,s.y,r.y,o.y),ta(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},va=class extends ai{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new xe){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(rp(a,c.x,l.x,u.x,h.x),rp(a,c.y,l.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new xe().fromArray(s))}return this}},nl=Object.freeze({__proto__:null,ArcCurve:Qc,CatmullRomCurve3:ds,CubicBezierCurve:pa,CubicBezierCurve3:el,EllipseCurve:uo,LineCurve:ma,LineCurve3:tl,QuadraticBezierCurve:ga,QuadraticBezierCurve3:xa,SplineCurve:va}),il=class extends ai{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new nl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new nl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},_a=class extends il{constructor(e){super(),this.type="Path",this.currentPoint=new xe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ma(this.currentPoint.clone(),new xe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new ga(this.currentPoint.clone(),new xe(e,t),new xe(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new pa(this.currentPoint.clone(),new xe(e,t),new xe(n,s),new xe(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new va(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,n,s,r,o,a,c),this}absellipse(e,t,n,s,r,o,a,c){let l=new uo(e,t,n,s,r,o,a,c);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ho=class extends _a{constructor(e){super(e),this.uuid=Ni(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new _a().fromJSON(s))}return this}};function _g(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=tm(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=Eg(i,e,r,t)),i.length>80*t){a=i[0],c=i[1];let u=a,h=c;for(let f=t;f<s;f+=t){let d=i[f],m=i[f+1];d<a&&(a=d),m<c&&(c=m),d>u&&(u=d),m>h&&(h=m)}l=Math.max(u-a,h-c),l=l!==0?32767/l:0}return ya(r,o,t,a,c,l,0),o}function tm(i,e,t,n,s){let r;if(s===Fg(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=op(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=op(o/n|0,i[o],i[o+1],r);return r&&fo(r,r.next)&&(ba(r),r=r.next),r}function pr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(fo(t,t.next)||Qt(t.prev,t,t.next)===0)){if(ba(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ya(i,e,t,n,s,r,o){if(!i)return;!o&&r&&Cg(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?Mg(i,n,s,r):yg(i)){e.push(c.i,i.i,l.i),ba(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=bg(pr(i),e),ya(i,e,t,n,s,r,2)):o===2&&Sg(i,e,t,n,s,r):ya(pr(i),e,t,n,s,r,1);break}}}function yg(i){let e=i.prev,t=i,n=i.next;if(Qt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,u=Math.min(s,r,o),h=Math.min(a,c,l),f=Math.max(s,r,o),d=Math.max(a,c,l),m=n.next;for(;m!==e;){if(m.x>=u&&m.x<=f&&m.y>=h&&m.y<=d&&jo(s,a,r,c,o,l,m.x,m.y)&&Qt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Mg(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Qt(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,u=s.y,h=r.y,f=o.y,d=Math.min(a,c,l),m=Math.min(u,h,f),v=Math.max(a,c,l),g=Math.max(u,h,f),x=fh(d,m,e,t,n),y=fh(v,g,e,t,n),T=i.prevZ,_=i.nextZ;for(;T&&T.z>=x&&_&&_.z<=y;){if(T.x>=d&&T.x<=v&&T.y>=m&&T.y<=g&&T!==s&&T!==o&&jo(a,u,c,h,l,f,T.x,T.y)&&Qt(T.prev,T,T.next)>=0||(T=T.prevZ,_.x>=d&&_.x<=v&&_.y>=m&&_.y<=g&&_!==s&&_!==o&&jo(a,u,c,h,l,f,_.x,_.y)&&Qt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;T&&T.z>=x;){if(T.x>=d&&T.x<=v&&T.y>=m&&T.y<=g&&T!==s&&T!==o&&jo(a,u,c,h,l,f,T.x,T.y)&&Qt(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;_&&_.z<=y;){if(_.x>=d&&_.x<=v&&_.y>=m&&_.y<=g&&_!==s&&_!==o&&jo(a,u,c,h,l,f,_.x,_.y)&&Qt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function bg(i,e){let t=i;do{let n=t.prev,s=t.next.next;!fo(n,s)&&im(n,t,t.next,s)&&Ma(n,s)&&Ma(s,n)&&(e.push(n.i,t.i,s.i),ba(t),ba(t.next),t=i=s),t=t.next}while(t!==i);return pr(t)}function Sg(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Lg(o,a)){let c=sm(o,a);o=pr(o,o.next),c=pr(c,c.next),ya(o,e,t,n,s,r,0),ya(c,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Eg(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,c=r<o-1?e[r+1]*n:i.length,l=tm(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(Pg(l))}s.sort(Tg);for(let r=0;r<s.length;r++)t=wg(s[r],t);return t}function Tg(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function wg(i,e){let t=Ag(i,e);if(!t)return e;let n=sm(t,i);return pr(n,n.next),pr(t,t.next)}function Ag(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(fo(i,t))return t;do{if(fo(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>r&&(r=h,o=t.x<t.next.x?t:t.next,h===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,u=1/0;t=o;do{if(n>=t.x&&t.x>=c&&n!==t.x&&nm(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let h=Math.abs(s-t.y)/(n-t.x);Ma(t,i)&&(h<u||h===u&&(t.x>o.x||t.x===o.x&&Rg(o,t)))&&(o=t,u=h)}t=t.next}while(t!==a);return o}function Rg(i,e){return Qt(i.prev,i,e.prev)<0&&Qt(e.next,i,i.next)<0}function Cg(i,e,t,n){let s=i;do s.z===0&&(s.z=fh(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Ig(s)}function Ig(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function fh(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Pg(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function nm(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function jo(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&nm(i,e,t,n,s,r,o,a)}function Lg(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Ng(i,e)&&(Ma(i,e)&&Ma(e,i)&&Dg(i,e)&&(Qt(i.prev,i,e.prev)||Qt(i,e.prev,e))||fo(i,e)&&Qt(i.prev,i,i.next)>0&&Qt(e.prev,e,e.next)>0)}function Qt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function fo(i,e){return i.x===e.x&&i.y===e.y}function im(i,e,t,n){let s=Dc(Qt(i,e,t)),r=Dc(Qt(i,e,n)),o=Dc(Qt(t,n,i)),a=Dc(Qt(t,n,e));return!!(s!==r&&o!==a||s===0&&Nc(i,t,e)||r===0&&Nc(i,n,e)||o===0&&Nc(t,i,n)||a===0&&Nc(t,e,n))}function Nc(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Dc(i){return i>0?1:i<0?-1:0}function Ng(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&im(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Ma(i,e){return Qt(i.prev,i,i.next)<0?Qt(i,e,i.next)>=0&&Qt(i,i.prev,e)>=0:Qt(i,e,i.prev)<0||Qt(i,i.next,e)<0}function Dg(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function sm(i,e){let t=dh(i.i,i.x,i.y),n=dh(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function op(i,e,t,n){let s=dh(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ba(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function dh(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Fg(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var ph=class{static triangulate(e,t,n=2){return _g(e,t,n)}},ir=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];ap(e),cp(n,e);let o=e.length;t.forEach(ap);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,cp(n,t[c]);let a=ph.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function ap(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function cp(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Sa=class i extends gt{constructor(e=new ho([new xe(.5,.5),new xe(-.5,.5),new xe(-.5,-.5),new xe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new nt(s,3)),this.setAttribute("uv",new nt(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:d-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,x=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:Ug,T,_=!1,A,M,p,b;if(x){T=x.getSpacedPoints(u),_=!0,f=!1;let le=x.isCatmullRomCurve3?x.closed:!1;A=x.computeFrenetFrames(u,le),M=new G,p=new G,b=new G}f||(g=0,d=0,m=0,v=0);let P=a.extractPoints(l),C=P.shape,O=P.holes;!ir.isClockWise(C)&&(C=C.reverse());for(let le=0,be=O.length;le<be;le++){let Ae=O[le];ir.isClockWise(Ae)&&(O[le]=Ae.reverse())}function S(le){let Ae=10000000000000001e-36,Ge=le[0];for(let Ne=1;Ne<=le.length;Ne++){let at=Ne%le.length,Qe=le[at],dt=Qe.x-Ge.x,vt=Qe.y-Ge.y,$=dt*dt+vt*vt,B=Math.max(Math.abs(Qe.x),Math.abs(Qe.y),Math.abs(Ge.x),Math.abs(Ge.y)),ze=Ae*B*B;if($<=ze){le.splice(at,1),Ne--;continue}Ge=Qe}}S(C),O.forEach(S);let I=O.length,L=C;for(let le=0;le<I;le++){let be=O[le];C=C.concat(be)}function U(le,be,Ae){return be||rt("ExtrudeGeometry: vec does not exist"),le.clone().addScaledVector(be,Ae)}let z=C.length;function k(le,be,Ae){let Ge,Ne,at,Qe=le.x-be.x,dt=le.y-be.y,vt=Ae.x-le.x,$=Ae.y-le.y,B=Qe*Qe+dt*dt,ze=Qe*$-dt*vt;if(Math.abs(ze)>Number.EPSILON){let Re=Math.sqrt(B),Ve=Math.sqrt(vt*vt+$*$),he=be.x-dt/Re,pt=be.y+Qe/Re,We=Ae.x-$/Ve,Ye=Ae.y+vt/Ve,N=((We-he)*$-(Ye-pt)*vt)/(Qe*$-dt*vt);Ge=he+Qe*N-le.x,Ne=pt+dt*N-le.y;let w=Ge*Ge+Ne*Ne;if(w<=2)return new xe(Ge,Ne);at=Math.sqrt(w/2)}else{let Re=!1;Qe>Number.EPSILON?vt>Number.EPSILON&&(Re=!0):Qe<-Number.EPSILON?vt<-Number.EPSILON&&(Re=!0):Math.sign(dt)===Math.sign($)&&(Re=!0),Re?(Ge=-dt,Ne=Qe,at=Math.sqrt(B)):(Ge=Qe,Ne=dt,at=Math.sqrt(B/2))}return new xe(Ge/at,Ne/at)}let H=[];for(let le=0,be=L.length,Ae=be-1,Ge=le+1;le<be;le++,Ae++,Ge++)Ae===be&&(Ae=0),Ge===be&&(Ge=0),H[le]=k(L[le],L[Ae],L[Ge]);let K=[],ce,de=H.concat();for(let le=0,be=I;le<be;le++){let Ae=O[le];ce=[];for(let Ge=0,Ne=Ae.length,at=Ne-1,Qe=Ge+1;Ge<Ne;Ge++,at++,Qe++)at===Ne&&(at=0),Qe===Ne&&(Qe=0),ce[Ge]=k(Ae[Ge],Ae[at],Ae[Qe]);K.push(ce),de=de.concat(ce)}let Ie;if(g===0)Ie=ir.triangulateShape(L,O);else{let le=[],be=[];for(let Ae=0;Ae<g;Ae++){let Ge=Ae/g,Ne=d*Math.cos(Ge*Math.PI/2),at=m*Math.sin(Ge*Math.PI/2)+v;for(let Qe=0,dt=L.length;Qe<dt;Qe++){let vt=U(L[Qe],H[Qe],at);we(vt.x,vt.y,-Ne),Ge===0&&le.push(vt)}for(let Qe=0,dt=I;Qe<dt;Qe++){let vt=O[Qe];ce=K[Qe];let $=[];for(let B=0,ze=vt.length;B<ze;B++){let Re=U(vt[B],ce[B],at);we(Re.x,Re.y,-Ne),Ge===0&&$.push(Re)}Ge===0&&be.push($)}}Ie=ir.triangulateShape(le,be)}let Q=Ie.length,_e=m+v;for(let le=0;le<z;le++){let be=f?U(C[le],de[le],_e):C[le];_?(p.copy(A.normals[0]).multiplyScalar(be.x),M.copy(A.binormals[0]).multiplyScalar(be.y),b.copy(T[0]).add(p).add(M),we(b.x,b.y,b.z)):we(be.x,be.y,0)}for(let le=1;le<=u;le++)for(let be=0;be<z;be++){let Ae=f?U(C[be],de[be],_e):C[be];_?(p.copy(A.normals[le]).multiplyScalar(Ae.x),M.copy(A.binormals[le]).multiplyScalar(Ae.y),b.copy(T[le]).add(p).add(M),we(b.x,b.y,b.z)):we(Ae.x,Ae.y,h/u*le)}for(let le=g-1;le>=0;le--){let be=le/g,Ae=d*Math.cos(be*Math.PI/2),Ge=m*Math.sin(be*Math.PI/2)+v;for(let Ne=0,at=L.length;Ne<at;Ne++){let Qe=U(L[Ne],H[Ne],Ge);we(Qe.x,Qe.y,h+Ae)}for(let Ne=0,at=O.length;Ne<at;Ne++){let Qe=O[Ne];ce=K[Ne];for(let dt=0,vt=Qe.length;dt<vt;dt++){let $=U(Qe[dt],ce[dt],Ge);_?we($.x,$.y+T[u-1].y,T[u-1].x+Ae):we($.x,$.y,h+Ae)}}}Te(),Be();function Te(){let le=s.length/3;if(f){let be=0,Ae=z*be;for(let Ge=0;Ge<Q;Ge++){let Ne=Ie[Ge];je(Ne[2]+Ae,Ne[1]+Ae,Ne[0]+Ae)}be=u+g*2,Ae=z*be;for(let Ge=0;Ge<Q;Ge++){let Ne=Ie[Ge];je(Ne[0]+Ae,Ne[1]+Ae,Ne[2]+Ae)}}else{for(let be=0;be<Q;be++){let Ae=Ie[be];je(Ae[2],Ae[1],Ae[0])}for(let be=0;be<Q;be++){let Ae=Ie[be];je(Ae[0]+z*u,Ae[1]+z*u,Ae[2]+z*u)}}n.addGroup(le,s.length/3-le,0)}function Be(){let le=s.length/3,be=0;ve(L,be),be+=L.length;for(let Ae=0,Ge=O.length;Ae<Ge;Ae++){let Ne=O[Ae];ve(Ne,be),be+=Ne.length}n.addGroup(le,s.length/3-le,1)}function ve(le,be){let Ae=le.length;for(;--Ae>=0;){let Ge=Ae,Ne=Ae-1;Ne<0&&(Ne=le.length-1);for(let at=0,Qe=u+g*2;at<Qe;at++){let dt=z*at,vt=z*(at+1),$=be+Ge+dt,B=be+Ne+dt,ze=be+Ne+vt,Re=be+Ge+vt;Ce($,B,ze,Re)}}}function we(le,be,Ae){c.push(le),c.push(be),c.push(Ae)}function je(le,be,Ae){Ze(le),Ze(be),Ze(Ae);let Ge=s.length/3,Ne=y.generateTopUV(n,s,Ge-3,Ge-2,Ge-1);Je(Ne[0]),Je(Ne[1]),Je(Ne[2])}function Ce(le,be,Ae,Ge){Ze(le),Ze(be),Ze(Ge),Ze(be),Ze(Ae),Ze(Ge);let Ne=s.length/3,at=y.generateSideWallUV(n,s,Ne-6,Ne-3,Ne-2,Ne-1);Je(at[0]),Je(at[1]),Je(at[3]),Je(at[1]),Je(at[2]),Je(at[3])}function Ze(le){s.push(c[le*3+0]),s.push(c[le*3+1]),s.push(c[le*3+2])}function Je(le){r.push(le.x),r.push(le.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Og(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new nl[s.type]().fromJSON(s)),new i(n,e.options)}},Ug={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[s*3],u=e[s*3+1];return[new xe(r,o),new xe(a,c),new xe(l,u)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],u=e[n*3+1],h=e[n*3+2],f=e[s*3],d=e[s*3+1],m=e[s*3+2],v=e[r*3],g=e[r*3+1],x=e[r*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new xe(o,1-c),new xe(l,1-h),new xe(f,1-m),new xe(v,1-x)]:[new xe(a,1-c),new xe(u,1-h),new xe(d,1-m),new xe(g,1-x)]}};function Og(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var po=class i extends Jc{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Ea=class i extends gt{constructor(e=[new xe(0,-.5),new xe(.5,0),new xe(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=_t(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],u=1/t,h=new G,f=new xe,d=new G,m=new G,v=new G,g=0,x=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:g=e[y+1].x-e[y].x,x=e[y+1].y-e[y].y,d.x=x*1,d.y=-g,d.z=x*0,v.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:v.normalize(),c.push(v.x,v.y,v.z);break;default:g=e[y+1].x-e[y].x,x=e[y+1].y-e[y].y,d.x=x*1,d.y=-g,d.z=x*0,m.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),c.push(d.x,d.y,d.z),v.copy(m)}for(let y=0;y<=t;y++){let T=n+y*u*s,_=Math.sin(T),A=Math.cos(T);for(let M=0;M<=e.length-1;M++){h.x=e[M].x*_,h.y=e[M].y,h.z=e[M].x*A,o.push(h.x,h.y,h.z),f.x=y/t,f.y=M/(e.length-1),a.push(f.x,f.y);let p=c[3*M+0]*_,b=c[3*M+1],P=c[3*M+0]*A;l.push(p,b,P)}}for(let y=0;y<t;y++)for(let T=0;T<e.length-1;T++){let _=T+y*e.length,A=_,M=_+e.length,p=_+e.length+1,b=_+1;r.push(A,M,b),r.push(p,b,M)}this.setIndex(r),this.setAttribute("position",new nt(o,3)),this.setAttribute("uv",new nt(a,2)),this.setAttribute("normal",new nt(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var wn=class i extends gt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,h=e/a,f=t/c,d=[],m=[],v=[],g=[];for(let x=0;x<u;x++){let y=x*f-o;for(let T=0;T<l;T++){let _=T*h-r;m.push(_,-y,0),v.push(0,0,1),g.push(T/a),g.push(1-x/c)}}for(let x=0;x<c;x++)for(let y=0;y<a;y++){let T=y+l*x,_=y+l*(x+1),A=y+1+l*(x+1),M=y+1+l*x;d.push(T,_,M),d.push(_,A,M)}this.setIndex(d),this.setAttribute("position",new nt(m,3)),this.setAttribute("normal",new nt(v,3)),this.setAttribute("uv",new nt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var ps=class i extends gt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],h=new G,f=new G,d=[],m=[],v=[],g=[];for(let x=0;x<=n;x++){let y=[],T=x/n,_=o+T*a,A=e*Math.cos(_),M=Math.sqrt(e*e-A*A),p=0;x===0&&o===0?p=.5/t:x===n&&c===Math.PI&&(p=-.5/t);for(let b=0;b<=t;b++){let P=b/t,C=s+P*r;h.x=-M*Math.cos(C),h.y=A,h.z=M*Math.sin(C),m.push(h.x,h.y,h.z),f.copy(h).normalize(),v.push(f.x,f.y,f.z),g.push(P+p,1-T),y.push(l++)}u.push(y)}for(let x=0;x<n;x++)for(let y=0;y<t;y++){let T=u[x][y+1],_=u[x][y],A=u[x+1][y],M=u[x+1][y+1];(x!==0||o>0)&&d.push(T,_,M),(x!==n-1||c<Math.PI)&&d.push(_,A,M)}this.setIndex(d),this.setAttribute("position",new nt(m,3)),this.setAttribute("normal",new nt(v,3)),this.setAttribute("uv",new nt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Hs=class i extends gt{constructor(e=new xa(new G(-1,-1,0),new G(-1,1,0),new G(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new G,c=new G,l=new xe,u=new G,h=[],f=[],d=[],m=[];v(),this.setIndex(m),this.setAttribute("position",new nt(h,3)),this.setAttribute("normal",new nt(f,3)),this.setAttribute("uv",new nt(d,2));function v(){for(let T=0;T<t;T++)g(T);g(r===!1?t:0),y(),x()}function g(T){u=e.getPointAt(T/t,u);let _=o.normals[T],A=o.binormals[T];for(let M=0;M<=s;M++){let p=M/s*Math.PI*2,b=Math.sin(p),P=-Math.cos(p);c.x=P*_.x+b*A.x,c.y=P*_.y+b*A.y,c.z=P*_.z+b*A.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=u.x+n*c.x,a.y=u.y+n*c.y,a.z=u.z+n*c.z,h.push(a.x,a.y,a.z)}}function x(){for(let T=1;T<=t;T++)for(let _=1;_<=s;_++){let A=(s+1)*(T-1)+(_-1),M=(s+1)*T+(_-1),p=(s+1)*T+_,b=(s+1)*(T-1)+_;m.push(A,M,b),m.push(M,p,b)}}function y(){for(let T=0;T<=t;T++)for(let _=0;_<=s;_++)l.x=T/t,l.y=_/s,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new nl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Sr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(lp(s))s.isRenderTargetTexture?(tt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(lp(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Hn(i){let e={};for(let t=0;t<i.length;t++){let n=Sr(i[t]);for(let s in n)e[s]=n[s]}return e}function lp(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Bg(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Kh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:bt.workingColorSpace}var rm={clone:Sr,merge:Hn},zg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Hg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,$t=class extends Bn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=zg,this.fragmentShader=Hg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Sr(e.uniforms),this.uniformsGroups=Bg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Oe().setHex(s.value);break;case"v2":this.uniforms[n].value=new xe().fromArray(s.value);break;case"v3":this.uniforms[n].value=new G().fromArray(s.value);break;case"v4":this.uniforms[n].value=new yt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ht().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ot().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},sl=class extends $t{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Pt=class extends Bn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Oe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ha,this.normalScale=new xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Zn=class extends Pt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new xe(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Oe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Oe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Oe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return _t(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return xi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){xi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var _i=class extends Bn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ha,this.normalScale=new xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=gl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},rl=class extends Bn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=kp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ol=class extends Bn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Us(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Jo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function kg(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function up(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let c=0;c!==e;++c)s[o++]=i[a+c]}return s}function Gg(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var Gi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},al=class extends Gi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ch,endingEnd:ch}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case lh:r=e,a=2*t-n;break;case uh:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case lh:o=e,c=2*n-t;break;case uh:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-t)/(s-t),v=m*m,g=v*m,x=-f*g+2*f*v-f*m,y=(1+f)*g+(-1.5-2*f)*v+(-.5+f)*m+1,T=(-1-d)*g+(1.5+d)*v+.5*m,_=d*g-d*v;for(let A=0;A!==a;++A)r[A]=x*o[u+A]+y*o[l+A]+T*o[c+A]+_*o[h+A];return r}},cl=class extends Gi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(s-t),h=1-u;for(let f=0;f!==a;++f)r[f]=o[l+f]*h+o[c+f]*u;return r}},ll=class extends Gi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ul=class extends Gi{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this.inTangents,h=this.outTangents;if(!u||!h){let m=(n-t)/(s-t),v=1-m;for(let g=0;g!==a;++g)r[g]=o[l+g]*v+o[c+g]*m;return r}let f=a*2,d=e-1;for(let m=0;m!==a;++m){let v=o[l+m],g=o[c+m],x=d*f+m*2,y=h[x],T=h[x+1],_=e*f+m*2,A=u[_],M=u[_+1],p=Wg(n,t,y,A,s);r[m]=om(p,v,T,M,g)}return r}};function om(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Vg(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Wg(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=om(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let c=Vg(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var ei=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Us(t,this.TimeBufferType),this.values=Us(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Us(e.times,Array),values:Us(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Jo(e.settings)&&(n.settings={inTangents:Us(e.settings.inTangents,Array),outTangents:Us(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ll(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new cl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new al(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ul(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case sr:t=this.InterpolantFactoryMethodDiscrete;break;case rr:t=this.InterpolantFactoryMethodLinear;break;case Bc:t=this.InterpolantFactoryMethodSmooth;break;case ah:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return tt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return sr;case this.InterpolantFactoryMethodLinear:return rr;case this.InterpolantFactoryMethodSmooth:return Bc;case this.InterpolantFactoryMethodBezier:return ah}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Jo(this.settings)&&(hp(this.settings.inTangents,e),hp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Jo(this.settings)&&(fp(this.settings.inTangents,e),fp(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(rt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(rt("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){rt("KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){rt("KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&C0(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){rt("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Bc,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(s)c=!0;else{let h=a*n,f=h-n,d=h+n;for(let m=0;m!==n;++m){let v=t[h+m];if(v!==t[f+m]||v!==t[d+m]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let h=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[h+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Jo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function hp(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function fp(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}ei.prototype.ValueTypeName="";ei.prototype.TimeBufferType=Float32Array;ei.prototype.ValueBufferType=Float32Array;ei.prototype.DefaultInterpolation=rr;var ms=class extends ei{constructor(e,t,n){super(e,t,n)}};ms.prototype.ValueTypeName="bool";ms.prototype.ValueBufferType=Array;ms.prototype.DefaultInterpolation=sr;ms.prototype.InterpolantFactoryMethodLinear=void 0;ms.prototype.InterpolantFactoryMethodSmooth=void 0;var Ta=class extends ei{constructor(e,t,n,s){super(e,t,n,s)}};Ta.prototype.ValueTypeName="color";var gs=class extends ei{constructor(e,t,n,s){super(e,t,n,s)}};gs.prototype.ValueTypeName="number";var hl=class extends Gi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let u=l+a;l!==u;l+=4)en.slerpFlat(r,0,o,l-a,o,l,c);return r}},xs=class extends ei{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new hl(this.times,this.values,this.getValueSize(),e)}};xs.prototype.ValueTypeName="quaternion";xs.prototype.InterpolantFactoryMethodSmooth=void 0;var vs=class extends ei{constructor(e,t,n){super(e,t,n)}};vs.prototype.ValueTypeName="string";vs.prototype.ValueBufferType=Array;vs.prototype.DefaultInterpolation=sr;vs.prototype.InterpolantFactoryMethodLinear=void 0;vs.prototype.InterpolantFactoryMethodSmooth=void 0;var ks=class extends ei{constructor(e,t,n,s){super(e,t,n,s)}};ks.prototype.ValueTypeName="vector";var wa=class{constructor(e="",t=-1,n=[],s=Hp){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Ni(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(qg(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(ei.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let u=kg(c);c=up(c,1,u),l=up(l,1,u),!s&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new gs(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],u=l.name.match(r);if(u&&u.length>1){let h=u[1],f=s[h];f||(s[h]=f=[]),f.push(l)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Xg(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return gs;case"vector":case"vector2":case"vector3":case"vector4":return ks;case"color":return Ta;case"quaternion":return xs;case"bool":case"boolean":return ms;case"string":return vs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function qg(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Xg(i.type);if(i.times===void 0){let n=[],s=[];Gg(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),Jo(i.settings)&&(t.settings={inTangents:Us(i.settings.inTangents,Float32Array),outTangents:Us(i.settings.outTangents,Float32Array)}),t}var zi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(dp(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!dp(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function dp(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var fl=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=l.length;h<f;h+=2){let d=l[h],m=l[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},am=new fl,Vi=class{constructor(e){this.manager=e!==void 0?e:am,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Vi.DEFAULT_MATERIAL_NAME="__DEFAULT";var cs={},mh=class extends Error{constructor(e,t){super(e),this.response=t}},mo=class extends Vi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=zi.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(cs[e]!==void 0){cs[e].push({onLoad:t,onProgress:n,onError:s});return}cs[e]=[],cs[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&tt("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=cs[e],h=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,m=d!==0,v=0,g=new ReadableStream({start(x){y();function y(){h.read().then(({done:T,value:_})=>{if(T)x.close();else{v+=_.byteLength;let A=new ProgressEvent("progress",{lengthComputable:m,loaded:v,total:d});for(let M=0,p=u.length;M<p;M++){let b=u[M];b.onProgress&&b.onProgress(A)}x.enqueue(_),y()}},T=>{x.error(T)})}}});return new Response(g)}else throw new mh(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return l.json();default:if(a==="")return l.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),f=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(m=>d.decode(m))}}}).then(l=>{zi.add(`file:${e}`,l);let u=cs[e];delete cs[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onLoad&&d.onLoad(l)}}).catch(l=>{let u=cs[e];if(u===void 0)throw this.manager.itemError(e),l;delete cs[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Zr=new WeakMap,dl=class extends Vi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=zi.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=Zr.get(o);h===void 0&&(h=[],Zr.set(o,h)),h.push({onLoad:t,onError:s})}return o}let a=to("img");function c(){u(),t&&t(this);let h=Zr.get(this)||[];for(let f=0;f<h.length;f++){let d=h[f];d.onLoad&&d.onLoad(this)}Zr.delete(this),r.manager.itemEnd(e)}function l(h){u(),s&&s(h),zi.remove(`image:${e}`);let f=Zr.get(this)||[];for(let d=0;d<f.length;d++){let m=f[d];m.onError&&m.onError(h)}Zr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),zi.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var _s=class extends Vi{constructor(e){super(e)}load(e,t,n,s){let r=new pn,o=new dl(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},mr=class extends Zt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Oe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Aa=class extends mr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Oe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},sh=new ot,pp=new G,mp=new G,go=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xe(512,512),this.mapType=ti,this.map=null,this.mapPass=null,this.matrix=new ot,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Bs,this._frameExtents=new xe(1,1),this._viewportCount=1,this._viewports=[new yt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;pp.setFromMatrixPosition(e.matrixWorld),t.position.copy(pp),mp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(mp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){sh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(sh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===eo||e.reversedDepth?t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),t.multiply(sh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Fc=new G,Uc=new en,Bi=new G,Ra=class extends Zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ot,this.projectionMatrix=new ot,this.projectionMatrixInverse=new ot,this.coordinateSystem=gi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Fc,Uc,Bi),Bi.x===1&&Bi.y===1&&Bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fc,Uc,Bi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Fc,Uc,Bi),Bi.x===1&&Bi.y===1&&Bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fc,Uc,Bi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Fs=new G,gp=new xe,xp=new xe,un=class extends Ra{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=or*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Qo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return or*2*Math.atan(Math.tan(Qo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Fs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Fs.x,Fs.y).multiplyScalar(-e/Fs.z),Fs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Fs.x,Fs.y).multiplyScalar(-e/Fs.z)}getViewSize(e,t){return this.getViewBounds(e,gp,xp),t.subVectors(xp,gp)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Qo*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},gh=class extends go{constructor(){super(new un(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=or*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},gr=class extends mr{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.target=new Zt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new gh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},xh=class extends go{constructor(){super(new un(90,1,.5,500)),this.isPointLightShadow=!0}},xr=class extends mr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new xh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},ys=class extends Ra{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},vh=class extends go{constructor(){super(new ys(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Gs=class extends mr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.target=new Zt,this.shadow=new vh}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Ms=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Pi=class extends gt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var rh=new WeakMap,Ca=class extends Vi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&tt("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&tt("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=zi.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{rh.has(o)===!0?(s&&s(rh.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(l),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}let a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(l){return zi.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),rh.set(c,l),zi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});zi.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Kr=-90,$r=1,xo=class extends Zt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new un(Kr,$r,e,t);s.layers=this.layers,this.add(s);let r=new un(Kr,$r,e,t);r.layers=this.layers,this.add(r);let o=new un(Kr,$r,e,t);o.layers=this.layers,this.add(o);let a=new un(Kr,$r,e,t);a.layers=this.layers,this.add(a);let c=new un(Kr,$r,e,t);c.layers=this.layers,this.add(c);let l=new un(Kr,$r,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===gi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===eo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},pl=class extends un{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var $h="\\[\\]\\.:\\/",Yg=new RegExp("["+$h+"]","g"),jh="[^"+$h+"]",Zg="[^"+$h.replace("\\.","")+"]",Kg=/((?:WC+[\/:])*)/.source.replace("WC",jh),$g=/(WCOD+)?/.source.replace("WCOD",Zg),jg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",jh),Jg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",jh),Qg=new RegExp("^"+Kg+$g+jg+Jg+"$"),ex=["material","materials","bones","map"],Oc=["__proto__","constructor","prototype"],_h=class{constructor(e,t,n){let s=n||Ht.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ht=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Yg,"")}static parseTrackName(e){let t=Qg.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);ex.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){tt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Oc.includes(n)||Oc.includes(t.objectIndex)||Oc.includes(s)||Oc.includes(r)){rt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){rt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){rt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){rt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){rt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){rt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){rt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){rt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;rt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){rt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){rt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){rt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ht.Composite=_h;Ht.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ht.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ht.prototype.GetterByBindingType=[Ht.prototype._getValue_direct,Ht.prototype._getValue_array,Ht.prototype._getValue_arrayElement,Ht.prototype._getValue_toArray];Ht.prototype.SetterByBindingTypeAndVersioning=[[Ht.prototype._setValue_direct,Ht.prototype._setValue_direct_setNeedsUpdate,Ht.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_array,Ht.prototype._setValue_array_setNeedsUpdate,Ht.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_arrayElement,Ht.prototype._setValue_arrayElement_setNeedsUpdate,Ht.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_fromArray,Ht.prototype._setValue_fromArray_setNeedsUpdate,Ht.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var BM=new Float32Array(1);var sf=class sf{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};sf.prototype.isMatrix2=!0;var yh=sf;function Jh(i,e,t,n){let s=tx(n);switch(t){case Oh:return i*e;case Eo:return i*e/s.components*s.byteLength;case Ml:return i*e/s.components*s.byteLength;case Ws:return i*e*2/s.components*s.byteLength;case bl:return i*e*2/s.components*s.byteLength;case Bh:return i*e*3/s.components*s.byteLength;case Mi:return i*e*4/s.components*s.byteLength;case Sl:return i*e*4/s.components*s.byteLength;case Na:case Da:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Fa:case Ua:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Tl:case Al:return Math.max(i,16)*Math.max(e,8)/4;case El:case wl:return Math.max(i,8)*Math.max(e,8)/2;case Rl:case Cl:case Pl:case Ll:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Il:case Oa:case Nl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Dl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Fl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ul:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ol:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Bl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case zl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Hl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case kl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Gl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Vl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Wl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Xl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ql:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Yl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Zl:case Kl:case $l:return Math.ceil(i/4)*Math.ceil(e/4)*16;case jl:case Jl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ba:case Ql:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function tx(i){switch(i){case ti:case Nh:return{byteLength:1,components:1};case So:case Dh:case Kn:return{byteLength:2,components:1};case _l:case yl:return{byteLength:2,components:4};case Li:case vl:case zn:return{byteLength:4,components:1};case Fh:case Uh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?tt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Cm(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function ix(i){let e=new WeakMap;function t(c,l){let u=c.array,h=c.usage,f=u.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,u,h),c.onUploadCallback();let m;if(u instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)m=i.HALF_FLOAT;else if(u instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)m=i.SHORT;else if(u instanceof Uint32Array)m=i.UNSIGNED_INT;else if(u instanceof Int32Array)m=i.INT;else if(u instanceof Int8Array)m=i.BYTE;else if(u instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:m,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:f}}function n(c,l,u){let h=l.array,f=l.updateRanges;if(i.bindBuffer(u,c),f.length===0)i.bufferSubData(u,0,h);else{f.sort(s);let d=0;for(let m=1;m<f.length;m++){let v=f[d],g=f[m];g.start<=v.start+v.count+1?v.count=Math.max(v.count,g.start+g.count-v.start):(++d,f[d]=g)}f.length=d+1;for(let m=0,v=f.length;m<v;m++){let g=f[m];i.bufferSubData(u,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=e.get(c);l&&(i.deleteBuffer(l.buffer),e.delete(c))}function a(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let h=e.get(c);(!h||h.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let u=e.get(c);if(u===void 0)e.set(c,t(c,l));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,c,l),u.version=c.version}}return{get:r,remove:o,update:a}}var sx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,rx=`#ifdef USE_ALPHAHASH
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
#endif`,ox=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ax=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,cx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,lx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ux=`#ifdef USE_AOMAP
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
#endif`,hx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,fx=`#ifdef USE_BATCHING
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
#endif`,dx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,px=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,mx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,gx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,xx=`#ifdef USE_IRIDESCENCE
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
#endif`,vx=`#ifdef USE_BUMPMAP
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
#endif`,_x=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,yx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Mx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,bx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Sx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ex=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Tx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,wx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Ax=`#define PI 3.141592653589793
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
} // validated`,Rx=`vec3 transformedNormal = objectNormal;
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
#endif`,Cx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ix=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Px=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Lx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Nx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Dx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Fx=`#ifdef USE_ENVMAP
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
#endif`,Ux=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Ox=`#ifdef USE_ENVMAP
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
#endif`,Bx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,zx=`#ifdef USE_ENVMAP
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
#endif`,Hx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,kx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Gx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Vx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Wx=`#ifdef USE_GRADIENTMAP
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
}`,Xx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,qx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Yx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Zx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Kx=`#ifdef USE_ANISOTROPY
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
#endif`,$x=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,jx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Jx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Qx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ev=`PhysicalMaterial material;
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
#endif`,tv=`uniform sampler2D dfgLUT;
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
}`,nv=`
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
#endif`,iv=`#if defined( RE_IndirectDiffuse )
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
#endif`,sv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,rv=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,ov=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,av=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,uv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,hv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,fv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,dv=`#if defined( USE_POINTS_UV )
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
#endif`,pv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,mv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,gv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,xv=`#if defined( USE_MORPHCOLORS )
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
#endif`,vv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_v=`#ifdef USE_MORPHTARGETS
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
#endif`,yv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,bv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Sv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ev=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,wv=`#ifdef USE_NORMALMAP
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
#endif`,Av=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Rv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Cv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Iv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Pv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Lv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Nv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Dv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Fv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Uv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ov=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Bv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,zv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,kv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Gv=`float getShadowMask() {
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
}`,Vv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Wv=`#ifdef USE_SKINNING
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
#endif`,Xv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,qv=`#ifdef USE_SKINNING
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
#endif`,Yv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Zv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Kv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$v=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,jv=`#ifdef USE_TRANSMISSION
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
#endif`,Jv=`#ifdef USE_TRANSMISSION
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
#endif`,Qv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,e_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,t_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,n_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,i_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,s_=`uniform sampler2D t2D;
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
}`,r_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,o_=`uniform float backgroundBlurriness;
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
}`,a_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,c_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,l_=`#include <common>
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
}`,u_=`#if DEPTH_PACKING == 3200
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
}`,h_=`#define DISTANCE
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
}`,f_=`#define DISTANCE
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
}`,d_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,p_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,m_=`uniform float scale;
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
}`,g_=`uniform vec3 diffuse;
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
}`,x_=`#include <common>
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
}`,v_=`uniform vec3 diffuse;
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
}`,__=`#define LAMBERT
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
}`,y_=`#define LAMBERT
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
}`,M_=`#define MATCAP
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
}`,b_=`#define MATCAP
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
}`,S_=`#define NORMAL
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
}`,E_=`#define NORMAL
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
}`,T_=`#define PHONG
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
}`,w_=`#define PHONG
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
}`,A_=`#define STANDARD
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
}`,R_=`#define STANDARD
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
}`,C_=`#define TOON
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
}`,I_=`#define TOON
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
}`,P_=`uniform float size;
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
}`,L_=`uniform vec3 diffuse;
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
}`,N_=`#include <common>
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
}`,D_=`uniform vec3 color;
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
}`,F_=`uniform float rotation;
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
}`,U_=`uniform vec3 diffuse;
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
}`,xt={alphahash_fragment:sx,alphahash_pars_fragment:rx,alphamap_fragment:ox,alphamap_pars_fragment:ax,alphatest_fragment:cx,alphatest_pars_fragment:lx,aomap_fragment:ux,aomap_pars_fragment:hx,batching_pars_vertex:fx,batching_vertex:dx,begin_vertex:px,beginnormal_vertex:mx,bsdfs:gx,iridescence_fragment:xx,bumpmap_pars_fragment:vx,clipping_planes_fragment:_x,clipping_planes_pars_fragment:yx,clipping_planes_pars_vertex:Mx,clipping_planes_vertex:bx,color_fragment:Sx,color_pars_fragment:Ex,color_pars_vertex:Tx,color_vertex:wx,common:Ax,defaultnormal_vertex:Rx,displacementmap_pars_vertex:Cx,displacementmap_vertex:Ix,emissivemap_fragment:Px,emissivemap_pars_fragment:Lx,colorspace_fragment:Nx,colorspace_pars_fragment:Dx,envmap_fragment:Fx,envmap_common_pars_fragment:Ux,envmap_pars_fragment:Ox,envmap_pars_vertex:Bx,envmap_physical_pars_fragment:Kx,envmap_vertex:zx,fog_vertex:Hx,fog_pars_vertex:kx,fog_fragment:Gx,fog_pars_fragment:Vx,gradientmap_pars_fragment:Wx,lightmap_pars_fragment:Xx,lights_lambert_fragment:qx,lights_lambert_pars_fragment:Yx,lights_pars_begin:Zx,lights_toon_fragment:$x,lights_toon_pars_fragment:jx,lights_phong_fragment:Jx,lights_phong_pars_fragment:Qx,lights_physical_fragment:ev,lights_physical_pars_fragment:tv,lights_fragment_begin:nv,lights_fragment_maps:iv,lights_fragment_end:sv,lightprobes_pars_fragment:rv,logdepthbuf_fragment:ov,logdepthbuf_pars_fragment:av,logdepthbuf_pars_vertex:cv,logdepthbuf_vertex:lv,map_fragment:uv,map_pars_fragment:hv,map_particle_fragment:fv,map_particle_pars_fragment:dv,metalnessmap_fragment:pv,metalnessmap_pars_fragment:mv,morphinstance_vertex:gv,morphcolor_vertex:xv,morphnormal_vertex:vv,morphtarget_pars_vertex:_v,morphtarget_vertex:yv,normal_fragment_begin:Mv,normal_fragment_maps:bv,normal_pars_fragment:Sv,normal_pars_vertex:Ev,normal_vertex:Tv,normalmap_pars_fragment:wv,clearcoat_normal_fragment_begin:Av,clearcoat_normal_fragment_maps:Rv,clearcoat_pars_fragment:Cv,iridescence_pars_fragment:Iv,opaque_fragment:Pv,packing:Lv,premultiplied_alpha_fragment:Nv,project_vertex:Dv,dithering_fragment:Fv,dithering_pars_fragment:Uv,roughnessmap_fragment:Ov,roughnessmap_pars_fragment:Bv,shadowmap_pars_fragment:zv,shadowmap_pars_vertex:Hv,shadowmap_vertex:kv,shadowmask_pars_fragment:Gv,skinbase_vertex:Vv,skinning_pars_vertex:Wv,skinning_vertex:Xv,skinnormal_vertex:qv,specularmap_fragment:Yv,specularmap_pars_fragment:Zv,tonemapping_fragment:Kv,tonemapping_pars_fragment:$v,transmission_fragment:jv,transmission_pars_fragment:Jv,uv_pars_fragment:Qv,uv_pars_vertex:e_,uv_vertex:t_,worldpos_vertex:n_,background_vert:i_,background_frag:s_,backgroundCube_vert:r_,backgroundCube_frag:o_,cube_vert:a_,cube_frag:c_,depth_vert:l_,depth_frag:u_,distance_vert:h_,distance_frag:f_,equirect_vert:d_,equirect_frag:p_,linedashed_vert:m_,linedashed_frag:g_,meshbasic_vert:x_,meshbasic_frag:v_,meshlambert_vert:__,meshlambert_frag:y_,meshmatcap_vert:M_,meshmatcap_frag:b_,meshnormal_vert:S_,meshnormal_frag:E_,meshphong_vert:T_,meshphong_frag:w_,meshphysical_vert:A_,meshphysical_frag:R_,meshtoon_vert:C_,meshtoon_frag:I_,points_vert:P_,points_frag:L_,shadow_vert:N_,shadow_frag:D_,sprite_vert:F_,sprite_frag:U_},Wa=class extends Tn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ha(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Et(5,5,5),r=new $t({name:"CubemapFromEquirect",uniforms:Sr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:An,blending:_r});r.uniforms.tEquirect.value=t;let o=new St(s,r),a=t.minFilter;return t.minFilter===Xi&&(t.minFilter=on),new xo(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},su=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new xo(1,10,null),this._boxMesh=new St(new Et(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===bs||e.mapping===Vs?(this._cubemapMaterial===null&&(this._cubemapMaterial=lm(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=cm(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=lm(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=cm(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ru(i,e,t){return new Wa(i,{minFilter:Xi,generateMipmaps:e,type:Kn,colorSpace:Xn,depthBuffer:t})}function Ro(i,e,t){return new $t({name:i,uniforms:e,vertexShader:xt.cube_vert,fragmentShader:t,side:An,blending:_r,depthTest:!1,depthWrite:!1})}function cm(i){return Ro(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function lm(i){return Ro(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var O_=256,um=256,B_=512,af=class{constructor(e){this._cubeMapGenerator=new su(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(ka(6/r),16),O_),a=Math.min(2*o,um),c=2/a,l=2/o,u=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=ru(o,!1,!1),n.texture.minFilter=on);let h=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=z_());let f=this._blurMaterial.uniforms;return f.envMap.value=h.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(h.width/a),f.sourceSize.value=a,f.radius.value=o>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===bs||e.mapping===Vs?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(ka(s),um),B_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ru(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function z_(){return Ro("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var He={common:{diffuse:{value:new Oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ht}},envmap:{envMap:{value:null},envMapRotation:{value:new ht},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ht},normalScale:{value:new xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Oe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0},uvTransform:{value:new ht}},sprite:{diffuse:{value:new Oe(16777215)},opacity:{value:1},center:{value:new xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}}},Zi={basic:{uniforms:Hn([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.fog]),vertexShader:xt.meshbasic_vert,fragmentShader:xt.meshbasic_frag},lambert:{uniforms:Hn([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.fog,He.lights,{emissive:{value:new Oe(0)},envMapIntensity:{value:1}}]),vertexShader:xt.meshlambert_vert,fragmentShader:xt.meshlambert_frag},phong:{uniforms:Hn([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.fog,He.lights,{emissive:{value:new Oe(0)},specular:{value:new Oe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:xt.meshphong_vert,fragmentShader:xt.meshphong_frag},standard:{uniforms:Hn([He.common,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.roughnessmap,He.metalnessmap,He.fog,He.lights,{emissive:{value:new Oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag},toon:{uniforms:Hn([He.common,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.gradientmap,He.fog,He.lights,{emissive:{value:new Oe(0)}}]),vertexShader:xt.meshtoon_vert,fragmentShader:xt.meshtoon_frag},matcap:{uniforms:Hn([He.common,He.bumpmap,He.normalmap,He.displacementmap,He.fog,{matcap:{value:null}}]),vertexShader:xt.meshmatcap_vert,fragmentShader:xt.meshmatcap_frag},points:{uniforms:Hn([He.points,He.fog]),vertexShader:xt.points_vert,fragmentShader:xt.points_frag},dashed:{uniforms:Hn([He.common,He.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xt.linedashed_vert,fragmentShader:xt.linedashed_frag},depth:{uniforms:Hn([He.common,He.displacementmap]),vertexShader:xt.depth_vert,fragmentShader:xt.depth_frag},normal:{uniforms:Hn([He.common,He.bumpmap,He.normalmap,He.displacementmap,{opacity:{value:1}}]),vertexShader:xt.meshnormal_vert,fragmentShader:xt.meshnormal_frag},sprite:{uniforms:Hn([He.sprite,He.fog]),vertexShader:xt.sprite_vert,fragmentShader:xt.sprite_frag},background:{uniforms:{uvTransform:{value:new ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xt.background_vert,fragmentShader:xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ht}},vertexShader:xt.backgroundCube_vert,fragmentShader:xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xt.cube_vert,fragmentShader:xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xt.equirect_vert,fragmentShader:xt.equirect_frag},distance:{uniforms:Hn([He.common,He.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xt.distance_vert,fragmentShader:xt.distance_frag},shadow:{uniforms:Hn([He.lights,He.fog,{color:{value:new Oe(0)},opacity:{value:1}}]),vertexShader:xt.shadow_vert,fragmentShader:xt.shadow_frag}};Zi.physical={uniforms:Hn([Zi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ht},clearcoatNormalScale:{value:new xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ht},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ht},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ht},sheen:{value:0},sheenColor:{value:new Oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ht},transmissionSamplerSize:{value:new xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ht},attenuationDistance:{value:0},attenuationColor:{value:new Oe(0)},specularColor:{value:new Oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ht},anisotropyVector:{value:new xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ht}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag};var nu={r:0,b:0,g:0},H_=new ot,Im=new ht;Im.set(-1,0,0,0,1,0,0,0,1);function k_(i,e,t,n,s,r){let o=new Oe(0),a=s===!0?0:1,c,l,u=null,h=0,f=null,d=new WeakMap,m=null;function v(A){let M=A.isScene===!0?A.background:null;if(M&&M.isTexture){let p=M.mapping;(p===bs||p===Vs||p===Ia||p===Pa)&&A.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=g(A):M=e.get(M)}return M}function g(A){let M=A.background,p=d.get(A);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},d.set(A,p));let b=A.backgroundBlurriness;if(p.texture!==M||p.version!==M.pmremVersion||p.blurriness!==b){let P=M.image;if(!(P&&(M.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;m===null&&(m=new af(i)),p.renderTarget=m.fromTexture(M,b,p.renderTarget),p.texture!==M&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),M.addEventListener("dispose",p.onTextureDispose),p.texture=M),p.version=M.pmremVersion,p.blurriness=b}return p.renderTarget.texture}function x(A){let M=!1,p=v(A);p===null?T(o,a):p&&p.isColor&&(T(p,1),M=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(A,M){let p=v(M);p&&p.isCubeTexture?(l===void 0&&(l=new St(new Et(1,1,1),new $t({name:"BackgroundCubeMaterial",uniforms:Sr(Zi.backgroundCube.uniforms),vertexShader:Zi.backgroundCube.vertexShader,fragmentShader:Zi.backgroundCube.fragmentShader,side:An,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(b,P,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=p,l.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(H_.makeRotationFromEuler(M.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Im),l.material.toneMapped=bt.getTransfer(p.colorSpace)!==Ft,(u!==p||h!==p.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=p,h=p.version,f=i.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null)):p&&p.isTexture&&(c===void 0&&(c=new St(new wn(2,2),new $t({name:"BackgroundMaterial",uniforms:Sr(Zi.background.uniforms),vertexShader:Zi.background.vertexShader,fragmentShader:Zi.background.fragmentShader,side:Wi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=p,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=bt.getTransfer(p.colorSpace)!==Ft,p.matrixAutoUpdate===!0&&p.updateMatrix(),c.material.uniforms.uvTransform.value.copy(p.matrix),(u!==p||h!==p.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=p,h=p.version,f=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null))}function T(A,M){A.getRGB(nu,Kh(i)),t.buffers.color.setClear(nu.r,nu.g,nu.b,M,r)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),d=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return o},setClearColor:function(A,M=1){o.set(A),a=M,T(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(A){a=A,T(o,a)},render:x,addToRenderList:y,dispose:_}}function G_(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(O,V,S,I,L){let U=!1,z=h(O,I,S,V);r!==z&&(r=z,l(r.object)),U=d(O,I,S,L),U&&m(O,I,S,L),L!==null&&e.update(L,i.ELEMENT_ARRAY_BUFFER),(U||o)&&(o=!1,_(O,V,S,I),L!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(L).buffer))}function c(){return i.createVertexArray()}function l(O){return i.bindVertexArray(O)}function u(O){return i.deleteVertexArray(O)}function h(O,V,S,I){let L=I.wireframe===!0,U=n[V.id];U===void 0&&(U={},n[V.id]=U);let z=O.isInstancedMesh===!0?O.id:0,k=U[z];k===void 0&&(k={},U[z]=k);let H=k[S.id];H===void 0&&(H={},k[S.id]=H);let K=H[L];return K===void 0&&(K=f(c()),H[L]=K),K}function f(O){let V=[],S=[],I=[];for(let L=0;L<t;L++)V[L]=0,S[L]=0,I[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:S,attributeDivisors:I,object:O,attributes:{},index:null}}function d(O,V,S,I){let L=r.attributes,U=V.attributes,z=0,k=S.getAttributes();for(let H in k)if(k[H].location>=0){let ce=L[H],de=U[H];if(de===void 0&&(H==="instanceMatrix"&&O.instanceMatrix&&(de=O.instanceMatrix),H==="instanceColor"&&O.instanceColor&&(de=O.instanceColor)),ce===void 0||ce.attribute!==de||de&&ce.data!==de.data)return!0;z++}return r.attributesNum!==z||r.index!==I}function m(O,V,S,I){let L={},U=V.attributes,z=0,k=S.getAttributes();for(let H in k)if(k[H].location>=0){let ce=U[H];ce===void 0&&(H==="instanceMatrix"&&O.instanceMatrix&&(ce=O.instanceMatrix),H==="instanceColor"&&O.instanceColor&&(ce=O.instanceColor));let de={};de.attribute=ce,ce&&ce.data&&(de.data=ce.data),L[H]=de,z++}r.attributes=L,r.attributesNum=z,r.index=I}function v(){let O=r.newAttributes;for(let V=0,S=O.length;V<S;V++)O[V]=0}function g(O){x(O,0)}function x(O,V){let S=r.newAttributes,I=r.enabledAttributes,L=r.attributeDivisors;S[O]=1,I[O]===0&&(i.enableVertexAttribArray(O),I[O]=1),L[O]!==V&&(i.vertexAttribDivisor(O,V),L[O]=V)}function y(){let O=r.newAttributes,V=r.enabledAttributes;for(let S=0,I=V.length;S<I;S++)V[S]!==O[S]&&(i.disableVertexAttribArray(S),V[S]=0)}function T(O,V,S,I,L,U,z){z===!0?i.vertexAttribIPointer(O,V,S,L,U):i.vertexAttribPointer(O,V,S,I,L,U)}function _(O,V,S,I){v();let L=I.attributes,U=S.getAttributes(),z=V.defaultAttributeValues;for(let k in U){let H=U[k];if(H.location>=0){let K=L[k];if(K===void 0&&(k==="instanceMatrix"&&O.instanceMatrix&&(K=O.instanceMatrix),k==="instanceColor"&&O.instanceColor&&(K=O.instanceColor)),K!==void 0){let ce=K.normalized,de=K.itemSize,Ie=e.get(K);if(Ie===void 0)continue;let Q=Ie.buffer,_e=Ie.type,Te=Ie.bytesPerElement,Be=_e===i.INT||_e===i.UNSIGNED_INT||K.gpuType===vl;if(K.isInterleavedBufferAttribute){let ve=K.data,we=ve.isInterleavedBuffer===!0?ve.stride:ve.itemSize,je=K.offset;if(ve.isInstancedInterleavedBuffer||ve.isInstancedBufferAttribute){for(let Ce=0;Ce<H.locationSize;Ce++)x(H.location+Ce,ve.meshPerAttribute);O.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let Ce=0;Ce<H.locationSize;Ce++)g(H.location+Ce);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let Ce=0;Ce<H.locationSize;Ce++)T(H.location+Ce,de/H.locationSize,_e,ce,we*Te,(je+de/H.locationSize*Ce)*Te,Be)}else{if(K.isInstancedBufferAttribute){for(let ve=0;ve<H.locationSize;ve++)x(H.location+ve,K.meshPerAttribute);O.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let ve=0;ve<H.locationSize;ve++)g(H.location+ve);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let ve=0;ve<H.locationSize;ve++)T(H.location+ve,de/H.locationSize,_e,ce,de*Te,de/H.locationSize*ve*Te,Be)}}else if(z!==void 0){let ce=z[k];if(ce!==void 0)switch(ce.length){case 2:i.vertexAttrib2fv(H.location,ce);break;case 3:i.vertexAttrib3fv(H.location,ce);break;case 4:i.vertexAttrib4fv(H.location,ce);break;default:i.vertexAttrib1fv(H.location,ce)}}}}y()}function A(){P();for(let O in n){let V=n[O];for(let S in V){let I=V[S];for(let L in I){let U=I[L];for(let z in U)u(U[z].object),delete U[z];delete I[L]}}delete n[O]}}function M(O){if(n[O.id]===void 0)return;let V=n[O.id];for(let S in V){let I=V[S];for(let L in I){let U=I[L];for(let z in U)u(U[z].object),delete U[z];delete I[L]}}delete n[O.id]}function p(O){for(let V in n){let S=n[V];for(let I in S){let L=S[I];if(L[O.id]===void 0)continue;let U=L[O.id];for(let z in U)u(U[z].object),delete U[z];delete L[O.id]}}}function b(O){for(let V in n){let S=n[V],I=O.isInstancedMesh===!0?O.id:0,L=S[I];if(L!==void 0){for(let U in L){let z=L[U];for(let k in z)u(z[k].object),delete z[k];delete L[U]}delete S[I],Object.keys(S).length===0&&delete n[V]}}}function P(){C(),o=!0,r!==s&&(r=s,l(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:C,dispose:A,releaseStatesOfGeometry:M,releaseStatesOfObject:b,releaseStatesOfProgram:p,initAttributes:v,enableAttribute:g,disableUnusedAttributes:y}}function V_(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function o(c,l,u){u!==0&&(i.drawArraysInstanced(n,c,l,u),t.update(l,n,u))}function a(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,u);let f=0;for(let d=0;d<u;d++)f+=l[d];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function W_(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let p=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(p){return!(p!==Mi&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(p){let b=p===Kn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(p!==ti&&p!==zn&&!b&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(p){if(p==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(tt("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&tt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&tt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:y,maxVaryings:T,maxFragmentUniforms:_,maxSamples:A,samples:M}}function X_(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Ii,a=new ht,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||s;return s=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let m=h.clippingPlanes,v=h.clipIntersection,g=h.clipShadows,x=i.get(h);if(!s||m===null||m.length===0||r&&!g)r?u(null):l();else{let y=r?0:n,T=y*4,_=x.clippingState||null;c.value=_,_=u(m,f,T,d);for(let A=0;A!==T;++A)_[A]=t[A];x.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,d,m){let v=h!==null?h.length:0,g=null;if(v!==0){if(g=c.value,m!==!0||g===null){let x=d+v*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<x)&&(g=new Float32Array(x));for(let T=0,_=d;T!==v;++T,_+=4)o.copy(h[T]).applyMatrix4(y,a),o.normal.toArray(g,_),g[_+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}var hm=256,q_=3,Y_=20,Pm=256,Lm=16,Z_=3,K_=new G,$_=new Oe,Ao=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new su(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=K_}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=c.autoClear,f=c.autoClearColor,d=c.autoClearDepth,m=c.autoClearStencil,v=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,v===null&&(e.background=c.getClearColor($_));let g=new xo(n,s,u);return g.position.copy(a),g.update(c,e),c.autoClear=h,c.autoClearColor=f,c.autoClearDepth=d,c.autoClearStencil=m,e.background=v,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(hm,ka(e))}_fromTexture(e,t){e.mapping===bs||e.mapping===Vs?this._setSize(e.image.length===0?hm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=ru(e,!1,!1),n=Math.log2(e)-q_;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ru(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=j_(),this._integrationMaterial=J_());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Lm);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Z_)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let c=a>0?Math.log2(t)+.5*Math.log2(6/(Pm*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Q_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function j_(){return Ro("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Pm}u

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
	`)}function J_(){return Ro("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Lm}},`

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
	`)}function Q_(){return Ro("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Y_}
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
	`)}function ey(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===Ia||d===Pa)if(e.has(f)){let m=e.get(f).texture;return a(m,f.mapping)}else{let m=f.image;if(m&&m.height>0){let v=new Wa(m.height);return v.fromEquirectangularTexture(i,f),e.set(f,v),f.addEventListener("dispose",l),a(v.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,m=d===Ia||d===Pa,v=d===bs||d===Vs;if(m||v){let g=t.get(f),x=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==x)return n===null&&(n=new Ao(i)),g=m?n.fromEquirectangular(f,g):n.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),g.texture;if(g!==void 0)return g.texture;{let y=f.image;return m&&y&&y.height>0||v&&y&&c(y)?(n===null&&(n=new Ao(i)),g=m?n.fromEquirectangular(f):n.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),f.addEventListener("dispose",u),g.texture):null}}}return f}function a(f,d){return d===Ia?f.mapping=bs:d===Pa&&(f.mapping=Vs),f}function c(f){let d=0,m=6;for(let v=0;v<m;v++)f[v]!==void 0&&d++;return d===m}function l(f){let d=f.target;d.removeEventListener("dispose",l);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function u(f){let d=f.target;d.removeEventListener("dispose",u);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function ty(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&xi("WebGLRenderer: "+n+" extension not supported."),s}}}function ny(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function a(m){c(m.target)}function c(m){m.index!==null&&e.remove(m.index);for(let g in m.attributes)e.remove(m.attributes[g]);m.removeEventListener("dispose",a),delete s[m.id],o.unregister(m);let v=r.get(m);v&&(e.remove(v),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function l(m,v){return s[v.id]!==void 0||(v.addEventListener("dispose",a),s[v.id]=new WeakRef(v),o.register(v,v.id,v),t.memory.geometries++),v}function u(m){let v=m.attributes;for(let g in v)e.update(v[g],i.ARRAY_BUFFER)}function h(m){let v=m.index,g=m.attributes.position,x=0;if(g===void 0)return;let y=v!==null?v.count:g.count-1,T=g.count>=65535?lr:cr,_=new T(Math.ceil(y/3)*6,1),A=_.array;if(v!==null){let p=v.array;x=v.version;for(let b=0,P=0;b<y;b+=3){let C=p[b+0],O=p[b+1],V=p[b+2];A[P++]=C,A[P++]=O,A[P++]=O,A[P++]=V,A[P++]=V,A[P++]=C}}else{x=g.version;for(let p=0,b=0;p<y;p+=3){let P=p+0,C=p+1,O=p+2;A[b++]=P,A[b++]=C,A[b++]=C,A[b++]=O,A[b++]=O,A[b++]=P}}_.version=x;let M=r.get(m);M&&e.remove(M),r.set(m,_)}function f(m){let v=r.get(m);if(v){let g=m.index;g!==null&&v.version<g.version&&h(m)}else h(m);return r.get(m)}function d(){for(let m in s){let v=s[m].deref();v!==void 0&&c(v)}}return{get:l,update:u,getWireframeAttribute:f,dispose:d}}function iy(i,e,t){let n;function s(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function c(h,f){i.drawElements(n,f,r,h*o),t.update(f,n,1)}function l(h,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,h*o,d),t.update(f,n,d))}function u(h,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,h,0,d);let v=0;for(let g=0;g<d;g++)v+=f[g];t.update(v,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function sy(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:rt("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function ry(i,e,t){let n=new WeakMap,s=new yt;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==h){let P=function(){p.dispose(),n.delete(a),a.removeEventListener("dispose",P)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],T=0;d===!0&&(T=1),m===!0&&(T=2),v===!0&&(T=3);let _=a.attributes.position.count*T,A=1;_>e.maxTextureSize&&(A=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let M=new Float32Array(_*A*4*h),p=new ra(M,_,A,h);p.type=zn,p.needsUpdate=!0;let b=T*4;for(let C=0;C<h;C++){let O=g[C],V=x[C],S=y[C],I=_*A*4*C;for(let L=0;L<O.count;L++){let U=L*b;d===!0&&(s.fromBufferAttribute(O,L),M[I+U+0]=s.x,M[I+U+1]=s.y,M[I+U+2]=s.z,M[I+U+3]=0),m===!0&&(s.fromBufferAttribute(V,L),M[I+U+4]=s.x,M[I+U+5]=s.y,M[I+U+6]=s.z,M[I+U+7]=0),v===!0&&(s.fromBufferAttribute(S,L),M[I+U+8]=s.x,M[I+U+9]=s.y,M[I+U+10]=s.z,M[I+U+11]=S.itemSize===4?s.w:1)}}f={count:h,texture:p,size:new xe(_,A)},n.set(a,f),a.addEventListener("dispose",P)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let v=0;v<l.length;v++)d+=l[v];let m=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function oy(i,e,t,n,s){let r=new WeakMap;function o(l){let u=s.render.frame,h=l.geometry,f=e.get(l,h);if(r.get(f)!==u&&(e.update(f),r.set(f,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==u&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return f}function a(){r=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var ay={[Th]:"LINEAR_TONE_MAPPING",[wh]:"REINHARD_TONE_MAPPING",[Ah]:"CINEON_TONE_MAPPING",[Rh]:"ACES_FILMIC_TONE_MAPPING",[Ih]:"AGX_TONE_MAPPING",[Ph]:"NEUTRAL_TONE_MAPPING",[Ch]:"CUSTOM_TONE_MAPPING"};function cy(i,e,t,n,s,r){let o=new Tn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,u=new gt;u.setAttribute("position",new nt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new nt([0,2,0,0,2,0],2));let h=new sl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new St(u,h),d=new ys(-1,1,1,-1,0,1),m=null,v=null,g=!1,x,y=null,T=[],_=!1,A=performance.now();this.setSize=function(M,p){o.setSize(M,p),a!==null&&a.setSize(M,p),c!==null&&c.setSize(M,p);for(let b=0;b<T.length;b++){let P=T[b];P.setSize&&P.setSize(M,p)}},this.setEffects=function(M){T=M,_=T.length>0&&T[0].isRenderPass===!0;let p=o.width,b=o.height;T.length>0&&a===null&&(a=new Tn(p,b,{type:Kn,depthBuffer:!1,stencilBuffer:!1}),c=new Tn(p,b,{type:Kn,depthBuffer:!1,stencilBuffer:!1}));let P=s===!0&&T.some(C=>C.needsDepthTexture===!0);P!==(o.depthTexture!==null)&&(P===!0&&l===null&&(l=new fs(p,b),r===!0&&(l.format=qi,l.type=br)),o.dispose(),o.depthTexture=P?l:null,o.resolveDepthBuffer=P,o.storeMultisampledDepthBuffer=P);for(let C=0;C<T.length;C++){let O=T[C];O.setSize&&O.setSize(p,b),P&&O.needsDepthTexture===!0&&O.setDepthTexture&&O.setDepthTexture(l)}},this.begin=function(M,p){if(g||M.toneMapping===yi&&T.length===0)return!1;if(y=p,p!==null){let b=p.width,P=p.height;(o.width!==b||o.height!==P)&&this.setSize(b,P)}return _===!1&&M.setRenderTarget(o),x=M.toneMapping,M.toneMapping=yi,!0},this.hasRenderPass=function(){return _},this.end=function(M){M.toneMapping=x,g=!0;let p=performance.now(),b=(p-A)/1e3;A=p;let P=o,C=a;for(let O=0;O<T.length;O++){let V=T[O];V.enabled!==!1&&(V.render(M,C,P,b),V.needsSwap!==!1&&(P=C,C=C===a?c:a))}if(m!==M.outputColorSpace||v!==M.toneMapping){m=M.outputColorSpace,v=M.toneMapping,h.defines={},bt.getTransfer(m)===Ft&&(h.defines.SRGB_TRANSFER="");let O=ay[v];O&&(h.defines[O]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=P.texture,M.setRenderTarget(y),M.render(f,d),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}var Nm=new pn,Dm=new fs(1,1),Fm=new fa(1),Um=new ra,Om=new so,Bm=new ha,fm=[],dm=[],pm=new Float32Array(16),mm=new Float32Array(9),gm=new Float32Array(4);function Co(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=fm[s];if(r===void 0&&(r=new Float32Array(s),fm[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function xn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function vn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function au(i,e){let t=dm[e];t===void 0&&(t=new Int32Array(e),dm[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function ly(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function uy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xn(t,e))return;i.uniform2fv(this.addr,e),vn(t,e)}}function hy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(xn(t,e))return;i.uniform3fv(this.addr,e),vn(t,e)}}function fy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xn(t,e))return;i.uniform4fv(this.addr,e),vn(t,e)}}function dy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(xn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),vn(t,e)}else{if(xn(t,n))return;gm.set(n),i.uniformMatrix2fv(this.addr,!1,gm),vn(t,n)}}function py(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(xn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),vn(t,e)}else{if(xn(t,n))return;mm.set(n),i.uniformMatrix3fv(this.addr,!1,mm),vn(t,n)}}function my(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(xn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),vn(t,e)}else{if(xn(t,n))return;pm.set(n),i.uniformMatrix4fv(this.addr,!1,pm),vn(t,n)}}function gy(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function xy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xn(t,e))return;i.uniform2iv(this.addr,e),vn(t,e)}}function vy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xn(t,e))return;i.uniform3iv(this.addr,e),vn(t,e)}}function _y(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xn(t,e))return;i.uniform4iv(this.addr,e),vn(t,e)}}function yy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function My(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xn(t,e))return;i.uniform2uiv(this.addr,e),vn(t,e)}}function by(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xn(t,e))return;i.uniform3uiv(this.addr,e),vn(t,e)}}function Sy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xn(t,e))return;i.uniform4uiv(this.addr,e),vn(t,e)}}function cu(i){return i.version===0&&(i.compareFunction=Gh,i.needsUpdate=!0),i}function Ey(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=cu(Dm):r=Nm,t.setTexture2D(e||r,s)}function Ty(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Om,s)}function wy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=cu(Fm):r=Bm,t.setTextureCube(e||r,s)}function Ay(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Um,s)}function Ry(i){switch(i){case 5126:return ly;case 35664:return uy;case 35665:return hy;case 35666:return fy;case 35674:return dy;case 35675:return py;case 35676:return my;case 5124:case 35670:return gy;case 35667:case 35671:return xy;case 35668:case 35672:return vy;case 35669:case 35673:return _y;case 5125:return yy;case 36294:return My;case 36295:return by;case 36296:return Sy;case 35678:case 36198:case 36298:case 36306:case 35682:return Ey;case 35679:case 36299:case 36307:return Ty;case 35680:case 36300:case 36308:case 36293:return wy;case 36289:case 36303:case 36311:case 36292:return Ay}}function Cy(i,e){i.uniform1fv(this.addr,e)}function Iy(i,e){let t=Co(e,this.size,2);i.uniform2fv(this.addr,t)}function Py(i,e){let t=Co(e,this.size,3);i.uniform3fv(this.addr,t)}function Ly(i,e){let t=Co(e,this.size,4);i.uniform4fv(this.addr,t)}function Ny(i,e){let t=Co(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Dy(i,e){let t=Co(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Fy(i,e){let t=Co(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Uy(i,e){i.uniform1iv(this.addr,e)}function Oy(i,e){i.uniform2iv(this.addr,e)}function By(i,e){i.uniform3iv(this.addr,e)}function zy(i,e){i.uniform4iv(this.addr,e)}function Hy(i,e){i.uniform1uiv(this.addr,e)}function ky(i,e){i.uniform2uiv(this.addr,e)}function Gy(i,e){i.uniform3uiv(this.addr,e)}function Vy(i,e){i.uniform4uiv(this.addr,e)}function Wy(i,e,t){let n=this.cache,s=e.length,r=au(t,s);xn(n,r)||(i.uniform1iv(this.addr,r),vn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=cu(Dm):o=Nm;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function Xy(i,e,t){let n=this.cache,s=e.length,r=au(t,s);xn(n,r)||(i.uniform1iv(this.addr,r),vn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Om,r[o])}function qy(i,e,t){let n=this.cache,s=e.length,r=au(t,s);xn(n,r)||(i.uniform1iv(this.addr,r),vn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=cu(Fm):o=Bm;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function Yy(i,e,t){let n=this.cache,s=e.length,r=au(t,s);xn(n,r)||(i.uniform1iv(this.addr,r),vn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Um,r[o])}function Zy(i){switch(i){case 5126:return Cy;case 35664:return Iy;case 35665:return Py;case 35666:return Ly;case 35674:return Ny;case 35675:return Dy;case 35676:return Fy;case 5124:case 35670:return Uy;case 35667:case 35671:return Oy;case 35668:case 35672:return By;case 35669:case 35673:return zy;case 5125:return Hy;case 36294:return ky;case 36295:return Gy;case 36296:return Vy;case 35678:case 36198:case 36298:case 36306:case 35682:return Wy;case 35679:case 36299:case 36307:return Xy;case 35680:case 36300:case 36308:case 36293:return qy;case 36289:case 36303:case 36311:case 36292:return Yy}}var cf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ry(t.type)}},lf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Zy(t.type)}},uf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},rf=/(\w+)(\])?(\[|\.)?/g;function xm(i,e){i.seq.push(e),i.map[e.id]=e}function Ky(i,e,t){let n=i.name,s=n.length;for(rf.lastIndex=0;;){let r=rf.exec(n),o=rf.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){xm(t,l===void 0?new cf(a,i,e):new lf(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new uf(a),xm(t,h)),t=h}}}var wo=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),c=e.getUniformLocation(t,a.name);Ky(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function vm(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var $y=37297,jy=0;function Jy(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var _m=new ht;function Qy(i){bt._getMatrix(_m,bt.workingColorSpace,i);let e=`mat3( ${_m.elements.map(t=>t.toFixed(4))} )`;switch(bt.getTransfer(i)){case ia:return[e,"LinearTransferOETF"];case Ft:return[e,"sRGBTransferOETF"];default:return tt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function ym(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Jy(i.getShaderSource(e),a)}else return r}function e1(i,e){let t=Qy(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var t1={[Th]:"Linear",[wh]:"Reinhard",[Ah]:"Cineon",[Rh]:"ACESFilmic",[Ih]:"AgX",[Ph]:"Neutral",[Ch]:"Custom"};function n1(i,e){let t=t1[e];return t===void 0?(tt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var iu=new G;function i1(){bt.getLuminanceCoefficients(iu);let i=iu.x.toFixed(4),e=iu.y.toFixed(4),t=iu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function s1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Va).join(`
`)}function r1(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function o1(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Va(i){return i!==""}function Mm(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function bm(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var a1=/^[ \t]*#include +<([\w\d./]+)>/gm;function hf(i){return i.replace(a1,c1)}function c1(i,e){let t=xt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return hf(t)}var l1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Sm(i){return i.replace(l1,u1)}function u1(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Em(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var h1={[vr]:"SHADOWMAP_TYPE_PCF",[vo]:"SHADOWMAP_TYPE_VSM"};function f1(i){return h1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var d1={[Vs]:"ENVMAP_MODE_REFRACTION"};function p1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":d1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var m1={[gl]:"ENVMAP_BLENDING_MULTIPLY",[Op]:"ENVMAP_BLENDING_MIX",[Bp]:"ENVMAP_BLENDING_ADD"};function g1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":m1[i.combine]||"ENVMAP_BLENDING_NONE"}function x1(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=f1(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=p1(t),h=g1(t),f=s1(t),d=r1(r),m=s.createProgram(),v,g,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Va).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Va).join(`
`),g.length>0&&(g+=`
`)):(v=[Em(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Va).join(`
`),g=[Em(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==yi?"#define TONE_MAPPING":"",t.toneMapping!==yi?xt.tonemapping_pars_fragment:"",t.toneMapping!==yi?n1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",xt.colorspace_pars_fragment,e1("linearToOutputTexel",t.outputColorSpace),i1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Va).join(`
`)),o=hf(o),o=Mm(o,t),o=bm(o,t),a=hf(a),a=Mm(a,t),a=bm(a,t),o=Sm(o),a=Sm(a),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",t.glslVersion===Wh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Wh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let y=x+v+o,T=x+g+a,_=vm(s,s.VERTEX_SHADER,y),A=vm(s,s.FRAGMENT_SHADER,T);s.attachShader(m,_),s.attachShader(m,A),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function M(C){if(i.debug.checkShaderErrors){let O=s.getProgramInfoLog(m)||"",V=s.getShaderInfoLog(_)||"",S=s.getShaderInfoLog(A)||"",I=O.trim(),L=V.trim(),U=S.trim(),z=!0,k=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,_,A);else{let H=ym(s,_,"vertex"),K=ym(s,A,"fragment");rt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+I+`
`+H+`
`+K)}else I!==""?tt("WebGLProgram: Program Info Log:",I):(L===""||U==="")&&(k=!1);k&&(C.diagnostics={runnable:z,programLog:I,vertexShader:{log:L,prefix:v},fragmentShader:{log:U,prefix:g}})}s.deleteShader(_),s.deleteShader(A),p=new wo(s,m),b=o1(s,m)}let p;this.getUniforms=function(){return p===void 0&&M(this),p};let b;this.getAttributes=function(){return b===void 0&&M(this),b};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(m,$y)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=jy++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=_,this.fragmentShader=A,this}var v1=0,ff=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new df(e),t.set(e,n)),n}},df=class{constructor(e){this.id=v1++,this.code=e,this.usedTimes=0}};function _1(i){return i===Ws||i===Oa||i===Ba}function y1(i,e,t,n,s,r){let o=new oa,a=new ff,c=new Set,l=[],u=new Map,h=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(p){return c.add(p),p===0?"uv":`uv${p}`}function m(p,b,P,C,O,V){let S=C.fog,I=O.geometry,L=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?C.environment:null,U=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,z=e.get(p.envMap||L,U),k=f[p.type],H=n.precision;p.precision!==null&&(H=n.getMaxPrecision(p.precision),H!==p.precision&&tt("WebGLProgram.getParameters:",p.precision,"not supported, using",H,"instead."));let K=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,ce=K!==void 0?K.length:0,de=0;I.morphAttributes.position!==void 0&&(de=1),I.morphAttributes.normal!==void 0&&(de=2),I.morphAttributes.color!==void 0&&(de=3);let Ie,Q,_e,Te;if(k){let me=Zi[k];Ie=me.vertexShader,Q=me.fragmentShader}else{Ie=p.vertexShader,Q=p.fragmentShader;let me=a.getVertexShaderStage(p),qe=a.getFragmentShaderStage(p);a.update(p,me,qe),_e=me.id,Te=qe.id}let Be=i.getRenderTarget(),ve=i.state.buffers.depth.getReversed(),we=O.isInstancedMesh===!0,je=O.isBatchedMesh===!0,Ce=!!p.map,Ze=!!p.matcap,Je=!!z,le=Je&&z.isPMREMTexture===!0,be=!!p.aoMap,Ae=!!p.lightMap,Ge=!!p.bumpMap&&p.wireframe===!1,Ne=!!p.normalMap,at=!!p.displacementMap,Qe=!!p.emissiveMap,dt=!!p.metalnessMap,vt=!!p.roughnessMap,$=p.anisotropy>0,B=p.clearcoat>0,ze=p.diffuseRoughness>0,Re=p.dispersion>0,Ve=p.retroreflectivity>0,he=p.iridescence>0,pt=p.sheen>0,We=p.transmission>0,Ye=$&&!!p.anisotropyMap,N=B&&!!p.clearcoatMap,w=B&&!!p.clearcoatNormalMap,Y=B&&!!p.clearcoatRoughnessMap,pe=ze&&!!p.diffuseRoughnessMap,re=he&&!!p.iridescenceMap,Se=he&&!!p.iridescenceThicknessMap,Pe=pt&&!!p.sheenColorMap,ae=pt&&!!p.sheenRoughnessMap,ue=!!p.specularMap,Le=!!p.specularColorMap,te=!!p.specularIntensityMap,F=We&&!!p.transmissionMap,Z=We&&!!p.thicknessMap,ne=!!p.gradientMap,se=!!p.alphaMap,ie=p.alphaTest>0,fe=!!p.alphaHash,X=!!p.extensions,q=yi;p.toneMapped&&(Be===null||Be.isXRRenderTarget===!0)&&(q=i.toneMapping);let oe=le?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,ge={shaderID:k,shaderType:p.type,shaderName:p.name,vertexShader:Ie,fragmentShader:Q,defines:p.defines,customVertexShaderID:_e,customFragmentShaderID:Te,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:H,batching:je,batchingColor:je&&O._colorsTexture!==null,instancing:we,instancingColor:we&&O.instanceColor!==null,instancingMorph:we&&O.morphTexture!==null,outputColorSpace:Be===null?i.outputColorSpace:Be.isXRRenderTarget===!0?Be.texture.colorSpace:bt.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:Ce,matcap:Ze,envMap:Je,envMapMode:Je&&z.mapping,envMapPMREM:le,envMapMaxLod:le?oe.length-1:null,envMapSize:le?oe[0].width:null,aoMap:be,lightMap:Ae,bumpMap:Ge,normalMap:Ne,displacementMap:at,emissiveMap:Qe,normalMapObjectSpace:Ne&&p.normalMapType===Gp,normalMapTangentSpace:Ne&&p.normalMapType===Ha,packedNormalMap:Ne&&p.normalMapType===Ha&&_1(p.normalMap.format),metalnessMap:dt,roughnessMap:vt,anisotropy:$,anisotropyMap:Ye,clearcoat:B,clearcoatMap:N,clearcoatNormalMap:w,clearcoatRoughnessMap:Y,diffuseRoughness:ze,diffuseRoughnessMap:pe,dispersion:Re,retroreflection:Ve,iridescence:he,iridescenceMap:re,iridescenceThicknessMap:Se,sheen:pt,sheenColorMap:Pe,sheenRoughnessMap:ae,specularMap:ue,specularColorMap:Le,specularIntensityMap:te,transmission:We,transmissionMap:F,thicknessMap:Z,gradientMap:ne,opaque:p.transparent===!1&&p.blending===_o&&p.alphaToCoverage===!1,alphaMap:se,alphaTest:ie,alphaHash:fe,combine:p.combine,mapUv:Ce&&d(p.map.channel),aoMapUv:be&&d(p.aoMap.channel),lightMapUv:Ae&&d(p.lightMap.channel),bumpMapUv:Ge&&d(p.bumpMap.channel),normalMapUv:Ne&&d(p.normalMap.channel),displacementMapUv:at&&d(p.displacementMap.channel),emissiveMapUv:Qe&&d(p.emissiveMap.channel),metalnessMapUv:dt&&d(p.metalnessMap.channel),roughnessMapUv:vt&&d(p.roughnessMap.channel),anisotropyMapUv:Ye&&d(p.anisotropyMap.channel),clearcoatMapUv:N&&d(p.clearcoatMap.channel),clearcoatNormalMapUv:w&&d(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&d(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:pe&&d(p.diffuseRoughnessMap.channel),iridescenceMapUv:re&&d(p.iridescenceMap.channel),iridescenceThicknessMapUv:Se&&d(p.iridescenceThicknessMap.channel),sheenColorMapUv:Pe&&d(p.sheenColorMap.channel),sheenRoughnessMapUv:ae&&d(p.sheenRoughnessMap.channel),specularMapUv:ue&&d(p.specularMap.channel),specularColorMapUv:Le&&d(p.specularColorMap.channel),specularIntensityMapUv:te&&d(p.specularIntensityMap.channel),transmissionMapUv:F&&d(p.transmissionMap.channel),thicknessMapUv:Z&&d(p.thicknessMap.channel),alphaMapUv:se&&d(p.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(Ne||$),vertexNormals:!!I.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!I.attributes.uv&&(Ce||se),fog:!!S,useFog:p.fog===!0,fogExp2:!!S&&S.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||I.attributes.normal===void 0&&Ne===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ve,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:ce,morphTextureStride:de,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:V.filter(me=>me.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:q,decodeVideoTexture:Ce&&p.map.isVideoTexture===!0&&bt.getTransfer(p.map.colorSpace)===Ft,decodeVideoTextureEmissive:Qe&&p.emissiveMap.isVideoTexture===!0&&bt.getTransfer(p.emissiveMap.colorSpace)===Ft,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===Ot,flipSided:p.side===An,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:X&&p.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(X&&p.extensions.multiDraw===!0||je)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return ge.vertexUv1s=c.has(1),ge.vertexUv2s=c.has(2),ge.vertexUv3s=c.has(3),c.clear(),ge}function v(p){let b=[];if(p.shaderID?b.push(p.shaderID):(b.push(p.customVertexShaderID),b.push(p.customFragmentShaderID)),p.defines!==void 0)for(let P in p.defines)b.push(P),b.push(p.defines[P]);return p.isRawShaderMaterial===!1&&(g(b,p),x(b,p)),b.push(p.customProgramCacheKey),b.join()}function g(p,b){p.push(b.precision),p.push(b.outputColorSpace),p.push(b.envMapMode),p.push(b.envMapPMREM),p.push(b.envMapMaxLod),p.push(b.envMapSize),p.push(b.mapUv),p.push(b.alphaMapUv),p.push(b.lightMapUv),p.push(b.aoMapUv),p.push(b.bumpMapUv),p.push(b.normalMapUv),p.push(b.displacementMapUv),p.push(b.emissiveMapUv),p.push(b.metalnessMapUv),p.push(b.roughnessMapUv),p.push(b.anisotropyMapUv),p.push(b.clearcoatMapUv),p.push(b.clearcoatNormalMapUv),p.push(b.clearcoatRoughnessMapUv),p.push(b.diffuseRoughnessMapUv),p.push(b.iridescenceMapUv),p.push(b.iridescenceThicknessMapUv),p.push(b.sheenColorMapUv),p.push(b.sheenRoughnessMapUv),p.push(b.specularMapUv),p.push(b.specularColorMapUv),p.push(b.specularIntensityMapUv),p.push(b.transmissionMapUv),p.push(b.thicknessMapUv),p.push(b.combine),p.push(b.fogExp2),p.push(b.sizeAttenuation),p.push(b.morphTargetsCount),p.push(b.numSunLights),p.push(b.numDirLights),p.push(b.numPointLights),p.push(b.numSpotLights),p.push(b.numSpotLightMaps),p.push(b.numHemiLights),p.push(b.numRectAreaLights),p.push(b.numSunLightShadows),p.push(b.numDirLightShadows),p.push(b.numPointLightShadows),p.push(b.numSpotLightShadows),p.push(b.numSpotLightShadowsWithMaps),p.push(b.numLightProbeGrids),p.push(b.shadowMapType),p.push(b.toneMapping),p.push(b.numClippingPlanes),p.push(b.numClipIntersection),p.push(b.depthPacking)}function x(p,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),p.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),p.push(o.mask)}function y(p){let b=f[p.type],P;if(b){let C=Zi[b];P=rm.clone(C.uniforms)}else P=p.uniforms;return P}function T(p,b){let P=u.get(b);return P!==void 0?++P.usedTimes:(P=new x1(i,b,p,s),l.push(P),u.set(b,P)),P}function _(p){if(--p.usedTimes===0){let b=l.indexOf(p);l[b]=l[l.length-1],l.pop(),u.delete(p.cacheKey),p.destroy()}}function A(p){a.remove(p)}function M(){a.dispose()}return{getParameters:m,getProgramCacheKey:v,getUniforms:y,acquireProgram:T,releaseProgram:_,releaseShaderCache:A,programs:l,dispose:M}}function M1(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function b1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Tm(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function wm(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,m,v,g,x){let y=i[e];return y===void 0?(y={id:f.id,object:f,geometry:d,material:m,materialVariant:o(f),groupOrder:v,renderOrder:f.renderOrder,z:g,group:x},i[e]=y):(y.id=f.id,y.object=f,y.geometry=d,y.material=m,y.materialVariant=o(f),y.groupOrder=v,y.renderOrder=f.renderOrder,y.z=g,y.group=x),e++,y}function c(f,d,m,v,g,x,y){y.reversedDepth===!0&&(g=-g);let T=a(f,d,m,v,g,x);m.transmission>0?n.push(T):m.transparent===!0?s.push(T):t.push(T)}function l(f,d,m,v,g,x){let y=a(f,d,m,v,g,x);m.transmission>0?n.unshift(y):m.transparent===!0?s.unshift(y):t.unshift(y)}function u(f,d){t.length>1&&t.sort(f||b1),n.length>1&&n.sort(d||Tm),s.length>1&&s.sort(d||Tm)}function h(){for(let f=e,d=i.length;f<d;f++){let m=i[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:h,sort:u}}function S1(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new wm,i.set(n,[o])):s>=r.length?(o=new wm,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function E1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new G,color:new Oe};break;case"SpotLight":t={position:new G,direction:new G,color:new Oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new G,color:new Oe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new G,skyColor:new Oe,groundColor:new Oe};break;case"RectAreaLight":t={color:new Oe,position:new G,halfWidth:new G,halfHeight:new G};break}return i[e.id]=t,t}}}function T1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var w1=0;function A1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function R1(i){let e=new E1,t=T1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new G,r=new ot,o=new ot;function a(l){let u=0,h=0,f=0,d=0,m=0,v=0,g=0,x=0,y=0,T=0,_=0,A=0,M=0,p=0,b=0,P=0;l.sort(A1);for(let O=0,V=l.length;O<V;O++){let S=l[O],I=S.color,L=S.intensity,U=S.distance,z=null;if(S.shadow&&S.shadow.map&&(S.shadow.map.texture.format===Ws?z=S.shadow.map.texture:z=S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)u+=I.r*L,h+=I.g*L,f+=I.b*L;else if(S.isSunLight){let k=e.get(S);if(k.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let H=S.shadow,K=t.get(S);K.shadowIntensity=H.intensity,K.shadowBias=H.bias,K.shadowNormalBias=H.normalBias,K.shadowRadius=H.radius,K.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),n.sunShadow[m]=K,n.sunShadowMap[m]=z;let ce=H.getViewportCount();for(let de=0;de<ce;de++)n.sunShadowMatrix[v+de]=H.getMatrix(de),n.sunShadowCascade[v+de]=H._cascadeData[de];v+=ce,m++}n.sun[d]=k,d++}else if(S.isDirectionalLight){let k=e.get(S);if(k.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let H=S.shadow,K=t.get(S);K.shadowIntensity=H.intensity,K.shadowBias=H.bias,K.shadowNormalBias=H.normalBias,K.shadowRadius=H.radius,K.shadowMapSize=H.mapSize,n.directionalShadow[g]=K,n.directionalShadowMap[g]=z,n.directionalShadowMatrix[g]=S.shadow.matrix,A++}n.directional[g]=k,g++}else if(S.isSpotLight){let k=e.get(S);k.position.setFromMatrixPosition(S.matrixWorld),k.color.copy(I).multiplyScalar(L),k.distance=U,k.coneCos=Math.cos(S.angle),k.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),k.decay=S.decay,n.spot[y]=k;let H=S.shadow;if(S.map&&(n.spotLightMap[b]=S.map,b++,H.updateMatrices(S),S.castShadow&&P++),n.spotLightMatrix[y]=H.matrix,S.castShadow){let K=t.get(S);K.shadowIntensity=H.intensity,K.shadowBias=H.bias,K.shadowNormalBias=H.normalBias,K.shadowRadius=H.radius,K.shadowMapSize=H.mapSize,n.spotShadow[y]=K,n.spotShadowMap[y]=z,p++}y++}else if(S.isRectAreaLight){let k=e.get(S);k.color.copy(I).multiplyScalar(L),k.halfWidth.set(S.width*.5,0,0),k.halfHeight.set(0,S.height*.5,0),n.rectArea[T]=k,T++}else if(S.isPointLight){let k=e.get(S);if(k.color.copy(S.color).multiplyScalar(S.intensity),k.distance=S.distance,k.decay=S.decay,S.castShadow){let H=S.shadow,K=t.get(S);K.shadowIntensity=H.intensity,K.shadowBias=H.bias,K.shadowNormalBias=H.normalBias,K.shadowRadius=H.radius,K.shadowMapSize=H.mapSize,K.shadowCameraNear=H.camera.near,K.shadowCameraFar=H.camera.far,n.pointShadow[x]=K,n.pointShadowMap[x]=z,n.pointShadowMatrix[x]=S.shadow.matrix,M++}n.point[x]=k,x++}else if(S.isHemisphereLight){let k=e.get(S);k.skyColor.copy(S.color).multiplyScalar(L),k.groundColor.copy(S.groundColor).multiplyScalar(L),n.hemi[_]=k,_++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=He.LTC_FLOAT_1,n.rectAreaLTC2=He.LTC_FLOAT_2):(n.rectAreaLTC1=He.LTC_HALF_1,n.rectAreaLTC2=He.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let C=n.hash;(C.sunLength!==d||C.directionalLength!==g||C.pointLength!==x||C.spotLength!==y||C.rectAreaLength!==T||C.hemiLength!==_||C.numSunShadows!==m||C.numDirectionalShadows!==A||C.numPointShadows!==M||C.numSpotShadows!==p||C.numSpotMaps!==b)&&(n.sun.length=d,n.directional.length=g,n.spot.length=y,n.rectArea.length=T,n.point.length=x,n.hemi.length=_,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=p,n.spotShadowMap.length=p,n.spotLightMatrix.length=p+b-P,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=P,C.sunLength=d,C.directionalLength=g,C.pointLength=x,C.spotLength=y,C.rectAreaLength=T,C.hemiLength=_,C.numSunShadows=m,C.numDirectionalShadows=A,C.numPointShadows=M,C.numSpotShadows=p,C.numSpotMaps=b,n.version=w1++)}function c(l,u){let h=0,f=0,d=0,m=0,v=0,g=0,x=u.matrixWorldInverse;for(let y=0,T=l.length;y<T;y++){let _=l[y];if(_.isSunLight){let A=n.sun[h];A.direction.setFromMatrixPosition(_.matrixWorld),A.direction.transformDirection(x),h++}else if(_.isDirectionalLight){let A=n.directional[f];A.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(x),f++}else if(_.isSpotLight){let A=n.spot[m];A.position.setFromMatrixPosition(_.matrixWorld),A.position.applyMatrix4(x),A.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(x),m++}else if(_.isRectAreaLight){let A=n.rectArea[v];A.position.setFromMatrixPosition(_.matrixWorld),A.position.applyMatrix4(x),o.identity(),r.copy(_.matrixWorld),r.premultiply(x),o.extractRotation(r),A.halfWidth.set(_.width*.5,0,0),A.halfHeight.set(0,_.height*.5,0),A.halfWidth.applyMatrix4(o),A.halfHeight.applyMatrix4(o),v++}else if(_.isPointLight){let A=n.point[d];A.position.setFromMatrixPosition(_.matrixWorld),A.position.applyMatrix4(x),d++}else if(_.isHemisphereLight){let A=n.hemi[g];A.direction.setFromMatrixPosition(_.matrixWorld),A.direction.transformDirection(x),g++}}}return{setup:a,setupView:c,state:n}}function Am(i){let e=new R1(i),t=[],n=[],s=[];function r(h){u.camera=h,t.length=0,n.length=0,s.length=0}function o(h){h.isLightProbeGrid?s.push(h):t.push(h)}function a(h){n.push(h)}function c(){e.setup(t),s.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function l(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function C1(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Am(i),e.set(s,[a])):r>=o.length?(a=new Am(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var I1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,P1=`uniform sampler2D shadow_pass;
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
}`,L1=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],N1=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],Rm=new ot,Ga=new G,of=new G;function D1(i,e,t){let n=new Bs,s=new xe,r=new xe,o=new yt,a=new rl,c=new ol,l={},u=t.maxTextureSize,h={[Wi]:An,[An]:Wi,[Ot]:Ot},f=new $t({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xe},radius:{value:4}},vertexShader:I1,fragmentShader:P1}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new gt;m.setAttribute("position",new Wt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new St(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=vr;let x=this.type;this.render=function(M,p,b){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;this.type===yp&&(tt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=vr);let P=i.getRenderTarget(),C=i.getActiveCubeFace(),O=i.getActiveMipmapLevel(),V=i.state;V.setBlending(_r),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let S=x!==this.type;S&&p.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(L=>L.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,L=M.length;I<L;I++){let U=M[I],z=U.shadow;if(z===void 0){tt("WebGLShadowMap:",U,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let k=z.getFrameExtents();s.multiply(k),r.copy(z.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/k.x),s.x=r.x*k.x,z.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/k.y),s.y=r.y*k.y,z.mapSize.y=r.y));let H=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=H,z.map===null||S===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===vo){if(U.isPointLight){tt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new Tn(s.x,s.y,{format:Ws,type:Kn,minFilter:on,magFilter:on,generateMipmaps:!1}),z.map.texture.name=U.name+".shadowMap",z.map.depthTexture=new fs(s.x,s.y,zn),z.map.depthTexture.name=U.name+".shadowMapDepth",z.map.depthTexture.format=Hi,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Xt,z.map.depthTexture.magFilter=Xt}else U.isPointLight?(z.map=new Wa(s.x),z.map.depthTexture=new fa(s.x,Li)):(z.map=new Tn(s.x,s.y),z.map.depthTexture=new fs(s.x,s.y,Li)),z.map.depthTexture.name=U.name+".shadowMap",z.map.depthTexture.format=Hi,this.type===vr?(z.map.depthTexture.compareFunction=H?kh:Hh,z.map.depthTexture.minFilter=on,z.map.depthTexture.magFilter=on):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Xt,z.map.depthTexture.magFilter=Xt);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let K=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();U.isPointLight!==!0&&z.updateMatrices(U,b);let ce=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:b.layers;for(let de=0;de<K;de++){let Ie=z.getCamera(de);if(U.isPointLight){let Q=z.camera,_e=z.matrix,Te=U.distance||Q.far;Te!==Q.far&&(Q.far=Te,Q.updateProjectionMatrix()),Ga.setFromMatrixPosition(U.matrixWorld),Q.position.copy(Ga),of.copy(Q.position),of.add(L1[de]),Q.up.copy(N1[de]),Q.lookAt(of),Q.updateMatrixWorld(),_e.makeTranslation(-Ga.x,-Ga.y,-Ga.z),Rm.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Rm,Q.coordinateSystem,Q.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,de),i.clear();else{de===0&&(i.setRenderTarget(z.map),i.clear());let Q=z.getViewport(de);o.set(r.x*Q.x,r.y*Q.y,r.x*Q.z,r.y*Q.w),V.viewport(o)}n=z.getFrustum(de),_(p,b,Ie,U,ce,this.type)}z.isPointLightShadow!==!0&&this.type===vo&&y(z,b),z.needsUpdate=!1}x=this.type,g.needsUpdate=!1,i.setRenderTarget(P,C,O)};function y(M,p){let b=e.update(v);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null?M.mapPass=new Tn(s.x,s.y,{format:Ws,type:Kn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),f.uniforms.shadow_pass.value=M.map.depthTexture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(p,null,b,f,v,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(p,null,b,d,v,null)}function T(M,p,b,P){let C=null,O=b.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(O!==void 0)C=O;else if(C=b.isPointLight===!0?c:a,i.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let V=C.uuid,S=p.uuid,I=l[V];I===void 0&&(I={},l[V]=I);let L=I[S];L===void 0&&(L=C.clone(),I[S]=L,p.addEventListener("dispose",A)),C=L}if(C.visible=p.visible,C.wireframe=p.wireframe,P===vo?C.side=p.shadowSide!==null?p.shadowSide:p.side:C.side=p.shadowSide!==null?p.shadowSide:h[p.side],C.alphaMap=p.alphaMap,C.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,C.map=p.map,C.clipShadows=p.clipShadows,C.clippingPlanes=p.clippingPlanes,C.clipIntersection=p.clipIntersection,C.displacementMap=p.displacementMap,C.displacementScale=p.displacementScale,C.displacementBias=p.displacementBias,C.wireframeLinewidth=p.wireframeLinewidth,C.linewidth=p.linewidth,b.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let V=i.properties.get(C);V.light=b}return C}function _(M,p,b,P,C,O){if(M.visible===!1)return;if(M.layers.test(C)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&O===vo)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,M.matrixWorld);let I=e.update(M),L=M.material;if(Array.isArray(L)){let U=I.groups;for(let z=0,k=U.length;z<k;z++){let H=U[z],K=L[H.materialIndex];if(K&&K.visible){let ce=T(M,K,P,O);M.onBeforeShadow(i,M,p,b,I,ce,H),i.renderBufferDirect(b,null,I,ce,M,H),M.onAfterShadow(i,M,p,b,I,ce,H)}}}else if(L.visible){let U=T(M,L,P,O);M.onBeforeShadow(i,M,p,b,I,U,null),i.renderBufferDirect(b,null,I,U,M,null),M.onAfterShadow(i,M,p,b,I,U,null)}}let S=M.children;for(let I=0,L=S.length;I<L;I++)_(S[I],p,b,P,C,O)}function A(M){M.target.removeEventListener("dispose",A);for(let b in l){let P=l[b],C=M.target.uuid;C in P&&(P[C].dispose(),delete P[C])}}}function F1(i,e){function t(){let F=!1,Z=new yt,ne=null,se=new yt(0,0,0,0);return{setMask:function(ie){ne!==ie&&!F&&(i.colorMask(ie,ie,ie,ie),ne=ie)},setLocked:function(ie){F=ie},setClear:function(ie,fe,X,q,oe){oe===!0&&(ie*=q,fe*=q,X*=q),Z.set(ie,fe,X,q),se.equals(Z)===!1&&(i.clearColor(ie,fe,X,q),se.copy(Z))},reset:function(){F=!1,ne=null,se.set(-1,0,0,0)}}}function n(){let F=!1,Z=!1,ne=null,se=null,ie=null;return{setReversed:function(fe){if(Z!==fe){let X=e.get("EXT_clip_control");fe?X.clipControlEXT(X.LOWER_LEFT_EXT,X.ZERO_TO_ONE_EXT):X.clipControlEXT(X.LOWER_LEFT_EXT,X.NEGATIVE_ONE_TO_ONE_EXT),Z=fe;let q=ie;ie=null,this.setClear(q)}},getReversed:function(){return Z},setTest:function(fe){fe?ve(i.DEPTH_TEST):we(i.DEPTH_TEST)},setMask:function(fe){ne!==fe&&!F&&(i.depthMask(fe),ne=fe)},setFunc:function(fe){if(Z&&(fe=Jp[fe]),se!==fe){switch(fe){case Hc:i.depthFunc(i.NEVER);break;case kc:i.depthFunc(i.ALWAYS);break;case Gc:i.depthFunc(i.LESS);break;case Jr:i.depthFunc(i.LEQUAL);break;case Vc:i.depthFunc(i.EQUAL);break;case Wc:i.depthFunc(i.GEQUAL);break;case Xc:i.depthFunc(i.GREATER);break;case qc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}se=fe}},setLocked:function(fe){F=fe},setClear:function(fe){ie!==fe&&(ie=fe,Z&&(fe=1-fe),i.clearDepth(fe))},reset:function(){F=!1,ne=null,se=null,ie=null,Z=!1}}}function s(){let F=!1,Z=null,ne=null,se=null,ie=null,fe=null,X=null,q=null,oe=null;return{setTest:function(ge){F||(ge?ve(i.STENCIL_TEST):we(i.STENCIL_TEST))},setMask:function(ge){Z!==ge&&!F&&(i.stencilMask(ge),Z=ge)},setFunc:function(ge,me,qe){(ne!==ge||se!==me||ie!==qe)&&(i.stencilFunc(ge,me,qe),ne=ge,se=me,ie=qe)},setOp:function(ge,me,qe){(fe!==ge||X!==me||q!==qe)&&(i.stencilOp(ge,me,qe),fe=ge,X=me,q=qe)},setLocked:function(ge){F=ge},setClear:function(ge){oe!==ge&&(i.clearStencil(ge),oe=ge)},reset:function(){F=!1,Z=null,ne=null,se=null,ie=null,fe=null,X=null,q=null,oe=null}}}let r=new t,o=new n,a=new s,c={},l=new WeakMap,u={},h={},f={},d=new WeakMap,m=[],v=null,g=!1,x=null,y=null,T=null,_=null,A=null,M=null,p=null,b=new Oe(0,0,0),P=0,C=!1,O=null,V=null,S=null,I=null,L=null,U=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,k=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(H)[1]),z=k>=1):H.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),z=k>=2);let K=null,ce={},de=i.getParameter(i.SCISSOR_BOX),Ie=i.getParameter(i.VIEWPORT),Q=new yt().fromArray(de),_e=new yt().fromArray(Ie);function Te(F,Z,ne,se){let ie=new Uint8Array(4),fe=i.createTexture();i.bindTexture(F,fe),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let X=0;X<ne;X++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(Z,0,i.RGBA,1,1,se,0,i.RGBA,i.UNSIGNED_BYTE,ie):i.texImage2D(Z+X,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ie);return fe}let Be={};Be[i.TEXTURE_2D]=Te(i.TEXTURE_2D,i.TEXTURE_2D,1),Be[i.TEXTURE_CUBE_MAP]=Te(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Be[i.TEXTURE_2D_ARRAY]=Te(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Be[i.TEXTURE_3D]=Te(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ve(i.DEPTH_TEST),o.setFunc(Jr),Ne(!1),at(Mh),ve(i.CULL_FACE),Ae(_r);function ve(F){u[F]!==!0&&(i.enable(F),u[F]=!0)}function we(F){u[F]!==!1&&(i.disable(F),u[F]=!1)}function je(F,Z){return F===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===Z&&f[i.READ_FRAMEBUFFER]===Z?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Z),f[i.DRAW_FRAMEBUFFER]=Z,f[i.READ_FRAMEBUFFER]=Z,!0):f[F]===Z?!1:(i.bindFramebuffer(F,Z),f[F]=Z,!0)}function Ce(F){return F===i.FRAMEBUFFER&&(F=i.DRAW_FRAMEBUFFER),f[F]||null}function Ze(F,Z){let ne=m,se=!1;if(F){ne=d.get(Z),ne===void 0&&(ne=[],d.set(Z,ne));let ie=F.textures;if(ne.length!==ie.length||ne[0]!==i.COLOR_ATTACHMENT0){for(let fe=0,X=ie.length;fe<X;fe++)ne[fe]=i.COLOR_ATTACHMENT0+fe;ne.length=ie.length,se=!0}}else ne[0]!==i.BACK&&(ne[0]=i.BACK,se=!0);se&&i.drawBuffers(ne)}function Je(F){return v!==F?(i.useProgram(F),v=F,!0):!1}let le={[yr]:i.FUNC_ADD,[Mp]:i.FUNC_SUBTRACT,[bp]:i.FUNC_REVERSE_SUBTRACT};le[Sp]=i.MIN,le[Ep]=i.MAX;let be={[Tp]:i.ZERO,[Mo]:i.ONE,[wp]:i.SRC_COLOR,[Eh]:i.SRC_ALPHA,[Lp]:i.SRC_ALPHA_SATURATE,[Ip]:i.DST_COLOR,[Rp]:i.DST_ALPHA,[Ap]:i.ONE_MINUS_SRC_COLOR,[Mr]:i.ONE_MINUS_SRC_ALPHA,[Pp]:i.ONE_MINUS_DST_COLOR,[Cp]:i.ONE_MINUS_DST_ALPHA,[Np]:i.CONSTANT_COLOR,[Dp]:i.ONE_MINUS_CONSTANT_COLOR,[Fp]:i.CONSTANT_ALPHA,[Up]:i.ONE_MINUS_CONSTANT_ALPHA};function Ae(F,Z,ne,se,ie,fe,X,q,oe,ge){if(F===_r){g===!0&&(we(i.BLEND),g=!1);return}if(g===!1&&(ve(i.BLEND),g=!0),F!==yo){if(F!==x||ge!==C){if((y!==yr||A!==yr)&&(i.blendEquation(i.FUNC_ADD),y=yr,A=yr),ge)switch(F){case _o:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ci:i.blendFunc(i.ONE,i.ONE);break;case bh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Sh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:rt("WebGLState: Invalid blending: ",F);break}else switch(F){case _o:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ci:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case bh:rt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Sh:rt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:rt("WebGLState: Invalid blending: ",F);break}T=null,_=null,M=null,p=null,b.set(0,0,0),P=0,x=F,C=ge}return}ie=ie||Z,fe=fe||ne,X=X||se,(Z!==y||ie!==A)&&(i.blendEquationSeparate(le[Z],le[ie]),y=Z,A=ie),(ne!==T||se!==_||fe!==M||X!==p)&&(i.blendFuncSeparate(be[ne],be[se],be[fe],be[X]),T=ne,_=se,M=fe,p=X),(q.equals(b)===!1||oe!==P)&&(i.blendColor(q.r,q.g,q.b,oe),b.copy(q),P=oe),x=F,C=!1}function Ge(F,Z){F.side===Ot?we(i.CULL_FACE):ve(i.CULL_FACE);let ne=F.side===An;Z&&(ne=!ne),Ne(ne),F.blending===_o&&F.transparent===!1?Ae(_r):Ae(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);let se=F.stencilWrite;a.setTest(se),se&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),dt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ve(i.SAMPLE_ALPHA_TO_COVERAGE):we(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ne(F){O!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),O=F)}function at(F){F!==vp?(ve(i.CULL_FACE),F!==V&&(F===Mh?i.cullFace(i.BACK):F===_p?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):we(i.CULL_FACE),V=F}function Qe(F){F!==S&&(z&&i.lineWidth(F),S=F)}function dt(F,Z,ne){F?(ve(i.POLYGON_OFFSET_FILL),(I!==Z||L!==ne)&&(I=Z,L=ne,o.getReversed()&&(Z=-Z,ne=-ne),i.polygonOffset(Z,ne))):we(i.POLYGON_OFFSET_FILL)}function vt(F){F?ve(i.SCISSOR_TEST):we(i.SCISSOR_TEST)}function $(F){F===void 0&&(F=i.TEXTURE0+U-1),K!==F&&(i.activeTexture(F),K=F)}function B(F,Z,ne){ne===void 0&&(K===null?ne=i.TEXTURE0+U-1:ne=K);let se=ce[ne];se===void 0&&(se={type:void 0,texture:void 0},ce[ne]=se),(se.type!==F||se.texture!==Z)&&(K!==ne&&(i.activeTexture(ne),K=ne),i.bindTexture(F,Z||Be[F]),se.type=F,se.texture=Z)}function ze(){let F=ce[K];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function Re(){try{i.compressedTexImage2D(...arguments)}catch(F){rt("WebGLState:",F)}}function Ve(){try{i.compressedTexImage3D(...arguments)}catch(F){rt("WebGLState:",F)}}function he(){try{i.texSubImage2D(...arguments)}catch(F){rt("WebGLState:",F)}}function pt(){try{i.texSubImage3D(...arguments)}catch(F){rt("WebGLState:",F)}}function We(){try{i.compressedTexSubImage2D(...arguments)}catch(F){rt("WebGLState:",F)}}function Ye(){try{i.compressedTexSubImage3D(...arguments)}catch(F){rt("WebGLState:",F)}}function N(){try{i.texStorage2D(...arguments)}catch(F){rt("WebGLState:",F)}}function w(){try{i.texStorage3D(...arguments)}catch(F){rt("WebGLState:",F)}}function Y(){try{i.texImage2D(...arguments)}catch(F){rt("WebGLState:",F)}}function pe(){try{i.texImage3D(...arguments)}catch(F){rt("WebGLState:",F)}}function re(F){return h[F]!==void 0?h[F]:i.getParameter(F)}function Se(F,Z){h[F]!==Z&&(i.pixelStorei(F,Z),h[F]=Z)}function Pe(F){Q.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),Q.copy(F))}function ae(F){_e.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),_e.copy(F))}function ue(F,Z){let ne=l.get(Z);ne===void 0&&(ne=new WeakMap,l.set(Z,ne));let se=ne.get(F);se===void 0&&(se=i.getUniformBlockIndex(Z,F.name),i.uniformBlockBinding(Z,se,se),ne.set(F,se))}function Le(F,Z,ne){let ie=l.get(Z).get(F);c[ie]!==ne&&(i.bindBufferBase(i.UNIFORM_BUFFER,ie,ne),c[ie]=ne)}function te(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},K=null,ce={},f={},c={},d=new WeakMap,m=[],v=null,g=!1,x=null,y=null,T=null,_=null,A=null,M=null,p=null,b=new Oe(0,0,0),P=0,C=!1,O=null,V=null,S=null,I=null,L=null,Q.set(0,0,i.canvas.width,i.canvas.height),_e.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ve,disable:we,bindFramebuffer:je,getBoundFramebuffer:Ce,drawBuffers:Ze,useProgram:Je,setBlending:Ae,setMaterial:Ge,setFlipSided:Ne,setCullFace:at,setLineWidth:Qe,setPolygonOffset:dt,setScissorTest:vt,activeTexture:$,bindTexture:B,unbindTexture:ze,compressedTexImage2D:Re,compressedTexImage3D:Ve,texImage2D:Y,texImage3D:pe,pixelStorei:Se,getParameter:re,updateUBOMapping:ue,uniformBlockBinding:Le,texStorage2D:N,texStorage3D:w,texSubImage2D:he,texSubImage3D:pt,compressedTexSubImage2D:We,compressedTexSubImage3D:Ye,scissor:Pe,viewport:ae,reset:te}}function U1(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new xe,u=new WeakMap,h=new Set,f,d=new WeakMap,m=new Set,v=new FinalizationRegistry(N=>m.delete(N)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(N,w){return g?new OffscreenCanvas(N,w):to("canvas")}function y(N,w,Y){let pe=1,re=Ye(N);if((re.width>Y||re.height>Y)&&(pe=Y/Math.max(re.width,re.height)),pe<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let Se=Math.floor(pe*re.width),Pe=Math.floor(pe*re.height);f===void 0&&(f=x(Se,Pe));let ae=w?x(Se,Pe):f;return ae.width=Se,ae.height=Pe,ae.getContext("2d").drawImage(N,0,0,Se,Pe),tt("WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+Se+"x"+Pe+")."),ae}else return"data"in N&&tt("WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),N;return N}function T(N){return N.type===zn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:N.generateMipmaps}function _(N){i.generateMipmap(N)}function A(N){return N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?i.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(N,w,Y,pe,re,Se=!1){if(N!==null){if(i[N]!==void 0)return i[N];tt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let Pe;pe&&(Pe=e.get("EXT_texture_norm16"),Pe||tt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ae=w;if(w===i.RED&&(Y===i.FLOAT&&(ae=i.R32F),Y===i.HALF_FLOAT&&(ae=i.R16F),Y===i.UNSIGNED_BYTE&&(ae=i.R8),Y===i.UNSIGNED_SHORT&&Pe&&(ae=Pe.R16_EXT),Y===i.SHORT&&Pe&&(ae=Pe.R16_SNORM_EXT)),w===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(ae=i.R8UI),Y===i.UNSIGNED_SHORT&&(ae=i.R16UI),Y===i.UNSIGNED_INT&&(ae=i.R32UI),Y===i.BYTE&&(ae=i.R8I),Y===i.SHORT&&(ae=i.R16I),Y===i.INT&&(ae=i.R32I)),w===i.RG&&(Y===i.FLOAT&&(ae=i.RG32F),Y===i.HALF_FLOAT&&(ae=i.RG16F),Y===i.UNSIGNED_BYTE&&(ae=i.RG8),Y===i.UNSIGNED_SHORT&&Pe&&(ae=Pe.RG16_EXT),Y===i.SHORT&&Pe&&(ae=Pe.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&(ae=i.RG8UI),Y===i.UNSIGNED_SHORT&&(ae=i.RG16UI),Y===i.UNSIGNED_INT&&(ae=i.RG32UI),Y===i.BYTE&&(ae=i.RG8I),Y===i.SHORT&&(ae=i.RG16I),Y===i.INT&&(ae=i.RG32I)),w===i.RGB_INTEGER&&(Y===i.UNSIGNED_BYTE&&(ae=i.RGB8UI),Y===i.UNSIGNED_SHORT&&(ae=i.RGB16UI),Y===i.UNSIGNED_INT&&(ae=i.RGB32UI),Y===i.BYTE&&(ae=i.RGB8I),Y===i.SHORT&&(ae=i.RGB16I),Y===i.INT&&(ae=i.RGB32I)),w===i.RGBA_INTEGER&&(Y===i.UNSIGNED_BYTE&&(ae=i.RGBA8UI),Y===i.UNSIGNED_SHORT&&(ae=i.RGBA16UI),Y===i.UNSIGNED_INT&&(ae=i.RGBA32UI),Y===i.BYTE&&(ae=i.RGBA8I),Y===i.SHORT&&(ae=i.RGBA16I),Y===i.INT&&(ae=i.RGBA32I)),w===i.RGB&&(Y===i.UNSIGNED_SHORT&&Pe&&(ae=Pe.RGB16_EXT),Y===i.SHORT&&Pe&&(ae=Pe.RGB16_SNORM_EXT),Y===i.UNSIGNED_INT_5_9_9_9_REV&&(ae=i.RGB9_E5),Y===i.UNSIGNED_INT_10F_11F_11F_REV&&(ae=i.R11F_G11F_B10F)),w===i.RGBA){let ue=Se?ia:bt.getTransfer(re);Y===i.FLOAT&&(ae=i.RGBA32F),Y===i.HALF_FLOAT&&(ae=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(ae=ue===Ft?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT&&Pe&&(ae=Pe.RGBA16_EXT),Y===i.SHORT&&Pe&&(ae=Pe.RGBA16_SNORM_EXT),Y===i.UNSIGNED_SHORT_4_4_4_4&&(ae=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(ae=i.RGB5_A1)}return(ae===i.R16F||ae===i.R32F||ae===i.RG16F||ae===i.RG32F||ae===i.RGBA16F||ae===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ae}function p(N,w){let Y;return N?w===null||w===Li||w===br?Y=i.DEPTH24_STENCIL8:w===zn?Y=i.DEPTH32F_STENCIL8:w===So&&(Y=i.DEPTH24_STENCIL8,tt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Li||w===br?Y=i.DEPTH_COMPONENT24:w===zn?Y=i.DEPTH_COMPONENT32F:w===So&&(Y=i.DEPTH_COMPONENT16),Y}function b(N,w){return T(N)===!0||N.isFramebufferTexture&&N.minFilter!==Xt&&N.minFilter!==on?Math.log2(Math.max(w.width,w.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?w.mipmaps.length:1}function P(N){let w=new WeakRef(N);n.get(N).__ref=w,m.add(w),v.register(N,w,w)}function C(N){let w=n.get(N).__ref;w!==void 0&&(m.delete(w),v.unregister(w))}function O(N){S(N.target)}function V(N){I(N.target)}function S(N){N.removeEventListener("dispose",O),C(N),U(N),N.isVideoTexture&&u.delete(N),N.isHTMLTexture&&h.delete(N)}function I(N){N.removeEventListener("dispose",V),C(N),k(N)}function L(){for(let N of m){let w=N.deref();w!==void 0&&(w.isRenderTarget===!0?I(w):S(w))}m.clear(),h.clear()}function U(N){let w=n.get(N);if(w.__webglInit===void 0)return;let Y=N.source,pe=d.get(Y);if(pe){let re=pe[w.__cacheKey];re.usedTimes--,re.usedTimes===0&&z(N),Object.keys(pe).length===0&&d.delete(Y)}n.remove(N)}function z(N){let w=n.get(N);i.deleteTexture(w.__webglTexture);let Y=N.source,pe=d.get(Y);delete pe[w.__cacheKey],o.memory.textures--}function k(N){let w=n.get(N);w.__depthDisposeCallback&&w.__depthDisposeCallback();let Y=N.depthTexture;if(Y&&Y.renderTarget===N&&S(Y),N.isWebGLCubeRenderTarget)for(let re=0;re<6;re++){if(Array.isArray(w.__webglFramebuffer[re]))for(let Se=0;Se<w.__webglFramebuffer[re].length;Se++)i.deleteFramebuffer(w.__webglFramebuffer[re][Se]);else i.deleteFramebuffer(w.__webglFramebuffer[re]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[re])}else{if(Array.isArray(w.__webglFramebuffer))for(let re=0;re<w.__webglFramebuffer.length;re++)i.deleteFramebuffer(w.__webglFramebuffer[re]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let re=0;re<w.__webglColorRenderbuffer.length;re++)w.__webglColorRenderbuffer[re]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[re]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let pe=N.textures;for(let re=0,Se=pe.length;re<Se;re++){let Pe=n.get(pe[re]);Pe.__webglTexture&&(i.deleteTexture(Pe.__webglTexture),o.memory.textures--),n.remove(pe[re])}n.remove(N)}let H=0;function K(){H=0}function ce(){return H}function de(N){H=N}function Ie(){let N=H;return N>=s.maxTextures&&tt("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+s.maxTextures),H+=1,N}function Q(N){let w=[];return w.push(N.wrapS),w.push(N.wrapT),w.push(N.wrapR||0),w.push(N.magFilter),w.push(N.minFilter),w.push(N.anisotropy),w.push(N.internalFormat),w.push(N.format),w.push(N.type),w.push(N.generateMipmaps),w.push(N.mipmapsAutoUpdate),w.push(N.premultiplyAlpha),w.push(N.flipY),w.push(N.unpackAlignment),w.push(N.colorSpace),w.join()}function _e(N,w){let Y=n.get(N);if(N.isVideoTexture&&pt(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&Y.__version!==N.version){let pe=N.image;if(pe===null)tt("WebGLRenderer: Texture marked for update but no image data found.");else if(pe.complete===!1)tt("WebGLRenderer: Texture marked for update but image is incomplete");else{Ae(Y,N,w);return}}else N.isExternalTexture&&(Y.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+w)}function Te(N,w){let Y=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&Y.__version!==N.version){Ae(Y,N,w);return}else N.isExternalTexture&&(Y.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+w)}function Be(N,w){let Y=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&Y.__version!==N.version){Ae(Y,N,w);return}t.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+w)}function ve(N,w){let Y=n.get(N);if(N.version>0&&Y.__version!==N.version){Ge(Y,N,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+w)}let we={[jn]:i.REPEAT,[mi]:i.CLAMP_TO_EDGE,[Qr]:i.MIRRORED_REPEAT},je={[Xt]:i.NEAREST,[bo]:i.NEAREST_MIPMAP_NEAREST,[La]:i.NEAREST_MIPMAP_LINEAR,[on]:i.LINEAR,[xl]:i.LINEAR_MIPMAP_NEAREST,[Xi]:i.LINEAR_MIPMAP_LINEAR},Ce={[Wp]:i.NEVER,[Gh]:i.ALWAYS,[Xp]:i.LESS,[Hh]:i.LEQUAL,[qp]:i.EQUAL,[kh]:i.GEQUAL,[Yp]:i.GREATER,[Zp]:i.NOTEQUAL};function Ze(N,w){let Y=w.magFilter,pe=w.minFilter;if(w.type===zn&&w.format!==Hi&&w.format!==qi&&e.has("OES_texture_float_linear")===!1&&((Y!==Xt||pe!==Xt&&pe!==bo)&&xi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Y=Xt,pe=pe!==Xt&&pe!==on&&w.mipmaps.length>0?bo:Xt),i.texParameteri(N,i.TEXTURE_WRAP_S,we[w.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,we[w.wrapT]),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,we[w.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,je[Y]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,je[pe]),w.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,Ce[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Xt||w.minFilter!==La&&w.minFilter!==Xi||w.type===zn&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let re=e.get("EXT_texture_filter_anisotropic");i.texParameterf(N,re.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Je(N,w){let Y=!1;N.__webglInit===void 0&&(N.__webglInit=!0,w.addEventListener("dispose",O),P(w));let pe=w.source,re=d.get(pe);re===void 0&&(re={},d.set(pe,re));let Se=Q(w);if(Se!==N.__cacheKey){re[Se]===void 0&&(re[Se]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),re[Se].usedTimes++;let Pe=re[N.__cacheKey];Pe!==void 0&&(re[N.__cacheKey].usedTimes--,Pe.usedTimes===0&&z(w)),N.__cacheKey=Se,N.__webglTexture=re[Se].texture}return Y}function le(N,w,Y){return Math.floor(Math.floor(N/Y)/w)}function be(N,w,Y,pe){let Se=N.updateRanges;if(Se.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,Y,pe,w.data);else{Se.sort((te,F)=>te.start-F.start);let Pe=0;for(let te=1;te<Se.length;te++){let F=Se[Pe],Z=Se[te],ne=F.start+F.count,se=le(Z.start,w.width,4),ie=le(F.start,w.width,4);Z.start<=ne+1&&se===ie&&le(Z.start+Z.count-1,w.width,4)===se?F.count=Math.max(F.count,Z.start+Z.count-F.start):(++Pe,Se[Pe]=Z)}Se.length=Pe+1;let ae=t.getParameter(i.UNPACK_ROW_LENGTH),ue=t.getParameter(i.UNPACK_SKIP_PIXELS),Le=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let te=0,F=Se.length;te<F;te++){let Z=Se[te],ne=Math.floor(Z.start/4),se=Math.ceil(Z.count/4),ie=ne%w.width,fe=Math.floor(ne/w.width),X=se,q=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ie),t.pixelStorei(i.UNPACK_SKIP_ROWS,fe),t.texSubImage2D(i.TEXTURE_2D,0,ie,fe,X,q,Y,pe,w.data)}N.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ae),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ue),t.pixelStorei(i.UNPACK_SKIP_ROWS,Le)}}function Ae(N,w,Y){let pe=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(pe=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(pe=i.TEXTURE_3D);let re=Je(N,w),Se=w.source;t.bindTexture(pe,N.__webglTexture,i.TEXTURE0+Y);let Pe=n.get(Se);if(Se.version!==Pe.__version||re===!0){if(t.activeTexture(i.TEXTURE0+Y),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let q=bt.getPrimaries(bt.workingColorSpace),oe=w.colorSpace===Ss?null:bt.getPrimaries(w.colorSpace),ge=w.colorSpace===Ss||q===oe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ge)}t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let ue=y(w.image,!1,s.maxTextureSize);ue=We(w,ue);let Le=r.convert(w.format,w.colorSpace),te=r.convert(w.type),F=M(w.internalFormat,Le,te,w.normalized,w.colorSpace,w.isVideoTexture);Ze(pe,w);let Z,ne=w.mipmaps,se=w.isVideoTexture!==!0,ie=Pe.__version===void 0||re===!0,fe=Se.dataReady,X=b(w,ue);if(w.isDepthTexture)F=p(w.format===qi,w.type),ie&&(se?t.texStorage2D(i.TEXTURE_2D,1,F,ue.width,ue.height):t.texImage2D(i.TEXTURE_2D,0,F,ue.width,ue.height,0,Le,te,null));else if(w.isDataTexture)if(ne.length>0){se&&ie&&t.texStorage2D(i.TEXTURE_2D,X,F,ne[0].width,ne[0].height);for(let q=0,oe=ne.length;q<oe;q++)Z=ne[q],se?fe&&t.texSubImage2D(i.TEXTURE_2D,q,0,0,Z.width,Z.height,Le,te,Z.data):t.texImage2D(i.TEXTURE_2D,q,F,Z.width,Z.height,0,Le,te,Z.data);w.generateMipmaps=!1}else se?(ie&&t.texStorage2D(i.TEXTURE_2D,X,F,ue.width,ue.height),fe&&be(w,ue,Le,te)):t.texImage2D(i.TEXTURE_2D,0,F,ue.width,ue.height,0,Le,te,ue.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){se&&ie&&t.texStorage3D(i.TEXTURE_2D_ARRAY,X,F,ne[0].width,ne[0].height,ue.depth);for(let q=0,oe=ne.length;q<oe;q++)if(Z=ne[q],w.format!==Mi)if(Le!==null)if(se){if(fe)if(w.layerUpdates.size>0){let ge=Jh(Z.width,Z.height,w.format,w.type);for(let me of w.layerUpdates){let qe=Z.data.subarray(me*ge/Z.data.BYTES_PER_ELEMENT,(me+1)*ge/Z.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,me,Z.width,Z.height,1,Le,qe)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,Z.width,Z.height,ue.depth,Le,Z.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,q,F,Z.width,Z.height,ue.depth,0,Z.data,0,0);else tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else se?fe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,Z.width,Z.height,ue.depth,Le,te,Z.data):t.texImage3D(i.TEXTURE_2D_ARRAY,q,F,Z.width,Z.height,ue.depth,0,Le,te,Z.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{se&&ie&&t.texStorage2D(i.TEXTURE_2D,X,F,ne[0].width,ne[0].height);for(let q=0,oe=ne.length;q<oe;q++)Z=ne[q],w.format!==Mi?Le!==null?se?fe&&t.compressedTexSubImage2D(i.TEXTURE_2D,q,0,0,Z.width,Z.height,Le,Z.data):t.compressedTexImage2D(i.TEXTURE_2D,q,F,Z.width,Z.height,0,Z.data):tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):se?fe&&t.texSubImage2D(i.TEXTURE_2D,q,0,0,Z.width,Z.height,Le,te,Z.data):t.texImage2D(i.TEXTURE_2D,q,F,Z.width,Z.height,0,Le,te,Z.data)}else if(w.isDataArrayTexture)if(se){if(ie&&t.texStorage3D(i.TEXTURE_2D_ARRAY,X,F,ue.width,ue.height,ue.depth),fe)if(w.layerUpdates.size>0){let q=Jh(ue.width,ue.height,w.format,w.type);for(let oe of w.layerUpdates){let ge=ue.data.subarray(oe*q/ue.data.BYTES_PER_ELEMENT,(oe+1)*q/ue.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,oe,ue.width,ue.height,1,Le,te,ge)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ue.width,ue.height,ue.depth,Le,te,ue.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,F,ue.width,ue.height,ue.depth,0,Le,te,ue.data);else if(w.isData3DTexture)se?(ie&&t.texStorage3D(i.TEXTURE_3D,X,F,ue.width,ue.height,ue.depth),fe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ue.width,ue.height,ue.depth,Le,te,ue.data)):t.texImage3D(i.TEXTURE_3D,0,F,ue.width,ue.height,ue.depth,0,Le,te,ue.data);else if(w.isFramebufferTexture){if(ie)if(se)t.texStorage2D(i.TEXTURE_2D,X,F,ue.width,ue.height);else{let q=ue.width,oe=ue.height;for(let ge=0;ge<X;ge++)t.texImage2D(i.TEXTURE_2D,ge,F,q,oe,0,Le,te,null),q>>=1,oe>>=1}}else if(w.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let q=i.canvas;if(q.getAttribute("content")!=="drawable"&&q.setAttribute("content","drawable"),ue.hasAttribute("drawable")||ue.setAttribute("drawable",""),ue.parentNode!==q){q.appendChild(ue),h.add(w),q.onpaint=qe=>{let mt=qe.changedElements;for(let Bt of h)mt.includes(Bt.image)&&(Bt.needsUpdate=!0)},q.requestPaint();return}let oe;try{oe=q.getElementImageDefaultSize(ue)}catch(qe){if(qe.name!=="InvalidStateError")throw qe;q.requestPaint();return}let ge=Math.ceil(oe.width),me=Math.ceil(oe.height);if(ge===0||me===0)return;(ie||N.__width!==ge||N.__height!==me)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,ge,me,0,i.RGBA,i.UNSIGNED_BYTE,null),N.__width=ge,N.__height=me),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ue,{width:ge,height:me}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ne.length>0){if(se&&ie){let q=Ye(ne[0]);t.texStorage2D(i.TEXTURE_2D,X,F,q.width,q.height)}for(let q=0,oe=ne.length;q<oe;q++)Z=ne[q],se?fe&&t.texSubImage2D(i.TEXTURE_2D,q,0,0,Le,te,Z):t.texImage2D(i.TEXTURE_2D,q,F,Le,te,Z);w.generateMipmaps=!1}else if(se){if(ie){let q=Ye(ue);t.texStorage2D(i.TEXTURE_2D,X,F,q.width,q.height)}fe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Le,te,ue)}else t.texImage2D(i.TEXTURE_2D,0,F,Le,te,ue);T(w)&&w.mipmapsAutoUpdate===!0&&_(pe),Pe.__version=Se.version,w.onUpdate&&w.onUpdate(w)}N.__version=w.version}function Ge(N,w,Y){if(w.image.length!==6)return;let pe=Je(N,w),re=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+Y);let Se=n.get(re);if(re.version!==Se.__version||pe===!0){t.activeTexture(i.TEXTURE0+Y);let Pe=bt.getPrimaries(bt.workingColorSpace),ae=w.colorSpace===Ss?null:bt.getPrimaries(w.colorSpace),ue=w.colorSpace===Ss||Pe===ae?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ue);let Le=w.isCompressedTexture||w.image[0].isCompressedTexture,te=w.image[0]&&w.image[0].isDataTexture,F=[];for(let me=0;me<6;me++)!Le&&!te?F[me]=y(w.image[me],!0,s.maxCubemapSize):F[me]=te?w.image[me].image:w.image[me],F[me]=We(w,F[me]);let Z=F[0],ne=r.convert(w.format,w.colorSpace),se=r.convert(w.type),ie=M(w.internalFormat,ne,se,w.normalized,w.colorSpace),fe=w.isVideoTexture!==!0,X=Se.__version===void 0||pe===!0,q=re.dataReady,oe=b(w,Z);Ze(i.TEXTURE_CUBE_MAP,w);let ge;if(w.isDepthTexture){if(ie=p(w.format===qi,w.type),X)if(fe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ie,Z.width,Z.height);else for(let me=0;me<6;me++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,ie,Z.width,Z.height,0,ne,se,null)}else if(Le){fe&&X&&t.texStorage2D(i.TEXTURE_CUBE_MAP,oe,ie,Z.width,Z.height);for(let me=0;me<6;me++){ge=F[me].mipmaps;for(let qe=0;qe<ge.length;qe++){let mt=ge[qe];w.format!==Mi?ne!==null?fe?q&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,qe,0,0,mt.width,mt.height,ne,mt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,qe,ie,mt.width,mt.height,0,mt.data):tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):fe?q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,qe,0,0,mt.width,mt.height,ne,se,mt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,qe,ie,mt.width,mt.height,0,ne,se,mt.data)}}}else{if(ge=w.mipmaps,fe&&X){ge.length>0&&oe++;let me=Ye(F[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,oe,ie,me.width,me.height)}for(let me=0;me<6;me++)if(te){fe?q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,F[me].width,F[me].height,ne,se,F[me].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,ie,F[me].width,F[me].height,0,ne,se,F[me].data);for(let qe=0;qe<ge.length;qe++){let Bt=ge[qe].image[me].image;fe?q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,qe+1,0,0,Bt.width,Bt.height,ne,se,Bt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,qe+1,ie,Bt.width,Bt.height,0,ne,se,Bt.data)}}else{fe?q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,ne,se,F[me]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,ie,ne,se,F[me]);for(let qe=0;qe<ge.length;qe++){let mt=ge[qe];fe?q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,qe+1,0,0,ne,se,mt.image[me]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,qe+1,ie,ne,se,mt.image[me])}}}T(w)&&w.mipmapsAutoUpdate===!0&&_(i.TEXTURE_CUBE_MAP),Se.__version=re.version,w.onUpdate&&w.onUpdate(w)}N.__version=w.version}function Ne(N,w,Y,pe,re,Se){let Pe=r.convert(Y.format,Y.colorSpace),ae=r.convert(Y.type),ue=M(Y.internalFormat,Pe,ae,Y.normalized,Y.colorSpace),Le=n.get(w),te=n.get(Y);if(te.__renderTarget=w,!Le.__hasExternalTextures){let F=Math.max(1,w.width>>Se),Z=Math.max(1,w.height>>Se);re===i.TEXTURE_3D||re===i.TEXTURE_2D_ARRAY?t.texImage3D(re,Se,ue,F,Z,w.depth,0,Pe,ae,null):t.texImage2D(re,Se,ue,F,Z,0,Pe,ae,null)}t.bindFramebuffer(i.FRAMEBUFFER,N),he(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pe,re,te.__webglTexture,0,Ve(w)):(re===i.TEXTURE_2D||re>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,pe,re,te.__webglTexture,Se),t.bindFramebuffer(i.FRAMEBUFFER,null)}function at(N,w,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,N),w.depthBuffer){let pe=w.depthTexture,re=pe&&pe.isDepthTexture?pe.type:null,Se=p(w.stencilBuffer,re),Pe=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;he(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ve(w),Se,w.width,w.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ve(w),Se,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Se,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Pe,i.RENDERBUFFER,N)}else{let pe=w.textures;for(let re=0;re<pe.length;re++){let Se=pe[re],Pe=r.convert(Se.format,Se.colorSpace),ae=r.convert(Se.type),ue=M(Se.internalFormat,Pe,ae,Se.normalized,Se.colorSpace);he(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ve(w),ue,w.width,w.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ve(w),ue,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,ue,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Qe(N,w,Y){let pe=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,N),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let re=n.get(w.depthTexture);re.__renderTarget=w;let Se=pe?w.depthTexture.image[0]:w.depthTexture.image;(!re.__webglTexture||Se.width!==w.width||Se.height!==w.height)&&(Se.width=w.width,Se.height=w.height,w.depthTexture.needsUpdate=!0),pe?ve(w.depthTexture,0):_e(w.depthTexture,0);let Pe=re.__webglTexture,ae=Ve(w),ue=pe?i.TEXTURE_CUBE_MAP_POSITIVE_X+Y:i.TEXTURE_2D,Le=w.depthTexture.format===qi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===Hi)he(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Le,ue,Pe,0,ae):i.framebufferTexture2D(i.FRAMEBUFFER,Le,ue,Pe,0);else if(w.depthTexture.format===qi)he(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Le,ue,Pe,0,ae):i.framebufferTexture2D(i.FRAMEBUFFER,Le,ue,Pe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function dt(N){let w=n.get(N),Y=N.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==N.depthTexture){let pe=N.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),pe){let re=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,pe.removeEventListener("dispose",re)};pe.addEventListener("dispose",re),w.__depthDisposeCallback=re}w.__boundDepthTexture=pe}if(N.depthTexture&&!w.__autoAllocateDepthBuffer)if(Y)for(let pe=0;pe<6;pe++)Qe(w.__webglFramebuffer[pe],N,pe);else N.texture.mipmaps.length>0?Qe(w.__webglFramebuffer[0],N,0):Qe(w.__webglFramebuffer,N,0);else if(Y){w.__webglDepthbuffer=[];for(let pe=0;pe<6;pe++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[pe]),w.__webglDepthbuffer[pe]===void 0)w.__webglDepthbuffer[pe]=i.createRenderbuffer(),at(w.__webglDepthbuffer[pe],N,!1);else{let re=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Se=w.__webglDepthbuffer[pe];i.bindRenderbuffer(i.RENDERBUFFER,Se),i.framebufferRenderbuffer(i.FRAMEBUFFER,re,i.RENDERBUFFER,Se)}}else if(N.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),at(w.__webglDepthbuffer,N,!1);else{let re=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Se=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Se),i.framebufferRenderbuffer(i.FRAMEBUFFER,re,i.RENDERBUFFER,Se)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function vt(N,w,Y){let pe=n.get(N);w!==void 0&&Ne(pe.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&dt(N)}function $(N){let w=N.texture,Y=n.get(N),pe=n.get(w);N.addEventListener("dispose",V),P(N);let re=N.textures,Se=N.isWebGLCubeRenderTarget===!0,Pe=re.length>1;if(Pe||(pe.__webglTexture===void 0&&(pe.__webglTexture=i.createTexture()),pe.__version=w.version,o.memory.textures++),Se){Y.__webglFramebuffer=[];for(let ae=0;ae<6;ae++)if(w.mipmaps.length>0){Y.__webglFramebuffer[ae]=[];for(let ue=0;ue<w.mipmaps.length;ue++)Y.__webglFramebuffer[ae][ue]=i.createFramebuffer()}else Y.__webglFramebuffer[ae]=i.createFramebuffer()}else{if(w.mipmaps.length>0){Y.__webglFramebuffer=[];for(let ae=0;ae<w.mipmaps.length;ae++)Y.__webglFramebuffer[ae]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(Pe)for(let ae=0,ue=re.length;ae<ue;ae++){let Le=n.get(re[ae]);Le.__webglTexture===void 0&&(Le.__webglTexture=i.createTexture(),o.memory.textures++)}if(N.samples>0&&he(N)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let ae=0;ae<re.length;ae++){let ue=re[ae];Y.__webglColorRenderbuffer[ae]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[ae]);let Le=r.convert(ue.format,ue.colorSpace),te=r.convert(ue.type),F=M(ue.internalFormat,Le,te,ue.normalized,ue.colorSpace,N.isXRRenderTarget===!0),Z=Ve(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,Z,F,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.RENDERBUFFER,Y.__webglColorRenderbuffer[ae])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),at(Y.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Se){t.bindTexture(i.TEXTURE_CUBE_MAP,pe.__webglTexture),Ze(i.TEXTURE_CUBE_MAP,w);for(let ae=0;ae<6;ae++)if(w.mipmaps.length>0)for(let ue=0;ue<w.mipmaps.length;ue++)Ne(Y.__webglFramebuffer[ae][ue],N,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,ue);else Ne(Y.__webglFramebuffer[ae],N,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0);T(w)?_(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(Pe){for(let ae=0,ue=re.length;ae<ue;ae++){let Le=re[ae],te=n.get(Le),F=i.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(F=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(F,te.__webglTexture),Ze(F,Le),Ne(Y.__webglFramebuffer,N,Le,i.COLOR_ATTACHMENT0+ae,F,0),T(Le)&&_(F)}t.unbindTexture()}else{let ae=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(ae=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ae,pe.__webglTexture),Ze(ae,w),w.mipmaps.length>0)for(let ue=0;ue<w.mipmaps.length;ue++)Ne(Y.__webglFramebuffer[ue],N,w,i.COLOR_ATTACHMENT0,ae,ue);else Ne(Y.__webglFramebuffer,N,w,i.COLOR_ATTACHMENT0,ae,0);T(w)?_(ae):w.mipmaps.length>0&&i.texParameteri(ae,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}N.depthBuffer&&dt(N)}function B(N){let w=N.textures;for(let Y=0,pe=w.length;Y<pe;Y++){let re=w[Y];if(T(re)&&re.mipmapsAutoUpdate===!0){let Se=A(N),Pe=n.get(re).__webglTexture;t.bindTexture(Se,Pe),_(Se),t.unbindTexture()}}}let ze=[];function Re(N){if(N.samples>0){if(he(N)===!1){let w=N.textures,Y=N.width,pe=N.height,re=i.COLOR_BUFFER_BIT,Se=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pe=n.get(N),ae=w.length>1;if(ae)for(let Le=0;Le<w.length;Le++)t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let Le=0;Le<w.length;Le++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(re|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(re|=i.STENCIL_BUFFER_BIT)),ae){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Pe.__webglColorRenderbuffer[Le]);let te=n.get(w[Le]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,te,0)}i.blitFramebuffer(0,0,Y,pe,0,0,Y,pe,re,i.NEAREST),c===!0&&(ze.length=0,ze.push(i.COLOR_ATTACHMENT0+Le),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&ze.push(Se),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ze))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ae)for(let Le=0;Le<w.length;Le++){t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.RENDERBUFFER,Pe.__webglColorRenderbuffer[Le]);let te=n.get(w[Le]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.TEXTURE_2D,te,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&c){let w=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function Ve(N){return Math.min(s.maxSamples,N.samples)}function he(N){let w=n.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function pt(N){let w=o.render.frame;u.get(N)!==w&&(u.set(N,w),N.update())}function We(N,w){let Y=N.colorSpace,pe=N.format,re=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||Y!==Xn&&Y!==Ss&&(bt.getTransfer(Y)===Ft?(pe!==Mi||re!==ti)&&tt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):rt("WebGLTextures: Unsupported texture color space:",Y)),w}function Ye(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(l.width=N.naturalWidth||N.width,l.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(l.width=N.displayWidth,l.height=N.displayHeight):(l.width=N.width,l.height=N.height),l}this.allocateTextureUnit=Ie,this.resetTextureUnits=K,this.getTextureUnits=ce,this.setTextureUnits=de,this.setTexture2D=_e,this.setTexture2DArray=Te,this.setTexture3D=Be,this.setTextureCube=ve,this.rebindTextures=vt,this.setupRenderTarget=$,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=Re,this.setupDepthRenderbuffer=dt,this.setupFrameBufferTexture=Ne,this.useMultisampledRTT=he,this.dispose=L}function O1(i,e){function t(n,s=Ss){let r,o=bt.getTransfer(s);if(n===ti)return i.UNSIGNED_BYTE;if(n===_l)return i.UNSIGNED_SHORT_4_4_4_4;if(n===yl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Fh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Uh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Nh)return i.BYTE;if(n===Dh)return i.SHORT;if(n===So)return i.UNSIGNED_SHORT;if(n===vl)return i.INT;if(n===Li)return i.UNSIGNED_INT;if(n===zn)return i.FLOAT;if(n===Kn)return i.HALF_FLOAT;if(n===Oh)return i.ALPHA;if(n===Bh)return i.RGB;if(n===Mi)return i.RGBA;if(n===Hi)return i.DEPTH_COMPONENT;if(n===qi)return i.DEPTH_STENCIL;if(n===Eo)return i.RED;if(n===Ml)return i.RED_INTEGER;if(n===Ws)return i.RG;if(n===bl)return i.RG_INTEGER;if(n===Sl)return i.RGBA_INTEGER;if(n===Na||n===Da||n===Fa||n===Ua)if(o===Ft)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Na)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Na)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Da)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Fa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ua)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===El||n===Tl||n===wl||n===Al)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===El)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Tl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===wl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Al)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Rl||n===Cl||n===Il||n===Pl||n===Ll||n===Oa||n===Nl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Rl||n===Cl)return o===Ft?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Il)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Pl)return r.COMPRESSED_R11_EAC;if(n===Ll)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Oa)return r.COMPRESSED_RG11_EAC;if(n===Nl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Dl||n===Fl||n===Ul||n===Ol||n===Bl||n===zl||n===Hl||n===kl||n===Gl||n===Vl||n===Wl||n===Xl||n===ql||n===Yl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Dl)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Fl)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ul)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ol)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Bl)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===zl)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Hl)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===kl)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Gl)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Vl)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Wl)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Xl)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ql)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Yl)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Zl||n===Kl||n===$l)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Zl)return o===Ft?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Kl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===$l)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===jl||n===Jl||n===Ba||n===Ql)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===jl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Jl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ba)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ql)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===br?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var B1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,z1=`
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

}`,pf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new da(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new $t({vertexShader:B1,fragmentShader:z1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new St(new wn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},mf=class extends ki{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,f=null,d=null,m=null,v=typeof XRWebGLBinding<"u",g=new pf,x={},y=t.getContextAttributes(),T=null,_=null,A=[],M=[],p=new xe,b=null,P=null,C=new un;C.viewport=new yt;let O=new un;O.viewport=new yt;let V=[C,O],S=new pl,I=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let _e=A[Q];return _e===void 0&&(_e=new ro,A[Q]=_e),_e.getTargetRaySpace()},this.getControllerGrip=function(Q){let _e=A[Q];return _e===void 0&&(_e=new ro,A[Q]=_e),_e.getGripSpace()},this.getHand=function(Q){let _e=A[Q];return _e===void 0&&(_e=new ro,A[Q]=_e),_e.getHandSpace()};function U(Q){let _e=M.indexOf(Q.inputSource);if(_e===-1)return;let Te=A[_e];Te!==void 0&&(Te.update(Q.inputSource,Q.frame,l||o),Te.dispatchEvent({type:Q.type,data:Q.inputSource}))}function z(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",k);for(let Q=0;Q<A.length;Q++){let _e=M[Q];_e!==null&&(M[Q]=null,A[Q].disconnect(_e))}I=null,L=null,g.reset();for(let Q in x)delete x[Q];if(e.setRenderTarget(T),d=null,f=null,h=null,s=null,_=null,Ie.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(p.width,p.height,!1),P!==null){let Q=P.camera;Q.fov=P.fov,Q.zoom=P.zoom,Q.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,n.isPresenting===!0&&tt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){a=Q,n.isPresenting===!0&&tt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Q){l=Q},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",z),s.addEventListener("inputsourceschange",k),y.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(p),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Te=null,Be=null,ve=null;y.depth&&(ve=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Te=y.stencil?qi:Hi,Be=y.stencil?br:Li);let we={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(we),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),_=new Tn(f.textureWidth,f.textureHeight,{format:Mi,type:ti,depthTexture:new fs(f.textureWidth,f.textureHeight,Be,void 0,void 0,void 0,void 0,void 0,void 0,Te),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Te={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,Te),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new Tn(d.framebufferWidth,d.framebufferHeight,{format:Mi,type:ti,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Ie.setContext(s),Ie.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function k(Q){for(let _e=0;_e<Q.removed.length;_e++){let Te=Q.removed[_e],Be=M.indexOf(Te);Be>=0&&(M[Be]=null,A[Be].disconnect(Te))}for(let _e=0;_e<Q.added.length;_e++){let Te=Q.added[_e],Be=M.indexOf(Te);if(Be===-1){for(let we=0;we<A.length;we++)if(we>=M.length){M.push(Te),Be=we;break}else if(M[we]===null){M[we]=Te,Be=we;break}if(Be===-1)break}let ve=A[Be];ve&&ve.connect(Te)}}function H(Q,_e){_e===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(_e.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let _e=Q.near,Te=Q.far;g.texture!==null&&(g.depthNear>0&&(_e=g.depthNear),g.depthFar>0&&(Te=g.depthFar)),S.near=O.near=C.near=_e,S.far=O.far=C.far=Te,(I!==S.near||L!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),I=S.near,L=S.far),S.layers.mask=Q.layers.mask|6,C.layers.mask=S.layers.mask&-5,O.layers.mask=S.layers.mask&-3;let Be=Q.parent,ve=S.cameras;H(S,Be);for(let we=0;we<ve.length;we++)H(ve[we],Be);S.projectionMatrix.copy(C.projectionMatrix),S.projectionMatrixInverse.copy(C.projectionMatrixInverse),P===null&&Q.isPerspectiveCamera&&(P={camera:Q,fov:Q.fov,zoom:Q.zoom}),K(Q,S,Be)};function K(Q,_e,Te){Te===null?Q.matrix.copy(_e.matrixWorld):(Q.matrix.copy(Te.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(_e.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(_e.projectionMatrix),Q.projectionMatrixInverse.copy(_e.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=or*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(Q){c=Q,f!==null&&(f.fixedFoveation=Q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Q)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(S)},this.getCameraTexture=function(Q){return x[Q]};let ce=null;function de(Q,_e){if(u=_e.getViewerPose(l||o),m=_e,u!==null){let Te=u.views;d!==null&&(e.setRenderTargetFramebuffer(_,d.framebuffer),e.setRenderTarget(_));let Be=!1;Te.length!==S.cameras.length&&(S.cameras.length=0,Be=!0);for(let Ce=0;Ce<Te.length;Ce++){let Ze=Te[Ce],Je=null;if(d!==null)Je=d.getViewport(Ze);else{let be=h.getViewSubImage(f,Ze);Je=be.viewport,Ce===0&&(e.setRenderTargetTextures(_,be.colorTexture,be.depthStencilTexture),e.setRenderTarget(_))}let le=V[Ce];le===void 0&&(le=new un,le.layers.enable(Ce),le.viewport=new yt,V[Ce]=le),le.matrix.fromArray(Ze.transform.matrix),le.matrix.decompose(le.position,le.quaternion,le.scale),le.projectionMatrix.fromArray(Ze.projectionMatrix),le.projectionMatrixInverse.copy(le.projectionMatrix).invert(),le.viewport.set(Je.x,Je.y,Je.width,Je.height),Ce===0&&(S.matrix.copy(le.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),Be===!0&&S.cameras.push(le)}let ve=s.enabledFeatures;if(ve&&ve.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){h=n.getBinding();let Ce=h.getDepthInformation(Te[0]);Ce&&Ce.isValid&&Ce.texture&&g.init(Ce,s.renderState)}if(ve&&ve.includes("camera-access")&&v){e.state.unbindTexture(),h=n.getBinding();for(let Ce=0;Ce<Te.length;Ce++){let Ze=Te[Ce].camera;if(Ze){let Je=x[Ze];Je||(Je=new da,x[Ze]=Je);let le=h.getCameraImage(Ze);Je.sourceTexture=le}}}}for(let Te=0;Te<A.length;Te++){let Be=M[Te],ve=A[Te];Be!==null&&ve!==void 0&&ve.update(Be,_e,l||o)}ce&&ce(Q,_e),_e.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:_e}),m=null}let Ie=new Cm;Ie.setAnimationLoop(de),this.setAnimationLoop=function(Q){ce=Q},this.dispose=function(){}}},H1=new ot,zm=new ht;zm.set(-1,0,0,0,1,0,0,0,1);function k1(i,e){function t(g,x){g.matrixAutoUpdate===!0&&g.updateMatrix(),x.value.copy(g.matrix)}function n(g,x){x.color.getRGB(g.fogColor.value,Kh(i)),x.isFog?(g.fogNear.value=x.near,g.fogFar.value=x.far):x.isFogExp2&&(g.fogDensity.value=x.density)}function s(g,x,y,T,_){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(g,x):x.isMeshLambertMaterial?(r(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(g,x),h(g,x)):x.isMeshPhongMaterial?(r(g,x),u(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(g,x),f(g,x),x.isMeshPhysicalMaterial&&d(g,x,_)):x.isMeshMatcapMaterial?(r(g,x),m(g,x)):x.isMeshDepthMaterial?r(g,x):x.isMeshDistanceMaterial?(r(g,x),v(g,x)):x.isMeshNormalMaterial?r(g,x):x.isLineBasicMaterial?(o(g,x),x.isLineDashedMaterial&&a(g,x)):x.isPointsMaterial?c(g,x,y,T):x.isSpriteMaterial?l(g,x):x.isShadowMaterial?(g.color.value.copy(x.color),g.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(g,x){g.opacity.value=x.opacity,x.color&&g.diffuse.value.copy(x.color),x.emissive&&g.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(g.map.value=x.map,t(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,t(x.alphaMap,g.alphaMapTransform)),x.bumpMap&&(g.bumpMap.value=x.bumpMap,t(x.bumpMap,g.bumpMapTransform),g.bumpScale.value=x.bumpScale,x.side===An&&(g.bumpScale.value*=-1)),x.normalMap&&(g.normalMap.value=x.normalMap,t(x.normalMap,g.normalMapTransform),g.normalScale.value.copy(x.normalScale),x.side===An&&g.normalScale.value.negate()),x.displacementMap&&(g.displacementMap.value=x.displacementMap,t(x.displacementMap,g.displacementMapTransform),g.displacementScale.value=x.displacementScale,g.displacementBias.value=x.displacementBias),x.emissiveMap&&(g.emissiveMap.value=x.emissiveMap,t(x.emissiveMap,g.emissiveMapTransform)),x.specularMap&&(g.specularMap.value=x.specularMap,t(x.specularMap,g.specularMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest);let y=e.get(x),T=y.envMap,_=y.envMapRotation;T&&(g.envMap.value=T,g.envMapRotation.value.setFromMatrix4(H1.makeRotationFromEuler(_)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(zm),g.reflectivity.value=x.reflectivity,g.ior.value=x.ior,g.refractionRatio.value=x.refractionRatio),x.lightMap&&(g.lightMap.value=x.lightMap,g.lightMapIntensity.value=x.lightMapIntensity,t(x.lightMap,g.lightMapTransform)),x.aoMap&&(g.aoMap.value=x.aoMap,g.aoMapIntensity.value=x.aoMapIntensity,t(x.aoMap,g.aoMapTransform))}function o(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,x.map&&(g.map.value=x.map,t(x.map,g.mapTransform))}function a(g,x){g.dashSize.value=x.dashSize,g.totalSize.value=x.dashSize+x.gapSize,g.scale.value=x.scale}function c(g,x,y,T){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.size.value=x.size*y,g.scale.value=T*.5,x.map&&(g.map.value=x.map,t(x.map,g.uvTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,t(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function l(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.rotation.value=x.rotation,x.map&&(g.map.value=x.map,t(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,t(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function u(g,x){g.specular.value.copy(x.specular),g.shininess.value=Math.max(x.shininess,1e-4)}function h(g,x){x.gradientMap&&(g.gradientMap.value=x.gradientMap)}function f(g,x){g.metalness.value=x.metalness,x.metalnessMap&&(g.metalnessMap.value=x.metalnessMap,t(x.metalnessMap,g.metalnessMapTransform)),g.roughness.value=x.roughness,x.roughnessMap&&(g.roughnessMap.value=x.roughnessMap,t(x.roughnessMap,g.roughnessMapTransform)),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)}function d(g,x,y){g.ior.value=x.ior,x.diffuseRoughness>0&&(g.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=x.diffuseRoughnessMap,t(x.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),x.sheen>0&&(g.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),g.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(g.sheenColorMap.value=x.sheenColorMap,t(x.sheenColorMap,g.sheenColorMapTransform)),x.sheenRoughnessMap&&(g.sheenRoughnessMap.value=x.sheenRoughnessMap,t(x.sheenRoughnessMap,g.sheenRoughnessMapTransform))),x.clearcoat>0&&(g.clearcoat.value=x.clearcoat,g.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(g.clearcoatMap.value=x.clearcoatMap,t(x.clearcoatMap,g.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,t(x.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(g.clearcoatNormalMap.value=x.clearcoatNormalMap,t(x.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===An&&g.clearcoatNormalScale.value.negate())),x.dispersion>0&&(g.dispersion.value=x.dispersion),x.retroreflectivity>0&&(g.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(g.iridescence.value=x.iridescence,g.iridescenceIOR.value=x.iridescenceIOR,g.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(g.iridescenceMap.value=x.iridescenceMap,t(x.iridescenceMap,g.iridescenceMapTransform)),x.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=x.iridescenceThicknessMap,t(x.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),x.transmission>0&&(g.transmission.value=x.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),x.transmissionMap&&(g.transmissionMap.value=x.transmissionMap,t(x.transmissionMap,g.transmissionMapTransform)),g.thickness.value=x.thickness,x.thicknessMap&&(g.thicknessMap.value=x.thicknessMap,t(x.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=x.attenuationDistance,g.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(g.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(g.anisotropyMap.value=x.anisotropyMap,t(x.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=x.specularIntensity,g.specularColor.value.copy(x.specularColor),x.specularColorMap&&(g.specularColorMap.value=x.specularColorMap,t(x.specularColorMap,g.specularColorMapTransform)),x.specularIntensityMap&&(g.specularIntensityMap.value=x.specularIntensityMap,t(x.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,x){x.matcap&&(g.matcap.value=x.matcap)}function v(g,x){let y=e.get(x).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function G1(i,e,t,n){let s={},r={};function o(y,T){let _=T.program;n.uniformBlockBinding(y,_,s[y.id])}function a(y,T){let _=s[y.id];_===void 0&&(m(y),_=c(y),s[y.id]=_,y.addEventListener("dispose",g));let A=T.program;n.updateUBOMapping(y,A);let M=e.render.frame;r[y.id]!==M&&(l(y),r[y.id]=M)}function c(y){let T=i.createBuffer(),_=y.__size,A=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,_,A),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function l(y){let T=s[y.id],_=y.uniforms,A=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let M=0,p=_.length;M<p;M++){let b=_[M];if(Array.isArray(b))for(let P=0,C=b.length;P<C;P++)u(b[P],M,P,A);else u(b,M,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(y,T,_,A){if(f(y,T,_,A)===!0){let M=y.__offset,p=y.value;if(Array.isArray(p)){let b=0;for(let P=0;P<p.length;P++){let C=p[P],O=v(C,!0);h(C,y.__data,b),b+=O.storage/Float32Array.BYTES_PER_ELEMENT}}else h(p,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,y.__data)}}function h(y,T,_){typeof y=="number"||typeof y=="boolean"?T[_]=y:y.isMatrix3?(T[_]=y.elements[0],T[_+1]=y.elements[1],T[_+2]=y.elements[2],T[_+3]=0,T[_+4]=y.elements[3],T[_+5]=y.elements[4],T[_+6]=y.elements[5],T[_+7]=0,T[_+8]=y.elements[6],T[_+9]=y.elements[7],T[_+10]=y.elements[8],T[_+11]=0):ArrayBuffer.isView(y)?T.set(y.subarray(0,T.length-_),_):y.toArray(T,_)}function f(y,T,_,A){let M=y.value,p=T+"_"+_;if(Array.isArray(M)){A[p]===void 0&&(A[p]=[]);let b=A[p],P=!1;for(let C=0;C<M.length;C++)d(M[C],b,C)===!0&&(P=!0);return P}return d(M,A,p)}function d(y,T,_){if(T[_]===void 0)return typeof y=="number"||typeof y=="boolean"?T[_]=y:ArrayBuffer.isView(y)?T[_]=y.slice():T[_]=y.clone(),!0;{let A=T[_];if(typeof y=="number"||typeof y=="boolean"){if(A!==y)return T[_]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(A.equals(y)===!1)return A.copy(y),!0}}return!1}function m(y){let T=y.uniforms,_=0,A=16;for(let p=0,b=T.length;p<b;p++){let P=Array.isArray(T[p])?T[p]:[T[p]];for(let C=0,O=P.length;C<O;C++){let V=P[C],S=Array.isArray(V.value)?V.value:[V.value],I=Array.isArray(T[p])||Array.isArray(V.value),L=_;for(let z=0,k=S.length;z<k;z++){let H=S[z],K=v(H,I),ce=_%A,de=ce%K.boundary,Ie=ce+de;_+=de,Ie!==0&&A-Ie<K.storage&&(_+=A-Ie),z===0&&(L=_),_+=K.storage}let U=V.type==="int"?Int32Array:V.type==="uint"?Uint32Array:Float32Array;V.__data=new U((_-L)/Float32Array.BYTES_PER_ELEMENT),V.__offset=L}}let M=_%A;return M>0&&(_+=A-M),y.__size=_,y.__cache={},this}function v(y,T){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=16,_.storage=48):y.isMatrix4?(_.boundary=16,_.storage=64):y.isTexture?tt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(_.boundary=16,_.storage=y.byteLength):tt("WebGLRenderer: Unsupported uniform value type.",y),T===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function g(y){let T=y.target;T.removeEventListener("dispose",g),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function x(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:x}}var V1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Yi=null;function W1(){return Yi===null&&(Yi=new co(V1,16,16,Ws,Kn),Yi.name="DFG_LUT",Yi.minFilter=on,Yi.magFilter=on,Yi.wrapS=mi,Yi.wrapT=mi,Yi.generateMipmaps=!1,Yi.needsUpdate=!0),Yi}var ou=class{constructor(e={}){let{canvas:t=Kp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:d=ti}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let v=d,g=new Set([Sl,bl,Ml]),x=new Set([ti,Li,So,br,_l,yl]),y=new Uint32Array(4),T=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,M=null,p=[],b=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=yi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,O=!1,V=null,S=null,I=null,L=null;this._outputColorSpace=Vt;let U=0,z=0,k=null,H=-1,K=null,ce=new yt,de=new yt,Ie=null,Q=new Oe(0),_e=0,Te=t.width,Be=t.height,ve=1,we=null,je=null,Ce=new yt(0,0,Te,Be),Ze=new yt(0,0,Te,Be),Je=!1,le=new Bs,be=new Kc,Ae=!1,Ge=!1,Ne=new ot,at=new G,Qe=new yt,dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},vt=!1;function $(){return k===null?ve:1}let B=n;function ze(R,W){return t.getContext(R,W)}let Re,Ve,he,pt,We,Ye,N,w,Y,pe,re,Se,Pe,ae,ue,Le,te,F,Z,ne,se,ie,fe;try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",oe,!1),t.addEventListener("webglcontextrestored",ge,!1),t.addEventListener("webglcontextcreationerror",me,!1),B===null){let W="webgl2";if(B=ze(W,R),B===null)throw ze(W)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}X()}catch(R){throw t.removeEventListener("webglcontextlost",oe,!1),t.removeEventListener("webglcontextrestored",ge,!1),t.removeEventListener("webglcontextcreationerror",me,!1),rt("WebGLRenderer: "+R.message),R}function X(){Re=new ty(B),Re.init(),se=new O1(B,Re),Ve=new W_(B,Re,e,se),he=new F1(B,Re),Ve.reversedDepthBuffer&&f&&he.buffers.depth.setReversed(!0),S=B.createFramebuffer(),I=B.createFramebuffer(),L=B.createFramebuffer(),pt=new sy(B),We=new M1,Ye=new U1(B,Re,he,We,Ve,se,pt),N=new ey(C),w=new ix(B),ie=new G_(B,w),Y=new ny(B,w,pt,ie),pe=new oy(B,Y,w,ie,pt),F=new ry(B,Ve,Ye),ue=new X_(We),re=new y1(C,N,Re,Ve,ie,ue),Se=new k1(C,We),Pe=new S1,ae=new C1(Re),te=new k_(C,N,he,pe,m,c),Le=new D1(C,pe,Ve),fe=new G1(B,pt,Ve,he),Z=new V_(B,Re,pt),ne=new iy(B,Re,pt),pt.programs=re.programs,C.capabilities=Ve,C.extensions=Re,C.properties=We,C.renderLists=Pe,C.shadowMap=Le,C.state=he,C.info=pt}v!==ti&&(P=new cy(v,t.width,t.height,a,s,r));let q=new mf(C,B);this.xr=q,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let R=Re.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=Re.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return ve},this.setPixelRatio=function(R){R===void 0||R===ve||(ve=R,this.setSize(Te,Be,!1))},this.getSize=function(R){return R.set(Te,Be)},this.setSize=function(R,W,ee=!0){if(q.isPresenting){tt("WebGLRenderer: Can't change size while VR device is presenting.");return}Te=R,Be=W,t.width=Math.floor(R*ve),t.height=Math.floor(W*ve),ee===!0&&(t.style.width=R+"px",t.style.height=W+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,R,W)},this.getDrawingBufferSize=function(R){return R.set(Te*ve,Be*ve).floor()},this.setDrawingBufferSize=function(R,W,ee){Te=R,Be=W,ve=ee,t.width=Math.floor(R*ee),t.height=Math.floor(W*ee),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,R,W)},this.setEffects=function(R){if(v===ti){rt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let W=0;W<R.length;W++)if(R[W].isOutputPass===!0){tt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(ce)},this.getViewport=function(R){return R.copy(Ce)},this.setViewport=function(R,W,ee,j){R.isVector4?Ce.set(R.x,R.y,R.z,R.w):Ce.set(R,W,ee,j),he.viewport(ce.copy(Ce).multiplyScalar($()).round())},this.getScissor=function(R){return R.copy(Ze)},this.setScissor=function(R,W,ee,j){R.isVector4?Ze.set(R.x,R.y,R.z,R.w):Ze.set(R,W,ee,j),he.scissor(de.copy(Ze).multiplyScalar($()).round())},this.getScissorTest=function(){return Je},this.setScissorTest=function(R){he.setScissorTest(Je=R)},this.setOpaqueSort=function(R){we=R},this.setTransparentSort=function(R){je=R},this.getClearColor=function(R){return R.copy(te.getClearColor())},this.setClearColor=function(){te.setClearColor(...arguments)},this.getClearAlpha=function(){return te.getClearAlpha()},this.setClearAlpha=function(){te.setClearAlpha(...arguments)},this.clear=function(R=!0,W=!0,ee=!0){let j=0;if(R){let J=!1;if(k!==null){let De=k.texture.format;J=g.has(De)}if(J){let De=k.texture.type,Ke=x.has(De),Fe=te.getClearColor(),Xe=te.getClearAlpha(),st=Fe.r,ut=Fe.g,It=Fe.b;Ke?(y[0]=st,y[1]=ut,y[2]=It,y[3]=Xe,B.clearBufferuiv(B.COLOR,0,y)):(T[0]=st,T[1]=ut,T[2]=It,T[3]=Xe,B.clearBufferiv(B.COLOR,0,T))}else j|=B.COLOR_BUFFER_BIT}W&&(j|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ee&&(j|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j!==0&&B.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),V=R},this.dispose=function(){t.removeEventListener("webglcontextlost",oe,!1),t.removeEventListener("webglcontextrestored",ge,!1),t.removeEventListener("webglcontextcreationerror",me,!1),P!==null&&P.dispose(),te.dispose(),Pe.dispose(),ae.dispose(),Ye.dispose(),We.dispose(),N.dispose(),pe.dispose(),Y.dispose(),ie.dispose(),fe.dispose(),re.dispose(),q.dispose(),q.removeEventListener("sessionstart",Is),q.removeEventListener("sessionend",Oo),Fi.stop()};function oe(R){R.preventDefault(),sa("WebGLRenderer: Context Lost."),O=!0}function ge(){sa("WebGLRenderer: Context Restored."),O=!1;let R=pt.autoReset,W=Le.enabled,ee=Le.autoUpdate,j=Le.needsUpdate,J=Le.type;X(),pt.autoReset=R,Le.enabled=W,Le.autoUpdate=ee,Le.needsUpdate=j,Le.type=J}function me(R){rt("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function qe(R){let W=R.target;W.removeEventListener("dispose",qe),mt(W)}function mt(R){Bt(R),We.remove(R)}function Bt(R){let W=We.get(R).programs;W!==void 0&&(W.forEach(function(ee){re.releaseProgram(ee)}),(R.isShaderMaterial||R.isNodeMaterial)&&re.releaseShaderCache(R))}this.renderBufferDirect=function(R,W,ee,j,J,De){W===null&&(W=dt);let Ke=J.isMesh&&J.matrixWorld.determinantAffine()<0,Fe=E0(R,W,ee,j,J);he.setMaterial(j,Ke);let Xe=ee.index,st=1;if(j.wireframe===!0){if(Xe=Y.getWireframeAttribute(ee),Xe===void 0)return;st=2}let ut=ee.drawRange,It=ee.attributes.position,et=ut.start*st,Rt=(ut.start+ut.count)*st;De!==null&&(et=Math.max(et,De.start*st),Rt=Math.min(Rt,(De.start+De.count)*st)),Xe!==null?(et=Math.max(et,0),Rt=Math.min(Rt,Xe.count)):It!=null&&(et=Math.max(et,0),Rt=Math.min(Rt,It.count));let nn=Rt-et;if(nn<0||nn===1/0)return;ie.setup(J,j,Fe,ee,Xe);let Gt,zt=Z;if(Xe!==null&&(Gt=w.get(Xe),zt=ne,zt.setIndex(Gt)),J.isMesh)j.wireframe===!0?(he.setLineWidth(j.wireframeLinewidth*$()),zt.setMode(B.LINES)):zt.setMode(B.TRIANGLES);else if(J.isLine){let Dn=j.linewidth;Dn===void 0&&(Dn=1),he.setLineWidth(Dn*$()),J.isLineSegments?zt.setMode(B.LINES):J.isLineLoop?zt.setMode(B.LINE_LOOP):zt.setMode(B.LINE_STRIP)}else J.isPoints?zt.setMode(B.POINTS):J.isSprite&&zt.setMode(B.TRIANGLES);if(J.isBatchedMesh)if(Re.get("WEBGL_multi_draw"))zt.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let Dn=J._multiDrawStarts,$e=J._multiDrawCounts,Vn=J._multiDrawCount,Nt=Xe?w.get(Xe).bytesPerElement:1,$s=We.get(j).currentProgram.getUniforms();for(let Fn=0;Fn<Vn;Fn++)$s.setValue(B,"_gl_DrawID",Fn),zt.render(Dn[Fn]/Nt,$e[Fn])}else if(J.isInstancedMesh)zt.renderInstances(et,nn,J.count);else if(ee.isInstancedBufferGeometry){let Dn=ee._maxInstanceCount!==void 0?ee._maxInstanceCount:1/0,$e=Math.min(ee.instanceCount,Dn);zt.renderInstances(et,nn,$e)}else zt.render(et,nn)};function cn(R,W,ee,j){V!==null&&R.isNodeMaterial&&V.setObject(j,R),Ae===!0&&ue.setState(R,ee,!1),R.transparent===!0&&R.side===Ot&&R.forceSinglePass===!1?(R.side=An,R.needsUpdate=!0,Bo(R,W,j),R.side=Wi,R.needsUpdate=!0,Bo(R,W,j),R.side=Ot):Bo(R,W,j)}this.compile=function(R,W,ee=null){ee===null&&(ee=R),V!==null&&V.renderStart(R,W,ee),M=ae.get(ee),M.init(W),b.push(M),ee.traverseVisible(function(J){J.isLight&&J.layers.test(W.layers)&&(M.pushLight(J),J.castShadow&&M.pushShadow(J))}),R!==ee&&R.traverseVisible(function(J){J.isLight&&J.layers.test(W.layers)&&(M.pushLight(J),J.castShadow&&M.pushShadow(J))}),M.setupLights(),V!==null&&V.updateLights(M.state.lightsArray),Ge=this.localClippingEnabled,Ae=ue.init(this.clippingPlanes,Ge),Ae===!0&&ue.setGlobalState(this.clippingPlanes,W),V!==null&&Le.render(M.state.shadowsArray,ee,W);let j=new Set;return R.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let De=J.material;if(De)if(Array.isArray(De))for(let Ke=0;Ke<De.length;Ke++){let Fe=De[Ke];cn(Fe,ee,W,J),j.add(Fe)}else cn(De,ee,W,J),j.add(De)}),M=b.pop(),V!==null&&V.renderEnd(),j},this.compileAsync=function(R,W,ee=null){let j=this.compile(R,W,ee);return new Promise(J=>{function De(){if(j.forEach(function(Ke){let Xe=We.get(Ke).currentProgram;(Xe===void 0||Xe.isReady())&&j.delete(Ke)}),j.size===0){J(R);return}setTimeout(De,10)}Re.get("KHR_parallel_shader_compile")!==null?De():setTimeout(De,10)})};let kt=null;function $n(R){kt&&kt(R)}function Is(){Fi.stop()}function Oo(){Fi.start()}let Fi=new Cm;Fi.setAnimationLoop($n),typeof self<"u"&&Fi.setContext(self),this.setAnimationLoop=function(R){kt=R,q.setAnimationLoop(R),R===null?Fi.stop():Fi.start()},q.addEventListener("sessionstart",Is),q.addEventListener("sessionend",Oo),this.render=function(R,W){if(W!==void 0&&W.isCamera!==!0){rt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;V!==null&&V.renderStart(R,W);let ee=q.enabled===!0&&q.isPresenting===!0,j=P!==null&&(k===null||ee)&&P.begin(C,k);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(q.cameraAutoUpdate===!0&&q.updateCamera(W),W=q.getCamera()),R.isScene===!0&&R.onBeforeRender(C,R,W,k),M=ae.get(R,b.length),M.init(W),M.state.textureUnits=Ye.getTextureUnits(),b.push(M),Ne.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),W.isArrayCamera?be.setFromArrayCamera(W):le.setFromProjectionMatrix(Ne,gi,W.reversedDepth),Ge=this.localClippingEnabled,Ae=ue.init(this.clippingPlanes,Ge),A=Pe.get(R,p.length),A.init(),p.push(A),this.info.render.frame++,q.enabled===!0&&q.isPresenting===!0){let Ke=C.xr.getDepthSensingMesh();Ke!==null&&Lr(Ke,W,-1/0,C.sortObjects)}Lr(R,W,0,C.sortObjects),A.finish(),V!==null&&V.updateLights(M.state.lightsArray),C.sortObjects===!0&&A.sort(we,je),vt=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,vt&&te.addToRenderList(A,R),this.info.autoReset===!0&&this.info.reset(),Ae===!0&&ue.beginShadows();let J=M.state.shadowsArray;if(Le.render(J,R,W),Ae===!0&&ue.endShadows(),(j&&P.hasRenderPass())===!1){let Ke=A.opaque,Fe=A.transmissive;if(M.setupLights(),W.isArrayCamera){let Xe=W.cameras;if(Fe.length>0)for(let st=0,ut=Xe.length;st<ut;st++){let It=Xe[st];dd(Ke,Fe,R,It)}vt&&te.render(R);for(let st=0,ut=Xe.length;st<ut;st++){let It=Xe[st];fd(A,R,It,It.viewport)}}else Fe.length>0&&dd(Ke,Fe,R,W),vt&&te.render(R),fd(A,R,W)}k!==null&&z===0&&(Ye.updateMultisampleRenderTarget(k),Ye.updateRenderTargetMipmap(k)),j&&P.end(C),R.isScene===!0&&R.onAfterRender(C,R,W),ie.resetDefaultState(),H=-1,K=null,b.pop(),b.length>0?(M=b[b.length-1],Ye.setTextureUnits(M.state.textureUnits),Ae===!0&&ue.setGlobalState(C.clippingPlanes,M.state.camera)):M=null,p.pop(),p.length>0?A=p[p.length-1]:A=null,V!==null&&V.renderEnd()};function Lr(R,W,ee,j){if(R.visible===!1)return;if(R.layers.test(W.layers)){if(R.isGroup)ee=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(W);else if(R.isLight)M.pushLight(R),R.castShadow&&M.pushShadow(R);else if(R.isSprite){let Ke=W.isArrayCamera?be:le;if(!R.frustumCulled||R.intersectsFrustum(Ke)){j&&Qe.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Ne);let Fe=pe.update(R),Xe=R.material;Xe.visible&&A.push(R,Fe,Xe,ee,Qe.z,null,W)}}else if(R.isMesh||R.isLine||R.isPoints){let Ke=W.isArrayCamera?be:le;if(!R.frustumCulled||R.intersectsFrustum(Ke)){let Fe=pe.update(R),Xe=R.material;if(j&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Qe.copy(R.boundingSphere.center)):(Fe.boundingSphere===null&&Fe.computeBoundingSphere(),Qe.copy(Fe.boundingSphere.center)),Qe.applyMatrix4(R.matrixWorld).applyMatrix4(Ne)),Array.isArray(Xe)){let st=Fe.groups;for(let ut=0,It=st.length;ut<It;ut++){let et=st[ut],Rt=Xe[et.materialIndex];Rt&&Rt.visible&&A.push(R,Fe,Rt,ee,Qe.z,et,W)}}else Xe.visible&&A.push(R,Fe,Xe,ee,Qe.z,null,W)}}}let De=R.children;for(let Ke=0,Fe=De.length;Ke<Fe;Ke++)Lr(De[Ke],W,ee,j)}function fd(R,W,ee,j){let{opaque:J,transmissive:De,transparent:Ke}=R;M.setupLightsView(ee),Ae===!0&&ue.setGlobalState(C.clippingPlanes,ee),j&&he.viewport(ce.copy(j)),J.length>0&&tc(J,W,ee),De.length>0&&tc(De,W,ee),Ke.length>0&&tc(Ke,W,ee),he.buffers.depth.setTest(!0),he.buffers.depth.setMask(!0),he.buffers.color.setMask(!0),he.setPolygonOffset(!1)}function dd(R,W,ee,j){if((ee.isScene===!0?ee.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[j.id]===void 0){let et=Re.has("EXT_color_buffer_half_float")||Re.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[j.id]=new Tn(1,1,{generateMipmaps:!0,type:et?Kn:ti,minFilter:Xi,samples:Math.max(4,Ve.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:bt.workingColorSpace})}let De=M.state.transmissionRenderTarget[j.id],Ke=j.viewport||ce;De.setSize(Ke.z*C.transmissionResolutionScale,Ke.w*C.transmissionResolutionScale);let Fe=C.getRenderTarget(),Xe=C.getActiveCubeFace(),st=C.getActiveMipmapLevel();C.setRenderTarget(De),C.getClearColor(Q),_e=C.getClearAlpha(),_e<1&&C.setClearColor(16777215,.5),C.clear(),vt&&te.render(ee);let ut=C.toneMapping;C.toneMapping=yi;let It=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),M.setupLightsView(j),Ae===!0&&ue.setGlobalState(C.clippingPlanes,j),tc(R,ee,j),Ye.updateMultisampleRenderTarget(De),Ye.updateRenderTargetMipmap(De),Re.has("WEBGL_multisampled_render_to_texture")===!1){let et=!1;for(let Rt=0,nn=W.length;Rt<nn;Rt++){let Gt=W[Rt],{object:zt,geometry:Dn,material:$e,group:Vn}=Gt;if($e.side===Ot&&zt.layers.test(j.layers)){let Nt=$e.side;$e.side=An,$e.needsUpdate=!0,pd(zt,ee,j,Dn,$e,Vn),$e.side=Nt,$e.needsUpdate=!0,et=!0}}et===!0&&(Ye.updateMultisampleRenderTarget(De),Ye.updateRenderTargetMipmap(De))}C.setRenderTarget(Fe,Xe,st),C.setClearColor(Q,_e),It!==void 0&&(j.viewport=It),C.toneMapping=ut}function tc(R,W,ee){let j=W.isScene===!0?W.overrideMaterial:null;for(let J=0,De=R.length;J<De;J++){let Ke=R[J],{object:Fe,geometry:Xe,group:st}=Ke,ut=Ke.material;ut.allowOverride===!0&&j!==null&&(ut=j),Fe.layers.test(ee.layers)&&pd(Fe,W,ee,Xe,ut,st)}}function pd(R,W,ee,j,J,De){V!==null&&J.isNodeMaterial&&V.setObject(R,J),R.onBeforeRender(C,W,ee,j,J,De),R.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),J.onBeforeRender(C,W,ee,j,R,De),J.transparent===!0&&J.side===Ot&&J.forceSinglePass===!1?(J.side=An,J.needsUpdate=!0,C.renderBufferDirect(ee,W,j,J,R,De),J.side=Wi,J.needsUpdate=!0,C.renderBufferDirect(ee,W,j,J,R,De),J.side=Ot):C.renderBufferDirect(ee,W,j,J,R,De),R.onAfterRender(C,W,ee,j,J,De)}function md(R){let W=0;for(let ee of R)ee.texture!==null&&W++;return W}function Bo(R,W,ee){W.isScene!==!0&&(W=dt);let j=We.get(R),J=M.state.lights,De=M.state.shadowsArray,Ke=J.state.version,Fe=re.getParameters(R,J.state,De,W,ee,M.state.lightProbeGridArray),Xe=re.getProgramCacheKey(Fe),st=j.programs;j.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?W.environment:null,j.fog=W.fog;let ut=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;j.envMap=N.get(R.envMap||j.environment,ut),j.envMapRotation=j.environment!==null&&R.envMap===null?W.environmentRotation:R.envMapRotation,st===void 0&&(R.addEventListener("dispose",qe),st=new Map,j.programs=st,j.programVariants=new Map);let It=st.get(Xe);if(It!==void 0){if(j.currentProgram===It&&j.lightsStateVersion===Ke)return xd(R,Fe),It}else Fe.uniforms=re.getUniforms(R),V!==null&&R.isNodeMaterial&&V.build(R,ee,Fe),R.onBeforeCompile(Fe,C),It=re.acquireProgram(Fe,Xe),st.set(Xe,It),j.uniforms=Fe.uniforms;let et=j.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(et.clippingPlanes=ue.uniform),xd(R,Fe),j.needsLights=w0(R),j.lightsStateVersion=Ke,j.needsLights&&(et.ambientLightColor.value=J.state.ambient,et.sunLights.value=J.state.sun,et.sunLightShadows.value=J.state.sunShadow,et.directionalLights.value=J.state.directional,et.directionalLightShadows.value=J.state.directionalShadow,et.spotLights.value=J.state.spot,et.spotLightShadows.value=J.state.spotShadow,et.rectAreaLights.value=J.state.rectArea,et.ltc_1.value=J.state.rectAreaLTC1,et.ltc_2.value=J.state.rectAreaLTC2,et.pointLights.value=J.state.point,et.pointLightShadows.value=J.state.pointShadow,et.hemisphereLights.value=J.state.hemi,et.sunShadowMatrix.value=J.state.sunShadowMatrix,et.sunShadowCascade.value=J.state.sunShadowCascade,et.directionalShadowMatrix.value=J.state.directionalShadowMatrix,et.spotLightMatrix.value=J.state.spotLightMatrix,et.spotLightMap.value=J.state.spotLightMap,et.pointShadowMatrix.value=J.state.pointShadowMatrix),j.numLightProbeGrids=md(M.state.lightProbeGridArray),j.currentProgram=It,j.uniformsList=null,It}function S0(R,W,ee,j,J){let De=We.get(R),Ke=De.currentProgram.id+","+j+","+J,Fe=De.programVariants.get(Ke);return Fe===void 0?(Fe=Bo(R,W,ee),De.programVariants.set(Ke,Fe)):(De.currentProgram=Fe,De.uniformsList=null,De.outputColorSpace=j,De.toneMapping=J),Fe}function gd(R){if(R.uniformsList===null){let W=R.currentProgram.getUniforms();R.uniformsList=wo.seqWithValue(W.seq,R.uniforms)}return R.uniformsList}function xd(R,W){let ee=We.get(R);ee.outputColorSpace=W.outputColorSpace,ee.batching=W.batching,ee.batchingColor=W.batchingColor,ee.instancing=W.instancing,ee.instancingColor=W.instancingColor,ee.instancingMorph=W.instancingMorph,ee.skinning=W.skinning,ee.morphTargets=W.morphTargets,ee.morphNormals=W.morphNormals,ee.morphColors=W.morphColors,ee.morphTargetsCount=W.morphTargetsCount,ee.numClippingPlanes=W.numClippingPlanes,ee.numIntersection=W.numClipIntersection,ee.vertexAlphas=W.vertexAlphas,ee.vertexTangents=W.vertexTangents,ee.toneMapping=W.toneMapping}function E0(R,W,ee,j,J){W.isScene!==!0&&(W=dt),Ye.resetTextureUnits();let De=W.fog,Ke=j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial?W.environment:null,Fe=k===null?C.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:bt.workingColorSpace,Xe=j.isMeshStandardMaterial||j.isMeshLambertMaterial&&!j.envMap||j.isMeshPhongMaterial&&!j.envMap,st=N.get(j.envMap||Ke,Xe),ut=j.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,It=!!ee.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),et=!!ee.morphAttributes.position,Rt=!!ee.morphAttributes.normal,nn=!!ee.morphAttributes.color,Gt=yi;j.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(Gt=C.toneMapping);let zt=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,Dn=zt!==void 0?zt.length:0,$e=We.get(j),Vn=M.state.lights;if(Ae===!0&&(Ge===!0||R!==K)){let Yt=R===K&&j.id===H;ue.setState(j,R,Yt)}let Nt=!1,$s=!1;j.version===$e.__version?$e.needsLights&&$e.lightsStateVersion!==Vn.state.version||J.isBatchedMesh&&$e.batching===!1||!J.isBatchedMesh&&$e.batching===!0||J.isBatchedMesh&&$e.batchingColor===!0&&J._colorsTexture===null||J.isBatchedMesh&&$e.batchingColor===!1&&J._colorsTexture!==null||J.isInstancedMesh&&$e.instancing===!1||!J.isInstancedMesh&&$e.instancing===!0||J.isSkinnedMesh&&$e.skinning===!1||!J.isSkinnedMesh&&$e.skinning===!0||J.isInstancedMesh&&$e.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&$e.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&$e.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&$e.instancingMorph===!1&&J.morphTexture!==null||$e.envMap!==st||j.fog===!0&&$e.fog!==De||$e.numClippingPlanes!==void 0&&($e.numClippingPlanes!==ue.numPlanes||$e.numIntersection!==ue.numIntersection)||$e.vertexAlphas!==ut||$e.vertexTangents!==It||$e.morphTargets!==et||$e.morphNormals!==Rt||$e.morphColors!==nn||$e.morphTargetsCount!==Dn||$e.numLightProbeGrids!==md(M.state.lightProbeGridArray)?Nt=!0:($e.outputColorSpace!==Fe||$e.toneMapping!==Gt)&&($s=!0):(Nt=!0,$e.__version=j.version);let Fn=$e.currentProgram;(Nt===!0||$s===!0)&&(Fn=$s===!0?S0(j,W,J,Fe,Gt):Bo(j,W,J),V&&j.isNodeMaterial&&V.onUpdateProgram(j,Fn,$e));let nc=!1,Ps=!1,js=!1,Lt=Fn.getUniforms(),Mn=$e.uniforms;if(he.useProgram(Fn.program)&&(nc=!0,Ps=!0,js=!0),j.id!==H&&(H=j.id,Ps=!0),nc||K!==R){he.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Lt.setValue(B,"projectionMatrix",R.projectionMatrix),Lt.setValue(B,"viewMatrix",R.matrixWorldInverse);let dn=Lt.map.cameraPosition;dn!==void 0&&dn.setValue(B,at.setFromMatrixPosition(R.matrixWorld)),Ve.logarithmicDepthBuffer&&Lt.setValue(B,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Lt.setValue(B,"isOrthographic",R.isOrthographicCamera===!0),K!==R&&(K=R,Ps=!0,js=!0)}if($e.needsLights&&(Vn.state.sunShadowMap.length>0&&Lt.setValue(B,"sunShadowMap",Vn.state.sunShadowMap,Ye),Vn.state.directionalShadowMap.length>0&&Lt.setValue(B,"directionalShadowMap",Vn.state.directionalShadowMap,Ye),Vn.state.spotShadowMap.length>0&&Lt.setValue(B,"spotShadowMap",Vn.state.spotShadowMap,Ye),Vn.state.pointShadowMap.length>0&&Lt.setValue(B,"pointShadowMap",Vn.state.pointShadowMap,Ye)),J.isSkinnedMesh){Lt.setOptional(B,J,"bindMatrix"),Lt.setOptional(B,J,"bindMatrixInverse");let Yt=J.skeleton;Yt&&(Yt.boneTexture===null&&Yt.computeBoneTexture(),Lt.setValue(B,"boneTexture",Yt.boneTexture,Ye))}J.isBatchedMesh&&(Lt.setOptional(B,J,"batchingTexture"),Lt.setValue(B,"batchingTexture",J._matricesTexture,Ye),Lt.setOptional(B,J,"batchingIdTexture"),Lt.setValue(B,"batchingIdTexture",J._indirectTexture,Ye),Lt.setOptional(B,J,"batchingColorTexture"),J._colorsTexture!==null&&Lt.setValue(B,"batchingColorTexture",J._colorsTexture,Ye));let Ti=ee.morphAttributes;if((Ti.position!==void 0||Ti.normal!==void 0||Ti.color!==void 0)&&F.update(J,ee,Fn),(Ps||$e.receiveShadow!==J.receiveShadow)&&($e.receiveShadow=J.receiveShadow,Lt.setValue(B,"receiveShadow",J.receiveShadow)),(j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial)&&j.envMap===null&&W.environment!==null&&(Mn.envMapIntensity.value=W.environmentIntensity),Mn.dfgLUT!==void 0&&(Mn.dfgLUT.value=W1()),Ps){if(Lt.setValue(B,"toneMappingExposure",C.toneMappingExposure),$e.needsLights&&T0(Mn,js),De&&j.fog===!0&&Se.refreshFogUniforms(Mn,De),Se.refreshMaterialUniforms(Mn,j,ve,Be,M.state.transmissionRenderTarget[R.id]),$e.needsLights&&$e.numLightProbeGrids>0){let Yt=_,dn=0;for(let Ui of M.state.lightProbeGridArray)Ui.texture!==null&&(Yt.textures[dn]=Ui.texture,Yt.min[dn]=Ui.boundingBox.min,Yt.max[dn]=Ui.boundingBox.max,Yt.resolution[dn]=Ui.resolution,Yt.intensity[dn]=Ui.intensity,dn++);for(let Ui in Yt)Yt[Ui].length=dn;Mn.probesSH.value=Yt.textures,Mn.probesMin.value=Yt.min,Mn.probesMax.value=Yt.max,Mn.probesResolution.value=Yt.resolution,Mn.probesIntensity.value=Yt.intensity}wo.upload(B,gd($e),Mn,Ye)}if(j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(wo.upload(B,gd($e),Mn,Ye),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Lt.setValue(B,"center",J.center),Lt.setValue(B,"modelViewMatrix",J.modelViewMatrix),Lt.setValue(B,"normalMatrix",J.normalMatrix),Lt.setValue(B,"modelMatrix",J.matrixWorld),j.uniformsGroups!==void 0){let Yt=j.uniformsGroups;for(let dn=0,Ui=Yt.length;dn<Ui;dn++){let _d=Yt[dn];fe.update(_d,Fn),fe.bind(_d,Fn)}}return Fn}function T0(R,W){R.ambientLightColor.needsUpdate=W,R.sunLights.needsUpdate=W,R.sunLightShadows.needsUpdate=W,R.directionalLights.needsUpdate=W,R.directionalLightShadows.needsUpdate=W,R.pointLights.needsUpdate=W,R.pointLightShadows.needsUpdate=W,R.spotLights.needsUpdate=W,R.spotLightShadows.needsUpdate=W,R.rectAreaLights.needsUpdate=W,R.hemisphereLights.needsUpdate=W}function w0(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(R,W,ee){let j=We.get(R);j.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),We.get(R.texture).__webglTexture=W,We.get(R.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:ee,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,W){let ee=We.get(R);ee.__webglFramebuffer=W,ee.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(R,W=0,ee=0){k=R,U=W,z=ee;let j=null,J=!1,De=!1;if(R){let Fe=We.get(R);if(Fe.__useDefaultFramebuffer!==void 0){he.bindFramebuffer(B.FRAMEBUFFER,Fe.__webglFramebuffer),ce.copy(R.viewport),de.copy(R.scissor),Ie=R.scissorTest,he.viewport(ce),he.scissor(de),he.setScissorTest(Ie),H=-1;return}else if(Fe.__webglFramebuffer===void 0)Ye.setupRenderTarget(R);else if(Fe.__hasExternalTextures)Ye.rebindTextures(R,We.get(R.texture).__webglTexture,We.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let ut=R.depthTexture;if(Fe.__boundDepthTexture!==ut){if(ut!==null&&We.has(ut)&&(R.width!==ut.image.width||R.height!==ut.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ye.setupDepthRenderbuffer(R)}}let Xe=R.texture;(Xe.isData3DTexture||Xe.isDataArrayTexture||Xe.isCompressedArrayTexture)&&(De=!0);let st=We.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(st[W])?j=st[W][ee]:j=st[W],J=!0):R.samples>0&&Ye.useMultisampledRTT(R)===!1?j=We.get(R).__webglMultisampledFramebuffer:Array.isArray(st)?j=st[ee]:j=st,ce.copy(R.viewport),de.copy(R.scissor),Ie=R.scissorTest}else ce.copy(Ce).multiplyScalar(ve).round(),de.copy(Ze).multiplyScalar(ve).round(),Ie=Je;if(ee!==0&&(j=S),he.bindFramebuffer(B.FRAMEBUFFER,j)&&he.drawBuffers(R,j),he.viewport(ce),he.scissor(de),he.setScissorTest(Ie),J){let Fe=We.get(R.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+W,Fe.__webglTexture,ee)}else if(De){let Fe=W;for(let Xe=0;Xe<R.textures.length;Xe++){let st=We.get(R.textures[Xe]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Xe,st.__webglTexture,ee,Fe)}}else if(R!==null&&ee!==0){let Fe=We.get(R.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Fe.__webglTexture,ee)}H=-1};function vd(R){let W=We.get(R);return(W.__readFormat!==R.format||W.__readType!==R.type)&&(W.__readFormat=R.format,W.__readType=R.type,W.__formatReadable=Ve.textureFormatReadable(R.format),W.__typeReadable=Ve.textureTypeReadable(R.type)),W}this.readRenderTargetPixels=function(R,W,ee,j,J,De,Ke,Fe=0){if(!(R&&R.isWebGLRenderTarget)){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Xe=We.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ke!==void 0&&(Xe=Xe[Ke]),Array.isArray(Xe)&&(Xe=Xe[0]),Xe){let st=he.getBoundFramebuffer(B.READ_FRAMEBUFFER);he.bindFramebuffer(B.READ_FRAMEBUFFER,Xe);try{let ut=R.textures[Fe],It=ut.format,et=ut.type;R.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Fe);let Rt=vd(ut);if(Rt.__formatReadable===!1){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Rt.__typeReadable===!1){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=R.width-j&&ee>=0&&ee<=R.height-J&&B.readPixels(W,ee,j,J,se.convert(It),se.convert(et),De)}finally{he.bindFramebuffer(B.READ_FRAMEBUFFER,st)}}},this.readRenderTargetPixelsAsync=async function(R,W,ee,j,J,De,Ke,Fe=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Xe=We.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ke!==void 0&&(Xe=Xe[Ke]),Array.isArray(Xe)&&(Xe=Xe[0]),Xe)if(W>=0&&W<=R.width-j&&ee>=0&&ee<=R.height-J){let st=he.getBoundFramebuffer(B.READ_FRAMEBUFFER);he.bindFramebuffer(B.READ_FRAMEBUFFER,Xe);let ut=R.textures[Fe],It=ut.format,et=ut.type;R.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Fe);let Rt=vd(ut);if(Rt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Rt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let nn=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,nn),B.bufferData(B.PIXEL_PACK_BUFFER,De.byteLength,B.STREAM_READ),B.readPixels(W,ee,j,J,se.convert(It),se.convert(et),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),he.bindFramebuffer(B.READ_FRAMEBUFFER,st);let Gt=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await jp(B,Gt,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,nn),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,De),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(nn),B.deleteSync(Gt),De}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,W=null,ee=0){let j=Math.pow(2,-ee),J=Math.floor(R.image.width*j),De=Math.floor(R.image.height*j),Ke=W!==null?W.x:0,Fe=W!==null?W.y:0;Ye.setTexture2D(R,0),he.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,ee,0,0,Ke,Fe,J,De),he.unbindTexture()},this.copyTextureToTexture=function(R,W,ee=null,j=null,J=0,De=0){let Ke,Fe,Xe,st,ut,It,et,Rt,nn,Gt=R.isCompressedTexture?R.mipmaps[De]:R.image;if(ee!==null)Ke=ee.max.x-ee.min.x,Fe=ee.max.y-ee.min.y,Xe=ee.isBox3?ee.max.z-ee.min.z:1,st=ee.min.x,ut=ee.min.y,It=ee.isBox3?ee.min.z:0;else{let Lt=Math.pow(2,-J);Ke=Math.floor(R.width*Lt),Fe=Math.floor(R.height*Lt),R.isDataArrayTexture?Xe=Gt.depth:R.isData3DTexture?Xe=Math.floor(Gt.depth*Lt):Xe=1,st=0,ut=0,It=0}j!==null?(et=j.x,Rt=j.y,nn=j.z):(et=0,Rt=0,nn=0);let zt=se.convert(W.format),Dn=se.convert(W.type),$e;W.isData3DTexture?(Ye.setTexture3D(W,0),$e=B.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(Ye.setTexture2DArray(W,0),$e=B.TEXTURE_2D_ARRAY):(Ye.setTexture2D(W,0),$e=B.TEXTURE_2D),he.activeTexture(B.TEXTURE0),he.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,W.flipY),he.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),he.pixelStorei(B.UNPACK_ALIGNMENT,W.unpackAlignment);let Vn=he.getParameter(B.UNPACK_ROW_LENGTH),Nt=he.getParameter(B.UNPACK_IMAGE_HEIGHT),$s=he.getParameter(B.UNPACK_SKIP_PIXELS),Fn=he.getParameter(B.UNPACK_SKIP_ROWS),nc=he.getParameter(B.UNPACK_SKIP_IMAGES);he.pixelStorei(B.UNPACK_ROW_LENGTH,Gt.width),he.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Gt.height),he.pixelStorei(B.UNPACK_SKIP_PIXELS,st),he.pixelStorei(B.UNPACK_SKIP_ROWS,ut),he.pixelStorei(B.UNPACK_SKIP_IMAGES,It);let Ps=R.isDataArrayTexture||R.isData3DTexture,js=W.isDataArrayTexture||W.isData3DTexture;if(R.isDepthTexture){let Lt=We.get(R),Mn=We.get(W),Ti=We.get(Lt.__renderTarget),Yt=We.get(Mn.__renderTarget);he.bindFramebuffer(B.READ_FRAMEBUFFER,Ti.__webglFramebuffer),he.bindFramebuffer(B.DRAW_FRAMEBUFFER,Yt.__webglFramebuffer);for(let dn=0;dn<Xe;dn++)Ps&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,We.get(R).__webglTexture,J,It+dn),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,We.get(W).__webglTexture,De,nn+dn)),B.blitFramebuffer(st,ut,st+Ke,ut+Fe,et,Rt,et+Ke,Rt+Fe,B.DEPTH_BUFFER_BIT,B.NEAREST);he.bindFramebuffer(B.READ_FRAMEBUFFER,null),he.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(J!==0||R.isRenderTargetTexture||We.has(R)){let Lt=We.get(R),Mn=We.get(W);he.bindFramebuffer(B.READ_FRAMEBUFFER,I),he.bindFramebuffer(B.DRAW_FRAMEBUFFER,L);for(let Ti=0;Ti<Xe;Ti++)Ps?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Lt.__webglTexture,J,It+Ti):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Lt.__webglTexture,J),js?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Mn.__webglTexture,De,nn+Ti):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Mn.__webglTexture,De),J!==0?B.blitFramebuffer(st,ut,st+Ke,ut+Fe,et,Rt,et+Ke,Rt+Fe,B.COLOR_BUFFER_BIT,B.NEAREST):js?B.copyTexSubImage3D($e,De,et,Rt,nn+Ti,st,ut,Ke,Fe):B.copyTexSubImage2D($e,De,et,Rt,st,ut,Ke,Fe);he.bindFramebuffer(B.READ_FRAMEBUFFER,null),he.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else js?R.isDataTexture||R.isData3DTexture?B.texSubImage3D($e,De,et,Rt,nn,Ke,Fe,Xe,zt,Dn,Gt.data):W.isCompressedArrayTexture?B.compressedTexSubImage3D($e,De,et,Rt,nn,Gt.width,Gt.height,Xe,zt,Gt.data):B.texSubImage3D($e,De,et,Rt,nn,Ke,Fe,Xe,zt,Dn,Gt):R.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,De,et,Rt,Ke,Fe,zt,Dn,Gt.data):R.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,De,et,Rt,Gt.width,Gt.height,zt,Gt.data):B.texSubImage2D(B.TEXTURE_2D,De,et,Rt,Ke,Fe,zt,Dn,Gt);he.pixelStorei(B.UNPACK_ROW_LENGTH,Vn),he.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Nt),he.pixelStorei(B.UNPACK_SKIP_PIXELS,$s),he.pixelStorei(B.UNPACK_SKIP_ROWS,Fn),he.pixelStorei(B.UNPACK_SKIP_IMAGES,nc),De===0&&W.generateMipmaps===!0&&W.mipmapsAutoUpdate===!0&&B.generateMipmap($e),he.unbindTexture()},this.initRenderTarget=function(R){We.get(R).__webglFramebuffer===void 0&&Ye.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Ye.setTextureCube(R,0):R.isData3DTexture?Ye.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Ye.setTexture2DArray(R,0):Ye.setTexture2D(R,0),he.unbindTexture()},this.resetState=function(){U=0,z=0,k=null,he.reset(),ie.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=bt._getDrawingBufferColorSpace(e),t.unpackColorSpace=bt._getUnpackColorSpace()}};var Xs=(i,e,t)=>(t=Math.min(1,Math.max(0,(t-i)/(e-i))),t*t*(3-2*t)),X1=new G(.8,.36,.3).normalize(),Ki=i=>26*Math.sin(i*.0061)+38*Math.sin(i*.0019+.4)-14.8,Rn=i=>.1586*Math.cos(i*.0061)+.0722*Math.cos(i*.0019+.4),Ct={fin:new xe(1e6,0),orn:1,fiss:Array.from({length:6},()=>new yt(-1e6,2.4,1,0)),gouf:-1e6},ni=(i,e)=>Ct.fin.y*Xs(Ct.fin.x-280,Ct.fin.x-40,e)+1.5*Math.sin(i*.011+1)*Math.sin(e*.013)+2.4*Math.sin(e*.0052+i*.003),q1=i=>{let e=Math.abs(i),t=(n,s)=>Math.exp(-(((e-n)/s)**2));return Ct.orn*(-.17*t(.82,.3)+.05*t(0,.5)+.24*t(3.7,.55))+.12*Xs(3.4,4.6,e)},gf=i=>1.1*Math.sin(i*1.3)+.6*Math.sin(i*3.1+1),lu=(i,e)=>{let t=i-Ki(e),n=0,s=0;for(let a of Ct.fiss)if(a.w>.01){let c=a.y*a.w;n=Math.max(n,38*(1-Xs(c*.55,c,Math.abs(e-a.x+gf(i+a.x))))*Xs(-.5,.2,a.z*t));let l=e-a.x;Math.abs(l)<c+11&&(s+=a.w*Xs(-.3,1.2,a.z*t)*(l<0?1.1*Xs(-c-10,-c,l):-1.7*(1-Xs(c,c+10,l))))}n<1&&(n+=s);let r=Ct.gouf+3*gf(i*.35)+gf(i),o=70*(1-Xs(r-5,r,e));return o>.01?Math.max(n,o):n},Es=(i,e)=>ni(i,e)+q1((i-Ki(e))*Math.cos(Math.atan(Rn(e)))),Cn=(i,e)=>Es(i,e)-(Ct.gouf>-1e5||Ct.fiss[0].x>-1e5?lu(i,e):0),Ue={t:{value:0},cam:{value:new G},tor:{value:new yt(0,0,300,20)},eclair:{value:new yt},vent:{value:1},camion:{value:new yt(0,0,0,0)},pads:{value:[new G,new G,new G,new G]},bruit:{value:null},dens:{value:.0021},th:{value:0},fin:{value:Ct.fin},fiss:{value:Ct.fiss},gouf:{value:-1e6},front:{value:new yt(0,1,-1e6,30)},mt:{value:new yt(1,.17,0,0)},sun:{value:X1.clone()},swk:{value:1},azB:{value:new xe(.93,.37)},volc:{value:new yt(0,1,0,0)},hzA:{value:new Oe},hzB:{value:new Oe},hzC:{value:new Oe},nuA:{value:new Oe},nuB:{value:new Oe},nuC:{value:new Oe},pouc:{value:new Oe},vegA:{value:new Oe(1,1,1)},vegK:{value:new xe(0,1)}},Di=`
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
`,uu=xt;uu.fog_pars_vertex=`#ifdef USE_FOG
varying vec3 vFW;
#endif`;uu.fog_vertex=`#ifdef USE_FOG
vec4 fw_=vec4(transformed,1.);
#ifdef USE_INSTANCING
fw_=instanceMatrix*fw_;
#endif
vFW=(modelMatrix*fw_).xyz;
#endif`;uu.fog_pars_fragment=`#ifdef USE_FOG
varying vec3 vFW;
`+Di+`
#endif`;uu.fog_fragment=`#ifdef USE_FOG
vec3 fd=vFW-cameraPosition;float fl=length(fd);float nh=exp(-max(0.,vFW.y-2.)*.012);
float dT=th<.5?length(vFW.xz-tor.xy):max(0.,dF(vFW.xz))*2.6+30.;float pou=th>2.5&&th<3.5?exp(-max(0.,vFW.z-gouf)*.05)*.6*step(-1e5,gouf):exp(-dT*.016)*.9;
float ff=1.-exp(-fl*dens*(.55+.6*nh)*(1.+1.2*pou));gl_FragColor.rgb=mix(gl_FragColor.rgb,horizon(fd),ff);
gl_FragColor.rgb=mix(gl_FragColor.rgb,pouc,clamp(pou*nh*smoothstep(4.,90.,fl),0.,.85));
if(th>2.5&&th<3.5)gl_FragColor.rgb*=mix(1.,.07+.93*smoothstep(-20.,-1.5,vFW.y-Hh(vFW.xz)),exp(-fl*.0042));
#endif`;function Tt(i,e={}){return i.onBeforeCompile=t=>{for(let n in Ue)t.uniforms[n]=Ue[n];if(Object.assign(t.uniforms,e.u||{}),e.v||e.vp){t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
`+Di+(e.vp||""));for(let n in e.v||{})t.vertexShader=t.vertexShader.replace(n,e.v[n])}e.fp&&(t.fragmentShader=t.fragmentShader.replace("void main() {",e.fp+`
void main() {`));for(let n in e.f||{})t.fragmentShader=t.fragmentShader.replace(n,e.f[n])},i.customProgramCacheKey=()=>e.k||"w",i}var Y1=new _s,sn=(i,e,t=1,n=8)=>new Promise((s,r)=>Y1.load("tex/"+i,o=>{o.wrapS=o.wrapT=jn,e&&(o.colorSpace=Vt),o.anisotropy=n,s(o)},void 0,r));async function Hm(i,e){let[t,n,s,r,o]=await Promise.all([sn("bruit.png"),sn("terre.jpg",1),sn("terre_n.jpg"),sn("champ.jpg",1),sn("ble.webp",1)]);Ue.bruit.value=t;let a=P=>{let C=[];for(let[O,V,S]of P)for(let I=0;I<S;I++)C.push(O+(V-O)*I/S);return C.push(P[P.length-1][1]),C},c=a([[-1500,-300,6],[-300,-60,10],[-60,-12,12],[-12,-5,10],[-5,5,e>1?70:40],[5,12,10],[12,60,12],[60,300,10],[300,1500,6]]),l=a([[-1400,-300,7],[-300,-60,14],[-60,-16,24],[-16,40,e>1?230:130],[40,110,110],[110,300,50],[300,1600,14]]),u=[],h=[];for(let P of l)for(let C of c)u.push(C,0,P);let f=c.length;for(let P=0;P<l.length-1;P++)for(let C=0;C<f-1;C++){let O=P*f+C;h.push(O,O+f,O+1,O+1,O+f,O+f+1)}let d=new gt;d.setAttribute("position",new nt(u,3)),d.setAttribute("normal",new nt(u.map((P,C)=>C%3===1?1:0),3)),d.setIndex(h);let m={value:0},v={terre:{value:n},terreN:{value:s},champ:{value:r},uZ:m},g=new St(d,Tt(new Pt({roughness:.95}),{k:"sol",u:v,vp:"uniform float uZ;uniform sampler2D terreN;varying vec3 vP;varying float vD;varying float vC;float ht(vec2 p){float d=dRoute(p);float n=textureLod(terreN,p*.22,1.).b-.5;return Hh(p)+prof(d)+n*mt.y*smoothstep(5.,3.,abs(d))+n*(th<.5?.05:th>3.5?.22:th>2.5?.03:th>1.5?.34:.16)*smoothstep(3.6,6.,abs(d))-creu(p);}",v:{"#include <beginnormal_vertex>":"vec2 wp=vec2(position.x,position.z+uZ);wp.x+=Rz(wp.y);float e_=.12+.004*length(wp-cam.xz);vec3 objectNormal=normalize(vec3(ht(wp-vec2(e_,0.))-ht(wp+vec2(e_,0.)),2.*e_,ht(wp-vec2(0.,e_))-ht(wp+vec2(0.,e_))));","#include <begin_vertex>":"vec3 transformed=vec3(wp.x,ht(wp),wp.y);vP=transformed;vD=dRoute(wp);vC=creu(wp);"},fp:"uniform sampler2D terre,terreN,champ;varying vec3 vP;varying float vD;varying float vC;vec3 tN;float hT;vec3 lave;float hum;float orn_(float a){return gs(a,.82,.34);}",f:{"#include <map_fragment>":`vec2 p=vP.xz;float a=abs(vD);float n1=texture2D(bruit,p*.021).r,n2=texture2D(bruit,p*.11).r;
   vec4 tn=texture2D(terreN,p*.22);vec4 tn2=texture2D(terreN,p.yx*.071+.3);hT=tn.b;vec3 te=texture2D(terre,p*.22).rgb;lave=vec3(0.);hum=0.;if(th<.5){te*=.85+2.1*texture2D(terre,p.yx*.071).r;te=mix(vec3(dot(te,vec3(.4,.45,.15))),te,.78)*vec3(1.42,1.36,1.28);
   float orn=gs(a,.82,.30);te=mix(te,te*vec3(.62,.60,.60),orn*.55);te=mix(te,te*1.35+vec3(.03,.018,.008),gs(a,0.,.42)*.5+gs(a,1.75,.5)*.35);}
   else if(mt.z>.5){/* route goudronn\xE9e : bande us\xE9e, traces, sable qui gagne les bords */te*=1.25+.9*(n1-.5);te=mix(te,te*.72,gs(a,.9,.5)*.6);float us=smoothstep(.25,.6,n2+.35*n1);float li=(1.-smoothstep(.055,.075,a))*step(.45,fract(p.y/7.))+(1.-smoothstep(.05,.07,abs(a-3.05)));te=mix(te,vec3(.62,.58,.50),li*us*.8);}
   else if(th>3.5){te=mix(te*.86,te*vec3(.52,.54,.58),orn_(a));te=mix(te,te*vec3(.72,.66,.60),gs(a,0.,.6)*.35*n1);}
   else{te=te*vec3(2.5,2.25,2.1);te=mix(te,te*.55,gs(a,.82,.30)*.6);}
   vec3 ch=texture2D(champ,p*.13).rgb*(.55+.6*n1);if(th<.5){float far=smoothstep(18.,90.,length(p-cam.xz));float og=texture2D(bruit,p*.0035+vec2(t*.045,t*.018)).r;ch=mix(vec3(dot(ch,vec3(.35,.5,.15))),ch,.78);ch*=mix(.30,.60+.48*smoothstep(.35,.8,og),far);}else ch*=th>3.5?1.05:th>2.5?.95:th>1.5?1.15:1.05;
   float m=smoothstep(3.1,4.3,a+(n2-.5)*1.6+(hT-.5)*.8);for(int i=0;i<4;i++)if(pads[i].z>0.)m*=smoothstep(pads[i].z*.8,pads[i].z,length(p-pads[i].xy)+n2*3.);
   if(th>.5&&th<1.5){hum=smoothstep(.45,.75,n1)*.8;}
   if(th>1.5&&th<2.5){float la=texture2D(bruit,p*.012+.2).b;float lb=texture2D(bruit,p*.05).b;float ve=smoothstep(.955,.995,la+.05*(lb-.5))*smoothstep(7.,16.,a);float pu=.65+.35*sin(t*.8+n1*20.);lave=vec3(2.6,.52,.06)*ve*pu+vec3(.55,.06,.01)*smoothstep(.90,.985,la)*smoothstep(6.,16.,a)*.5;}
   diffuseColor.rgb=mix(te,ch,m);if(vC>.05){float pf=clamp(vC*.05,0.,1.);diffuseColor.rgb=mix(texture2D(terre,vec2(p.x*.2,vP.y*.2)).rgb*vec3(.75,.6,.5),vec3(0.),smoothstep(0.,.55,pf));}tN=vec3((tn.rg-.5)*2.+(tn2.rg-.5)*1.1,0.)*(1.-.75*m)*(1.-smoothstep(25.,120.,length(p-cam.xz))*.6);`,"#include <normal_fragment_maps>":"vec3 wn=normalize(vNormal_());","#include <roughnessmap_fragment>":"float roughnessFactor=mix(roughness,.34,hum);","#include <emissivemap_fragment>":"totalEmissiveRadiance+=lave;"}})),x=g.material.onBeforeCompile;g.material.onBeforeCompile=P=>{x(P),P.fragmentShader=P.fragmentShader.replace("vec3 wn=normalize(vNormal_());","vec3 wn=inverseTransformDirection(normal,viewMatrix);wn=normalize(wn+vec3(tN.x,0.,-tN.y)*.85);normal=normalize((viewMatrix*vec4(wn,0.)).xyz);")},g.frustumCulled=!1,g.receiveShadow=!0,i.add(g);let y=(P=>()=>(P=P*16807%2147483647)/2147483647)(77),T=`attribute vec4 ins;uniform float cote;uniform float av;uniform vec2 vegK;varying float vH;varying float vT;
  vec2 place(out float s){vec2 c=cam.xz+vec2(0.);vec2 dirC=normalize(vec2(-viewMatrix[0].z,-viewMatrix[2].z)+1e-5);c+=dirC*cote*av;vec2 p=mod(ins.xy*cote-c+cote*.5,cote)-cote*.5+c;float d=abs(dRoute(p));float n=textureLod(bruit,p*.11,0.).r;s=smoothstep(3.55,4.7,d+(n-.5)*1.7);for(int i=0;i<4;i++)if(pads[i].z>0.)s*=smoothstep(pads[i].z*.86,pads[i].z,length(p-pads[i].xy)+n*2.);return p;}
  vec3 couche(vec2 p,float h,float k){vec2 v=ventAt(p);float g=textureLod(bruit,p*.0042-v*t*.030,0.).r;float g2=textureLod(bruit,p*.03-v*t*.16,0.).r;float b=(.10+.50*smoothstep(.3,.85,g)+.20*g2)*vent;b=min(b*length(v),1.25);float e=exp(-dot(p-camion.xy,p-camion.xy)*.30)*camion.z;vec2 q=v/(length(v)+.01);float hh=pow(h,1.6);vT=g;return vec3(q.x*b*hh*.95,-(b*b*.42+e*.8)*h*k,q.y*b*hh*.95);}`,_=[],A=[],M=[];function p(P,C,O,V,S,I){let L=new Pi;L.index=P.index;for(let k in P.attributes)L.setAttribute(k,P.attributes[k]);let U=new Float32Array(O*4);for(let k=0;k<O;k++)U[k*4]=y(),U[k*4+1]=y(),U[k*4+2]=y()*6.283,U[k*4+3]=y();L.setAttribute("ins",new gn(U,4)),L.instanceCount=O;let z=new St(L,C);return z.frustumCulled=!1,z.receiveShadow=I,i.add(z),_.push(z.geometry),(C.alphaTest?M:A).push(z),z}{let P=[],C=[],O=[],V=[],S=e>1?8:6;for(let U=0;U<S;U++){let z=y()*6.28,k=Math.sqrt(y())*.46,H=Math.cos(z)*k,K=Math.sin(z)*k,ce=.8+y()*.32,de=y()*6.28,Ie=.0075,Q=Math.cos(de)*Ie,_e=Math.sin(de)*Ie,Te=(y()-.5)*.16,Be=(y()-.5)*.16,ve=.75+y()*.4,we=P.length/3;for(let je=0;je<3;je++){let Ce=je/2*.84,Ze=1-Ce*.4;for(let Je of[-1,1])P.push(H+Te*Ce*Ce+Q*Je*Ze,ce*Ce,K+Be*Ce*Ce+_e*Je*Ze),C.push(ve*(.1+.42*Ce),ve*(.065+.285*Ce),ve*(.03+.115*Ce))}V.push(we,we+1,we+2,we+2,we+1,we+3,we+2,we+3,we+4,we+4,we+3,we+5);for(let je of[0,1]){let Ce=Math.cos(de+je*1.57)*.0135,Ze=Math.sin(de+je*1.57)*.0135;we=P.length/3;for(let[Je,le]of[[.79,0],[.87,-1],[.87,1],[1.06,0]]){P.push(H+Te*Je*Je+Ce*le,ce*Je,K+Be*Je*Je+Ze*le);let be=ve*(Je>.9?1.12:.92);C.push(.6*be,.415*be,.195*be)}V.push(we,we+1,we+2,we+2,we+1,we+3)}}for(let U=0;U<P.length;U+=3)O.push(0,1,0);let I=new gt;I.setAttribute("position",new nt(P,3)),I.setAttribute("normal",new nt(O,3)),I.setAttribute("color",new nt(C,3)),I.setIndex(V);let L=e>1?56:42;p(I,Tt(new _i({vertexColors:!0,side:Ot}),{k:"brin",u:{cote:{value:L},av:{value:.4}},vp:T,v:{"#include <begin_vertex>":"float s_;vec2 p_=place(s_);float ca=cos(ins.z),sa=sin(ins.z);float ta=s_*(.82+.36*ins.w)*vegK.y*step(vegK.x,fract(ins.w*7.31))*smoothstep(cote*.5,cote*.40,length(p_-cam.xz-normalize(vec2(-viewMatrix[0].z,-viewMatrix[2].z)+1e-5)*cote*av));vec3 q_=position*vec3(1.,ta,1.);q_.xz=mat2(ca,sa,-sa,ca)*q_.xz;if(ta<.42*vegK.y||creu(p_)>.3)q_=vec3(0.,-9.,0.);vec3 transformed=vec3(p_.x,Hh(p_)+prof(dRoute(p_))-.03,p_.y)+q_;transformed+=couche(p_,q_.y,1.);vH=position.y;"},fp:"varying float vH;varying float vT;uniform vec3 vegA;",f:{"#include <normal_fragment_begin>":"vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;","#include <color_fragment>":"diffuseColor.rgb*=vegA*vColor.rgb*(.80+.45*smoothstep(.3,.8,vT));","#include <emissivemap_fragment>":"totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.72,.42)*.30*smoothstep(.25,1.,vH);"}}),e>2?17e3:e>1?10500:4200,L,.4,e>1)}{let P=new wn(2.6,1.16,3,3);P.translate(0,.57,0);let C=P.attributes.position,O=P.clone().rotateY(1.57),S=((L,U)=>{let z=new gt;for(let H of["position","normal","uv"]){let K=L.attributes[H].itemSize;z.setAttribute(H,new nt([...L.attributes[H].array,...U.attributes[H].array],K))}let k=L.attributes.position.count;return z.setIndex([...L.index.array,...[...U.index.array].map(H=>H+k)]),z})(P,O),I=(L,U,z,k)=>p(S,Tt(new _i({map:o,side:Ot,alphaTest:.32}),{k:"carte"+k,u:{cote:{value:L},av:{value:U}},vp:T,v:{"#include <begin_vertex>":`float s_;vec2 p_=place(s_);float ca=cos(ins.z),sa=sin(ins.z);float dc=length(p_-cam.xz);float ta=s_*(.80+.32*ins.w)*smoothstep(cote*.5,cote*.38,length(p_-cam.xz-normalize(vec2(-viewMatrix[0].z,-viewMatrix[2].z)+1e-5)*cote*av))${k?"*smoothstep(12.,20.,dc)*step(.55,s_)":"*smoothstep(38.,55.,dc)*step(.55,s_)"};vec3 q_=position*vec3(${k?"1.":"2.2"},ta,${k?"1.":"2.2"});q_.xz=mat2(ca,sa,-sa,ca)*q_.xz;if(ta<.05)q_=vec3(0.,-9.,0.);vec3 transformed=vec3(p_.x,Hh(p_)+prof(dRoute(p_))-.05,p_.y)+q_;transformed+=couche(p_,q_.y,1.);vH=position.y;`,"#include <beginnormal_vertex>":"vec3 objectNormal=vec3(0.,1.,0.);"},fp:"varying float vH;varying float vT;",f:{"#include <normal_fragment_begin>":"vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;","#include <map_fragment>":"vec4 mt=texture2D(map,vMapUv);mt.a*=1.+.35*max(0.,log2(length(fwidth(vMapUv)*1024.)));diffuseColor=vec4(mix(vec3(dot(mt.rgb,vec3(.35,.5,.15))),mt.rgb,.80)*vec3(.80,.76,.80)*(.82+.5*smoothstep(.3,.8,vT)),mt.a);","#include <emissivemap_fragment>":"totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.72,.42)*.26*smoothstep(.3,1.,vH);"}}),z,L,U,!1);I(e>1?84:64,.42,e>2?5200:e>1?3600:1900,1),I(300,.45,e>2?6500:e>1?4200:1800,0)}let b=new St(new ps(1,48,32),new $t({side:An,depthWrite:!1,uniforms:{...Ue},vertexShader:"varying vec3 vd;void main(){vd=position;vec4 q=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position*900.,1.);gl_Position=q.xyww;}",fragmentShader:Di+`varying vec3 vd;
  float nu(vec2 p){return texture2D(bruit,p).r*.62+texture2D(bruit,p*2.7+.3).r*.26+texture2D(bruit,p*7.1).b*.12;}
  void main(){vec3 d=normalize(vd);vec3 hz=horizon(d);float y=max(d.y,0.);vec2 pl=cam.xz+d.xz*(330./(y+.075));vec2 r=pl-tor.xy*swk;float l=length(r);float an=2.6*exp(-l/420.)+t*.05*exp(-l/500.)+l*.0006;an*=swk;float c=cos(an),s=sin(an);vec2 q=mat2(c,s,-s,c)*r;
   float a=atan(q.y,q.x);vec2 st=vec2(a*.95493,log(l+60.)*.55-t*.004);float n=nu(q*.00065+vec2(t*.0012,0.));float n2=texture2D(bruit,q*vec2(.0019,.0007)+n*.12).b;float ra=nu(st*vec2(1.,.8));float k=mix(n,ra,.55*exp(-l/700.)*swk);
   float br=smoothstep(.30,.85,k)*.75+.25*n2;float coteS=smoothstep(-.8,1.,dot(normalize(d.xz+1e-5),azB));
   vec3 som=nuA,cla=mix(nuB,nuC,coteS);vec3 cl=mix(som,cla,br*br*.9+.05);cl*=1.-.55*exp(-l*l/(260.*260.))*swk;if(volc.w>0.){float vv=max(0.,dot(d,normalize(volc.xzy+1e-4)));cl+=vec3(.62,.13,.03)*pow(vv,9.)*(.12+.9*k*k)*volc.w;}cl+=hzB*vec3(.10,.07,.05)*coteS*smoothstep(.45,.05,y);
   float bande=smoothstep(.015,.17,y+(k-.5)*.075-.03*coteS);vec3 col=mix(hz,cl,bande);
   vec3 ed=normalize(eclair.xyz+1e-4);col+=eclair.w*(vec3(.55,.62,.85)*pow(max(0.,dot(d,ed)),18.)*(.35+k)*2.2+vec3(.05,.055,.07));
   gl_FragColor=vec4(col,1.);}`}));return b.frustumCulled=!1,b.renderOrder=-5,i.add(b),{maj(P){m.value=Math.round(P.z/.25)*.25},T:v,brins:A,cartesB:M,sol:g,ciel:b,bruit:t,alleger(){for(let P of _)P.instanceCount=Math.max(700,P.instanceCount*.72|0)}}}function km(i,e,t){let n={...Ue,force:{value:1},opa:{value:1}},s=e>2?48:e>1?34:20,r=new St(new wn(1,1),new $t({transparent:!0,depthWrite:!1,uniforms:n,vertexShader:"varying vec3 vW;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:Di+`varying vec3 vW;uniform vec3 sun;uniform float force,opa;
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
  float dist=length(ro.xz);float f=1.-exp(-dist*dens*.26);vec3 hz=horizon(rd);col=mix(col,hz*al,f);float op=opa;al*=op*(1.-.25*f);gl_FragColor=vec4(col*op,al);}`,blending:yo,blendSrc:Mo,blendDst:Mr,premultipliedAlpha:!0}));r.frustumCulled=!1,r.renderOrder=20,i.add(r);let o=e>2?900:e>1?600:260,a=new Pi,c=new Et(1,1,1);a.index=c.index;for(let d in c.attributes)a.setAttribute(d,c.attributes[d]);let l=new Float32Array(o*4),u=new Float32Array(o*4);for(let d=0;d<o;d++){l[d*4]=Math.random(),l[d*4+1]=Math.random()**1.7,l[d*4+2]=Math.random()*6.283,l[d*4+3]=Math.random();let m=Math.random();u[d*4]=.12+.3*Math.random(),u[d*4+1]=.05+.08*Math.random(),u[d*4+2]=m<.12?1.6+Math.random()*1.6:.7+2.4*Math.random(),m<.12&&(u[d*4]=1.2+Math.random()),u[d*4+3]=Math.random()}a.setAttribute("ia",new gn(l,4)),a.setAttribute("ib",new gn(u,4));let h=new St(a,Tt(new _i({map:t}),{k:"deb",u:{force:n.force,opa:n.opa},vp:"attribute vec4 ia,ib;uniform float force,opa;varying float vR;mat3 rot(vec3 a,float g){float c=cos(g),s=sin(g),o=1.-c;return mat3(c+a.x*a.x*o,a.y*a.x*o+a.z*s,a.z*a.x*o-a.y*s,a.x*a.y*o-a.z*s,c+a.y*a.y*o,a.z*a.y*o+a.x*s,a.x*a.z*o+a.y*s,a.y*a.z*o-a.x*s,c+a.z*a.z*o);}",v:{"#include <beginnormal_vertex>":"float r_=tor.w*(1.0+3.1*sqrt(ia.x));float w_=force*26./(r_+6.)*(.7+.5*ia.w);float an_=ia.z+t*w_*.9;float h_=tor.w*4.6*ia.y*(.55+.45*sin(t*.5*(.4+ia.w)+ia.z*3.))+1.5+2.*sin(t+ia.z*9.);mat3 M_=rot(normalize(vec3(ia.x-.5,ia.y-.3,ia.w-.5)+.01),t*(2.+5.*ib.w)+ia.z);vec3 objectNormal=M_*normal;","#include <begin_vertex>":"vec3 transformed=M_*(position*ib.xyz*opa)+vec3(tor.x+cos(an_)*r_,Hh(tor.xy)+h_,tor.y+sin(an_)*r_);vR=ib.w;"},fp:"varying float vR;",f:{"#include <map_fragment>":"diffuseColor.rgb=texture2D(map,vMapUv).rgb*mix(vec3(.75,.62,.5),vec3(1.05,.42,.30),step(.6,vR));"}}));h.frustumCulled=!1,i.add(h);let f=new G;return{m:r,deb:h,u:n,maj(d){let m=Ue.tor.value;f.set(d.position.x-m.x,0,d.position.z-m.y);let v=f.length();if(r.position.set(m.x-10,120,m.y+6),r.scale.set(Z1(m.w,v),260,1),r.rotation.set(0,Math.atan2(f.x,f.z),0),v<m.w*4){let g=new G;d.getWorldDirection(g),r.position.copy(d.position).addScaledVector(g,12),r.scale.set(80,80,1),r.quaternion.copy(d.quaternion)}}}}var Z1=(i,e)=>Math.max(420,i*14+160);function ii(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new gt;c.morphTargetsRelative=a;let l=0;for(let u=0;u<i.length;++u){let h=i[u],f=0,d=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in h.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(h.attributes[m]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in h.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[m].length!==i[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;o[m]===void 0&&(o[m]=[]),o[m].push(h.morphAttributes[m]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=h.index.count;else if(h.attributes.position!==void 0)m=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,m,u),l+=m}}if(t){let u=0,h=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let m=0;m<d.count;++m)h.push(d.getX(m)+u);u+=i[f].attributes.position.count}c.setIndex(h)}for(let u in r){let h=Gm(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let f=0;f<h;++f){let d=[];for(let v=0;v<o[u].length;++v)d.push(o[u][v][f]);let m=Gm(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(m)}}}return c}function Gm(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){let u=i[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let h=u.isInterleavedBufferAttribute?zn:u.gpuType;if(s===-1&&(s=h),s!==h)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let o=new e(r),a=new Wt(o,t,n),c=0;for(let l=0;l<i.length;++l){let u=i[l];if(u.isInterleavedBufferAttribute){let h=c/t;for(let f=0,d=u.count;f<d;f++)for(let m=0;m<t;m++){let v=u.getComponent(f,m);a.setComponent(f+h,m,v)}}else o.set(u.array,c);c+=u.count*t}return s!==void 0&&(a.gpuType=s),a}var Xm=new Float64Array(1),Vm=new Int32Array(Xm.buffer);function qm(i,e=1e-4){e=Math.max(e,Number.EPSILON);let t=i.getIndex(),n=Object.values(i.attributes),s=0;for(let M of n)s+=M.itemSize;let r=n.length>0?n[0].count:0,o=t?t.count:r,a=e*.5,c=Math.pow(10,Math.log10(1/e)),l=a*c,u=new Float64Array(r*s),h=0;for(let M of n){let p=M.itemSize;for(let b=0;b<r;b++)for(let P=0;P<p;P++){let C=Math.trunc(M.getComponent(b,P)*c+l)+0;u[b*s+h+P]=C===C?C:.5}h+=p}let f=1;for(;f<r*2;)f<<=1;let d=f-1,m=new Uint32Array(f).fill(4294967295),v=new Uint32Array(r).fill(4294967295),g=new Uint32Array(r),x=new Uint32Array(o),y=0;for(let M=0;M<o;M++){let p=t?t.getX(M):M,b=v[p];if(b===4294967295){let P=p*s,C=-2128831035;for(let V=0;V<s;V++)Xm[0]=u[P+V],C^=Vm[0]^Vm[1],C=Math.imul(C,2654435761),C^=C>>>16;C=Math.imul(C,2246822507),C^=C>>>13,C=Math.imul(C,3266489909),C^=C>>>16;let O=C&d;for(;;){let V=m[O];if(V===4294967295){g[y]=p,b=y++,m[O]=p;break}let S=V*s,I=!0;for(let L=0;L<s;L++)if(u[S+L]!==u[P+L]){I=!1;break}if(I){b=v[V];break}O=O+1&d}v[p]=b}x[M]=b}let T=g.subarray(0,y),_=new Map,A=i.clone();for(let M in i.attributes)A.setAttribute(M,Wm(i.attributes[M],T,_));for(let M in i.morphAttributes)A.morphAttributes[M]=i.morphAttributes[M].map(p=>Wm(p,T,_));return A.setIndex(y>65535?new lr(x.buffer,1):new cr(x,1)),A}function xf(i,e){if(e===zh)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===To||e===za){let t=i.getIndex();if(t===null){let r=[],o=i.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)r.push(a);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===To)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function Wm(i,e,t=new Map){let n=i.isInterleavedBufferAttribute,s=n?i.data:i,r=n?s.stride:i.itemSize,o=n?t.get(s):void 0;if(o===void 0){let c=new s.array.constructor(e.length*r);for(let l=0;l<e.length;l++)for(let u=0;u<r;u++)c[l*r+u]=s.array[e[l]*r+u];o=n?new s.constructor(c,r,s.meshPerAttribute):new i.constructor(c,i.itemSize,i.normalized,i.meshPerAttribute),o.setUsage(s.usage),n&&t.set(s,o)}let a=n?new i.constructor(o,i.itemSize,i.offset,i.normalized):o;return a.name=i.name,n||(a.gpuType=i.gpuType),a}function Ym(i){let e=new Map,t=new Map,n=i.clone();return Zm(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Zm(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Zm(i.children[n],e.children[n],t)}var hu=class extends Vi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Ef(t)}),this.register(function(t){return new Tf(t)}),this.register(function(t){return new wf(t)}),this.register(function(t){return new Ff(t)}),this.register(function(t){return new Uf(t)}),this.register(function(t){return new Of(t)}),this.register(function(t){return new Rf(t)}),this.register(function(t){return new Cf(t)}),this.register(function(t){return new If(t)}),this.register(function(t){return new Pf(t)}),this.register(function(t){return new Sf(t)}),this.register(function(t){return new Lf(t)}),this.register(function(t){return new Af(t)}),this.register(function(t){return new Df(t)}),this.register(function(t){return new Nf(t)}),this.register(function(t){return new Mf(t)}),this.register(function(t){return new fu(t,wt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new fu(t,wt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Bf(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=Ms.extractUrlBase(e);o=Ms.resolveURL(l,this.path)}else o=Ms.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new mo(this.manager);c.setPriority(this.priority),c.setCache(this.cache),c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Qm){try{o[wt.KHR_BINARY_GLTF]=new zf(e)}catch(h){s&&s(h);return}r=JSON.parse(o[wt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new qf(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],f=r.extensionsRequired||[];switch(h){case wt.KHR_MATERIALS_UNLIT:o[h]=new bf;break;case wt.KHR_DRACO_MESH_COMPRESSION:o[h]=new Hf(r,this.dracoLoader);break;case wt.KHR_TEXTURE_TRANSFORM:o[h]=new kf;break;case wt.KHR_MESH_QUANTIZATION:o[h]=new Gf;break;default:f.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function K1(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function tn(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var wt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Mf=class{constructor(e){this.parser=e,this.name=wt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,u=new Oe(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],Xn);let h=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Gs(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new xr(u),l.distance=h;break;case"spot":l=new gr(u),l.distance=h,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),$i(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},bf=class{constructor(){this.name=wt.KHR_MATERIALS_UNLIT}getMaterialType(){return oi}extendParams(e,t,n){let s=[];e.color=new Oe(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Xn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Vt))}return Promise.all(s)}},Sf=class{constructor(e){this.parser=e,this.name=wt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=tn(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Ef=class{constructor(e){this.parser=e,this.name=wt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return tn(this.parser,e,this.name)!==null?Zn:null}extendMaterialParams(e,t){let n=tn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new xe(r,r)}return Promise.all(s)}},Tf=class{constructor(e){this.parser=e,this.name=wt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return tn(this.parser,e,this.name)!==null?Zn:null}extendMaterialParams(e,t){let n=tn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},wf=class{constructor(e){this.parser=e,this.name=wt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return tn(this.parser,e,this.name)!==null?Zn:null}extendMaterialParams(e,t){let n=tn(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Af=class{constructor(e){this.parser=e,this.name=wt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return tn(this.parser,e,this.name)!==null?Zn:null}extendMaterialParams(e,t){let n=tn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},Rf=class{constructor(e){this.parser=e,this.name=wt.KHR_MATERIALS_SHEEN}getMaterialType(e){return tn(this.parser,e,this.name)!==null?Zn:null}extendMaterialParams(e,t){let n=tn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new Oe(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Xn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Vt)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},Cf=class{constructor(e){this.parser=e,this.name=wt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return tn(this.parser,e,this.name)!==null?Zn:null}extendMaterialParams(e,t){let n=tn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},If=class{constructor(e){this.parser=e,this.name=wt.KHR_MATERIALS_VOLUME}getMaterialType(e){return tn(this.parser,e,this.name)!==null?Zn:null}extendMaterialParams(e,t){let n=tn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Oe().setRGB(r[0],r[1],r[2],Xn),Promise.all(s)}},Pf=class{constructor(e){this.parser=e,this.name=wt.KHR_MATERIALS_IOR}getMaterialType(e){return tn(this.parser,e,this.name)!==null?Zn:null}extendMaterialParams(e,t){let n=tn(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Lf=class{constructor(e){this.parser=e,this.name=wt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return tn(this.parser,e,this.name)!==null?Zn:null}extendMaterialParams(e,t){let n=tn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Oe().setRGB(r[0],r[1],r[2],Xn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Vt)),Promise.all(s)}},Nf=class{constructor(e){this.parser=e,this.name=wt.EXT_MATERIALS_BUMP}getMaterialType(e){return tn(this.parser,e,this.name)!==null?Zn:null}extendMaterialParams(e,t){let n=tn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},Df=class{constructor(e){this.parser=e,this.name=wt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return tn(this.parser,e,this.name)!==null?Zn:null}extendMaterialParams(e,t){let n=tn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},Ff=class{constructor(e){this.parser=e,this.name=wt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Uf=class{constructor(e){this.parser=e,this.name=wt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},Of=class{constructor(e){this.parser=e,this.name=wt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},fu=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=s.byteOffset||0,l=s.byteLength||0,u=s.count,h=s.byteStride,f=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,f,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(d),u,h,f,s.mode,s.filter),d})})}else return null}},Bf=class{constructor(e){this.name=wt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==bi.TRIANGLES&&l.mode!==bi.TRIANGLE_STRIP&&l.mode!==bi.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(u=>(c[l]=u,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let u=l.pop(),h=u.isGroup?u.children:[u],f=l[0].count,d=[];for(let m of h){let v=new ot,g=new G,x=new en,y=new G(1,1,1),T=new vi(m.geometry,m.material,f);for(let A=0;A<f;A++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,A),c.ROTATION&&x.fromBufferAttribute(c.ROTATION,A),c.SCALE&&y.fromBufferAttribute(c.SCALE,A),T.setMatrixAt(A,v.compose(g,x,y));let _=null;for(let A in c)if(A==="_COLOR_0"){let M=c[A];T.instanceColor=new gn(M.array,M.itemSize,M.normalized)}else if(A!=="TRANSLATION"&&A!=="ROTATION"&&A!=="SCALE"){if(_===null){let p=T.geometry;_=new gt,_.name=p.name;for(let b in p.attributes)_.setAttribute(b,p.attributes[b]);for(let b in p.morphAttributes)_.morphAttributes[b]=p.morphAttributes[b];p.index!==null&&_.setIndex(p.index),_.morphTargetsRelative=p.morphTargetsRelative;for(let b of p.groups)_.addGroup(b.start,b.count,b.materialIndex);p.boundingBox!==null&&(_.boundingBox=p.boundingBox.clone()),p.boundingSphere!==null&&(_.boundingSphere=p.boundingSphere.clone()),_.drawRange.start=p.drawRange.start,_.drawRange.count=p.drawRange.count,_.userData=Object.assign({},p.userData),T.geometry=_}let M=c[A];_.setAttribute(A,new gn(M.array,M.itemSize,M.normalized))}Zt.prototype.copy.call(T,m),this.parser.assignFinalMaterial(T),d.push(T)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}},Qm="glTF",Xa=12,Km={JSON:1313821514,BIN:5130562},zf=class{constructor(e){this.name=wt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Xa),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Qm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Xa,r=new DataView(e,Xa),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===Km.JSON){let l=new Uint8Array(e,Xa+o,a);this.content=n.decode(l)}else if(c===Km.BIN){let l=Xa+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Hf=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=wt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let u in o){let h=Wf[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=Wf[u]||u.toLowerCase();if(o[u]!==void 0){let f=n.accessors[e.attributes[u]],d=Po[f.componentType];l[h]=d.name,c[h]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,f){s.decodeDracoFile(u,function(d){for(let m in d.attributes){let v=d.attributes[m],g=c[m];g!==void 0&&(v.normalized=g)}h(d)},a,l,Xn,f)})})}},kf=class{constructor(){this.name=wt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Gf=class{constructor(){this.name=wt.KHR_MESH_QUANTIZATION}},du=class extends Gi{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,u=s-t,h=(n-t)/u,f=h*h,d=f*h,m=e*l,v=m-l,g=-2*d+3*f,x=d-f,y=1-g,T=x-f+h;for(let _=0;_!==a;_++){let A=o[v+_+a],M=o[v+_+c]*u,p=o[m+_+a],b=o[m+_]*u;r[_]=y*A+T*M+g*p+x*b}return r}},$1=new en,Vf=class extends du{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return $1.fromArray(r).normalize().toArray(r),r}},bi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Po={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},$m={9728:Xt,9729:on,9984:bo,9985:xl,9986:La,9987:Xi},jm={33071:mi,33648:Qr,10497:jn},vf={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Wf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},qs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},j1={CUBICSPLINE:void 0,LINEAR:rr,STEP:sr},_f={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function J1(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Pt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Wi})),i.DefaultMaterial}function Er(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function $i(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Q1(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,u=e.length;l<u;l++){let h=e[l];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],c=[];for(let l=0,u=e.length;l<u;l++){let h=e[l];if(n){let f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;o.push(f)}if(s){let f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;a.push(f)}if(r){let f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;c.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let u=l[0],h=l[1],f=l[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=h),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function eM(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function tM(i){let e,t=i.extensions&&i.extensions[wt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+yf(t.attributes):e=i.indices+":"+yf(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+yf(i.targets[n]);return e}function yf(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Xf(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function nM(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var iM=new ot,qf=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new K1,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?(this.textureLoader=new _s(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Ca(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new mo(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return Er(r,a,s),$i(a,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,u]of o.children.entries())r(u,a.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[wt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(Ms.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=vf[s.type],a=Po[s.componentType],c=s.normalized===!0,l=new a(s.count*o);return Promise.resolve(new Wt(l,o,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=vf[s.type],l=Po[s.componentType],u=l.BYTES_PER_ELEMENT,h=u*c,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,m=s.normalized===!0,v,g;if(d&&d!==h){let x=Math.floor(f/d),y="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+x+":"+s.count,T=t.cache.get(y);T||(v=new l(a,x*d,s.count*d/u),T=new ur(v,d/u),t.cache.add(y,T)),g=new Os(T,c,f%d/u,m)}else a===null?v=new l(s.count*c):v=new l(a,f,s.count*c),g=new Wt(v,c,m);if(s.sparse!==void 0){let x=vf.SCALAR,y=Po[s.sparse.indices.componentType],T=s.sparse.indices.byteOffset||0,_=s.sparse.values.byteOffset||0,A=new y(o[1],T,s.sparse.count*x),M=new l(o[2],_,s.sparse.count*c);a!==null&&(g=new Wt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let p=0,b=A.length;p<b;p++){let P=A[p];if(g.setX(P,M[p*c]),c>=2&&g.setY(P,M[p*c+1]),c>=3&&g.setZ(P,M[p*c+2]),c>=4&&g.setW(P,M[p*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return u.magFilter=$m[f.magFilter]||on,u.minFilter=$m[f.minFilter]||Xi,u.wrapS=jm[f.wrapS]||jn,u.wrapT=jm[f.wrapT]||jn,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Xt&&u.minFilter!==on,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());let o=s.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1,u;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)u=n.getDependency("bufferView",o.bufferView).then(function(f){return new Promise(function(d,m){t.parse(f,d,m)})});else{if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(f){l=!0;let d=new Blob([f],{type:o.mimeType});return c=a.createObjectURL(d),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(c).then(function(f){return new Promise(function(d,m){let v=d;t.isImageBitmapLoader===!0&&(v=function(g){let x=new pn(g);x.needsUpdate=!0,d(x)}),t.load(Ms.resolveURL(f,r.path),v,void 0,m)})})}let h=u.then(function(f){return l===!0&&a.revokeObjectURL(c),$i(f,o),f.userData.mimeType=o.mimeType||nM(o.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),f});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[wt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[wt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[wt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new lo,Bn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new us,Bn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Pt}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},c=r.extensions||{},l=[];if(c[wt.KHR_MATERIALS_UNLIT]){let h=s[wt.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),l.push(h.extendParams(a,r,t))}else{let h=r.pbrMetallicRoughness||{};if(a.color=new Oe(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let f=h.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],Xn),a.opacity=f[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",h.baseColorTexture,Vt)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Ot);let u=r.alphaMode||_f.OPAQUE;if(u===_f.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===_f.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==oi&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new xe(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==oi&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==oi){let h=r.emissiveFactor;a.emissive=new Oe().setRGB(h[0],h[1],h[2],Xn)}return r.emissiveTexture!==void 0&&o!==oi&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Vt)),Promise.all(l).then(function(){let h=new o(a);return r.name&&(h.name=r.name),$i(h,r),t.associations.set(h,{materials:e}),r.extensions&&Er(s,h,r),h})}createUniqueName(e){let t=Ht.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[wt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return Jm(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],u=tM(l),h=s[u];if(h)o.push(h.promise);else{let f;l.extensions&&l.extensions[wt.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=Jm(new gt,l,t),l.mode===bi.TRIANGLE_STRIP?f=f.then(d=>xf(d,za)):l.mode===bi.TRIANGLE_FAN&&(f=f.then(d=>xf(d,To))),s[u]={primitive:l,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let u=o[c].material===void 0?J1(this.cache):this.getDependency("material",o[c].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(async function(c){let l=c.slice(0,c.length-1),u=c[c.length-1],h=[];for(let d=0,m=u.length;d<m;d++){let v=u[d],g=o[d],x,y=l[d];if(g.mode===bi.TRIANGLES||g.mode===bi.TRIANGLE_STRIP||g.mode===bi.TRIANGLE_FAN||g.mode===void 0){let T=r.isSkinnedMesh===!0,_=v.hasAttribute("skinIndex")&&v.hasAttribute("skinWeight");T&&_===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),x=T&&_?new ca(v,y):new St(v,y),x.isSkinnedMesh===!0&&x.normalizeSkinWeights()}else if(g.mode===bi.LINES)x=new zs(v,y);else if(g.mode===bi.LINE_STRIP)x=new fr(v,y);else if(g.mode===bi.LINE_LOOP)x=new ua(v,y);else if(g.mode===bi.POINTS)x=new dr(v,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(x.geometry.morphAttributes).length>0&&eM(x,r),x.name=t.createUniqueName(r.name||"mesh_"+e),$i(x,r),g.extensions&&Er(s,x,g),t.assignFinalMaterial(x),h.push(x)}for(let d=0,m=h.length;d<m;d++)t.associations.set(h[d],{meshes:e,primitives:d});if(h.length===1)return r.extensions&&Er(s,h[0],r),h[0];let f=new Dt;r.extensions&&Er(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,m=h.length;d<m;d++)f.add(h[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new un(tu.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new ys(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),$i(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],c=[];for(let l=0,u=o.length;l<u;l++){let h=o[l];if(h){a.push(h);let f=new ot;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new la(a,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],c=[],l=[],u=[];for(let h=0,f=s.channels.length;h<f;h++){let d=s.channels[h],m=s.samplers[d.sampler],v=d.target,g=v.node,x=s.parameters!==void 0?s.parameters[m.input]:m.input,y=s.parameters!==void 0?s.parameters[m.output]:m.output;v.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",x)),c.push(this.getDependency("accessor",y)),l.push(m),u.push(v))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(h){let f=h[0],d=h[1],m=h[2],v=h[3],g=h[4],x=[];for(let T=0,_=f.length;T<_;T++){let A=f[T],M=d[T],p=m[T],b=v[T],P=g[T];if(A===void 0)continue;A.updateMatrix&&A.updateMatrix();let C=n._createAnimationTracks(A,M,p,b,P);if(C)for(let O=0;O<C.length;O++)x.push(C[O])}let y=new wa(r,void 0,x);return $i(y,s),y})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=s.weights.length;c<l;c++)a.morphTargetInfluences[c]=s.weights[c]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let l=0,u=a.length;l<u;l++)o.push(n.getDependency("node",a[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let u=l[0],h=l[1],f=l[2];f!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(f,iM)});for(let d=0,m=h.length;d<m;d++)u.add(h[d]);if(u.userData.pivot!==void 0&&h.length>0){let d=u.userData.pivot,m=h[0];u.pivot=new G().fromArray(d),u.position.x-=d[0],u.position.y-=d[1],u.position.z-=d[2],m.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let u;if(r.isBone===!0?u=new ao:l.length>1?u=new Dt:l.length===1?u=l[0]:u=new Zt,u!==l[0])for(let h=0,f=l.length;h<f;h++)u.add(l[h]);if(r.name&&(u.userData.name=r.name,u.name=o),$i(u,r),r.extensions&&Er(n,u,r),r.matrix!==void 0){let h=new ot;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let h=s.associations.get(u);s.associations.set(u,{...h})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new Dt;n.name&&(r.name=s.createUniqueName(n.name)),$i(r,n),n.extensions&&Er(t,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(s.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let u=0,h=c.length;u<h;u++){let f=c[u];f.parent!==null?r.add(Ym(f)):r.add(f)}let l=u=>{let h=new Map;for(let[f,d]of s.associations)(f instanceof Bn||f instanceof pn)&&h.set(f,d);return u.traverse(f=>{let d=s.associations.get(f);d!=null&&h.set(f,d)}),h};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,c=[];function l(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}qs[r.path]===qs.weights?(l(e),e.isGroup&&e.children.forEach(l)):c.push(a);let u;switch(qs[r.path]){case qs.weights:u=gs;break;case qs.rotation:u=xs;break;case qs.translation:case qs.scale:u=ks;break;default:n.itemSize===1?u=gs:u=ks;break}let h=s.interpolation!==void 0?j1[s.interpolation]:rr,f=this._getArrayFromAccessor(n);for(let d=0,m=c.length;d<m;d++){let v=new u(c[d]+"."+qs[r.path],t.array,f,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(v),o.push(v)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Xf(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof xs?Vf:du;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function sM(i,e,t){let n=e.attributes,s=new qn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(s.set(new G(c[0],c[1],c[2]),new G(l[0],l[1],l[2])),a.normalized){let u=Xf(Po[a.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new G,c=new G;for(let l=0,u=r.length;l<u;l++){let h=r[l];if(h.POSITION!==void 0){let f=t.json.accessors[h.POSITION],d=f.min,m=f.max;if(d!==void 0&&m!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(m[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(m[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(m[2]))),f.normalized){let v=Xf(Po[f.componentType]);c.multiplyScalar(v)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new Jn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function Jm(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){i.setAttribute(a,c)})}for(let o in n){let a=Wf[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return bt.workingColorSpace!==Xn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${bt.workingColorSpace}" not supported.`),$i(i,e),sM(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?Q1(i,e.targets,t):i})}var ji=(i,e,t)=>new G(i,e,t),In=(i=1,e=0)=>e+Math.random()*(i-e),Ji=(i,e)=>{let t=Rn(i),n=Math.hypot(1,t);return[Ki(i)+e/n,i-e*t/n]};async function e0(){let[i,e,t,n,s]=await Promise.all([new hu().loadAsync("tex/pickup.glb"),sn("pick_c.webp",1),sn("pick_g.webp"),sn("roue_c.webp",1),sn("roue_g.webp")]);for(let f of[e,t,n,s])f.flipY=!1;let r=(f,d)=>Tt(new Pt({map:f,aoMap:d,roughnessMap:d,metalnessMap:d,roughness:1,metalness:1,envMapIntensity:.9}),{k:"std"}),o={atlas:r(e,t),atlasroue:r(n,s),_verre:Tt(new Pt({color:790546,roughness:.08,metalness:0,transparent:!0,opacity:.62,side:Ot,envMapIntensity:2.2}),{k:"std"}),_phare:Tt(new Pt({color:16773840,emissive:16769704,emissiveIntensity:9}),{k:"std"}),_feu:Tt(new Pt({color:5900806,emissive:16718344,emissiveIntensity:1.6}),{k:"std"})},a={corps:{},roue:{}};i.scene.updateMatrixWorld(!0),i.scene.traverse(f=>{if(!f.isMesh)return;let d=f;for(;d&&!/^(corps|roue)/.test(d.name);)d=d.parent;let m=d.name.startsWith("roue")?"roue":"corps",v=f.material.name.split(".")[0];(a[m][v]=a[m][v]||[]).push(f.geometry)});let c=f=>{let d=new Dt;for(let m in a[f]){let v=a[f][m].map(x=>{for(let y in x.attributes)/^(position|normal|uv)$/.test(y)||x.deleteAttribute(y);return x}),g=new St(v.length>1?ii(v):v[0],o[m]);g.castShadow=m[0]!=="_",g.receiveShadow=m[0]!=="_",d.add(g)}return d},l=new Dt,u=c("corps");l.add(u);let h=[];for(let[f,d,m]of[[.75,1.42,1],[-.75,1.42,1],[.78,-1.38,0],[-.78,-1.38,0]]){let v=new Dt,g=c("roue");v.position.set(f,.4,d),v.add(g),v.r=g,v.av=m,l.add(v),h.push(v)}return{G:l,corps:u,rs:h,mats:o,epave(){let f=new Dt,d=c("corps");f.add(d);for(let m of h){let v=c("roue");v.position.copy(m.position),f.add(v)}return f}}}var Yf=(i=128,e=2)=>{let t=document.createElement("canvas");t.width=t.height=i;let n=t.getContext("2d"),s=n.createRadialGradient(i/2,i/2,0,i/2,i/2,i/2);for(let r=0;r<=8;r++)s.addColorStop(r/8,`rgba(255,255,255,${(1-r/8)**e})`);return n.fillStyle=s,n.fillRect(0,0,i,i),new hs(t)};function rM(){let e=document.createElement("canvas");e.width=e.height=256;let t=e.getContext("2d");for(let s=0;s<70;s++){let r=Math.random()*6.28,o=Math.random()**.7*70,a=18+Math.random()*34,c=256/2+Math.cos(r)*o,l=256/2+Math.sin(r)*o,u=t.createRadialGradient(c,l,0,c,l,a),h=150+Math.random()*105|0;u.addColorStop(0,`rgba(${h},${h},${h},.20)`),u.addColorStop(1,`rgba(${h},${h},${h},0)`),t.fillStyle=u,t.fillRect(0,0,256,256)}let n=new hs(e);return n.colorSpace=Vt,n}async function t0(i,e){let[t,n,s]=await Promise.all([sn("asphalte.jpg",1),sn("neige.jpg",1),sn("scorie.jpg",1)]),[r,o,a,c]=await Promise.all([sn("bois.jpg",1),sn("champ.jpg",1),sn("beton.jpg",1),sn("terre.jpg",1)]);c.repeat.set(9,4);let l=Tt(new Pt({map:r,roughness:.9}),{k:"std"}),u=Tt(new Pt({map:r,roughness:.9}),{k:"std"}),h=Tt(new Pt({color:4866618,roughness:.6,metalness:.6}),{k:"std"}),f=(te,F,Z=1)=>{let ne=new St(te,F);return ne.castShadow=!!Z,ne.receiveShadow=!0,ne},d=12,m=42,v=[],g=ii([new bn(.12,.17,9.6,9).translate(0,4.8,0),new Et(2.3,.13,.13).translate(0,8.9,0),new Et(1,.08,.08).rotateZ(.7).translate(-.42,8.5,.05),new Et(1,.08,.08).rotateZ(-.7).translate(.42,8.5,.05)]),x=ii([-1.05,0,1.05].map(te=>new bn(.05,.075,.2,8).translate(te,9.06,0))),y=new bn(.24,.24,.72,12).translate(.42,7.5,0);for(let te=0;te<d;te++){let F=new Dt;F.add(f(g,l),f(x,h,0)),te%4===1&&F.add(f(y,h)),F.i=-1,i.add(F),v.push(F)}let T=9,_=new gt,A=new Float32Array((d-1)*3*T*6);_.setAttribute("position",new Wt(A,3));let M=new zs(_,Tt(new us({color:920330}),{k:"std"}));M.frustumCulled=!1,i.add(M);let p=e>1?70:40,b=3.4,P=new vi(new Et(.11,1.35,.1).translate(0,.62,0),l,p);P.castShadow=!0,P.frustumCulled=!1,i.add(P);let C=new gt,O=new Float32Array((p-1)*3*6);C.setAttribute("position",new Wt(O,3));let V=new zs(C,Tt(new us({color:2760987}),{k:"std"}));V.frustumCulled=!1,i.add(V);let S=te=>{let F=Math.sin(te*127.1)*43758.5453;return F-Math.floor(F)},I=new ot,L=new en,U=new mn,z=ji(1,1,1),k=ji(),H=ji(),K=null,ce=new Map,de=[];{let te=(X,q,oe,ge,me,qe,mt=0,Bt=0,cn=0,kt=0)=>de.push({p:ji(X,q,oe),s:ji(ge,me,qe),r:new mn(mt,Bt,cn),t:kt}),se=[[6.2,4.4],[4.960000000000001,6.9],[.12400000000000001,8.7]],ie=X=>{X=Math.abs(X);for(let q=0;q<2;q++){let[oe,ge]=se[q],[me,qe]=se[q+1];if(X<=oe&&X>=me)return ge+(qe-ge)*(oe-X)/(oe-me)}return se[2][1]};for(let X of[1,-1]){for(let q=-6.2+.2;q<6.2;q+=.44){let oe=ie(q)-.12;X>0&&Math.abs(q)<1.75?oe>4&&te(q,(oe+3.7)/2,X*8.5,.4,oe-3.7,.05,0,0,In(.02,-.02),1):Math.random()>.06&&te(q,oe/2,X*8.5,.4,oe*(Math.random()<.1?.8:1),.05,0,0,In(.015,-.015),1)}for(let q=-8.5+.2;q<8.5;q+=.44)Math.random()>.07&&te(X*6.2,4.4/2,q,.05,4.4*(Math.random()<.08?.75:1),.4,In(.015,-.015),0,0,1);for(let q=0;q<2;q++){let[oe,ge]=se[q],[me,qe]=se[q+1],mt=Math.hypot(oe-me,qe-ge),Bt=Math.atan2(qe-ge,oe-me),cn=q?7:4;for(let kt=0;kt<cn;kt++)for(let $n=-8.5-.2;$n<8.5+.2;$n+=2.15){let Is=(kt+.5)/cn;Math.random()>.1&&te(X*(oe+(me-oe)*Is),ge+(qe-ge)*Is+.08,$n+1.05,mt/cn*1.12,.05,2.12,0,0,-X*(Bt-.05),2)}}}for(let X=-8.5+.15;X<=8.5;X+=2.8)for(let q of[1,-1])te(q*(6.2-.2),4.4/2,X,.2,4.4,.2,0,0,0,0),te(q*6.2*.9,4.4+1.2,X,.16,2.75,.16,0,0,q*.46,0),te(q*6.2*.4,4.4+3.3,X,5,.16,.16,0,0,-q*.345,0);for(let X of[.4,4.4]){te(0,X,-8.5+.12,6.2*2,.18,.14,0,0,0,0);for(let q of[1,-1])te(q*(6.2-.12),X,0,.14,.18,8.5*2,0,0,0,0)}let fe=8.5+.05;for(let X of[1,-1])te(X*3.9,4.4-.1,fe,4.3,.2,.06,0,0,0,3),te(X*1.78,1.9,fe,.2,3.8,.06,0,0,0,3),te(X*3.9,.15,fe,4.3,.2,.06,0,0,0,3),te(X*3.9,2.1,fe,.18,5.7,.05,0,0,.8,3),te(X*3.9,2.1,fe,.18,5.7,.05,0,0,-.8,3);te(0,3.75,fe,3.7,.2,.06,0,0,0,3),te(0,6.4,fe,1.4,1.5,.05,0,0,0,4)}let Ie=2,Q=[],_e=new Et(1,1,1);for(let te=0;te<Ie;te++){let F=new vi(_e,u,de.length);F.castShadow=F.receiveShadow=!0,F.frustumCulled=!1;let Z=new Oe;de.forEach((ne,se)=>{let ie=In(1.15,.75);ne.t===1?Z.setRGB(1.15*ie,.36*ie,.27*ie):ne.t===2?Z.setRGB(.62*ie,.54*ie,.48*ie):ne.t===3?Z.setRGB(1.75*ie,1.6*ie,1.4*ie):ne.t===4?Z.setRGB(.12,.1,.09):Z.setRGB(.85*ie,.72*ie,.6*ie),ne.t===1&&Math.random()<.22&&Z.setRGB(.95*ie,.72*ie,.58*ie),F.setColorAt(se,Z)}),i.add(F),Q.push({im:F,etat:0,P:de.map(ne=>({p:ji(),v:ji(),q:new en,w:ji(),t:0,l:0})),z:-1e9,poser(ne,se,ie){let[fe,X]=Ji(ne,se);this.x=fe,this.z=X,this.d=se,this.etat=0;let q=ni(fe,X)-.05,oe=new ot().compose(ji(fe,q,X),new en().setFromEuler(new mn(0,ie,0)),z);de.forEach((ge,me)=>{I.compose(ge.p,L.setFromEuler(ge.r),ge.s).premultiply(oe),F.setMatrixAt(me,I);let qe=this.P[me];qe.p.copy(ge.p).applyMatrix4(oe),qe.q.setFromEuler(ge.r).premultiply(new en().setFromEuler(new mn(0,ie,0))),qe.l=0}),F.instanceMatrix.needsUpdate=!0,F.visible=!0,Ue.pads.value[te].set(fe,X,13)},eclate(ne=1){if(this.etat)return;this.etat=1,this.age=0;let se=Ue.tor.value;de.forEach((ie,fe)=>{let X=this.P[fe];X.t=(ie.t===2?In(1.1):ie.t===4?In(.8):In(2.4,.5))*(.7+.6*(1-ie.p.y/9)),ie.t===0&&(X.t+=1.2+In(1.2)),X.v.set(0,0,0),X.w.set(In(8,-8),In(8,-8),In(8,-8))})},maj(ne){if(this.etat!==1)return;this.age+=ne;let se=Ue.tor.value,ie=0;for(let fe=0;fe<de.length;fe++){let X=this.P[fe],q=de[fe];if(this.age<X.t){ie++,X.t-this.age<.5&&q.t<4&&(k.copy(X.p),k.x+=In(.05,-.05),I.compose(k,X.q,q.s),F.setMatrixAt(fe,I));continue}let oe=se.x-X.p.x,ge=se.y-X.p.z,me=Math.hypot(oe,ge)+.1,qe=oe/me,mt=ge/me,Bt=Math.min(1,90/(me+30)),cn=X.p.y<90?1:0;X.v.x+=((-mt*.75+qe*.85)*42*Bt-X.v.x)*ne*1.7,X.v.z+=((qe*.75+mt*.85)*42*Bt-X.v.z)*ne*1.7,X.v.y+=((cn?16*Bt+In(9,-5):-4)-X.v.y)*ne*1.5,me<se.w*1.6&&(X.v.x-=qe*60*ne,X.v.z-=mt*60*ne),X.p.addScaledVector(X.v,ne);let kt=ni(X.p.x,X.p.z);X.p.y<kt+.1&&(X.p.y=kt+.1,X.v.y=Math.abs(X.v.y)*.3);let $n=X.w.length();L.setFromAxisAngle(k.copy(X.w).divideScalar($n+1e-6),$n*ne),X.q.premultiply(L),ie++,I.compose(X.p,X.q,q.s),F.setMatrixAt(fe,I)}F.instanceMatrix.needsUpdate=!0,this.age>16&&(this.etat=2,F.visible=!1)}})}let Te=Tt(new Pt({map:o,roughness:1,color:16769200}),{k:"std"}),Be=new bn(.85,.85,1.5,22).rotateZ(Math.PI/2),ve=Tt(new Pt({color:10491920,roughness:.45,metalness:.2,emissive:5900292,emissiveIntensity:.8}),{k:"std"}),we=Tt(new Pt({color:9077112,roughness:.5,metalness:.7,side:Ot}),{k:"std"}),je=ii([new Et(.52,.66,.24).translate(0,.33,0),new Et(.3,.05,.06).translate(-.05,.78,0),new Et(.05,.12,.06).translate(-.18,.72,0),new Et(.05,.12,.06).translate(.08,.72,0),new bn(.05,.05,.16,8).rotateZ(-.6).translate(.22,.74,0)]),Ce=ii([new bn(.26,.36,6.4,10).rotateZ(Math.PI/2),new bn(.08,.13,2.1,7).rotateX(.9).translate(1.3,.6,.6),new bn(.07,.12,1.8,7).rotateX(-1).translate(-.6,.6,-.6),new bn(.06,.1,1.7,7).rotateX(.3).translate(2.3,.8,.1)]),Ze=new wn(2.6,1.8,12,1);{let te=Ze.attributes.position;for(let F=0;F<te.count;F++)te.setZ(F,Math.sin(te.getX(F)*9)*.05+te.getX(F)**2*.06);Ze.computeVertexNormals()}let Je=Tt(new Pt({map:t,roughness:.9}),{k:"std"}),le=(te,F,Z=2)=>{let ne=new po(te,Z+2);ne.deleteAttribute("normal");let se=Z>1?qm(ne.deleteAttribute("uv")):new po(te,Z),ie=se.attributes.position,fe=(X,q,oe)=>Math.sin(X*2.3+1)*Math.sin(q*2.9+oe*1.7)+.5*Math.sin(X*5.1+oe*4.3)*Math.sin(q*5.7);for(let X=0;X<ie.count;X++){let q=1+F*fe(ie.getX(X)/te*1.6,ie.getY(X)/te*1.6,ie.getZ(X)/te*1.6);ie.setXYZ(X,ie.getX(X)*q,ie.getY(X)*q,ie.getZ(X)*q)}if(!se.attributes.uv){let X=[];for(let q=0;q<ie.count;q++)X.push(ie.getX(q)*.42+ie.getY(q)*.2,ie.getZ(q)*.42-ie.getY(q)*.3);se.setAttribute("uv",new nt(X,2))}return se.computeVertexNormals(),se},be=le(1,.2),Ae=Tt(new Pt({map:s,color:16777215,roughness:.9,emissiveMap:s,emissive:new Oe(9,1.3,.12),emissiveIntensity:1}),{k:"std"}),Ge=le(.95,.24,1);Ge.computeVertexNormals();let Ne=Tt(new Pt({map:a,roughness:.95}),{k:"std"}),at=le(1.15,.1,3),Qe=Tt(new Pt({map:n,roughness:.8}),{k:"std"}),dt=[11024159,2051962,4156234,11567162].map(te=>Tt(new Pt({color:te,roughness:.55,metalness:.35,map:a}),{k:"std"})),vt=(()=>{let te=[new Et(5.7,2.4,2.2)];for(let F=0;F<19;F++)for(let Z of[1,-1])te.push(new Et(.15,2.2,.07).translate(-2.6+F*.29,0,Z*1.13));for(let F of[-2.85,2.85])for(let Z of[-1.1,1.1])te.push(new Et(.14,2.5,.14).translate(F,0,Z));return ii(te)})(),$=(()=>{let Z=[],ne=[];for(let fe=0;fe<=14;fe++){let X=fe/14*2-1,q=.92*Math.pow(1-Math.pow(Math.abs(X),2.6),.6)+.03;for(let oe=0;oe<=9;oe++){let ge=oe/9*Math.PI;Z.push(X*2.7,-Math.sin(ge)*.72*(1-.35*X*X)+.25*X*X+.35,Math.cos(ge)*q)}}for(let fe=0;fe<14;fe++)for(let X=0;X<9;X++){let q=fe*10+X;ne.push(q,q+1,q+9+1,q+9+1,q+1,q+9+2)}let se=new gt;se.setAttribute("position",new nt(Z,3)),se.setAttribute("uv",new nt(Z.flatMap((fe,X)=>X%3===0?[Z[X]*.4,Z[X+2]*.5]:[]),2)),se.setIndex(ne),se.computeVertexNormals();let ie=fe=>new Et(.3,.05,1.5).translate(fe,.32,0);return ii([se,ie(-1),ie(.9)])})(),B=Tt(new Pt({map:r,color:10470614,roughness:.7,side:Ot}),{k:"std"}),ze=Yf(128,2.2),Re={bombe:()=>{let te=new Dt;te.add(f(be,Ae));let F=new Qn(new Yn({map:ze,color:new Oe(1.3,.3,.04),blending:ci,depthWrite:!1,fog:!1,transparent:!0}));return F.scale.setScalar(6),te.add(F),te},bloc:()=>f(Ge,Ne),rocher:()=>f(at,Qe),conteneur:()=>f(vt,dt[Math.floor(In(4))]),barque:()=>f($,B),paille:()=>f(Be,Te),arbre:()=>f(Ce,l),tole:()=>f(Ze,we),jerry:()=>f(je,ve),caisse:()=>f(new Et(1.2,1,1.2),l)},Ve=new Dt;{let te=Tt(new Pt({color:16777215,roughness:.92,map:a}),{k:"std"}),F=(oe,ge,me,qe,mt,Bt,cn=te)=>{let kt=f(new Et(qe,mt,Bt),cn);return kt.position.set(oe,ge,me),Ve.add(kt),kt};for(let oe of[1,-1]){F(oe*4.6,2.6,6,1.2,5.6,14),F(oe*8.2,2.2,.3,7,4.8,1.2);let ge=F(oe*7,1,-6,.7,3.4,13);ge.rotation.y=oe*.28}F(0,5.6,6,11,1.1,14),F(0,6.2,-.4,12.5,1.5,.8),F(0,2.5,13,9,5.4,.8,Tt(new Pt({color:1314829,roughness:1}),{k:"std"}));let Z=new St(new ps(1,28,14,0,6.283,0,1.57),Tt(new Pt({map:c,color:16777215,roughness:1}),{k:"std"}));Z.scale.set(26,9.5,20),Z.position.set(0,-.6,20),Z.receiveShadow=!0,Ve.add(Z);let ne=document.createElement("canvas");ne.width=512,ne.height=96;let se=ne.getContext("2d");se.fillStyle="#d8b23a",se.fillRect(0,0,512,96),se.fillStyle="#15120f",se.font='800 78px "Inter Tight",sans-serif',se.textAlign="center",se.textBaseline="middle",se.fillText("ABRI",256,52);for(let oe=0;oe<5;oe++)for(let ge of[0,1]){se.beginPath();let me=ge?486-oe*30:-4+oe*30;se.moveTo(me,96),se.lineTo(me+15,96),se.lineTo(me+35,0),se.lineTo(me+20,0),se.fill()}let ie=new hs(ne);ie.colorSpace=Vt;let fe=new St(new wn(6.2,1.15),Tt(new Pt({map:ie,emissiveMap:ie,emissive:16777215,emissiveIntensity:.8}),{k:"std"}));fe.position.set(0,6.35,-1.08),fe.rotation.y=Math.PI,Ve.add(fe);let X=Yf(128,2.2);for(let oe of[1,-1])for(let ge of[1,6,11]){let me=new St(new Et(.2,.2,.9),new oi({color:new Oe(9,5.6,2.4)}));me.position.set(oe*3.8,4.6,ge),Ve.add(me)}for(let oe of[1,-1]){let ge=new Qn(new Yn({map:X,color:new Oe(1.6,.5,.15),blending:ci,depthWrite:!1,fog:!1}));ge.position.set(oe*4.6,6.9,-1),ge.scale.setScalar(4),Ve.add(ge),Ve.gy=Ve.gy||[],Ve.gy.push(ge)}let q=new xr(16756832,120,30,2);q.position.set(0,4,5),Ve.add(q),Ve.visible=!1,i.add(Ve)}let he=rM(),pt=e>1?54:26,We=[],Ye=[0,1,2].map(te=>new Yn({map:he,color:[10120517,8016435,12159578][te],transparent:!0,depthWrite:!1,fog:!1,opacity:.3,rotation:te*2})),N=[];for(let te=0;te<pt;te++){let F=new Qn(Ye[te%3].clone());F.visible=!1,F.renderOrder=22,i.add(F),N.push({s:F,l:0,v:ji()})}let w=0,Y=(te,F,Z,ne,se=0,ie=0,fe=0,X=1.4,q=.4)=>{let oe=N[w++%pt];oe.l=oe.d=X,oe.t=ne,oe.o=q,oe.v.set(se,ie,fe),oe.s.position.set(te,F,Z),Ue.th.value?oe.s.material.color.copy(Ue.pouc.value).multiplyScalar(In(1.05,.72)):oe.s.material.color.setHex([10120517,8016435,12159578][w%3]),oe.s.material.rotation=In(6.28),oe.s.visible=!0},pe=e>1?520:220,re=new Pi,Se=new wn(1,1);re.index=Se.index;for(let te in Se.attributes)re.setAttribute(te,Se.attributes[te]);let Pe=new Float32Array(pe*4);for(let te=0;te<pe*4;te++)Pe[te]=Math.random();re.setAttribute("ia",new gn(Pe,4));let ae=new St(re,Tt(new oi({color:16777215,transparent:!0,side:Ot}),{k:"vol",vp:"attribute vec4 ia;varying float vA;varying float vR;",v:{"#include <begin_vertex>":`vec2 w_=ventAt(cam.xz);float S_=34.;float dq=1.;vec3 vi_=vec3(w_.x,0.,w_.y)*(13.+9.*ia.w);if(th>.5&&th<1.5)vi_=vec3(w_.x*7.,-24.,w_.y*7.);else if(th>1.5&&th<2.5)vi_=vec3(w_.x*3.,ia.w<.45?1.6:-1.5,w_.y*3.);else if(th>3.5)vi_=vec3(w_.x*(6.+4.*ia.w),-2.6-ia.w,w_.y*(6.+4.*ia.w));else if(th>2.5)vi_*=.25;
   vec3 p_=vec3(ia.x*S_,ia.y*11.,ia.z*S_)+vi_*t;p_.y+=sin(t*3.+ia.x*40.)*(th<.5||th>1.5?.7:0.);p_.x+=th>1.5?sin(t*1.3+ia.y*30.)*.8:0.;p_.xz=mod(p_.xz-cam.xz+S_*.5,S_)-S_*.5+cam.xz;p_.y=mod(p_.y,11.)+Hh(p_.xz);vec3 di=normalize(vec3(w_.x,.25*sin(t*5.+ia.w*30.),w_.y));if(th>.5&&th<1.5)di=normalize(vi_);vec3 up=normalize(cross(di,normalize(cameraPosition-p_)));float L_=(.10+.55*ia.w*ia.w)*(.6+.7*length(w_)),e_=.010+.022*ia.z;
   if(th>.5&&th<1.5){L_=.85;e_=.011;}else if(th>1.5){e_=th>3.5?.028+.05*ia.w*ia.w:th>2.5?.012+.03*ia.z:.02+.035*ia.z;L_=e_*1.1;}
   vec3 transformed=p_+di*position.x*L_+up*position.y*e_;vA=smoothstep(.8,3.,length(p_-cameraPosition))*smoothstep(17.,11.,length(p_-cameraPosition))*(th<.5?clamp(vent*.75,0.,1.):th<1.5?.30:th<2.5?.9:th<3.5?.5:.92);vR=ia.w;`},fp:"varying float vA;varying float vR;",f:{"#include <map_fragment>":"vec3 pc=mix(vec3(.75,.50,.24),vec3(.20,.13,.08),step(.55,fract(vR*7.)));if(th>.5)pc=th<1.5?vec3(.75,.82,.85):th<2.5?(vR<.45?vec3(4.5,1.2,.18)*(.6+.4*sin(t*9.+vR*90.)):vec3(.16,.14,.13)):th<3.5?vec3(.55,.48,.40):vec3(1.05,1.08,1.12);diffuseColor=vec4(pc,vA);"}}));ae.frustumCulled=!1,ae.renderOrder=23,i.add(ae);let ue=te=>{let F=te===0;M.visible=P.visible=V.visible=F;for(let Z of v)Z.visible=F;for(let Z of Q)Z.im.visible=F&&Z.im.visible,F||(Z.etat=2,Z.z=-1e9);F||(Ue.pads.value[0].z=Ue.pads.value[1].z=0),ae.material.side=Ot,Le.v=F},Le={v:!0};return{fumee:he,goud:Je,theme:ue,bois:r,types:Re,granges:Q,abri:Ve,nuage:Y,tombe:ce,lueur:Yf,pots:v,ob:f,maj(te,F,Z){if(!Le.v){for(let X of N){if(X.l<=0)continue;if(X.l-=te,X.l<=0){X.s.visible=!1;continue}let q=1-X.l/X.d;X.s.position.addScaledVector(X.v,te),X.s.scale.setScalar(X.t*(.5+1.6*q)),X.s.material.opacity=X.o*Math.min(1,q*6)*(1-q)}return}let ne=Math.floor((F.z-70)/m),se=Ue.tor.value;for(let X=0;X<d;X++){let q=ne+X,oe=v[(q%d+d)%d];if(oe.i!==q){oe.i=q;let[qe,mt]=Ji(q*m+In(3,-3),7.4+S(q)*.8);oe.position.set(qe,ni(qe,mt)-.15,mt),oe.ry=Math.atan(Rn(mt)),oe.tl=(S(q+9)-.5)*.12,oe.tb=(S(q+4)-.5)*.1,oe.ch=ce.get(q)||0}Math.hypot(oe.position.x-se.x,oe.position.z-se.y)<se.w*2.4&&!oe.ch&&(oe.ch=.01,ce.set(q,1.45)),oe.ch&&oe.ch<1.45&&(oe.ch=Math.min(1.45,oe.ch+te*(.4+oe.ch*2)));let me=.012*Math.sin(Z*2.3+q)*Math.min(3,Ue.vent.value);oe.rotation.set(oe.tb+me,oe.ry,oe.tl-oe.ch,"YXZ"),oe.updateMatrixWorld()}let ie=0;for(let X=0;X<d-1;X++){let q=v[((ne+X)%d+d)%d],oe=v[((ne+X+1)%d+d)%d];for(let ge of[-1.05,0,1.05]){k.set(ge,9.12,0).applyMatrix4(q.matrixWorld),H.set(ge,9.12,0).applyMatrix4(oe.matrixWorld);let me=q.ch||oe.ch,qe=Math.sin(Z*3.1+X*1.7+ge)*.35*Ue.vent.value,mt=0,Bt=0,cn=0;for(let kt=0;kt<=T;kt++){let $n=kt/T,Is=4*$n*(1-$n),Oo=k.x+(H.x-k.x)*$n-Is*(.4+qe),Fi=k.y+(H.y-k.y)*$n-Is*(me?3.2:1.15+ge*.15),Lr=k.z+(H.z-k.z)*$n;kt&&(A[ie++]=mt,A[ie++]=Bt,A[ie++]=cn,A[ie++]=Oo,A[ie++]=Fi,A[ie++]=Lr),mt=Oo,Bt=Fi,cn=Lr}}}_.attributes.position.needsUpdate=!0;let fe=Math.floor((F.z-34)/b);if(fe!==K){K=fe;let X=0,q=[];for(let oe=0;oe<p;oe++){let ge=fe+oe,[me,qe]=Ji(ge*b,-5.6+(S(ge)-.5)*.3),mt=ni(me,qe)+.1,Bt=0;for(let kt of Ue.pads.value)kt.z&&Math.hypot(me-kt.x,qe-kt.y)<kt.z*.8&&(Bt=1);let cn=Bt||S(ge+77)<.05?0:1;I.compose(k.set(me,mt,qe),L.setFromEuler(U.set((S(ge+3)-.5)*.24,S(ge)*3,(S(ge+5)-.5)*.3)),H.set(cn,cn*(.85+.3*S(ge+8)),cn)),P.setMatrixAt(oe,I),q.push([me,mt,qe,cn])}for(let oe=0;oe<p-1;oe++){let ge=q[oe],me=q[oe+1];for(let qe of[.42,.78,1.12]){let mt=ge[3]&&me[3]?qe:-2;O[X++]=ge[0],O[X++]=ge[1]+mt,O[X++]=ge[2],O[X++]=me[0],O[X++]=me[1]+mt+(S(oe+fe)-.5)*.1,O[X++]=me[2]}}C.attributes.position.needsUpdate=!0,P.instanceMatrix.needsUpdate=!0}for(let X of Q)X.maj(te);for(let X of N){if(X.l<=0)continue;if(X.l-=te,X.l<=0){X.s.visible=!1;continue}let q=1-X.l/X.d;X.s.position.addScaledVector(X.v,te),X.s.scale.setScalar(X.t*(.5+1.6*q)),X.s.material.opacity=X.o*Math.min(1,q*6)*(1-q)}}}}var an=(i=0,e=0,t=0)=>new G(i,e,t),li=(i=1,e=0)=>e+Math.random()*(i-e),jt=i=>{let e=Math.sin(i*127.1+3.7)*43758.5453;return e-Math.floor(e)},n0=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),ft=(i,e,t)=>new Oe(i,e,t),Zf=[{hzA:ft(.3,.215,.15),hzB:ft(1.05,.8,.47),hzC:ft(.5,.29,.155),nuA:ft(.056,.043,.036),nuB:ft(.195,.145,.112),nuC:ft(.46,.345,.25),pouc:ft(.42,.255,.14),mt:[1,.17,0,0],sol:16761466,si:4.6,sun:[.8,.36,.3],hs:10126712,hg:5913634,hi:1.05,vegA:ft(1,1,1),veg:[0,1],env:.75,ex:1,route:["terre","terre"],champ:"champ",rough:.95,vol:[0,0]},{hzA:ft(.27,.32,.34),hzB:ft(.6,.66,.64),hzC:ft(.4,.46,.46),nuA:ft(.04,.05,.057),nuB:ft(.145,.17,.185),nuC:ft(.4,.44,.44),pouc:ft(.5,.56,.56),mt:[0,.02,1,0],sol:15134694,si:3,sun:[.62,.46,.42],hs:10926786,hg:5920330,hi:1.35,vegA:ft(.5,.66,.62),veg:[.55,.72],env:1,ex:1.05,route:["asphalte","asphalte"],champ:"sable",rough:.8,vol:[1,.62]},{hzA:ft(.085,.058,.05),hzB:ft(.3,.135,.075),hzC:ft(.27,.105,.055),nuA:ft(.017,.015,.016),nuB:ft(.072,.056,.053),nuC:ft(.19,.105,.075),pouc:ft(.17,.125,.11),mt:[.8,.14,0,0],sol:16760212,si:3.4,sun:[.6,.42,.62],hs:8153704,hg:2891804,hi:2,vegA:ft(.16,.13,.12),veg:[.72,.62],env:.8,ex:1.35,route:["scorie","scorie"],champ:"scorie",rough:.92,vol:[2,.32]},{hzA:ft(.4,.345,.29),hzB:ft(1,.8,.56),hzC:ft(.5,.43,.35),nuA:ft(.17,.15,.14),nuB:ft(.36,.32,.29),nuC:ft(.66,.57,.48),pouc:ft(.5,.43,.34),mt:[0,.02,1,0],sol:16766624,si:4.6,sun:[.74,.52,-.2],hs:11050128,hg:5917760,hi:1.15,vegA:ft(.55,.6,.42),veg:[.9,.5],env:.8,ex:.95,route:["asphalte","asphalte"],champ:"beton2",rough:.88,vol:[3,.45]},{hzA:ft(.44,.52,.63),hzB:ft(.98,.93,.86),hzC:ft(.7,.76,.85),nuA:ft(.17,.215,.29),nuB:ft(.38,.45,.56),nuC:ft(.8,.8,.82),pouc:ft(.8,.85,.92),mt:[.9,.1,0,1],sol:16769720,si:3.7,sun:[.8,.4,.24],hs:11979752,hg:9346482,hi:1.25,vegA:ft(1,1,1),veg:[2,0],env:.7,ex:.9,route:["neige","neige"],champ:"neige",rough:.75,vol:[4,.75]}];function oM(i,e,t){let n={...Ue,volu:{value:t},lit:{value:ft(1,1,1)},omb:{value:ft(.3,.3,.3)},feu:{value:ft(0,0,0)},haut:{value:60},cr:{value:1}},s=e>2?46:e>1?34:20,r=new St(new wn(1,1),new $t({transparent:!0,depthWrite:!1,side:Ot,uniforms:n,vertexShader:"varying vec3 vW;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:Di+`varying vec3 vW;uniform vec3 sun,lit,omb,feu;uniform float haut,cr;
 uniform highp sampler3D volu;
 float vol3(float a,float y,float w){vec3 p=vec3(a,y+t*3.2*cr,w+t*2.0*cr);float r=texture(volu,p*.0068).r*.52+texture(volu,p.yzx*.0193+vec3(0.,t*.035*cr,0.)).r*.31;r+=texture(volu,p.zxy*.055+vec3(0.,0.,t*.10*cr)).r*.17;return r;}
 float surf(vec3 p,out float n){float w=-dF(p.xz);float a=dot(p.xz,vec2(front.y,-front.x));float y=max(0.,p.y-Hh(p.xz));n=vol3(a,y,w);float ha=haut*(.55+.75*textureLod(bruit,vec2(a*.0021,t*.004),0.).r);float k=y/ha;float dos=k*k*26.+pow(k,5.)*90.-7.*exp(-pow((y-ha*.16)/(ha*.14),2.));return w-dos+(n-.5)*52.;}
 void main(){vec3 ro=cameraPosition,rd=normalize(vW-ro);float cn=dot(rd.xz,front.xy);float t0=length(vW-ro);if(dF(ro.xz)<13.)t0=.5;float tt=t0;vec3 col=vec3(0.);float al=0.;float j=fract(sin(dot(gl_FragCoord.xy+fract(t)*61.,vec2(12.9898,78.233)))*43758.5453);float n,n2;
  for(int i=0;i<${s};i++){vec3 p=ro+rd*(tt+j*1.2);if(p.y>haut*1.9||tt>t0+700.)break;float d=surf(p,n);if(d<0.){tt+=max(1.6,-d*.62);continue;}
   float de=smoothstep(0.,9.,d);surf(p+sun*6.,n2);float li=clamp(.5+(n-n2)*4.2+dot(sun,vec3(front.x,.35,front.y))*.18,0.,1.);float cav=smoothstep(.30,.72,n);float y=p.y-Hh(p.xz);
   vec3 c=mix(omb,lit,li*(.35+.65*cav))*(.62+.38*smoothstep(0.,haut*.7,y));c+=feu*pow(1.-cav,2.)*smoothstep(haut*.34,0.,y)*(.6+.4*sin(t*3.+n*30.));c+=eclair.w*vec3(.25);
   float a=1.-exp(-de*.34);float f=1.-exp(-tt*dens*.30);c=mix(c,horizon(rd),f);col+=(1.-al)*a*c;al+=(1.-al)*a;if(al>.985)break;tt+=2.6;}
  if(al<.004)discard;gl_FragColor=vec4(col,al);}`,blending:yo,blendSrc:Mo,blendDst:Mr,premultipliedAlpha:!0}));r.frustumCulled=!1,r.renderOrder=20,r.visible=!1,i.add(r);let o=an();return{m:r,u:n,maj(a){let c=Ue.front.value,l=a.position.x*c.x+a.position.z*c.y-c.z,u=13;if(l<u+3)a.getWorldDirection(o),r.position.copy(a.position).addScaledVector(o,6),r.scale.set(60,60,1),r.quaternion.copy(a.quaternion);else{let h=a.position.x*c.y-a.position.z*c.x;r.position.set(c.x*(c.z+u)+c.y*h,n.haut.value*1,c.y*(c.z+u)-c.x*h),r.rotation.set(0,Math.atan2(c.x,c.y),0),r.scale.set(4200,n.haut.value*2.4,1)}}}}function aM(i,e){let t=[[-16,.15,0],[-9,.5,.05],[-5,1.4,.12],[-2,3.6,.2],[.6,6.6,.3],[2.6,10.5,.4],[3.6,14.5,.5],[3.2,18.4,.6],[1.6,21.8,.7],[-1.2,24.6,.8],[-3,26.2,.88],[-2.4,27.6,.93],[.5,28,1],[5,27.2,1.06],[11,24.6,1.15],[22,21,1.3],[40,19,1.5],[70,18.4,1.8],[120,18,2.2],[220,17.5,3],[420,17,4]],n=[];{let h=e>1?150:90;for(let f=0;f<=h;f++){let d=f/h*2-1;n.push(Math.sign(d)*(Math.abs(d)*90+Math.pow(Math.abs(d),4)*1300))}}let s=[],r=[],o=[];for(let h of n)for(let[f,d,m]of t)s.push(h,d,f),r.push(m);let a=t.length;for(let h=0;h<n.length-1;h++)for(let f=0;f<a-1;f++){let d=h*a+f;o.push(d,d+1,d+a,d+a,d+1,d+a+1)}let c=new gt;c.setAttribute("position",new nt(s,3)),c.setAttribute("s",new nt(r,1)),c.setIndex(o);let l={...Ue,haut:{value:1},orig:{value:new xe}},u=new St(c,new $t({side:Ot,uniforms:l,vertexShader:Di+"attribute float s;uniform float haut;uniform vec2 orig;varying vec3 vW;varying float vs,va,vb;void main(){float a=position.x+dot(orig,vec2(front.y,-front.x));float n=textureLod(bruit,vec2(a*.0042+t*.006,s*.10-t*.035),0.).r-.5,n2=textureLod(bruit,vec2(a*.019-t*.02,s*.35-t*.13),0.).r-.5,n0=textureLod(bruit,vec2(a*.0013,t*.008),0.).r-.5;float k=smoothstep(.05,.8,s);float y=position.y*haut*(1.+n0*.42)+(n*5.+n2*2.6)*k*haut;float b=position.z*haut+n0*16.+n*7.*k+n2*2.8*k;vec2 q=vec2(front.x,front.y)*(front.z-b)+vec2(front.y,-front.x)*a;vec3 w=vec3(q.x,Hh(q)*smoothstep(3.,0.,s)+y-.1,q.y);vW=w;vs=s;va=a;vb=b;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}",fragmentShader:Di+`uniform vec3 sun;uniform float haut;varying vec3 vW;varying float vs,va,vb;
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
  float dist=length(vW-cameraPosition);c=mix(c,horizon(rd),1.-exp(-dist*dens*.55));c+=eclair.w*vec3(.12);gl_FragColor=vec4(c,smoothstep(0.,.05,vs+r1*.05));}`,transparent:!0}));return u.frustumCulled=!1,u.visible=!1,u.renderOrder=2,i.add(u),{m:u,u:l,maj(h){let f=Ue.front.value,d=h.position.x*f.y-h.position.z*f.x;l.orig.value.set(f.y*d,-f.x*d)}}}function cM(i,e,t){let n=e>1?190:90,s=new Et(1,1,1),r=new Pi;r.index=s.index;for(let l in s.attributes)r.setAttribute(l,s.attributes[l]);let o=new Float32Array(n*4),a=new Float32Array(n*4);for(let l=0;l<n;l++){for(let h=0;h<4;h++)o[l*4+h]=Math.random();let u=Math.random();a.set(u<.12?[1.7,1.3,3.9,u]:u<.5?[.35,.35,3+3*Math.random(),u]:[.9*Math.random()+.3,.07,1+2*Math.random(),u],l*4)}r.setAttribute("ia",new gn(o,4)),r.setAttribute("ib",new gn(a,4));let c=new St(r,Tt(new _i({map:t}),{k:"char",vp:"attribute vec4 ia,ib;varying float vR;mat3 rot(vec3 a,float g){float c=cos(g),s=sin(g),o=1.-c;return mat3(c+a.x*a.x*o,a.y*a.x*o+a.z*s,a.z*a.x*o-a.y*s,a.x*a.y*o-a.z*s,c+a.y*a.y*o,a.z*a.y*o+a.x*s,a.x*a.z*o+a.y*s,a.y*a.z*o-a.x*s,c+a.z*a.z*o);}",v:{"#include <beginnormal_vertex>":"mat3 M_=rot(normalize(ia.xyz-.5+.01),t*(1.+2.*ia.w)+ia.x*6.);vec3 objectNormal=M_*normal;float S_=240.;float aC=dot(cam.xz,vec2(front.y,-front.x));float a_=mod(ia.x*S_-aC+S_*.5,S_)-S_*.5+aC;float cy=fract(ia.y+t*(.05+.06*ia.w));float up=sin(cy*3.1416);float y_=th<1.5?.4+up*up*front.w*.62:1.+up*front.w*.30;float b_=th<1.5?mix(-4.,5.,up)-1.:-2.+6.*ia.z-up*7.;","#include <begin_vertex>":"vec2 q_=front.xy*(front.z-b_)+vec2(front.y,-front.x)*a_;vec3 transformed=M_*(position*ib.xyz)+vec3(q_.x,Hh(q_)+y_,q_.y);vR=ib.w;"},fp:"varying float vR;",f:{"#include <map_fragment>":"vec3 bo=texture2D(map,vMapUv).rgb;diffuseColor.rgb=vR<.12?mix(vec3(.30,.05,.04),vec3(.08,.13,.22),step(.06,vR)):bo*(th>3.5?vec3(.7,.62,.55):vec3(.9,.8,.7));"}}));return c.frustumCulled=!1,c.visible=!1,i.add(c),c}function lM(i,e,t){let n=new Dt,s=e>1?110:70,r=e>1?46:30,o=[],a=[];for(let T=0;T<=r;T++){let _=T/r;for(let A=0;A<=s;A++){let M=A/s*6.28318,p=48+Math.pow(_,1.55)*760,b=Math.sin(M*9+Math.sin(M*4)*2)*.5+Math.sin(M*21+_*4)*.28+Math.sin(M*37-_*7)*.16,P=p*(1+b*.1*Math.min(1,_*3)),C=360*Math.pow(1-_,1.55)-(T<1?34:0)+b*16*Math.sin(_*3.14)+Math.sin(M*5+1)*9*(1-_);o.push(Math.cos(M)*P*(T<1?.55:1),C-6,Math.sin(M)*P*(T<1?.55:1))}}for(let T=0;T<r;T++)for(let _=0;_<s;_++){let A=T*(s+1)+_;a.push(A,A+1,A+s+1,A+s+1,A+1,A+s+2)}let c=new gt;c.setAttribute("position",new nt(o,3)),c.setIndex(a),c.computeVertexNormals();let l=new St(c,new $t({side:Ot,uniforms:{...Ue},vertexShader:"varying vec3 vN,vL,vW;void main(){vN=normal;vL=position;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:Di+`uniform vec3 sun;varying vec3 vN,vL,vW;void main(){vec3 n=normalize(vN);float a=atan(vL.z,vL.x);float r=length(vL.xz);float k1=texture2D(bruit,vec2(a*.9549,r*.0016)).r,k2=texture2D(bruit,vec2(a*2.8648,r*.006)).b,k3=texture2D(bruit,vL.xz*.012).r;
  vec3 c=mix(vec3(.030,.024,.022),vec3(.105,.080,.068),k1*.6+k3*.4);c*=.35+1.1*max(0.,dot(n,normalize(sun+vec3(0.,.3,0.))));
  float co=smoothstep(.60,.70,texture2D(bruit,vec2(a*1.9099+.13*sin(r*.016),r*.0007+.31)).g+.10*(k2-.5)+smoothstep(300.,60.,r)*.10);float ba=smoothstep(620.,120.,r);float fl=texture2D(bruit,vec2(a*7.6394,r*.02-t*.10)).r;c+=co*ba*mix(vec3(1.4,.16,.02),vec3(4.8,1.5,.25),fl*smoothstep(420.,60.,r));c+=vec3(1.3,.22,.04)*smoothstep(150.,40.,r)*.55;
  float d=length(vW-cameraPosition);c=mix(c,horizon(normalize(vW-cameraPosition))*.8,1.-exp(-d*dens*.42));c+=eclair.w*vec3(.10);gl_FragColor=vec4(c,1.);}`}));l.frustumCulled=!1,n.add(l);let u=[],h=e>1?46:26;for(let T=0;T<h;T++){let _=new Qn(new Yn({map:t,transparent:!0,depthWrite:!1,fog:!1,rotation:li(6.28)}));_.p=T/h,_.r=[li(1,-1),li(1,-1),li(1,-1),li(1.2,.7)],_.renderOrder=-2,n.add(_),u.push(_)}let f=e>1?420:180,d=new gt,m=new Float32Array(f*3);for(let T=0;T<f*3;T++)m[T]=Math.random();d.setAttribute("position",new Wt(m,3));let v=new dr(d,new $t({transparent:!0,depthWrite:!1,blending:ci,uniforms:{t:Ue.t,px:{value:.55}},vertexShader:"uniform float t,px;varying float vK;void main(){float k=fract(position.x+t*(.10+.08*position.y));float a=position.z*6.2832,s=20.+70.*position.y;float T=k*6.;vec3 p=vec3(cos(a)*s*k*1.6,330.+T*(58.+36.*position.x)-T*T*13.,sin(a)*s*k*1.6);vK=1.-k;vec4 q=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*q;gl_PointSize=px*(5.+9.*position.y)*600./-q.z;}",fragmentShader:"varying float vK;void main(){float d=length(gl_PointCoord-.5);float a=smoothstep(.5,.0,d);gl_FragColor=vec4(mix(vec3(1.1,.16,.02),vec3(3.2,1.1,.2),vK*vK)*a*smoothstep(0.,.25,vK),1.);}"}));v.frustumCulled=!1,v.renderOrder=-1,n.add(v),n.visible=!1,i.add(n);let g=ft(.055,.042,.04),x=ft(.34,.085,.025),y=ft();return{G:n,lv:v,maj(T){for(let _ of u){let A=(_.p+T*.012)%1,M=300+Math.pow(A,.8)*640,p=26+170*Math.pow(A,1.1)+(A>.55?(A-.55)*520:0);_.position.set(_.r[0]*p*.55-A*A*260,M+_.r[1]*24,_.r[2]*p*.55),_.scale.setScalar((110+400*A)*_.r[3]),y.copy(x).lerp(g,n0(A*3.2)).multiplyScalar(.8+.5*_.r[3]*(_.r[1]*.3+.7)),_.material.color.copy(y),_.material.opacity=.92*Math.min(1,A*14)*n0((1-A)*4)}}}}function uM(i,e){let t=e>1?150:90,n=e>1?26:16,s=[],r=[],o=(l,u)=>{let h=0,f=1,d=3;for(let m=0;m<6;m++){let v=Math.sin(l*d+m*1.7+u*(1.3+m))*Math.cos(l*d*.63+m*2.9-u*2);h+=(1-Math.abs(v))*f,f*=.52,d*=2.07}return h/2};for(let l=0;l<=n;l++)for(let u=0;u<=t;u++){let h=u/t*6.28318,f=l/n,d=620+f*820,v=Math.sin(f*Math.PI*.62)*(170+330*Math.pow(o(h,f*1.6),2.2))*(.65+.35*Math.sin(h*2+.6));s.push(Math.cos(h)*d,v-14,Math.sin(h)*d)}for(let l=0;l<n;l++)for(let u=0;u<t;u++){let h=l*(t+1)+u;r.push(h,h+1,h+t+1,h+t+1,h+1,h+t+2)}let a=new gt;a.setAttribute("position",new nt(s,3)),a.setIndex(r),a.computeVertexNormals();let c=new St(a,new $t({side:Ot,uniforms:{...Ue},vertexShader:"varying vec3 vN,vL,vW;void main(){vN=normal;vL=position;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:Di+"uniform vec3 sun;varying vec3 vN,vL,vW;void main(){vec3 n=normalize(vN);if(n.y<0.)n=-n;float k=texture2D(bruit,vL.xz*.0035+vL.y*.002).r,k2=texture2D(bruit,vec2(atan(vL.z,vL.x)*7.6394,vL.y*.011)).g,k3=texture2D(bruit,vL.xz*.016).b;n=normalize(n+vec3(k-.5,0.,k2-.5)*.8);float pe=n.y+.35*(k3-.5)+.2*(k-.5);float nei=smoothstep(.42,.62,pe);float L=max(0.,dot(n,sun));vec3 ro=mix(vec3(.10,.11,.13),vec3(.26,.25,.25),k2);vec3 ne=mix(vec3(.42,.52,.70),vec3(1.05,.98,.90),smoothstep(.1,.75,L));vec3 c=mix(ro*(.5+1.1*L),ne,nei);float d=length(vW-cameraPosition);c=mix(c,horizon(normalize(vW-cameraPosition)),clamp((1.-exp(-d*dens*.30))*smoothstep(420.,-20.,vL.y)*1.15+.10,0.,.92));gl_FragColor=vec4(c,1.);}"}));return c.frustumCulled=!1,c.visible=!1,c.renderOrder=-3,i.add(c),c}function Lo(i,e){let t=i.attributes.position.count,n=new Float32Array(t*3);for(let s=0;s<t;s++){let r=e(i.attributes.position.getX(s),i.attributes.position.getY(s),i.attributes.position.getZ(s),s);n.set(r,s*3)}return i.setAttribute("color",new Wt(n,3)),i.deleteAttribute("uv"),i.index?i.toNonIndexed():i}function hM(){let i=[],e=new ds([an(0,-.3,0),an(.25,2.4,0),an(.75,5,.1),an(1.5,7.6,.15)]);i.push(Lo(new Hs(e,12,.17,8),(t,n,s,r)=>{let o=.75+.35*(Math.floor(n*4)%2);return[.21*o,.17*o,.13*o]}));for(let t=0;t<13;t++){let n=t/13*6.283+.35*jt(t),s=2.7+jt(t+5)*1,r=.55+jt(t+2)*.75,o=[],a=[],c=17,l=d=>[s*d,r*Math.sin(d*2)-1.9*d*d],u=(d,m,v)=>o.push(1.5+Math.cos(n)*d-Math.sin(n)*v,7.65+m,.15+Math.sin(n)*d+Math.cos(n)*v);for(let d=0;d<c;d++){let m=(d+.6)/c,[v,g]=l(m),[x,y]=l(Math.min(1,m+.05)),T=.78*Math.sin(Math.min(1,m*1.05+.1)*3)+.06;for(let _ of[1,-1]){u(v,g,0),u(x,y,0),u(v+.34,g-.3*T-.1-.12*jt(d+t*9),_*T);let A=.75+.5*jt(d*3+t*7+(_>0?1:0));a.push([.06*A,.105*A,.04*A],[.06*A,.105*A,.04*A],[.15*A,.19*A,.075*A])}}for(let d=0;d<6;d++){let[m,v]=l(d/6),[g,x]=l((d+1)/6);u(m,v+.01,.035),u(m,v+.01,-.035),u(g,x+.01,0),a.push([.17,.15,.07],[.17,.15,.07],[.17,.15,.07])}let h=new gt;h.setAttribute("position",new nt(o,3)),h.computeVertexNormals();let f=h.attributes.normal;for(let d=0;d<f.count;d++){let m=Math.abs(f.getY(d))+.5,v=Math.hypot(f.getX(d),m,f.getZ(d));f.setXYZ(d,f.getX(d)/v,m/v,f.getZ(d)/v)}h.setAttribute("uv",new nt(new Float32Array(o.length/3*2),2)),i.push(Lo(h,(d,m,v,g)=>a[g]))}return ii(i)}function fM(){let i=[],e=[],t=[],n=[],s=[],r=new bn(.03,.17,8.6,7,6).translate(0,4,0);{let c=r.attributes.position;for(let l=0;l<c.count;l++)i.push(c.getX(l),c.getY(l),c.getZ(l)),t.push(r.attributes.normal.getX(l),.2,r.attributes.normal.getZ(l)),e.push(.012,.5),n.push(.8,.7,.6);s.push(...r.index.array)}let o=13;for(let c=0;c<o;c++){let l=c/o,u=.95+l*7.7,h=2.75*Math.pow(1-l,.8)+.35,f=Math.round(12-6*l);for(let d=0;d<f;d++){let m=(d+c%2*.5+jt(c*17+d)*.5)/f*6.283,v=h*(.8+.4*jt(c*7+d*3)),g=v*.42+.1,x=Math.cos(m),y=Math.sin(m),T=.26-.34*jt(c+d*5),_=(jt(c*3+d*13)-.5)*.7,A=.62+.5*jt(c*9+d),M=i.length/3;for(let p=0;p<=3;p++){let b=p/3,P=v*b,C=u+P*T*.6-b*b*v*.4;for(let O of[-1,1]){let V=O*g,S=C+V*_*.5-Math.abs(V)*.1;i.push(x*P-y*V,S,y*P+x*V),e.push(b,O*.5+.5);let I=x*.45,L=y*.45;t.push(I,.85,L);let U=A*(.45+.6*b);n.push(U,U*1.01,U*1.03)}}for(let p=0;p<3;p++)s.push(M+p*2,M+p*2+1,M+p*2+2,M+p*2+2,M+p*2+1,M+p*2+3)}}for(let c=0;c<4;c++){let l=c*.785,u=Math.cos(l),h=Math.sin(l),f=i.length/3;for(let[d,m]of[[0,-1],[0,1],[1,-1],[1,1]])i.push(u*m*.42,7.7+d*1.7,h*m*.42),e.push(d,m*.5+.5),t.push(0,1,0),n.push(.9,.92,.95);s.push(f,f+1,f+2,f+2,f+1,f+3)}let a=new gt;return a.setAttribute("position",new nt(i,3)),a.setAttribute("normal",new nt(t,3)),a.setAttribute("uv",new nt(e,2)),a.setAttribute("color",new nt(n,3)),a.setIndex(s),a}function dM(){let i=[],e=(t,n,s,r)=>i.push(Lo(new Hs(new ds([t,t.clone().lerp(n,.5).add(an(li(.2,-.2),0,li(.2,-.2))),n]),5,s,6),(o,a,c,l)=>{let u=jt(l);return[.03+.03*u,.024+.02*u,.022+.018*u]}));e(an(0,-.3,0),an(.35,5.6,.1),.2);for(let t=0;t<8;t++){let n=1.9+t*.5,s=t*2.4;e(an(.02*n,n,0),an(Math.cos(s)*(1.8-t*.13),n+1,Math.sin(s)*(1.8-t*.13)),.07)}return ii(i)}function pM(){let i=()=>[.1,.105,.11];return ii([Lo(new bn(.07,.12,7.4,9).translate(0,3.6,0),i),Lo(new Et(1.9,.09,.12).translate(.9,7.3,0),i),Lo(new Et(.65,.13,.26).translate(1.85,7.24,0),()=>[.5,.48,.42])])}function mM(i,e,t){let n=e>1?110:60,s=Tt(new _i({vertexColors:!0,side:Ot}),{k:"arbre",v:{"#include <begin_vertex>":"vec3 transformed=position;{vec2 vt=ventAt(vec2(instanceMatrix[3].x,instanceMatrix[3].z));float e_=pow(max(0.,position.y)*.12,1.6);transformed.xz+=vt*e_*(.35+.12*sin(t*2.6+instanceMatrix[3].x))*vent*.55;}"},vp:" "}),r=Tt(new _i({vertexColors:!0,side:Ot,map:t,alphaTest:.38}),{k:"sapin",vp:" ",v:{"#include <begin_vertex>":"vec3 transformed=position;{vec2 vt=ventAt(vec2(instanceMatrix[3].x,instanceMatrix[3].z));float e_=pow(max(0.,position.y)*.12,1.6);transformed.xz+=vt*e_*(.22+.10*sin(t*2.6+instanceMatrix[3].x))*vent*.45;transformed.y+=sin(t*5.+position.x*3.+instanceMatrix[3].z)*.03*length(position.xz);}"},f:{"#include <normal_fragment_begin>":"vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;","#include <map_fragment>":"vec4 mt_=texture2D(map,vMapUv);mt_.a*=1.+.35*max(0.,log2(length(fwidth(vMapUv)*512.)));diffuseColor*=mt_;"}}),o=[null,hM(),dM(),pM(),fM()],a=o.map((d,m)=>{if(!d)return null;let v=new vi(d,m===4?r:s,n);return v.castShadow=e>1,v.frustumCulled=!1,v.visible=!1,i.add(v),v}),c=new ot,l=new en,u=new mn,h=null,f=0;return{I:a,choisir(d){f=d,h=null,a.forEach((m,v)=>m&&(m.visible=v===d))},maj(d){let m=a[f];if(!m)return;let v=f===3?13:2.6,g=Math.floor((d-24)/v);if(g!==h){h=g;for(let x=0;x<n;x++){let y=g+x,T=jt(y)<.5?1:-1,_,A;if(f===3)_=(y%2?1:-1)*4.4,A=1;else{let P=[0,46,52,0,64][f];_=T*(6.4+Math.pow(jt(y+31),1.7)*P),A=(.75+jt(y+7)*.6)*(f===4?1.15:1)}let[M,p]=Ji(y*v,_),b=1;for(let P of Ue.pads.value)P.z&&Math.hypot(M-P.x,p-P.y)<P.z&&(b=0);f===3&&p<Ct.gouf+4&&(b=0),u.set((jt(y+3)-.5)*.1,f===3?Math.atan(Rn(p))+(_>0?Math.PI:0):jt(y+9)*6.28,(jt(y+5)-.5)*.1),c.compose(an(M,ni(M,p)-.1,p),l.setFromEuler(u),an(A*b,A*b,A*b)),m.setMatrixAt(x,c)}m.instanceMatrix.needsUpdate=!0}}}}function gM(i,e,t){let n=e>1?30:20,s=9,r=3.1,o=new vi(new Et(1,1,1),Tt(new Pt({map:t,roughness:.9}),{k:"fac",fp:"varying vec3 vNo;",vp:"varying vec3 vNo;",v:{"#include <begin_vertex>":"vec3 transformed=position;vNo=normal;"},f:{"#include <map_fragment>":"vec4 fm=texture2D(map,vMapUv);if(abs(vNo.y)>.5){vec2 wu=vFW.xz*.16;float g_=texture2D(bruit,wu).r,g2=texture2D(bruit,wu*4.1).b;fm.rgb=mix(vec3(.13,.115,.10),vec3(.40,.36,.31),g_)*(.55+.6*g2);}diffuseColor*=fm;"}}),n*s);o.castShadow=o.receiveShadow=!0,o.frustumCulled=!1,o.visible=!1,i.add(o);let a=new Oe,c=new ot,l=new en,u=new en,h=new mn,f=an(),d=an();for(let g=0;g<n*s;g++)o.setColorAt(g,a.setRGB(1,1,1));let m=Array.from({length:n},()=>({i:-1,t:-1})),v=(g,x)=>{let{x:y,z:T,w:_,l:A,n:M,ry:p,co:b,t:P}=g;for(let C=0;C<s;C++){let O=x*s+C;if(C>=M){c.makeScale(0,0,0),o.setMatrixAt(O,c);continue}let V=(C+.5)*r,S=0,I=0,L=1;if(P>=0){let U=Math.max(0,P-.15*C*.4),z=Math.min(1,U*U*.42);V=Math.max((C+.5)*.74,V-z*(V-(C+.5)*.74)*1.02),I=g.c*Math.min(.62,U*U*.16)*(C/M)*1.5+Math.sin(C*5+g.i)*.26*z,S=-g.c*Math.min(1,U*.5)*C*.75,L=1-.8*z}f.set(S,V,Math.sin(C*3.1+g.i)*.5*(P>0?Math.min(1,P):0)),f.applyAxisAngle(an(0,1,0),p),h.set(P>0?Math.sin(C*7+g.i)*.2*Math.min(1,P):0,p,I),c.compose(f.add(an(y,g.y,T)),l.setFromEuler(h),d.set(_,r*L,A)),o.setMatrixAt(O,c)}o.instanceMatrix.needsUpdate=!0};return{im:o,B:m,raz(){for(let g of m)g.i=-1,g.t=-1},maj(g,x,y,T){if(!o.visible)return;let _=17,A=Math.floor((g-30)/_),M=n/2;for(let p=0;p<n;p++){let b=p%2?1:-1,P=(p-p%2)/2,C=A+(P-A%M+M*4)%M,O=m[p],V=C*2+(b>0?1:0);if(O.i!==V){O.i=V,O.c=b,O.t=-1,O.w=9+jt(V)*4,O.l=12+jt(V+3)*3.2,O.n=3+Math.floor(jt(V+5)*6.9);let S=b*(8.6+O.w/2+jt(V+8)*3),[I,L]=Ji(C*_,S);O.x=I,O.z=L,O.d=S,O.y=ni(I,L)-.4,O.ry=Math.atan(Rn(L)),O.dec=jt(V+11);let U=1;for(let H of Ue.pads.value)H.z&&Math.hypot(I-H.x,L-H.y)<H.z+9&&(U=0);U||(O.n=0);let z=.75+jt(V+13)*.5,k=Math.floor(jt(V+17)*4);a.setRGB(...[[1.05,.96,.84],[.98,.78,.62],[.86,.88,.9],[1.1,1,.8]][k]).multiplyScalar(z);for(let H=0;H<s;H++)o.setColorAt(p*s+H,a);o.instanceColor.needsUpdate=!0,v(O,p)}O.t<0&&O.n&&y>=0&&(O.dec<.46&&O.z-y<62&&O.z>y||O.z<Ct.gouf+16)&&(O.t=0,T&&T(O)),y===-2&&O.t<0&&O.n&&O.z<g+137&&O.dec<.66&&(O.t=.001),!(y===-2&&O.t>1.75+O.dec)&&O.t>=0&&O.t<6&&(O.t+=x,O.z<Ct.gouf+4&&y>=0&&(O.y-=x*14),v(O,p))}}}}async function i0(i,e,t){let n={},s=async p=>{if(n[p])return n[p];let b=p==="beton2"?"beton":p,P={c:await sn(b+".jpg",1)};return/champ|beton/.test(p)||(P.n=await sn(b+"_n.jpg")),n[p]=P},r=await sn("facade.jpg",1),o=new Uint8Array(await(await fetch("tex/vol.bin")).arrayBuffer()),a=new so(o,64,64,64);a.format=Eo,a.minFilter=a.magFilter=on,a.wrapS=a.wrapT=a.wrapR=jn,a.unpackAlignment=1,a.needsUpdate=!0;let c=oM(i,e,a),l=aM(i,e),u=cM(i,e,t.bois),h=lM(i,e,t.fumee),f=uM(i,e),d=mM(i,e,await sn("sapin.webp",1)),m=gM(i,e,r),v=e>1?60:30,g=new vi(new Et(1,.35,1),t.goud,v);g.frustumCulled=!1,g.visible=!1,g.castShadow=!0,i.add(g);let x=Array.from({length:v},()=>({t:9,p:an(),r:an(),w:an(),s:1})),y=0,T=0,_=new ot,A=new en,M=new mn;return{mu:c,va:l,ch:u,vo:h,mo:f,fo:d,vi:m,charge:s,eb:g,th:0,async choisir(p,b,P){this.th=p;let C=Zf[p],[O,V]=await Promise.all([s(C.route[0]),s(C.champ)]);b.T.terre.value=O.c,b.T.terreN.value=O.n,b.T.champ.value=V.c,Ue.th.value=p;for(let S of["hzA","hzB","hzC","nuA","nuB","nuC","pouc","vegA"])Ue[S].value.copy(C[S]);Ue.mt.value.set(...C.mt),Ct.orn=C.mt[0],Ue.vegK.value.set(...C.veg),Ue.swk.value=p?0:1,Ue.sun.value.set(...C.sun).normalize(),Ue.azB.value.set(C.sun[0],C.sun[2]).normalize();for(let S of b.brins)S.visible=p!==3&&p!==4;for(let S of b.cartesB)S.visible=p===0;b.sol.material.roughness=C.rough,c.m.visible=p===2||p===4,l.m.visible=p===1,u.visible=p===1||p===4,h.G.visible=p===2,f.visible=p===4,d.choisir(p),m.im.visible=p===3,g.visible=p===3,m.raz(),p===2&&(c.u.lit.value.setRGB(.27,.215,.19),c.u.omb.value.setRGB(.022,.016,.016),c.u.feu.value.setRGB(1,.16,.02),c.u.haut.value=74,c.u.cr.value=1.25),p===4&&(c.u.lit.value.setRGB(1.02,1,.98),c.u.omb.value.setRGB(.17,.25,.4),c.u.feu.value.setRGB(0,0,0),c.u.haut.value=58,c.u.cr.value=1.1),Ue.front.value.w=p===1?28:p===2?74:58,(p===0||p===3)&&Ue.front.value.set(0,1,-1e6,30),p!==2&&(Ue.volc.value.w=0),p&&Ue.tor.value.set(1e5,1e5,300,1),Ct.gouf=-1e6,Ue.gouf.value=-1e6;for(let S of Ct.fiss)S.set(-1e6,2.4,1,0);Ct.fin.y=p===1?24:0},tomber(p,b){let P=x[y++%v];P.t=0,P.s=li(3.4,1),P.p.set(p,Es(p,b)-.1,b),P.r.set(0,li(6),0),P.w.set(li(2.4,-2.4),li(1,-1),li(2.4,-2.4)),P.v=li(1.5)},maj(p,b,P,C){(this.th===2||this.th===4)&&(c.u.haut.value=Ue.front.value.w);let O=this.th;if((O===2||O===4)&&c.maj(p),O===1&&l.maj(p),O===4&&f.position.set(p.position.x,0,p.position.z),O===2){let V=Ki(C.z)+150,S=C.z*.94-900;h.G.position.set(V,-8,S);let I=an(V-p.position.x,230-p.position.y,S-p.position.z).normalize();Ue.volc.value.set(I.x,I.z,I.y,1),h.maj(P)}},pas(p,b,P,C){if(d.maj(b),m.maj(b,p,P,C),this.th===3){let O=0;for(let V=0;V<v;V++){let S=x[V];S.t>5||(S.t+=p,S.v+=13*p,S.p.y-=S.v*p,S.r.addScaledVector(S.w,p),_.compose(S.p,A.setFromEuler(M.set(S.r.x,S.r.y,S.r.z)),an(S.s,1,S.s*.8)),S.t>5&&_.makeScale(0,0,0),g.setMatrixAt(V,_),O=1)}O&&(g.instanceMatrix.needsUpdate=!0)}}}}var qa=new G;function Si(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;qa.copy(e),qa[n]=0,qa.normalize();let l=.5*o/(o+a),u=1-qa.angleTo(i)/c;return Math.sign(qa[t])===1?u*l:a/(o+a)+l+l*(1-u)}var pu=class i extends Et{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new G,l=new G,u=new G(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,m=h.length/6,v=new G,g=.5/o;for(let x=0,y=0;x<h.length;x+=3,y+=2)switch(c.fromArray(h,x),l.copy(c),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),h[x+0]=u.x*Math.sign(c.x)+l.x*r,h[x+1]=u.y*Math.sign(c.y)+l.y*r,h[x+2]=u.z*Math.sign(c.z)+l.z*r,f[x+0]=l.x,f[x+1]=l.y,f[x+2]=l.z,Math.floor(x/m)){case 0:v.set(1,0,0),d[y+0]=Si(v,l,"z","y",r,n),d[y+1]=1-Si(v,l,"y","z",r,t);break;case 1:v.set(-1,0,0),d[y+0]=1-Si(v,l,"z","y",r,n),d[y+1]=1-Si(v,l,"y","z",r,t);break;case 2:v.set(0,1,0),d[y+0]=1-Si(v,l,"x","z",r,e),d[y+1]=Si(v,l,"z","x",r,n);break;case 3:v.set(0,-1,0),d[y+0]=1-Si(v,l,"x","z",r,e),d[y+1]=1-Si(v,l,"z","x",r,n);break;case 4:v.set(0,0,1),d[y+0]=1-Si(v,l,"x","y",r,e),d[y+1]=1-Si(v,l,"y","x",r,t);break;case 5:v.set(0,0,-1),d[y+0]=Si(v,l,"x","y",r,e),d[y+1]=1-Si(v,l,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var Ts=[3,6,10],kn=[{id:"moteur",n:"Moteur",t:["Moteur d\u2019origine","V8 de voiture de sport","\xC9chappements de camion","R\xE9acteur d\u2019avion"],e:"Roule plus vite"},{id:"boost",n:"Boost",t:["R\xE9servoir d\u2019origine","Bouteille de voiture de rallye","Cuves de camion-citerne","R\xE9servoirs d\u2019avion de chasse"],e:"Le boost dure plus longtemps"},{id:"roues",n:"Roues",t:["Pneus us\xE9s","Pneus de 4x4","Roues de tracteur","Train d\u2019atterrissage"],e:"Tourne mieux et passe hors de la route"},{id:"blindage",n:"Blindage",t:["T\xF4le rouill\xE9e","Pare-buffle de 4x4","Acier de camion blind\xE9","Fuselage d\u2019avion"],e:"Encaisse mieux les chocs"},{id:"aero",n:"A\xE9rodynamisme",t:["Aucun","Aileron de voiture de course","D\xE9flecteur de camion","Ailes d\u2019avion"],e:"R\xE9siste \xE0 l\u2019aspiration et au vent"}],Kf=(i,e,t)=>new G(i,e,t),Ei=Math.PI;async function s0(i,e){let t=new _s,n=(S,I)=>t.loadAsync("tex/"+S).then(L=>(L.wrapS=L.wrapT=jn,L.anisotropy=4,I&&(L.colorSpace=Vt),L)),[s,r]=await Promise.all([n("metal.jpg",1),n("metal_g.jpg")]),o=(S,I,L,U={})=>Tt(new Pt({color:S,map:s,roughnessMap:r,metalnessMap:r,roughness:I,metalness:L,envMapIntensity:1,...U}),{k:"std"}),a={alu:o(12896459,.95,1),chrome:o(15001320,.45,1,{envMapIntensity:1.35}),acier:o(5659228,1.1,.9),noir:o(1842462,1.4,.3),rouge:o(10231572,1.05,.12),bleu:o(2577790,1,.12),blanc:o(14276300,1.05,.08),jaune:o(13802014,1.05,.12),gomme:o(1513242,2.2,0),cuivre:o(10119749,.9,.95),chaud:Tt(new Pt({color:2365974,emissive:16734740,emissiveIntensity:.35,roughness:.8}),{k:"std"})},c=()=>{let S={},I=(L,U)=>((S[L]=S[L]||[]).push(U),U);return{m:S,add:I,bo:(L,U,z,k,H,K,ce,de=0,Ie=0,Q=0,_e=.02)=>I(L,new pu(U,z,k,2,Math.min(_e,U/2.1,z/2.1,k/2.1)).rotateX(de).rotateY(Ie).rotateZ(Q).translate(H,K,ce)),to:(L,U,z,k,H,K="z",ce=28)=>{let de=new Ea(U.map(Ie=>new xe(Math.max(5e-4,Ie[0]),Ie[1])),ce);return K==="z"&&de.rotateX(Ei/2),K==="x"&&de.rotateZ(-Ei/2),I(L,de.translate(z,k,H))},tu:(L,U,z,k=9,H=20)=>I(L,new Hs(new ds(U.map(K=>Kf(...K)),!1,"catmullrom",.25),H,z,k,!1)),boul:(L,U,z=.014)=>{for(let k of U)I(L,new ps(z,6,4).translate(...k))}}},l=S=>{let I=S.attributes.position,L=S.attributes.normal,U=new Float32Array(I.count*2),z=.9;for(let k=0;k<I.count;k++){let H=Math.abs(L.getX(k)),K=Math.abs(L.getY(k)),ce=Math.abs(L.getZ(k)),de,Ie;H>K&&H>ce?(de=I.getZ(k),Ie=I.getY(k)):K>ce?(de=I.getX(k),Ie=I.getZ(k)):(de=I.getX(k),Ie=I.getY(k)),U[k*2]=de*z,U[k*2+1]=Ie*z}return S.setAttribute("uv",new Wt(U,2)),S},u=S=>{let I=new Dt;for(let L in S.m){let U=S.m[L].map(k=>{let H=k.index?k.toNonIndexed():k;for(let K in H.attributes)/^(position|normal|uv)$/.test(K)||H.deleteAttribute(K);return l(H)}),z=new St(ii(U),a[L]);z.castShadow=z.receiveShadow=!0,I.add(z)}return I},h=(S,I,L,U,z,k,H,K,ce,de,Ie=.12)=>{let Te=[],Be=[];for(let je=0;je<=6;je++){let Ce=je/6,Ze=ce+(de-ce)*Ce;for(let Je=0;Je<=16;Je++){let le=Je/16*2*Ei,be=.5+.5*Math.cos(le),Ae=Ie*Ze*Math.sin(le)*(.35+1.1*Math.sqrt(be)*(1-.35*be));Te.push(L+(k-L)*Ce,U+(H-U)*Ce+Ae*.75,z+(K-z)*Ce+(be-.5)*Ze)}}for(let je=0;je<6;je++)for(let Ce=0;Ce<16;Ce++){let Ze=je*17+Ce,Je=Ze+16+1;k>L?Be.push(Ze,Je,Ze+1,Je,Je+1,Ze+1):Be.push(Ze,Ze+1,Je,Je,Ze+1,Je+1)}let ve=new gt;ve.setAttribute("position",new nt(Te,3)),ve.setIndex(Be),ve.computeVertexNormals();let we=ve.toNonIndexed();return S.add(I,we)},f=(S,I,L,U,z,k,H,K="acier")=>{S.to("gomme",[[z*.6,-k/2],[z*.86,-k/2-.012],[z*.97,-k/2+.02],[z,-k/2+.055],[z,k/2-.055],[z*.97,k/2-.02],[z*.86,k/2+.012],[z*.6,k/2]],I,L,U,"x",40);let de=Math.round(z*46);for(let Ie=0;Ie<de;Ie++){let Q=Ie/de*2*Ei,_e=Ie%2?1:-1;S.add("gomme",new Et(k*.52,H,z*.13).rotateY(_e*.42).translate(_e*k*.24,z+H*.25,0).rotateX(Q).translate(I,L,U))}S.to(K,[[0,k*.1],[z*.2,k*.12],[z*.26,k*.02],[z*.5,-k*.02],[z*.58,k*.3],[z*.62,k*.46],[z*.62,-k*.46],[z*.5,-k*.3],[0,-k*.2]],I,L,U,"x",32);for(let Ie=0;Ie<6;Ie++){let Q=Ie/6*2*Ei;S.add("chrome",new bn(.018,.018,.03,6).rotateZ(Ei/2).translate(I+k*.13,L+Math.cos(Q)*z*.17,U+Math.sin(Q)*z*.17))}},d={moteur:[S=>{S.bo("acier",.5,.14,.72,0,1.33,1.18);for(let I of[1,-1]){S.bo("rouge",.17,.1,.7,I*.19,1.42,1.18,0,0,I*-.5,.035);for(let L=0;L<4;L++){let U=1.45-L*.18;S.tu("chrome",[[I*.24,1.35,U],[I*.36,1.38,U],[I*.47,1.33,U-.02],[I*.55,1.22,U-.07]],.03),S.to("noir",[[0,0],[.024,0],[.024,.012]],I*.555,1.212,U-.075,"x",12)}}S.bo("chrome",.24,.12,.52,0,1.49,1.18),S.bo("alu",.36,.17,.36,0,1.62,1.2,0,0,0,.05),S.bo("noir",.31,.115,.03,0,1.625,1.378);for(let I of[1,-1])S.to("alu",[[.052,0],[.058,.012],[.045,.022]],I*.078,1.625,1.392,"z",18);S.tu("noir",[[.05,1.55,1],[.2,1.52,.86],[.3,1.4,.78]],.018)},S=>{for(let I of[1,-1]){let L=I*.64,U=-.82;S.to("chrome",[[.062,1],[.062,2.28],[.066,2.3]],L,0,U,"y",22),S.to("acier",[[.098,1.28],[.104,1.29],[.104,1.96],[.098,1.97]],L,0,U,"y",22);for(let z=0;z<7;z++)for(let k=0;k<8;k++){let H=k/8*2*Ei;S.add("noir",new Et(.03,.052,.008).translate(0,0,.1045).rotateY(H).translate(L,1.36+z*.088,U))}S.tu("chrome",[[L,2.27,U],[L,2.38,U],[L+I*.03,2.47,U-.06],[L+I*.05,2.52,U-.16]],.062,16),S.to("noir",[[0,0],[.055,0]],L+I*.05,2.522,U-.165,"z",16),S.tu("chrome",[[L,1.02,U],[L-I*.02,.8,U+.02],[L-I*.1,.62,U+.2]],.058,14),S.bo("acier",.05,.05,.12,L-I*.02,1.62,U+.1)}S.bo("acier",1.18,.05,.05,0,1.62,-.74)},S=>{S.to("blanc",[[.3,.78],[.345,.8],[.385,.74],[.405,.55],[.41,.2],[.395,-.2],[.355,-.46]],0,1.6,-1.36,"z",44),S.to("chrome",[[.3,.7],[.302,.8],[.332,.832],[.372,.8],[.392,.72]],0,1.6,-1.36,"z",44),S.to("noir",[[.3,.76],[.296,.52],[0,.5]],0,1.6,-1.36,"z",36),S.to("alu",[[0,.76],[.035,.73],[.075,.65],[.092,.56]],0,1.6,-1.36,"z",22),S.to("rouge",[[.411,.3],[.4125,.29],[.4125,.2],[.411,.19]],0,1.6,-1.36,"z",44),S.to("cuivre",[[.345,-.44],[.3,-.62],[.262,-.8],[.254,-.8],[.27,-.6]],0,1.6,-1.36,"z",36),S.to("chaud",[[.262,-.62],[0,-.6]],0,1.6,-1.36,"z",28),S.to("acier",[[.15,-.58],[.1,-.76],[0,-.93]],0,1.6,-1.36,"z",22);for(let U=0;U<12;U++){let z=U/12*2*Ei;S.add("alu",new Et(.01,.05,.34).translate(0,.405,.36).rotateZ(z).translate(0,1.6,-1.36))}for(let U of[.36,-.1]){S.to("acier",[[.412,-.022],[.422,-.02],[.422,.02],[.412,.022]],0,1.6,-1.36+U,"z",44);for(let z of[1,-1])S.tu("acier",[[z*.4,1.6-.12,-1.36+U],[z*.52,1.28,-1.36+U],[z*.6,1.02,-1.36+U]],.026)}S.tu("cuivre",[[.28,1.6-.31,-1.36+.5],[.33,1.6-.27,-1.36+.1],[.3,1.6-.27,-1.36-.35]],.014),S.tu("noir",[[-.25,1.6-.34,-1.36+.5],[-.32,1.6-.29,-1.36+.1],[-.2,1.6-.33,-1.36-.3]],.017),S.bo("acier",.22,.13,.3,.14,1.6-.43,-1.36+.12)}],boost:[S=>{S.to("bleu",[[0,-.36],[.07,-.35],[.115,-.3],[.118,.24],[.09,.31],[.035,.35],[.03,.4]],0,1.2,-.86,"x",26),S.to("chrome",[[.02,.4],[.034,.405],[.034,.45],[.012,.47]],0,1.2,-.86,"x",14);for(let I of[-.2,.14])S.to("noir",[[.119,-.02],[.126,-.02],[.126,.02],[.119,.02]],I,1.2,-.86,"x",26);S.tu("chrome",[[.46,1.2,-.86],[.54,1.24,-.82],[.58,1.38,-.76],[.5,1.4,-.72]],.012),S.to("blanc",[[.119,-.04],[.1195,.05]],-.03,1.2,-.86,"x",26)},S=>{for(let I of[1,-1]){let L=I*.93,U=.47;S.to("chrome",[[0,.6],[.1,.585],[.165,.54],[.178,.5],[.178,-.5],[.165,-.54],[.1,-.585],[0,-.6]],L,U,-.02,"z",32);for(let z of[-.34,0,.34])S.to("acier",[[.179,-.022],[.187,-.02],[.187,.02],[.179,.022]],L,U,z,"z",32);S.to("rouge",[[0,.03],[.045,.03],[.045,0]],L,U+.175,.18,"y",16),S.tu("noir",[[L,U+.1,-.56],[L-I*.05,U+.16,-.7],[L-I*.2,.55,-.82]],.017)}},S=>{for(let I of[1,-1]){let L=I*1.02,U=1.24,z=-1.32;S.to("alu",[[0,.98],[.03,.93],[.1,.72],[.16,.44],[.182,.1],[.176,-.24],[.13,-.62],[.05,-.9],[0,-.95]],L,U,z,"z",30),S.to("rouge",[[0,.982],[.031,.932],[.102,.722],[.12,.64]],L,U,z,"z",30);for(let k=0;k<4;k++){let H=k*Ei/2+Ei/4;S.add("rouge",new Et(.012,.17,.22).translate(0,.14,-.8).rotateZ(H).translate(L,U,z))}for(let k of[.22,-.26])S.tu("acier",[[L,U,z+k],[L-I*.18,U-.1,z+k],[L-I*.36,.98,z+k]],.022);S.to("jaune",[[.183,-.03],[.1845,.03]],L,U,z+.1,"z",30)}}],roues:[S=>f(S,0,.46,0,.46,.27,.03),S=>f(S,0,.52,0,.52,.3,.07,"jaune"),S=>{f(S,-.15,.44,0,.44,.2,.012,"alu"),f(S,.15,.44,0,.44,.2,.012,"alu"),S.to("chrome",[[.055,.42],[.055,1.02]],0,0,0,"y",20),S.to("blanc",[[.085,.95],[.092,1],[.092,1.55],[.06,1.58]],0,0,0,"y",22),S.tu("acier",[[0,.6,.07],[0,.82,.19],[0,1.05,.09]],.028),S.bo("acier",.36,.07,.07,0,.44,0)}],blindage:[S=>{for(let I of[1,-1])S.tu("noir",[[I*.36,.44,2.24],[I*.37,.85,2.36],[I*.33,1.16,2.34],[I*.22,1.24,2.32]],.036,12),S.tu("noir",[[I*.36,.62,2.3],[I*.72,.6,2.24],[I*.9,.66,2.05],[I*.92,.92,1.86]],.032,12);S.tu("noir",[[-.22,1.24,2.32],[0,1.25,2.335],[.22,1.24,2.32]],.036,12);for(let I of[.62,.9])S.tu("noir",[[-.37,I,2.33],[0,I,2.39],[.37,I,2.33]],.028,12);S.bo("acier",.86,.13,.12,0,.46,2.3);for(let I of[1,-1])S.to("jaune",[[.075,-.03],[.09,.03],[.09,.05]],I*.19,1.08,2.36,"z",20),S.to("chrome",[[0,.045],[.082,.052]],I*.19,1.08,2.36,"z",20)},S=>{for(let I of[1,-1])S.bo("acier",.035,.46,1.16,I*.775,.88,-.02,0,0,0,.012),S.bo("acier",.035,.4,.62,I*.8,.9,-1,0,0,0,.012),S.boul("chrome",[-.5,-.17,.17,.5].flatMap(L=>[[I*.796,1.06,L-.02],[I*.796,.7,L-.02]]),.018),S.bo("acier",.62,.4,.045,I*.3,.62,2.44,-.28,I*.42,0,.012),S.bo("jaune",.62,.05,.05,I*.3,.8,2.395,-.28,I*.42,0,.01);S.bo("acier",1.26,.1,.03,0,1.7,.5,-.5,0,0,.01);for(let I of[-.42,-.14,.14,.42])S.bo("noir",.022,.36,.022,I,1.5,.6,-.42)},S=>{let I=(L,U,z,k,H,K,ce,de=.02)=>{let Q=[],_e=[];for(let ve=0;ve<=26;ve++){let we=U+(z-U)*ve/26;for(let[je,Ce]of[[L,k],[L,H],[L-de,H],[L-de,k]])Q.push(Math.sin(we)*je,K+Math.cos(we)*je,Ce)}for(let ve=0;ve<26;ve++)for(let we=0;we<4;we++){let je=ve*4+we,Ce=ve*4+(we+1)%4;_e.push(je,Ce,je+4,Ce,Ce+4,je+4)}let Te=new gt;Te.setAttribute("position",new nt(Q,3)),Te.setIndex(_e);let Be=Te.toNonIndexed();Be.computeVertexNormals(),S.add(ce,Be)};I(1.2,-.6,.6,.3,-.74,.665,"blanc");for(let L of[.27,-.21,-.7])I(1.206,-.605,.605,L+.03,L-.03,.665,"alu",.03);I(1.2025,-.6,.6,.05,-.04,.665,"rouge",.01),S.boul("chrome",[.27,-.21,-.7].flatMap(L=>Array.from({length:13},(U,z)=>{let k=-.56+z*.0933;return[Math.sin(k)*1.21,.665+Math.cos(k)*1.21,L]})),.01);for(let L of[1,-1]){S.bo("blanc",.03,.46,1.02,L*.845,.89,-.02,0,0,0,.012),S.bo("rouge",.034,.05,1.02,L*.846,.76,-.02,0,0,0,.008);for(let U of[-.3,0,.3])S.to("chrome",[[.075,-.004],[.092,.012],[.074,.022]],L*.852,.97,U-.02,"x",22),S.to("noir",[[0,L*.019],[.074,L*.018]],L*.852,.97,U-.02,"x",22)}}],aero:[S=>{h(S,"noir",-.8,1.52,-2.02,.8,1.52,-2.02,.34,.34,.13);for(let I of[1,-1])S.bo("rouge",.02,.2,.42,I*.81,1.52,-2.02,0,0,0,.008),S.bo("alu",.022,.46,.1,I*.42,1.28,-1.98,.12,0,0,.008)},S=>{let L=[],U=[];for(let H=0;H<=14;H++){let K=H/14,ce=.34-K*.92,de=1.83+.44*Math.pow(K,.62),Ie=.42+.2*Math.sqrt(K);for(let Q of[-1,-.9,0,.9,1])L.push(Q*Ie,de-(Math.abs(Q)>.95?.12+.3*K:Math.abs(Q)>.5?.015:0),ce)}for(let H=0;H<14;H++)for(let K=0;K<4;K++){let ce=H*5+K;U.push(ce,ce+1,ce+5,ce+1,ce+6,ce+5,ce,ce+5,ce+1,ce+1,ce+5,ce+6)}let z=new gt;z.setAttribute("position",new nt(L,3)),z.setIndex(U);let k=z.toNonIndexed();k.computeVertexNormals(),S.add("bleu",k),S.bo("blanc",1.1,.035,.1,0,2.245,-.5,.25);for(let H of[-.42,.42])S.bo("acier",.04,.42,.04,H,2.03,-.5);for(let H of[-.36,-.12,.12,.36])S.bo("jaune",.1,.03,.04,H,2.3,-.55)},S=>{for(let I of[1,-1])h(S,"blanc",I*.66,1.36,-.56,I*2.02,1.5,-.92,.86,.5,.13),h(S,"rouge",I*1.76,1.482,-.862,I*2.03,1.508,-.926,.56,.505,.14),S.bo("rouge",.03,.36,.42,I*2.05,1.66,-1,-.3,0,I*-.12,.012),S.bo("acier",.14,.12,.66,I*.68,1.32,-.56),S.tu("acier",[[I*.8,.86,-.6],[I*1.15,1.15,-.64],[I*1.42,1.4,-.72]],.022),S.boul("chrome",Array.from({length:9},(L,U)=>[I*(.8+U*.11),1.442+U*.0115,-.5-U*.029]),.009)}]};function m(){let S=c();S.to("blanc",[[1.22,2.6],[1.25,1.2],[1.24,-1],[1.05,-2.8],[.7,-4.6],[.34,-6.2],[.1,-6.7]],0,1.05,0,"z",30),S.to("rouge",[[1.257,.5],[1.259,.48],[1.257,-.2],[1.254,-.22]],0,1.05,0,"z",30),S.to("noir",[[1.19,2.62],[1.12,.4],[0,.3]],0,1.05,0,"z",26);for(let U=0;U<9;U++){let z=U*.698+.2;S.add("alu",new Et(.34,.03,.5+.5*Math.abs(Math.sin(U*2.7))).rotateX(-.25+.4*Math.sin(U*1.9)).translate(0,1.21,2.75).rotateZ(z).translate(0,1.05,0))}for(let U of[1.9,.95,0,-.95,-1.9])S.to("alu",[[1.262,U-.02],[1.268,U],[1.262,U+.02]].map(z=>[z[0]*(U<-1.5?.95:1),z[1]]),0,1.05,0,"z",30);for(let U of[1,-1])for(let z=0;z<6;z++)S.bo("noir",.05,.3,.22,U*1.19,1.42,1.6-z*.55,0,0,U*.3,.06);h(S,"blanc",.8,1,-.2,5.4,.55,-1.5,2.3,1.2,.1),h(S,"blanc",-.3,1.5,-5.9,-2,1.75,-6.4,1.1,.6,.1),h(S,"blanc",.3,1.5,-5.9,1.7,1.5,-6.3,1.1,.6,.1);{let U=new Sa(new ho([[-5,0],[-6.4,2.1],[-7.1,2.1],[-6.8,0]].map(z=>new xe(...z))),{depth:.12,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03,bevelSegments:1}).rotateY(-Ei/2).translate(.06,1.5,0);S.add("rouge",U)}S.to("alu",[[.42,.7],[.46,.5],[.44,-.5],[.3,-.9]],3,.55,0,"z",22),S.to("noir",[[.4,.68],[0,.55]],3,.55,0,"z",20);let I=u(S);I.rotation.z=.1;let L=new Dt;return L.add(I),L}let v={},g=(S,I)=>{let L=S+"_"+I;if(!v[L]){let U=c();d[kn[S].id][I](U),v[L]=u(U)}return v[L].clone()},x=null,y=()=>{if(!x){let S=c();f(S,-.13,.44,0,.44,.19,.012,"alu"),f(S,.13,.44,0,.44,.19,.012,"alu"),S.to("blanc",[[0,.26],[.1,.24],[.16,.2]],0,.44,0,"x",24),x=u(S)}return x.clone()};function T(S,I){let L=new Dt,U=g(S,I),z=new qn().setFromObject(U),k=z.getCenter(Kf(0,0,0)),H=z.getSize(Kf(0,0,0)),K=Math.min(1.25,1.75/Math.max(H.x,H.y,H.z));return U.scale.setScalar(K),U.position.set(-k.x*K,-z.min.y*K,-k.z*K),L.add(U),L}let _=[],A=i.rs.map(S=>S.r),M=[],p=null,b=[0,0,0,0,0],P=document.createElement("canvas");P.width=P.height=64;{let S=P.getContext("2d"),I=S.createRadialGradient(32,32,0,32,32,32);I.addColorStop(0,"rgba(255,255,255,1)"),I.addColorStop(.35,"rgba(255,255,255,.45)"),I.addColorStop(1,"rgba(255,255,255,0)"),S.fillStyle=I,S.fillRect(0,0,64,64)}let C=new hs(P),O=(S,I,L,U,z)=>{let k=new Dt;k.position.set(S,I,L);for(let H=0;H<7;H++){let K=new Qn(new Yn({map:C,color:new Oe(...z).multiplyScalar(1-H*.1),blending:ci,depthWrite:!1,transparent:!0,fog:!1}));K.position.z=-H*.2*U,K.scale.setScalar(U*(.62-H*.055)),k.add(K)}return k};function V(S){b=S;for(let U of _)i.G.remove(U);_.length=0;for(let U of M)U.parent&&U.parent.remove(U);M.length=0,S.forEach((U,z)=>{if(kn[z].id!=="roues")for(let k=0;k<U;k++){if(kn[z].id==="aero"&&k===0&&U>2)continue;let H=g(z,k);i.G.add(H),_.push(H)}});let I=S[2],L=[1,1.1,1.2,1.2][I];if(i.rs.forEach((U,z)=>{A[z].visible=!I;let k=U.position.x>0?1:-1;if(I){let H=I===3?y():g(2,I-1),K=[0,.46,.52,.44][I],ce=new Dt;H.position.y=-K;let de=new Dt;de.add(H),de.scale.setScalar(.4*L/K),de.rotation.y=k>0?0:Ei,ce.add(de),A[z].parent.add(ce),M.push(ce),U.r2=ce}else U.r2=null}),i.leve=.4*(L-1),p&&i.G.remove(p),p=new Dt,S[0]>2)p.add(O(0,1.6,-2.2,1.25,[2.6,1.2,.35]));else if(S[0]>1)for(let U of[1,-1])p.add(O(U*.69,2.52,-1,.5,[2.4,1,.25]));else if(S[0])for(let U of[1,-1])p.add(O(U*.57,1.2,1.05,.34,[2.2,.9,.25]));i.G.add(p),p.visible=!1}return{route:T,avion:m,hal:C,installe:V,fait:g,maj(S,I,L){if(p){if(p.visible=I>0,I){let U=.8+.35*Math.random();p.children.forEach(z=>z.scale.setScalar(U))}a.chaud.emissiveIntensity+=((I?7:.5)-a.chaud.emissiveIntensity)*Math.min(1,S*6);for(let U of i.rs)U.r2&&(U.r2.rotation.x=i.rot||0)}}}}var lt,ui,qt={},$f=!0,r0=(i=2,e=0)=>{let t=lt.createBuffer(1,lt.sampleRate*i,lt.sampleRate),n=t.getChannelData(0),s=0;for(let r=0;r<n.length;r++){let o=Math.random()*2-1;e?(s=(s+.02*o)/1.02,n[r]=s*3.4):n[r]=o}return t},Ya=(i,e,t,n=.7)=>{let s=lt.createBufferSource();s.buffer=i,s.loop=!0;let r=lt.createBiquadFilter();r.type=e,r.frequency.value=t,r.Q.value=n;let o=lt.createGain();return o.gain.value=0,s.connect(r).connect(o).connect(ui),s.start(0,Math.random()*2),{s,F:r,g:o}},At={init(){if(lt){lt.resume();return}let i=window.AudioContext||window.webkitAudioContext;if(!i)return;lt=new i;let e=lt.createDynamicsCompressor();e.threshold.value=-14,ui=lt.createGain(),ui.gain.value=$f?.9:0,ui.connect(e).connect(lt.destination);let t=r0(3),n=r0(4,1);qt.bl=t,qt.br=n,qt.vent=Ya(t,"bandpass",420,.6),qt.siffle=Ya(t,"bandpass",900,7),qt.gronde=Ya(n,"lowpass",140),qt.train=Ya(n,"bandpass",75,1.4),qt.route=Ya(t,"lowpass",500);let s=lt.createGain(),r=lt.createBiquadFilter();s.gain.value=0,r.type="lowpass",r.frequency.value=420,qt.o=[["sawtooth",1],["square",.5],["sawtooth",1.5]].map(([c,l])=>{let u=lt.createOscillator();u.type=c,u.m=l,u.frequency.value=40*l;let h=lt.createGain();return h.gain.value=c==="square"?.5:.3,u.connect(h).connect(r),u.start(),u}),r.connect(s).connect(ui),qt.mot={g:s,f:r};let o=lt.createGain();o.gain.value=0;let a=lt.createBiquadFilter();a.type="lowpass",a.frequency.value=320;for(let c of[55,82.4,110.3,54.6]){let l=lt.createOscillator();l.type="sawtooth",l.frequency.value=c,l.connect(a),l.start()}a.connect(o).connect(ui),qt.nappe={g:o,f:a}},muet(i){$f=!i,ui&&ui.gain.setTargetAtTime($f?.9:0,lt.currentTime,.05)},pause(i){lt&&(i?lt.suspend():lt.resume())},maj(i){if(!lt)return;let e=lt.currentTime,t=(r,o,a=.12)=>r.setTargetAtTime(o,e,a),n=i.pres,s=.5+.5*Math.sin(e*1.3)*Math.sin(e*.47);t(qt.vent.g.gain,.05+.2*i.vent*(.6+.6*s)),t(qt.vent.F.frequency,330+300*i.vent*s+260*n),t(qt.siffle.g.gain,.05*i.vent*s),t(qt.siffle.F.frequency,700+500*s),t(qt.gronde.g.gain,.25+1.7*n),t(qt.gronde.F.frequency,90+260*n),t(qt.train.g.gain,2.4*n*n*(.75+.25*Math.sin(e*9))),t(qt.route.g.gain,i.jeu*Math.min(.16,i.v*.0045)*(i.champ?1.9:1)),t(qt.mot.g.gain,i.jeu*(.055+.05*i.gaz));for(let r of qt.o)t(r.frequency,(30+i.rpm*62)*r.m,.06);t(qt.mot.f.frequency,260+i.rpm*900,.06),t(qt.nappe.g.gain,i.jeu*(.012+.03*n),.5),t(qt.nappe.f.frequency,180+500*n,.5)},coup(i=1,e=180){if(!lt)return;let t=lt.currentTime,n=lt.createBufferSource();n.buffer=qt.br;let s=lt.createBiquadFilter(),r=lt.createGain();s.type="lowpass",s.frequency.setValueAtTime(e*6,t),s.frequency.exponentialRampToValueAtTime(e,t+.3),r.gain.setValueAtTime(1.6*i,t),r.gain.exponentialRampToValueAtTime(.001,t+.6),n.connect(s).connect(r).connect(ui),n.start(t,Math.random()*2),n.stop(t+.7)},bois(i=12){if(!lt)return;let e=lt.currentTime;for(let t=0;t<i;t++){let n=lt.createBufferSource();n.buffer=qt.bl;let s=lt.createBiquadFilter(),r=lt.createGain(),o=e+Math.random()*2.6;s.type="bandpass",s.frequency.value=300+Math.random()*1500,s.Q.value=3,r.gain.setValueAtTime(.7*Math.random(),o),r.gain.exponentialRampToValueAtTime(.001,o+.05+Math.random()*.14),n.connect(s).connect(r).connect(ui),n.start(o,Math.random()*2),n.stop(o+.25)}},tonnerre(i=1){if(!lt)return;let e=lt.currentTime+i,t=lt.createBufferSource();t.buffer=qt.br,t.loop=!0;let n=lt.createBiquadFilter(),s=lt.createGain();n.type="lowpass",n.frequency.setValueAtTime(900,e),n.frequency.exponentialRampToValueAtTime(90,e+2.5),s.gain.setValueAtTime(.001,e),s.gain.linearRampToValueAtTime(1.5,e+.05);for(let r=1;r<7;r++)s.gain.linearRampToValueAtTime((1.3-.18*r)*(.4+Math.random()*.7),e+r*.4);s.gain.linearRampToValueAtTime(.001,e+3.6),t.connect(n).connect(s).connect(ui),t.start(e),t.stop(e+3.7)},bip(i=660,e=.12,t=.12){if(!lt)return;let n=lt.currentTime,s=lt.createOscillator(),r=lt.createGain();s.type="triangle",s.frequency.setValueAtTime(i,n),s.frequency.exponentialRampToValueAtTime(i*1.5,n+e),r.gain.setValueAtTime(t,n),r.gain.exponentialRampToValueAtTime(.001,n+e*2),s.connect(r).connect(ui),s.start(n),s.stop(n+e*2.1)},sirene(i=6){if(!lt)return;let e=lt.currentTime,t=lt.createOscillator(),n=lt.createGain(),s=lt.createBiquadFilter();s.type="lowpass",s.frequency.value=900,t.type="sawtooth",t.frequency.setValueAtTime(180,e),t.frequency.linearRampToValueAtTime(560,e+2.2),t.frequency.setValueAtTime(560,e+i-2),t.frequency.linearRampToValueAtTime(190,e+i),n.gain.setValueAtTime(.001,e),n.gain.linearRampToValueAtTime(.055,e+1.5),n.gain.setValueAtTime(.055,e+i-1.5),n.gain.linearRampToValueAtTime(.001,e+i),t.connect(s).connect(n).connect(ui),t.start(e),t.stop(e+i)}};var ke=i=>document.getElementById(i),ns=(i=0,e=0,t=0)=>new G(i,e,t),Ut=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),Me=(i=1,e=0)=>e+Math.random()*(i-e),Sn=(i,e,t)=>i+(e-i)*t,yn=(i,e)=>1-Math.exp(-i*e),c0="avantlimpact",it={q:0,son:1,cat:0,pr:{}};try{Object.assign(it,JSON.parse(localStorage.getItem(c0)||"{}")),it.pr=it.pr||{}}catch{}it.pi=(it.pi||[0,0,0,0,0]).slice(0,5);it.lv=(it.lv||[0,0,0,0,0]).slice(0,5);var ts=null,Pr=()=>{try{localStorage.setItem(c0,JSON.stringify(it))}catch{}},l0=new URLSearchParams(location.search),u0=matchMedia("(pointer:coarse)").matches,xM=[{n:"EF1",t:"Premier signe",L:1900,w:11,kmh:150,vt:27,pl:4,ch:0,dg:"Le vent se l\xE8ve. Rejoins l\u2019abri."},{n:"EF2",t:"Terre arrach\xE9e",L:2300,w:15,kmh:200,vt:28.5,pl:6,ch:1,dg:"Des d\xE9bris tombent du ciel."},{n:"EF3",t:"La ferme s\u2019envole",L:2700,w:19,kmh:265,vt:30,pl:8,ch:2,dg:"Elle avale tout et grossit. Garde du boost."},{n:"EF4",t:"Mur de poussi\xE8re",L:3100,w:24,kmh:330,vt:31,pl:10,ch:3,dg:"On ne voit plus l\u2019horizon."},{n:"EF5",t:"Fin du monde",L:3600,w:30,kmh:480,vt:32,pl:12,ch:4,dg:"Personne n\u2019en est jamais revenu."}],mu=(i,e,t)=>i.map((n,s)=>({n:"Niveau "+(s+1),t:n,L:1900+s*450,vt:27.4+s*.95,pl:5+s*2,dg:e[s],val:t[s]})),Ln=[{id:"tornade",n:"Tornade",p:"La tornade est derri\xE8re toi. L\u2019abri est devant.",mort:"Emport\xE9",but:"l\u2019abri",niv:xM},{id:"tsunami",n:"Tsunami",p:"La mer arrive. Monte \xE0 l\u2019abri avant elle.",mort:"Englouti",cri:"La vague te rattrape !",vu:i=>i+" m de haut",niv:mu(["La mer se retire","Mar\xE9e noire","La c\xF4te dispara\xEEt","M\xE9gatsunami"],["Prends la route de la colline.","Des conteneurs barrent la route.","Elle est plus rapide que pr\xE9vu.","Trente m\xE8tres d\u2019eau derri\xE8re toi."],[14,19,24,31])},{id:"volcan",n:"Volcan",p:"La montagne explose. La nu\xE9e br\xFBle tout.",mort:"Br\xFBl\xE9 par la nu\xE9e",cri:"La nu\xE9e te rattrape !",vu:i=>i+" \xB0C",niv:mu(["Le r\xE9veil","Pluie de feu","Nu\xE9e ardente","Super-\xE9ruption"],["\xC9vite les roches en feu.","Regarde le ciel.","La nu\xE9e descend du volcan.","Tout le ciel s\u2019enflamme."],[420,610,820,1080])},{id:"seisme",n:"S\xE9isme",p:"La ville s\u2019ouvre en deux sous tes roues.",mort:"Tomb\xE9 dans la faille",cri:"Le sol s\u2019effondre !",vu:i=>"Magnitude "+String(i).replace(".",","),niv:mu(["Premi\xE8re secousse","La rue se fend","Tout s\u2019\xE9croule","La grande faille"],["Contourne les fissures.","En boost, tu peux sauter les fissures.","Les immeubles tombent sur la route.","Il ne restera rien de la ville."],[6.4,7.2,8.1,9.3])},{id:"avalanche",n:"Avalanche",p:"Toute la montagne se d\xE9croche.",mort:"Enseveli",cri:"La neige te rattrape !",vu:i=>i+" km/h",niv:mu(["La plaque se d\xE9tache","Blocs de glace","Mur blanc","La montagne s\u2019effondre"],["Descends vers l\u2019abri.","Des blocs tombent sur la route.","Garde du boost.","Plus rien ne l\u2019arr\xEAte."],[160,220,290,370])}],ye=0,Nn=Ln[0].niv,As=null;it.et&&!it.pr.tornade&&(it.pr.tornade={n:it.n||1,et:it.et},delete it.n,delete it.et);var Au=(i=ye)=>it.pr[Ln[i].id]||(it.pr[Ln[i].id]={n:1,et:{}}),Ks=ke("c"),rn=new ou({canvas:Ks,antialias:!1,powerPreference:"high-performance",stencil:!1}),sd="";try{let i=rn.getContext(),e=i.getExtension("WEBGL_debug_renderer_info");sd=e?i.getParameter(e.UNMASKED_RENDERER_WEBGL):""}catch{}var vM=/Mali-(4|T|G3|G5[12])|Adreno.*\b[2-5]\d\d\b|PowerVR|Intel.*HD/i.test(sd)||(navigator.deviceMemory||8)<=3,Gn=+l0.get("q")||it.q||(vM?1:u0?2:3);rn.toneMapping=yi;rn.shadowMap.enabled=Gn>1;rn.shadowMap.type=vr;var _n=new ar;_n.fog=new aa(9071176,.002);var Mt=new un(58,1,.15,2600),hi=new Gs(16761466,4.6);_n.add(hi,hi.target);if(Gn>1){hi.castShadow=!0,hi.shadow.mapSize.set(Gn>2?2048:1024,Gn>2?2048:1024);let i=hi.shadow.camera;i.left=i.bottom=-34,i.right=i.top=34,i.near=1,i.far=160,hi.shadow.bias=-6e-4,hi.shadow.normalBias=.05}var Za=new Aa(10126712,5913634,1.05);_n.add(Za);var rd=new Gs(12372223,0);rd.position.set(-.3,1,.5);_n.add(rd);var _M={type:Kn,samples:Gn>1?4:0},yu=new Tn(4,4,_M),Ar=new Tn(4,4,{type:Kn,depthBuffer:!1}),Qf=Ar.clone(),yM=Ar.clone(),MM=new ys(-1,1,1,-1,0,1),od=new St(new wn(2,2)),h0=new ar;od.frustumCulled=!1;h0.add(od);var ad="varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",gu=(i,e)=>{od.material=i,rn.setRenderTarget(e),rn.render(h0,MM)},Ys=new $t({uniforms:{a:{value:null},p:{value:new xe},s:{value:1}},vertexShader:ad,depthTest:!1,fragmentShader:"varying vec2 u;uniform sampler2D a;uniform vec2 p;uniform float s;void main(){vec3 c=vec3(0.);float w=0.;for(int i=-5;i<=5;i++){float k=exp(-float(i*i)/9.);vec3 q=texture2D(a,u+p*float(i)).rgb;if(s>.5){float l=max(q.r,max(q.g,q.b));q*=smoothstep(1.0,2.4,l);q=min(q,vec3(9.));}c+=q*k;w+=k;}gl_FragColor=vec4(c/w,1.);}"}),Rs=new $t({uniforms:{a:{value:null},b:{value:null},t:Ue.t,ex:{value:1},vi:{value:0},no:{value:0},px:{value:new xe},bl:{value:Gn>1?1:0},de:{value:0}},vertexShader:ad,depthTest:!1,fragmentShader:`varying vec2 u;uniform sampler2D a,b;uniform float t,ex,vi,no,bl,de;uniform vec2 px;float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
 void main(){vec2 q=u-.5;vec3 c;if(vi>.01){c=vec3(0.);for(int i=0;i<6;i++)c+=texture2D(a,u-q*vi*.018*float(i)*dot(q,q)*4.).rgb;c/=6.;}else c=texture2D(a,u).rgb;c+=texture2D(b,u).rgb*.55*bl;c*=ex;
 c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14);float l=dot(c,vec3(.2126,.7152,.0722));
 c=mix(vec3(l),c,.90);c=mix(c*vec3(.97,.98,.99)+vec3(.002,.002,.003),c*vec3(1.06,1.0,.90),smoothstep(.04,.55,l));c=pow(max(c,0.),vec3(1./2.2));c=mix(c,c*c*(3.-2.*c),.42);
 float r=dot(q,q);c*=1.-smoothstep(.10,.62,r)*.62;c=mix(c,c*vec3(.75,.30,.22),de*smoothstep(.12,.5,r));c+=(h(u*px+fract(t)*91.)-.5)*.034;c*=1.-no;gl_FragColor=vec4(c,1.);}`}),Rr=1,Ka=1,$a=1,ja=Gn>2?1.5:Gn>1?/Apple/.test(sd)?1.6:1.25:.8,ed=()=>Mt.aspect<1?68:Math.min(56,2*Math.atan(1/Mt.aspect)*180/Math.PI*1.04);function Su(){Ka=Ks.clientWidth||innerWidth,$a=Ks.clientHeight||innerHeight,Rr=Math.min(devicePixelRatio||1,ja);let i=Math.round(Ka*Rr),e=Math.round($a*Rr);rn.setPixelRatio(1),rn.setSize(i,e,!1),yu.setSize(i,e);let t=Math.max(2,i>>2),n=Math.max(2,e>>2);Ar.setSize(t,n),Qf.setSize(t,n),yM.setSize(t,n),Rs.uniforms.px.value.set(i,e),Mt.aspect=Ka/$a,Mt.fov=ed(),Mt.updateProjectionMatrix()}var Eu=()=>{(scrollX||scrollY)&&scrollTo(0,0),(Ks.clientWidth!==Ka||Ks.clientHeight!==$a)&&Su()};window.ResizeObserver&&new ResizeObserver(Eu).observe(Ks);for(let i of["resize","orientationchange","pageshow","fullscreenchange"])addEventListener(i,()=>{Eu();for(let e of[80,300,700,1500])setTimeout(Eu,e)});window.visualViewport&&visualViewport.addEventListener("resize",Eu);var Mu=new Tn(320,96,{type:Kn}),No=new un(34,3.4,.5,2e3),bM=new $t({uniforms:{a:{value:Mu.texture}},vertexShader:ad,depthTest:!1,fragmentShader:"varying vec2 u;uniform sampler2D a;void main(){vec3 c=texture2D(a,vec2(1.-u.x,u.y)).rgb*1.15;c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14);c=pow(c,vec3(1./2.2));gl_FragColor=vec4(c,1.);}"}),D={mode:"charge",niv:0,t:0,tm:0},E={x:0,y:0,z:0,a:0,vx:0,vz:0,v:0,st:0,gaz:1,sante:100,boost:50,bo:0,rx:0,rz:0,vy:0,h:0,air:0,inv:0,champ:0},hn={g:0,d:0,f:0,b:0,ar:0},Ee={x:0,z:260,vx:0,vz:0,ph:"suit",t:0,cote:1,gap:150,w:18},ct,fn,Cr,Kt,f0=[],Ir=[],es=0,ws=0,Tr=ns(0,3,-9),wr=ns(0,1,10),fi=0;var xu=3,bu=60,SM=0,Zs,di=i=>{let[e,t]=Ji(i,0);return e};function Pn(i,e="",t=2.6,n=""){let s=ke("msg");s.innerHTML=`<b>${i}</b>${e?`<span>${e}</span>`:""}`,s.className="on "+n,clearTimeout(Pn.k),Pn.k=setTimeout(()=>s.className=n,t*1e3)}function EM(){for(let i of Ir)_n.remove(i.m);Ir=[]}var Do={arbre:[3,1],conteneur:[2.7,2],barque:[2.3,1.75],voiture:[2,1.75]},TM=[["paille","paille","arbre","caisse","tole"],["conteneur","barque","voiture","arbre","caisse","barque"],["arbre","bloc","arbre","voiture","bloc"],["voiture","bloc","caisse","bloc","voiture"],["rocher","arbre","rocher","voiture","arbre"]];function Cs(i,e,t,n=0){let s=ct.types[i](),[r,o]=Ji(e,t),a={k:i,m:s,x:r,z:o,r:{paille:1,arbre:2.6,tole:1,jerry:.9,caisse:.8,bombe:1.1,bloc:1.1,rocher:1.2,conteneur:2.8,barque:2.4,voiture:2.2,piece:.9,avion:3}[i],h:{paille:.83,arbre:.32,tole:.12,jerry:.12,caisse:.5,bombe:.7,bloc:.6,rocher:1,conteneur:1.22,barque:.5,voiture:0,piece:0,avion:-.25}[i],y:0,vx:0,vz:0,vy:0,vol:0,ry:Me(6.28),w:Me(3,-3)};if(a.y=Cn(r,o)+a.h,n){a.vol=1,a.y+=n,a.vy=-2;let c=Me(1);a.w=Me(6,3)}return i==="arbre"&&(a.ry=Math.atan(Rn(o))+Me(.5,-.5)),Do[i]&&i!=="arbre"&&(a.ry=Math.atan(Rn(o))+Math.PI/2+Me(.35,-.35)),i==="paille"&&(a.ry=Me(.6,-.6)),i==="tole"&&(s.rotation.x=-1.5),s.position.set(r,a.y,o),s.rotation.y=a.ry,_n.add(s),Ir.push(a),a}function cd(i){D.niv=i;let e=Nn[i];if(EM(),D.G=150,D.phi=0,D.pal=0,D.av=D.ev=D.es=D.nb=0,D.cap=Math.atan(Rn(0)),D.fz=[],D.fi=0,E.saut=0,Rs.uniforms.no.value=0,Ct.fin.x=e.L,ct.tombe.clear(),ct.pots.forEach(o=>o.i=-1),Object.assign(E,{x:di(0),z:0,a:Math.atan(Rn(0)),vx:0,vz:0,v:0,st:0,sante:100,boost:50,bo:0,h:0,vy:0,air:0,rx:0,rz:0,inv:0,capt:0}),E.y=Cn(E.x,E.z),Kt.G.visible=!0,Kt.G.scale.setScalar(1),Object.assign(Ee,{x:di(-190)+6,z:-215,vx:0,vz:0,ph:"suit",t:0,gap:170,w:e.w||18,cote:Math.random()<.5?1:-1,n:0}),Ue.vent.value=ye?[0,1.1,.7,.35,1.2][ye]+i*.08:1+i*.16,Ue.dens.value=ye?[0,.0021,.0026,.003,.0024][ye]+i*3e-4:.0017+i*42e-5,ye&&(Ue.tor.value.set(1e5,1e5,300,1),Ee.x=Ee.z=1e5),fn.m.visible=fn.deb.visible=!ye,fn.u.opa.value=1,ye===3){for(let c of Ct.fiss)c.set(-1e6,2.4,1,0);let o=300,a=1;for(;o<e.L-170;)D.fz.push({z:o,c:Me()<.35?a:a=-a,l:Me(5.4,4)}),o+=Me(250,170)-i*18}Ct.gouf=Ue.gouf.value=-1e6,ye||(ct.granges[0].poser(-62,-25,Math.PI*0+.25),ct.granges[0].im.visible=!0,ct.gz=[420+Me(120),0].concat([]),ct.granges[1].poser(ct.gz[0],Me()<.5?27:-25,Me(.6,-.6)+Math.PI),ct.gp=1);let[t,n]=Ji(e.L,0);ct.abri.position.set(t,ni(t,n)-.05,n),ct.abri.rotation.y=Math.atan(Rn(e.L)),Ue.pads.value[2].set(t,n+13,24),Ue.pads.value[3].set(0,0,0);for(let o=160;o<e.L-120;o+=Me(210,150))Cs("jerry",o,Me(2.4,-2.4));let s=230,r=(e.L-420)/(e.pl+6);for(let o=0;o<e.pl+6&&(s+=r*Me(1.25,.75),!(s>e.L-140));o++){let a=TM[ye],c=a[Math.floor(Me(a.length))],l=Me()<.5?1:-1;ye===3&&D.fz.some(u=>Math.abs(u.z-s)<26)||Cs(c,s,c==="arbre"?l*2.6:Do[c]?l*Me(2.7,2):l*Me(2.7,.6))}ts&&wM(e)}function wM(i){let e=()=>{let n=kn.map((s,r)=>r).filter(s=>it.lv[s]<3);return n.length?n[Math.floor(Me(n.length))]:-1};D.pr=[0,0,0,0,0];let t=(n,s,r)=>{let o=e();if(o<0)return;D.pq=[o,Math.min(2,it.lv[o])];for(let c=0;c<6&&(Ir.some(l=>Math.abs(l.z-n)<9)||ye===3&&D.fz.some(l=>Math.abs(l.z-n)<16));c++)n+=6;let a=Cs("piece",n,s);a.slot=o,a.val=r};for(let n=190+Me(40);n<i.L-130;n+=Me(330,230))t(n,Me(2.5,-2.5),1);if(ye!==3){let n=i.L*Me(.62,.4),s=Cs("avion",n,-13.5);s.ry=s.m.rotation.y=Math.atan(Rn(n))+Me(.5,.2),t(n+9,-2.2,3)}}var AM=8,RM=["La tornade grossit !","La vague grandit !","La nu\xE9e gonfle !","La faille s\u2019\xE9largit !","L\u2019avalanche grossit !"];function o0(i){if(i.av||i.pris||D.mode!=="jeu"||Math.abs(i.x-Ki(i.z))>18)return;i.av=1,D.nb++,D.av+=/piece|avion|conteneur|voiture|barque|arbre/.test(i.k)?2:1;let e=Math.min(5,Math.floor(D.av/AM));e>D.ev&&(D.ev=e,Pn(RM[ye],`Force ${e+1} \xB7 elle a aval\xE9 ${D.nb} objets`,2,"al"),At.sirene(2),En=Math.max(En,.3))}function CM(i){let e=Nn[D.niv],t=d0();Ee.t+=i,Ee.w=e.w*(1+.075*D.es);let n,s,r=26,o=.9,a=Ee.z-E.z;if(D.mode==="intro"||D.mode==="menu")n=di(E.z-150)+5+Math.sin(D.t*.2)*9,s=E.z-165+Math.sin(D.t*.13)*14,r=9;else if(D.mode==="gagne")n=di(ct.abri.position.z-95),s=ct.abri.position.z-95,r=20,D.tm>1.5&&(fn.u.opa.value=Math.max(0,fn.u.opa.value-i*.22));else if(D.mode==="jeu"){let d=fn.u.opa;Ee.ph==="suit"?(n=di(Ee.z+20)+Math.sin(D.t*.6)*4,Math.hypot(Ee.x-E.x,a)<Ee.w*5?(n=E.x,s=E.z):s=Ee.z+60,r=a<-170?48:27.2+D.niv*.45+t*.85+D.es*.16+(a<-110?4:0),o=2.2,d.value=Math.min(1,d.value+i*.8),Ee.t>11+D.niv*1.5&&E.z<e.L-420&&(Ee.t=0,Ee.ph="calme",Pn("Elle faiblit","Prends de l\u2019avance !",1.8))):(n=di(Ee.z+20)+Math.sin(D.t*.6)*4,s=Ee.z+60,r=a<-150-D.niv*4?E.v:22.5+D.niv*.8+t*.8+D.es*.16,d.value=Sn(d.value,.62,yn(1,i)),Math.hypot(Ee.x-E.x,a)<Ee.w*5&&(n=E.x,s=E.z),Ee.t>5.5-D.niv*.5&&(Ee.ph="suit",Ee.t=0,Pn("Elle repart sur toi !","",1.6,"al"),At.sirene(4),At.tonnerre(.1),es=1))}else n=Ee.x,s=Ee.z;let c=n-Ee.x,l=s-Ee.z,u=Math.hypot(c,l)+.01,h=Math.min(r,u*1.2);Ee.vx+=(c/u*h-Ee.vx)*yn(o,i),Ee.vz+=(l/u*h-Ee.vz)*yn(o,i),Ee.x+=Ee.vx*i,Ee.z+=Ee.vz*i;let f=Ee.w*(1+.06*Math.sin(D.t*.8));Ue.tor.value.set(Ee.x,Ee.z,300,f*(.35+.65*fn.u.opa.value)),fn.u.force.value=.9+D.niv*.12;for(let d of ct.granges)if(!d.etat&&d.im.visible&&D.mode==="jeu"){let m=Math.hypot(d.x-Ee.x,d.z-Ee.z);(fn.u.opa.value>.5&&m<Ee.w*3+55||d===ct.granges[1]&&D.mode==="jeu"&&d.z-E.z<95&&d.z>E.z&&ct.gp<9&&D.niv>0)&&(d.eclate(),At.bois(26),Pn("La grange s\u2019envole !","",1.8))}if(ct.granges[1].z<E.z-60&&D.mode==="jeu"){let d=E.z+Me(420,320);d<e.L-160?(ct.gp++,ct.granges[1].poser(d,Me()<.5?27:-25,Me(.6,-.6)+Math.PI)):Ue.pads.value[1].z=0}if(D.mode==="jeu"&&D.niv>0&&(ws-=i,ws<0)){ws=Me(6.5,3.6)-D.niv*.55;let d=E.z+E.v*2.1+Me(34,18);d<e.L-60&&Cs(["paille","caisse","tole","arbre","paille"][Math.floor(Me(5))],d,Me(2.8,-2.8),44)}}function d0(){let i=D.mode!=="jeu"?D.pal:E.z>Nn[D.niv].L*.7?2:E.z>Nn[D.niv].L*.35?1:0;return i>D.pal&&(D.pal=i,Pn(["La tornade acc\xE9l\xE8re !","La vague acc\xE9l\xE8re !","La nu\xE9e acc\xE9l\xE8re !","Le sol s\u2019ouvre plus vite !","L\u2019avalanche acc\xE9l\xE8re !"][ye],i>1?"Derni\xE8re ligne droite, fonce !":"Garde ton boost",2.2,"al"),At.sirene(3),At.tonnerre(.1),En=Math.max(En,.4),es=ye<3?1:es,!ye&&Ee.ph==="calme"&&(Ee.ph="suit",Ee.t=0)),D.pal}function IM(i){let e=Nn[D.niv],t=Ue.front.value,n=D.mode==="jeu";if(ye!==3&&(t.w=[0,28,74,0,58][ye]*(1+.1*D.es)),D.mode==="menu")D.G=[0,46,62,15,52][ye]+Math.sin(D.t*.23)*7,D.phi=.06;else if(D.mode==="intro"){let s=Ut(D.tm/4.6);D.G=Sn(ye===2?430:150,[0,74,86,40,80][ye],ye===2?1-Math.pow(1-s,1.6):s),D.phi=.06}else if(n){let s=Math.max(-6,E.v),r=e.vt-[0,0,.5,0,.6][ye]-.45+d0()*.6+D.es*.13+(D.G>120?5:0)+(D.G>85?1.2:0);D.G=Math.min(165,D.G+(s-r)*i*.85),D.phi=Sn(D.phi,0,yn(.6,i)),D.G<34&&!D.cr&&(D.cr=1,Pn(Ln[ye].cri,"Boost !",1.8,"al")),D.G>60&&(D.cr=0),D.G<(ye===3?2:3.2)&&Qa()}else D.mode==="gagne"||D.mode==="fin"&&D.et?D.G=Math.max(ye===1?34:20,D.G-i*9):D.mode==="panne"?D.G-=i*26:D.mode==="pris"&&(D.G-=i*7);if(D.mode==="panne"&&D.G<3&&Qa(),D.mode!=="pris"&&D.mode!=="fin")if(fi=Ut(1-(D.G-6)/62),ye===3){let s=E.z-D.G;Ct.gouf=Ct.gouf<-1e5?s:Math.max(Ct.gouf,s)}else{D.cap=Sn(D.cap,Math.atan(Rn(E.z)),yn(1.6,i));let s=D.cap+(ye===1?1:-1)*D.phi,r=Math.sin(s),o=Math.cos(s);t.x=r,t.y=o,t.z=E.x*r+E.z*o-D.G}else ye!==3&&(t.z+=i*(D.mode==="pris"?15:0));if(ye===3){if(D.mode==="menu"&&(Ct.gouf=E.z-D.G),Ue.gouf.value=Ct.gouf,Math.random()<i*26){let s=di(Ct.gouf)+Me(26,-26),r=Ct.gouf+Me(4,-1);As.tomber(s,r),Math.random()<.45&&ct.nuage(s,Es(s,r)+Me(2),r,Me(9,4),Me(3,-3),Me(5,2),2,2.4,.42)}if(n||D.mode==="panne")for(let s of D.fz){let r=s.z-E.z;if(!s.o&&r<96&&(s.o=1,s.k=D.fi++%6,Ct.fiss[s.k].set(s.z,s.l,s.c,0)),s.o===1&&r<70){s.o=2,At.coup(1.1,70),At.tonnerre(0),En=Math.max(En,.55),Pn(s.c>0?"Fissure ! Passe \xE0 droite":"Fissure ! Passe \xE0 gauche","",1.6);for(let o=0;o<9;o++){let a=di(s.z)+s.c*Me(9);ct.nuage(a,Es(a,s.z)+.6,s.z+Me(2,-2),3,Me(2,-2),Me(6,2),Me(2,-2),1.7,.5)}}s.o===2&&(Ct.fiss[s.k].w=Math.min(1,Ct.fiss[s.k].w+i*1.6))}Math.random()<i*(.1+D.niv*.05)&&D.mode!=="menu"&&(En=Math.max(En,.22),At.coup(.5,60))}else{let s={x:t.y,z:-t.x},r=Mt.position.x*t.y-Mt.position.z*t.x;if(Math.random()<i*(ye===1?30:16)&&D.G<130){let o=r+Me(70,-70),a=Me(4,-7),c=t.x*(t.z-a)+t.y*o,l=t.y*(t.z-a)-t.x*o,u=ye===1&&Math.random()<.5?Ue.front.value.w*Me(1,.8):Me(3);ct.nuage(c,Cn(c,l)+u,l,Me(ye===1?8:15,4),t.x*9,Me(4),t.y*9,1.9,ye===1?.42:.36)}}if(n&&(ws-=i,ws<0)){let s=E.z+E.v*2.2+Me(30,16),r=s<e.L-70;if(ye===2){ws=Me(3.2,1.9)-D.niv*.3,r&&Cs("bombe",s,Me(3,-3),52);for(let o=0;o<2;o++)Cs("bombe",E.z+Me(120,30),(Me()<.5?1:-1)*Me(46,9),Me(90,50))}else ye===4?(ws=Me(6.2,4.2)-D.niv*.55,r&&Cs("rocher",s,Me(2.8,-2.8),42)):ws=9}}function a0(i){let e=Nn[D.niv],t=D.mode==="jeu"||D.mode==="gagne",n=Ut(hn.g-hn.d,-1,1);hn.ax?E.st=Sn(E.st,Ut(-hn.ax,-1,1),yn(12,i)):E.st=Sn(E.st,n,yn(n?7:10,i));let s=(E.x-Ki(E.z))/Math.hypot(1,Rn(E.z));E.d=s,E.champ=Ut((Math.abs(s)-3.3)/1.2),E.bo=hn.b&&E.boost>0&&!hn.f&&D.mode==="jeu"?1:0,E.bo&&(E.boost=Math.max(0,E.boost-i*24*[1,.84,.7,.58][it.lv[1]]));let r=.8+.2*E.sante/100,o=it.lv[0],a=it.lv[2],c=(29+o*.85+E.bo*(13+o))*r*(1-.46*[1,.8,.6,.4][a]*E.champ),l=Math.sin(E.a),u=Math.cos(E.a),h=E.vx*l+E.vz*u,f=E.vx*u-E.vz*l,d=Ee.x-E.x,m=Ee.z-E.z,v=Math.hypot(d,m)+.1,g=ye?0:fn.u.opa.value,x=g*Ut((Ee.w*8-v)/(Ee.w*8));ye||(fi=g*Ut(1-(v-Ee.w)/(Ee.w*7)));let y=d/v,T=m/v,_=[1,.85,.7,.56][it.lv[4]],A=Math.pow(x,2.4)*(25+D.niv*2)*_,M=(y*.92+T*.42)*A-(ye?0:.45*_*Ue.vent.value*(.5+.5*Math.sin(D.t*1.7))),p=(T*.92-y*.42)*A;if(E.asp=A,A>8&&D.mode==="jeu"?(D.as||(D.as=1,Pn("Elle t\u2019aspire !","Boost pour t\u2019arracher",1.7,"al")),Math.random()<i*26&&ct.nuage(E.x+Me(4,-4),E.y+Me(1.5,.2),E.z+Me(4,-4),Me(3,1.4),y*(14+A)+T*6,Me(5,1),T*(14+A)-y*6,1.1,.42)):A<3&&(D.as=0),D.mode==="jeu"||D.mode==="gagne"){let H=hn.f?-26:h<c?(E.bo?15:8.5)*(1+.09*o)*(1-.55*h/c):-(h-c)*1.6;hn.f&&h<.3&&(H=0),hn.ar&&(H=h>-7?-9:0),D.mode==="gagne"&&(H=-h*1.1),h+=H*i,hn.f&&h<0&&!hn.ar&&(h=0),h+=(M*l+p*u)*i*.62,f+=(M*u-p*l)*i*1.05;let K=(E.champ?3.4:5.2)*(1+.08*a),ce=f;f*=Math.exp(-K*i);let de=(1+.05*a)*E.st*Ut(Math.abs(h)/7)*(1.18-.36*Ut(h/40))*Math.sign(h+.01);E.a+=de*i;let Ie=Math.sin(E.a),Q=Math.cos(E.a);E.vx=h*Ie+f*Q,E.vz=h*Q-f*Ie,E.x+=E.vx*i,E.z+=E.vz*i,E.v=h,E.vl=f}E.saut=ye===3&&E.v>33.5?.35:Math.max(0,(E.saut||0)-i);let b=E.saut>0?Es:Cn,P=(H,K)=>b(E.x+H*Math.cos(E.a)+K*Math.sin(E.a),E.z-H*Math.sin(E.a)+K*Math.cos(E.a)),C=(P(.75,1.4)+P(-.75,1.4))/2,O=(P(.75,-1.4)+P(-.75,-1.4))/2,V=(P(.75,1.4)+P(.75,-1.4))/2,S=(P(-.75,1.4)+P(-.75,-1.4))/2,I=(Math.random()-.5)*Math.abs(E.v)*(9e-4+.0035*E.champ),L=(C+O)/2;E.vy+=((L-E.y)*160-E.vy*15)*i,E.y+=E.vy*i+I,E.y=Math.max(E.y,L-.1),E.lev>.05&&(E.y+=E.lev*i*3);let U=Ut((E.v-(E.v0||0))/i*.0045,-.07,.05);E.v0=E.v;let z=Ut((A-9)/22)*.3;E.lev=Sn(E.lev||0,z,yn(5,i)),E.rx=Sn(E.rx,Math.atan2(O-C,2.8)-U+E.lev*(T*u+y*l<0?1:-1)*(.8+.2*Math.sin(D.t*13)),yn(9,i)),E.rz=Sn(E.rz,Math.atan2(V-S,1.5)+E.st*.05*Ut(E.v/25)+Ut((M*u-p*l)*.01,-.22,.22)+Math.sin(D.t*7)*.012*fi,yn(8,i)),ts&&ts.maj(i,E.bo,D.t);let k=Kt.G;k.position.set(E.x,E.y+(Kt.leve||0),E.z),k.rotation.set(E.rx,E.a,E.rz,"YXZ"),Kt.rot=(Kt.rot||0)+E.v*i/(.4+(Kt.leve||0));for(let H of Kt.rs)H.r.rotation.x=Kt.rot,H.av&&(H.rotation.y=E.st*.45);if(Ue.camion.value.set(E.x,E.z,E.champ>.3?1:0,0),Kt.mats._feu.emissiveIntensity=hn.f?7:1.6,E.v>4&&Math.random()<i*(14+E.v*.7)){let H=Math.random()<.5?.8:-.8;ct.nuage(E.x-l*1.8+u*H,E.y+.35,E.z-u*1.8-l*H,1.5+E.v*.05,M*.4+Me(1,-1),.9,p*.4,1.25,.3*(E.champ?.5:1))}if(E.sante<45&&Math.random()<i*14&&ct.nuage(E.x+l*1.6,E.y+1.2,E.z+u*1.6,.8,M*.3,1.6,p*.3,1.2,.4),E.inv-=i,D.mode==="jeu"&&E.sante>0&&(E.sante=Math.min(100,E.sante+i*.5)),D.mode==="jeu"){for(let H of Ir){let K=H.x-E.x,ce=H.z-E.z;if(H.vol||Math.abs(ce)>12)continue;let de=K*l+ce*u,Ie=K*u-ce*l,Q=H.k==="arbre"?.6:H.r*.8;if(H.k==="piece"){if(Math.abs(de)<2.7&&Math.abs(Ie)<1.9&&!H.pris){H.pris=1,H.m.visible=!1;let _e=H.slot,Te=it.lv[_e];it.pi[_e]+=H.val,D.pr[_e]+=H.val,Pr(),At.bip(420),At.coup(.35,520),Tu(30);let Be=Ts[Math.min(2,Te)];Pn(`+${H.val} ${kn[_e].t[Math.min(3,Te+1)]}`,it.pi[_e]>=Be?"Pr\xEAt \xE0 installer au garage":`${kn[_e].n} ${it.pi[_e]}/${Be}`,1.6)}continue}if(H.k==="jerry"){Math.abs(de)<2.6&&Math.abs(Ie)<1.75&&!H.pris&&(H.pris=1,H.m.visible=!1,E.boost=Math.min(100,E.boost+34),D.j=(D.j||0)+1,At.bip(620),Pn("+ Boost","",.9));continue}if(Math.abs(de)<2.1+(Do[H.k]?Do[H.k][0]+.6:Q)){let _e=Math.abs(Ie)<.85+(H.k==="arbre"?0:H.r*.8);if(Do[H.k]){let Te=Math.cos(H.ry),Be=Math.sin(H.ry),[ve,we]=Do[H.k];_e=0;for(let je=-ve;je<=ve;je+=.6){let Ce=H.x+Te*je-E.x,Ze=H.z-Be*je-E.z,Je=Ce*l+Ze*u,le=Ce*u-Ze*l;if(Math.abs(Je)<2+we*.4&&Math.abs(le)<we){_e=1;break}}}if(_e&&E.inv<0){let Te=Ut(Math.abs(E.v)/30),Be={paille:13,arbre:24,tole:8,caisse:12,bombe:18,bloc:18,rocher:15,conteneur:28,barque:17,voiture:25,avion:26}[H.k]*(.2+.6*Te)*[1,.82,.66,.5][it.lv[3]];E.sante-=Be,E.inv=.7;let ve={paille:.55,arbre:.28,tole:.8,caisse:.62,bombe:.6,bloc:.5,rocher:.62,conteneur:.18,barque:.45,voiture:.32,avion:.25}[H.k],we=Sn(ve,1,.13*it.lv[3]),je=/conteneur|voiture|arbre|avion/.test(H.k);E.vx*=we,E.vz*=we,E.vy+=H.k==="tole"?1:2.4,At.coup(.5+Te,H.k==="tole"?420:150),H.k==="caisse"&&At.bois(8),En=.35*(.4+Te),H.vx=je?(Ie>0?1:-1)*u*4:l*E.v*1.1+Me(3,-3),H.vz=je?-(Ie>0?1:-1)*l*4+2:u*E.v*1.1,H.vy=je?.5:3+Te*4,H.lib=1,H.rou=0,je&&(E.vx-=(Ie>0?1:-1)*u*5,E.vz+=(Ie>0?1:-1)*l*5);for(let Ce=0;Ce<5;Ce++)ct.nuage(E.x+l*2.4,E.y+.8,E.z+u*2.4,1.6,Me(4,-4),Me(3),Me(4,-4),1,.5);Tu(60)}}}!ye&&fn.u.opa.value>.45&&v<Ee.w*1.6+2||ye===3&&E.saut<=0&&lu(E.x+l*.6,E.z+u*.6)>7?Qa():E.sante<=0&&(E.sante=0,D.mode="panne",D.tm=0,Pn("Moteur mort",["La tornade arrive","La vague arrive","La nu\xE9e arrive","Le sol s\u2019ouvre","La neige arrive"][ye],2.5,"al")),E.z>e.L+2&&LM()}}var En=0,Tu=i=>ec.vib(i);function PM(i){D.es=Sn(D.es,D.ev,yn(.8,i));let e=Ue.front.value;for(let t of Ir){if(ye&&!t.av&&!t.vol&&(ye===3?t.z<Ct.gouf-1:t.x*e.x+t.z*e.y<e.z-2)&&o0(t),t.rou){t.x+=t.vx*i,t.z+=t.vz*i,t.y=Sn(t.y,Cn(t.x,t.z)+t.h+Math.abs(Math.sin(D.t*5+t.z))*.25,yn(14,i)),t.m.rotation.z-=t.vx*i/1.1,t.m.position.set(t.x,t.y,t.z),Math.random()<i*9&&ct.nuage(t.x+1,t.y-.5,t.z,1.8,3,1,0,1,.4),t.x-Ki(t.z)<-34&&(t.rou=0,t.pris=1);continue}if(ye===3&&t.z<Ct.gouf-1&&!t.vol){t.vy-=14*i,t.y+=t.vy*i,t.m.position.y=t.y,t.m.rotation.x+=i,t.m.visible=t.y>-60;continue}t.k==="bombe"&&t.vol&&Math.abs(t.z-E.z)<130&&Math.random()<i*24&&ct.nuage(t.x,t.y+1.5,t.z,2.6,0,1.5,0,1.5,.5);let n=Ee.x-t.x,s=Ee.z-t.z,r=Math.hypot(n,s)+.1;if(!ye&&!t.pris&&fn.u.opa.value>.5&&r<Ee.w*2.6&&!t.asp&&(t.asp=1,o0(t)),t.asp)t.vx+=(-s/r*28+n/r*18-t.vx)*i*1.6,t.vz+=(n/r*28+s/r*18-t.vz)*i*1.6,t.vy+=(12-t.vy)*i,t.x+=t.vx*i,t.z+=t.vz*i,t.y+=t.vy*i,t.m.rotation.x+=i*4,t.m.rotation.z+=i*3;else if(t.vol){t.vy-=16*i,t.y+=t.vy*i,t.m.rotation.x+=t.w*i,t.m.rotation.z+=t.w*.6*i;let o=Cn(t.x,t.z)+t.h;if(t.om||(t.om=1),t.y<=o)if(t.y=o,Math.abs(t.vy)>7&&!t.reb){t.reb=1,t.vy=-t.vy*.22;let a=Ut(1-Math.hypot(t.x-E.x,t.z-E.z)/70);At.coup(.9*a+.05,110),En=Math.max(En,.3*a);for(let c=0;c<7;c++)ct.nuage(t.x+Me(1,-1),o,t.z+Me(1,-1),2.4,Me(5,-5),Me(3,.5),Me(5,-5),1.3,.5)}else t.vol=0,t.m.rotation.set(t.k==="tole"?-1.5:0,t.ry,0)}else if(t.lib){t.vy-=14*i,t.x+=t.vx*i,t.z+=t.vz*i,t.y+=t.vy*i,t.m.rotation.x+=t.vz*i*.8;let o=Cn(t.x,t.z)+t.h;t.y<o&&(t.y=o,t.vy=-t.vy*.3,t.vx*=.8,t.vz*=.8,Math.hypot(t.vx,t.vz)<1&&(t.lib=0))}else if(t.k==="piece"){t.m.rotation.y+=i*.9,t.y=Cn(t.x,t.z)+.22+Math.sin(D.t*2.4+t.z)*.06;let o=t.m.children[1];o&&(o.material.opacity=.26+.14*Math.sin(D.t*4+t.z))}else t.k==="jerry"&&(t.m.rotation.y+=i*1.8,t.y=Cn(t.x,t.z)+.28+Math.sin(D.t*3+t.z)*.08);t.m.position.set(t.x,t.y,t.z),t.m.visible=!t.pris&&t.y<160&&Math.abs(t.z-E.z)<420}}function Qa(){D.mode!=="pris"&&(D.mode="pris",D.tm=0,E.an=Math.atan2(E.z-Ee.z,E.x-Ee.x),E.ra=Math.hypot(E.x-Ee.x,E.z-Ee.z),E.hh=Math.max(0,E.y-ni(E.x,E.z)),E.cp=null,E.vc=[E.vx,E.vz],ke("hud").className="",Pn(Ln[ye].mort,"",2.4,"al"),At.coup(1.2,90),Tu([80,60,200]))}function LM(){D.mode="gagne",D.tm=0,ke("hud").className="";let i=1+(E.sante>=60?1:0)+((D.j||0)>=6||E.sante>=95?1:0);D.et=i;let e=Au(),t=e.et[D.niv]||0;i>t&&(e.et[D.niv]=i),e.n<D.niv+2&&(e.n=Math.min(Nn.length,D.niv+2)),Pr(),Pn("\xC0 l\u2019abri","",2.2),At.bip(520,.2,.16)}function jf(i){i||(D.et=0),ke("msg").className="",D.mode="fin",ke("fin").className="pan on";let e=Nn[D.niv];ke("ft").textContent=i?"Tu as surv\xE9cu":Ln[ye].mort,ke("fs").innerHTML=i?`${Ln[ye].n} \xB7 ${e.n} \xB7 ${e.t}`:`Il restait ${Math.max(0,Math.round((e.L-E.z)/10)*10)} m jusqu\u2019\xE0 l\u2019abri`,ke("fs").innerHTML+=D.nb?`<br>${Ln[ye].n} : ${D.nb} objets aval\xE9s, force ${D.ev+1}`:"";let t=D.pr?D.pr.map((s,r)=>s?`${kn[r].n} +${s}`:"").filter(Boolean):[];ke("fp").textContent=t.length?"Pi\xE8ces r\xE9cup\xE9r\xE9es : "+t.join(", "):"",ud(),ke("fe").innerHTML=i?[1,2,3].map(s=>`<i class="${s<=D.et?"on":""}"></i>`).join(""):"",ke("fd").textContent=i?D.et<3?"Arrive avec moins de d\xE9g\xE2ts et plus de jerricans pour les 3 m\xE9dailles.":"Parcours parfait.":"";let n=i&&D.niv<Nn.length-1;ke("bs").hidden=!n,ke("bs").textContent=n?`Continuer vers ${Nn[D.niv+1].n}`:"",ke("br").className=n?"":"pri"}async function Ru(i){if(ye=i,Nn=Ln[i].niv,it.cat=i,Pr(),As.th===i&&D.pret)return;D.pret=1,ct.theme(i),await As.choisir(i,Cr);let e=Zf[i];hi.color.setHex(e.sol),hi.intensity=e.si,Za.color.setHex(e.hs),Za.groundColor.setHex(e.hg),Za.intensity=e.hi,Rs.uniforms.ex.value=e.ex,UM(),_n.environmentIntensity=e.env,Zs&&(Zs.intensity=i===2?260:90)}var ld=()=>{for(let i of["men","fin","cho","pau","reg","gar"])ke(i).className="pan"},NM=()=>kn.filter((i,e)=>it.lv[e]<3&&it.pi[e]>=Ts[it.lv[e]]).length,ud=()=>{let i=NM();for(let e of document.querySelectorAll(".bgar"))e.textContent=i?`Garage \xB7 ${i}`:"Garage",e.classList.toggle("neuf",!!i)},DM=[[.55,.5,2.5],[2.5,1.25,2.6],[1.2,1.2,1.2],[.5,1,.75],[2.6,.6,2.5]];function p0(){let i=ke("gl"),e=document.activeElement&&i.contains(document.activeElement)?document.activeElement.dataset.s:null;i.innerHTML=kn.map((t,n)=>{let s=it.lv[n],r=Ts[s],o=s<3&&it.pi[n]>=r;return`<button data-s="${n}" class="${o?"ok":""}"><span><b>${t.n}</b><small><i>${t.t[s]}</i>${s<3?"<s>Ensuite : "+t.t[s+1]+"</s>":""}</small></span><em>${s>2?"Au maximum":o?"Installer":it.pi[n]+" / "+r}</em><i class="jn">${[1,2,3].map(a=>`<u class="${a<=s?"on":""}"></u>`).join("")}</i></button>`}).join(""),e!==null&&i.children[e].focus({preventScroll:!0}),ud()}async function m0(){D.mode!=="menu"&&await Fo(),D.gar=1,D.vue=.6,ld(),ke("gar").className="pan on",ke("ge").textContent="Ramasse les pi\xE8ces sur la route. Une \xE9pave d\u2019avion en donne trois d\u2019un coup.",p0()}function g0(i){let e=it.lv[i];if(D.vue=DM[i][Math.min(2,it.pi[i]>=Ts[e]?e:Math.max(0,e-1))],e<3&&it.pi[i]>=Ts[e]){it.pi[i]-=Ts[e],it.lv[i]++,Pr(),ts.installe(it.lv),At.init(),At.coup(.7,300),At.bip(330,.16,.14),Tu(60);for(let t=0;t<9;t++)ct.nuage(E.x+Me(1.4,-1.4),E.y+Me(1.8,.3),E.z+Me(2,-2),1.1,Me(1,-1),Me(1.2,.3),Me(1,-1),1.1,.28);ke("ge").textContent=kn[i].t[e+1]+" install\xE9. "+kn[i].e+"."}else ke("ge").textContent=e>2?kn[i].n+" au maximum. "+kn[i].e+".":`Encore ${Ts[e]-it.pi[i]} pi\xE8ce${Ts[e]-it.pi[i]>1?"s":""} pour monter \xAB ${kn[i].t[e+1]} \xBB. ${kn[i].e}.`;p0()}async function Fo(i=it.cat){D.gar=0,ud(),ld(),await Ru(i),D.mode="menu",document.body.dataset.e="menu",ke("men").className="pan on",ke("hud").className="",ke("msg").className="",ke("sp").textContent=Ln[i].p,ke("bj").textContent=Ln[i].n==="Tornade"?"Fuir la tornade":{tsunami:"Fuir le tsunami",volcan:"Fuir le volcan",seisme:"Fuir le s\xE9isme",avalanche:"Fuir l\u2019avalanche"}[Ln[i].id],cd(Math.min(Au().n,Nn.length)-1),ye||(Ee.x=di(-150)+5,Ee.z=-165,ct.granges[0].poser(-52,-24,.25)),Mt.position.set(0,0,0)}async function Uo(i,e=ye){At.init(),ld(),await Ru(e),D.j=0,cd(i),D.mode="intro",D.tm=0,document.body.dataset.e="jeu";let t=Nn[i];ye||(Ee.x=di(-150)+5,Ee.z=-165,ct.granges[0].poser(-52,-24,.25)),D.ex=0,D.as=0,D.cr=0,Pn(ye?t.t:`${t.n} \u2014 ${t.t}`,t.dg,3),At.sirene(6),ws=5}function Cu(i){i&&D.mode!=="jeu"||!i&&D.mode!=="pause"||(i?(D.av=D.mode,D.mode="pause",ke("pau").className="pan on",At.pause(1)):(D.mode="jeu",ke("pau").className="pan",At.pause(0)))}var Ja=ns(),vu=ns(),Jt=ns(),Qi=ns();function wu(i){let e=Math.sin(E.a),t=Math.cos(E.a),n=Mt.aspect<1,s=6,r=9;if(D.mode==="menu"&&D.gar){D.va=Sn(D.va===void 0?D.vue:D.va,D.vue,yn(3,i));let l=E.a+D.va+Math.sin(D.t*.3)*.22,u=n?7.6:6.3,h=Math.cos(l),f=-Math.sin(l),d=n?0:Ka/$a>1.5?2:1.5;Jt.set(E.x+Math.sin(l)*u,E.y+2.5,E.z+Math.cos(l)*u),Jt.y=Math.max(Jt.y,Cn(Jt.x,Jt.z)+1),Qi.set(E.x+h*d,E.y+(n?-1.75:1),E.z+f*d),s=5,r=5}else if(D.mode==="menu"||D.mode==="intro"&&D.tm<4.4){let l=D.mode==="menu"?D.t*.05:0,u=E.a+(n?.02:.16)+Math.sin(l)*.05,h=D.mode==="menu"?n?9.6:7.6:Sn(n?14:12,n?8.2:7.2,Ut(D.tm/4.4));Jt.set(E.x+Math.sin(u)*h+t*(n?0:-1.2),0,E.z+Math.cos(u)*h-e*(n?0:-1.2)),Jt.y=Cn(Jt.x,Jt.z)+(n?1.75:1.35)+(ye===3?1.9:0),Qi.set(E.x-e*30+t*(n?0:-5),E.y+(ye?n?[0,9,13,4.5,12][ye]:[0,7,10,3.4,9][ye]:n?9.6:7.4),E.z-t*30-e*(n?0:-5)),D.mode==="menu"?(Mt.position.lengthSq()<1&&(Tr.copy(Jt),wr.copy(Qi)),s=2,r=2):(s=30,r=30)}else if(D.mode==="pris"&&ye)Jt.copy(E.cp||Mt.position),Qi.set(E.x,Math.max(E.y+1,ye===3?E.cp?E.cp.y-15:0:-99),E.z),s=5,r=7;else if(D.mode==="pris")Jt.set(Ee.x+Math.cos(E.an0||0)*Ee.w*7,0,Ee.z+Math.sin(E.an0||0)*Ee.w*7),Jt.copy(E.cp||Mt.position),Qi.set(E.x,E.y,E.z),s=1.5,r=5;else if(D.mode==="gagne"||D.mode==="fin"&&D.et){let l=ct.abri,u=ye===3?13:25;Jt.set(l.position.x+Math.cos(E.a)*u+Math.sin(E.a)*5,0,l.position.z-Math.sin(E.a)*u+Math.cos(E.a)*5),Jt.y=Cn(Jt.x,Jt.z)+(ye===3?7:6),Qi.set(l.position.x-Math.sin(E.a)*10-2,l.position.y+4+D.tm*.5,l.position.z-Math.cos(E.a)*10),s=1.6,r=2}else if(D.mode==="panne")Jt.set(E.x+e*8+t*3,E.y+1.6,E.z+t*8-e*3),Qi.set(E.x-e*20,E.y+6,E.z-t*20),s=2.2,r=3;else if(hn.v)Jt.set(E.x+e*7.6,E.y+2.4,E.z+t*7.6),Qi.set(E.x-e*16,E.y+4,E.z-t*16),s=14,r=14;else{let l=n?0:56-ed(),u=(n?8.6:7.2)+l*.06+E.bo*1.1,h=Math.atan2(E.vx,E.vz),f=E.v>3?E.a*.55+(E.a+Math.atan2(Math.sin(h-E.a),Math.cos(h-E.a)))*.45:E.a;Jt.set(E.x-Math.sin(f)*u,0,E.z-Math.cos(f)*u),Jt.y=Math.max(E.y+(n?3.5:2.65),Cn(Jt.x,Jt.z)+1.3),Qi.set(E.x+Math.sin(E.a)*11,E.y+(n?2.2:2-l*.1),E.z+Math.cos(E.a)*11),s=D.mode==="intro"?3.2:9,r=D.mode==="intro"?4:11}D.mode==="jeu"&&!hn.v&&(Tr.x+=E.vx*i,Tr.z+=E.vz*i,wr.x+=E.vx*i,wr.z+=E.vz*i),hn.v!==wu.v&&(wu.v=hn.v,s=r=999),Tr.lerp(Jt,yn(s,i)),wr.lerp(Qi,yn(r,i)),En=Math.max(0,En-i*1.3);let o=(En*.5+fi*fi*.16+E.champ*Math.abs(E.v)*.0012+.006*Ue.vent.value)*(D.mode==="menu"?.4:1),a=D.t;Mt.position.copy(Tr),Mt.position.x+=o*(Math.sin(a*31)+Math.sin(a*17.3)),Mt.position.y+=o*(Math.sin(a*27.1)+Math.cos(a*13.7)),Mt.position.y=Math.max(Mt.position.y,Cn(Mt.position.x,Mt.position.z)+.5),Ja.copy(wr),Mt.lookAt(Ja),Mt.rotateZ(o*.12*Math.sin(a*9.1)-E.st*.012*Ut(E.v/25)*(D.mode==="jeu"?1:0));let c=ed()+(D.mode==="jeu"?Ut(E.v/42)*9+E.bo*6:0);Math.abs(Mt.fov-c)>.05&&(Mt.fov=Sn(Mt.fov,c,yn(5,i)),Mt.updateProjectionMatrix())}var x0=ke("seg");x0.innerHTML="<i></i>".repeat(14);var FM=[...x0.children];function v0(){let i={...Nn[D.niv]};i.kmh*=1+.07*D.es,i.val*=1+(ye===3?.02:.07)*D.es;let e,t,n;if(ye){e=D.G,t=Math.round(3+11*fi);let o=Ue.front.value,a=i.val;ke("kw").textContent=ye===1?Math.round(a*(.75+.25*fi))+" m":ye===2?Math.round(a*(.45+.55*fi)+Math.sin(D.t*3)*4)+" \xB0C":ye===3?(a-.4+.4*fi+.05*Math.sin(D.t*2)).toFixed(1).replace(".",","):Math.round(a*(.8+.2*fi)+Math.sin(D.t*2)*3)+" km/h",ke("ef").textContent=["","Vague","Nu\xE9e","S\xE9isme","Neige"][ye],n=ye===3?Math.PI:Math.atan2(-o.x,-o.y),D.voit=1}else{e=Math.hypot(Ee.x-E.x,Ee.z-E.z);let o=fn.u.opa.value,a=Math.round(Math.min(i.kmh,38+i.kmh*o*Math.pow(Ut(1.25-e/(Ee.w*16)),1.5)+Math.sin(D.t*2)*3));t=Math.round(a/480*14),ke("kw").textContent=a+" km/h",ke("ef").textContent=a>322?"EF5":a>267?"EF4":a>218?"EF3":a>178?"EF2":a>138?"EF1":"EF0",n=Math.atan2(Ee.x-E.x,Ee.z-E.z),e-=Ee.w,D.voit=o>.3}FM.forEach((o,a)=>o.className=a<t?a>10?"r":a>6?"o":"b":""),ke("km").textContent=Math.round(Math.abs(E.v)*3.6);let s=Math.max(0,i.L-E.z);ke("di").textContent=s>=1e3?(s/1e3).toFixed(1).replace(".",",")+" km":Math.round(s/10)*10+" m",ke("pr").style.width=Ut(E.z/i.L)*100+"%",ke("pt").style.left=Ut((ye?E.z-D.G:Ee.z)/i.L)*100+"%",ke("sa").style.width=E.sante+"%",ke("sa").className=E.sante<35?"r":"",ke("bo").style.width=E.boost+"%",n-=Math.atan2(wr.x-Tr.x,wr.z-Tr.z),ke("rad").style.visibility=D.voit?"":"hidden",ke("fl").style.transform=`rotate(${-n}rad)`,ke("fm").textContent=Math.max(0,Math.round(e))+" m"+(D.ev?" \xB7 force "+(D.ev+1):""),ke("rad").className=e<(ye?34:Ee.w*4)?"r":"";let r=(Math.cos(n)<.2||ye)&&e<330&&!hn.v&&Gn>1&&D.voit;ke("mir").hidden=!r,D.mir=r}var td=performance.now();function _0(i){if(D.t+=i,D.tm+=i,Ue.t.value=D.t,D.mode==="intro"){E.v=Sn(E.v,D.tm>1?15:3,yn(1.2,i));let n=E.z+E.v*i;if(E.z=n,E.x=di(n),E.a=Math.atan(Rn(n)),E.vx=Math.sin(E.a)*E.v,E.vz=Math.cos(E.a)*E.v,D.tm>1.7&&!D.ex&&(D.ex=1,ye?(At.coup(1.3,60),En=.5):(ct.granges[0].eclate(),At.bois(40)),At.tonnerre(.1),ye<3&&(es=1)),D.tm>5.4){D.mode="jeu",Ee.t=0,Ee.ph="suit",ye||(Ee.z=E.z-Math.max(115,Ee.w*5),Ee.x=di(Ee.z)),D.G=Math.max(D.G,78-D.niv*4),ke("hud").className="on",Pn("Fonce !",ec.aide(),2.6);let s=ke("aide");s&&(s.className="")}}if(D.mode==="pris"&&ye){let n=Ue.front.value,s=Math.sin(E.a),r=Math.cos(E.a);if(!E.cp){let a=ye===3?15:27,c=ye===3?s:n.x,l=ye===3?r:n.y;E.cp=ns(E.x+c*a+l*4,0,E.z+l*a-c*4),E.cp.y=Es(E.cp.x,E.cp.z)+(ye===3?5.4:3.2),E.g0=Ct.gouf}let o=D.tm;if(ye===3)E.vc[0]*=Math.exp(-3*i),E.vc[1]*=Math.exp(-3*i),E.x+=E.vc[0]*i*.5,E.z+=E.vc[1]*i*.5,Ct.gouf=Math.min(E.z+5.5,Math.max(Ct.gouf,E.g0)+i*13),o>.35&&(E.vy=Math.min(E.vy,0)-11*i,E.y+=E.vy*i,E.rx-=i*.75,E.rz+=i*.28);else{let a=15-7*Ut((o-1.3)/1.2);E.cp.x+=n.x*i*a,E.cp.z+=n.y*i*a,E.cp.y=Math.max(E.cp.y,Cn(E.cp.x,E.cp.z)+2.6),E.x+=n.x*i*14,E.z+=n.y*i*14,E.hh=Sn(E.hh,ye===1?7*Math.min(1,o*.9)+Math.sin(o*3)*1.6:3.2,yn(2,i)),E.y=ni(E.x,E.z)+E.hh,E.rx+=i*(ye===1?1.7:2.6),E.rz+=i*1.2}Kt.G.position.set(E.x,E.y,E.z),Kt.G.rotation.set(E.rx,E.a+o*.5,E.rz,"YXZ"),Rs.uniforms.no.value=Ut((o-1.9)/1.3),o>3.6&&(E.cp=null,E.z=D.zm,Kt.G.visible=!1,jf(0),Rs.uniforms.no.value=0)}else if(D.mode==="pris"){if(E.an+=i*(3-.25*D.tm),E.ra=Sn(E.ra,Ee.w*(1.35+D.tm*.22),yn(1.8,i)),E.hh+=i*(3+D.tm*5),!E.cp){let n=Math.atan2(Mt.position.z-Ee.z,Mt.position.x-Ee.x);E.cp=ns(Ee.x+Math.cos(n)*Ee.w*6.2,0,Ee.z+Math.sin(n)*Ee.w*6.2),E.cp.y=Cn(E.cp.x,E.cp.z)+3}E.x=Ee.x+Math.cos(E.an)*E.ra,E.z=Ee.z+Math.sin(E.an)*E.ra,E.y=ni(E.x,E.z)+E.hh,Kt.G.position.set(E.x,E.y,E.z),Kt.G.rotation.x+=i*2.3,Kt.G.rotation.z+=i*1.7,Kt.G.rotation.y+=i*2,D.tm>5&&(E.cp=null,E.z=D.zm,jf(0))}else if(D.mode==="panne"){if(E.vx*=Math.exp(-1.2*i),E.vz*=Math.exp(-1.2*i),E.v*=Math.exp(-1.2*i),E.x+=E.vx*i,E.z+=E.vz*i,!ye){let n=E.x-Ee.x,s=E.z-Ee.z,r=Math.hypot(n,s);fn.u.opa.value=Math.min(1,fn.u.opa.value+i),Ee.x+=n/r*i*46,Ee.z+=s/r*i*46,r<Ee.w*1.7&&Qa()}D.mode==="panne"&&a0(i)}else D.mode!=="fin"&&(a0(i),D.mode==="jeu"&&(D.zm=E.z));D.mode==="gagne"&&D.tm>5.2&&jf(1),ye?IM(i):CM(i),PM(i),As.pas(i,Math.min(Mt.position.z,E.z)-(D.mode==="menu"||D.mode==="intro"?150:0),D.mode==="jeu"||D.mode==="panne"?E.z:D.mode==="menu"||D.mode==="intro"?-2:-1,n=>{let s=Ut(1-Math.abs(n.z-E.z)/90);At.coup(.9*s,70),At.bois(10),En=Math.max(En,.35*s);for(let r=0;r<8;r++)ct.nuage(n.x-n.c*Me(8),n.y+Me(7),n.z+Me(6,-6),Me(12,6),-n.c*Me(8,2),Me(4),Me(3,-3),3,.5);n.z>E.z+22&&n.z<Nn[D.niv].L-60&&D.niv>0&&Math.random()<.4+.15*D.niv&&Cs("bloc",n.z+Me(5,-5),n.c*Me(2.6,-.6),20)}),xu-=i,xu<0&&(xu=ye>2?1e9:Me(9,3)-D.niv*.5,es=Me(1,.5),Ue.eclair.value.set(Me(1,-1),Me(.5,.12),Me(1,-1),0),D.mode!=="menu"&&ye<3&&At.tonnerre(Me(2,.3))),es=Math.max(0,es-i*2.4);let e=es*(.55+.45*Math.sin(D.t*60))*(es>.35&&es<.5?.1:1);Ue.eclair.value.w=e*.8,rd.intensity=e*2.2,ye>2&&(xu=2);let t=Mt.position;if(ct.maj(i,{x:t.x,z:Math.min(t.z,E.z)},D.t),Math.random()<i*(2+Ue.vent.value*3)*(ye===1?.35:ye===3?.5:1)){let n=ns();Mt.getWorldDirection(n);let s=t.z+n.z*Me(55,10),r=t.x+n.x*Me(50,10)+Me(24,-24),o=Ue.front.value;ct.nuage(r,Es(r,s)+Me(1.6,.3),s,Me(11,6),(ye?o.x*6:-7)*Ue.vent.value,.3,ye?o.y*5:-2,3,(ye===1?.08:.16)+.05*D.niv)}ke("abr"),ct.abri.visible=ct.abri.position.z-t.z<700;for(let n of ct.abri.gy)n.material.opacity=.35+.65*Math.pow(Math.max(0,Math.sin(D.t*5)),3);At.maj({pres:fi,vent:Ue.vent.value,v:Math.abs(E.v),gaz:hn.f?0:1,rpm:Ut(Math.abs(E.v)%11/11*.6+E.v/60+.1),jeu:D.mode==="jeu"||D.mode==="intro"?1:0,champ:E.champ})}var iT=ns();function nd(i){wu(i),Ue.cam.value.copy(Mt.position),Cr.maj(Mt.position),ye||fn.maj(Mt),As.maj(Mt,i,D.t,E);let e=Kt.G.position;hi.target.position.set(e.x+Math.sin(E.a)*(D.mode==="jeu"?14:-6),e.y,e.z+Math.cos(E.a)*(D.mode==="jeu"?14:-6)),hi.position.copy(hi.target.position).addScaledVector(Ue.sun.value,80);for(let[n,s]of f0){n.getWorldPosition(Ja),vu.copy(Mt.position).sub(Ja).normalize();let r=vu.x*Math.sin(E.a)+vu.z*Math.cos(E.a);s.position.copy(Ja).addScaledVector(vu,.3),s.material.opacity=Ut(r*1.5-.2)*.95,s.visible=r>.13}Zs&&(Zs.position.set(E.x+Math.sin(E.a)*2.1,E.y+1.1,E.z+Math.cos(E.a)*2.1),Zs.target.position.set(E.x+Math.sin(E.a)*20,E.y+.3,E.z+Math.cos(E.a)*20)),rn.setRenderTarget(yu),rn.render(_n,Mt),Gn>1&&(Ys.uniforms.a.value=yu.texture,Ys.uniforms.s.value=1,Ys.uniforms.p.value.set(2.2/Ar.width,0),gu(Ys,Ar),Ys.uniforms.s.value=0,Ys.uniforms.a.value=Ar.texture,Ys.uniforms.p.value.set(0,2.2/Ar.height),gu(Ys,Qf),Rs.uniforms.b.value=Qf.texture);let t=Rs.uniforms;if(t.a.value=yu.texture,t.vi.value=D.mode==="jeu"?E.bo*2.4+Ut(E.v/45)*.32:0,t.de.value=D.mode==="jeu"?Ut(fi*1.3-.75):0,gu(Rs,null),D.mir&&D.mode==="jeu"){if(++SM%2===0||!Mu.ok){Mu.ok=1,No.position.set(E.x,E.y+2,E.z);{let a=Ue.front.value,c=ye&&ye!==3?.55:0;No.lookAt(E.x-Math.sin(E.a)*20*(1-c)-a.x*20*c,E.y+4.6,E.z-Math.cos(E.a)*20*(1-c)-a.y*20*c)}No.updateMatrixWorld(),ye?As.maj(No,0,D.t,E):fn.maj(No),Kt.G.visible=!1,rn.shadowMap.autoUpdate=!1,rn.setRenderTarget(Mu),rn.render(_n,No),ye?As.maj(Mt,0,D.t,E):fn.maj(Mt),rn.shadowMap.autoUpdate=!0,Kt.G.visible=!0}let n=Ks.width,s=Ks.height,r=Math.round(Math.min(n*.52,s*.6,520*Rr)),o=Math.round(r/3.4);rn.setRenderTarget(null),rn.autoClear=!1,rn.setViewport((n-r)/2,s-o-Math.round((parseFloat(getComputedStyle(ke("mir")).top)||70)*Rr),r,o),gu(bM,null),rn.setViewport(0,0,n,s),rn.autoClear=!0,ke("mir").style.width=r/Rr+"px",ke("mir").style.height=o/Rr+"px"}}var _u=0;function y0(i){requestAnimationFrame(y0);let e=Math.min(.05,(i-td)/1e3);if(td=i,ec.manette(e),D.mode==="pause"||D.gel)return;let t=Math.ceil(e/.0168);for(let n=0;n<t;n++)_0(e/t);nd(e),D.mode==="jeu"&&(v0(),ec.gronde(e,Ut(fi*1.25-.35)+Ut(En*.8),E.bo*.22+E.champ*.2)),!l0.has("q")&&e>0&&(bu+=(1/e-bu)*.03,D.mode==="jeu"&&(bu<40?++_u>50&&(_u=0,ja>.55?(ja=Math.max(.5,ja*.86),Su()):(!D.al||D.al<4)&&(D.al=(D.al||0)+1,Cr.alleger())):_u=Math.max(0,_u-1)))}var ec=yd({K:hn,S:D,sv:it,garde:Pr,pause:Cu,menu:()=>{D.mode==="pause"&&At.pause(0),Fo()},son:At,tact:u0,categorie:i=>{let e=Ln.length;ke("ca").children[(hd+i+e)%e].click()}});document.addEventListener("visibilitychange",()=>{document.hidden?(Cu(1),At.pause(1)):D.mode!=="pause"&&At.pause(0)});document.addEventListener("contextmenu",i=>i.preventDefault());var hd=0;function M0(i=ye){let e=ke("ca").contains(document.activeElement);hd=i,ke("men").className="pan",ke("cho").className="pan on",ke("ca").innerHTML=Ln.map((s,r)=>`<button data-c="${r}" aria-pressed="${r===i}" style="background-image:linear-gradient(transparent 35%,rgba(12,8,6,.85)),url(ui/c_${s.id}.jpg)"><b>${s.n}</b></button>`).join("");let t=Ln[i],n=Au(i);ke("li").innerHTML=t.niv.map((s,r)=>`<button data-n="${r}" ${r+1>n.n?"disabled":""}><b>${i?r+1:s.n}</b><span>${s.t}<small>${r+1>n.n?"Termine le niveau d\u2019avant":(s.L/1e3).toFixed(1).replace(".",",")+" km \xB7 "+(i?t.vu(s.val):s.kmh+" km/h")}</small></span><em>${[1,2,3].map(o=>`<i class="${o<=(n.et[r]||0)?"on":""}"></i>`).join("")}</em></button>`).join(""),e&&ke("ca").children[i].focus({preventScroll:!0})}ke("ca").onclick=i=>{let e=i.target.closest("button");if(e){let t=+e.dataset.c;M0(t),Ru(t).then(()=>{D.mode==="menu"&&(cd(0),ye||(Ee.x=di(-150)+5,Ee.z=-165,ct.granges[0].poser(-52,-24,.25)),Mt.position.set(0,0,0))})}};ke("li").onclick=i=>{let e=i.target.closest("button");e&&!e.disabled&&Uo(+e.dataset.n,hd)};ke("bj").onclick=()=>Uo(Math.min(Au().n,Nn.length)-1);ke("bn").onclick=()=>M0();for(let i of document.querySelectorAll(".bgar"))i.onclick=()=>m0();ke("gl").onclick=i=>{let e=i.target.closest("button");e&&g0(+e.dataset.s)};for(let i of document.querySelectorAll("[data-m]"))i.onclick=()=>Fo();ke("br").onclick=()=>Uo(D.niv);ke("bs").onclick=()=>Uo(D.niv+1);ke("bp").onclick=()=>Cu(1);ke("pc").onclick=()=>Cu(0);ke("pr2").onclick=()=>{At.pause(0),Uo(D.niv)};ke("pq").onclick=()=>{At.pause(0),Fo()};var b0=()=>{for(let i of document.querySelectorAll("[data-son]"))i.textContent=it.son?"Son activ\xE9":"Son coup\xE9";At.muet(!it.son)};for(let i of document.querySelectorAll("[data-son]"))i.onclick=()=>{it.son=it.son?0:1,Pr(),b0()};var id=ke("qs");id.value=it.q;id.onchange=()=>{it.q=+id.value,Pr(),location.reload()};ke("bg").onclick=()=>{ke("men").className="pan",ke("reg").className="pan on"};var Jf=null;function UM(){Jf=Jf||new Ao(rn);let i=new ar,e=Ue.cam.value.clone(),t=Ue.tor.value.clone();Ue.cam.value.set(0,2,0),ye||Ue.tor.value.set(20,-160,300,18);let n=Cr.ciel.parent;i.add(Cr.ciel);let s=_n.environment;_n.environment=Jf.fromScene(i,0,.1,2e3).texture,s&&s.dispose(),n.add(Cr.ciel),Ue.cam.value.copy(e),Ue.tor.value.copy(t),rn.setRenderTarget(null)}(async()=>{Su(),b0(),Cr=await Hm(_n,Gn),ct=await t0(_n,Gn),fn=km(_n,Gn,ct.bois),Kt=await e0(),_n.add(Kt.G),ts=await s0(Kt,Gn),ts.installe(it.lv),ct.types.avion=()=>ts.avion(),ct.types.piece=()=>{let i=ts.route(...D.pq),e=new Qn(new Yn({map:ts.hal,color:new Oe(1.5,.95,.35),blending:ci,depthWrite:!1,transparent:!0,opacity:.5,fog:!1}));return e.scale.setScalar(2.9),e.position.y=.6,i.add(e),i};{let i=ct.lueur(256,2.6);for(let e of[.6,-.6]){let t=new Zt;t.position.set(e,.98,2.06),Kt.G.add(t);let n=new Qn(new Yn({map:i,color:new Oe(3.2,2.3,1.3),blending:ci,depthWrite:!1,fog:!1,transparent:!0}));n.scale.setScalar(.8),n.renderOrder=24,_n.add(n),f0.push([t,n])}Gn>1&&(Zs=new gr(16767392,90,60,.4,.9,1.3),_n.add(Zs,Zs.target))}ct.types.voiture=()=>{let i=new Dt,e=Kt.epave(),t=new Oe().setHSL(Me(),.35,.55);return e.traverse(n=>{if(n.isMesh){let s=n.material;n.material=Tt(s.clone(),{k:"std"}),s.emissiveIntensity>1&&(n.material.emissiveIntensity=0),n.material.color.multiply(t).multiplyScalar(1.7)}}),e.rotation.y=Math.PI/2,i.add(e),i},As=await i0(_n,Gn,ct),await Fo(Ln[it.cat]?it.cat:0),nd(.016),ke("ch").className="off",requestAnimationFrame(i=>{td=i,y0(i)}),window.jeu={C:ec,PC:ts,garage:m0,monter:g0,CATS:Ln,theme:Ru,E:Ct,creu:lu,get cat(){return ye},get CT(){return As},camMaj:wu,objs:()=>Ir,S:D,P:E,K:hn,tor:Ee,U:Ue,D:ct,T:fn,get NIV(){return Nn},sv:it,lancer:Uo,menu:Fo,pas:_0,image:nd,cam:Mt,rd:rn,hud:v0,scene:_n,soleil:hi,hemi:Za,mF:Rs,taille:Su,get fps(){return bu},get ech(){return ja}}})().catch(i=>{console.error(i),ke("ct").textContent="Le jeu n\u2019a pas pu d\xE9marrer. Recharge la page."});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
