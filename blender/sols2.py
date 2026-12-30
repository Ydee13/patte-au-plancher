# Matières de sol propres aux nouveaux circuits (raccords invisibles)
import numpy as np,sys
from PIL import Image
from scipy.ndimage import gaussian_filter as gf
S=1024;GX,GY=np.meshgrid((np.arange(S)+.5)/S,(np.arange(S)+.5)/S);TX='/home/claude/rallye/tx/'
def nz(p,sd):
    r=np.random.RandomState(sd);g=r.uniform(0,6.2832,(p,p));x=GX*p;y=GY*p;xi=np.floor(x).astype(int);yi=np.floor(y).astype(int);fx=x-xi;fy=y-yi;u=fx**3*(fx*(fx*6-15)+10);v=fy**3*(fy*(fy*6-15)+10)
    f=lambda i,j,dx,dy:np.cos(g[(yi+j)%p,(xi+i)%p])*dx+np.sin(g[(yi+j)%p,(xi+i)%p])*dy;a=f(0,0,fx,fy);b=f(1,0,fx-1,fy);c=f(0,1,fx,fy-1);d=f(1,1,fx-1,fy-1);return 1.5*((a+(b-a)*u)*(1-v)+(c+(d-c)*u)*v)
def fb(p,sd,o=5):return sum(nz(p*2**i,sd+i)*.5**i for i in range(o))
ss=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1));hx=lambda h:np.array([int(h[i:i+2],16)/255 for i in(1,3,5)])**2.2
def poser(H,C,n,forme,cols,sd,r0,r1,haut):
    """dépose n petits objets (bâtonnets, feuilles, galets) avec recouvrement"""
    r=np.random.RandomState(sd)
    for k in range(n):
        cx,cy=r.rand(2)*S;a=r.rand()*6.2832;R=r.uniform(r0,r1);m=int(R*1.3)+2;ys=np.arange(int(cy)-m,int(cy)+m+1);xs=np.arange(int(cx)-m,int(cx)+m+1);X,Y=np.meshgrid(xs-cx,ys-cy);u=(X*np.cos(a)+Y*np.sin(a))/R;v=(-X*np.sin(a)+Y*np.cos(a))/R;h,o=forme(u,v,r);iy=ys%S;ix=xs%S;I=np.ix_(iy,ix);c=hx(cols[r.randint(len(cols))])*r.uniform(.8,1.15);z=H[I]*.3+h*haut+k*1e-6;w=o[...,None];C[I]=C[I]*(1-w)*(1-.35*(gf(o,1.5)[...,None]))+c*w*(.72+.4*h[...,None]) ;H[I]=np.where(o>.5,z,H[I])
def sauve(nm,H,C,fo=3.0,ao=6):
    dx=(np.roll(H,-1,1)-np.roll(H,1,1))*fo;dy=(np.roll(H,-1,0)-np.roll(H,1,0))*fo;l=1/np.sqrt(dx*dx+dy*dy+1);N=np.stack([-dx*l*.5+.5,-dy*l*.5+.5,l*.5+.5],-1);B=gf(H,ao,mode='wrap')-H;C=C*np.clip(1-B*ao*.10,.45,1.25)[...,None]
    Image.fromarray((np.clip(C,0,1)**(1/2.2)*255).astype('u1')).save(TX+nm+'.webp',quality=82,method=6);Image.fromarray((np.clip(N,0,1)*255).astype('u1')).save(TX+nm+'_n.webp',quality=80,method=6);print(nm)
ba=lambda u,v,r:((lambda d:(np.sqrt(np.clip(1-(d/.20)**2,0,1)),(d<.20)*1.))(np.hypot(np.maximum(np.abs(u)-.78,0),v)))
fe=lambda u,v,r:((lambda w:(np.clip(1-np.abs(v)/np.maximum(w,.001),0,1)**.5*.6+.4*(np.abs(v)>.04),(np.abs(v)<w)*1.))(.42*np.sin(np.clip((u+1)/2,0,1)*np.pi)**.8*(1+.18*np.sin(u*14))))
ga=lambda u,v,r:((lambda d:(np.sqrt(np.clip(1-d*d,0,1)),(d<1)*1.))(np.hypot(u,v*1.25)))
A=sys.argv[1:] or['sucre','feuilles','lune','dune','jouet','corail']
for n in A:
    if n=='sucre':
        H=fb(3,1)*.6+fb(24,9,3)*.12;C=hx('#ff9fc8')*(1+.16*fb(4,3)[...,None])+0*GX[...,None];C=C*(1-ss(.1,.5,fb(5,31))[...,None]*.5)+hx('#ffd3e6')*ss(.1,.5,fb(5,31))[...,None]*.5;poser(H,C,430,ba,['#ff3f5e','#ffffff','#6fd6f2','#ffd95a','#8fe3b0','#b48cf0'],5,11,17,1.6);sauve(n,H,C,2.2)
    if n=='feuilles':
        H=fb(6,2)*.8;C=hx('#4a3420')*(1+.3*fb(8,4)[...,None]);poser(H,C,2600,fe,['#c8501a','#e08a1e','#a83a16','#d8a83a','#8a4a1c','#b8641e','#e8b84a'],8,20,40,1.0);sauve(n,H,C,2.6)
    if n=='lune':
        H=fb(4,5)*1.6+fb(40,8,3)*.35;r=np.random.RandomState(3)
        for k in range(46):
            cx,cy=r.rand(2);R=r.uniform(.012,.075)*(1 if k>6 else 1.7);d=np.hypot((GX-cx+.5)%1-.5,(GY-cy+.5)%1-.5)/R;H+=R*60*(-.75*(1-ss(.0,.95,d))+.55*np.exp(-((d-1.02)/.16)**2))
        C=hx('#a9a8b0')*(1+.22*fb(5,12)+.10*fb(60,14,2))[...,None];sauve(n,H,C,1.6,9)
    if n=='dune':
        w=fb(3,6)*.9;q=(GY*22+w*2.4+.35*fb(10,8))%1;H=(np.where(q<.68,q/.68,(1-q)/.32))*1.3+fb(50,4,2)*.18;C=hx('#e2b878')*(1+.14*fb(4,11)+.07*fb(80,15,2)+.10*(H-.6))[...,None];sauve(n,H,C,2.2,5)
    if n=='jouet':
        # tapis de jeu : dalles mousse emboîtées, 4 couleurs
        k=4;u=GX*k;v=GY*k;e=.10*np.sign(np.sin(v*np.pi*6));f_=.10*np.sign(np.sin(u*np.pi*6));i=np.floor(u+e*(np.abs((u+.5)%1-.5)<.11)).astype(int)%k;j=np.floor(v+f_*(np.abs((v+.5)%1-.5)<.11)).astype(int)%k;cid=(i+2*j)%4;C=np.stack([hx(c) for c in('#3f8dff','#ffc52a','#ff5a4a','#3fc87a')])[cid]*(1+.06*fb(60,3,2))[...,None];ed=(cid!=np.roll(cid,3,0))|(cid!=np.roll(cid,3,1));g=gf(ed*1.,1.6,mode='wrap');H=-g*2.4+fb(90,5,2)*.16;C=C*(1-.55*g)[...,None];sauve(n,H,C,2.4,4)
    if n=='corail':
        H=fb(4,2)*.7;C=hx('#d9c49a')*(1+.16*fb(6,4)+.08*fb(70,9,2))[...,None];poser(H,C,520,ga,['#f4e6cc','#ff9a8a','#e8b0c8','#c8a878','#ffffff','#b8d0c8'],6,6,17,1.3);sauve(n,H,C,2.4)
if 'nuage' in A:
    b=0
    for p,s,w in((5,3,1.),(11,9,.5),(23,17,.22)):b=b+w*(1-np.abs(nz(p,s)))**2
    H=gf(b,3,mode='wrap')*3.2;t=ss(.7,1.6,b);C=hx('#a9c4ee')*(1-t[...,None])+hx('#ffffff')*t[...,None];sauve('nuage',H,C,1.5,10)
if 'metal' in A:
    k=8;u=GX*k%1;v=GY*k%1;e=np.minimum(np.minimum(u,1-u),np.minimum(v,1-v));i=(np.floor(GX*k)+np.floor(GY*k)*3)%5;H=ss(.0,.035,e)*1.4-.9*np.exp(-((np.hypot((u-.12),(v-.12)))/.022)**2)+fb(60,4,2)*.10+.12*(i==2)*np.sin(u*60);C=hx('#7d88a4')*(.82+.07*i+.10*fb(8,6))[...,None]*(.45+.55*ss(.0,.03,e))[...,None];sauve('metal',H,C,2.4,5)
if 'gelee' in A:
    r=np.random.RandomState(5);H=fb(4,2)*.8;C=hx('#4aa83a')*(1+.25*fb(6,5)[...,None]);poser(H,C,260,ga,['#8ae04a','#c8ff6a','#5ac83a','#d84aa8','#7a3ab8'],9,8,30,1.6);sauve('gelee',H,C,2.0)
