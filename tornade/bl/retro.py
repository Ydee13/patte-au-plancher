import bpy,bmesh,math,sys,os
VAR=os.environ.get('VAR','')
from mathutils import Vector,Matrix
S2=(1,-1);pi=math.pi
bpy.ops.wm.read_factory_settings(use_empty=True);sc=bpy.context.scene;col=sc.collection
def mat(n,c,r=.6,m=0,rust=0,rc=None,em=None,ech=1):
    """peinture passée + rouille aux arêtes et par plaques + poussière"""
    M=bpy.data.materials.new(n);M.use_nodes=True;N=M.node_tree.nodes;L=M.node_tree.links;N.clear();o=N.new('ShaderNodeOutputMaterial');e=N.new('ShaderNodeEmission');M['r']=r;M['m']=m
    tc=N.new('ShaderNodeTexCoord');ge=N.new('ShaderNodeNewGeometry')
    def noise(sc_,d=8,ro=.62):
        t=N.new('ShaderNodeTexNoise');t.inputs['Scale'].default_value=sc_*ech;t.inputs['Detail'].default_value=d;t.inputs['Roughness'].default_value=ro;L.new(ge.outputs['Position'],t.inputs['Vector']);return t.outputs['Fac']
    def ma(op,a,b,c_=None):
        q=N.new('ShaderNodeMath');q.operation=op;q.use_clamp=op!='SUBTRACT'
        for i,v in enumerate((a,b)):
            if isinstance(v,(int,float)):q.inputs[i].default_value=v
            else:L.new(v,q.inputs[i])
        return q.outputs[0]
    def ramp(v,a,b):
        q=N.new('ShaderNodeMapRange');q.interpolation_type='SMOOTHSTEP';L.new(v,q.inputs[0]);q.inputs[1].default_value=a;q.inputs[2].default_value=b;return q.outputs[0]
    def mix(f,a,b):
        q=N.new('ShaderNodeMix');q.data_type='RGBA';L.new(f,q.inputs[0]) if not isinstance(f,(int,float)) else setattr(q.inputs[0],'default_value',f)
        for i,v in((6,a),(7,b)):
            if isinstance(v,tuple):q.inputs[i].default_value=(*v,1)
            else:L.new(v,q.inputs[i])
        return q.outputs[2]
    bev=N.new('ShaderNodeBevel');bev.inputs['Radius'].default_value=.018;bev.samples=8;dp=N.new('ShaderNodeVectorMath');dp.operation='DOT_PRODUCT';L.new(bev.outputs[0],dp.inputs[0]);L.new(ge.outputs['Normal'],dp.inputs[1]);bord=ramp(dp.outputs['Value'],.995,.90)
    ao=N.new('ShaderNodeAmbientOcclusion');ao.inputs['Distance'].default_value=.22;ao.samples=16;A=ao.outputs['AO']
    n1=noise(2.1);n2=noise(9);n3=noise(34,4);sx=N.new('ShaderNodeSeparateXYZ');L.new(ge.outputs['Position'],sx.inputs[0]);bas=ramp(sx.outputs['Z'],.95,.30)
    k=mix(ramp(n2,.35,.7),c,tuple(v*.72 for v in c));k=mix(ma('MULTIPLY',ramp(n1,.42,.66),.45),k,tuple(min(1,v*1.25+.05) for v in c))
    if rust:
        v=ma('ADD',ma('MULTIPLY',n1,.62),ma('MULTIPLY',n2,.38));v=ma('ADD',v,ma('MULTIPLY',bas,.10*rust));v=ma('ADD',v,ma('MULTIPLY',bord,.17*rust));v=ma('ADD',v,ma('MULTIPLY',ma('SUBTRACT',1,A),.10));f=ramp(v,.63-.05*rust,.70-.05*rust)
        ro=mix(ramp(n3,.35,.68),(.135,.052,.022),(.40,.175,.065));ro=mix(ramp(n2,.5,.75),ro,(.075,.035,.022));k=mix(f,k,ro);ha=ramp(v,.575-.05*rust,.66-.05*rust);k=mix(ma('MULTIPLY',ma('SUBTRACT',ha,f),.5),k,(.24,.13,.06));M['rust']=1
    dust=ma('MULTIPLY',ma('ADD',ma('MULTIPLY',bas,.62),.10),ramp(n2,.25,.75));k=mix(dust,k,(.40,.285,.18));k=mix(ma('MULTIPLY',ma('SUBTRACT',1,A),.9),k,(.018,.012,.009))
    rg=N.new('ShaderNodeCombineColor');rr=ma('ADD',r,ma('MULTIPLY',dust,.5))
    if rust:rr=ma('ADD',rr,ma('MULTIPLY',f,.5))
    mm=ma('MULTIPLY',ma('SUBTRACT',1,dust),m);L.new(A,rg.inputs[0]);L.new(rr,rg.inputs[1]);L.new(mm,rg.inputs[2]) if m else None
    M['c']=k.node.name;M['g']=rg.name;L.new(k,e.inputs[0]);L.new(e.outputs[0],o.inputs[0]);return M
P=mat('paint',(.075,.125,.075),.42,0,1.0);PR=mat('paintrouille',(.085,.13,.08),.5,0,1.9);DK=mat('dark',(.022,.02,.018),.8,0);CH=mat('chrome',(.42,.40,.37),.35,.9,1.35);RB=mat('rubber',(.028,.026,.024),.92,0,ech=2);RM=mat('rim',(.30,.27,.20),.5,.2,1.5);WD=mat('wood',(.25,.175,.11),.85,0);PL=mat('plate',(.72,.62,.38),.6,0,.7);BK=mat('black',(.012,.012,.012),.7);HY=mat('hay',(.55,.38,.15),.95)
GL=bpy.data.materials.new('verre');LP=bpy.data.materials.new('phare');FR=bpy.data.materials.new('feu')
OB=[]
def fin(me,m,sm=True,mods=(),nom=None,bev=0,sub=0):
    ob=bpy.data.objects.new(nom or 'o',me);col.objects.link(ob);me.materials.append(m)
    for p in me.polygons:p.use_smooth=sm
    if bev:b=ob.modifiers.new('b','BEVEL');b.width=bev;b.segments=2;b.limit_method='ANGLE';b.angle_limit=.6
    if sub:b=ob.modifiers.new('s','SUBSURF');b.levels=sub;b.render_levels=sub
    OB.append(ob);return ob
def msh(v,f):
    me=bpy.data.meshes.new('m');me.from_pydata(v,[],f);bm=bmesh.new();bm.from_mesh(me);bmesh.ops.recalc_face_normals(bm,faces=bm.faces);bm.to_mesh(me);bm.free();return me
def bx(s,p,m=DK,rot=(0,0,0),bev=.008):
    R=Matrix.Translation(p)@(Matrix.Rotation(rot[2],4,'Z')@Matrix.Rotation(rot[1],4,'Y')@Matrix.Rotation(rot[0],4,'X'));v=[tuple(R@Vector((x*s[0]/2,y*s[1]/2,z*s[2]/2))) for x in(-1,1) for y in(-1,1) for z in(-1,1)]
    return fin(msh(v,[(0,1,3,2),(4,6,7,5),(0,4,5,1),(2,3,7,6),(0,2,6,4),(1,5,7,3)]),m,False,bev=bev)
def loft(S,m,n=36,e=3,cap=True,ox=0,**k):
    """sections le long de y : (y,demi-largeur bas,demi-largeur haut,z0,z1[,e])"""
    v=[];f=[]
    for s in S:
        y,wb,wt,z0,z1=s[:5];ee=s[5] if len(s)>5 else e
        for i in range(n):
            a=2*pi*(i+.5)/n;c,q=math.cos(a),math.sin(a);X=math.copysign(abs(c)**(2/ee),c);Z=math.copysign(abs(q)**(2/ee),q);t=(Z+1)/2;v.append((ox+X*(wb+(wt-wb)*t),y,z0+(z1-z0)*t))
    for j in range(len(S)-1):
        for i in range(n):a=j*n+i;b=j*n+(i+1)%n;f.append((a,b,b+n,a+n))
    if cap:f+=[tuple(range(n))[::-1],tuple(range((len(S)-1)*n,len(S)*n))]
    return fin(msh(v,f),m,**k)
def tube(Pn,r,m,n=10,ferme=False):
    Pn=[Vector(p) for p in Pn];v=[];f=[];N_=len(Pn)
    for i,p in enumerate(Pn):
        d=((Pn[(i+1)%N_] if ferme or i<N_-1 else p)-(Pn[i-1] if ferme or i else p)).normalized();u=d.orthogonal().normalized() if abs(d.z)>.95 else d.cross(Vector((0,0,1))).normalized();w=d.cross(u)
        for k in range(n):a=2*pi*k/n;v.append(tuple(p+(u*math.cos(a)+w*math.sin(a))*r))
    for i in range(N_ if ferme else N_-1):
        for k in range(n):j=(i+1)%N_;f.append((i*n+k,i*n+(k+1)%n,j*n+(k+1)%n,j*n+k))
    if not ferme:f+=[tuple(range(n)),tuple(range((N_-1)*n,N_*n))[::-1]]
    return fin(msh(v,f),m)
def tour(prof,m,p=(0,0,0),ax='Y',n=28,**k):
    """révolution : prof=(r,h) autour de l'axe"""
    v=[];f=[]
    for r,h in prof:
        for i in range(n):
            a=2*pi*i/n;c,s=r*math.cos(a),r*math.sin(a);v.append(tuple(Vector(p)+Vector({'Y':(c,h,s),'X':(h,c,s),'Z':(c,s,h)}[ax])))
    for j in range(len(prof)-1):
        for i in range(n):a=j*n+i;b=j*n+(i+1)%n;f.append((a,b,b+n,a+n))
    if prof[0][0]>.001:f.append(tuple(range(n))[::-1])
    if prof[-1][0]>.001:f.append(tuple(range((len(prof)-1)*n,len(prof)*n)))
    return fin(msh(v,f),m,**k)
def cut(o,c):
    OB.remove(c);b=o.modifiers.new('c','BOOLEAN');b.operation='DIFFERENCE';b.solver='EXACT';b.object=c;bpy.context.view_layer.update();dg=bpy.context.evaluated_depsgraph_get();me=bpy.data.meshes.new_from_object(o.evaluated_get(dg));o.modifiers.clear();o.data=me;bpy.data.objects.remove(c)
def lisse(o,a=35):
    bpy.context.view_layer.objects.active=o;bpy.ops.object.select_all(action='DESELECT');o.select_set(True);bpy.ops.object.shade_auto_smooth(angle=math.radians(a))
# avant = -y. roues : essieux y=-1.42 et 1.38, r .40
AV,AR,RR=-1.42,1.38,.40
# voitures carrées des années 70-80, bricolées pour la route : berline, break, GT
VI=mat('vitre',(.012,.016,.018),.10,0);PL2=mat('plast',(.030,.030,.032),.62,0);ORA=mat('orange',(.55,.17,.02),.35,0);TO=mat('tole',(.16,.155,.15),.55,.8,1.5)
gt=VAR=='gt';br=VAR=='break'
hc=.90 if gt else .965   # hauteur de ceinture
# bas de caisse
LO=[(-2.13,.78,.74,.38,.74),(-2.08,.85,.79,.31,hc-.10),(-1.75,.875,.80,.29,hc-.055),(-.75,.885,.815,.28,hc),(.8,.885,.815,.28,hc+.015),(1.5,.88,.805,.30,hc+.0),(2.02,.86,.79,.33,hc-.03),(2.10,.80,.74,.40,hc-.10)]
b=loft([(*s,8) for s in LO],P,64)
for y in(AV,AR):
    c=tour([(.475,-1.2),(.475,1.2)],BK,(0,y,.40),'X',44);cut(b,c)
lisse(b,32)
# élargisseurs d'aile rivetés
for k in S2:
    for y in(AV,AR):
        A=[(k*.895,y+.50*math.cos(a),.40+.50*math.sin(a)) for a in[pi*(-.06+1.12*i/16) for i in range(17)]];tube(A,.034,PL2,7)
        for a in(.3,.9,1.5,2.1,2.75):tour([(0,.0),(.016,.0),(.012,.012),(0,.014)],CH,(k*.918 if k>0 else -.918,y+.535*math.cos(a),.40+.535*math.sin(a)),'X',7)
# habitacle : base et toit
if gt:Zs=[(hc-.02,.775,-.62,1.86),(hc+.05,.765,-.55,1.72),(1.20,.68,-.18,1.02),(1.285,.635,-.06,.72),(1.315,.57,.02,.60),(1.325,.40,.12,.48)]
elif br:Zs=[(hc-.02,.785,-.74,2.05),(hc+.05,.775,-.68,2.03),(1.33,.68,-.33,1.86),(1.41,.645,-.24,1.80),(1.445,.58,-.16,1.72),(1.455,.40,-.05,1.55)]
else:Zs=[(hc-.02,.785,-.74,1.32),(hc+.05,.775,-.68,1.26),(1.33,.68,-.33,.92),(1.41,.645,-.24,.82),(1.445,.58,-.16,.74),(1.455,.40,-.05,.60)]
v=[];f=[];n=64
for z,w,y0,y1 in Zs:
    for i in range(n):
        a=2*pi*(i+.5)/n;c,s=math.cos(a),math.sin(a);e=8;v.append((w*math.copysign(abs(c)**(2/e),c),(y0+y1)/2+(y1-y0)/2*math.copysign(abs(s)**(2/e),s),z))
for j in range(len(Zs)-1):
    for i in range(n):a=j*n+i;d=j*n+(i+1)%n;f.append((a,d,d+n,a+n))
f+=[tuple(range(n))[::-1],tuple(range((len(Zs)-1)*n,len(Zs)*n))];cb=fin(msh(v,f),P);lisse(cb,30)
def I(z,q):
    for a,d in zip(Zs,Zs[1:]):
        if a[0]<=z<=d[0]:t=(z-a[0])/(d[0]-a[0]);return a[q]+(d[q]-a[q])*t
    return Zs[-1][q]
zb,zh=hc+.055,(1.225 if gt else 1.355)
def pan(P4,m=VI):fin(msh(P4,[tuple(range(len(P4)))]),m,False)
def joint(L,r=.011,m=PL2):tube(L,r,m,6,True)
# pare-brise et lunette
for q,s,bas,ha in((2,-1,zb,zh),(3,1,zb+(.03 if gt else 0),zh)):
    wb,wh=I(bas,1)-.10,I(ha,1)-.085;L=[(-wb,I(bas,q)+s*.012,bas),(wb,I(bas,q)+s*.012,bas),(wh,I(ha,q)+s*.012,ha),(-wh,I(ha,q)+s*.012,ha)];pan(L);joint([(x,y+s*.004,z) for x,y,z in L])
    if s>0 and not gt or gt and s>0:
        for i in range(5):t=(i+.5)/5;z=bas+(ha-bas)*t;w=wb+(wh-wb)*t;tube([(-w,I(z,q)+s*.045,z),(w,I(z,q)+s*.045,z)],.012,TO,5)
# grille soudée devant le pare-brise
for i in range(7):
    x=-.55+i*.183;tube([(x,I(zb,2)-.05,zb),(x*.9,I(zh,2)-.05,zh)],.008,TO,5)
tube([(-.62,I((zb+zh)/2,2)-.055,(zb+zh)/2),(.62,I((zb+zh)/2,2)-.055,(zb+zh)/2)],.009,TO,5)
# vitres latérales
yB=[(I(zb,2)+.16,.27),(.33,I(zb,3)-.20)] if gt else [(I(zb,2)+.17,.20),(.26,1.02)]+([(1.09,1.86)] if br else [])
for k in S2:
    for y0,y1 in yB:
        dy=I(zh,2)-I(zb,2);a0=y0+(dy if y0<0 else 0);a1=y1-((I(zb,3)-I(zh,3)) if (gt and y1>.4) or (not gt and not br and y1>.9) else 0);a1=max(a1,a0+.12)
        L=[(k*(I(zb,1)+.004),y0,zb),(k*(I(zb,1)+.004),y1,zb),(k*(I(zh,1)+.006),a1,zh),(k*(I(zh,1)+.006),a0,zh)];pan(L);joint(L,.010)
    # portières, baguettes, poignées
    D=[-.60,.23]+([] if gt else [1.05])
    for y in D:tube([(k*.889,y,.36),(k*.891,y,.62),(k*.83,y,hc)],.006,BK,5)
    tube([(k*.889,-.60,.36),(k*.889,D[-1],.36)],.006,BK,5)
    for y in D[1:]:bx((.028,.13,.030),(k*.868,y-.12,hc-.10),CH if not gt else PL2)
    tube([(k*.900,-.92,.60),(k*.902,.9,.61)],.018,PL2,6);tube([(k*.893,-.90,.70),(k*.893,.88,.71)],.006,CH,5)
    bx((.05,1.55,.10),(k*.86,-.02,.31),TO,bev=.012)
    bx((.13,.09,.10),(k*.93,-.52,hc+.10),PL2,bev=.02);pan([(k*.88,-.473,hc+.06),(k*.985,-.473,hc+.06),(k*.985,-.473,hc+.14),(k*.88,-.473,hc+.14)],CH);tube([(k*.80,-.5,hc+.02),(k*.88,-.52,hc+.08)],.014,PL2,5)
# capot : jonc, prise d'air, charnières
for k in S2:tube([(k*.70,-2.02,hc-.075),(k*.715,-1.4,hc-.028),(k*.725,-.80,hc+.004)],.006,BK,5)
tube([(-.72,-.80,hc+.006),(.72,-.80,hc+.006)],.006,BK,5)
if gt:
    bx((.46,.62,.09),(0,-1.30,hc+.0),PL2,(.045,0,0),.03);bx((.40,.03,.05),(0,-1.615,hc+.0),BK)
    bx((1.52,.20,.045),(0,2.02,hc+.13),PL2,(-.18,0,0),.02)
    for k in S2:bx((.05,.14,.14),(k*.62,2.0,hc+.05),PL2)
    for k in S2:bx((.17,1.32,.006),(k*.20,-1.42,hc-.020),BK,(.040,0,0),.001);
else:
    for k in S2:
        for q in range(4):bx((.20,.022,.012),(k*.38,-1.02+q*.05,hc-.008),BK,bev=.002)
# calandre et phares carrés
bx((1.50,.05,.20),(0,-2.125,.665),BK,bev=.012)
for i in range(6):bx((.86,.02,.012),(0,-2.155,.585+i*.031),CH,bev=.003)
tube([(-.76,-2.15,.565),(.76,-2.15,.565),(.76,-2.15,.765),(-.76,-2.15,.765)],.012,CH,6,True)
for k in S2:
    for x in((.52,.665) if gt or br else (.60,)):
        w=.125 if gt or br else .24;bx((w,.03,.145),(k*x,-2.15,.665),CH,bev=.012);bx((w-.03,.03,.115),(k*x,-2.163,.665),LP,bev=.012)
    bx((.07,.03,.12),(k*.795,-2.09,.665),ORA,bev=.01)
# feux arrière
for k in S2:
    bx((.36,.04,.16),(k*.60,2.095,hc-.21),PL2,bev=.01)
    for i in range(3 if gt else 2):bx((.10 if gt else .15,.03,.11),(k*((.48+i*.12) if gt else (.52+i*.17)),2.118,hc-.21),FR if i==0 or gt else ORA,bev=.008)
bx((1.56,.02,.012),(0,2.115,hc-.32),CH);tube([(-.70,1.42 if not gt else 1.90,hc+.012),(.70,1.42 if not gt else 1.90,hc+.012)],.006,BK,5)
# pare-chocs épais
for y,s in((-2.20,-1),(2.17,1)):
    bx((1.74,.13,.16),(0,y,.44),CH if not gt else PL2,bev=.03);bx((1.70,.05,.05),(0,y+s*.065,.44),PL2,bev=.012)
    for k in S2:bx((.10,.34,.12),(k*.86,y-s*.10,.44),PL2,bev=.02);bx((.08,.06,.20),(k*.40,y+s*.075,.45),PL2,bev=.015)
# bricolages : tôles boulonnées, galerie, sangles
bx((.02,.62,.30),(.893,.62,.50),TO,(0,0,0),.004);bx((.02,.46,.26),(-.893,-.18,.50),TO,(.06,0,0),.004)
for k,y0,y1 in((1,.36,.88),(-1,-.37,.01)):
    for y in(y0,y1):
        for z in(.39,.61):tour([(0,0),(.017,0),(.012,.012),(0,.014)],CH,(k*.905 if k>0 else -.919,y,z),'X',7)
if not gt:
    zr=Zs[-1][0]+.075;ya,yb=(-.05,1.70) if br else (-.06,.66)
    for k in S2:
        tube([(k*.56,ya,zr),(k*.56,yb,zr)],.014,DK,6)
        for y in(ya+.05,(ya+yb)/2,yb-.05):tube([(k*.56,y,zr),(k*.58,y,zr-.10)],.010,DK,5)
    m=7 if br else 4
    for i in range(m):y=ya+.04+(yb-ya-.08)*i/(m-1);tube([(-.56,y,zr),(.56,y,zr)],.010,DK,5)
    if br:hb=bx((.50,.46,.17),(-.18,.95,zr+.10),HY,(0,0,.08),.04);tour([(0,0),(.13,0),(.14,.02),(.14,.36),(.13,.38),(0,.38)],PR,(.28,1.35,zr+.01),'Z',18)
for k in S2:tour([(.030,-.14),(.040,-.14),(.040,.12),(.030,.12)],CH,(k*.50,2.18,.31),'Y',16)
tube([(.50,.3,.30),(.52,1.2,.28),(.50,2.1,.31)],.030,DK,8);bx((1.3,3.7,.05),(0,0,.32),DK);bx((1.2,.10,.10),(0,AV,.40),DK);bx((1.2,.12,.12),(0,AR,.40),DK)
tube([(.70,1.55,hc),(.71,1.60,1.45),(.70,1.72,2.0)],.005,DK,5)
def plaque(y,s,z):
    bx((.44,.014,.20),(0,y,z),PL,bev=.006)
    for t,dz,sz in(('FER 64',.0,.105),):
        cu=bpy.data.curves.new('t','FONT');cu.body=t;cu.size=sz;cu.align_x='CENTER';cu.align_y='CENTER';cu.extrude=.002;o=bpy.data.objects.new('t',cu);col.objects.link(o);o.matrix_world=Matrix.Translation((0,y+s*.009,z+dz))@(Matrix.Rotation(pi/2,4,'X') if s<0 else Matrix.Rotation(pi,4,'Z')@Matrix.Rotation(pi/2,4,'X'));dg=bpy.context.evaluated_depsgraph_get();me=bpy.data.meshes.new_from_object(o.evaluated_get(dg));me.transform(o.matrix_world);me.materials.clear();bpy.data.objects.remove(o);fin(me,BK,False)
plaque(-2.285,-1,.44);plaque(2.255,1,.45)
CORPS=OB[:];OB.clear()
def roue():
    prof=[(.235,-.085),(.30,-.105),(.365,-.10),(.392,-.075),(.40,-.03),(.40,.03),(.392,.075),(.365,.10),(.30,.105),(.235,.085)];tour(prof,RB,(0,0,0),'X',40)
    for i in range(30):
        for x in(-.055,.055):t=(i+(.5 if x>0 else 0))/30*2*pi;bx((.085,.035,.026),(x,.403*math.cos(t),.403*math.sin(t)),RB,(t-pi/2,0,x*4),.005)
    for s in S2:tour([(.245,s*.088),(.232,s*.10),(.222,s*.09),(.215,s*.03),(.16,s*.045),(.10,s*.075),(.075,s*.085),(.07,s*.12),(.05,s*.135),(0,s*.138)],RM,(0,0,0),'X',30)
    for i in range(8):a=i/8*2*pi;tour([(0,.0),(.026,.0),(.026,.004),(0,.004)],BK,(.0535,.175*math.cos(a),.175*math.sin(a)),'X',10)
roue();ROUE=OB[:]
def joindre(L,nom):
    dg=bpy.context.evaluated_depsgraph_get();bpy.context.view_layer.update();R=[]
    for o in L:
        me=bpy.data.meshes.new_from_object(o.evaluated_get(bpy.context.evaluated_depsgraph_get()));q=bpy.data.objects.new('j',me);col.objects.link(q);R.append(q);bpy.data.objects.remove(o)
    bpy.ops.object.select_all(action='DESELECT')
    for q in R:q.select_set(True)
    bpy.context.view_layer.objects.active=R[0];bpy.ops.object.join();q=bpy.context.object;q.name=nom;bpy.ops.object.mode_set(mode='EDIT');bpy.ops.mesh.select_all(action='SELECT');bpy.ops.uv.smart_project(angle_limit=1.15,island_margin=.002,area_weight=.3);bpy.ops.object.mode_set(mode='OBJECT');return q
C=joindre(CORPS,'corps');W=joindre(ROUE,'roue');W.location=(3,0,.4)
print('tri',[sum(len(p.vertices)-2 for p in o.data.polygons) for o in(C,W)])
# uv : corps sur 0..1 x 0.. , roue dans un coin réservé
def uvs(o,sx,sy,ox,oy):
    for l in o.data.uv_layers.active.data:l.uv=(l.uv[0]*sx+ox,l.uv[1]*sy+oy)
sc.render.engine='CYCLES';sc.cycles.samples=int(sys.argv[1]) if len(sys.argv)>1 else 24;sc.cycles.use_denoising=False;sc.render.bake.margin=6
def cuire(o,T,nom):
    for quoi in('c','g'):
        im=bpy.data.images.new(nom+quoi,T,T,alpha=False);im.colorspace_settings.name='sRGB' if quoi=='c' else 'Non-Color'
        for s in o.material_slots:
            M=s.material
            if not M.use_nodes or 'c' not in M:
                M.use_nodes=True;N=M.node_tree.nodes;N.clear();u=N.new('ShaderNodeOutputMaterial');e=N.new('ShaderNodeEmission');e.inputs[0].default_value=(0,0,0,1);M.node_tree.links.new(e.outputs[0],u.inputs[0])
            N=M.node_tree.nodes;t=N.get('IMG') or N.new('ShaderNodeTexImage');t.name='IMG';t.image=im;N.active=t
            if 'c' in M:e=next(x for x in N if x.type=='EMISSION');src=N[M['c']].outputs[2] if quoi=='c' else N[M['g']].outputs[0];M.node_tree.links.new(src,e.inputs[0])
        bpy.ops.object.select_all(action='DESELECT');o.select_set(True);bpy.context.view_layer.objects.active=o;bpy.ops.object.bake(type='EMIT');im.filepath_raw=f'/home/claude/tor/tex/{nom}_{quoi}.png';im.file_format='PNG';im.save()
N_={'berline':'berl','break':'brea','gt':'gt'}[VAR];cuire(C,2048,N_)
if not VAR:cuire(W,512,'roue')
# export : 3 matériaux
def simple(n,**k):M=bpy.data.materials.new(n);M.use_nodes=True;return M
A=simple('atlas');B_=simple('atlasroue')
for o,m in((C,A),(W,B_)):
    for s in o.material_slots:
        if s.material.name in('verre','phare','feu'):s.material=simple('_'+s.material.name)
        else:s.material=m
W.location=(0,0,0);bpy.ops.object.select_all(action='SELECT');bpy.ops.export_scene.gltf(filepath='/home/claude/tor/tex/'+VAR+'.glb',export_format='GLB',use_selection=True,export_materials='EXPORT',export_yup=True)
bpy.ops.wm.save_as_mainfile(filepath='/home/claude/tor/out/pickup'+VAR+'.blend')
