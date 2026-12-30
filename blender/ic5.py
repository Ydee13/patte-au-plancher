import numpy as np
from PIL import Image,ImageDraw,ImageFilter
S=1024
def fond():
    y,x=np.mgrid[0:S,0:S]/S;r=np.hypot(x-.5,y-.45);t=np.clip(r/.75,0,1)[...,None];a=np.array([74,82,94])*(1-t)+np.array([14,16,20])*t
    im=Image.fromarray(a.astype('u1')).convert('RGBA');d=ImageDraw.Draw(im)
    w=Image.new('RGBA',(S,S));q=ImageDraw.Draw(w);q.polygon([(0,820),(S,500),(S,640),(0,960)],fill=(232,96,15,255));q.polygon([(0,985),(S,665),(S,690),(0,1010)],fill=(255,255,255,235))
    n=16
    for i in range(n):
        for j in range(3):
            if (i+j)%2:continue
            x0=i*S/n;f=lambda X:240-320*X/S+j*44;q.polygon([(x0,f(x0)),(x0+S/n,f(x0+S/n)),(x0+S/n,f(x0+S/n)+44),(x0,f(x0)+44)],fill=(255,255,255,46))
    im.alpha_composite(w);return im
h=Image.open('o/ico.png').convert('RGBA');h=h.crop(h.getbbox())
def comp(k):
    im=fond();w=int(S*k);p=h.resize((w,int(h.height*w/h.width)),Image.LANCZOS);x=(S-p.width)//2;y=int(S*.52-p.height/2);sh=Image.new('RGBA',(S,S));sh.paste((0,0,0,190),(x,y+26),p.split()[3]);im.alpha_composite(sh.filter(ImageFilter.GaussianBlur(26)));im.alpha_composite(p,(x,y));return im
comp(.74).save('/home/claude/t/icone.png');comp(.60).save('/home/claude/t/icone_m.png');fond().save('/home/claude/t/icone_f.png')
p=Image.new('RGBA',(S,S));w=int(S*.58);q=h.resize((w,int(h.height*w/h.width)),Image.LANCZOS);p.alpha_composite(q,((S-w)//2,(S-q.height)//2));p.save('/home/claude/t/icone_av.png')
