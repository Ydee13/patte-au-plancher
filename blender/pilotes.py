# pilotes adultes : combinaison et casque profilé. python3 pilotes.py
import sys
ID_=sys.argv[1:];sys.argv=['x'];exec(open('serie.py').read())
CO='#1a1c22';GR='#8a919c'
def pat(r,a0,a1,e0,e1,c,ro=.25,m=0,k=0,off=.0,n=14,q=7,ct=(0,.03,0),th=.02):
    """morceau de coque : azimut (0 = devant) et hauteur en degrés, avec épaisseur"""
    vs=[]
    for t in(off+th,off):
        for i in range(n+1):
            for j in range(q+1):
                a=math.radians(a0+(a1-a0)*i/n);u=j/q;e0_=e0(a0+(a1-a0)*i/n) if callable(e0) else e0;e1_=e1(a0+(a1-a0)*i/n) if callable(e1) else e1;e=math.radians(e0_+(e1_-e0_)*u);R=[x+t for x in r];vs.append((ct[0]+R[0]*math.cos(e)*math.sin(a),ct[1]+R[1]*math.sin(e),ct[2]+R[2]*math.cos(e)*math.cos(a)))
    W_=q+1;N=(n+1)*W_;F=[]
    for i in range(n):
        for j in range(q):p=i*W_+j;F+=[(p,p+W_,p+W_+1,p+1)]
    for i in range(n):F+=[(i*W_,N+i*W_,N+(i+1)*W_,(i+1)*W_),(i*W_+q,(i+1)*W_+q,N+(i+1)*W_+q,N+i*W_+q)]
    for j in range(q):F+=[(j,j+1,N+j+1,N+j),(n*W_+j,N+n*W_+j,N+n*W_+j+1,n*W_+j+1)]
    put(vs,F,K(c,ro,m,k),True)
def casque(c,c2,c3,orn):
    R=(.335,.355,.40)
    el(0,.03,0,*R,K(c,.18,.15),n=26)
    # mentonnière, base, joint
    pat(R,-78,78,-46,-14,c,.18,.15,0,.035,16,5);pat(R,-60,60,-40,-26,CO,.5,0,0,.058,12,3)
    for i in range(4):x=(i-1.5)*.075;boite(x,-.175,.425-.35*abs(x)**1.6*2,.035,.05,.03,'#3a3f49',.4,0,.006,.5)
    lat([(.24,-.32),(.27,-.27),(.26,-.22)],K(CO,.8),(0,0,-.02),(0,1,0),20)
    # visière fumée + cadre
    pat(R,-84,84,-13,27,CO,.45,.2,0,.012,20,4);pat(R,-79,79,-9,23,'#20304a',.05,.85,0,.030,20,6);pat(R,-58,-20,10,19,'#9fc4ff',.08,.6,0,.052,6,2,th=.003)
    for k in S2:lat([(0,.05),(.045,.045),(.055,0)],K(GR,.25,.9),(k*.335,.06,.06),(k,0,.1),12)
    # livrée : bandes et liseré
    for a,b,q in((-13,13,c2),(-17,-13.6,c3),(13.6,17,c3)):pat(R,a,b,34,90,q,.2,.1,0,.006,3,9,th=.006);pat(R,180-(b),180-(a),0,90,q,.2,.1,0,.006,3,12,th=.006)
    for k in S2:pat(R,k*88,k*150,lambda a:-20+.0*a,lambda a:-2+(abs(a)-88)*.42,c2,.2,.1,0,.006,8,4,th=.006);pat(R,k*92,k*150,lambda a:1+(abs(a)-88)*.42,lambda a:5+(abs(a)-88)*.42,c3,.2,.1,0,.006,8,2,th=.006)
    # aileron arrière
    prisme([(-.17,.0),(.17,.0),(.13,.05),(-.13,.05)],-.50,-.33,CO,.35,.012);orn(c,c2,c3)
def oreilles(h=.20,w=.10,e=.34,x=.19,z=-.06,ar=-.35):
    def f(c,c2,c3):
        for k in S2:
            b=Vector((k*x,.32,z));d=Vector((k*e,1,ar)).normalized();s=Vector((1,0,0));s=(s-d*s.dot(d)).normalized();t=d.cross(s)
            for q,col,o in((1,c,0),(.55,c2,.028)):
                P=[b+s*w*q+t*o,b-s*w*q+t*o,b+t*(.05+o) ,b-t*.13*q+t*o,b+d*h*(1 if q==1 else .72)+t*(o*.6-.01)];put([tuple(p) for p in P],[(0,2,4),(2,1,4),(1,3,4),(3,0,4),(0,3,1,2)],K(col,.25,.15),False,.0)
    return f
def tronc(c,c2,c3,nb):
    """combinaison : bassin, buste, bras au volant, jambes, baquet"""
    m=K(c,.75);m2=K(c2,.75);n=K(CO,.8)
    lat2=lambda S,col,ro=.75:put([(x0+math.cos(t)*rx*(abs(math.cos(t))**-.18 if abs(math.cos(t))>.05 else 1),y,z0+math.sin(t)*rz) for y,rx,rz,x0,z0 in S for t in[i/18*TAU for i in range(18)]],[(18*i+j,18*i+(j+1)%18,18*i+18+(j+1)%18,18*i+18+j) for i in range(len(S)-1) for j in range(18)]+[tuple(range(18))[::-1],tuple(18*(len(S)-1)+j for j in range(18))],K(col,ro),True)
    lat2([(.42,.20,.17,0,-.26),(.52,.225,.18,0,-.27),(.66,.20,.155,0,-.28),(.82,.235,.17,0,-.27),(.98,.285,.185,0,-.25),(1.10,.29,.165,0,-.25),(1.17,.22,.13,0,-.24),(1.22,.10,.10,0,-.22)],c)
    lat([(.115,-.02),(.125,.06),(.105,.10)],n,(0,1.20,-.21),(0,1,.1),14)
    # empiècement, liserés, harnais, numéro
    for k in S2:
        tube([(k*.10,1.20,-.14),(k*.125,1.08,-.055),(k*.11,.86,-.085),(k*.06,.66,-.115)],.030,K('#c4c9d2',.7),6,False,5);boite(k*.118,.95,-.052,.075,.05,.03,GR,.3,0,.006,.8)
        tube([(k*.235,.52,-.26),(k*.225,.66,-.24),(k*.262,.82,-.23),(k*.30,1.0,-.23)],.026,m2,6,False,6)
        # épaule, bras, coude, gant
        el(k*.305,1.075,-.235,.105,.105,.115,m,n=12);tube([(k*.31,1.07,-.23),(k*.40,.90,-.10),(k*.36,.83,.10)],lambda u:.088-.012*u,m,7,False,10);el(k*.385,.865,-.02,.078,.075,.085,m2,n=10);tube([(k*.37,.84,.03),(k*.30,.865,.20),(k*.235,.905,.305)],lambda u:.074-.016*u,m,6,False,10);lat([(.062,-.03),(.068,.0),(.060,.05)],K(c3,.7),(k*.262,.888,.255),(-k*.5,.3,.8),10);B([(k*.215,.925,.335,.055,.062,.055),(k*.185,.945,.375,.045,.05,.045),(k*.225,.965,.36,.035,.045,.04)],n,.025,2,150)
        # jambes
        tube([(k*.12,.50,-.24),(k*.19,.58,.05),(k*.17,.46,.32)],lambda u:.115-.03*u,m,7,False,10);tube([(k*.17,.62,.0),(k*.215,.56,.14)],.05,m2,2,False,7)
    boite(0,1.02,-.063,.13,.10,.02,c3,.6,0,.01);patte(0,1.02,-.05,.10,K(CO,.6))
    # dossier du baquet
    prisme([(-.27,.42),(.27,.42),(.31,.75),(.26,1.05),(.20,1.26),(-.20,1.26),(-.26,1.05),(-.31,.75)],-.56,-.46,CO,.55,.03);[boite(k*.105,1.12,-.452,.09,.06,.02,'#4a505c',.5,0,.008) for k in S2]
