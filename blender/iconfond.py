import sys,math,numpy as np
from PIL import Image,ImageDraw,ImageFilter,ImageChops
S=2048;src,out=sys.argv[1:3]
def h(c):return np.array([int(c[i:i+2],16) for i in(1,3,5)],float)
yy,xx=np.mgrid[0:S,0:S]/S;cx,cy=.5,.56;dx,dy=xx-cx,yy-cy;r=np.hypot(dx,dy);a=np.arctan2(dy,dx)
# ciel turquoise vers bleu, rayons de vitesse qui partent du pilote
t=np.clip((r-.12)/.66,0,1)[...,None];bg=h('#8cf0ff')*(1-t)+h('#1a63ea')*t
n=11;w=((a/(2*math.pi)*n+.04)%1);e=np.clip((.25-np.abs(w-.5))*S*r*2*math.pi/n/2,0,1)
ray=(e*np.clip(r/.5,0,1)*.55)[...,None];bg=bg*(1-ray)+(h('#c9f6ff')*(1-t)+h('#2f8bff')*t)*ray
bg=Image.fromarray(np.clip(bg,0,255).astype('u1')).convert('RGBA')
# bande de damier en arc derrière lui
d=Image.new('RGBA',(S,S));q=ImageDraw.Draw(d);C=(S*.5,S*1.62)
def P(R,t):return(C[0]+R*S*math.sin(t),C[1]-R*S*math.cos(t))
R0,cell,m=.90,.082,.082/.98
for i in range(3):
    for j in range(-9,10):
        t0,t1=(j-.5)*m,(j+.5)*m;q.polygon([P(R0+i*cell,t0),P(R0+i*cell,t1),P(R0+(i+1)*cell,t1),P(R0+(i+1)*cell,t0)],fill='#ffffff' if(i+j)%2 else '#16203c')
q.polygon([P(R0,t/50-.8) for t in range(81)]+[(S,S),(0,S)],fill='#ffc21f')
bg.alpha_composite(d)
c=Image.open(src).convert('RGBA');k=float(sys.argv[3]) if len(sys.argv)>3 else 1.0
w=int(S*k);c=c.resize((w,w),Image.LANCZOS);L=Image.new('RGBA',(S,S));L.paste(c,((S-w)//2,S-w+int(S*.0)));A=L.getchannel('A')
def grow(A,p):
    s=A.resize((1024,1024),Image.BILINEAR).filter(ImageFilter.GaussianBlur(p/2*.62));s=s.resize((S,S),Image.BICUBIC);return s.point(lambda v:max(0,min(255,int((v-12)*30))))
sh=Image.new('RGBA',(S,S),(8,18,60,0));sh.putalpha(grow(A,60).filter(ImageFilter.GaussianBlur(38)).transform((S,S),Image.AFFINE,(1,0,0,0,1,-34)).point(lambda v:v*.5));bg.alpha_composite(sh)
o=Image.new('RGBA',(S,S),'#14203f');o.putalpha(grow(A,46));bg.alpha_composite(o);bg.alpha_composite(L)
bg.convert('RGB').resize((1024,1024),Image.LANCZOS).save(out)
# aperçu : arrondi, plusieurs tailles, fonds clair et sombre
I=Image.open(out);V=Image.new('RGB',(1500,820),'#f2f3f7');ImageDraw.Draw(V).rectangle((1100,0,1500,820),fill='#15171f')
def rnd(s):
    z=I.resize((s*4,s*4),Image.LANCZOS);m=Image.new('L',(s*4,s*4));ImageDraw.Draw(m).rounded_rectangle((0,0,s*4-1,s*4-1),int(s*.9),fill=255);z.putalpha(m);return z.resize((s,s),Image.LANCZOS)
for s,x,y in((720,40,50),(180,820,50),(96,820,270),(60,820,410),(32,820,510),(180,1200,50),(96,1200,270),(60,1200,410),(32,1200,510)):z=rnd(s);V.paste(z,(x,y),z)
V.save('s.png')
