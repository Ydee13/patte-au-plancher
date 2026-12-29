# Kit de piste : pièces droites, que le jeu courbe le long de la route. x travers, y haut, z avant.
import sys
A9=sys.argv[1:];sys.argv=['x','none']
_s=open('world.py').read().split("if A[0]=='shot'")[0].replace("kd==1","1<=kd<1.5");exec(_s);A=A9
def sl(i,r=.3,m=.05):return K('#ffffff',r,m,round(2.05+.05*i,2))
def gl(i):return K('#ffffff',.3,0,round(1.05+.05*i,2))
NAVY=K('#1b2440',.4);CHR=K('#d7dde8',.18,.9);GUN=K('#2b303c',.35,.6);RUB=K('#14151b',.8)
def rub(P,z0,z1,nz,m,cap=True,sm=False):
    """profil fermé extrudé le long de z"""
    n=len(P);vs=[(x,y,z0+(z1-z0)*i/nz) for i in range(nz+1) for x,y in P];fs=[(i*n+j,i*n+(j+1)%n,(i+1)*n+(j+1)%n,(i+1)*n+j) for i in range(nz) for j in range(n)]
    if cap:fs+=[tuple(range(n)),tuple(nz*n+j for j in range(n))[::-1]]
    return put(vs,fs,m,sm)
def box2(x0,x1,y0,y1,b=.03):return[(x0+b,y0),(x1-b,y0),(x1,y0+b),(x1,y1-b),(x1-b,y1),(x0+b,y1),(x0,y1-b),(x0,y0+b)]
def dal(P,y0,y1,m,b=.05,nz=1):
    """plaque biseautée : contour (x,z) -> relief"""
    n=len(P);c=(sum(p[0] for p in P)/n,sum(p[1] for p in P)/n);L=[]
    for i in range(n):
        a,q,d=Vector(P[i-1]),Vector(P[i]),Vector(P[(i+1)%n]);u=(q-a).normalized();w=(d-q).normalized();k=(u+w).normalized() if (u+w).length>.01 else u;nn=Vector((-k.y,k.x));s=1/max(.4,abs(nn.dot(Vector((-u.y,u.x)))));L.append(nn*s)
    ar=sum(P[i-1][0]*P[i][1]-P[i][0]*P[i-1][1] for i in range(n));g=1 if ar>0 else -1
    vs=[(x,y0,z) for x,z in P]+[(x+g*L[i].x*b,y1,z+g*L[i].y*b) for i,(x,z) in enumerate(P)];return put(vs,[(i,(i+1)%n,n+(i+1)%n,n+i) for i in range(n)]+[tuple(range(n,2*n))],m,False)
def chevron(z,w,t,rise,y0,y1,m,b=.08,n=4):
    """flèche large, découpée en travers pour pouvoir épouser la courbe"""
    X=[-w+2*w*i/(2*n) for i in range(2*n+1)];f=lambda x:rise*(1-abs(x)/w);vs=[];q=len(X)
    for x in X:
        e=b*(1 if abs(x)<w-.01 else 0);xx=x if abs(x)<w-.01 else x-math.copysign(b,x);vs+=[(x,y0,z+f(x)),(xx,y1,z+f(x)+b),(xx,y1,z+f(x)+t-b),(x,y0,z+f(x)+t)]
    return put(vs,[(4*i+j,4*i+j+1,4*i+j+5,4*i+j+4) for i in range(q-1) for j in range(3)]+[(0,1,2,3),tuple(4*(q-1)+j for j in(3,2,1,0))],m,False)
# ---------------------------------------------------------------- looping : 12 m
def loop_seg():
    L_=12.;N=9
    for h in(0,1):
        z0=h*6+.04;z1=z0+5.92
        rub(box2(-4.72,4.72,-.16,.0,.03),z0,z1,8,sl(h,.24))
    for k in S2:
        rub([(k*x,y) for x,y in((4.78,-.16),(4.78,.015),(5.12,.015),(5.12,-.16))],0,L_,N,GUN,False);rub([(k*x,y) for x,y in((5.12,-.16),(5.12,.03),(5.60,.03),(5.60,-.16))],0,L_,N,W,False);rub([(k*x,y) for x,y in((5.60,-.2),(5.60,.05),(5.70,.12),(6.35,.16),(6.62,.10),(6.62,-.2))],0,L_,N,sl(3,.25),False)
        for i in range(4):z=1.5+3*i;lat([(0,.05),(.13,.045),(.18,-.02)],CHR,(k*6.0,.145,z),(k*.05,1,0),7)
        # supports du boudin lumineux
        for i in range(4):
            z=1.5+3*i;P=[(6.30,-.05),(6.95,-.35),(7.42,-.20),(7.52,.18),(7.40,.20),(7.28,-.08),(6.92,-.18),(6.36,.08)];vs=[(k*x,y,z+d) for d in(-.16,.16) for x,y in P];n=8;put(vs,[tuple(range(8)),tuple(range(15,7,-1))]+[(j,(j+1)%8,8+(j+1)%8,8+j) for j in range(8)],CHR,False)
    for i,z in enumerate((.35,4.35,8.35)):chevron(z,3.3,1.75,1.45,-.01,.05,gl(2),.10)
    for z in(2.45,6.45,10.45):chevron(z,3.3,.62,1.45,-.01,.04,W,.07)
    # coque : panneaux bombés, nervures et hublots
    pr=[(-7.0,-.12),(-6.9,-.62),(-6.2,-1.15),(-4.8,-1.6),(-2.6,-1.88),(0,-1.96),(2.6,-1.88),(4.8,-1.6),(6.2,-1.15),(6.9,-.62),(7.0,-.12)]
    for h in range(4):
        z0=h*3+.10;z1=h*3+2.90;vs=[];nz=3
        for i in range(nz+1):
            f=i/nz;e=.05*math.sin(f*math.pi)**.4
            for x,y in pr:s=1+e/7;vs.append((x*s,y*s-e*.6,z0+(z1-z0)*f))
        q=len(pr);put(vs,[(i*q+j,i*q+j+1,(i+1)*q+j+1,(i+1)*q+j) for i in range(nz) for j in range(q-1)],sl(3 if h%2 else 4,.22),True)
        z=h*3;vs=[(x*r,y*r-(r-1)*1.2,z+d) for d,r in((-.14,1.0),(-.12,1.035),(.12,1.035),(.14,1.0)) for x,y in pr];put(vs,[(i*q+j,i*q+j+1,(i+1)*q+j+1,(i+1)*q+j) for i in range(3) for j in range(q-1)],CHR,True)
        for x,y,nx,ny in((-4.75,-1.66,-.28,-1),(4.75,-1.66,.28,-1),(0,-2.02,0,-1)):lat([(.46,-.06),(.44,.09),(.30,.07)],CHR,(x,y,h*3+1.5),(nx,ny,0),10);lat([(.31,.06),(0,.13)],gl(2),(x,y,h*3+1.5),(nx,ny,0),10)
def loop_rim():
    n=10;vs=[]
    for i in range(17):
        for j in range(n):a=j/n*6.28318;vs.append((7.06+.46*math.cos(a),.34+.46*math.sin(a),i*.75))
    put(vs,[(i*n+j,i*n+(j+1)%n,(i+1)*n+(j+1)%n,(i+1)*n+j) for i in range(16) for j in range(n)],W)
def loop_leg():
    # colonne z 0 (sol) à 1 (piste) ; rayon multiplié par le jeu
    n=14;vs=[];Z=[0,.05,.1,.2,.3,.4,.5,.6,.7,.8,.9,1]
    for z in Z:
        for j in range(n):a=j/n*6.28318;vs.append((math.cos(a),math.sin(a),z))
    put(vs,[(i*n+j,i*n+(j+1)%n,(i+1)*n+(j+1)%n,(i+1)*n+j) for i in range(len(Z)-1) for j in range(n)],sl(3,.2))
    for z in(.07,.36,.66,.93):
        vs=[(r*math.cos(j/n*6.28318),r*math.sin(j/n*6.28318),z+d) for r,d in((.98,-.016),(1.10,-.012),(1.10,.012),(.98,.016)) for j in range(n)];put(vs,[(i*n+j,i*n+(j+1)%n,(i+1)*n+(j+1)%n,(i+1)*n+j) for i in range(3) for j in range(n)],sl(4,.2) if .1<z<.9 else CHR)
def loop_base():
    lat([(0,-1.5),(2.9,-1.5),(2.9,-.1),(2.75,.12),(2.2,.20),(2.1,.55),(1.75,.95),(1.62,1.35),(1.4,1.4)],sl(4,.25),(0,0,0),(0,1,0),24);lat([(2.92,-.12),(3.05,-.02),(2.92,.10)],GOLD,(0,0,0),(0,1,0),24)
    for i in range(8):a=i/8*6.283;lat([(0,.16),(.10,.15),(.15,.06),(.16,0)],CHR,(2.48*math.cos(a),.17,2.48*math.sin(a)),(0,1,0),8);lat([(0,.03),(.11,.03),(.13,0)],gl(2),(1.93*math.cos(a+.39),.75,1.93*math.sin(a+.39)),(math.cos(a),.9,math.sin(a)),8)
def loop_joint():
    el(0,0,0,1.25,1.25,1.25,sl(4,.2),n=18);ring(1.27,.12,(0,0,0),CHR,n=22,v=6);ring(1.27,.09,(0,0,0),GOLD,math.pi/2,0,22,6)
# ---------------------------------------------------------------- vibreur : 4 m, bord à x=8
def kerb():
    for i in range(2):
        z0=i*2+.03;z1=z0+1.94;P=[(7.98,-.14),(8.04,.055),(8.20,.135),(8.55,.150),(8.95,.10),(9.22,-.02),(9.30,-.34)];n=len(P);vs=[]
        for z,s in((z0,0),(z0+.07,1),(z1-.07,1),(z1,0)):vs+=[(x,y-(0 if s else .035),z) for x,y in P]
        put(vs,[(a*n+j,a*n+j+1,(a+1)*n+j+1,(a+1)*n+j) for a in range(3) for j in range(n-1)]+[tuple(range(n)),tuple(3*n+j for j in range(n))[::-1]],sl(i,.42),False)
# ---------------------------------------------------------------- barrière : 4 m, x=0
def rail():
    for i in range(2):
        z0=i*2+.04;z1=z0+1.92;P=[(-.30,-.35),(-.30,.10),(-.24,.18),(-.15,.52),(-.14,.72),(-.09,.80),(.09,.80),(.14,.72),(.15,.52),(.24,.18),(.30,.10),(.30,-.35)];n=len(P);vs=[]
        for z,s in((z0,.90),(z0+.09,1),(z1-.09,1),(z1,.90)):vs+=[(x*s,y if y<0 else y*(.97 if s<1 else 1),z) for x,y in P]
        put(vs,[(a*n+j,a*n+j+1,(a+1)*n+j+1,(a+1)*n+j) for a in range(3) for j in range(n-1)]+[tuple(range(n)),tuple(3*n+j for j in range(n))[::-1]],sl(i,.35),True,0)
        for k in S2:put([(k*(x+.008),y,z) for z in(z0+.35,z1-.35) for x,y in((.236,.20),(.152,.50))],[(0,1,3,2)],sl(1-i,.35),False)
        lat([(.085,0),(.085,.05),(.06,.10),(0,.115)],gl(2),(0,.80,z0+.96),(0,1,0),10);lat([(.115,-.01),(.12,.025),(.085,.03)],CHR,(0,.80,z0+.96),(0,1,0),10)
    tube([(0,.62,0),(0,.62,4)],.045,CHR,1,False,6)
# ---------------------------------------------------------------- tremplin : z 0..21.4, x ±6.9
def ramp():
    L_=21.4;w=6.9;N=22;D_=K('#232b47',.35,.25);D2=K('#323d62',.35,.25)
    for i in range(N):z0=i*L_/N+.02;z1=z0+L_/N-.04;rub(box2(-w+.95,w-.95,-.12,.03,.02),z0,z1,1,D_ if i%2 else D2)
    for k in S2:
        for i in range(11):
            z0=i*L_/11+.02;z1=z0+L_/11-.04;rub([(k*x,y) for x,y in((w-.92,-.12),(w-.92,.06),(w-.80,.14),(w-.20,.14),(w,.04),(w,-.30))],z0,z1,2,sl(i%2,.3));
        for i in range(10):z=1.4+2*i;lat([(.15,0),(.16,.05),(.12,.075)],CHR,(k*(w-.5),.135,z),(0,1,0),9);lat([(.125,.03),(.07,.08),(0,.09)],gl(2),(k*(w-.5),.135,z),(0,1,0),9)
        tube([(k*(w+.02),.10,z*L_/12) for z in range(13)],.085,CHR,1,False,6)
    C_=['#ff5a0a','#ff7a12','#ff9a1a','#ffbb2c','#ffde52']
    for i,c in enumerate(C_):z=1.0+i*4.0;chevron(z-.10,4.75,2.25,2.3,.02,.055,W,.08,5);chevron(z,4.55,2.0,2.2,.03,.11,K(c,.3,0,1),.11,5)
    # nez du tremplin : tôle, treillis
    rub(box2(-w+.2,w-.2,-.34,-.10,.05),L_-.30,L_+.02,1,CHR)
    for i in range(12):x=-w+.55+i*(2*w-1.1)/11;lat([(0,.05),(.09,.045),(.11,0)],gl(2),(x,-.20,L_+.02),(0,0,1),8)
def ramp_back():
    # face arrière : x ±6.9, y -1 (sol) .. 0 (nez) ; hauteur étirée par le jeu
    w=6.8
    for i in range(8):x=-w+i*2*w/7;tube([(x,-1,0),(x,-.02,0)],.11,CHR,1,False,7)
    for i in range(7):
        x0=-w+i*2*w/7;x1=x0+2*w/7;tube([(x0,-.98,-.05),(x1,-.06,-.05)],.06,sl(0,.3),1,False,6);tube([(x1,-.98,-.12),(x0,-.06,-.12)],.06,sl(0,.3),1,False,6)
    for y in(-.05,-.95):tube([(-w,y,0),(w,y,0)],.12,CHR,1,False,7)
    put([(-w,-1,-.2),(w,-1,-.2),(w,0,-.2),(-w,0,-.2)],[(0,1,2,3)],K('#141a2e',.7),False)
# ---------------------------------------------------------------- pont : 8 m
def pont(m1,m2,m3,plank):
    R_=random.Random(3)
    for i in range(12):
        z0=i*8/12+.02;z1=z0+8/12-.04;j=R_.uniform(-.012,.012);n=3
        for q in range(n):
            a=-9.0+q*6+.02+(.8 if i%2 else 0)*(q>0);b=-9.0+(q+1)*6-.02+(.8 if i%2 else 0)*(q<2);rub(box2(a,b,-.14,.03+j+R_.uniform(-.008,.008),.02),z0,z1,1,(m1,m2)[R_.random()<.45])
            for x in(a+.22,b-.22):lat([(0,.022),(.06,.01)],m3,(x,.03+j,(z0+z1)/2),(0,1,0),5)
    for k in S2:
        rub([(k*x,y) for x,y in((9.0,-.95),(9.0,.14),(9.42,.14),(9.42,-.95))],0,8,4,m3);rub([(k*x,y) for x,y in((5.6,-1.45),(5.6,-.16),(6.1,-.16),(6.1,-1.45))],0,8,4,m3)
        for i in range(4):z=1+2*i;lat([(0,.05),(.07,.045),(.09,0)],CHR,(k*9.43,-.35,z),(k,0,0),8)
    for z in(2,6):rub(box2(-9.3,9.3,-1.35,-.55,.05),z-.22,z+.22,1,m3);tube([(-5.8,-1.2,z),(5.8,-.6,z+1.9)],.09,m3,1,False,6);tube([(5.8,-1.2,z),(-5.8,-.6,z+1.9)],.09,m3,1,False,6)
def pont_bois():pont(K('#a8743f',.75),K('#8f5e30',.8),K('#5d3a1e',.8),1)
def pont_pierre():
    pont(K('#4a4654',.7),K('#3b3744',.75),K('#25222c',.55,.5),1);g=K('#ff6a1e',.3,0,1)
    for k in S2:
        for i in range(8):bx((.07,.05,.72),(k*8.72,.055,.5+i),g,bev=0)
def pile():
    # pilier : y 0 (tête) .. -1 (pied) étiré ; x,z en mètres
    for k in(0,):
        n=12;P=[(.95,-1),(.78,-.85),(.66,-.5),(.62,-.12),(.72,-.05),(.95,-.02),(1.05,0)];lat(P,K('#8d929e',.7),(0,0,0),(0,1,0),n)
        for y in(-.3,-.6):lat([(.68,y-.012),(.80,y-.008),(.80,y+.008),(.68,y+.012)],K('#5e6370',.6),(0,0,0),(0,1,0),n)
# ---------------------------------------------------------------- tunnel de verre : anneau, poissons, coraux
def anneau():
    R0,T0=9.3,8.2;P=lambda a,e:(math.cos(a)*(R0+e),math.sin(a)*(T0+e));n=24;vs=[]
    for e,z in((-.10,-.32),(-.22,-.20),(-.22,.20),(-.10,.32),(.18,.32),(.18,-.32)):
        for i in range(n+1):x,y=P(math.pi*i/n,e);vs.append((x,y,z))
    q=n+1;put(vs,[(a*q+i,a*q+i+1,((a+1)%6)*q+i+1,((a+1)%6)*q+i) for a in range(6) for i in range(n)],K('#cfe6ee',.2,.7))
    vs=[]
    for z in(-.09,.09):
        for i in range(n+1):x,y=P(math.pi*i/n,-.245);vs.append((x,y,z))
    put(vs,[(i,i+1,q+i+1,q+i) for i in range(n)],K('#7fe8ff',.3,0,1),False)
    for i in range(9):a=math.pi*(i+.5)/9;x,y=P(a,-.24);[lat([(0,.05),(.05,.045),(.07,0)],CHR,(x,y,z),(-math.cos(a),-math.sin(a),0),6) for z in S2 for z in(z*.2,)]
    for k in S2:bx((.9,.7,1.1),(k*9.35,.15,0),K('#3b8fa8',.3,.5),bev=.08);lat([(.2,0),(.22,.05),(.12,.12),(0,.13)],K('#7fe8ff',.3,0,1),(k*8.88,.25,0),(-k,0,0),12)
def poisson(c1,c2,c3,h=.55,l=1.0):
    B([(0,0,.12,.17,h*.52,l*.42),(0,0,-.18,.12,h*.36,l*.34),(0,-.01,.42,.10,h*.26,.16)],K(c1,.35),.03,4,170)
    for z in(.12,-.14):el(0,0,z,.178-(.04 if z<0 else 0),h*(.50 if z>0 else .40),.055,K(c2,.35),n=10)
    fin=lambda P,w=.012:put([(x,y,z) for x in(-w,w) for y,z in P],[tuple(range(len(P))),tuple(range(2*len(P)-1,len(P)-1,-1))]+[(i,(i+1)%len(P),len(P)+(i+1)%len(P),len(P)+i) for i in range(len(P))],K(c3,.4),False)
    fin([(0,-.42),(.26,-.80),(.30,-.92),(.10,-.78),(0,-.72),(-.10,-.78),(-.30,-.92),(-.26,-.80)]);fin([(h*.42,.22),(h*.80,-.10),(h*.62,-.30),(h*.34,-.22)]);fin([(-h*.42,.10),(-h*.70,-.14),(-h*.34,-.20)])
    for k in S2:el(k*.105,.05,.42,.035,.06,.06,W,n=8);el(k*.125,.05,.435,.022,.034,.034,BLK,n=6);put([(k*.15,-.04,.16),(k*.36,-.16,-.06),(k*.34,-.04,-.10),(k*.15,.03,.08)],[(0,1,2,3)],K(c3,.4),False)
def pois0():poisson('#ff8a1e','#ffffff','#ff5a1e')
def pois1():poisson('#2f7bff','#ffd23a','#ffd23a',.72,.85)
def pois2():poisson('#ff5a8e','#ffe0ec','#b43cff',.42,1.15)
def corail0():
    R_=random.Random(5);c=K('#ff5a7a',.6);c2=K('#ffb0bd',.6)
    def go(p,d,l,r,n):
        e=p+d*l;tube([tuple(p),tuple((p+e)/2+Vector((R_.uniform(-.05,.05),0,R_.uniform(-.05,.05)))),tuple(e)],lambda u:r*(1-.25*u),c,2,False,5)
        if n==0:el(*e,r*1.0,r*1.0,r*1.0,c2,n=5);return
        for k in range(2+(R_.random()<.35)):a=R_.uniform(0,6.28);go(e,(d+Vector((math.cos(a),R_.uniform(.1,.5),math.sin(a)))*.75).normalized(),l*.74,r*.74,n-1)
    for i in range(3):a=i*2.1;go(Vector((math.cos(a)*.15,-.1,math.sin(a)*.15)),Vector((math.cos(a)*.35,1,math.sin(a)*.35)).normalized(),.72,.13,2)
def corail1():
    for i,(x,z,r,h) in enumerate(((0,0,.42,1.3),(.55,.2,.30,.85),(-.45,.35,.34,1.0),(.1,-.55,.28,.7),(-.35,-.35,.22,.5))):c=K('#ffb02e' if i%2 else '#ff8a3c',.6);lat([(r*.7,-.2),(r*.85,h*.4),(r,h*.9),(r*.92,h),(r*.7,h*.98),(r*.6,h*.6)],c,(x,0,z),(x*.3,1,z*.3),12);[el(x+(x*.3)*h*.9+r*.8*math.cos(a),h*.98,z+r*.8*math.sin(a)+z*.27*h,.05,.05,.05,K('#fff0b0',.5),n=5) for a in[j*1.05 for j in range(6)]]
def corail2():
    # éventail et algues
    for i in range(7):a=-1.1+i*.37;tube([(0,0,0),(.4*math.sin(a),.6*math.cos(a),0),(.9*math.sin(a),1.3*math.cos(a)+.1,.05*(i%2))],lambda u:.05*(1-u)+.02,K('#a04bff',.6),4,False,6);[tube([(.9*t*math.sin(a),1.35*t*math.cos(a),0),(.9*t*math.sin(a)+.16*math.cos(a+.6),1.35*t*math.cos(a)+.16,0)],.018,K('#c98bff',.6),1,False,4) for t in(.5,.72,.9)]
    for i in range(6):
        x,z=.7*math.cos(i*1.9),.6*math.sin(i*1.9);h=1.0+.4*(i%3);P=[(x+.10*math.sin(j*1.3+i),h*j/6,z+.08*math.cos(j*1.1+i)) for j in range(7)];vs=[(p[0]+s*(.07*(1-j/7)+.015),p[1],p[2]) for j,p in enumerate(P) for s in S2];put(vs,[(2*j,2*j+1,2*j+3,2*j+2) for j in range(6)],K('#2fbf6a',.6),True)
# ---------------------------------------------------------------- tunnel de roche : 24 m, répétable
def nz(a,z,s,L_=24.):
    from mathutils import noise
    t=z/L_*6.28318;return noise.noise(Vector((a*s*1.3,math.cos(t)*s*1.2+7,math.sin(t)*s*1.2+a*.7)))
def tunnel(kind):
    ice=kind=='glace';NA=30;NZ=24;rk=K('#8fc4ee' if ice else '#c9b2a2',.18 if ice else .9,.05 if ice else 0);rk2=K('#f1f6ff' if ice else '#e6cdb8',.8);out=[]
    vs=[]
    for i in range(NZ+1):
        z=i;zz=i%NZ
        for j in range(NA+1):
            a=math.pi*j/NA;n=nz(a*2.2,zz,1.0)*1.3+nz(a*4.5,zz,2.3)*.75+nz(a*9,zz,4.6)*.32;f=.55+.45*math.sin(a);r=max(-.35,n*1.15)*f;vs.append((math.cos(a)*(10.7+r),-1+math.sin(a)*(9.9+r),z))
    q=NA+1;put(vs,[(i*q+j,i*q+j+1,(i+1)*q+j+1,(i+1)*q+j) for i in range(NZ) for j in range(NA)],rk,not not ice)
    vs=[];NO=22
    for i in range(NZ//2+1):
        zz=(i*2)%NZ
        for j in range(NO+1):
            a=math.pi*j/NO;n=nz(a*1.6+9,zz,.7)*3.4+nz(a*3.6+4,zz,1.7)*1.6+nz(a*8,zz,3.6)*.7;vs.append((math.cos(a)*(14.6+n),-3+math.sin(a)*(14.3+n*.9),i*2))
    q=NO+1;put(vs,[(i*q+j,i*q+j+1,(i+1)*q+j+1,(i+1)*q+j) for i in range(NZ//2) for j in range(NO)],rk2,not not ice)
    R_=random.Random(8)
    if ice:
        for i in range(26):
            z=R_.uniform(.4,23.6);a=R_.uniform(.55,2.6);r=10.3;x,y=math.cos(a)*r,-1+math.sin(a)*9.6;h=R_.uniform(.7,2.6);lat([(0,-h),(.05,-h*.8),(.14,-h*.4),(.26*(.5+h*.3),0),(.2,.35)],K('#d6f0ff',.06,.1),(x,y,z),(0,1,0),7)
        for i in range(9):
            k=S2[i%2];z=1.4+2.6*i;[lat([(.0,.0),(.24*s,.1),(.26*s,h*.7),(0,h)],K('#7fdcff',.08,0,0),(k*(9.9+.25*c),-.6,z+.5*c),(-k*(.35+.2*c),1,.3*c),6) for c,s,h in((0,1,1.9),(1,.7,1.2),(-1,.8,1.4))]
        g=K('#7fd8ff',.3,0,1)
    else:
        w1,w2=K('#8a5a30',.85),K('#6a4222',.9)
        for z in(4,12,20):
            for k in S2:tube([(k*9.75,-1.2,z),(k*9.6,3.2,z),(k*7.6,6.7,z)],.30,w1,3,False,8);bx((.9,.35,.7),(k*9.6,3.3,z),w2,bev=.05)
            tube([(-8.0,6.5,z),(0,7.9,z),(8.0,6.5,z)],.32,w2,3,False,8);[bx((.10,.5,.72),(x,7.55-abs(x)*.12,z),K('#3b3f4a',.5,.7),bev=.02) for x in(-3.2,3.2)]
        for k in S2:tube([(k*8.4,6.0,z) for z in(4,8,12,16,20)],.05,K('#22242c',.6),3,False,5)
        for i in range(12):k=S2[i%2];z=R_.uniform(.5,23.5);r=R_.uniform(.35,.8);B([(k*10.0,-.6,z,r,r*.8,r),(k*9.9,-.4,z+r*.5,r*.6,r*.6,r*.6)],rk2,.12,2,60)
        g=K('#ffb04a',.3,0,1)
    for z in(3,9,15,21):
        for k in S2:
            bx((.24,.9,.34),(k*9.42,3.4,z),GUN if not ice else CHR,(0,0,k*.12),.05);el(k*9.24,3.4,z,.13,.32,.16,g,0,0,k*.12,10)
def portail(kind):
    # entrée : arche sculptée, z=0 face ; vers l'extérieur z négatif
    from mathutils import noise
    ice=kind=='glace';R_=random.Random(4);m=K('#e9f3ff' if ice else '#e6cdb8',.6 if ice else .9);NA=46;NB=13;vs=[]
    for i in range(NB+1):
        b=i/NB;t=math.pi*(1-b);rr=13.4+3.1*math.cos(t)+.9*b;zz=1.6-3.6*math.sin(math.pi*b)**.8
        for j in range(NA+1):
            a=math.pi*(j/NA*1.06-.03);x,y=math.cos(a),math.sin(a);p=Vector((x*rr,y*rr,zz));n=noise.noise(p*.22)*1.5+abs(noise.noise(p*.5+Vector((9,0,0))))*1.5+noise.noise(p*1.3)*.45;e=n*math.sin(math.pi*b)**.6;ft=1+.12*(1-abs(y))**2*b
            vs.append((x*(rr+e*.5*(b-.2))*ft,-1.6+y*(rr+e*.6*(b-.2))*(.96),zz-e*1.0))
    q=NA+1;put(vs,[(i*q+j,i*q+j+1,(i+1)*q+j+1,(i+1)*q+j) for i in range(NB) for j in range(NA)],m,True)
    for i in range(14):k=S2[i%2];r=R_.uniform(.45,1.3);B([(k*R_.uniform(11.2,16.5),-1.2+r*.2,R_.uniform(-4.2,-1.6),r,r*.8,r),(k*R_.uniform(12,15),-1.3,R_.uniform(-3.6,-2),r*.7,r*.5,r*.7)],m,.16,2,90)
    if ice:
        for i in range(24):a=.35+2.45*i/23;h=R_.uniform(.8,2.9)*(.6+.6*math.sin(a));lat([(0,-h),(.06,-h*.75),(.17,-h*.35),(.34,.1),(.2,.5)],K('#d6f0ff',.06,.1),(math.cos(a)*10.5,-1.4+math.sin(a)*10.1,-.2+R_.uniform(-.6,.9)),(0,1,0),7)
    else:
        for k in S2:tube([(k*9.9,-1.5,-1.9),(k*9.8,4.4,-1.9)],.42,K('#8a5a30',.85),1,False,9);lat([(0,.0),(.26,.02),(.3,.2),(.22,.5),(.1,.62),(0,.64)],K('#ffb04a',.3,0,1),(k*8.9,3.2,-1.9),(0,1,0),12);tube([(k*9.8,4.2,-1.9),(k*8.9,4.2,-1.9),(k*8.9,3.8,-1.9)],.06,GUN,2,False,6)
        tube([(-10.6,4.7,-1.9),(0,5.4,-1.9),(10.6,4.7,-1.9)],.45,K('#6a4222',.9),3,False,9);bx((5.6,1.7,.22),(0,6.75,-2.3),K('#8a5a30',.85),bev=.06);texte('LA MINE',1.15,.05,K('#ffdf9a',.6),(0,6.72,-2.44));[tube([(k*2.2,7.5,-2.2),(k*2.2,8.6,-1.9)],.05,GUN,1,False,5) for k in S2]
    return
# ---------------------------------------------------------------- lettres et panneaux
FONT=None
def texte(t,s,d,m,c,m2=None,o=.0):
    FONT=D.fonts.load(os.path.abspath('lilita.ttf'),check_existing=True)
    for q,(mm,ex,of,bv) in enumerate(((m2,d*.55,o,.03),(m,d,0,.045)) if m2 else ((m,d,0,.045),)):
        cu=D.curves.new('t','FONT');cu.body=t;cu.font=FONT;cu.size=s;cu.align_x='CENTER';cu.align_y='CENTER';cu.extrude=ex;cu.offset=of;cu.bevel_depth=bv;cu.bevel_resolution=0;cu.resolution_u=2;cu.space_character=1.04;ob=D.objects.new('t',cu);bpy.context.collection.objects.link(ob);bpy.context.view_layer.update()
        me=D.meshes.new_from_object(ob.evaluated_get(bpy.context.evaluated_depsgraph_get()));D.objects.remove(ob);x=D.objects.new('t',me);bpy.context.collection.objects.link(x);x.rotation_euler=(math.pi/2,0,math.pi);x.location=G(*c);me.materials.clear();fin(x,M(mm));bpy.context.view_layer.update()
def pan_loop():
    # lisible côté -z (arrivée du joueur)
    loft([[-.30,4.75,4.75,-1.25,1.25],[-.22,4.95,4.95,-1.42,1.42],[.22,4.95,4.95,-1.42,1.42],[.30,4.75,4.75,-1.25,1.25]],sl(3,.25),5,40,1);loft([[-.36,4.62,4.62,-1.12,1.12],[-.20,4.62,4.62,-1.12,1.12]],sl(5,.3),5,40,1)
    texte('LOOPING',2.15,.12,W,(0,-.02,-.42),NAVY,.05)
    for i in range(30):
        t=i/30*6.283;x=4.80*abs(math.cos(t))**.4*(1 if math.cos(t)>0 else -1);y=1.27*abs(math.sin(t))**.4*(1 if math.sin(t)>0 else -1);el(x,y,-.33,.10,.10,.09,gl(2),n=8)
def pan_arr():
    loft([[-.44,9.7,9.7,-.95,.95],[-.36,9.85,9.85,-1.08,1.08],[.36,9.85,9.85,-1.08,1.08],[.44,9.7,9.7,-.95,.95]],NAVY,8,44,1)
    texte('ARRIVÉE',2.0,.10,W,(0,-.04,-.52),K('#0b1020',.5),.04)
    for k in S2:
        for i in range(7):
            for j in range(4):bx((.47,.47,.10),(k*(4.75+.49*i)*1.0+k*1.2,-.735+.49*j,-.47),W if(i+j)%2 else BLK,bev=.03)
def lentille():lat([(0,.36),(.35,.32),(.62,.19),(.80,.0),(.80,-.06)],W,(0,0,0),(0,0,-1),22)
def drapeau():
    tube([(0,-1.2,0),(0,5.2,0)],.09,CHR,1,False,8);el(0,5.28,0,.16,.16,.16,GOLD,n=10);lat([(0,-1.2),(.45,-1.2),(.45,-.2),(.3,-.05),(.12,0)],GUN,(0,0,0),(0,1,0),12)
    nx,ny=10,4;vs=[(.05*math.sin(i*.9+j*.4)*i/3,4.95-1.35*j/ny*(1-.0*i)-.10*(i/nx)**2,-.08-2.3*i/nx) for i in range(nx+1) for j in range(ny+1)]
    for s in(0,.02):put([(x+s,y,z) for x,y,z in vs],[(i*(ny+1)+j,i*(ny+1)+j+1,(i+1)*(ny+1)+j+1,(i+1)*(ny+1)+j) for i in range(nx) for j in range(ny)],sl(0,.6))
    q=[(.05+.05*math.sin(4.5+1),4.28+(.36 if j%2==0 else .16)*math.sin(j*math.pi/5+1.57),-1.15+(.36 if j%2==0 else .16)*math.cos(j*math.pi/5+1.57)) for j in range(10)]
    for s in S2:put([(p[0]*0+s*.10,p[1],p[2]) for p in q]+[(s*.13,4.28,-1.15)],[(j,(j+1)%10,10) for j in range(10)],W,False)
def fanions():
    # guirlande : x -11.6..11.6, y 0 aux poteaux (7,7 m du sol), creux -1.3
    y=lambda x:-1.3*(1-(x/11.6)**2);tube([(x,y(x),0) for x in[-11.6+23.2*i/18 for i in range(19)]],.035,W,1,False,5);C_=['#ff4d5e','#ffc928','#2f8bff','#18c9a0','#ffffff']
    for i in range(17):
        x=-10.9+21.8*i/16;w=.52;yy=y(x);vs=[]
        for a in range(4):f=a/3;vs+=[(x+s*w*(1-f*.97),yy-.03-1.25*f,.10*math.sin(f*2.6+i)+s*.05) for s in S2]
        for e in(0,.018):put([(p[0],p[1],p[2]+e) for p in vs],[(2*a,2*a+1,2*a+3,2*a+2) for a in range(3)],K(C_[i%5],.6))
        el(x,yy,0,.06,.05,.05,GOLD,n=6)
def poteau():
    lat([(0,-1.4),(.5,-1.4),(.5,-.1),(.36,.06),(.15,.10)],GUN,(0,0,0),(0,1,0),12);n=8
    for i in range(8):lat([(.115-.003*i,i),(.112-.003*i,i+1)],W if i%2 else sl(0,.4),(0,0,0),(0,1,0),8)
    el(0,8.1,0,.20,.20,.20,GOLD,n=10)
# ---------------------------------------------------------------- objets
def verre():
    m=K('#bfe6ff',.05,.0);me=el(0,0,0,.1,.1,.1,m,n=8);bpy.data.objects.remove(me);bx((1.30,1.30,1.30),(0,0,0),m,bev=.16)
def eclair():
    P=[(.10,.56),(-.34,-.08),(-.04,-.08),(-.16,-.58),(.36,.12),(.06,.12),(.26,.56)]
    n=len(P);c=(0,0);vs=[(x*s,y*s,z) for z,s in((-.13,.86),(-.07,1),(.07,1),(.13,.86)) for x,y in P];put(vs,[(a*n+j,a*n+(j+1)%n,(a+1)*n+(j+1)%n,(a+1)*n+j) for a in range(3) for j in range(n)]+[tuple(range(n))[::-1],tuple(3*n+j for j in range(n))],K('#ffb400',.25,.2,1),False)
def flamme():
    n=14;P=[(.105,0),(.150,.10),(.155,.24),(.130,.44),(.085,.68),(.040,.90),(0,1.1)];vs=[]
    for i,(r,y) in enumerate(P):
        for j in range(n):a=j/n*6.28318+y*1.6;q=r*(1+.16*math.cos(j*math.pi)*(y<1));vs.append((q*math.cos(a),y,q*math.sin(a)))
    put(vs,[(i*n+j,i*n+(j+1)%n,(i+1)*n+(j+1)%n,(i+1)*n+j) for i in range(len(P)-1) for j in range(n)],W)
def bulle():el(0,0,0,1.95,1.95,1.95,W,n=32)
def halo():
    ring(1.0,.055,(0,0,0),W,n=20,v=5);[bx((.16,.05,.10),(1.0*math.cos(a),0,1.0*math.sin(a)),W,(0,-a,0),.01) for a in[i*math.pi/4 for i in range(8)]]
def depart():
    w=8.4;rub(box2(-w-.02,w+.02,-.10,.030,.02),-.12,3.12,2,GUN)
    for i in range(24):
        for j in range(3):x=-w+i*.7;z=j;put([(x+.02,.045,z+.03),(x+.68,.045,z+.03),(x+.68,.045,z+.97),(x+.02,.045,z+.97)],[(0,3,2,1)],K('#f4f4f8',.35) if(i+j)%2 else K('#101016',.35),False)
def vitre():
    n=20;vs=[];R0,T0=9.36,8.26
    for i in range(3):
        for j in range(n+1):a=math.pi*j/n;vs.append((math.cos(a)*R0,math.sin(a)*T0,i*2))
    q=n+1;put(vs,[(i*q+j,i*q+j+1,(i+1)*q+j+1,(i+1)*q+j) for i in range(2) for j in range(n)],W,True)
def ramp_cote():
    L_=21.4;put([(0,y,z*L_/12) for z in range(13) for y in(-1,0)],[(2*i,2*i+1,2*i+3,2*i+2) for i in range(12)],K('#1b2440',.6),False)
    for k in S2:
        tube([(k*.05,-.02,z*L_/12) for z in range(13)],.07,CHR,1,False,5)
        for i in range(8):z=3+i*2.6;bx((.12,1,.16),(k*.06,-.5,min(z,L_-.1)),CHR,bev=0)
        for i in range(7):z=3+i*2.6;put([(k*.08,-1,z+.1),(k*.08,-1,z+.45),(k*.08,0,z+2.5),(k*.08,0,z+2.15)],[(0,1,2,3)],sl(i%2,.35),False)
KIT_=dict(ramp_cote=ramp_cote,depart=depart,vitre=vitre,loop_seg=loop_seg,loop_rim=loop_rim,loop_leg=loop_leg,loop_base=loop_base,loop_joint=loop_joint,kerb=kerb,rail=rail,ramp=ramp,ramp_back=ramp_back,pont_bois=pont_bois,pont_pierre=pont_pierre,pile=pile,anneau=anneau,pois0=pois0,pois1=pois1,pois2=pois2,corail0=corail0,corail1=corail1,corail2=corail2,tun_glace=lambda:tunnel('glace'),tun_roche=lambda:tunnel('roche'),port_glace=lambda:portail('glace'),port_roche=lambda:portail('roche'),pan_loop=pan_loop,pan_arr=pan_arr,lentille=lentille,mat=drapeau,fanions=fanions,poteau=poteau,verre=verre,eclair=eclair,flamme=flamme,bulle=bulle,halo=halo)
FN.update(KIT_);SZ.update({k:1.2 for k in KIT_});SZ.update(tun_glace=3,tun_roche=3,port_glace=3,port_roche=3,pont_bois=1,pont_pierre=1,kerb=.5)
VIEW=dict(loop_seg=((-9,-7,9),17),kerb=((3,-6,4),7),rail=((-4,-3,3),5.5),ramp=((-9,-16,11),27),ramp_back=((-5,-16,3),16),pont_bois=((-12,-12,10),22),pont_pierre=((-12,-12,10),22),anneau=((-10,-22,6),22),tun_glace=((-3,-30,4),36),tun_roche=((-3,-30,4),36),port_glace=((-8,34,8),36),port_roche=((-8,34,8),36),pan_loop=((-3,14,2),11),pan_arr=((-4,26,4),21),fanions=((-3,-22,-1),25),mat=((-9,-6,4),8),poteau=((-9,-9,5),11),loop_base=((-6,-8,6),7.5),loop_joint=((-6,-8,6),3.5),lentille=((-2,5,1),2.2))
PAL=['#eaf4ff','#8fc7ff','#ff3fa4','#2f6bff','#ffffff','#ff2f8e']
if A and A[0]=='shot':
    for nm in(A[1:] or KIT_):
        try:
            reset();MATS={};s=bpy.context.scene
            pal=PAL if nm[:4] in('loop','pan_') else['#d81e2c','#f4f4f2','#b01522']
            _K=K
            FN[nm]()
            for k,m in MATS.items():
                kd=SPEC[k][3]
                if kd>=2.04 or 1.04<=kd<1.5:
                    i=round(((kd-1)%1-.05)/.05);c=lin(pal[i%len(pal)]);b=m.node_tree.nodes['Principled BSDF'].inputs;b['Base Color'].default_value=(*c,1)
                    if kd<1.5:b['Emission Color'].default_value=(*c,1);b['Emission Strength'].default_value=1.5
            v,w=VIEW.get(nm,((-3,-5,2.6),3.4));zc={'loop_seg':6,'ramp':10,'pont_bois':4,'pont_pierre':4,'kerb':2,'rail':2}.get(nm,0);xc={'kerb':8.6}.get(nm,0);yc={'anneau':4,'tun_glace':5,'tun_roche':5,'port_glace':5,'port_roche':5,'mat':2.5,'poteau':3.5}.get(nm,0)
            d=Vector(v).length;g_=1 if v[1]<0 else -1;area((-d*.7,-d*.9*g_,d*1.0+yc),d*.7,d*d*26);area((d*.9,-d*.2*g_,d*.6+yc),d*.6,d*d*10,(.8,.9,1));area((0,d*.9*g_,d*.7+yc),d*.6,d*d*14)
            cam((xc+v[0],-zc+v[1],yc+v[2]),w,(xc,-zc,yc));s.cycles.samples=12;s.render.resolution_x=640;s.render.resolution_y=420;s.render.filepath=os.path.abspath(f'o/k_{nm}.png');bpy.ops.render.render(write_still=True)
        except Exception:import traceback;print('KO',nm,traceback.format_exc()[-700:])
        print('fait',nm,flush=True)
if A and A[0]=='export':
    R=json.load(open('kit.json')) if len(A)>1 and os.path.exists('kit.json') else {}
    for nm in(A[1:] or KIT_):R[nm]=export(nm)
    json.dump(R,open('kit.json','w'),separators=(',',':'));print(os.path.getsize('kit.json')//1024,'KB')
