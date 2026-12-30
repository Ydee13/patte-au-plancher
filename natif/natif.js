/* Pont entre le jeu et le téléphone : bouton retour, vibrations, sauvegarde de secours, écran de démarrage */
(()=>{
const C=window.Capacitor;if(!C||!C.isNativePlatform||!C.isNativePlatform())return;
const P=n=>C.registerPlugin(n),App=P('App'),Haptics=P('Haptics'),Prefs=P('Preferences'),Splash=P('SplashScreen'),KEY='sauvegarde';
const mine=k=>k.startsWith('rallye'),no=()=>{};
window.NATIF={os:C.getPlatform(),vib(a,b){Haptics.impact({style:a>.55?'HEAVY':a>.3?'MEDIUM':'LIGHT'}).catch(no)}};
// copie de la progression dans les préférences du téléphone : le système peut vider le stockage de la page
let t=0;const copy=()=>{clearTimeout(t);t=setTimeout(()=>{const o={};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(mine(k))o[k]=localStorage.getItem(k)}if(o['rallye-save'])Prefs.set({key:KEY,value:JSON.stringify(o)}).catch(no)},400)};
const set=Storage.prototype.setItem;Storage.prototype.setItem=function(k,v){set.call(this,k,v);if(mine(k))copy()};
let neuf=false;try{neuf=!localStorage.getItem('rallye-save')}catch(e){}
if(neuf&&!sessionStorage.getItem('repris'))Prefs.get({key:KEY}).then(r=>{if(!r||!r.value)return;const o=JSON.parse(r.value);for(const k in o)if(mine(k))set.call(localStorage,k,o[k]);sessionStorage.setItem('repris','1');location.reload()}).catch(no);
App.addListener('backButton',()=>{const g=window.game;if(!g||!g.retour())App.minimizeApp().catch(no)});
App.addListener('appStateChange',({isActive})=>{const g=window.game,a=g&&g.music;if(g&&!isActive&&(g.state==='race'||g.state==='grid'))g.pause(true);if(a)(isActive?a.resume():a.suspend()).catch(no)});
const s0=performance.now(),fin=()=>{const g=window.game;if(g&&!g.busy||performance.now()-s0>15000)Splash.hide({fadeOutDuration:350}).catch(no);else setTimeout(fin,120)};fin();
})();
