import numpy as np
from PIL import Image,ImageDraw,ImageFilter
rng=np.random.default_rng(7);O='/home/claude/tor/tex/'
def noise(n,f,seed,ax=1,ay=1):
    """bruit de gradient périodique"""
    r=np.random.default_rng(seed);fx,fy=int(f*ax),int(f*ay);a=r.random((fy,fx))*6.2832;gx,gy=np.cos(a),np.sin(a)
    y,x=np.mgrid[0:n,0:n]/n;x=x*fx;y=y*fy;xi=x.astype(int);yi=y.astype(int);xf=x-xi;yf=y-yi;u=xf**3*(xf*(xf*6-15)+10);v=yf**3*(yf*(yf*6-15)+10)
    g=lambda i,j,dx,dy:gx[(yi+j)%fy,(xi+i)%fx]*dx+gy[(yi+j)%fy,(xi+i)%fx]*dy
    return (g(0,0,xf,yf)*(1-u)+g(1,0,xf-1,yf)*u)*(1-v)+(g(0,1,xf,yf-1)*(1-u)+g(1,1,xf-1,yf-1)*u)*v
def fbm(n,f,seed,o=6,g=.5,ax=1,ay=1,ridge=0):
    s=0;a=1
    for i in range(o):
        if f*2**i*max(ax,ay)>n/2:break
        q=noise(n,f*2**i,seed+i,ax,ay);s=s+a*(1-2*abs(q)*1.4 if ridge else q);a*=g
    return s
N1=lambda a:(a-a.min())/(a.max()-a.min())
def eq(a):# histogramme étalé
    s=np.argsort(a.ravel());o=np.empty(a.size);o[s]=np.linspace(0,1,a.size);return o.reshape(a.shape)
def cell(n,k,seed):
    r=np.random.default_rng(seed);P=(np.indices((k,k)).transpose(1,2,0)+r.random((k,k,2)));y,x=np.mgrid[0:n,0:n]/n*k;xi=x.astype(int);yi=y.astype(int);d1=np.full((n,n),9.);d2=d1.copy();ID=np.zeros((n,n));idv=r.random((k,k))
    for j in range(-1,2):
        for i in range(-1,2):
            q=P[(yi+j)%k,(xi+i)%k];py=q[...,0]+np.where(yi+j<0,-k,np.where(yi+j>=k,k,0));px=q[...,1]+np.where(xi+i<0,-k,np.where(xi+i>=k,k,0));d=np.hypot(px-x,py-y);m=d<d1;d2=np.where(m,d1,np.minimum(d2,d));ID=np.where(m,idv[(yi+j)%k,(xi+i)%k],ID);d1=np.where(m,d,d1)
    return d1,d2,ID
def normal(h,k):
    dx=(np.roll(h,-1,1)-np.roll(h,1,1))*k;dy=(np.roll(h,-1,0)-np.roll(h,1,0))*k;z=np.ones_like(h);l=np.sqrt(dx*dx+dy*dy+1);return np.stack([-dx/l,dy/l,z/l],-1)*.5+.5
def sv(a,f,q=88):Image.fromarray((np.clip(a,0,1)*255).astype('u1')).save(O+f,quality=q)
# --- bruit pour la tornade et le ciel
n=512
sv(np.stack([eq(fbm(n,4,1,7,.55)),eq(fbm(n,6,20,6,.55,ax=2,ay=.5)),eq(fbm(n,5,40,6,.5,ridge=1)),],-1),'bruit.png')
# --- terre : mottes, cailloux, craquelures
n=1024
base=N1(fbm(n,3,60,8,.55));d1,d2,_=cell(n,14,3);mot=np.clip(1-d1*1.25+.35*fbm(n,20,80,5),0,1)**1.2;e1,e2,ide=cell(n,46,5);cl=np.clip(1-e1*1.5+.4*fbm(n,60,90,4),0,1)*(ide>.55);g1,g2,idg=cell(n,120,9);gr=np.clip(1-g1*1.7,0,1)*(idg>.6)
crack=1-np.clip((d2-d1+.10*fbm(n,24,95,4))*7,0,1)
h=base*.45+mot*.30*(.4+base)+cl*.24+gr*.10-crack*.10+fbm(n,40,99,5,.6)*.10;h=N1(h)
F_=np.fft.rfft2(h);ky=np.fft.fftfreq(n)[:,None];kx=np.fft.rfftfreq(n)[None];bl=np.fft.irfft2(F_*np.exp(-2*(np.pi*9)**2*(kx**2+ky**2)),s=(n,n));ao=np.clip(.62+(h-bl)*2.6,0.12,1)
t=np.clip(base*.55+.35*eq(fbm(n,9,110,6))+.25*(h-.5),0,1)[...,None]
c=np.array([.155,.092,.055])*(1-t)+np.array([.46,.315,.19])*t;c*=(ao[...,None]**.9)*1.05;c+=((idg[...,None]-.6)*.18*gr[...,None])
sv(c**(1/1.5),'terre.jpg');q=normal(h,9);q[...,2]=h;sv(q,'terre_n.jpg',90)
# --- champ vu de haut (loin)
a=eq(fbm(n,90,130,5,.7,ax=1,ay=.35));b=eq(fbm(n,5,140,6));k=(a*.65+b*.35)[...,None];c=np.array([.30,.185,.07])*(1-k)+np.array([.86,.62,.30])*k;sv(c,'champ.jpg',84)
# --- bois
g=eq(fbm(n,5,150,8,.62,ax=6,ay=.4))[...,None];cr=(eq(fbm(n,7,170,6,.6,ax=7,ay=.4))>.93)[...,None];c=np.array([.17,.125,.095])*(1-g)+np.array([.56,.46,.37])*g;c=c*(1-cr*.65);p=eq(fbm(n,6,190,7,.6,ax=2,ay=.7));sv(c,'bois.jpg',86)
# --- carte d'épis de blé (transparent)
W,H=1024,512;S=3;im=Image.new('RGBA',(W*S,H*S),(150,105,48,0));d=ImageDraw.Draw(im);r=np.random.default_rng(12)
L=sorted([(r.random(),r.random()) for _ in range(190)],key=lambda q:q[1])
for u,z in L:
    x=u*W*S;top=H*S*(.05+.33*r.random()+.0*z);bend=(r.random()-.35)*150*S/3*1.3;v=.42+.62*z;st=tuple(int(q*v) for q in(206,158,82));w=int(2.0*S)
    P=[(x+bend*(i/10)**2,H*S-(H*S-top)*i/10) for i in range(11)]
    for off in(-W*S,0,W*S):
        Q=[(a+off,b) for a,b in P];d.line(Q,fill=st+(255,),width=w)
        if r.random()<.6:# feuille
            i=r.integers(3,7);xx,yy=Q[i];s=r.choice([-1,1]);d.polygon([(xx,yy),(xx+s*26*S,yy-34*S),(xx+s*46*S,yy-20*S),(xx+s*24*S,yy-22*S)],fill=tuple(int(q*v*.85) for q in(190,145,72))+(255,))
        ex,ey=Q[-1];ax,ay=Q[-1][0]-Q[-3][0],Q[-1][1]-Q[-3][1];l=np.hypot(ax,ay);ax/=l;ay/=l
        for j in range(11):
            for s in(-1,1):
                cx=ex+ax*(j*6.4*S-16*S)-ay*s*3.2*S*np.sin(np.pi*min(1,(j+1.6)/11.5))**.5;cy=ey+ay*(j*6.4*S-16*S)+ax*s*4.2*S;vv=v*(.8+.35*r.random());col=tuple(min(255,int(q*vv)) for q in(236,184,98))+(255,);k=(.45+1.1*np.sin(np.pi*min(1,(j+1.6)/11.5))**.7)*.78
                d.ellipse([cx-5.0*S*k,cy-6.6*S*k,cx+5.0*S*k,cy+6.6*S*k],fill=col);d.line([(cx,cy),(cx+ax*30*S-ay*s*13*S,cy+ay*30*S+ax*s*13*S)],fill=col,width=max(1,S//2))
im=im.resize((W,H),Image.LANCZOS);q=np.asarray(im).astype(float);y=np.linspace(0,1,H)[:,None,None];q[...,:3]*=1.08-.72*y**1.6
Image.fromarray(np.clip(q,0,255).astype('u1')).save(O+'ble.webp',quality=86,alpha_quality=90)
n=512;b=eq(fbm(n,3,300,8,.58));f=eq(fbm(n,40,310,4,.6));cr=np.clip(1-np.abs(fbm(n,4,320,6,.55))*26,0,1);c=np.array([.40,.375,.335])*(.72+.5*b[...,None])*(.88+.22*f[...,None]);c*=1-.45*cr[...,None]*(b[...,None]>.4);y=np.mgrid[0:n,0:n][0]/n;c*=(1-.35*(np.abs((y*4)%1-.5)>.485))[...,None];sv(c**(1/1.35),'beton.jpg')
# --- matières des autres catastrophes
n=1024
def ao_(h,s=8,k=2.4):
    F_=np.fft.rfft2(h);ky=np.fft.fftfreq(n)[:,None];kx=np.fft.rfftfreq(n)[None];return np.clip(.66+(h-np.fft.irfft2(F_*np.exp(-2*(np.pi*s)**2*(kx**2+ky**2)),s=(n,n)))*k,.15,1)[...,None]
def mat(nom,h,c,kn=8,q=84):
    h=N1(h);sv(c**(1/1.5),nom+'.jpg',q);a=normal(h,kn);a[...,2]=h;sv(a,nom+'_n.jpg',86)
# asphalte fissuré
d1,d2,i_=cell(n,150,21);D1,D2,_=cell(n,7,22);gr=np.clip(1-d1*1.5,0,1);ck=1-np.clip((D2-D1+.10*fbm(n,18,400,5))*16,0,1);ck*=eq(fbm(n,4,410,4))>.45;h=gr*.35+fbm(n,30,420,5)*.12-ck*.8;t=eq(fbm(n,4,430,7))[...,None];c=np.array([.085,.082,.078])*(1-t)+np.array([.20,.19,.175])*t;c=c*(.75+.5*(i_*gr)[...,None])*(1-.8*ck[...,None]);mat('asphalte',h,c,5)
# neige : creux, croûte, scintillement
h=fbm(n,3,500,7,.5)+.35*np.clip(fbm(n,22,510,5),-1,.25);t=N1(h)[...,None];c=(np.array([.62,.70,.82])*(1-t)+np.array([.95,.96,.98])*t)*ao_(N1(h),14,1.2)**.5;mat('neige',h,c,7)
# sable humide, rides
rid=np.sin((np.mgrid[0:n,0:n][1]/n*34+fbm(n,4,520,5)*1.4)*2*np.pi);e1,e2,ie=cell(n,60,23);co=np.clip(1-e1*2.2,0,1)*(ie>.86);h=.5*rid*.22+fbm(n,5,530,7)*.5+co*.5;t=eq(fbm(n,5,540,7))[...,None];c=(np.array([.30,.24,.17])*(1-t)+np.array([.56,.47,.35])*t)*ao_(N1(h),7,1.8)+co[...,None]*.15;mat('sable',h,c,6)
# roche volcanique : scories
d1,d2,i_=cell(n,26,24);e1,e2,ie=cell(n,70,25);h=np.clip(1-d1*1.2+.4*fbm(n,20,550,5),0,1)*.7+np.clip(1-e1*1.4,0,1)*.4*(ie>.4)+fbm(n,5,560,6)*.5;t=eq(fbm(n,6,570,7))[...,None];c=(np.array([.030,.027,.026])*(1-t)+np.array([.125,.105,.092])*t)*ao_(N1(h),9,2.6)*(.7+.6*i_[...,None]);mat('scorie',h,c,9)
# façade : une rangée de fenêtres
W,H=1024,256;im=Image.new('RGB',(W,H),(150,140,126));d=ImageDraw.Draw(im);r=np.random.default_rng(5)
for i in range(6):
    x=i*W/6+30;w=W/6-60;d.rectangle([x-9,34,x+w+9,212],fill=(96,88,78));g=int(r.integers(22,60));d.rectangle([x,42,x+w,204],fill=(g,g+6,g+10));d.polygon([(x,42),(x+w*.8,42),(x+w*.2,204),(x,204)],fill=(g+26,g+32,g+36));d.rectangle([x+w/2-3,42,x+w/2+3,204],fill=(120,112,100));d.rectangle([x-14,206,x+w+14,220],fill=(172,162,146))
    if r.random()<.3:d.polygon([(x+w*.3,80),(x+w*.7,60),(x+w*.8,140),(x+w*.45,170),(x+w*.2,120)],fill=(8,8,9))
d.rectangle([0,238,W,256],fill=(112,104,92));q=np.asarray(im)/255.;b=np.asarray(Image.fromarray((eq(fbm(1024,4,580,8,.6,ax=2,ay=.6))*255).astype('u1')).resize((W,H)))/255.;q=q*(.62+.55*b[...,None]);sv(q,'facade.jpg',86)
