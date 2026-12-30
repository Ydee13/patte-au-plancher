# Nouveaux pouvoirs : modèles du jeu et icônes
import sys
ARGSP=sys.argv[1:];SRC9=open('bloc.py').read().partition("GAME=dict(bl_cage");sys.argv=['x'];exec(SRC9[0]);A=ARGSP;TAIL=SRC9[1]+SRC9[2]
TAU=6.28318
def trois(f,s=.62):
    n0=set(bpy.context.scene.objects)
    P=[(0,.62,.0,0),(-.72,-.45,.3,.35),(.72,-.45,.3,-.35)]
    for x,y,z,a in P:
        b=set(bpy.context.scene.objects);f();M_=Matrix.Translation(G(x,y,z))@Matrix.Rotation(-a,4,'Y')@Matrix.Scale(s,4)
        for o in set(bpy.context.scene.objects)-b:o.matrix_world=M_@o.matrix_world
def patteplate(x,y,z,s,m):patte(x,y,z,s,m)
def nuage(c1='#59627f',c2='#8b95b5'):
    m=K(c1,.75);B([(0,.05,0,.62,.46,.46),(-.62,-.10,0,.46,.36,.38),(.62,-.10,0,.46,.36,.38),(-.30,.38,0,.42,.36,.36),(.36,.32,.02,.40,.34,.36),(0,-.22,.1,.70,.26,.36)],m,.035,10,2600);yeux(0,.10,.50,1.0);tube([(-.13,-.16,.52),(0,-.11,.55),(.13,-.16,.52)],.035,N1,2,False,7)
def eclair(x,y,z,s,m=None):
    P=[(.10,.62),(-.34,-.06),(-.04,-.06),(-.18,-.66),(.36,.14),(.04,.14),(.30,.62)];n=7;put([(x+a*s,y+b*s,z+d*s) for d in(-.09,.09) for a,b in P],[tuple(range(n))[::-1],tuple(range(n,2*n))]+[(i,(i+1)%n,n+(i+1)%n,n+i) for i in range(n)],m or K('#ffd21f',.2,0,1),True,.03*s)
def orage():nuage();eclair(-.30,-.86,.15,.62);eclair(.34,-.80,.2,.52)
def boule_glace():
    m=K('#9fe4ff',.08,.05);random.seed(4);el(0,0,0,.62,.62,.62,m,n=14)
    for i in range(16):
        a=i*2.39996;y=1-2*(i+.5)/16;r=math.sqrt(1-y*y);d=Vector((r*math.cos(a),y,r*math.sin(a)));lat([(.15,-.05),(.11,.12),(0,.30+.08*(i%3))],K('#e9fbff' if i%2 else '#5cc4ff',.06,.05),tuple(d*.55),tuple(d),5)
def flocon(z=.70,s=.5):
    for k in range(3):
        a=k*math.pi/3+.52;c,q=math.cos(a)*s,math.sin(a)*s;tube([(-c,-q,z),(c,q,z)],.052,W1,1,False,8)
        for e in S2:
            for b in(-.7,.7):tube([(e*c*.55,e*q*.55,z),(e*c*.55+.22*s*2*math.cos(a+b+(0 if e>0 else math.pi)),e*q*.55+.22*s*2*math.sin(a+b+(0 if e>0 else math.pi)),z)],.042,W1,1,False,7)
def glace_ic():boule_glace();flocon()
def bloc_glace():bx((1.9,1.55,3.3),(0,.82,0),K('#bfeeff',.05),bev=.18)
def geant():
    # pot de croquettes avec grande flèche
    lat([(0,-.80),(.55,-.80),(.66,-.70),(.70,-.12),(.74,-.06),(.70,.0),(.62,-.02)],K('#e23a5a',.2),(0,0,0),(0,1,0),48);patte(0,-.42,.66,.62,W1)
    random.seed(2)
    for i in range(26):a=random.random()*TAU;r=.52*random.random()**.5;x,z=r*math.cos(a),r*math.sin(a);el(x,.02+.22*(1-r*1.6)+random.random()*.06,z,.12,.09,.12,K(['#c9762c','#e79a45','#9c5420'][i%3],.6),0,random.random()*3,random.random()*.8,n=9)
    c=K('#39e08a',.18);put([(x,y,z) for z in(.55,.75) for x,y in((-.20,.26),(-.20,.66),(-.46,.66),(0,1.12),(.46,.66),(.20,.66),(.20,.26))],[tuple(range(7)),tuple(range(13,6,-1))]+[(i,(i+1)%7,7+(i+1)%7,7+i) for i in range(7)],c,True,.045)
def dore():
    # médaille d'or à moustaches
    lat([(0,-.16),(.80,-.16),(.88,-.08),(.88,.08),(.80,.16),(.74,.10),(0,.10)],K('#ffbe1a',.12,.6),(0,0,0),(0,0,1),64)
    for k in S2:put([(k*(x),y,z) for z in(-.10,.12) for x,y in((.22,.60),(.80,.52),(.74,1.12))],[(0,1,2),(5,4,3),(0,1,4,3),(1,2,5,4),(2,0,3,5)],K('#ffcf3a',.12,.5),True,.05)
    yeux(0,.10,.14,1.15);el(0,-.16,.17,.11,.08,.07,K('#ff6f8a',.2),n=12)
    for k in S2:
        tube([(0,-.22,.16),(k*.10,-.34,.17),(k*.22,-.32,.16)],.035,N1,3,False,7)
        for d in(-.06,.04,.14):tube([(k*.36,-.20+d*.6,.15),(k*1.06,-.24+d*1.6,.18)],.028,W1,1,False,6)
def aimant():
    c=K('#ff2f3c',.18);P=[(-.56,.55,0),(-.56,.0,0)]+[(-.56*math.cos(t),-.05-.56*math.sin(t),0) for t in[i/10*math.pi for i in range(11)]]+[(.56,.0,0),(.56,.55,0)];tube(P,.235,c,3,False,18)
    for k in S2:lat([(0,-.05),(.245,-.05),(.255,0),(.255,.30),(.22,.35),(0,.35)],K('#eef2fb',.15,.6),(k*.56,.55,0),(0,1,0),28)
    for x,y,r in((-.16,.72,.17),(.20,.98,.15),(-.05,.28,.14)):lat([(0,-.05),(r,-.05),(r*1.06,0),(r,.05),(0,.05)],Y1,(x,y,.12),(.25,.1,1),24)
def lait_():
    B([(0,.02,0,1.0,.10,.85),(.85,.02,.35,.50,.09,.42),(-.80,.02,-.30,.52,.09,.48),(-.45,.02,.75,.42,.09,.36),(.40,.02,-.80,.40,.09,.34),(1.25,.02,-.35,.20,.08,.18),(-1.2,.02,.45,.18,.08,.17)],K('#fdfbf4',.10),.04,8,1500)
def brique():
    c=K('#4aa8ff',.25);bx((.86,1.0,.62),(.12,.10,0),W1,bev=.05);bx((.88,.36,.64),(.12,-.12,0),c,bev=.05);put([(x+.12,y,z) for x,y,z in((-.43,.58,-.31),(.43,.58,-.31),(.43,.58,.31),(-.43,.58,.31),(-.43,.95,0),(.43,.95,0))],[(3,2,5,4),(1,0,4,5),(0,3,4),(2,1,5)],W1,False,.04);bx((.86,.13,.05),(.12,1.0,0),c,bev=.02);patte(.12,-.09,.34,.46,W1)
def lait_ic():
    n=set(bpy.context.scene.objects);brique();M_=Matrix.Translation(G(.05,.25,0))@Matrix.Rotation(.45,4,'Y')
    for o in set(bpy.context.scene.objects)-n:o.matrix_world=M_@o.matrix_world
    B([(-.35,-.88,.2,.75,.12,.4),(.45,-.92,.2,.55,.10,.35),(-.95,-.86,.2,.25,.10,.2),(.62,.20,.2,.10,.20,.1),(.66,-.10,.2,.08,.12,.08)],K('#fdfbf4',.08),.03,8,1800)
def pelote():
    c=K('#ff5fa2',.7);c2=K('#ff8fc2',.7);c3=K('#d93b80',.75);el(0,0,0,.80,.80,.80,c3,n=26)
    for k,(ax,ay) in enumerate(((0,0),(.9,.5),(1.7,1.1),(.5,2.1),(2.4,.3))):
        R_=Matrix.Rotation(ax,3,'X')@Matrix.Rotation(ay,3,'Z')
        for j in range(-3,4):
            h=j*.13;r=math.sqrt(.80**2-h*h)+.012;tube([tuple(R_@Vector((r*math.cos(t),h,r*math.sin(t)))) for t in[i/20*TAU for i in range(20)]],.055,c if (j+k)%2 else c2,2,True,6)
    tube([(.55,-.62,.1),(.95,-.86,.2),(1.15,-.62,.25),(1.30,-.80,.2)],.05,c,5,False,7)
def fantome():
    c=K('#eef3ff',.25);n=28;vs=[];L_=[(.0,.86),(.30,.82),(.54,.62),(.64,.30),(.66,-.10),(.70,-.52)]
    for r,y in L_:
        for i in range(n):a=i/n*TAU;w=(.10*math.sin(a*5) if y<-.5 else 0);vs.append((max(.01,r)*math.cos(a),y+w,max(.01,r)*math.sin(a)*.85))
    put(vs,[(k*n+i,(k+1)*n+i,(k+1)*n+(i+1)%n,k*n+(i+1)%n) for k in range(len(L_)-1) for i in range(n)],c,True)
    for k in S2:put([(k*x,y,z) for z in(-.08,.10) for x,y in((.12,.74),(.56,.56),(.50,1.08))],[(0,1,2),(5,4,3),(0,1,4,3),(1,2,5,4),(2,0,3,5)],c,True,.04);el(k*.76,.02,.18,.16,.11,.12,c,0,0,k*.5,14);el(k*.22,.30,.52,.12,.17,.07,N1,n=14);el(k*.19,.36,.585,.04,.05,.02,W1,n=8);el(k*.40,.10,.50,.10,.06,.04,K('#ff9ac0',.4),n=10)
    el(0,.06,.555,.09,.12,.05,N1,n=12)
def grappin():
    m=K('#cfd8ea',.15,.85);tube([(-.95,-.95,-.1),(-.55,-.70,0),(-.42,-.30,.1),(-.05,-.05,.05)],.09,K('#c98a45',.7),5,False,10)
    lat([(0,-.18),(.17,-.18),(.19,-.05),(.15,.18),(0,.20)],Y1,(.02,.02,0),(1,1,0),24);tube([(.05,.05,0),(.34,.34,0)],.095,m,1,False,12)
    for a in(0,2.094,4.189):
        u=Vector((1,1,0)).normalized();v=Vector((1,-1,0)).normalized()*math.cos(a+.5)+Vector((0,0,1))*math.sin(a+.5);b=Vector((.30,.30,0));P=[b,b+u*.38+v*.20,b+u*.42+v*.52,b+u*.12+v*.72,b-u*.10+v*.66];tube([tuple(p) for p in P],lambda t:.095*(1-t*.55),m,5,False,10);e=P[-1];lat([(.10,-.02),(0,.20)],m,tuple(e),tuple(-u-v*.15),10)
def pilote():
    # fusée-souris couchée : le nez vers +z
    g=K('#9aa6c4',.25);lat([(0,-1.0),(.42,-1.0),(.56,-.60),(.60,.0),(.52,.55),(.28,.98),(.0,1.14)],g,(0,0,0),(0,0,1),40);el(0,.0,1.12,.13,.12,.12,K('#ff6f9f',.2),n=14);lat([(.565,-.62),(.60,-.58),(.62,-.40),(.605,-.36)],R1,(0,0,0),(0,0,1),40)
    for k in S2:
        lat([(0,.06),(.24,.05),(.31,0),(.24,-.05),(0,-.05)],g,(k*.42,.62,.10),(k*.15,.1,1),28);lat([(0,.09),(.19,.075),(.20,.05)],K('#ffb0cb',.4),(k*.42,.62,.10),(k*.15,.1,1),24);el(k*.24,.22,.72,.10,.13,.08,W1,-.5,0,0,14);el(k*.23,.22,.79,.055,.08,.04,N1,-.5,0,0,10)
        for d in(-.05,.07):tube([(k*.14,-.06+d*.4,1.02),(k*.66,-.02+d*2.2,.92)],.018,N1,1,False,5)
        put([(k*x,y,z) for y in(-.05,.05) for x,z in((.50,-.30),(1.05,-.78),(1.05,-1.05),(.45,-.85))],[(3,2,1,0),(4,5,6,7)]+[(i,(i+1)%4,4+(i+1)%4,4+i) for i in range(4)],R1,True,.035)
    for r,l,c in((.36,1.0,'#ff5a0a'),(.25,.78,'#ffb01a'),(.14,.5,'#fff3a0')):lat([(0,0),(r*.8,-.03),(r,-.2),(r*.7,-l*.55),(0,-l)],K(c,.4,0,1),(0,0,-.98),(0,0,1),18)
def ressort():
    m=K('#dfe6f3',.12,.9);tube([(.46*math.cos(t),-.52+t*.052,.46*math.sin(t)) for t in[i/12*TAU for i in range(43)]],.085,m,2,False,10)
    lat([(0,-.10),(.62,-.10),(.70,-.03),(.70,.05),(.62,.12),(0,.12)],B1,(0,-.66,0),(0,1,0),48);lat([(0,-.08),(.66,-.08),(.74,.0),(.70,.10),(.55,.17),(0,.19)],R1,(0,.70,0),(0,1,0),48);patte(0,.92,.10,.01,W1)
    el(0,.885,.10,.17,.05,.14,W1,n=14)
    for x,z in((-.24,-.08),(-.09,-.19),(.09,-.19),(.24,-.08)):el(x,.885,z,.07,.05,.09,W1,n=10)
def poisson():
    c=K('#2ec4d6',.2);c2=K('#ff8a1e',.25);el(0,0,.05,.66,.62,.70,c,n=28);el(0,-.16,.10,.58,.48,.64,K('#d9fbff',.25),n=24)
    for k in S2:el(k*.70,-.05,.0,.24,.13,.18,c2,0,0,-k*.5,12);put([(x,k*.34*u+.02,z) for x in(-.06,.06) for u,z in((0,-.55),(1,-1.12),(.45,-1.0))],[(0,1,2),(5,4,3),(0,1,4,3),(1,2,5,4),(2,0,3,5)],c2,True,.03)
    yeux(0,.14,.62,1.0);tube([(-.14,-.20,.70),(0,-.26,.72),(.14,-.20,.70)],.04,N1,2,False,7);lat([(0,0),(.17,0),(.18,.10),(.13,.16),(0,.16)],N1,(0,.58,.0),(0,1,0),20);tube([(0,.72,0),(.06,.88,0),(.20,.98,0),(.34,.96,0)],.04,K('#e8d9b0',.8),4,False,7);boom(.40,1.0,0,.22)
def boom(x,y,z,s):
    for i in range(6):a=i/6*TAU;tube([(x,y,z),(x+s*math.cos(a),y+s*math.sin(a),z)],lambda u:.06*(1-u)+.008,K('#ffd21f',.3,0,1),1,False,6)
    el(x,y,z,.085,.085,.085,K('#fff3a0',.3,0,1),n=10)
def tarte():
    lat([(0,-.62),(.62,-.62),(.86,-.18),(.92,-.14),(.92,-.06),(.84,-.04)],K('#e2a04e',.6),(0,0,0),(0,1,0),40)
    for i in range(22):a=i/22*TAU;el(.86*math.cos(a),-.08,.86*math.sin(a),.12,.09,.12,K('#eeb260',.6),n=8)
    w=K('#fffaf0',.3);B([(0,.02,0,.78,.26,.78)]+[(.46*math.cos(i/7*TAU),.16,.46*math.sin(i/7*TAU),.26,.22,.26) for i in range(7)]+[(0,.34,0,.40,.28,.40),(.02,.58,0,.20,.20,.20)],w,.035,8,3000);el(.02,.84,.04,.17,.17,.17,K('#ff2440',.1),n=18);tube([(.02,.98,.04),(.08,1.14,.0),(.20,1.22,-.02)],.022,K('#3f9a3a',.4),3,False,6)
def tarte_ic():
    n=set(bpy.context.scene.objects);tarte();M_=Matrix.Rotation(.25,4,'Y')
    for o in set(bpy.context.scene.objects)-n:o.matrix_world=M_@o.matrix_world
def pelote_j():
    c=K('#ff5fa2',.7);c2=K('#ff8fc2',.7);el(0,0,0,.80,.80,.80,K('#d93b80',.75),n=16)
    for k,(ax,ay) in enumerate(((0,0),(.9,.5),(1.7,1.1),(.5,2.1),(2.4,.3))):
        R_=Matrix.Rotation(ax,3,'X')@Matrix.Rotation(ay,3,'Z')
        for j in(-1,0,1):h=j*.2;r=math.sqrt(.80**2-h*h)+.012;tube([tuple(R_@Vector((r*math.cos(t),h,r*math.sin(t)))) for t in[i/14*TAU for i in range(14)]],.075,c if (j+k)%2 else c2,1,True,4)
GAME2=dict(px_glace=boule_glace,px_bloc=bloc_glace,px_lait=lait_,px_pelote=pelote_j,px_souris=pilote,px_poisson=poisson,px_orage=nuage)
exec(TAIL.split("if A[0]=='export'")[0])
IC.update(turbo3=(lambda:trois(fusee,.56),(.5,.4,6),2.9,(0,-.12,.1),.0),comete3=(lambda:trois(comete,.60),(-1.8,1.6,5.6),3.0,(.05,-.05,-.1),0),orage=(orage,(.3,.2,6),2.75,(0,-.30,0),0),glace=(glace_ic,(-.6,.6,6),2.15,(0,0,0),0),geant=(geant,(.5,2.2,5.6),2.35,(0,.12,0),0),dore=(dore,(-.8,.3,6),2.45,(0,.08,0),0),aimant=(aimant,(-.6,.7,6),2.35,(0,.16,0),.25),lait=(lait_ic,(.6,1.2,6),2.7,(-.05,.05,0),0),pelote=(pelote,(-.4,1.0,6),2.35,(.14,-.05,0),0),fantome=(fantome,(-.8,.3,6),2.15,(0,.12,0),-.08),grappin=(grappin,(.4,.6,6),2.6,(-.02,-.02,0),0),pilote=(pilote,(-4.0,2.4,4.4),2.9,(0,.08,-.25),0),ressort=(ressort,(.4,2.6,5.4),2.1,(0,.10,0),.0),poisson=(poisson,(-1.8,1.2,5.6),2.35,(.05,.12,-.1),0),creme=(tarte_ic,(.2,2.6,5.4),2.6,(0,.16,0),0))
if A[0]=='export':
    FN.update(GAME2);SZ.update({k:.5 for k in GAME2});s0=open('/home/claude/rallye/blocs.js').read().split('/*P2*/')[0];open('/home/claude/rallye/blocs.js','w').write(s0+'/*P2*/Object.assign(WLD,'+json.dumps({k:export(k) for k in GAME2},separators=(',',':'))+');')
if A[0]=='ic':exec("if 1:\n"+TAIL.split("if A[0]=='ic':")[1].replace("in(A[1:] or IC)","in A[1:]"))
if A[0]=='creme':
    reset();MATS={};random.seed(11);w=K('#fff8ea',.22);L9=[]
    for cx,cy,r in((-1.15,.42,.42),(-.35,.10,.60),(.62,.50,.40),(1.25,.02,.36),(-1.45,-.42,.26),(-.62,-.62,.22),(.30,-.55,.24),(1.05,-.60,.16)):
        L9.append((cx,cy,0,r,r*.9,.16));n=9
        for i in range(n):
            a=i/n*6.283+random.random()*.5;d=r*(.95+random.random()*.45);q=r*(.12+random.random()*.16);L9.append((cx+d*math.cos(a),cy+d*math.sin(a)*.9,0,q,q,.09))
            if random.random()<.45:L9.append((cx+d*1.45*math.cos(a),cy+d*1.4*math.sin(a),0,q*.5,q*.5,.05))
        for k in range(2):x=cx+(random.random()-.5)*r;l=r*(.7+random.random()*.6);L9+=[(x,cy-r*.8-l*u,0,.055,.09,.06) for u in(0,.3,.6)]+[(x,cy-r*.8-l*.8,0,.075,.10,.08)]
    B(L9,w,.022,4,16000);s=bpy.context.scene
    for k,m in MATS.items():m.node_tree.nodes['Principled BSDF'].inputs['Coat Weight'].default_value=.5
    area((-2.6,-3.2,3.6),1.6,210);area((2.6,-2.6,1.0),1.8,70,(1,.9,.75));area((0,-4,-2),3,30)
    cam((0,-8,0),4.0,(0,0,0));s.cycles.samples=40;s.render.resolution_x=1200;s.render.resolution_y=600;s.view_settings.look='None';s.render.filepath=os.path.abspath('o/creme.png');bpy.ops.render.render(write_still=True);Image.open('o/creme.png').save('/home/claude/rallye/ui/creme.webp',quality=88,method=6);print('ok creme')
