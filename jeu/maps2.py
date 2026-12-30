# maps2.js : tracés choisis + définitions des nouveaux circuits (defs dans maps2d.js)
import json
D=json.load(open('trk2.json'));A=dict(halloween=3,bonbon=8,cerisier=41,pyramide=12,lune=24,ferme=40,jungle=43,ocean=34,foire=17,savane=44,automne=1,pirate=35,aurore=26,nuages=23,jouets=0,chateau=38,champi=36,cristal=7,dino=37,grece=25,farwest=46,muraille=13,alien=45,etoiles=27)
T={k:dict(P=D[i]['P'],l=sorted(D[i]['pick']),j=sorted(D[i]['J']),L=D[i]['L']) for k,i in A.items()}
open('maps2.js','w').write('const TK='+json.dumps(T,separators=(',',':'))+';\n'+open('maps2d.js').read())
