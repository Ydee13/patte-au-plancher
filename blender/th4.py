from PIL import Image
import glob,os
U='/home/claude/rallye/ui/'
import re
s=open('/home/claude/bl/g4.py').read()
V='guitare avion fusee baignoire burger abeille soucoupe escargot basket theiere lit crayon canard citrouille glacier dino sousmarin pirate piano requin loco donut cookie citron pasteque maki oeil soleil fromage bonbon plage ballon tambour horloge vinyle fleur cible'.split()
G='ballons papillon biplan pizza ovni dragon papier cerf pluie feuille nuage souris tapis helice raie dirigeable banane etoile livre coeur poisson chat montgo toucan delta rond'.split()
for n,f in[(n,f'o/n_{n}.png') for n in V]+[('v_'+n,f'o/v_{n}.png') for n in G]+[('glider','o/v_glider.png')]:
    a=Image.open(f).convert('RGBA');a=a.crop(a.getbbox());w,h=a.size;k=min(300/w,210/h);a=a.resize((int(w*k),int(h*k)),Image.LANCZOS);c=Image.new('RGBA',(320,230));c.paste(a,((320-a.width)//2,(230-a.height)//2));assert os.path.exists(f'{U}g_{n}.webp'),n;c.save(f'{U}g_{n}.webp',quality=86,method=6)
