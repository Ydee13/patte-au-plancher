import subprocess,sys
from PIL import Image
V='loco avion crayon basket theiere escargot lit dragster'.split();W='vinyle bonbon horloge ballon soleil glace turbine maki cible tambour'.split();G='cerf pluie nuage souris feuille plumes raie helice dirigeable papier tapis'.split()
subprocess.run(['python3','g2.py','shot']+['crayon'],capture_output=True)
subprocess.run(['python3','w2.py','voiles','cerf','plumes','tapis'],capture_output=True)
for n,f in[(n,f'o/n_{n}.png') for n in V+W]+[('v_'+n,f'o/v_{n}.png') for n in G]:
    a=Image.open(f).convert('RGBA');a=a.crop(a.getbbox());w,h=a.size;s=min(300/w,210/h);a=a.resize((int(w*s),int(h*s)),Image.LANCZOS);c=Image.new('RGBA',(320,230));c.paste(a,((320-a.width)//2,(230-a.height)//2));c.save(f'/home/claude/rallye/ui/g_{n}.webp',quality=86,method=6)
print('ok')
