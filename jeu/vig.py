# vignettes des circuits
from PIL import Image
import os
C=dict(nuages=2,jouets=1,grece=2,chateau=2,etoiles=1,alien=2,dino=2,cristal=2,champi=2,neige=1,lagon=1,canyon=1,volcan=1,neon=1,halloween=3,bonbon=2,cerisier=2,pyramide=1,lune=2,ferme=2,jungle=1,ocean=1,foire=2,savane=1,automne=2,pirate=3,aurore=2,farwest=2,ruines=2,muraille=1)
t=0
for m,i in C.items():
    a=Image.open(f'thn_{m}{i}.png').convert('RGB');w,h=a.size;a=a.crop((w*0.04,h*.02,w*.96,h*.02+w*.92*.625)).resize((416,260),3);p=f'/home/claude/rallye/cartes/v_{m}.webp';a.save(p,quality=80,method=6);t+=os.path.getsize(p)
print(len(C),t//1024,'ko')
