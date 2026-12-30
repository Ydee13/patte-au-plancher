from PIL import Image
import subprocess,os
V='canard pirate citrouille sousmarin dino glacier piano rover'.split();W='cookie oeil bouclier fromage toile rubis citron lave'.split();G='coeur livre montgo toucan poisson etoile banane chat'.split()
# recadrage plus large pour ce qui dépasse
s=open('g3.py').read().replace("exec(S2_[S2_.index(\"if A and A[0]=='shot'\"):]","exec(S2_[S2_.index(\"if A and A[0]=='shot'\"):].replace('5.3,(0,0,0)','6.4,(0,0,0)').replace('(0,0,.62)','(0,0,1.05)')");open('g3t.py','w').write(s);subprocess.run(['python3','g3t.py','shot','pirate','glacier'],capture_output=True);os.environ['X']='1'
w=open('w3.py').read().replace("replace(\"world2.json\",\"world3.json\")","replace(\"world2.json\",\"world3.json\").replace(\"H='2.6',ZM='2.4',RY='750',W='5.9'\",\"H='3.6',ZM='3.7',RY='750',W='6.6'\")");open('w3t.py','w').write(w);subprocess.run(['python3','w3t.py','voiles','montgo'],capture_output=True)
for n,f in[(n,f'o/n_{n}.png') for n in V+W]+[('v_'+n,f'o/v_{n}.png') for n in G]:
    a=Image.open(f).convert('RGBA');a=a.crop(a.getbbox());w,h=a.size;s=min(300/w,210/h);a=a.resize((int(w*s),int(h*s)),Image.LANCZOS);c=Image.new('RGBA',(320,230));c.paste(a,((320-a.width)//2,(230-a.height)//2));c.save(f'/home/claude/rallye/ui/g_{n}.webp',quality=86,method=6)
