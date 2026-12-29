# Pièges des circuits : cristal de glace, crabe, rocher, geyser de lave, panneau
import sys
A8=sys.argv[1:];sys.argv=['x'];src=open('kit.py').read().split("if A and A[0]=='shot'")[0];exec(src);A=A8;A9=A
from mathutils import noise
def stalac():
    # pointe en bas à y=0, racine en haut à y=3.6
    R_=random.Random(2);I=K('#a9e2ff',.07,.05);I2=K('#e9f8ff',.10,.05);I3=K('#62bdf2',.08,.1)
    def cr(x,z,h,r,tx,tz,m,y0=3.6,k=6):
        a0=R_.uniform(0,1);vs=[]
        for t,q in((0,.0),(.16,.30),(.45,.66),(.80,1.0),(1.0,.82)):
            for j in range(k):a=(j+a0)/k*6.28318;vs.append((x+tx*(1-t)+math.cos(a)*r*q*(1+.12*(j%2)),y0-h+h*t,z+tz*(1-t)+math.sin(a)*r*q*(1+.12*(j%2))))
        put(vs,[(i*k+j,i*k+(j+1)%k,(i+1)*k+(j+1)%k,(i+1)*k+j) for i in range(4) for j in range(k)]+[tuple(4*k+j for j in range(k))],m,False)
    cr(0,0,3.6,.78,0,0,I);cr(.58,.18,2.3,.42,.10,.05,I3);cr(-.52,.28,2.0,.38,-.10,.05,I2);cr(.05,-.58,2.6,.40,0,-.08,I2);cr(-.30,-.42,1.4,.30,-.05,-.1,I3);cr(.42,-.40,1.2,.26,.08,-.1,I);cr(.15,.62,1.6,.30,0,.1,I3)
    B([(0,3.62,0,.95,.34,.95),(.6,3.65,.3,.5,.3,.5),(-.55,3.65,-.2,.55,.3,.55)],K('#f4f8ff',.7),.12,2,130)
def crabe():
    r=K('#ff4a26',.28);r2=K('#ffb27a',.4);dk=K('#c92a10',.3)
    B([(0,.86,0,1.12,.52,.78),(0,.98,-.12,.82,.50,.60)],r,.06,4,420);B([(0,.70,.12,.95,.34,.66)],r2,.05,3,160)
    for i,(x,z,q) in enumerate(((-.45,-.1,.15),(.45,-.1,.15),(0,-.35,.18),(-.22,.18,.10),(.25,.2,.11),(.7,-.3,.09),(-.7,-.3,.09))):el(x,1.44-.22*(x*x+z*z),z,q,.055,q,r2,n=10)
    for k in S2:
        tube([(k*.30,1.20,.55),(k*.34,1.55,.66),(k*.34,1.75,.68)],.075,r,3,False,8);el(k*.34,1.92,.70,.24,.26,.23,W,n=16);el(k*.33,1.92,.885,.13,.15,.075,BLK,n=12);el(k*.29,1.99,.945,.045,.05,.03,W,n=6)
        tube([(k*.10,2.08,.86),(k*.34,2.17,.90),(k*.60,2.30,.78)],.06,dk,3,False,6)
    P=[(-.26,.86,.76),(-.12,.76,.82),(0,.73,.83),(.12,.76,.82),(.26,.86,.76)];tube(P,.04,BLK,3,False,6)
def pattes(side):
    r=K('#f0401e',.3);dk=K('#c92a10',.3)
    for i in range(4):
        if (i+(side>0))%2:continue
        for k in S2:
            z=-.55+.34*i+(.17 if k>0 else 0);a=(i-1.5)*.28;tube([(k*.85,.72,z*.8),(k*1.42,1.02,z+a*.5),(k*1.72,.52,z+a*.8),(k*1.86,.02,z+a)],lambda u:.125*(1-u*.72),r,4,False,8);el(k*1.42,1.02,z+a*.5,.14,.14,.14,dk,n=8)
def pince():
    # épaule en 0,0,0 ; s'étend vers +x
    r=K('#ff4a26',.28);r2=K('#ffc9a0',.4)
    tube([(0,0,0),(.36,.18,.24),(.62,.42,.42)],.13,r,4,False,9);B([(.78,.70,.50,.34,.42,.26),(.70,.55,.46,.24,.26,.22)],r,.05,3,190)
    for s,l in((1,.62),(-1,.5)):
        P=[(.78+s*.16,.92,.52),(.78+s*.36,1.18,.54),(.78+s*.26,1.42,.55),(.78+s*.05,1.56,.55)];tube(P,lambda u:.17*(1-u*.8),r,4,False,9)
        for i in range(3):lat([(.05,0),(0,.09)],r2,(.78+s*(.20-.02*i),1.05+.14*i,.54),(-s,0,0),6)
def boulet():
    n=26;h=16;vs=[];m=K('#b4734a',.9)
    def rr(d):q=noise.noise(d*1.4+Vector((3,1,2)))*.26+noise.noise(d*3.1)*.13+noise.noise(d*7)*.05;c=noise.voronoi(d*2.1)[0];return 1.72*(1+q-.16*max(0,.10-(c[1]-c[0]))/.10)
    for i in range(1,h):
        for j in range(n):a=j/n*6.28318;t=i/h*math.pi;d=Vector((math.sin(t)*math.cos(a),math.cos(t),math.sin(t)*math.sin(a)));vs.append(tuple(d*rr(d)))
    vs+=[tuple(Vector((0,1,0))*rr(Vector((0,1,0)))),tuple(Vector((0,-1,0))*rr(Vector((0,-1,0))))];q=(h-1)*n
    fs=[(i*n+j,i*n+(j+1)%n,(i+1)*n+(j+1)%n,(i+1)*n+j) for i in range(h-2) for j in range(n)]+[(q,j,(j+1)%n) for j in range(n)]+[(q+1,(h-2)*n+j,(h-2)*n+(j+1)%n) for j in range(n)];put(vs,fs,m,True)
    R_=random.Random(3)
    for i in range(9):d=Vector((R_.gauss(0,1),R_.gauss(0,1),R_.gauss(0,1))).normalized();p=d*1.66;s=R_.uniform(.18,.36);B([(p.x,p.y,p.z,s,s*.9,s)],K('#d9a274' if i%2 else '#8a5232',.9),.12,2,34)
def cratere():
    R_=random.Random(6);k=K('#2a2226',.85);k2=K('#40343a',.8);lat([(0,.05),(1.05,.05),(1.32,.02)],K('#ff6a10',.4,0,1),(0,0,0),(0,1,0),20)
    for i in range(15):a=i/15*6.28318+R_.uniform(-.1,.1);r=R_.uniform(.24,.40);B([(1.38*math.cos(a),.02,1.38*math.sin(a),r,r*.55,r*.85)],k if i%3 else k2,.16,2,40)
    for i in range(6):
        a=i*1.05+.3;P=[(1.5*math.cos(a),.03,1.5*math.sin(a)),(2.0*math.cos(a+.12),.03,2.0*math.sin(a+.12)),(2.45*math.cos(a-.05),.03,2.45*math.sin(a-.05))];tube(P,lambda u:.055*(1-u*.85),K('#ff7a18',.4,0,1),3,False,5)
def jet():
    # colonne de lave, hauteur 1 (étirée par le jeu), sommet en couronne
    n=18;P=[(.92,0),(.80,.06),(.62,.22),(.52,.42),(.50,.60),(.62,.76),(.84,.88),(.80,.97),(.46,1.0),(0,.95)];C_=['#ff3a06','#ff4a08','#ff5f0c','#ff7a12','#ff9420','#ffb034','#ffcc50','#ffe27a','#ffe88a']
    for i in range(len(P)-1):
        vs=[]
        for r,y in P[i:i+2]:
            for j in range(n):a=j/n*6.28318+y*1.5;q=r*(1+.16*math.sin(a*4+y*5)*(y>.03));vs.append((q*math.cos(a),y+(.035*math.sin(a*3) if .7<y<.99 else 0),q*math.sin(a)))
        put(vs,[(j,(j+1)%n,n+(j+1)%n,n+j) for j in range(n)],K(C_[i],.4,0,1))
    for i in range(9):a=i*.698;r=1.05+.14*(i%3);y=.62+.10*(i%4);el(r*math.cos(a),y,r*math.sin(a),.13,.030,.13,K('#ffae30',.4,0,1),n=7)
def panneau():
    # visible côté -z ; losange jaune, point d'exclamation en relief
    lat([(.09,-1.2),(.09,2.0)],CHR,(0,0,.05),(0,1,0),8);lat([(0,-1.2),(.34,-1.2),(.34,-.05),(.2,.08),(.09,.1)],GUN,(0,0,.05),(0,1,0),12)
    for s,z,m in((1.12,.0,GUN),(1.05,-.05,K('#ffc21a',.35)),(.90,-.075,NAVY),(.83,-.095,K('#ffd02a',.35))):
        P=[]
        for q in range(4):
            a=q*math.pi/2;c=(math.cos(a)*s*.88,math.sin(a)*s*.88)
            for t in(-.5,0,.5):P.append((c[0]+math.cos(a+t)*s*.12,2.75+c[1]+math.sin(a+t)*s*.12))
        put([(x,y,z+d) for d in(-.03,.03) for x,y in P],[tuple(range(12)),tuple(range(23,11,-1))]+[(i,(i+1)%12,12+(i+1)%12,12+i) for i in range(12)],m,False)
    put([(x,y,z) for z in(-.20,-.10) for x,y in((-.15,3.30),(.15,3.30),(.075,2.62),(-.075,2.62))],[(0,1,2,3),(7,6,5,4)]+[(i,(i+1)%4,4+(i+1)%4,4+i) for i in range(4)],NAVY,False);lat([(.12,0),(.12,.08),(0,.10)],NAVY,(0,2.40,-.10),(0,0,-1),14)
    for k in S2:lat([(.17,-.06),(.17,.04),(.10,.12),(0,.14)],K('#ff7a10',.3,0,1),(k*.72,3.62,0),(0,0,-1),12)
def cible():
    # repère au sol : anneau et flèches
    for r0,r1 in((1.32,1.52),(.86,.96)):
        n=32;vs=[(r*math.cos(j/n*6.28318),.03,r*math.sin(j/n*6.28318)) for r in(r0,r1) for j in range(n)];put(vs,[(j,(j+1)%n,n+(j+1)%n,n+j) for j in range(n)],W,False)
    for i in range(4):a=i*math.pi/2;c,s=math.cos(a),math.sin(a);T=lambda x,y:(c*x-s*y,.035,s*x+c*y);put([T(1.75,-.24),T(1.75,.24),T(1.22,0)],[(0,1,2)],W,False)
FP=dict(stalac=stalac,crabe=crabe,pattesA=lambda:pattes(-1),pattesB=lambda:pattes(1),pince=pince,boulet=boulet,cratere=cratere,jet=jet,panneau=panneau,cible=cible)
FN.update(FP);SZ.update({k:.8 for k in FP});KIT_=FP;VIEW=dict(stalac=((-3,-7,1),6),panneau=((-2,7,1),6),boulet=((-3,-6,3),5.5),crabe=((-2.5,-6,2.5),5.2),cratere=((-3,-5,4),6),jet=((-3,-6,1),4),cible=((-1,-3,5),4.5))
def pr(nm):FN[nm]()
if A[0]=='shot':
    FN['crabe_t']=lambda:(crabe(),pattes(-1),pattes(1))
    exec("KIT_=['stalac','crabe_t','pince','boulet','cratere','jet','panneau','cible']\n"+"if 1:\n"+open('kit.py').read().split("if A and A[0]=='shot':\n")[1].split("if A and A[0]=='export'")[0].replace("nm in(A[1:] or KIT_)","nm in KIT_").replace("yc={","yc={'stalac':1.8,'panneau':1.8,'jet':.5,'crabe_t':1,"))
else:
    J_={k:export(k) for k in FP};open('/home/claude/rallye/pieges.js','w').write('Object.assign(WLD,'+json.dumps(J_,separators=(',',':'))+');')
