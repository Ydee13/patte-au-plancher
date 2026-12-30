# Fabrique tout ce qui est propre à un circuit : décors, arbres, ciel, montagnes.  python3 serie.py <id> [decor|arbre|ciel|mont]
import sys,os,json,base64,math
ARG_=sys.argv[1:];sys.argv=['x'];exec(open('piege.py').read().split("def stalac():")[0])
SRC_=open('cartes2.py').read();exec(SRC_[SRC_.index("ST=["):SRC_.index("def ch_tour():")]);exec('def patte'+SRC_.split('def patte')[1].split('\ndef ')[0])
import numpy as np
from PIL import Image
TAU=6.28318;TX='/home/claude/rallye/tx/';OUTD='/home/claude/rallye/cartes/'
def boite(x,y,z,sx,sy,sz,c,ro=.8,ry=0,bev=.04,m=0,k=0):bx((sx,sy,sz),(x,y,z),K(c,ro,m,k),(0,ry,0),bev)
def cyl(x,y,z,r,h,c,ro=.7,n=16,r2=None,m=0,k=0):r2=r if r2 is None else r2;lat([(0,0),(r*.96,0),(r,h*.02),(r2,h*.98),(r2*.96,h),(0,h)],K(c,ro,m,k),(x,y,z),(0,1,0),n)
def boule(x,y,z,r,c,ro=.5,n=16,sy=1,m=0,k=0):el(x,y,z,r,r*sy,r,K(c,ro,m,k),n=n)
def pv(P,F,c,ro=.8,sm=False,bev=0,k=0):put(P,F,K(c,ro,0,k),sm,bev)
def prisme(P,z0,z1,c,ro=.8,bev=.03,m=0,k=0,sm=False):
    n=len(P);put([(x,y,z) for z in(z0,z1) for x,y in P],[tuple(range(n))[::-1],tuple(range(n,2*n))]+[(i,(i+1)%n,n+(i+1)%n,n+i) for i in range(n)],K(c,ro,m,k),sm,bev)
def toit(x,y,z,sx,h,sz,c,ro=.7,deb=.3):
    a,b=sx/2+deb,sz/2+deb;P=[(x-a,y,z-b),(x+a,y,z-b),(x+a,y,z+b),(x-a,y,z+b),(x,y+h,z-b),(x,y+h,z+b)];e=.12;Q=[(px,py-e,pz) for px,py,pz in P];put(P+Q,[(0,3,5,4),(1,4,5,2),(6,10,11,9),(7,8,11,10),(0,4,10,6),(4,1,7,10),(3,9,11,5),(5,11,8,2),(0,6,9,3),(1,2,8,7)],K(c,ro),False)
def fen(x,y,z,w,h,ax=0,c='#ffd27a',cad='#5a3c22',k=1,ry=None):
    # fenêtre éclairée ; ax 0 = face avant/arrière, 1 = côté
    s=(w,h,.06) if not ax else(.06,h,w);bx(s,(x,y,z),K(c,.4,0,k),bev=.0);t=.09
    for d in(-1,1):
        bx((t,h+t*2,.12) if not ax else(.12,h+t*2,t),(x+(d*(w/2+t/2) if not ax else 0),y,z+(d*(w/2+t/2) if ax else 0)),K(cad,.8),bev=.0);bx((w,t,.12) if not ax else(.12,t,w),(x,y+d*(h/2+t/2),z),K(cad,.8),bev=.0)
    bx((t*.6,h,.10) if not ax else(.10,h,t*.6),(x,y,z),K(cad,.8),bev=.0);bx((w,t*.6,.10) if not ax else(.10,t*.6,w),(x,y,z),K(cad,.8),bev=.0)
# ---------- bruit pour ciel et relief
def vnoise(X,Y,seed):
    r=np.random.RandomState(seed);T_=r.rand(256,256);xi=np.floor(X).astype(int);yi=np.floor(Y).astype(int);fx=X-xi;fy=Y-yi;fx=fx**3*(fx*(fx*6-15)+10);fy=fy**3*(fy*(fy*6-15)+10);g=lambda i,j:T_[(xi+i)%256,(yi+j)%256]
    return (g(0,0)*(1-fx)+g(1,0)*fx)*(1-fy)+(g(0,1)*(1-fx)+g(1,1)*fx)*fy
def fbm(X,Y,o,s):
    q=0;a=.5
    for k in range(o):q=q+a*vnoise(X,Y,s+k);X=X*2.03+11.3;Y=Y*2.03+7.1;a*=.5
    return q
sst=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
mixn=lambda a,b,t:a*(1-t[...,None])+b*t[...,None]
def ciel(nm,h,m,z,sol=None,el0=30,nuage=None,etoiles=0,lune=None,aurore=None,arc=0,planete=None,brume=None,W=3072,H=768,sd=5,extra=None):
    """h,m,z : couleurs horizon, milieu, zénith (linéaires) ; sol : couleur du halo ; nuage=(chaud,froid,seuil,échelle,opacité)"""
    from scipy.ndimage import gaussian_filter
    u=(np.arange(W)+.5)/W;v=1-(np.arange(H)+.5)/H;U,VV=np.meshgrid(u,v);e=VV*np.pi/2;az=(U-.55)*2*np.pi;Dd=np.stack([np.cos(e)*np.sin(az),np.sin(e),np.cos(e)*np.cos(az)],-1);se=math.radians(el0);S=np.array([0,math.sin(se),math.cos(se)]);cs=np.clip((Dd*S).sum(-1),-1,1);A3=np.array
    c=mixn(A3(h,float),A3(m,float),sst(-.05,.36,VV));c=mixn(c,A3(z,float),sst(.22,1,VV));rs=np.random.RandomState(sd)
    if etoiles:
        st=np.zeros((H,W));n=int(5200*etoiles);y=rs.rand(n)**.8;st[((1-y)*(H-1)).astype(int),(rs.rand(n)*W).astype(int)]=rs.rand(n)**5*2.2+.12;st=gaussian_filter(st,.7)*3.6;b=np.zeros((H,W));k=int(90*etoiles);b[(rs.rand(k)*H*.8).astype(int),(rs.rand(k)*W).astype(int)]=1;st+=gaussian_filter(b,1.3)*8;c=c+st[...,None]*A3([.85,.9,1.1])*sst(.06,.4,VV)[...,None]
    if sol is not None:c=c+A3(sol,float)*(np.clip(cs,0,1)**6*.28+np.clip(cs,0,1)**60*.55)[...,None]
    if extra:c=extra(c,U,VV,Dd,cs)
    if aurore:
        X=Dd[...,0]/(Dd[...,1]+.25);Y=Dd[...,2]/(Dd[...,1]+.25)
        for i,co in enumerate(aurore):
            w=fbm(X*.9+i*7+3,Y*.6+i*3+9,4,40+i*9)*2.4;d=np.abs(Y*.55+w-1.5-i*.5+X*.15);ray=.55+.45*fbm(X*9+w*3,Y*.4+i,3,70+i);c=c+A3(co,float)*(np.exp(-(d*3.2)**2)*ray*sst(.08,.3,VV)*sst(1.02,.55,VV))[...,None]*1.5
    if nuage:
        wa,co,seuil,sc,op=nuage;y=np.sin(e)+.10;X=Dd[...,0]/y*sc+40;Y=Dd[...,2]/y*sc+40;wx=fbm(X*.7,Y*.7,3,sd+30)*1.4;d=fbm(X+wx,Y+wx*.7,8,sd);den=sst(seuil,seuil+.20,d);lx,ly=(0,S[2]/max(.2,S[1]+.1));sh=0
        for k in(1,2,4,7):sh=sh+np.clip(fbm(X+wx+lx*.055*k,Y+wx*.7+ly*.055*k,6,sd)-seuil,0,1)*(1.4/k**.4)
        li=np.exp(-sh*3.2);cl=mixn(A3(co,float),A3(wa,float),np.clip(li*1.15+np.clip(cs,0,1)**8*.4,0,1));cl=mixn(cl,A3(h,float)*.95,1-sst(.02,.22,VV));c=mixn(c,cl,den*sst(.015,.12,VV)*op)
    if arc:
        ca=np.clip((Dd*A3([0,-math.sin(math.radians(6)),-1.])).sum(-1),-1,1);an=np.degrees(np.arccos(ca));t=(an-39)/6
        for i,co in enumerate(([.5,.1,.9],[.1,.3,1.],[.1,.9,.4],[1.,.95,.1],[1.,.45,.05],[1.,.08,.08])):c=c+A3(co)*(np.exp(-((t-i/5)*5.2)**2)*arc*sst(.0,.12,VV))[...,None]
    if lune:
        co,ta=lune;mo=sst(1-ta,1-ta*.9,cs);tx=fbm(Dd[...,0]*60+9,Dd[...,1]*60+9,5,4);c=c*(1-mo[...,None])+mo[...,None]*A3(co,float)*(.72+.5*sst(.35,.6,tx))[...,None];c=c+A3(co,float)*(np.clip(cs,0,1)**90*.30+np.clip(cs,0,1)**700*.4)[...,None]*.6
    elif sol is not None:c=c+A3(sol,float)*sst(.9992,.9997,cs)[...,None]*2.4
    for p in(planete or []):
        a_,e_,ra,c1,c2,ring_=p;D0=A3([math.cos(math.radians(e_))*math.sin(math.radians(a_)),math.sin(math.radians(e_)),math.cos(math.radians(e_))*math.cos(math.radians(a_))]);up=np.cross(D0,[0,1,0]);up/=np.linalg.norm(up);vv=np.cross(up,D0);px=(Dd@up)/ra;py=-(Dd@vv)/ra;fr=(Dd@D0)>0;r2=px*px+py*py;ins=fr&(r2<1);zz=np.sqrt(np.clip(1-r2,0,1));lit=np.clip(px*-.55+py*.5+zz*.68,0,1)**.8;ti=px*.35+py;ban=fbm(ti*5+fbm(px*3+9,py*3+4,4,8)*1.4+20,px*.7+5,5,int(abs(a_))+3);pc=mixn(A3(c1,float),A3(c2,float),sst(.32,.62,ban))*(.06+1.05*lit)[...,None];al=(ins*sst(1.,.965,np.sqrt(r2)))
        if ring_:
            rx=px*.94-py*.34;ry=(px*.34+py*.94)/.26;rr=np.sqrt(rx*rx+ry*ry);an=fr&(rr>1.35)&(rr<2.2);beh=(px*.34+py*.94)>0;k=an*(~(beh&ins))*(.35+.5*vnoise(rr*16+3,rr*0+2,3));c=mixn(c,A3(ring_,float),np.where(beh,k,0)*.8)
        c=c*(1-al[...,None])+pc*al[...,None];c=c+A3(c1,float)*(np.exp(-np.clip(np.sqrt(r2)-1,0,9)*7)*fr*(~ins)*.18)[...,None]
        if ring_:c=mixn(c,A3(ring_,float)*(.35+.65*np.clip(lit+.4,0,1))[...,None],np.where(~beh,k,0)*.9)
    if brume is not None:c=mixn(c,A3(brume,float),sst(.16,-.02,VV)*.8)
    c=np.clip(c,0,1);c=c+(np.random.RandomState(1).rand(H,W,1)-.5)/255*1.6;s=np.where(c<=.0031308,c*12.92,1.055*np.clip(c,1e-9,1)**(1/2.4)-.055);Image.fromarray((np.clip(s,0,1)*255).astype('u1')).save(TX+f'sky_{nm}.webp',quality=88,method=6);print('ciel',nm,os.path.getsize(TX+f'sky_{nm}.webp')//1024,'ko')
# ---------- montagnes : reprend le sculpteur de mont.py
def montagnes(nm,cf):
    s=open('mont.py').read();a=s.index('CX,CZ=');b=s.index("CF={'neige'");G_=dict(globals());exec("import numpy as np,math,os,base64\nfrom PIL import Image\n"+s[a:b],G_)
    body=s[s.index("for nm in(sys.argv[1:] or CF):"):s.index("# ---- volcan")].replace("for nm in(sys.argv[1:] or CF):","for nm in [NM_]:")
    G_.update(CF={nm:eval('dict('+cf+')',G_)},NM_=nm,OUT={},json=json);exec(body,G_);p=TX+f'mont_{nm}.webp';im=Image.open(p);im.resize((im.width*3//4,im.height*3//4),3).save(p,quality=84,method=6);return G_['OUT'][nm]
# ---------- arbre : maillage proche + image lointaine tirés du même modèle
def arbre(f,fns,q,tw,th,smp=20):
    flo=[];im={'c':Image.new('RGBA',(tw*4,th)),'n':Image.new('RGBA',(tw*4,th))}
    for v,fn in enumerate(fns):
        FN['_a']=fn;SZ['_a']=1.4;o=export('_a');P=np.frombuffer(base64.b64decode(o['p']),'<i2').reshape(-1,3)*o['s']/32767;Nn=np.frombuffer(base64.b64decode(o['n']),'i1').reshape(-1,3)/127.;Q=np.frombuffer(base64.b64decode(o['q']),'u1').reshape(-1,6);I=np.frombuffer(base64.b64decode(o['i']),'<u2').reshape(-1,3)
        lin_=(Q[:,:3]/255.)**2;c=np.sqrt(np.clip(lin_/1.6,0,1))*255;em=np.where(np.abs(Q[:,5]-100)<30,255,0);C4=np.c_[c,em].round().astype('u1');u=np.tile(np.array([262,32768],'<u2'),(len(P),1));flo.append(dict(s=o['s'],p=o['p'],n=o['n'],c=base64.b64encode(C4.tobytes()).decode(),u=base64.b64encode(u.astype('<u2').tobytes()).decode(),i=o['i']))
        reset();me=bpy.data.meshes.new('t');me.from_pydata([(p[0],-p[2],p[1]) for p in P],[],[tuple(int(x) for x in t) for t in I]);ob=bpy.data.objects.new('t',me);bpy.context.collection.objects.link(ob);nb=np.c_[Nn[:,0],-Nn[:,2],Nn[:,1]];nr=np.c_[nb[:,0]*.5+.5,np.abs(nb[:,2])*.5+.5,-nb[:,1]*.5+.5,np.ones(len(P))]
        lc=np.c_[np.where(em[:,None]>0,np.minimum(1,lin_*1.4),lin_),np.ones(len(P))]
        for a_,d_ in(('col',lc),('nrm',nr)):at=me.attributes.new(a_,'FLOAT_COLOR','POINT');at.data.foreach_set('color',d_.astype('f4').ravel())
        s=bpy.context.scene;s.cycles.samples=smp;s.cycles.use_denoising=False;s.cycles.max_bounces=0;s.world=None;s.render.resolution_x=tw;s.render.resolution_y=th;s.render.film_transparent=True;cd=bpy.data.cameras.new('c');cd.type='ORTHO';cd.ortho_scale=max(q);co=bpy.data.objects.new('c',cd);bpy.context.collection.objects.link(co);co.location=(0,-60,q[1]/2-.2);co.rotation_euler=(math.pi/2,0,0);cd.clip_end=150;s.camera=co
        for md,an in(('c','col'),('n','nrm')):
            mt=bpy.data.materials.new('e'+md);mt.use_nodes=True;t=mt.node_tree;t.nodes.clear();a=t.nodes.new('ShaderNodeAttribute');a.attribute_name=an;e=t.nodes.new('ShaderNodeEmission');ou=t.nodes.new('ShaderNodeOutputMaterial');t.links.new(a.outputs['Color'],e.inputs[0]);t.links.new(e.outputs[0],ou.inputs[0]);me.materials.clear();me.materials.append(mt);s.view_settings.view_transform='Standard' if md=='c' else 'Raw';s.render.filepath=os.path.abspath(f'o/a_{f}{md}{v}.png');bpy.ops.render.render(write_still=True);im[md].paste(Image.open(s.render.filepath),(tw*v,0))
    for md in'cn':im[md].save(TX+f"tree_{f}{'' if md=='c' else '_n'}.webp",quality=84 if md=='c' else 78,method=6)
    print('arbre',f,[len(base64.b64decode(x['i']))//6 for x in flo]);return flo
def faire(id,mods=(),arb=None,herbe=None,ci=None,mo=None):
    """mods : fonctions de décor ; arb=(nom,[4 fonctions],(l,h),tw,th) ; herbe=[3 fonctions]"""
    quoi=ARG_[1:];p=OUTD+id+'.js';old=json.load(open(f'serie_{id}.json')) if os.path.exists(f'serie_{id}.json') else dict(W={},F={},M={})
    if ci and(not quoi or 'ciel' in quoi):ciel(id,**ci)
    if mo and(not quoi or 'mont' in quoi):old['M'][id]=montagnes(id,mo)
    if arb and(not quoi or 'arbre' in quoi):
        for v,o in enumerate(arbre(*arb)):old['F'][arb[0]+str(v)]=o
    if herbe and(not quoi or 'arbre' in quoi):
        for v,fn in enumerate(herbe):
            FN['_a']=fn;SZ['_a']=.5;o=export('_a');Q=np.frombuffer(base64.b64decode(o['q']),'u1').reshape(-1,6);lin_=(Q[:,:3]/255.)**2;c=np.c_[np.sqrt(np.clip(lin_/1.6,0,1))*255,np.where(np.abs(Q[:,5]-100)<30,255,0)].round().astype('u1');u=np.tile(np.array([262,32768],'<u2'),(len(c),1)).astype('<u2');old['F'][f'{id}_h{v}']=dict(s=o['s'],p=o['p'],n=o['n'],c=base64.b64encode(c.tobytes()).decode(),u=base64.b64encode(u.tobytes()).decode(),i=o['i'])
    if mods and(not quoi or 'decor' in quoi or any(f.__name__ in quoi for f in mods)):
        for f in mods:
            if quoi and 'decor' not in quoi and f.__name__ not in quoi:continue
            k=f.__name__;FN[k]=f;SZ[k]=.9;old['W'][k]=export(k)
    json.dump(old,open(f'serie_{id}.json','w'),separators=(',',':'));j=lambda o:json.dumps(o,separators=(',',':'));open(p,'w').write(f"Object.assign(WLD,{j(old['W'])});Object.assign(FLO,{j(old['F'])});Object.assign(MNT,{j(old['M'])});");print('écrit',id,os.path.getsize(p)//1024,'ko')
# ---------- familles d'arbres et de plantes
def a_mort(sd,H,c='#3a2f38',c2=None,feu=None):
    # arbre nu et tordu
    def f():
        R_=random.Random(sd);m=K(c,.9);T=[]
        def go(p,d,l,r,n):
            P=[p];q=Vector(p);d=Vector(d)
            for i in range(3):d=(d+Vector((R_.uniform(-.35,.35),R_.uniform(-.05,.25),R_.uniform(-.35,.35)))).normalized();q=q+d*l/3;P.append(tuple(q))
            tube(P,lambda u:r*(1-.42*u),m,3,False,7 if n>1 else 5)
            if n==0:T.append(q);return
            for k in range(3 if n>1 else 2):a=R_.uniform(0,.9)+k*2.1+n;go(tuple(q),(d*.65+Vector((math.cos(a)*.95,.32,math.sin(a)*.95))).normalized(),l*R_.uniform(.60,.78),r*.56,n-1)
        go((0,-.2,0),(R_.uniform(-.1,.1),1,R_.uniform(-.1,.1)),H*.42,H*.052,3)
        for i in range(5):a=i*1.26+.3;tube([(math.cos(a)*.1,.5,math.sin(a)*.1),(math.cos(a)*H*.07,.12,math.sin(a)*H*.07),(math.cos(a)*H*.13,-.12,math.sin(a)*H*.13)],lambda u:H*.026*(1-u)+.02,m,3,False,6)
        if feu:
            for t in T[::2]:el(t.x,t.y-.25,t.z,.16,.22,.16,K(feu,.4,0,1),n=8)
    return f
def a_boules(sd,H,tr,cols,L_=1.,n=6,tris=520,sq=.8,vox=.16):
    # tronc courbe et feuillage en gros nuages
    def f():
        R_=random.Random(sd);m=K(tr,.85);h=H*.52;b=R_.uniform(-.5,.5);P=[(0,-.2,0),(b*.5,h*.4,.1),(b,h*.78,-.1),(b*.8,h,0)];tube(P,lambda u:H*.052*(1-.5*u),m,5,False,9);C=[]
        for i in range(n):
            a=i/n*TAU+R_.uniform(-.3,.3);q=H*R_.uniform(.20,.30)*L_;y=h+H*R_.uniform(.02,.26);C.append((b*.8+math.cos(a)*q,y,math.sin(a)*q));tube([(b*.8,h*.86,0),(b*.8+math.cos(a)*q*.5,(h+y)/2-.1,math.sin(a)*q*.5),C[-1]],lambda u:H*.024*(1-u*.6),m,3,False,6)
        C.append((b*.8,h+H*.36,0))
        for i in range(5):a=i*1.26+.3;tube([(0,.35,0),(math.cos(a)*H*.075,.05,math.sin(a)*H*.075),(math.cos(a)*H*.12,-.15,math.sin(a)*H*.12)],lambda u:H*.026*(1-u)+.02,m,3,False,6)
        for k,c in enumerate(cols):
            pr=[]
            for i,p in enumerate(C):
                if i%len(cols)!=k:continue
                for j in range(7):r=H*R_.uniform(.085,.15)*L_;d=Vector((R_.gauss(0,1),R_.gauss(0,.6),R_.gauss(0,1))).normalized()*H*.10*L_;pr.append((p[0]+d.x,p[1]+d.y,p[2]+d.z,r,r*sq,r))
            if pr:B(pr,K(c,.85),vox,2,tris)
    return f
def touffe_(sd,cols,h=.5,n=9,w=.05,fl=None):
    def f():
        R_=random.Random(sd)
        for i in range(n):a=R_.uniform(0,TAU);l=h*R_.uniform(.6,1.2);d=R_.uniform(.1,.5)*h;x,z=R_.uniform(-.12,.12),R_.uniform(-.12,.12);s=w*R_.uniform(.7,1.2);X=(math.cos(a+1.57)*s,math.sin(a+1.57)*s);put([(x-X[0],0,z-X[1]),(x+X[0],0,z+X[1]),(x+math.cos(a)*d*.4+X[0]*.7,l*.6,z+math.sin(a)*d*.4+X[1]*.7),(x+math.cos(a)*d*.4-X[0]*.7,l*.6,z+math.sin(a)*d*.4-X[1]*.7),(x+math.cos(a)*d,l,z+math.sin(a)*d)],[(0,1,2,3),(3,2,4)],K(cols[i%len(cols)],.8),False)
        for i in range(3 if fl else 0):a=R_.uniform(0,TAU);x,z=math.cos(a)*.16,math.sin(a)*.16;y=h*R_.uniform(.8,1.2);tube([(x*.4,0,z*.4),(x,y,z)],.012,K(cols[0],.8),1,False,4);el(x,y,z,.075,.05,.075,K(fl[i%len(fl)],.6),n=7)
    return f
if ARG_:exec(open(f'm_{ARG_[0]}.py').read())
