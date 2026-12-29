import sys,os
A=sys.argv[1:];sys.argv=['x'];os.environ.pop('EXP',None)
exec(open('mk.py').read().split("J={'turbo'")[0]);EXP=None
import numpy as np
from mathutils.bvhtree import BVHTree
G=lambda x,y,z:Vector((x,-z,y))            # repère du jeu (y haut, z avant) -> Blender
MATS={}
def M(k):
    if k in MATS:return MATS[k]
    d={'paint':((.85,.33,.01),.0,.22,None,0,1),'dark':((.022,.023,.027),0,.45),'carbon':((.03,.032,.036),.3,.3,None,0,.6),'rubber':((.02,.02,.021),0,.82),'chrome':((.86,.88,.91),1,.10),'steel':((.42,.44,.47),.95,.32),'gun':((.10,.11,.125),.9,.3),'seat':((.05,.05,.055),0,.7),'red':((.6,.01,.01),0,.2,(1,.03,.02),1.5,1),'cloth':((.62,.02,.025),0,.65),'white':((.9,.9,.92),0,.3,None,0,.8),'lamp':((1,.95,.85),0,.1,(1,.9,.7),2),'glow':((.25,.06,.02),0,.8),'glass':((.012,.015,.02),.1,.06,None,0,1),'gold':((.95,.55,.12),1,.22),'yellow':((1,.62,.02),0,.3,None,0,.7)}[k]
    MATS[k]=mat(k,*d);return MATS[k]
def put(vs,fs,m,smooth=True,bev=0,sub=0):
    me=D.meshes.new('p');me.from_pydata([G(*v) for v in vs],[],fs);me.validate();me.update();o=D.objects.new('p',me);bpy.context.collection.objects.link(o)
    bm=bmesh.new();bm.from_mesh(me);bmesh.ops.recalc_face_normals(bm,faces=bm.faces);bm.to_mesh(me);bm.free();return fin(o,M(m),bev,2,smooth,sub)
sg=lambda v:-1 if v<0 else 1
def loft(S,m,e=3,n=28,k=5,ox=0,cap=True):
    """sections [z,hw_bas,hw_haut,y0,y1(,x)] lissées"""
    S=[list(s)+[0]*(6-len(s)) for s in S];R=[]
    for i in range(len(S)-1):
        a,b,c,d=S[max(0,i-1)],S[i],S[i+1],S[min(len(S)-1,i+2)]
        for u in range(k):
            t=u/k;R.append([.5*(2*q+(r-p)*t+(2*p-5*q+4*r-s)*t*t+(3*q-p-3*r+s)*t**3) for p,q,r,s in zip(a,b,c,d)])
    R.append(S[-1]);vs=[];fs=[]
    for z,hb,ht,y0,y1,x in R:
        for j in range(n):
            t=j/n*2*math.pi;c,s=math.cos(t),math.sin(t);sx=sg(c)*abs(c)**(2/e);sy=sg(s)*abs(s)**(2/e);vs.append((ox+x+sx*(hb+(ht-hb)*(sy+1)/2),y0+(y1-y0)*(sy+1)/2,z))
    for i in range(len(R)-1):
        for j in range(n):fs.append((i*n+j,i*n+(j+1)%n,(i+1)*n+(j+1)%n,(i+1)*n+j))
    if cap:fs+=[tuple(range(n))[::-1],tuple((len(R)-1)*n+j for j in range(n))]
    return put(vs,fs,m)
def tube(P,r,m,res=8,cyc=False,v=10):
    P=[G(*p) for p in P];Q=[]
    N=len(P);rng=range(N if cyc else N-1)
    for i in rng:
        a,b,c,d=[P[(i+q)%N] if cyc else P[min(N-1,max(0,i+q))] for q in(-1,0,1,2)]
        for u in range(res):t=u/res;Q.append(.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t**3))
    if not cyc:Q.append(P[-1])
    vs=[];fs=[];up=None
    for i,p in enumerate(Q):
        tn=(Q[(i+1)%len(Q)] if cyc or i<len(Q)-1 else p)-(Q[i-1] if cyc or i else p);tn.normalize()
        if up is None:up=tn.orthogonal().normalized()
        up=(up-tn*up.dot(tn)).normalized();w=tn.cross(up)
        rr=r(i/(len(Q)-1)) if callable(r) else r
        for j in range(v):t=j/v*2*math.pi;q=p+(up*math.cos(t)+w*math.sin(t))*rr;vs.append((q.x,q.z,-q.y))
    for i in range(len(Q) if cyc else len(Q)-1):
        a=i*v;b=((i+1)%len(Q))*v
        for j in range(v):fs.append((a+j,a+(j+1)%v,b+(j+1)%v,b+j))
    if not cyc:fs+=[tuple(range(v))[::-1],tuple((len(Q)-1)*v+j for j in range(v))]
    return put(vs,fs,m)
def lat(pr,m,c,ax,v=28):
    """révolution (r,h) autour de l'axe ax"""
    ax=Vector(ax).normalized();u=ax.orthogonal().normalized();w=ax.cross(u);c=Vector(c);n=len(pr);vs=[];fs=[]
    for i in range(v):
        t=i/v*2*math.pi;d=u*math.cos(t)+w*math.sin(t)
        for r,h in pr:vs.append(tuple(c+d*r+ax*h))
    for i in range(v):
        for j in range(n-1):a=i*n+j;b=((i+1)%v)*n+j;fs.append((a,b,b+1,a+1))
    return put(vs,fs,m)
def bx(s,c,m,r=(0,0,0),bev=.02):
    from mathutils import Euler
    q=Euler(r).to_matrix();vs=[tuple(q@Vector((x*s[0]/2,y*s[1]/2,z*s[2]/2))+Vector(c)) for x in(-1,1) for y in(-1,1) for z in(-1,1)]
    return put(vs,[(0,1,3,2),(4,6,7,5),(0,4,5,1),(2,3,7,6),(0,2,6,4),(1,5,7,3)],m,True,bev)
def tree(*obs):
    dg=bpy.context.evaluated_depsgraph_get();vs=[];fs=[]
    for o in obs:
        e=o.evaluated_get(dg);me=e.to_mesh();b=len(vs);vs+=[o.matrix_world@v.co for v in me.vertices];fs+=[tuple(b+i for i in p.vertices) for p in me.polygons]
    return BVHTree.FromPolygons(vs,fs)
def decal(T,poly,ax,m,off=.004,res=.05,rad=0,frm=6):
    """polygone 2D projeté sur la carrosserie ; ax: 'x' (z,y) ou 'y' (x,z) ou 'z' (x,y), signe = côté"""
    s=1 if ax[0]!='-' else -1;a=ax[-1];bm=bmesh.new();P=[Vector((*p,0)) for p in poly]
    if rad:
        Q=[];n=len(P)
        for i in range(n):
            p,c,q=P[i-1],P[i],P[(i+1)%n];r=min(rad,(p-c).length*.45,(q-c).length*.45);A_=c+(p-c).normalized()*r;B=c+(q-c).normalized()*r
            for k in range(6):t=k/5;Q.append(A_*(1-t)**2+c*2*t*(1-t)+B*t*t)
        P=Q
    f=bm.faces.new([bm.verts.new(p) for p in P]);x0,x1=min(p.x for p in P),max(p.x for p in P);y0,y1=min(p.y for p in P),max(p.y for p in P)
    for ax_,lo,hi in((0,x0,x1),(1,y0,y1)):
        c=lo+res
        while c<hi-1e-3:
            no=Vector((1,0,0)) if ax_==0 else Vector((0,1,0));bmesh.ops.bisect_plane(bm,geom=bm.verts[:]+bm.edges[:]+bm.faces[:],plane_co=no*c,plane_no=no);c+=res
    bmesh.ops.triangulate(bm,faces=bm.faces);bm.verts.index_update();vs=[];ok=[]
    for v in bm.verts:
        p,q=v.co.x,v.co.y;o={'x':(s*frm,q,p),'y':(p,s*frm,q),'z':(p,q,s*frm)}[a];d={'x':(-s,0,0),'y':(0,-s,0),'z':(0,0,-s)}[a]
        h=T.ray_cast(G(*o),G(*d));ok.append(h[0] is not None);l=(h[0]+h[1]*(off if h[1].dot(G(*d))<0 else -off)) if h[0] else Vector((0,0,0));vs.append((l.x,l.z,-l.y))
    fs=[tuple(v.index for v in f.verts) for f in bm.faces if all(ok[v.index] for v in f.verts)];bm.free();return put(vs,fs,m)
def seam(T,pts,ax,r=.006,m='dark'):
    s=1 if ax[0]!='-' else -1;a=ax[-1];Q=[]
    for i in range(len(pts)-1):
        for k in range(7):t=k/7;Q.append((pts[i][0]*(1-t)+pts[i+1][0]*t,pts[i][1]*(1-t)+pts[i+1][1]*t))
    Q.append(pts[-1]);R=[]
    for p,q in Q:
        o={'x':(s*6,q,p),'y':(p,s*6,q),'z':(p,q,s*6)}[a];d={'x':(-s,0,0),'y':(0,-s,0),'z':(0,0,-s)}[a];h=T.ray_cast(G(*o),G(*d))
        if h[0]:R.append((h[0].x,h[0].z,-h[0].y))
    if len(R)>2:tube(R,r,m,1,False,5)
def cut(o,c):
    b=o.modifiers.new('c','BOOLEAN');b.operation='DIFFERENCE';b.object=c;b.solver='EXACT';c.hide_render=True;c['cut']=1
    i=len(o.modifiers)-1;o.modifiers.move(i,0)
def bolt(p,ax,r=.018,m='chrome'):lat([(0,.012),(r*.7,.012),(r,.004),(r,-.01)],m,p,ax,8)
TR=0
def wheel(kart=True):
    # rayon 1, largeur 1, axe x : flancs, crampons, jante, disque
    lat([(.60,.44),(.66,.50),(.78,.53),(.88,.50),(.945,.42),(.955,.25),(.955,-.25),(.945,-.42),(.88,-.50),(.78,-.53),(.66,-.50),(.60,-.44)],'rubber',(0,0,0),(1,0,0),44)
    n=0 if TR==2 else 14 if TR else 22
    for i in range(n):
        for row,(x,w,sk) in enumerate([(-.36,.20,.05),(-.12,.17,-.05),(.12,.17,.05),(.36,.20,-.05)]):
            t=(i+(.5 if row%2 else 0))/n*2*math.pi;h=.205;vs=[]
            for r in(.94,1.0):
                for a_,b_ in((-1,-1),(1,-1),(1,1),(-1,1)):
                    k=.92 if r>.99 else 1;q=t+a_*h/2*.62*k+(b_*sk*.6);vs.append((x+b_*w/2*k,r*math.cos(q),r*math.sin(q)))
            put(vs,[(0,1,2,3),(4,7,6,5),(0,4,5,1),(1,5,6,2),(2,6,7,3),(3,7,4,0)],'rubber',False)
    for r in(.83,.70):
        for s in(-1,1):lat([(r-.012,s*.525),(r,s*.545),(r+.012,s*.525)],'white' if r<.75 else 'rubber',(0,0,0),(1,0,0),44)
    lat([(.62,-.46),(.60,-.40),(.56,-.36),(.56,.30),(.585,.40),(.63,.47),(.645,.44),(.60,.33)],'steel',(0,0,0),(1,0,0),40)
    for s in(-1,1):
        lat([(0,s*.40),(.10,s*.40),(.13,s*.37),(.17,s*.30),(.17,s*.18)],'chrome',(0,0,0),(1,0,0),20)
        for i in range(5):
            t=i/5*2*math.pi;c,sn=math.cos(t),math.sin(t)
            for q in(-.17,.17):
                P=[(s*.30,.13*math.cos(t+q*2.2),.13*math.sin(t+q*2.2)),(s*.36,.36*math.cos(t+q*.95),.36*math.sin(t+q*.95)),(s*.40,.60*math.cos(t+q*.9),.60*math.sin(t+q*.9))];tube(P,lambda u:.052-.012*u,'chrome',1 if TR==2 else 3,False,4 if TR==2 else 6)
            if TR!=2:bolt((s*.36,.105*math.cos(t+.6),.105*math.sin(t+.6)),(s,0,0),.022,'gun')
    lat([(.12,-.05),(.44,-.05),(.44,.05),(.12,.05)],'gun',(0,0,0),(1,0,0),32)
def kart():
    lat_=lat
    # châssis tubulaire et plancher
    for k in(-1,1):tube([(k*.46,.2,-1.45),(k*.50,.17,-.7),(k*.50,.16,.4),(k*.36,.18,1.2),(k*.26,.2,1.55)],.036,'gun')
    bx((.98,.03,2.1),(0,.13,.05),'carbon',bev=.01)
    for z in(-1.3,-.3,.75):tube([(-.5,.17,z),(0,.17,z),(.5,.17,z)],.03,'gun',2)
    # nez et carénage de direction
    nose=loft([[.30,.40,.33,.20,.60],[.55,.42,.34,.18,.66],[.85,.40,.31,.17,.60],[1.2,.33,.24,.17,.47],[1.5,.24,.16,.19,.37],[1.70,.13,.08,.22,.31],[1.76,.04,.03,.25,.28]],'paint',3.2,34,6)
    T=tree(nose);decal(T,[(-.15,.62),(.15,.62),(.11,.98),(-.11,.98)],'y','carbon',.005,.05,.04);
    for i in range(4):bx((.20-.015*i,.012,.022),(0,.655-.038*i,.68+.075*i),'dark',(.45,0,0),.004)
    for k in(-1,1):seam(T,[(k*.26,.36),(k*.25,.8),(k*.18,1.25),(k*.09,1.6)],'y')
    seam(T,[(-.3,1.30),(0,1.33),(.3,1.30)],'y')
    tube([(-.31,.60,.40),(-.24,.74,.46),(0,.80,.50),(.24,.74,.46),(.31,.60,.40)],.022,'dark',6)
    # aileron avant et pare-chocs tubulaire
    loft([[1.38,.86,.84,.125,.17],[1.52,.88,.86,.12,.20],[1.70,.84,.82,.13,.18],[1.80,.74,.72,.14,.165]],'paint',4,40,5)
    for k in(-1,1):loft([[1.22,.018,.012,.10,.32],[1.45,.02,.014,.10,.36],[1.70,.018,.012,.11,.28]],'paint',4,12,4,k*.87)
    tube([(-.62,.24,1.62),(-.58,.27,1.80),(-.3,.29,1.90),(0,.295,1.92),(.3,.29,1.90),(.58,.27,1.80),(.62,.24,1.62)],.03,'chrome')
    tube([(-.34,.16,1.66),(-.3,.42,1.80),(0,.45,1.84),(.3,.42,1.80),(.34,.16,1.66)],.024,'chrome')
    # phares
    for k in(-1,1):
        lat([(0,-.09),(.075,-.08),(.105,-.02),(.11,.035),(.098,.05),(.09,.03)],'chrome',(k*.40,.40,1.33),(k*.12,.05,1),26);lat([(0,.045),(.05,.042),(.088,.025)],'lamp',(k*.40,.40,1.33),(k*.12,.05,1),20);tube([(k*.40,.36,1.30),(k*.33,.30,1.25),(k*.26,.28,1.2)],.02,'gun',4)
    # pontons avec entrées d'air
    for k in(-1,1):
        p=loft([[-.72,.10,.08,.24,.46],[-.60,.19,.15,.18,.57],[-.3,.235,.19,.15,.61],[.05,.235,.19,.145,.60],[.38,.21,.16,.15,.54],[.60,.17,.12,.17,.46],[.66,.15,.10,.19,.42]],'paint',3.4,30,5,k*.62)
        c=loft([[.42,.11,.08,.23,.40],[.9,.13,.10,.22,.42]],'dark',4,20,2,k*.62);cut(p,c)
        for i in range(4):bx((.22,.008,.02),(k*.62,.25+.042*i,.56),'gun',bev=0)
        T=tree(p)
        for i in range(4):
            z=-.42+.10*i;decal(T,[(z,.33),(z+.055,.33),(z+.10,.47),(z+.045,.47)],'x' if k>0 else '-x','dark',.003,.04,.012)
        seam(T,[(-.62,.27),(-.2,.235),(.3,.24),(.58,.27)],'x' if k>0 else '-x')
        for z in(-.5,-.02,.34):
            h=T.ray_cast(G(k*.62,3,z),G(0,-1,0))
            if h[0]:bolt((h[0].x,h[0].z,-h[0].y),(0,1,0),.02)
        # garde-boue arrière et avant
        for (cx,cy,cz,R,w,a0,a1) in((.86,.38,-.98,.475,.23,12,158),(.80,.31,1.0,.375,.17,28,150)):
            vs=[];fs=[];n=22;q=9
            for lay in(0,1):
                for i in range(n+1):
                    a=math.radians(a0+(a1-a0)*i/n);ed=min(1,min(i,n-i)/3);
                    for j in range(q):
                        u=j/(q-1)*2-1;r=R+.045*(1-abs(u)**3)*(.6+.4*ed)-(.028 if lay else 0);vs.append((k*(cx+u*w*(.82+.18*ed)),cy+r*math.sin(a),cz+r*math.cos(a)))
            b=(n+1)*q
            for i in range(n):
                for j in range(q-1):a=i*q+j;fs+=[(a,a+1,a+q+1,a+q),(b+a,b+a+q,b+a+q+1,b+a+1)]
            for i in range(n):
                for j in(0,q-1):a=i*q+j;fs.append((a,a+q,b+a+q,b+a))
            for i in(0,n):
                for j in range(q-1):a=i*q+j;fs.append((a,b+a,b+a+1,a+1))
            put(vs,fs,'paint');tube([(k*(cx-.2),cy+R*.7,cz+R*.55),(k*(cx-.42),cy+.05,cz+.1)],.018,'gun',2)
        # suspension avant : triangles + ressort
        for z in(.86,1.14):tube([(k*.30,.24,z),(k*.66,.29,1.0)],.018,'chrome',1);tube([(k*.30,.38,z),(k*.66,.36,1.0)],.015,'chrome',1)
        tube([(k*.30,.52,.98),(k*.60,.31,1.0)],.022,'steel',1);tube([(k*(.33+.0033*i)+0*math.cos(i),.505-.0022*i+.045*math.sin(i*.9)*.72,.98+.045*math.cos(i*.9)) for i in range(64)],.009,'red' if 0 else 'yellow',1,False,5)
        tube([(k*.34,.30,-.98),(k*.64,.38,-.98)],.035,'steel',1)
    tube([(-.66,.38,-.98),(.66,.38,-.98)],.03,'steel',1)
    # moteur : bloc à ailettes, filtre, carénage
    for i in range(7):bx((.40,.022,.34),(0,.40+.045*i,-1.08),'steel',bev=.008)
    bx((.34,.34,.28),(0,.53,-1.08),'gun',bev=.03)
    for k in(-1,1):lat([(0,.09),(.05,.09),(.085,.07),(.09,.0),(.085,-.07)],'gold',(k*.23,.52,-1.06),(k,0,0),20)
    cv=loft([[-1.44,.27,.20,.60,.82],[-1.34,.33,.25,.56,.90],[-1.12,.36,.27,.54,.97],[-.88,.35,.25,.54,.98],[-.70,.30,.20,.56,.92],[-.64,.24,.15,.60,.85]],'paint',3,34,5);T=tree(cv)
    for i in range(4):decal(T,[(-.13,-1.30+.10*i),(.13,-1.30+.10*i),(.115,-1.25+.10*i),(-.115,-1.25+.10*i)],'y','dark',.004,.04,.015)
    for k in(-1,1):seam(T,[(k*.18,-1.4),(k*.19,-1.1),(k*.16,-.74)],'y')
    bx((.52,.33,.035),(0,.62,-1.452),'gun',(.12,0,0),.02)
    for x in(-.235,.235):
        for y in(.49,.75):bolt((x,y,-1.49+(y-.62)*.1),(0,.1,-1),.014)
    # échappements
    for k in(-1,1):
        tube([(k*.17,.50,-1.18),(k*.30,.46,-1.28),(k*.34,.50,-1.42),(k*.29,.62,-1.52),(k*.27,.74,-1.66),(k*.27,.84,-1.82)],lambda u:.052+.02*u,'chrome',6,False,16)
        d=Vector((0,.87,-.9)).normalized();c=(k*.27,.83,-1.81);lat([(.075,-.03),(.10,.0),(.128,.075),(.137,.085),(.128,.09),(.105,.06),(.085,0)],'chrome',c,(0,.55,-.84),28);lat([(0,.02),(.09,.02)],'glow',c,(0,.55,-.84),20)
    # pare-chocs arrière et feux
    tube([(-.60,.26,-1.30),(-.72,.29,-1.56),(-.60,.31,-1.70),(-.2,.32,-1.75),(.2,.32,-1.75),(.60,.31,-1.70),(.72,.29,-1.56),(.60,.26,-1.30)],.042,'gun',8,False,14)
    tube([(-.50,.44,-1.42),(-.52,.47,-1.62),(-.2,.48,-1.68),(.2,.48,-1.68),(.52,.47,-1.62),(.50,.44,-1.42)],.026,'chrome',8)
    for k in(-1,1):
        tube([(k*.36,.31,-1.72),(k*.36,.48,-1.66)],.022,'chrome',1);bx((.25,.10,.05),(k*.52,.395,-1.70),'dark',(0,k*.12,0),.02);bx((.21,.062,.03),(k*.52,.395,-1.725),'red',(0,k*.12,0),.012)
    # baquet
    vs=[];fs=[];n=20;q=17
    def seat(off):
        r=[]
        for i in range(n+1):
            t=i/n;ang=min(1,t/.42);
            if t<.42:y=.25+.02*(1-ang)-.0;z=.18-.62*ang;w=.29+.02*ang
            else:h=(t-.42)/.58;y=.25+.86*h;z=-.44-.20*h;w=.31+.03*math.sin(h*math.pi)-.10*max(0,h-.72)/.28
            for j in range(q):
                u=j/(q-1)*2-1;b=.20*abs(u)**2.6;ny,nz=((1,0) if t<.36 else (0,1) if t>.5 else (.7,.7));ed=.035*max(0,abs(u)-.8)/.2
                r.append((u*w,y+ny*(b)-off*ny-0,z+nz*(b)-off*nz))
        return r
    A_=seat(0);B=seat(.045);vs=A_+B;b=(n+1)*q
    for i in range(n):
        for j in range(q-1):a=i*q+j;fs+=[(a,a+1,a+q+1,a+q),(b+a,b+a+q,b+a+q+1,b+a+1)]
        for j in(0,q-1):a=i*q+j;fs.append((a,a+q,b+a+q,b+a))
    for i in(0,n):
        for j in range(q-1):a=i*q+j;fs.append((a,b+a,b+a+1,a+1))
    put(vs,fs,'seat')
    e=[A_[i*q] for i in range(0,n+1)]+[A_[n*q+j] for j in range(2,q-1,2)]+[A_[i*q+q-1] for i in range(n,-1,-1)];tube(e,.024,'cloth',1,False,8)
    for k in(-1,1):tube([(k*.13,1.02,-.60),(k*.13,1.05,-.52),(k*.12,.86,-.40),(k*.10,.62,-.36)],.022,'cloth',4,False,6)
    # volant
    c=Vector((0,.88,.40));nx=Vector((0,.73,-.68)).normalized();ux=Vector((1,0,0));uy=nx.cross(ux)
    tube([tuple(c+ux*.205*math.cos(i/18*2*math.pi)+uy*.205*math.sin(i/18*2*math.pi)*(.9)) for i in range(18)],.03,'seat',2,True,10)
    for a in(0,math.pi,-math.pi/2):tube([tuple(c-nx*.02),tuple(c+(ux*math.cos(a)+uy*math.sin(a))*.19)],.018,'steel',1,False,6)
    lat([(0,.02),(.05,.02),(.06,0),(.06,-.04)],'gold',tuple(c),tuple(nx),18);tube([tuple(c),(0,.62,.62)],.022,'steel',1)
    # rétroviseurs
    for k in(-1,1):tube([(k*.30,.62,.50),(k*.42,.78,.50)],.012,'gun',1,False,6);loft([[.44,.05,.05,.74,.84],[.50,.085,.08,.73,.86],[.56,.04,.04,.76,.83]],'paint',3,14,3,k*.46);bx((.13,.085,.01),(k*.46,.795,.445),'chrome',bev=.004)
def rally():
    b=loft([[-2.04,.76,.72,.42,.92],[-1.96,.84,.78,.34,1.00],[-1.70,.87,.80,.30,1.05],[-1.0,.88,.81,.29,1.06],[0,.88,.82,.29,1.05],[.9,.88,.82,.29,1.01],[1.5,.86,.77,.31,.93],[1.9,.80,.70,.36,.83],[2.08,.68,.60,.42,.74],[2.13,.5,.45,.48,.68]],'paint',6.5,52,6)
    for z in(-1.28,1.30):cut(b,lat([(0,-1.2),(.435,-1.2),(.435,1.2),(0,1.2)],'dark',(0,.36,z),(1,0,0),40))
    c=loft([[-1.93,.70,.62,.95,1.02],[-1.80,.74,.64,.95,1.14],[-1.55,.77,.63,.95,1.36],[-1.30,.78,.62,.95,1.50],[-.9,.785,.61,.95,1.56],[-.3,.785,.61,.95,1.575],[.12,.785,.62,.95,1.55],[.42,.78,.64,.95,1.43],[.75,.76,.67,.95,1.22],[1.02,.72,.66,.93,1.03]],'paint',7,52,6);T=tree(b,c)
    for k,ax in((1,'x'),(-1,'-x')):
        fr=[(-1.52,1.12),(-1.18,1.45),(.17,1.485),(.72,1.12)];decal(T,fr,ax,'dark',.004,.06,.05);decal(T,[(-1.44,1.135),(-1.15,1.425),(-.42,1.45),(-.42,1.135)],ax,'glass',.008,.06,.03);decal(T,[(-.35,1.135),(-.35,1.452),(.14,1.46),(.62,1.135)],ax,'glass',.008,.06,.03)
        seam(T,[(-.39,1.12),(-.42,.7),(-.40,.36),(.72,.36),(.80,.75),(.74,1.10)],ax,.005);seam(T,[(-1.95,.62),(-1.72,.62)],ax,.005);seam(T,[(1.74,.6),(1.95,.6)],ax,.005)
        bx((.03,.035,.17),(k*.905,.93,-.24),'chrome',bev=.012)
        loft([[-.88,.05,.045,.26,.36],[0,.055,.05,.25,.37],[.88,.05,.045,.26,.36]],'carbon',4,14,4,k*.885)
        for z in(-1.28,1.30):
            vs=[];fs=[];n=26;q=7
            for i in range(n+1):
                a=math.radians(-8+196*i/n)
                for j in range(q):u=j/(q-1);r=.435+.115*u;vs.append((k*(.845+.115*math.sin(math.pi*min(1,(1-u)*.62+.0))*1.0),.36+r*math.sin(a),z+r*math.cos(a)))
            for i in range(n):
                for j in range(q-1):a=i*q+j;fs.append((a,a+1,a+q+1,a+q))
            put(vs,fs,'paint');lat([(0,0),(.43,0),(.435,.05)],'dark',(k*.52,.36,z),(k,0,0),28)
        loft([[.40,.04,.035,1.06,1.14],[.47,.10,.09,1.04,1.19],[.58,.06,.05,1.07,1.16]],'paint',3,16,4,k*.96);bx((.17,.11,.01),(k*.96,1.115,.435),'chrome',bev=.004);tube([(k*.80,1.05,.52),(k*.90,1.09,.50)],.018,'dark',1)
        bx((.03,.36,.34),(k*.74,.30,-1.74),'cloth',(.05,0,0),.008)
        # feux
        decal(tree(b),[(k*.40,.76),(k*.80,.74),(k*.79,.93),(k*.42,.93)],'-z','dark',.006,.05,.03);decal(tree(b),[(k*.43,.785),(k*.60,.78),(k*.60,.905),(k*.45,.905)],'-z','red',.014,.05,.02);decal(tree(b),[(k*.62,.78),(k*.775,.77),(k*.765,.905),(k*.62,.905)],'-z','red',.014,.05,.02)
        lat([(0,-.03),(.11,-.02),(.125,.03),(.115,.045)],'chrome',(k*.50,.66,2.04),(k*.1,.08,1),24);lat([(0,.05),(.07,.045),(.112,.02)],'lamp',(k*.50,.66,2.04),(k*.1,.08,1),20)
        lat([(0,-.09),(.07,-.08),(.095,0),(.10,.04),(.09,.05)],'chrome',(k*.17,.86,2.0),(0,.05,1),24);lat([(0,.05),(.05,.045),(.088,.03)],'lamp',(k*.17,.86,2.0),(0,.05,1),20)
    decal(T,[(-.58,1.09),(-.50,1.455),(.50,1.455),(.58,1.09)],'-z','dark',.004,.06,.05);decal(T,[(-.545,1.115),(-.475,1.435),(.475,1.435),(.545,1.115)],'-z','glass',.009,.06,.04)
    decal(T,[(-.62,1.07),(-.53,1.475),(.53,1.475),(.62,1.07)],'z','dark',.004,.06,.05);decal(T,[(-.585,1.09),(-.505,1.45),(.505,1.45),(.585,1.09)],'z','glass',.009,.06,.04)
    seam(T,[(-.62,1.05),(-.60,1.5),(-.35,1.86),(0,1.9),(.35,1.86),(.60,1.5),(.62,1.05)],'y',.005);seam(T,[(-.74,.70),(-.72,1.0)],'-z',.005);seam(T,[(.74,.70),(.72,1.0)],'-z',.005);seam(T,[(-.70,.70),(.70,.70)],'-z',.005)
    decal(tree(b),[(-.34,.55),(.34,.55),(.36,.72),(-.36,.72)],'z','dark',.006,.05,.03)
    for i in range(4):bx((.66,.012,.02),(0,.575+.04*i,2.125-.012*i),'gun',bev=.004)
    loft([[1.92,.80,.78,.24,.42],[2.10,.78,.76,.23,.44],[2.22,.60,.58,.26,.40]],'carbon',5,34,4);loft([[-2.20,.72,.70,.24,.46],[-2.10,.84,.82,.22,.52],[-1.92,.86,.84,.24,.50]],'carbon',5,34,4)
    for i in range(5):bx((.02,.13,.24),(-.36+.18*i,.23,-2.08),'gun',bev=.004)
    for x in(.42,.58):lat([(.045,-.15),(.06,0),(.075,.10),(.082,.105),(.07,.08),(.055,0)],'chrome',(x,.31,-2.12),(0,0,-1),20);lat([(0,.01),(.056,.01)],'glow',(x,.31,-2.12),(0,0,-1),14)
    # aileron, prise d'air, antenne, plaque
    loft([[-2.10,.86,.86,1.735,1.765],[-1.98,.88,.88,1.70,1.76],[-1.80,.88,.88,1.67,1.715],[-1.72,.87,.87,1.665,1.685]],'paint',4,40,4)
    for k in(-1,1):loft([[-2.14,.015,.012,1.60,1.84],[-1.92,.02,.015,1.57,1.82],[-1.70,.014,.01,1.60,1.75]],'carbon',5,10,4,k*.885);loft([[-1.98,.022,.022,1.00,1.72],[-1.86,.024,.024,1.03,1.72]],'carbon',4,10,2,k*.48)
    loft([[-.42,.10,.07,1.55,1.60],[-.25,.20,.16,1.55,1.68],[-.05,.22,.18,1.55,1.70],[.04,.21,.17,1.56,1.68]],'carbon',4,22,4);bx((.30,.07,.02),(0,1.625,.045),'dark',bev=.004)
    tube([(.30,1.56,-1.0),(.34,1.95,-1.28)],.007,'dark',1,False,5);tube([(-.28,1.15,-1.93),(.22,1.23,-1.86)],.009,'dark',2,False,5);bx((.58,.36,.02),(0,.83,-2.055),'gun',(.06,0,0),.01)
def export(nm,f,lod=None):
    global MATS,TR
    TR=(2 if lod<.1 else 1) if nm=='wheel' and lod is not None and lod<.3 else 0;reset();MATS={};f();dg=bpy.context.evaluated_depsgraph_get();vs=[];ns=[];ms=[];tr=[]
    obs=[o for o in bpy.context.scene.objects if o.type=='MESH' and not o.get('cut')]
    if lod:
        for o in obs:
            if len(o.data.polygons)>60:d=o.modifiers.new('d','DECIMATE');d.ratio=lod
        dg=bpy.context.evaluated_depsgraph_get()
    B=tree(*obs);out={};rng=random.Random(1);dirs=[]
    for i in range(40):
        z=1-(i+.5)/40;a=i*2.39996;r=math.sqrt(1-z*z);dirs.append(Vector((r*math.cos(a),r*math.sin(a),z)))
    cache={}
    def ao(p,n):
        k=(round(p.x,3),round(p.y,3),round(p.z,3),round(n.x,1),round(n.y,1),round(n.z,1))
        if k in cache:return cache[k]
        q=n.to_track_quat('Z','Y');h=w=0
        for d in dirs:
            D_=q@d;w+=d.z;t=B.ray_cast(p+n*.006,D_,.55)
            if t[0] is None and not(nm!='wheel' and D_.z<-.05 and False):h+=d.z
            elif t[0] is not None:h+=d.z*min(1,t[3]/.55)**1.0*.8
        g=.72+.28*max(0,min(1,(n.z+1)*.75)) if nm!='wheel' else 1;cache[k]=(h/w)**1.15*g;return cache[k]
    for o in obs:
        e=o.evaluated_get(dg);me=e.to_mesh();me.calc_loop_triangles();cn=me.corner_normals;m=o.data.materials[0];k=m.name;P=out.setdefault(k,dict(ix=[],v={},p=[],n=[],a=[]))
        for t in me.loop_triangles:
            for li in t.loops:
                p=o.matrix_world@me.vertices[me.loops[li].vertex_index].co;n=Vector(cn[li].vector)
                if n.length<.1:n=Vector((0,0,1))
                n.normalize();K=(round(p.x,3),round(p.y,3),round(p.z,3),round(n.x,1),round(n.y,1),round(n.z,1));i=P['v'].get(K)
                if i is None:i=P['v'][K]=len(P['p'])//3;P['p']+=[p.x,p.z,-p.y];P['n']+=[n.x,n.z,-n.y];P['a'].append(ao(p,n))
                P['ix'].append(i)
    import base64
    E_=lambda a,t:base64.b64encode(np.array(a,t).tobytes()).decode();R={}
    for k,P in out.items():
        g=list(MATS[k]['g']);R[k]=dict(m=[round(float(x),3) for x in g[:5]],p=E_(np.round(np.array(P['p'])*12000),'<i2'),n=E_(np.clip(np.round(np.array(P['n'])*127),-127,127),'i1'),a=E_(np.clip(np.array(P['a'])*255,0,255),'u1'),i=E_(P['ix'],'<u4' if len(P['p'])//3>65535 else '<u2'))
    print(nm,lod,'tris',sum(len(P['ix'])//3 for P in out.values()),'verts',sum(len(P['p'])//3 for P in out.values()));return R
def shot(fn,f,loc,sc,tg):
    global MATS
    reset();MATS={};f();s=bpy.context.scene
    area((-4,-5,6),3.5,700);area((5,-1,4),3,350,(.8,.9,1));area((0,5,4),3.5,420);cam(loc,sc,tg);s.cycles.samples=int(os.environ.get('SM','16'));s.render.resolution_x=640;s.render.resolution_y=480;s.render.filepath=os.path.abspath(fn);bpy.ops.render.render(write_still=True)
if A[0]=='shot':
    F={'kart':kart,'rally':rally,'wheel':wheel}[A[1]];loc={'f':(-4,-5,3),'b':(3.2,5.5,3),'s':(-6,0,.8)}[A[2]];shot(f'o/{A[1]}_{A[2]}.png',F,loc,4.4 if A[1]!='wheel' else 2.8,(0,0,.65 if A[1]!='wheel' else 0))
else:
    R=dict(kart=export('kart',kart,.5),kartL=export('kart',kart,.13),rally=export('rally',rally,.55),rallyL=export('rally',rally,.16),wheel=export('wheel',wheel,.42),wheelL=export('wheel',wheel,.14),wheelF=export('wheel',wheel,.09),kartF=export('kart',kart,.05),rallyF=export('rally',rally,.06));json.dump(R,open('cars.json','w'),separators=(',',':'));print(os.path.getsize('cars.json')//1024,'KB')
