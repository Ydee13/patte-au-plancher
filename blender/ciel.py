import numpy as np
from PIL import Image
from scipy.ndimage import zoom,gaussian_filter
W,H=4096,1024;rs=np.random.RandomState(5)
def grid(n,m,seed):r=np.random.RandomState(seed);return r.rand(n,m)
def vnoise(X,Y,seed):
    r=np.random.RandomState(seed);T=r.rand(256,256);xi=np.floor(X).astype(int);yi=np.floor(Y).astype(int);fx=X-xi;fy=Y-yi;fx=fx*fx*fx*(fx*(fx*6-15)+10);fy=fy*fy*fy*(fy*(fy*6-15)+10);g=lambda i,j:T[(xi+i)%256,(yi+j)%256]
    return (g(0,0)*(1-fx)+g(1,0)*fx)*(1-fy)+(g(0,1)*(1-fx)+g(1,1)*fx)*fy
def fbm(X,Y,o,s):
    q=0;a=.5
    for k in range(o):q=q+a*vnoise(X,Y,s+k);X=X*2.03+11.3;Y=Y*2.03+7.1;a*=.5
    return q
ss=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
u=(np.arange(W)+.5)/W;v=1-(np.arange(H)+.5)/H;U,V=np.meshgrid(u,v);el=V*np.pi/2;az=(U-.55)*2*np.pi;D=np.stack([np.cos(el)*np.sin(az),np.sin(el),np.cos(el)*np.cos(az)],-1)
def nuages(sd,sc,seuil,h0=.10):
    """couche de nuages projetée sur un plan courbe ; renvoie densité et éclairage"""
    y=np.sin(el)+h0;X=D[...,0]/y*sc+40;Y=D[...,2]/y*sc+40;wx=fbm(X*.7,Y*.7,3,sd+30)*1.4;d=fbm(X+wx,Y+wx*.7,8,sd);den=ss(seuil,seuil+.20,d);lx,ly=(S[0]/max(.2,S[1]+h0),S[2]/max(.2,S[1]+h0));sh=0
    for k in(1,2,4,7):sh=sh+np.clip(fbm(X+wx+lx*.055*k,Y+wx*.7+ly*.055*k,6,sd)-seuil,0,1)*(1.4/k**.4)
    return den,np.exp(-sh*3.2),d
def save(n,c):
    c=np.clip(c,0,1);c=c+(np.random.RandomState(1).rand(H,W,1)-.5)/255*1.6;s=np.where(c<=.0031308,c*12.92,1.055*np.clip(c,1e-9,1)**(1/2.4)-.055);Image.fromarray((np.clip(s,0,1)*255).astype('u1')).save(f'/home/claude/rallye/tx/sky_{n}.webp',quality=90,method=6);print(n)
mix=lambda a,b,t:a*(1-t[...,None])+b*t[...,None]
# --- ruines : fin d'après-midi dorée
se=np.radians(24);S=np.array([0,np.sin(se),np.cos(se)]);cs=np.clip((D*S).sum(-1),-1,1)
c=mix(np.array([.98,.72,.46]),np.array([.36,.56,.86]),ss(-.05,.34,V));c=mix(c,np.array([.075,.20,.52]),ss(.22,1,V));c+=np.array([1.,.55,.2])*(np.clip(cs,0,1)**6*.28+np.clip(cs,0,1)**60*.55)[...,None]*1.
den,li,d=nuages(3,1.25,.47);warm=np.array([1.12,.86,.62])*1.02;cool=np.array([.42,.44,.60]);cl=mix(cool,warm,np.clip(li*1.15+np.clip(cs,0,1)**8*.4,0,1));cl=mix(cl,np.array([.95,.70,.50]),1-ss(.02,.22,V));a=den*ss(.015,.12,V)*.96;c=mix(c,cl,a)
c+=np.array([1,.86,.6])*(ss(.9992,.9997,cs))[...,None]*2;save('ruines',c)
# --- neon : nuit violette, étoiles, lune, voiles éclairés par la ville
se=np.radians(34);S=np.array([0,np.sin(se),np.cos(se)]);cs=np.clip((D*S).sum(-1),-1,1)
c=mix(np.array([.55,.10,.42]),np.array([.10,.035,.20]),ss(-.02,.30,V));c=mix(c,np.array([.010,.010,.045]),ss(.2,.9,V))
st=np.zeros((H,W));n=5200;y=rs.rand(n)**.8;xs=(rs.rand(n)*W).astype(int);ys=((1-y)*(H-1)).astype(int);st[ys,xs]=rs.rand(n)**5*2.2+.12;st=gaussian_filter(st,.75)*4.2;big=np.zeros((H,W));k=90;big[(rs.rand(k)*H*.8).astype(int),(rs.rand(k)*W).astype(int)]=1;st+=gaussian_filter(big,1.5)*9;c+=st[...,None]*np.array([.85,.9,1.1])*ss(.08,.4,V)[...,None]
den,li,d=nuages(21,1.05,.50);cl=mix(np.array([.30,.07,.34]),np.array([.10,.09,.26]),ss(.05,.5,V))*(.55+.75*li[...,None]);c=mix(c,cl,den*.82*ss(.01,.1,V))
moon=ss(.9964,.9968,cs);tx=fbm(D[...,0]*60+9,D[...,1]*60+9,5,4);c=c*(1-moon[...,None])+moon[...,None]*np.array([.98,.95,1.0])*(.72+.5*ss(.35,.6,tx))[...,None];c+=np.array([.35,.35,.75])*(np.clip(cs,0,1)**90*.5+np.clip(cs,0,1)**700*.5)[...,None]
save('neon',c)
