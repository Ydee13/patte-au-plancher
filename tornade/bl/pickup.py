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
# châssis
for k in S2:bx((.10,4.3,.14),(k*.42,.02,.46),DK)
bx((1.0,.10,.10),(0,AV,.42),DK);bx((1.0,.12,.12),(0,AR,.42),DK)
# capot bombé et calandre
h=loft([(-2.06,.30,.24,.62,1.10,2.8),(-2.00,.36,.30,.58,1.17,2.8),(-1.75,.41,.355,.56,1.225,2.8),(-1.3,.50,.42,.55,1.27,2.9),(-.78,.62,.52,.54,1.30,3.1),(-.55,.68,.60,.54,1.30,3.3)],P,44);lisse(h)
for i in range(13):
    z=.635+i*.037;t=i/12;w=.315-.045*t**2;tube([(x*w,-2.09-.035*(1-x*x)+.03*t,z) for x in[-1+j/5 for j in range(11)]],.0115,CH,7)
bx((.52,.05,.50),(0,-2.05,.86),BK,bev=.03);tube([(0,-2.13,.62),(0,-2.13,.9),(0,-2.09,1.12),(0,-1.95,1.21),(0,-1.5,1.272),(0,-.75,1.325)],.014,CH,8)
for k in S2:
    for j in range(5):bx((.02,.42,.022),(k*(.468),-1.18,.80+j*.062),PR,(0,k*-.10,k*-.20),.006)
    tube([(k*.40,-1.95,1.0),(k*.50,-1.4,1.06),(k*.625,-.70,1.10)],.008,CH,6)
# ailes avant en goutte
for k in S2:
    f=loft([(-2.10,.10,.08,.60,.76,2.2),(-2.02,.19,.15,.50,.93,2.3),(-1.85,.245,.20,.44,1.035,2.4),(-1.55,.27,.215,.42,1.085,2.5),(-1.25,.27,.21,.42,1.05,2.5),(-.95,.25,.19,.40,.90,2.5),(-.72,.22,.16,.36,.68,2.5),(-.58,.18,.13,.34,.50,2.5)],P,40,ox=k*.665)
    c=tour([(.485,-.55),(.485,.55)],BK,(k*.78,AV,.40),'X',40);cut(f,c);lisse(f)
    f=loft([(.72,.12,.08,.42,.60,2.3),(.88,.20,.15,.40,.86,2.4),(1.12,.23,.18,.40,1.0,2.5),(1.40,.235,.185,.40,1.03,2.5),(1.68,.225,.17,.40,.95,2.5),(1.92,.19,.13,.40,.74,2.4),(2.04,.12,.08,.42,.58,2.3)],P,40,ox=k*.80)
    c=tour([(.475,-.55),(.475,.55)],BK,(k*.90,AR,.40),'X',40);cut(f,c);lisse(f)
    # marchepied
    bx((.25,1.36,.045),(k*.80,.06,.385),PR,bev=.018)
    for j in range(4):bx((.012,1.25,.010),(k*(.725+.05*j),.06,.412),DK,bev=.002)
# cabine : sections horizontales
def cab():
    Z=[(.46,.70,-.62,.66,5),(.70,.735,-.64,.68,5),(.95,.74,-.64,.68,5),(1.16,.725,-.62,.67,5),(1.30,.70,-.55,.66,4.6),(1.50,.655,-.41,.63,4.2),(1.66,.605,-.28,.58,3.8),(1.735,.53,-.19,.51,3.2),(1.775,.40,-.07,.38,2.8),(1.788,.18,.06,.24,2.4)];n=48;v=[];f=[]
    for z,w,y0,y1,e in Z:
        for i in range(n):
            a=2*pi*(i+.5)/n;c,s=math.cos(a),math.sin(a);v.append((w*math.copysign(abs(c)**(2/e),c),(y0+y1)/2+(y1-y0)/2*math.copysign(abs(s)**(2/e),s),z))
    for j in range(len(Z)-1):
        for i in range(n):a=j*n+i;b=j*n+(i+1)%n;f.append((a,b,b+n,a+n))
    f+=[tuple(range(n))[::-1],tuple(range((len(Z)-1)*n,len(Z)*n))];return fin(msh(v,f),P)
def poly(P2,ax,a,b):
    n=len(P2);g=(lambda u,w,t:(t,u,w)) if ax=='x' else (lambda u,w,t:(u,t,w));v=[g(u,w,t) for t in(a,b) for u,w in P2];o=fin(msh(v,[tuple(range(n)),tuple(range(n,2*n))[::-1]]+[(i,(i+1)%n,n+(i+1)%n,n+i) for i in range(n)]),BK);return o
M0=len(OB);cb=cab();inn=loft([(-.50,.64,.52,.60,1.70,5),(.56,.64,.52,.60,1.70,5)],BK,36)
cut(cb,inn)
for k in S2:cut(cb,poly([(k*.035,1.285),(k*.545,1.27),(k*.50,1.56),(k*.44,1.60),(k*.035,1.615)],'y',-.9,-.05))
cut(cb,poly([(-.33,1.32),(.33,1.32),(.30,1.55),(-.30,1.55)],'y',.3,.9))
cut(cb,poly([(-.40,1.23),(.12,1.23),(.12,1.57),(-.17,1.57),(-.26,1.53)],'x',-.9,.9))
cut(cb,poly([(.18,1.23),(.47,1.23),(.44,1.52),(.38,1.56),(.18,1.57)],'x',-.9,.9));lisse(cb,30)
def vit(P3):fin(msh(P3,[tuple(range(len(P3)))]),GL,False)
for k in S2:
    vit([(k*.03,-.555,1.27),(k*.55,-.50,1.26),(k*.50,-.33,1.57),(k*.03,-.375,1.62)]);vit([(k*.700,-.42,1.21),(k*.700,.48,1.21),(k*.625,.44,1.58),(k*.625,-.26,1.56)])
    # portière : joints, poignée, rétro
    for q in([(k*.738,-.45,.52),(k*.746,-.45,.95),(k*.738,-.45,1.16)],[(k*.735,.15,.52),(k*.746,.15,.95),(k*.728,.15,1.18)],[(k*.727,-.45,.51),(k*.727,.15,.51)]):tube(q,.007,BK,5)
    bx((.03,.12,.022),(k*.762,.05,1.06),CH);tube([(k*.70,-.44,1.24),(k*.86,-.52,1.33),(k*.97,-.56,1.36)],.010,CH,6);tour([(0,-.045),(.05,-.035),(.078,-.01),(.085,.012),(.078,.016),(0,.014)],PR,(k*1.0,-.56,1.37),'Y',20)
vit([(-.34,.60,1.31),(.34,.60,1.31),(.31,.575,1.56),(-.31,.575,1.56)])
tube([(-.60,-.37,1.60),(-.35,-.43,1.635),(0,-.45,1.645),(.35,-.43,1.635),(.60,-.37,1.60)],.016,P,8);tube([(0,-.565,1.27),(0,-.385,1.62)],.016,P,6)
# intérieur
bx((1.15,.35,.5),(0,.36,.86),WD,bev=.06);bx((1.2,.16,.2),(0,-.44,1.14),PR,bev=.05);tour([(.16,-.008),(.175,.0),(.16,.008)],BK,(-.32,-.24,1.18),'Y',24)
if VAR=='coupe':
    for o in OB[M0:]:
        for v in o.data.vertices:
            if v.co.z>1.2:v.co.z=1.2+(v.co.z-1.2)*.66
    f=loft([(.34,.735,.60,.46,1.555,3.6),(.62,.75,.62,.44,1.535,3.5),(1.0,.755,.64,.42,1.45,3.3),(1.4,.74,.64,.42,1.29,3.1),(1.78,.70,.61,.43,1.11,3.0),(2.04,.62,.55,.46,.96,2.9),(2.17,.48,.44,.52,.84,2.8)],P,48);lisse(f)
    for k in S2:
        fin(msh([(k*.04,.86,1.512),(k*.36,.86,1.492),(k*.36,1.36,1.318),(k*.04,1.36,1.338)],[(0,1,2,3)]),GL,False);tube([(k*.03,.85,1.515),(k*.37,.85,1.495),(k*.37,1.37,1.318),(k*.03,1.37,1.338)],.010,CH,6,True)
        tube([(k*.752,.62,1.02),(k*.752,1.1,1.0),(k*.735,1.6,.94),(k*.66,2.03,.84)],.009,CH,6)
        for q in range(4):bx((.20,.05,.012),(k*.14+(q-1.5)*0,1.52+q*.075,1.262-q*.034),BK,(-.42,0,0),.004)
        tour([(.032,-.16),(.040,-.16),(.040,.10),(.032,.10)],CH,(k*.36,2.26,.40),'Y',16)
    tube([(0,.62,1.555),(0,1.0,1.462),(0,1.4,1.302),(0,1.78,1.122),(0,2.04,.972)],.013,CH,8)
elif VAR=='fourgon':
    f=loft([(.36,.735,.60,.46,1.775,4.4),(.56,.785,.69,.45,1.90,4.6),(.80,.80,.72,.45,1.945,5),(1.5,.805,.725,.45,1.95,5),(1.98,.795,.71,.45,1.92,4.8),(2.12,.765,.68,.47,1.86,4.6),(2.165,.70,.62,.52,1.78,4.2)],P,60);lisse(f)
    for k in S2:
        for z in(1.13,1.20):tube([(k*.80,.62,z),(k*.808,1.4,z),(k*.795,2.05,z)],.010,CH if z<1.15 else PR,6)
        tube([(k*.775,.70,1.32),(k*.785,1.35,1.32),(k*.775,2.0,1.32),(k*.748,2.0,1.72),(k*.752,1.35,1.72),(k*.745,.70,1.72)],.009,BK,5,True)
        fin(msh([(k*.07,2.215,1.36),(k*.42,2.200,1.36),(k*.40,2.178,1.62),(k*.07,2.196,1.62)],[(0,1,2,3)]),GL,False);tube([(k*.05,2.212,1.34),(k*.44,2.196,1.34),(k*.42,2.172,1.64),(k*.05,2.190,1.64)],.013,CH,6,True);bx((.10,.03,.03),(k*.09,2.19,1.10),CH)
        tube([(k*.56,.50,1.93),(k*.58,.56,2.03),(k*.58,1.96,2.05),(k*.56,2.02,1.95)],.016,DK,8)
        for y in(.78,1.26,1.74):bx((.03,.03,.09),(k*.58,y,1.985),DK,bev=.004)
        for z in(.72,.95):bx((.05,.10,.05),(k*.67,2.165,z),CH)
    for y in(.64,.92,1.20,1.48,1.76):tube([(-.58,y,2.04),(.58,y,2.04)],.013,DK,7)
    bx((.62,.42,.20),(-.10,1.05,2.15),HY,(0,0,.1),.04);bx((.34,.52,.16),(.32,1.45,2.13),PR,(0,0,-.1),.04);tube([(0,2.175,.56),(0,2.178,1.2),(0,2.155,1.76)],.008,BK,5)
else:
    bx((1.30,1.52,.06),(0,1.36,.62),WD,bev=.01)
    for k in S2:
        bx((.045,1.54,.46),(k*.665,1.36,.84),P,bev=.012);tube([(k*.672,.60,1.085),(k*.672,2.14,1.085)],.030,P,8)
        for y in(.72,1.36,2.02):bx((.03,.07,.44),(k*.695,y,.84),PR,bev=.01)
    bx((1.33,.045,.46),(0,.60,.84),P,bev=.012);bx((1.33,.045,.46),(0,2.13,.84),PR,(.04,0,0),.012)
    for z in(.74,.86,.98):bx((1.2,.02,.025),(0,2.162,z),P,bev=.006)
    hb=bx((.62,.42,.36),(-.22,1.0,.84),HY,(0,0,.12),.05);hb=bx((.42,.62,.34),(.30,1.45,.83),HY,(0,0,-.08),.05);tour([(.0,.65),(.15,.65),(.16,.67),(.16,1.05),(.15,1.07),(0,1.07)],PR,(-.38,1.62,0),'Z',18)
# phares sur les ailes
for k in S2:
    p=(k*.60,-1.98,.98);tour([(0,.26),(.05,.24),(.10,.15),(.125,.03),(.128,-.02),(.118,-.03)],P,p,'Y',26);tour([(.128,-.02),(.142,-.03),(.142,-.05),(.118,-.055),(.112,-.03)],CH,p,'Y',26);tour([(.116,-.035),(.09,-.055),(0,-.066)],LP,p,'Y',22);bx((.05,.10,.12),(k*.58,-1.90,.86),P,bev=.015)
    tour([(0,.03),(.045,.03),(.05,0),(.04,-.015),(0,-.02)],FR,(k*.60,2.165,.70),'Y',14)
# pare-chocs et plaque
tube([(-.90,-2.06,.50),(-.80,-2.20,.50),(-.4,-2.26,.50),(0,-2.275,.50),(.4,-2.26,.50),(.80,-2.20,.50),(.90,-2.06,.50)],.052,CH,12)
for k in S2:bx((.06,.24,.05),(k*.40,-2.12,.48),DK);bx((.05,.05,.20),(k*.36,-2.30,.54),CH,bev=.018)
tube([(-.85,2.24,.50),(.85,2.24,.50)],.045,CH,10)
def plaque(y,s,z):
    bx((.44,.014,.20),(0,y,z),PL,bev=.006)
    for t,dz,sz in(('FUIS',.035,.105),('EF - 5',-.055,.085)):
        cu=bpy.data.curves.new('t','FONT');cu.body=t;cu.size=sz;cu.align_x='CENTER';cu.align_y='CENTER';cu.extrude=.002;o=bpy.data.objects.new('t',cu);col.objects.link(o);o.matrix_world=Matrix.Translation((0,y+s*.009,z+dz))@(Matrix.Rotation(pi/2,4,'X') if s<0 else Matrix.Rotation(pi,4,'Z')@Matrix.Rotation(pi/2,4,'X'));dg=bpy.context.evaluated_depsgraph_get();me=bpy.data.meshes.new_from_object(o.evaluated_get(dg));me.transform(o.matrix_world);me.materials.clear();bpy.data.objects.remove(o);fin(me,BK,False)
plaque(-2.335,-1,.47);plaque(2.30,1,.50)
tube([(.52,.62,.42),(.60,1.9,.36),(.60,2.25,.35)],.035,DK,8)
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
N_={'':'pick','fourgon':'four','coupe':'coup'}[VAR];cuire(C,2048,N_)
if not VAR:cuire(W,512,'roue')
# export : 3 matériaux
def simple(n,**k):M=bpy.data.materials.new(n);M.use_nodes=True;return M
A=simple('atlas');B_=simple('atlasroue')
for o,m in((C,A),(W,B_)):
    for s in o.material_slots:
        if s.material.name in('verre','phare','feu'):s.material=simple('_'+s.material.name)
        else:s.material=m
W.location=(0,0,0);bpy.ops.object.select_all(action='SELECT');bpy.ops.export_scene.gltf(filepath='/home/claude/tor/tex/'+{'':'pickup','fourgon':'fourgon','coupe':'coupe'}[VAR]+'.glb',export_format='GLB',use_selection=True,export_materials='EXPORT',export_yup=True)
bpy.ops.wm.save_as_mainfile(filepath='/home/claude/tor/out/pickup'+VAR+'.blend')
