/* ---------- Nuage-chat : prévient quand on roule à l'envers ou hors de la piste ---------- */
const gd$={want:null,t:0,k:null,s:1,b:0};for(const k of['u','f']){const i=new Image;i.src='ui/nu_'+k+'.webp'}
function guide(dt){const c=me,a=T[c.idx].a,ok=state==='race'&&!demo&&!c.loop&&!c.air&&!(c.spT>0)&&!c.done&&time>1,k=!ok?null:cos(c.a-a)<-.2&&c.v>2?'u':abs(c.o)-9*wideS(c.s)>W+1.3&&bobW(c.s)<.1&&dkS(c.s)<.02?'f':null;
 if(k===gd$.want)gd$.t+=dt;else{gd$.want=k;gd$.t=0}
 if(k&&k!==gd$.k&&gd$.t>(k==='u'?.45:.8)){gd$.k=k;gd$.b=0}else if(!k&&gd$.t>.3||!ok)gd$.k=null;
 if(gd$.k){gd$.b-=dt;if(gd$.b<=0){gd$.b=1.1;play('alerte',.5)}if(gd$.k==='f'){const e=cam.matrixWorld.elements,q=-Math.sign(c.o);gd$.s=(cos(a)*e[0]-sin(a)*e[2])*q>0?-1:1}}}
let gdK='';function guideShow(){const k=gd$.k&&state==='race'?gd$.k+gd$.s:'';if(k===gdK)return;gdK=k;const w=$('nua');w.classList.toggle('on',!!k);if(k){w.querySelector('img').src='ui/nu_'+gd$.k+'.webp';w.querySelector('i').style.transform=gd$.k==='f'&&gd$.s<0?'scaleX(-1)':'';w.lastElementChild.textContent=gd$.k==='u'?'Demi-tour !':'Retourne sur la piste !'}}
