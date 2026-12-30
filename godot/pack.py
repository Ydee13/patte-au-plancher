# prépare les données de la version Godot : modèles, relief, piste, décor
import json,base64,struct,re,numpy as np,subprocess
from PIL import Image
R='/home/claude/rallye/';B='/home/claude/bl/';O='/home/claude/gd/proj/b/'
js=lambda f:json.loads(re.search(r'Object\.assign\(WLD,(\{.*?\})\);',open(R+f).read(),re.S).group(1))
W=json.loads(open(R+'world.js').read().split('=',1)[1].strip().rstrip(';').split(';Object')[0]) if 1 else {}
W.update(json.load(open(B+'kit.json')));W.update(js('cartes.js'));W.update(js('blocs.js'));FL=json.load(open(B+'flore.json'))
d64=lambda s,t:np.frombuffer(base64.b64decode(s),t)
lin=lambda h:np.array([(lambda x:x/12.92 if x<=.04045 else((x+.055)/1.055)**2.4)(int(h[i:i+2],16)/255) for i in(1,3,5)])
def wr(nm,p,n,c,q,uv,i):
    p=np.asarray(p,'<f4').reshape(-1,3);n=np.asarray(n,'<f4').reshape(-1,3);c=np.asarray(c,'<f4').reshape(-1,4);q=np.asarray(q,'<f4').reshape(-1,2);uv=np.asarray(uv,'<f4').reshape(-1,2);i=np.asarray(i,'<i4').reshape(-1,3)[:,[0,2,1]].copy()
    open(O+nm+'.msh','wb').write(struct.pack('<ii',len(p),i.size)+p.tobytes()+n.tobytes()+c.tobytes()+uv.tobytes()+q.tobytes()+i.tobytes())
def wld(k,pal=('#ffffff',),tint=None,raw=False):
    o=W[k];z=o['s']/32767;p=d64(o['p'],'<i2').reshape(-1,3)*z;n=d64(o['n'],'i1').reshape(-1,3)/127;q=d64(o['q'],'u1').reshape(-1,6).astype(float);c=(q[:,:3]/255)**2;e=np.zeros(len(p));P=[lin(h) for h in pal]
    for j,d in enumerate(q[:,5]):
        em=99<d<150
        if 104<d<150 or d>203:c[j]*=P[int(round((d-(105 if em else 205))/5))%len(P)]
        elif d>150 and tint:c[j]*=lin(tint)
        e[j]=1 if em else 0
    i=d64(o['i'],'<u2');r=(p,n,np.c_[c,1-e],q[:,3:5]/255,np.zeros((len(p),2)),i);return r if raw else wr(k,*r)
for k in('ch_tour','ch_mur','ch_chat','ch_moulin','bloc_t','bl_cage','bl_verre','bl_q','mark'):wld(k,tint='#c8322e')
wld('arch',tint='#2f8f4e');wld('stand',tint='#2f8f4e');[wld(f'fan{i}',tint=['#d3262f','#2348d8','#f59a12'][i]) for i in range(3)];wld('balloon',tint='#ff4d5e');wld('pan_arr');wld('kerb',('#c8322e','#f4efe2','#8a1f1c'));wld('rail',('#8d887c','#a59c8c','#ffcf3a'));[wld(f'rock{i}') for i in range(3)]
for k in[f'ruines{v}' for v in range(4)]+[f'ruines_h{v}' for v in range(3)]:
    o=FL[k];p=d64(o['p'],'<i2').reshape(-1,3)*o['s']/32767;n=d64(o['n'],'i1').reshape(-1,3)/127;c=d64(o['c'],'u1').reshape(-1,4)/255;u=d64(o['u'],'<u2').reshape(-1,2)/65535;u=np.c_[u[:,0],1-u[:,1]];c=np.c_[c[:,:3]**2*1.6,np.ones(len(c))];wr(k,p,n,c,np.zeros((len(p),2)),u,d64(o['i'],'<u2'))
# herbe : touffe légère
rs=np.random.RandomState(4);p=[];n=[];c=[];i=[]
for b in range(9):
    a=rs.rand()*6.28;d=np.array([np.cos(a),0,np.sin(a)]);s=np.array([-d[2],0,d[0]])*.030;o=d*rs.rand()*.28;h=.42+.5*rs.rand();ln=d*h*(.25+.5*rs.rand());g=lin(['#7d9a34','#99ac42','#5f8428','#b8a850'][b%4]);k=len(p)
    for q,w,l in((o-[0,.05,0],1,.38),(o+ln*.35+[0,h*.6,0],.7,.85),(o+ln+[0,h,0],0,1.25)):
        for e in((-1,1) if w else(0,)):p.append(q+s*w*e);n.append(d*.35+np.array([0,1,0]));c.append([*(g*l),1])
    i+=[k,k+1,k+3,k,k+3,k+2,k+2,k+3,k+4]
wr('herbe',p,n,c,np.tile([0,.9],(len(p),1)),np.zeros((len(p),2)),i)
# voitures
cars=json.load(open('cars.json'));meta=[]
for ci,C in enumerate(cars):
    G={};pos={}
    for q in C['parts']:
        if q['tag'].startswith('pos'):pos[q['tag'][3:]]=q['p'];continue
        G.setdefault(q['tag'],[]).append(q)
    for t,L in G.items():
        P=[];N=[];K=[];Q=[];I=[];b=0
        for q in L:
            m=len(q['p'])//3;e=np.array(q['q']).reshape(-1,3);P+=q['p'];N+=q['n'];K.append(np.c_[np.array(q['c']).reshape(-1,3),1-e[:,2]]);Q.append(e[:,:2]);I+=[x+b for x in q['i']];b+=m
        wr(f'car{ci}_{t}',P,N,np.concatenate(K),np.concatenate(Q),np.zeros((b,2)),I)
    meta.append(dict(n=C['n'],pos=[pos[str(k)] for k in range(4)]))
# ---- piste
T=np.array(json.loads(subprocess.check_output(['node','-e','''const THREE=require("/home/claude/t/node_modules/three/build/three.cjs");const P=[[0,-140],[0,20],[5,180],[70,300],[190,330],[280,250],[250,140],[300,50],[400,60],[440,170],[530,250],[630,190],[640,60],[570,-40],[600,-160],[540,-270],[420,-290],[330,-210],[230,-150],[130,-210],[60,-290],[-10,-250]];const c=new THREE.CatmullRomCurve3(P.map(p=>new THREE.Vector3(p[0],0,p[1])),true,"centripetal");c.arcLengthDivisions=3000;const L=c.getLength(),N=1200,T=[];for(let i=0;i<N;i++){const p=c.getPointAt(i/N),t=c.getTangentAt(i/N);T.push([p.x,p.z,Math.atan2(t.x,t.z)])}console.log(JSON.stringify([L,T]))'''])),dtype=object);L=T[0];T=np.array(T[1]);N=len(T);DS=L/N
E=lambda x,z:.9*(9*np.sin(x*.0125+.6)*np.cos(z*.0105)+4*np.sin(z*.021+x*.008));ss=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
JS,JH=2135.,3.4;kick=lambda s:np.where((s>JS-22)&(s<=JS),JH*((s-JS+22)/22)**2,0)
from scipy.spatial import cKDTree
tr=cKDTree(T[:,:2])
def vn(x,y,PERM=np.random.RandomState(4).permutation(512),GR=np.random.RandomState(9).uniform(0,6.283,512)):
    xi=np.floor(x).astype(int);yi=np.floor(y).astype(int);fx=x-xi;fy=y-yi;u=fx**3*(fx*(fx*6-15)+10);v=fy**3*(fy*(fy*6-15)+10);g=lambda i,j,dx,dy:(lambda h:np.cos(h)*dx+np.sin(h)*dy)(GR[PERM[(PERM[i%512]+j)%512]]);a=g(xi,yi,fx,fy);b=g(xi+1,yi,fx-1,fy);c=g(xi,yi+1,fx,fy-1);d=g(xi+1,yi+1,fx-1,fy-1);return 1.5*((a+(b-a)*u)*(1-v)+(c+(d-c)*u)*v)
def fb(x,y,o,rid=0):
    q=0;a=.5
    for k in range(o):v=vn(x+k*9.3,y+k*4.1);q=q+a*((1-abs(v))**2 if rid else v);x=x*2.03;y=y*2.03;a*=.5
    return q
CX,CZ,HS,HN=258,15,760,509;ax=np.linspace(-HS,HS,HN);X,Z=np.meshgrid(ax+CX,ax+CZ);D,_=tr.query(np.c_[X.ravel(),Z.ravel()]);D=D.reshape(X.shape);RD=np.hypot(X-CX,Z-CZ)
H=E(X,Z)-.22+ss(11,20,D)*(.55+fb(X*.05,Z*.05,3)*.9)+ss(18,95,D)*(6+fb(X*.012,Z*.012,5)*30)+ss(430,720,RD)*ss(30,120,D)*(20+fb(X/190+3,Z/190,7,1)*230)
open(O+'relief.bin','wb').write(struct.pack('<i3f',HN,CX-HS,CZ-HS,2*HS/(HN-1))+H.astype('<f4').tobytes())
def hm(x,z):
    x=np.asarray(x,float);z=np.asarray(z,float)
    from scipy.ndimage import map_coordinates
    k=2*HS/(HN-1);return map_coordinates(H,[(z-CZ+HS)/k,(x-CX+HS)/k],order=1)
at=lambda s,o:(lambda i:(T[i,0]+np.cos(T[i,2])*o,T[i,1]-np.sin(T[i,2])*o,T[i,2]))((np.round(np.asarray(s)/DS).astype(int))%N)
# ruban de route
os_=[-10.5,-9,-8.5,-6,-3,0,3,6,8.5,9,10.5];P=[];Nn=[];UV=[];I=[]
for i in range(N+1):
    t=T[i%N];s=(i%N)*DS
    for o in os_:x=t[0]+np.cos(t[2])*o;z=t[1]-np.sin(t[2])*o;y=E(x,z)+float(kick(np.float64(s)))*(abs(o)<8.8)-(.35 if abs(o)>10 else .02 if abs(o)>8.8 else 0);P.append((x,y,z));UV.append((o,i*DS))
K=len(os_)
for i in range(N):
    for j in range(K-1):a=i*K+j;I+=[a,a+1,a+K,a+1,a+K+1,a+K]
P=np.array(P);I=np.array(I).reshape(-1,3);f=np.cross(P[I[:,1]]-P[I[:,0]],P[I[:,2]]-P[I[:,0]]);f*=np.sign(f[:,1:2]);Nn=np.zeros_like(P)
for k in range(3):np.add.at(Nn,I[:,k],f)
Nn/=np.linalg.norm(Nn,axis=1,keepdims=True);fl=np.cross(P[I[:,1]]-P[I[:,0]],P[I[:,2]]-P[I[:,0]])[:,1]<0;I[fl]=I[fl][:,[0,2,1]]
wr('route',P,Nn,np.ones((len(P),4)),np.tile([0,.8],(len(P),1)),UV,I)
json.dump(dict(L=L,T=[[round(float(v),4) for v in t] for t in T],js=JS,jh=JH,cars=meta),open(O+'piste.json','w'))
# instances : matrices 3x4 (ligne par ligne, format MultiMesh)
def mats(nm,M):np.array(M,'<f4').tofile(O+nm+'.mm');print(nm,len(M))
def mt(x,y,z,a=0,s=1,sy=None,tilt=(0,0)):
    c,q=np.cos(a),np.sin(a);sy=sy or s;return[c*s,0,q*s,x, 0,sy,0,y, -q*s,0,c*s,z]
rs=np.random.RandomState(7);free=lambda s:not(JS-40<s<JS+50)
# vibreurs
M=[]
for i in range(int(L/4)):
    s=i*4+2
    if not free(s):continue
    x0,z0,a=at(s,0)
    for d in(1,-1):
        c,q=np.cos(a),np.sin(a);X_=np.array([c*d,0,-q*d]);x=x0+c*d*8.6;z=z0-q*d*8.6;f=np.array([q*d,(E(x+q*2,z+c*2)-E(x-q*2,z-c*2))/4*d,c*d]);X_[1]=(E(x0+c*d*9,z0-q*d*9)-E(x0+c*d*8,z0-q*d*8));Y=np.cross(f,X_);Y/=np.linalg.norm(Y);sc=np.hypot(at(s+2,8.6*d)[0]-at(s-2,8.6*d)[0],at(s+2,8.6*d)[1]-at(s-2,8.6*d)[1])/4;f=f*max(.8,min(1.25,sc));o=np.array([x,E(x,z),z])-X_*8.6-f*2;M.append([X_[0],Y[0],f[0],o[0],X_[1],Y[1],f[1],o[1],X_[2],Y[2],f[2],o[2]])
mats('kerb',M)
props=[];occ=[]
def put(k,n,a0,a1,rad,face=True):
    c=0
    for t in range(3000):
        if c>=n:break
        s=(c+rs.rand())/n*L;d=1 if rs.rand()<.5 else -1;o=d*(a0+rs.rand()*(a1-a0));x,z,a=at(s,o);dd=tr.query([x,z])[0]
        if dd<a0-1 or s<70 or s>L-60 or any(np.hypot(x-p[0],z-p[1])<rad+p[2]+3 for p in occ):continue
        hs=[hm([x+u*rad*.7],[z+v*rad*.7])[0] for u in(-1,0,1) for v in(-1,0,1)]
        if max(hs)-min(hs)>rad*.55:continue
        r=np.arctan2(-d*np.cos(a),d*np.sin(a))+(rs.rand()-.5)*.6 if face else rs.rand()*6.28;props.append([k,float(x),float(min(hs)),float(z),float(r)]);occ.append((x,z,rad));c+=1
    print(k,c)
put('ch_tour',7,24,60,6);put('ch_mur',10,16,34,7);put('ch_chat',4,20,34,5);put('ch_moulin',4,26,70,5)
json.dump(props,open(O+'props.json','w'))
def semis(n,r0,r1,pw,f):
    s=rs.rand(n)*L;d=np.where(rs.rand(n)<.5,-1,1);o=d*(r0+rs.rand(n)**pw*r1);x,z,a=at(s,o);j=rs.uniform(-1.3,1.3,n);x=x+np.sin(a.astype(float))*j;z=z+np.cos(a.astype(float))*j;dd=tr.query(np.c_[x,z])[0];ok=dd>r0-.3
    ok&=~((s<60)|(s>L-50))|(np.abs(o)>28)
    for p in occ:ok&=np.hypot(x-p[0],z-p[1])>p[2]*.8+f
    return x[ok],z[ok],dd[ok]
x,z,dd=semis(2600,15,150,1.6,2.5);k=vn(x*.02,z*.02)>-.12;x,z=x[k],z[k];y=hm(x,z);v=rs.randint(0,4,len(x))
for q in range(4):w=v==q;mats(f'ruines{q}',[mt(a,b-.15,c,rs.rand()*6.28,.75+rs.rand()*.55) for a,b,c in zip(x[w],y[w],z[w])])
x,z,dd=semis(5200,11.2,26,1.5,.5);y=hm(x,z);v=rs.randint(0,3,len(x))
for q in range(3):w=v==q;mats(f'ruines_h{q}',[mt(a,b-.04,c,rs.rand()*6.28,.7+rs.rand()*.7) for a,b,c in zip(x[w],y[w],z[w])])
x,z,dd=semis(150000,10.6,46,1.35,.2);y=hm(x,z);g=rs.rand(len(x))*6.28;s=(.75+rs.rand(len(x))*.8)*(1+.35*vn(x*.06,z*.06));c,q=np.cos(g)*s,np.sin(g)*s;O_=np.zeros(len(x));mm=np.stack([c,O_,q,x,O_,s,O_,y-.03,-q,O_,c,z],1)
cell=np.floor((x-CX+HS)/44).astype(int)*100+np.floor((z-CZ+HS)/44).astype(int);od=np.argsort(cell);mm=mm[od];cell=cell[od];u,st=np.unique(cell,return_index=True);mm.astype('<f4').tofile(O+'herbe.mm');json.dump([int(v) for v in st]+[len(mm)],open(O+'herbe.json','w'));print('herbe',len(mm),'cellules',len(u))
x,z,dd=semis(420,11.5,24,1.2,1);y=hm(x,z);v=rs.randint(0,3,len(x))
for q in range(3):w=v==q;mats(f'rock{q}',[mt(a,b+.05,c,rs.rand()*6.28,.35+rs.rand()**2*1.3) for a,b,c in zip(x[w],y[w],z[w])])
for n in('mousse','mousse_n','falaise','falaise_n','road','road_n','flo_ruines','sky_ruines'):Image.open(R+f'tx/{n}.webp').save(f'/home/claude/gd/proj/tx/{n}.webp',quality=88)

import zlib,glob,os
for f in glob.glob(O+'*'):
    if f.endswith(('.msh','.mm','.bin')):
        d=open(f,'rb').read()
        if f.endswith('.mm'):d=np.round(np.frombuffer(d,'<f4'),2).astype('<f4').tobytes()
        if f.endswith('.msh'):
            n,m=struct.unpack('<ii',d[:8]);a=np.round(np.frombuffer(d[8:8+n*56],'<f4'),3).astype('<f4');d=d[:8]+a.tobytes()+d[8+n*56:]
        open(f+'.z','wb').write(struct.pack('<i',len(d))+zlib.compress(d,9));os.remove(f)
