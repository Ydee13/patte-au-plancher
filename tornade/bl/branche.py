# branche de sapin enneigée, transparente (dessinée aiguille par aiguille)
import numpy as np
from PIL import Image,ImageDraw,ImageFilter
r=np.random.default_rng(4);W,H,S=512,320,3;im=Image.new('RGBA',(W*S,H*S),(38,58,44,0));d=ImageDraw.Draw(im);sn=Image.new('RGBA',im.size,(235,241,250,0));ds=ImageDraw.Draw(sn)
def rameau(x,y,a,l,ep,n,lon,niv):
    P=[(x,y)]
    for i in range(24):a+=r.normal(0,.018)+(.006 if niv else 0);x+=np.cos(a)*l/24;y+=np.sin(a)*l/24;P.append((x,y))
    d.line(P,fill=(62,46,34,255),width=max(2,int(ep)))
    for i in range(n):
        t=r.random();k=min(23,int(t*24));px=P[k][0]+(P[k+1][0]-P[k][0])*(t*24-k);py=P[k][1]+(P[k+1][1]-P[k][1])*(t*24-k)
        s=r.choice([-1,1]);b=a+s*(.75+r.random()*.5);L=lon*(.7+.6*r.random())*(1-.45*t);g=.65+.6*r.random();d.line([(px,py),(px+np.cos(b)*L,py+np.sin(b)*L)],fill=(int(44*g),int(74*g),int(52*g),255),width=S)
        if r.random()<.10+.10*niv:c=int(216+34*r.random());ds.line([(px,py),(px+np.cos(b)*L*.82,py+np.sin(b)*L*.82)],fill=(c-8,c-1,min(255,c+7),255),width=S+2)
    return P
M=rameau(4*S,H*S/2,0,W*S*.95,5*S,900,26*S,0)
for i in range(2,23):
    for s in(-1,1):
        t=i/24;l=(H*S*.50)*(1-t)**.75*(.75+.4*r.random())+14*S;a=s*(.95-.35*t+.12*r.normal());P=rameau(*M[i],a,l,2.4*S,260,19*S,1)
        for q in range(5,23,4):rameau(*P[q],a-s*(.7+.2*r.random()),l*.36*(1-q/26),1.6*S,75,14*S,1)
for i in range(1,24):
    x,y=M[i]
    for _ in range(2):e=r.random()*5*S+2*S;xx=x+r.normal(0,7*S);yy=y+r.normal(0,7*S);ds.ellipse([xx-e*1.5,yy-e,xx+e*1.5,yy+e],fill=(236,241,250,235))
im.alpha_composite(sn);im=im.resize((W,H),Image.LANCZOS);im.save('/home/claude/tor/tex/sapin.webp',quality=86,alpha_quality=92);b=Image.new('RGB',(W,H),(120,140,170));b.paste(im,(0,0),im);b.save('/home/claude/tor/out/s.png')
