# Montagnes et volcan sculptés (bruit + érosion), ombrage et relief fins cuits en texture
import sys,json,base64,os,math
import numpy as np
import bpy
from PIL import Image
CX,CZ=258,15;NA,NR=2048,256;NB=46
def fbmgrid(X,Z,f,o,rid=True,seed=0):
    q=np.zeros_like(X);w=np.ones_like(X);a=1.
    for k in range(o):
        n=vn(X*f+k*13.7+60+seed,Z*f+k*7.3+60+seed)
        if rid:n=1-np.abs(n);n=n*n*w;w=np.clip(n*1.9,0,1)
        q+=n*a;a*=.5;f*=2.05
    return q
P_=np.random.RandomState(4);PERM=P_.permutation(512);GR=P_.uniform(0,2*np.pi,512)
def vn(x,y):
    xi=np.floor(x).astype(int);yi=np.floor(y).astype(int);fx=x-xi;fy=y-yi;u=fx*fx*fx*(fx*(fx*6-15)+10);v=fy*fy*fy*(fy*(fy*6-15)+10)
    def g(i,j,dx,dy):h=GR[PERM[(PERM[i%512]+j)%512]];return np.cos(h)*dx+np.sin(h)*dy
    a=g(xi,yi,fx,fy);b=g(xi+1,yi,fx-1,fy);c=g(xi,yi+1,fx,fy-1);d=g(xi+1,yi+1,fx-1,fy-1)
    return 1.5*((a+(b-a)*u)*(1-v)+(c+(d-c)*u)*v)
ss=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
def erode(H,dx,dy,it,Kf=.02,tal=1.1,per=True,mask=1):
    """ruissellement (surface drainée par relaxation) + éboulis"""
    n0=H.shape[0]
    def sh(A,i,j):
        B=np.roll(A,(i,j),(0,1))
        if i==1:B[0]=A[0]
        if i==-1:B[-1]=A[-1]
        if not per:
            if j==1:B[:,0]=A[:,0]
            if j==-1:B[:,-1]=A[:,-1]
        return B
    D8=[(1,0,dy),(-1,0,dy),(0,1,dx),(0,-1,dx),(1,1,math.hypot(dx,dy)),(1,-1,math.hypot(dx,dy)),(-1,1,math.hypot(dx,dy)),(-1,-1,math.hypot(dx,dy))]
    A=np.ones_like(H)
    for t in range(it):
        S=[np.maximum(0,(H-sh(H,i,j))/d) for i,j,d in D8];tot=sum(s**1.5 for s in S)+1e-9
        N=np.ones_like(H)
        for (i,j,d),s in zip(D8,S):N+=sh(A*s**1.5/tot,-i,-j)
        A=N*.9+A*.1;sl=np.maximum.reduce(S);H=H-mask*np.minimum(Kf*np.sqrt(np.minimum(A,4000))*sl,2.2*min(dx,dy)*.25)
        if t%2==0:
            for (i,j,d),s in zip(D8,S):
                e=np.maximum(0,s-tal)*d*.06;H=H-e+sh(e,-i,-j)
    return H,A
def sky(H,dx,dy,per=True):
    """occultation par horizon sur 12 directions"""
    o=np.zeros_like(H)
    for k in range(12):
        a=k/12*2*math.pi;m=np.zeros_like(H)
        for r in(2,5,10,20,38):
            i=int(round(math.sin(a)*r/dy*min(dx,dy)));j=int(round(math.cos(a)*r/dx*min(dx,dy)));B=np.roll(H,(-i,-j),(0,1))
            if i>0:B[-i:]=H[-1]
            if i<0:B[:-i]=H[0]
            d=math.hypot(i*dy,j*dx)
            if d>0:m=np.maximum(m,(B-H)/d)
        o+=1-m/np.sqrt(1+m*m)
    return o/12
def save(nm,X,Y,Z,AO,FL,q=88):
    # normale monde (rg = x,z ; b = ombre ; a implicite), écoulement dans une 2e couche
    P=np.stack([X,Y,Z],-1);du=np.roll(P,-1,1)-np.roll(P,1,1);dv=np.empty_like(P);dv[1:-1]=P[2:]-P[:-2];dv[0]=P[1]-P[0];dv[-1]=P[-1]-P[-2];n=np.cross(dv,du);n/=np.linalg.norm(n,axis=-1,keepdims=True)+1e-9;n*=np.sign(n[...,1:2]+1e-6)
    im=np.stack([n[...,0]*.5+.5,n[...,2]*.5+.5,AO],-1);Image.fromarray((np.clip(im,0,1)*255).astype('u1')[::-1]).save(f'/home/claude/rallye/tx/mont_{nm}.webp',quality=q,method=6)
CF={'neige':dict(h=250,b=22,m=lambda c,s:.45+.95*ss(.25,.75,vn(c*1.6+20,s*1.6+20)*.5+.5),K=.030,tal=1.5),
'lagon':dict(h=235,b=26,m=lambda c,s:1.15*ss(.5,.74,vn(c*1.5+7.3,s*1.5+31)*.6+.5),K=.028,tal=1.2),
'canyon':dict(h=200,b=16,m=lambda c,s:.35+1.1*ss(.38,.66,vn(c*2.4+3,s*2.4+11)*.6+.5),K=.012,tal=3.5,ter=1),
'ruines':dict(h=265,b=24,m=lambda c,s:.25+1.1*ss(.34,.74,vn(c*1.7+31,s*1.7+3)*.6+.5),K=.030,tal=1.25),
'neon':dict(h=0,b=0,m=lambda c,s:0*c,K=0,tal=9,ville=1),
'volcan':dict(h=200,b=20,m=lambda c,s:.4+.8*ss(.3,.75,vn(c*2.+13,s*2.+5)*.6+.5),K=.026,tal=1.4)}
OUT=json.load(open('mont.json')) if len(sys.argv)>1 and os.path.exists('mont.json') else {}
for nm in(sys.argv[1:] or CF):
    c=CF[nm];a=np.arange(NA)/NA*2*np.pi;r=840+np.arange(NR)/(NR-1)*NB*11;R_,A_=np.meshgrid(r,a,indexing='ij');X=CX+np.cos(A_)*R_;Z=CZ+np.sin(A_)*R_;J=(R_-840)/11
    m=c['m'](np.cos(A_),np.sin(A_))
    if nm=='volcan':m=m*ss(.18,.5,np.abs((A_-1.75+np.pi)%(2*np.pi)-np.pi))
    wx=vn(X/210+5,Z/210)*46;wz=vn(X/210+50,Z/210+9)*46
    H=fbmgrid(X+wx,Z+wz,1/330,7)*c['h']*m*.62+c['b']*(ss(0,.3,m)*2 if nm=='lagon' else 1)
    dx=2*np.pi*1090/NA;dy=NB*11/(NR-1)
    if c.get('ter'):
        q=H/46+vn(X/90,Z/90)*.10;k=q-np.floor(q);H=(np.floor(q)+ss(.30,.72,k)*.86+.14*k)*46;H+=fbmgrid(X,Z,1/40,4)*5
    H=H*ss(-3,16 if c.get('ter') else 34,J)
    if c.get('ville'):
        r_=np.random.RandomState(6);ca=np.floor(np.arange(640)/2)[:,None];hb=r_.rand(320,24);H0=np.zeros((47,640))
        for j in range(47):
            q=j//2
            for i in range(640):
                w=hb[(i//2)%320,q%24];big=.5+.5*np.sin(i/640*6.2832*5+1.3);H0[j,i]=0 if j<2 else (14+w**2.2*(60+110*big)*(.55+.45*min(1,j/14)))*(1 if (i%2==0 or j%2==0) or w>.4 else .8)
        OUT[nm]=base64.b64encode(np.round(H0*20).astype('<i2').tobytes()).decode();Image.new('RGB',(64,16),(128,128,255)).save('/home/claude/rallye/tx/mont_neon.webp');print(nm,H0.max());continue
    H,fl=erode(H,dx,dy,70,c['K'],c['tal'])
    AO=sky(H,dx,dy);AO=(AO-AO.min())/(1-AO.min());save(nm,X,H,Z,AO,fl)
    jj=np.linspace(0,NR-1,NB+1).round().astype(int);out={}
    for A,nn in((640,'a'),):ii=(np.arange(A)*NA/A).round().astype(int);out[nn]=base64.b64encode(np.round(H[np.ix_(jj,ii)]*20).astype('<i2').tobytes()).decode()
    OUT[nm]=out['a'];print(nm,round(H.max()),round(AO.mean(),2),flush=True)
# ---- volcan
if len(sys.argv)<2 or 'cone' in sys.argv:
    n=1024;x=np.linspace(-560,560,n);X,Z=np.meshgrid(x,x);D=np.hypot(X,Z);A=np.arctan2(Z,X);f=np.clip(1-((D-58)/430),0,1)**(1/1.0);rr=np.clip((D-58)/430,0,1);H=400*(1-rr**(1/1.9));H=np.where(D<58,400-np.minimum(1,(58-D)/40)**.8*62,H)
    H+=fbmgrid(X+vn(X/90,Z/90)*22,Z+vn(X/90+9,Z/90)*22,1/150,6)*46*ss(0,.25,rr)*(1-rr*.6)+vn(X/45,Z/45)*7+vn(A*0+np.cos(A)*3,np.sin(A)*3)*16*np.exp(-((D-58)/60)**2)
    H=np.where(D>488,H-(D-488)*.5,H);H0=H.copy();H,fl=erode(H,1120/(n-1),1120/(n-1),80,.030,1.25,False);k=ss(40,75,D);H=H*k+H0*(1-k)
    AO=sky(H,1120/(n-1),1120/(n-1));AO=(AO-AO.min())/(1-AO.min());fn=np.clip(np.log(fl)/np.log(3000),0,1);print('cone flux',np.percentile(fn,[50,90,99]))
    P=np.stack([X,H,Z],-1);gx=np.gradient(H,axis=1)/(1120/(n-1));gz=np.gradient(H,axis=0)/(1120/(n-1));L=np.sqrt(1+gx*gx+gz*gz);im=np.stack([-gx/L*.5+.5,-gz/L*.5+.5,AO,fn],-1)
    Image.fromarray((np.clip(im[...,:3],0,1)*255).astype('u1')[::-1]).save('/home/claude/rallye/tx/mont_cone.webp',quality=88,method=6);Image.fromarray((np.clip(fn,0,1)*255).astype('u1')[::-1]).resize((512,512),3).save('/home/claude/rallye/tx/mont_lave.webp',quality=85,method=6)
    pr=[];T=np.linspace(0,2*np.pi,121);RR=np.concatenate([np.linspace(0,62,7),58+430*np.linspace(.02,1,38)**1.25+4]);ix=((np.outer(RR,np.cos(T))+560)/1120*(n-1)).round().astype(int).clip(0,n-1);iz=((np.outer(RR,np.sin(T))+560)/1120*(n-1)).round().astype(int).clip(0,n-1);OUT['cone']=dict(r=[round(float(q),2) for q in RR],h=base64.b64encode(np.round(H[iz,ix]*20).astype('<i2').tobytes()).decode())
json.dump(OUT,open('mont.json','w'),separators=(',',':'));print(os.path.getsize('mont.json')//1024,'KB')
