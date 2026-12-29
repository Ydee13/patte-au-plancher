# Végétation 3D proche : textures de branches rendues sous Blender + maillages. z haut ; exporté en y haut.
import sys,os,json,base64
A9=sys.argv[1:];sys.argv=['x','pine']
src=open('trees.py').read().split("f=A[0];w,h,TW,HH=CF[f]")[0];exec(src);A=A9
from mathutils.bvhtree import BVHTree
from PIL import Image
TAU=6.28318
# ---------- textures : cases 1024x256, u = longueur, v = largeur
def rend(m,L_,Wd,TWx,THx,fn,ao):
    o=bpy.data.meshes.new('t');o.from_pydata(m.v,[],m.f);ob=D.objects.new('t',o);bpy.context.collection.objects.link(ob);a=o.attributes.new('col','FLOAT_COLOR','FACE');x=np.ones((len(m.c),4),'f4');x[:,:3]=np.array(m.c);a.data.foreach_set('color',x.ravel())
    s=bpy.context.scene;s.cycles.samples=24;s.cycles.use_denoising=False;s.cycles.max_bounces=0;s.world=None;s.render.resolution_x=TWx;s.render.resolution_y=THx;s.render.film_transparent=True
    c=D.cameras.new('c');c.type='ORTHO';c.ortho_scale=max(L_,Wd);co=D.objects.new('c',c);bpy.context.collection.objects.link(co);co.location=(L_/2,0,20);co.rotation_euler=(0,0,0);s.camera=co
    global f;f='x';o.materials.append(shade('c',ao));s.view_settings.view_transform='Standard';s.render.filepath=os.path.abspath(fn);bpy.ops.render.render(write_still=True)
def br_pine(seed):
    R.seed(seed);m=Me();sn=L('#eef2fa');l=2.0;m.tube([(0,0,0),(l*.5,0,.02),(l*.98,0,0)],lambda u:.035*(1-u)+.008,tuple(L('#3b2a20')),5);n=17
    for k in range(1,n+1):
        f_=k/n;p=Vector((l*f_,0,0));w=(.42*(1-f_*.72)+.06)*(.85+R.random()*.3);g=(L('#2f6a3e') if R.random()<.7 else L('#467a44'))*(.75+.55*R.random())*1.25
        for e in(-1,1):
            tw=p+Vector((.62*w,e*w,-.02));ax=tw-p;al=ax.length;ax.normalize();pr=Vector((-ax.y,ax.x,0));nn=max(6,int(al*52))
            for q in range(nn):
                s=(q+.5)/nn;c=p+ax*al*s
                for e2 in(-1,1):
                    nl=.105*(1.1-s*.5)*(.8+R.random()*.5);t2=c+pr*e2*nl*.85+ax*nl*.7+Vector((0,0,R.uniform(-.03,.05)));o=ax*.013;m.add([tuple(c-o),tuple(c+o),tuple(t2)],[(0,1,2)],J(g,.25))
            for q in range(1+int(al*7)):
                if R.random()<.62:s=R.random();c=p+ax*al*s;m.blob((c.x,c.y,.04),(.030+.045*R.random())*(1.1-s*.4),J(sn,.05),.42,8,3)
        if R.random()<.9:m.blob((p.x-.03,0,.05),(.04+.045*R.random())*(1.1-f_*.4),J(sn,.05),.45,8,3)
    return m,l+.06,1.06
def br_palm(dead):
    R.seed(5+dead);m=Me();l=4.;base=L('#a5803c') if dead else L('#5f9a34');m.tube([(0,0,0),(l/2,0,0),(l,0,0)],lambda u:.05*(1-u)+.01,tuple(L('#8a6a34') if dead else L('#9aa64a')),6);N=46
    for k in range(2,N+1):
        f_=k/N;ll=.92*math.sin(math.pi*min(1,f_*.86+.13))**.7+.10
        if dead and R.random()<.25:continue
        for e in(-1,1):
            for h in(0,.5):leaflet(m,Vector((l*(k-h)/N,0,0)),Vector((.62+.5*f_,e,R.uniform(-.1,.12))),Vector((0,0,1)),min(ll*(.86+R.random()*.2),l+.25-l*f_+.75),.040,J(base*(1.0+.25*f_),.18),.0)
    return m,4.6,2.0
def br_feuilles(seed):
    # touffe de feuilles vue de dessus
    R.seed(seed);m=Me();l=2.0;G_=[L(h) for h in('#5c8a2e','#6f9c36','#4a7526','#86a83e')];m.tube([(0,0,0),(l*.5,.03,0),(l*.92,0,0)],lambda u:.035*(1-u)+.008,tuple(L('#5a4632')),5)
    for i in range(520):
        f_=R.random()**.8;w=.62*math.sin(math.pi*min(1,f_*.80+.16))**.6;x=l*(.08+.86*f_);y=R.uniform(-1,1)*w*.95;t=Vector((R.uniform(.1,1),R.uniform(-1,1)+y*.6,0)).normalized();n=Vector((-t.y,t.x,0));q=.13+R.random()*.07;p=Vector((min(x,l-.12),y,R.uniform(0,.25)));m.add([tuple(p-t*q*.5),tuple(p+n*q*.40),tuple(p+t*q*.65),tuple(p-n*q*.40)],[(0,1,2,3)],J(G_[i%4]*(.75+p.z*1.6),.2))
    return m,2.1,1.4
def tex(nm):
    im=Image.new('RGBA',(1024,512));P=[]
    if nm=='neige':jobs=[lambda:br_pine(3),lambda:br_pine(9)]
    elif nm=='ruines':jobs=[lambda:br_feuilles(3),lambda:br_feuilles(8)]
    else:jobs=[lambda:br_palm(0),lambda:br_palm(1)]
    for i,j in enumerate(jobs):
        reset();m,l,w=j();h=int(1024*w/l);fn=f'o/fl_{nm}{i}.png';rend(m,l,w,1024,h,fn,.12 if nm=='neige' else .22 if nm=='ruines' else .3);im.paste(Image.open(fn).resize((1024,252)),(0,2+i*256))
    # texel blanc pour les parties sans texture, couleur moyenne sous la transparence
    a=np.array(im).astype(float);k=a[...,3]>200
    for r in(slice(0,256),slice(256,512)):
        kk=k[r];mm=a[r][kk][:,:3].mean(0);t=a[r];al=t[...,3:]/255;t[...,:3]=np.where(al>.03,t[...,:3],mm)
    a[248:264,:12]=255
    Image.fromarray(a.astype('u1')).save(f'/home/claude/rallye/tx/flo_{nm}.webp',quality=86,method=6,exact=True)
WU=(.004,.5)
# ---------- maillages
class G3:
    def __init__(s):s.p=[];s.n=[];s.c=[];s.u=[];s.i=[];s.e=[]
    def vert(s,p,n,c,u=WU,e=0):s.p.append(tuple(p));s.n.append(tuple(Vector(n).normalized()));s.c.append(tuple(c));s.u.append(u);s.e.append(e);return len(s.p)-1
    def tube(s,P,rad,c,k=6,cap=False,rib=0,e=0,c2=None):
        up=None;b=len(s.p);n=len(P);P=[Vector(p) for p in P]
        for i,p in enumerate(P):
            t=(P[min(n-1,i+1)]-P[max(0,i-1)]).normalized();up=t.orthogonal().normalized() if up is None else(up-t*up.dot(t)).normalized();w=t.cross(up);r=rad(i/(n-1)) if callable(rad) else rad
            for j in range(k):
                a=j/k*TAU;o=up*math.cos(a)+w*math.sin(a);q=r*(1-(rib if j%2 else 0));cc=c(i/(n-1),j) if callable(c) else c;s.vert(p+o*q,o,cc,e=e)
        for i in range(n-1):
            for j in range(k):x,y,z,w=b+i*k+j,b+i*k+(j+1)%k,b+(i+1)*k+(j+1)%k,b+(i+1)*k+j;s.i+=[x,y,z,x,z,w]
        if cap:
            t=(P[-1]-P[-2]).normalized();q=s.vert(P[-1]+t*(rad(1) if callable(rad) else rad)*.4,t,c(1,0) if callable(c) else c,e=e)
            for j in range(k):s.i+=[b+(n-1)*k+j,b+(n-1)*k+(j+1)%k,q]
    def tri(s,a,b,c,n,col,e=0):q=[s.vert(x,n,col,e=e) for x in(a,b,c)];s.i+=q
    def quad(s,P,n,col,e=0):q=[s.vert(x,n,col,e=e) for x in P];s.i+=[q[0],q[1],q[2],q[0],q[2],q[3]]
    def frond(s,P,wd,fold,row,nf,c0=.7,c1=1.1):
        """bande en toit le long de P ; wd demi-largeur"""
        b=len(s.p);n=len(P);P=[Vector(p) for p in P]
        for i,p in enumerate(P):
            f_=i/(n-1);t=(P[min(n-1,i+1)]-P[max(0,i-1)]).normalized();sd=t.cross(Vector((0,0,1)));sd=sd.normalized() if sd.length>.05 else Vector((1,0,0));up=sd.cross(t);k=c0+(c1-c0)*f_
            for e in(-1,0,1):q=p+sd*e*wd*math.cos(fold)-up*abs(e)*wd*math.sin(fold);s.vert(q,nf(q)+up*.5+sd*e*.3,(k,k,k),(.012+.976*f_,1-(row*256+2+252*(.5-.49*e))/512))
        for i in range(n-1):
            for e in(0,1):x=b+i*3+e;s.i+=[x,x+1,x+4,x,x+4,x+3]
    def blob(s,c,r,col,sq=.6,k=7,h=3,e=0):
        c=Vector(c);b=len(s.p);s.vert(c+Vector((0,0,r*sq)),(0,0,1),col,e=e)
        for i in range(1,h+1):
            for j in range(k):a=j/k*TAU+i*.4;t=i/h*math.pi*.56;q=1+R.uniform(-.1,.1);d=Vector((math.sin(t)*math.cos(a),math.sin(t)*math.sin(a),math.cos(t)));s.vert(c+Vector((d.x*r*q,d.y*r*q,d.z*r*sq)),d,[x*(1-.10*i) for x in col],e=e)
        for j in range(k):s.i+=[b,b+1+j,b+1+(j+1)%k]
        for i in range(h-1):
            for j in range(k):x,y=b+1+i*k+j,b+1+i*k+(j+1)%k;s.i+=[x,x+k,y+k,x,y+k,y]
    def ao(s,R_,mn=.35):
        T=BVHTree.FromPolygons(s.p,[s.i[i:i+3] for i in range(0,len(s.i),3)]);dr=[]
        for i in range(32):z=1-(i+.5)/32;a=i*2.39996;r=math.sqrt(1-z*z);dr.append(Vector((r*math.cos(a),r*math.sin(a),z)))
        for i,p in enumerate(s.p):
            if s.e[i]:continue
            n=Vector(s.n[i]);q=n.to_track_quat('Z','Y');w=t=0
            for d in dr:h=T.ray_cast(Vector(p)+n*.03,q@d,R_);w+=d.z;t+=d.z*(1 if h[0] is None else .6*h[3]/R_)
            k=mn+(1-mn)*(t/w);s.c[i]=tuple(x*k for x in s.c[i])
    def out(s,nm):
        P=np.array(s.p);P=np.stack([P[:,0],P[:,2],-P[:,1]],1);n=np.array(s.n);n=np.stack([n[:,0],n[:,2],-n[:,1]],1);sc=float(np.abs(P).max())*1.001;E_=lambda a,t:base64.b64encode(np.round(np.array(a)).astype(t).tobytes()).decode();c=np.sqrt(np.clip(np.array(s.c)/1.6,0,1))*255;print(nm,'tris',len(s.i)//3,'verts',len(P),flush=True)
        return dict(s=round(sc,4),p=E_(P/sc*32767,'<i2'),n=E_(n*127,'i1'),c=E_(np.concatenate([c,np.array(s.e)[:,None]*255],1),'u1'),u=E_(np.array(s.u)*65535,'<u2'),i=E_(s.i,'<u2'))
def pine3(v):
    R.seed(11+v*7);m=G3();H=15.;W=[2.75,2.35,2.9,2.5][v];br=L('#4a3326');m.tube([(0,0,-.3),(0,0,1.2),(.03,0,H*.5),(0,0,H*.96)],lambda u:.30*(1-u)+.03,tuple(br),7);N=78;nf=lambda q:Vector((q.x*.9,q.y*.9,.9))
    for i in range(N):
        t=(i+.5)/N;z=H*.985-(t**1.05)*(H-1.45);a=i*2.39996+R.uniform(-.25,.25);l=(.30+W*t**.84)*(.80+.34*R.random());dr=.28+.30*t;d=Vector((math.cos(a),math.sin(a),0));P=[Vector((0,0,z))+d*l*f_+Vector((0,0,l*(.12*f_-dr*f_*f_*.95+.12*f_**4)))+d*.02 for f_ in((0,.36,.7,1) if l>1 else(0,.5,1))]
        m.frond(P,.17+l*.255,.55+.25*R.random(),i%2,nf,.50+.12*(1-t),1.22)
    m.frond([(0,0,H*.93),(0.02,0,H*.97),(0,0,H*1.005)],.22,.8,0,nf,1.1,1.2)
    for i in range(6):a=i*1.05;m.blob((math.cos(a)*.42,math.sin(a)*.42,-.08),.55,tuple(L('#eef2fa')),.5,7,2)
    return m
def palm3(v):
    R.seed(11+v*7);m=G3()
    if v==3:
        for i in range(38):
            a=R.random()*TAU;l=1.0+R.random()*1.7;el_=.35+R.random()*1.0;d=Vector((math.cos(a),math.sin(a),0));n=4;P=[d*l*f_*math.cos(el_)*1.15+Vector((0,0,l*(math.sin(el_)*1.35*f_-.62*f_*f_))) for f_ in[k/n for k in range(n+1)]];g=J(L(['#4e8a2c','#6aa636','#3c7426'][i%3]),.2);w=.11+R.random()*.07;s=Vector((-d.y,d.x,0));b=len(m.p)
            for k,p in enumerate(P):
                q=w*math.sin(math.pi*min(1,k/n*.85+.15))
                for e in(-1,0,1):m.vert(p+s*q*e-Vector((0,0,q*.5*(e==0))),Vector((d.x*.4,d.y*.4,1))+s*e*.5,[x*(.55+.6*k/n) for x in g])
            for k in range(n):
                for j in(0,1):x=b+k*3+j;m.i+=[x,x+1,x+4,x,x+4,x+3]
        for i in range(16):
            a=R.random()*TAU;r=.3+R.random()*1.1;c=Vector((math.cos(a)*r,math.sin(a)*r,(1.0+R.random()*.7)*(1.1-r*.35)));fleur(m,c,.20,L(['#ff4f7a','#ffd23a','#ff7a2e'][i%3]))
        return m
    H=[9.6,8.9,8.2][v];ln=[-1.5,1.2,.5][v];tr=lambda t:Vector((ln*(t*t-.45),.25*math.sin(t*2),H*t));n=22;c=L('#a08663')
    for i in range(n):t=i/n;a=tr(t);b=tr((i+1.02)/n);r=.27-.10*t+(.10*(1-t*9) if t<.11 else 0);m.tube([tuple(a-(b-a)*.05),tuple(b)],lambda u:r*(1.16-.24*u),tuple(c*(.72+.4*R.random())),9)
    top=tr(1);nf=lambda q:Vector(((q.x-top.x)*.35,(q.y-top.y)*.35,1.))
    for i in range(30):
        a=i*2.39996;q=i/30;el_=1.45-2.0*q+R.uniform(-.12,.12);l=(3.5+R.random()*.7)*(.82 if q<.15 else 1);d=Vector((math.cos(a),math.sin(a),0));N=7;P=[top+Vector((0,0,.12))+d*l*(f_*math.cos(el_*.75)*1.02-.10*f_**3)+Vector((0,0,l*(math.sin(el_)*f_*.95-.58*f_*f_*(1.1 if q<.6 else .75)))) for f_ in[k/N for k in range(N+1)]]
        m.frond(P,.88,.62+.2*R.random(),1 if q>.9 else 0,nf,.62,1.18-.25*q)
    for i in range(8):a=i*.785;m.blob((top.x+math.cos(a)*.27,top.y+math.sin(a)*.27,top.z-.18-.12*(i%2)),.17,tuple(L('#7a5230')),1.0,7,4)
    return m
def fleur(m,c,r,col,n=5,up=(0,0,1)):
    c=Vector(c);u=Vector(up).normalized();x=u.orthogonal().normalized();y=u.cross(x)
    for q in range(n):b=q/n*TAU;d=x*math.cos(b)+y*math.sin(b);s=u.cross(d);m.quad([c,c+d*r*.62-s*r*.36+u*r*.22,c+d*r+u*r*.18,c+d*r*.62+s*r*.36+u*r*.22],u+d*.4,[k*1.1 for k in col])
    m.blob(c+u*r*.05,r*.2,tuple(L('#fff0a0')),1,5,2)
def cactus3(v):
    R.seed(11+v*7);m=G3();g=L('#5f8a48')
    def col(P,r,k=16):
        Q=[]
        for i in range(len(P)-1):
            a,b=Vector(P[i]),Vector(P[i+1]);n=max(1,int((b-a).length/.55))
            for q in range(n):Q.append(a+(b-a)*q/n)
        Q.append(Vector(P[-1]));e=(Q[-1]-Q[-2]).normalized();L0=len(Q)
        for q in range(1,5):Q.append(Vector(P[-1])+e*r*math.sin(q/4*1.5))
        N=len(Q);m.tube(Q,lambda u:max(.01,r*(math.cos((u*(N-1)-L0+1)/4*1.5) if u*(N-1)>L0-1 else(.86+.14*min(1,u*6)))),lambda u,j:tuple(g*((.72 if j%2 else 1.35)*(.85+.25*u))),k,False,.20)
        # aiguilles
        for i in range(0,L0,1):
            for j in range(0,k,4):
                a=(j+2*(i%2))/k*TAU;t=(Q[min(N-1,i+1)]-Q[max(0,i-1)]).normalized();up=t.orthogonal().normalized();o=up*math.cos(a)+t.cross(up)*math.sin(a);x=Q[i]+o*r*.97
                for z in(-1,1):d=(o+t*.6*z).normalized();s=t.cross(o)*.012;m.tri(x-s,x+s,x+d*.12,o,L('#f0e4b8'))
        return Q[-1]
    def arm(a,z,o,up,r):
        d=Vector((math.cos(a),math.sin(a)*.6,0)).normalized();P=[(0,0,z)]
        for i in range(5):q=i/4*math.pi/2;P.append(tuple(d*(o-.34+.34*math.sin(q))+Vector((0,0,z+.34-.34*math.cos(q)))))
        P.append(tuple(d*o+Vector((0,0,up))));return col(P,r,12)
    def fl(t,r):[fleur(m,Vector(t)+Vector((math.cos(q*1.26)*r*.6,math.sin(q*1.26)*r*.6,.0)),.15,L(['#ff5a8a','#ff8a3a'][v%2]),5,(math.cos(q*1.26)*.5,math.sin(q*1.26)*.5,1)) for q in range(5)]
    if v<2:
        t=col([(0,0,-.3),(0,0,2.5),(.03,0,[6.2,5.1][v])],.38);fl(t,.3)
        for q in([(0.1,2.5,1.12,4.7,.25),(3.0,2.0,1.02,4.0,.24),(3.3,3.3,1.5,5.0,.20)] if v==0 else[(-.1,2.1,1.0,3.9,.25),(3.2,1.5,1.15,3.4,.24)]):fl(arm(*q),.2)
        m.ao(1.2);return m
    if v==2:
        def go(p,d,l,r,dep):
            q=p+d*l;m.tube([tuple(p),tuple((p+q)/2+Vector((R.uniform(-.05,.05),0,0))),tuple(q)],lambda u:r*(1-.28*u),J(L('#8a6a4a'),.15),7,False,.12)
            if dep==0 or r<.05:
                for i in range(26):
                    x=Vector((R.uniform(-1,1),R.uniform(-1,1),R.uniform(-.4,1.2))).normalized();s=x.orthogonal().normalized()*.045;m.tri(q-s,q+s,q+x*(.46+R.random()*.14),x+Vector((0,0,.6)),J(L('#8a9a58') if x.z>-.1 else L('#a88a54'),.2))
                return
            for k in range(2+(R.random()<.35)):a=R.random()*TAU;go(q,(d*.8+Vector((math.cos(a)*.75,math.sin(a)*.75,.35))).normalized(),l*(.70+R.random()*.14),r*.76,dep-1)
        go(Vector((0,0,-.3)),Vector((.03,0,1)).normalized(),1.95,.27,4);m.ao(.6,.45);return m
    for i in range(150):
        a=R.random()*TAU;e=math.acos(R.random()**.8);l=.8+R.random()*1.0;d=Vector((math.cos(a)*math.sin(e),math.sin(a)*math.sin(e),math.cos(e)*.82));p=d*l;s=d.orthogonal().normalized()*.022;q=p*.5+Vector((0,0,.10));c0=J(L('#a8885a'),.2);b=len(m.p)
        for x,w,k in((Vector((0,0,-.1)),1,.45),(q,.8,.8),(p,.2,1.1)):m.vert(x-s*w,d+Vector((0,0,.6)),c0*k if hasattr(c0,'shape') else[y*k for y in c0]);m.vert(x+s*w,d+Vector((0,0,.6)),[y*k for y in c0])
        m.i+=[b,b+1,b+3,b,b+3,b+2,b+2,b+3,b+5,b+2,b+5,b+4]
        for z in range(3):f_=.5+.5*R.random();x=p*f_+Vector((0,0,.1*(1-f_)));y=(d+Vector((R.uniform(-1,1),R.uniform(-1,1),R.uniform(-.3,1)))).normalized();s2=y.orthogonal().normalized()*.035;m.tri(x-s2,x+s2,x+y*.17,d+Vector((0,0,.6)),J(L('#8d9654') if z else L('#c4b478'),.22))
    return m
def burnt3(v):
    R.seed(11+v*7);m=G3();bk=L('#3a3236');em=(1.6,.45,.06)
    def go(p,d,l,r,dep):
        n=4 if r>.12 else 2 if r>.05 else 1;P=[p];c=d.copy()
        for i in range(n):c=(c+Vector((R.uniform(-.24,.24),R.uniform(-.24,.24),R.uniform(-.08,.16)))).normalized();P.append(P[-1]+c*l/n)
        m.tube([tuple(x) for x in P],lambda u:r*(1-.34*u)*(1+.10*math.sin(u*19)),J(bk,.3),8 if r>.15 else 5 if r>.06 else 3,False,.16 if r>.06 else 0)
        if r>.07 and R.random()<.8:
            a=R.random()*TAU;up=c.orthogonal().normalized();w=c.cross(up);Q=[]
            for i in range(5):f_=i/4;k=min(n-1,int(f_*n*.999));b=P[k]+(P[k+1]-P[k])*(f_*n*.999-k);a+=R.uniform(-.4,.4);Q.append(tuple(b+(up*math.cos(a)+w*math.sin(a))*r*(1-.34*f_)*.95))
            m.tube(Q,lambda u:.030*math.sin(.3+u*2.6),em,3,e=1)
        if dep==0 or r<.022:return
        for k in range(2+(R.random()<.4)):a=R.random()*TAU;go(P[-1] if k<2 else P[max(1,n-1)],(c*.95+Vector((math.cos(a),math.sin(a),.12))*.72).normalized(),l*(.70+R.random()*.13),r*(.64+R.random()*.1),dep-1)
    if v==3:
        go(Vector((0,0,-.2)),Vector((.05,0,1)),1.5,.46,1)
        for i in range(8):a=i*.8;go(Vector((0,0,.1)),Vector((math.cos(a),math.sin(a),.25)).normalized(),.8,.14,2)
    else:
        go(Vector((0,0,-.3)),Vector((.05*(v-1),0,1)).normalized(),[2.8,2.45,2.65][v],[.44,.38,.34][v],[4,5,5][v] if v else 5)
        for i in range(6):a=i*1.05;go(Vector((0,0,.12)),Vector((math.cos(a),math.sin(a),-.05)).normalized(),.75,.17,1)
    m.ao(.9,.4);return m
def chene3(v):
    R.seed(11+v*7);m=G3();bk=L('#5a4632');T=[]
    def houppe(c,r,n,ctr):
        nf=lambda q:(q-ctr)+Vector((0,0,.5))
        for i in range(n):
            u=1-2*(i+.5)/n*.92;a=i*2.39996+R.random();w=math.sqrt(max(0,1-u*u));d=Vector((w*math.cos(a),w*math.sin(a),u));p=c+d*r*.35;t=(d+Vector((R.uniform(-.4,.4),R.uniform(-.4,.4),R.uniform(-.2,.3)))).normalized();l=r*(1.05+R.random()*.4);m.frond([p,p+t*l*.5+Vector((0,0,.06*l)),p+t*l-Vector((0,0,.10*l))],r*.62,.35+.3*R.random(),i%2,nf,.62+.35*(d.z*.5+.5),1.25)
    if v==3:
        for i in range(6):a=i*1.05;q=.6;houppe(Vector((math.cos(a)*q,math.sin(a)*q,.45+.25*R.random())),.72,9,Vector((0,0,.1)))
        return m
    H=[8.4,7.4,6.6][v]
    def go(p,d,l,r,dep):
        q=p+d*l;mid=(p+q)/2+Vector((R.uniform(-.12,.12),R.uniform(-.12,.12),0));m.tube([tuple(p),tuple(mid),tuple(q)],lambda u:r*(1-.34*u),J(bk,.2),8 if dep>1 else 5,False,.14 if dep>1 else 0)
        if dep==0:T.append(q);return
        for k in range(3 if dep>1 else 2):a=R.random()*.8+k*2.09+dep;go(q,(d*.75+Vector((math.cos(a)*.85,math.sin(a)*.85,.30))).normalized(),l*(.62+R.random()*.14),r*.62,dep-1)
    go(Vector((0,0,-.3)),Vector((.05*(v-1),.03,1)).normalized(),H*.34,.44-.04*v,3)
    for i in range(6):a=i*1.05;m.tube([(math.cos(a)*.1,math.sin(a)*.1,.45),(math.cos(a)*.5,math.sin(a)*.5,.10),(math.cos(a)*.95,math.sin(a)*.95,-.15)],lambda u:.20*(1-u)+.03,J(bk,.2),6)
    c=sum(T,Vector((0,0,0)))/len(T)
    for t in T:houppe(t+Vector((0,0,.15)),1.15+.25*R.random(),8,c-Vector((0,0,1)))
    return m
def neon3(v):
    m=palm3(v)
    for i,c in enumerate(m.c):
        if m.u[i]==WU:g=sum(c)/3;m.c[i]=(g*.55,g*.40,g*1.15) if v<3 else(g*.35+c[0]*.9,g*.7,g*1.7+.05)
    if v<3:
        H=[9.6,8.9,8.2][v];ln=[-1.5,1.2,.5][v]
        for k in range(5):t=.10+k*.18;p=Vector((ln*(t*t-.45),.25*math.sin(t*2),H*t));n=12;r=.36-.1*t;P=[tuple(p+Vector((r*math.cos(j/n*TAU),r*math.sin(j/n*TAU),0))) for j in range(n+1)];m.tube(P,.055,(.25,.95,1.1) if k%2 else(1.2,.25,.9),4,e=1)
    return m
# ---------- petites plantes de bord de piste
def touffe(m,n,h,w,cols,sp=.5,c=(0,0),r0=.12):
    for i in range(n):
        a=R.random()*TAU;d=Vector((math.cos(a),math.sin(a),0));l=h*(.6+R.random()*.6);o=Vector((c[0],c[1],-.08))+d*R.random()*r0*2;k=sp*(.4+R.random());s=Vector((-d.y,d.x,0))*w;P=[o,o+d*l*k*.35+Vector((0,0,l*.6)),o+d*l*k+Vector((0,0,l*(1-.25*k)))];g=J(L(cols[i%len(cols)]),.15);b=len(m.p);nn=d*.5+Vector((0,0,1))
        for p,q,z in zip(P[:2],(1,.75),(.5,.9)):m.vert(p-s*q,nn,[x*z for x in g]);m.vert(p+s*q,nn,[x*z for x in g])
        m.vert(P[2],nn,[x*1.2 for x in g]);m.i+=[b,b+1,b+3,b,b+3,b+2,b+2,b+3,b+4]
def herbe(bio,v):
    R.seed(40+v);m=G3();sn=tuple(L('#f2f5fc'))
    if bio=='neige':
        if v==0:   # jeune sapin enneigé
            nf=lambda q:Vector((q.x,q.y,.6));m.tube([(0,0,-.2),(0,0,1.9)],lambda u:.06*(1-u)+.01,tuple(L('#4a3326')),5)
            for i in range(26):t=(i+.5)/26;a=i*2.4;l=.12+.78*t;d=Vector((math.cos(a),math.sin(a),0));z=2.0-1.85*t;m.frond([Vector((0,0,z)),Vector((0,0,z-l*.05))+d*l*.5,Vector((0,0,z-l*.38))+d*l],.10+l*.26,.6,i%2,nf,.65,1.25)
            m.blob((0,0,-.05),.55,sn,.35,9,2)
        elif v==1: # buisson à baies sous la neige
            for i in range(16):a=R.random()*TAU;e=.3+R.random()*1.1;d=Vector((math.cos(a)*math.cos(e),math.sin(a)*math.cos(e),math.sin(e)));l=.6+.5*R.random();m.tube([(0,0,-.1),tuple(d*l*.55+Vector((0,0,.05))),tuple(d*l)],lambda u:.022*(1-u)+.006,tuple(L('#5a3a2c')),3);[m.blob(d*l*q+Vector((R.uniform(-.06,.06),R.uniform(-.06,.06),-.03)),.035,tuple(L('#c21d34')),1,4,1) for q in(.62,.95)];m.blob(d*l+Vector((0,0,.03)),.10,sn,.5,6,2)
            m.blob((0,0,-.05),.5,sn,.4,9,2)
        else:      # congère et herbes gelées
            for i in range(4):a=i*1.7;m.blob((math.cos(a)*.45,math.sin(a)*.35,-.12),.55+.25*R.random(),sn,.55,10,3)
            touffe(m,16,.8,.018,['#c8b48a','#a8946a'],.35,(.1,.1),.2)
    if bio=='lagon':
        if v==0:touffe(m,46,.85,.035,['#5d9a2e','#79b53a','#4a8426'],.6,(0,0),.2)
        elif v==1:
            touffe(m,22,.55,.05,['#3f8a34','#58a53e'],.8,(0,0),.2)
            for i in range(9):a=i*2.4;r=.1+.4*R.random();h=.55+.35*R.random();c=Vector((math.cos(a)*r,math.sin(a)*r,h));m.tube([(c.x*.3,c.y*.3,-.05),tuple(c)],.012,tuple(L('#4a8426')),3);fleur(m,c,.17,L(['#ff3f7a','#ffffff','#ffb02e'][i%3]),5,(c.x,c.y,1))
        else:   # coquillages et étoile de mer
            for i in range(5):b=i*1.2566+.3;d=Vector((math.cos(b),math.sin(b),0));s=Vector((-d.y,d.x,0));o=Vector((.0,0,.09));q=[o,d*.18-s*.13,d*.55+Vector((0,0,.0)),d*.18+s*.13,d*.22+Vector((0,0,.10))];cc=L('#ff7a3c');[m.tri(q[4],q[x],q[y],Vector((0,0,1))+s*k,cc) for x,y,k in((0,1,-.4),(1,2,-.6),(2,3,.6),(3,0,.4))]
            for i,(x,y,r) in enumerate(((.8,.3,.2),(-.6,.6,.16),(-.4,-.8,.24))):
                for j in range(7):a=-1.2+j*.4;b=a+.4;c=L(['#ffe6d8','#ffc4b0'][j%2]);m.tri((x,y,.02),(x+r*math.cos(a),y+r*math.sin(a),.05),(x+r*math.cos(b),y+r*math.sin(b),.05),(0,0,1),c);m.tri((x,y,.02),(x+r*.5*math.cos((a+b)/2),y+r*.5*math.sin((a+b)/2),.11),(x+r*math.cos(b),y+r*math.sin(b),.05),(math.cos(b),math.sin(b),1),c)
            touffe(m,12,.5,.02,['#a8b45a','#8a9a48'],.5,(.3,-.4),.15)
    if bio=='canyon':
        if v==0:touffe(m,48,.95,.02,['#d8b468','#b8924a','#e8cc88'],.55,(0,0),.18)
        elif v==1: # cactus boule fleuris
            for x,y,r in((0,0,.42),(.62,.2,.28),(-.35,.5,.24)):
                n=16;rr=[(-.6,.72),(-.2,.98),(.25,.96),(.62,.72),(.88,.34)];b=len(m.p);g=L('#5a8a4a')
                for z,q in rr:
                    for j in range(n):a=j/n*TAU;k=1 if j%2 else .80;m.vert((x+math.cos(a)*r*q*k,y+math.sin(a)*r*q*k,r*.55+z*r),(math.cos(a),math.sin(a),z),g*(1.45 if j%2 else .75))
                for i in range(4):
                    for j in range(n):p,q=b+i*n+j,b+i*n+(j+1)%n;m.i+=[p,q,q+n,p,q+n,p+n]
                for j in range(1,n,2):
                    for z,q in rr[1:4]:a=j/n*TAU;o=Vector((math.cos(a),math.sin(a),z*.8)).normalized();p=Vector((x+math.cos(a)*r*q,y+math.sin(a)*r*q,r*.55+z*r));s=Vector((-o.y,o.x,0))*.010;m.tri(p-s,p+s,p+o*.09,o,L('#fff0c8'))
                [fleur(m,(x+math.cos(k*2.1)*r*.25,y+math.sin(k*2.1)*r*.25,r*1.45),r*.36,L('#ff4f9a'),6) for k in range(3)]
        else:      # cailloux et herbe
            for i in range(6):a=i*1.1;r=.12+.2*R.random();m.blob((math.cos(a)*.5,math.sin(a)*.45,.0),r,J(L('#b06a42'),.2),.8,6,3)
            touffe(m,16,.6,.018,['#c8a058','#e0c078'],.5,(0,0),.12)
    if bio=='volcan':
        if v==0:   # éclats d'obsidienne
            for i in range(9):
                a=i*2.4;t=Vector((math.cos(a)*.5,math.sin(a)*.5,1.)).normalized();r=.10+.10*R.random();h=.5+.8*R.random();c=Vector((math.cos(a)*.25,math.sin(a)*.25,-.1));u=t.orthogonal().normalized();w=t.cross(u);k=5
                for j in range(k):
                    p,q=[(u*math.cos(x/k*TAU)+w*math.sin(x/k*TAU))*r for x in(j,j+1)];n=p+q;cc=J(L('#3a3444'),.25);m.quad([c+p,c+q,c+q*.8+t*h*.7,c+p*.8+t*h*.7],n,cc);m.tri(c+p*.8+t*h*.7,c+q*.8+t*h*.7,c+t*h,n+t*r,[x*1.5 for x in cc])
        elif v==1: # braises
            for i in range(8):a=i*.9;r=.10+.16*R.random();x,y=math.cos(a)*(.2+.3*R.random()),math.sin(a)*(.2+.3*R.random());m.blob((x,y,.03),r,J(L('#2e282c'),.25),.8,6,3);m.blob((x*.7+.04,y*.7,.0),r*.9,(1.5,.36,.05),.7,6,2,e=1)
        else:      # fleurs de feu
            touffe(m,20,.6,.03,['#3a2c34','#54323a'],.6,(0,0),.14)
            for i in range(7):a=i*2.4;r=.1+.3*R.random();c=Vector((math.cos(a)*r,math.sin(a)*r,.5+.35*R.random()));m.tube([(c.x*.3,c.y*.3,-.05),tuple(c)],.014,tuple(L('#3a2c34')),3);[m.quad([c,c+d*.06-s*.035+Vector((0,0,.05)),c+d*.09+Vector((0,0,.17)),c+d*.06+s*.035+Vector((0,0,.05))],d,(1.6,.5,.08),e=1) for d,s in[(Vector((math.cos(k),math.sin(k),0)),Vector((-math.sin(k),math.cos(k),0))) for k in(0,1.57,3.14,4.71)]]
    if bio=='ruines':
        if v==0:touffe(m,60,1.15,.022,['#7d9a34','#99ac42','#5f8428','#b8b058'],.55,(0,0),.26)
        elif v==1:
            touffe(m,34,.85,.022,['#7d9a34','#5f8428','#99ac42'],.6,(0,0),.24)
            for i in range(10):a=i*2.4;r=.1+.42*R.random();h=.6+.4*R.random();c=Vector((math.cos(a)*r,math.sin(a)*r,h));m.tube([(c.x*.4,c.y*.4,-.05),tuple(c)],.010,tuple(L('#5f8428')),3);fleur(m,c,.11,L(['#e8384a','#ffffff','#ffcf3a','#8f6bff'][i%4]),5,(c.x,c.y,1.2))
        else:
            for i in range(4):a=i*1.7;r=.16+.20*R.random();m.blob((math.cos(a)*.45,math.sin(a)*.4,.02),r,J(L('#8d887c'),.15),.75,7,3)
            touffe(m,40,.95,.022,['#99ac42','#7d9a34','#c4b75e'],.5,(.1,0),.22)
    if bio=='neon':
        if v==0:   # cône de chantier lumineux
            lt=lambda P,c,e=0:m.tube([(0,0,z) for r_,z in P],lambda u:[q for q,_ in P][min(len(P)-1,int(round(u*(len(P)-1))))],c,14,e=e)
            lt([(.30,0),(.24,.25)],tuple(L('#ff5a14')));lt([(.24,.25),(.20,.40)],(1.3,1.3,1.4),1);lt([(.20,.40),(.15,.60)],tuple(L('#ff5a14')));lt([(.15,.60),(.12,.72)],(1.3,1.3,1.4),1);lt([(.12,.72),(.05,.95),(.0,.97)],tuple(L('#ff5a14')));m.quad([(-.4,-.4,.04),(.4,-.4,.04),(.4,.4,.04),(-.4,.4,.04)],(0,0,1),tuple(L('#22242e')))
        elif v==1: # herbe holographique
            touffe(m,30,.95,.03,['#2a1f5c','#1d2f6e','#3a1a5a'],.55,(0,0),.2);b=len(m.e)
            for i in range(16):a=i*2.4;d=Vector((math.cos(a),math.sin(a),0));l=.5+.5*R.random();o=d*.1;m.tri(o-Vector((-d.y,d.x,0))*.018,o+Vector((-d.y,d.x,0))*.018,o+d*l*.5+Vector((0,0,l)),(d.x,d.y,1),(.2,1.0,1.1) if i%2 else(1.1,.25,.95),e=1)
        else:      # borne lumineuse
            m.tube([(0,0,-.2),(0,0,.9)],.11,tuple(L('#2a3050')),10);m.tube([(0,0,.62),(0,0,.76)],.125,(1.2,.25,.95),10,e=1);m.tube([(0,0,.84),(0,0,.98)],lambda u:.125*(1-.7*u),(.2,1.0,1.2),10,True,e=1)
    m.ao(.35,.6);return m
if A[0]=='tex':[tex(n) for n in A[1:]]
if A[0]=='export':
    J_={}
    for n,fn in(('neige',pine3),('lagon',palm3),('canyon',cactus3),('volcan',burnt3),('ruines',chene3),('neon',neon3)):
        for v in range(4):J_[f'{n}{v}']=fn(v).out(f'{n}{v}')
        for v in range(3):J_[f'{n}_h{v}']=herbe(n,v).out(f'{n}_h{v}')
    json.dump(J_,open('flore.json','w'),separators=(',',':'));print(os.path.getsize('flore.json')//1024,'KB')
