# Nuage-chat rendu en haute qualité (image détourée, 3 panneaux)
import sys
A7=sys.argv[1:];sys.argv=['x'];exec(open('nuage.py').read().split("def nuage():")[0]);A=A7
from PIL import Image
FL=__import__('ast');src=open('nuage.py').read();exec("def fl3("+src.split("def fl3(")[1].split("GAME=dict")[0].replace("def pan_u():fond('#e8202e')","def pan_u():fond2('#e8141f')").replace("def pan_f():fond('#1f6bff')","def pan_f():fond2('#1560ff')"))
def fond2(col):
    y=-1.32;lat([(0,-.10),(.78,-.10),(.90,-.05),(.93,.02),(.90,.09),(.82,.13),(.76,.11),(.72,.06)],K('#fff6df',.22),(0,y,-.42),(0,0,-1),72);lat([(0,.05),(.70,.055),(.745,.05)],K(col,.2),(0,y,-.42),(0,0,-1),72)
    lat([(.80,.125),(.83,.15),(.87,.125)],K('#ffb400',.18,.6),(0,y,-.42),(0,0,-1),72)
    for i in range(16):a=i/16*6.283;el(.835*math.cos(a),y+.835*math.sin(a),-.555,.030,.030,.02,K('#fff2b0',.3,0,1),n=10)
def spheres(L,m,seg=16):
    vs=[];fs=[];n=seg;h=seg//2
    for (x,y,z,r) in L:
        b=len(vs)
        for i in range(h+1):
            t=i/h*math.pi
            for j in range(n):a=j/n*6.28318;vs.append((x+r*math.sin(t)*math.cos(a),y+r*math.cos(t),z+r*math.sin(t)*math.sin(a)))
        fs+=[(b+i*n+j,b+i*n+(j+1)%n,b+(i+1)*n+(j+1)%n,b+(i+1)*n+j) for i in range(h) for j in range(n)]
    o=put(vs,fs,m);q=o.modifiers.new('r','REMESH');q.mode='VOXEL';q.voxel_size=.017;q.use_smooth_shade=True;q=o.modifiers.new('l','SMOOTH');q.factor=.5;q.iterations=5;return o
def bourgeons(C,seed=1,k1=70,k2=9,face=None):
    """nuage : grosses boules couvertes de bourgeons de plus en plus petits"""
    R_=random.Random(seed);L=[(x,y,z,r) for x,y,z,r in C];S=[]
    def ins(p,me):return any((p-Vector((x,y,z))).length<r*.97 for x,y,z,r in C if (x,y,z,r)!=me)
    for c in C:
        x,y,z,r=c
        for i in range(int(k1*r*r*2)+9):
            t=(i+.5)/(int(k1*r*r*2)+9);u=1-2*t;a=i*2.39996+seed;q=math.sqrt(1-u*u);d=Vector((q*math.cos(a),u,q*math.sin(a)));p=Vector((x,y,z))+d*r*.93
            if ins(p,c):continue
            rr=r*R_.uniform(.30,.46)
            if face and (p-Vector(face[:3])).length<face[3]:rr*=.45;p=Vector((x,y,z))+d*(r-rr*.75)
            S.append((p.x,p.y,p.z,rr))
            for j in range(k2):
                b=j*2.39996;v=1-1.1*(j+.5)/k2;w=math.sqrt(max(0,1-v*v));nx=d.orthogonal().normalized();ny=d.cross(nx);e=(d*v+nx*w*math.cos(b)+ny*w*math.sin(b));s=rr*R_.uniform(.34,.50);pp=p+e*rr*.80
                if face and (pp-Vector(face[:3])).length<face[3]*1.05:continue
                S.append((pp.x,pp.y,pp.z,s))
    return L+S
def chat(blink=False):
    c=K('#ffffff',.95);pk=K('#ff8fb5',.55);F=(0,.10,-.42,.52)
    body=[(0,.08,0,.50),(-.44,-.04,.06,.36),(.44,-.04,.06,.36),(-.26,.32,.10,.32),(.27,.33,.10,.31),(0,.42,.16,.30),(-.78,-.16,.10,.25),(.78,-.16,.10,.25),(-1.02,-.22,.12,.15),(1.02,-.22,.12,.15),(0,-.16,.04,.36),(-.34,-.24,0,.26),(.34,-.24,0,.26)]
    spheres(bourgeons(body,3,56,5,F),c)
    # visage lisse
    el(0,.09,-.16,.47,.40,.40,K('#fffdf8',.8),n=40);el(-.17,-.045,-.50,.155,.115,.10,K('#fffdf8',.8),n=24);el(.17,-.045,-.50,.155,.115,.10,K('#fffdf8',.8),n=24);el(0,-.13,-.46,.12,.09,.09,K('#fffdf8',.8),n=20)
    for k in S2:
        lat([(.205,-.05),(.175,.10),(.11,.25),(.045,.36),(0,.39)],c,(k*.36,.50,.0),(k*.34,1,-.02),28);lat([(.125,.0),(.10,.11),(.045,.23),(0,.27)],pk,(k*.352,.505,-.105),(k*.34,1,-.16),22)
        spheres([(k*.36+math.cos(a)*.18,.49,math.sin(a)*.14,.10) for a in[i*.9 for i in range(7)]],c)
        if blink:tube([(k*.10,.17,-.545),(k*.20,.12,-.56),(k*.30,.17,-.525)],.022,NAVY,4,False,8)
        else:
            el(k*.20,.16,-.485,.135,.175,.075,W,n=30);el(k*.185,.145,-.545,.098,.135,.035,K('#1fa8ff',.12),n=28);el(k*.18,.14,-.568,.060,.095,.022,BLK,n=24);el(k*.155,.20,-.588,.032,.040,.012,K('#ffffff',.1,0,1),n=14);el(k*.215,.095,-.585,.016,.020,.010,K('#ffffff',.1,0,1),n=10)
            tube([(k*.07,.345,-.53),(k*.20,.365,-.54),(k*.33,.30,-.49)],.018,NAVY,4,False,8)
        el(k*.345,.0,-.46,.085,.055,.035,K('#ffb3cc',.7),n=18)
        for d in(-1,0,1):tube([(k*.26,-.04+.035*d,-.58),(k*.50,-.03+.085*d,-.60),(k*.70,-.05+.13*d,-.54)],lambda u:.0095*(1-u*.6),NAVY,4,False,6)
    el(0,.035,-.60,.052,.038,.032,pk,n=18);tube([(0,.0,-.61),(0,-.045,-.605)],.012,NAVY,1,False,6);tube([(-.125,-.055,-.585),(-.065,-.105,-.60),(0,-.05,-.605),(.065,-.105,-.60),(.125,-.055,-.585)],.0145,NAVY,4,False,8)
    # lunettes d'aviateur
    for k in S2:lat([(.125,-.03),(.165,-.02),(.175,.02),(.15,.055),(.125,.05)],K('#c9781e',.25,.7),(k*.175,.50,-.27),(k*.10,.55,-1),36);lat([(0,.045),(.08,.04),(.13,.02)],K('#5fd0ff',.05,.1),(k*.175,.50,-.27),(k*.10,.55,-1),30)
    tube([(-.03,.51,-.335),(.03,.51,-.335)],.028,K('#6b3a1c',.5),2,False,8);tube([(-.34,.485,-.20),(-.47,.44,.0)],.038,K('#6b3a1c',.5),2,False,8);tube([(.34,.485,-.20),(.47,.44,.0)],.038,K('#6b3a1c',.5),2,False,8)
    # écharpe
    P=[(.40*math.cos(a),-.255-.02*math.sin(a),-.12+.40*math.sin(a)) for a in[math.pi+i/14*math.pi for i in range(15)]];tube(P,.070,K('#ff3b3b',.8),4,False,12);tube([(.30,-.27,-.42),(.52,-.33,-.45),(.76,-.24,-.38),(.95,-.30,-.30)],lambda u:.070*(1-.25*u),K('#ff3b3b',.8),5,False,10)
    # pattes sur la corde, queue
    for k in S2:el(k*.105,-.37,-.50,.105,.095,.105,K('#fffdf8',.8),n=22);[el(k*(.105)+d*.05,-.40,-.595,.020,.028,.012,pk,n=8) for d in(-1,0,1)]
    P=[(.70,-.05,.25),(1.12,.05,.25),(1.36,.32,.18),(1.30,.62,.12),(1.10,.68,.10)];Q=[]
    for i in range(len(P)-1):
        for u in range(5):t=u/5;Q.append(tuple(Vector(P[i]).lerp(Vector(P[i+1]),t))+(.135,))
    spheres(bourgeons(Q[::2],9,60,3),c)
    # corde torsadée
    for s in(0,3.14159):tube([(.020*math.cos(s+i*.9),-.34-i*.0165,-.52+.020*math.sin(s+i*.9)+.0025*i) for i in range(12)],.020,K('#e8b45a',.7),2,False,7)
    ring(.055,.018,(0,-.50,-.49),K('#ffb400',.2,.7),0,0,24,8)
def rend(nm,f,blink):
    reset();MATS.clear();chat(blink);av=set(bpy.context.scene.objects);f();s=bpy.context.scene
    from mathutils import Matrix
    pv=Vector((0,.42,-.50));mm=Matrix.Translation(pv)@Matrix.Scale(.74,4)@Matrix.Translation(-pv)
    for o in s.objects:
        if o not in av:o.matrix_world=mm@o.matrix_world
    for k,m in MATS.items():
        b=m.node_tree.nodes['Principled BSDF'].inputs;h=SPEC[k][0]
        if h in('#ffffff','#fffdf8') and SPEC[k][3]==0 and SPEC[k][1]>.7:b['Subsurface Weight'].default_value=.55;b['Subsurface Radius'].default_value=(.30,.34,.42);b['Subsurface Scale'].default_value=.22
        elif SPEC[k][1]<.4:b['Coat Weight'].default_value=.8
        if SPEC[k][3]==1:b['Emission Strength'].default_value=1.0
    w=D.worlds.new('w');s.world=w;w.use_nodes=True;bg=w.node_tree.nodes['Background'];bg.inputs[0].default_value=(.42,.62,1.0,1);bg.inputs[1].default_value=.62
    area((-3.2,4.4,5),2.6,470,(1,.95,.86));area((4,3.2,1.5),2,120,(1,.80,.86));area((0,-3.5,4),4,200,(1,.88,.70));area((0,3,-4),4,60,(.6,.7,1))
    cam((.12,8,-.30),3.02,(.12,0,-.42));s.cycles.samples=96;s.render.resolution_x=640;s.render.resolution_y=640;s.render.filepath=os.path.abspath(f'o/{nm}.png');bpy.ops.render.render(write_still=True);print('ok',nm,flush=True)
J_=dict(nu_u=(pan_u,0),nu_f=(pan_f,0),nu_b=(lambda:None,1),nu_o=(lambda:None,0))
for n in A or J_:rend(n,*J_[n])
