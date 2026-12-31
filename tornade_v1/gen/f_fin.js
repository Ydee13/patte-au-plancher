// ---------- commandes
const C=commandes({K,S,sv,garde,pause,menu:()=>{if(S.mode==='garage')return sortir();if(S.mode==='pause')son.pause(0);menu()},son,tact,categorie:d=>{ong=(ong+d+3)%3;maG()},action:entrer,plan});
document.addEventListener('visibilitychange',()=>{if(document.hidden){pause(1);son.pause(1)}else if(S.mode!=='pause')son.pause(0)});document.addEventListener('contextmenu',e=>e.preventDefault());
// ---------- menus
$('bj').onclick=()=>lancer();for(const b of document.querySelectorAll('[data-m]'))b.onclick=()=>menu();$('br').onclick=()=>lancer();$('bp').onclick=()=>pause(1);$('pc').onclick=()=>pause(0);$('pr2').onclick=()=>{son.pause(0);lancer()};$('pq').onclick=()=>{son.pause(0);menu()};$('cg').onclick=()=>entrer();$('mc').onclick=()=>plan();$('gs').onclick=()=>sortir();$('gl').onclick=e=>{const b=e.target.closest('[data-a]');b&&choixG(b.dataset.a)};for(const b of document.querySelectorAll('[data-o]'))b.onclick=()=>{ong=+b.dataset.o;maG()};
