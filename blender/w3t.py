import sys
AB=sys.argv[1:];sys.argv=['x']
W2S=open('w2.py').read();exec(W2S.split("GV=dict(")[0]);A=AB
def v_coeur():
    # cœur gonflable matelassé
    def h(t):return (1.62*math.sin(t)**3,(1.30*math.cos(t)-.50*math.cos(2*t)-.20*math.cos(3*t)-.10*math.cos(4*t)))
    n=48;R_=7;vs=[];fs=[]
    for s in(1,-1):
        b=len(vs)
        for i in range(R_+1):
            q=i/R_
            for j in range(n):x,z=h(j/n*6.28318);vs.append((x*q,3.0+s*.36*math.sqrt(max(0,1-q**2.6))*(1-.10*math.cos(j/n*6.28318*8)*q)+.10*abs(x*q),z*q-.15))
        for i in range(R_):
            for j in range(n):f=(b+i*n+j,b+i*n+(j+1)%n,b+(i+1)*n+(j+1)%n,b+(i+1)*n+j);fs.append(f if s<0 else f[::-1])
    put(vs,fs,K('#ff2f62',.18,0,1));tube([(h(j/n*6.28318)[0]*1.01,3.0+.10*abs(h(j/n*6.28318)[0]),h(j/n*6.28318)[1]*1.01-.15) for j in range(n)],.055,W,1,True,8)
    for k in S2:el(k*.95,3.40,.45,.30,.035,.20,K('#ffd0dc',.2),0,0,-k*.32,14);fil(k,(k*.9,2.82,.2));fil(k,(k*.5,2.75,-.6))
    for x,z,r in((.0,.10,.30),(-.55,-.30,.17),(.55,-.30,.17)):
        P=[h(j/18*6.28318) for j in range(18)];put([(x+a*r*.62,3.372-.03*abs(x),z+c*r*.62) for a,c in P]+[(x,3.40-.03*abs(x),z)],[(j,(j+1)%18,18) for j in range(18)],K('#fff3f6',.4),False)
    poignees()
def v_livre():
    c=K('#1f5fd0',.5);pg=K('#fffaf0',.85)
    y=lambda x:2.92+.34*math.sin(min(1.57,abs(x)*1.35))-.13*abs(x)**1.6
    for k in S2:
        nappe(lambda u,v:(k*(.02+2.02*v),y(2.0*v)-.10,1.22-2.44*u),c,8,14,.05)
        for l in range(3):nappe(lambda u,v:(k*(.03+(1.90-.03*l)*v),y(1.9*v)-.05+.035*l,1.12-2.24*u),pg,8,14,.03)
        for r in range(7):z=.86-.27*r;w=1.5-(.5 if r in(2,6) else 0);tube([(k*(.28+w*j/8),y(.28+w*j/8)+.028,z) for j in range(9)],.018,K('#7f8aa8',.8),1,False,4)
        tube([(k*2.03,y(2.0)-.11,1.20),(k*2.03,y(2.0)-.11,-1.20)],.03,GOLD,1,False,6)
        for z in(-1.2,1.2):el(k*1.98,y(1.96)-.11,z,.10,.05,.10,GOLD,n=8)
        fil(k,(k*.9,3.05,.6));fil(k,(k*.9,3.05,-.6))
    tube([(0,2.80,1.24),(0,2.80,-1.24)],.09,c,1,False,10);nappe(lambda u,v:(-.09+.18*v,3.01-.02*u+(.12*math.sin(u*3) if u>.0 else 0)*0,1.15-2.9*u),K('#e8243f',.6),10,2,.015)
    etoile((-1.05,3.36,.10),.34,GOLD,(-.12,1,0),h=.05);poignees()
def v_montgo():
    n=16;C=['#ff5a2a','#ffd23a','#23b7c9','#fff6e4']
    for g in range(n):
        vs=[];h=14
        for i in range(h+1):
            a=i/h*2.62;r=1.42*math.sin(a)*(1 if a<1.57 else (1-.10*(a-1.57)));y=3.95+1.36*math.cos(a)
            for j in range(4):t=(g+j/3)/n*6.28318;q=r*(1+.045*math.sin(j/3*math.pi));vs.append((q*math.cos(t),y,q*math.sin(t)-.1))
        put(vs,[(i*4+j,(i+1)*4+j,(i+1)*4+j+1,i*4+j+1) for i in range(h) for j in range(3)],K(C[g%4],.45))
    r0=1.42*math.sin(2.62)*.895;y0=3.95+1.36*math.cos(2.62);tube([(r0*math.cos(i/24*6.283),y0,r0*math.sin(i/24*6.283)-.1) for i in range(24)],.05,GOLD,1,True,8);el(0,5.32,-.1,.16,.05,.16,GOLD,n=12)
    lat([(0,.10),(.05,.09),(.09,0),(.08,-.10)],STEEL,(0,2.52,-.1),(0,1,0),14);lat([(.055,0),(.075,.10),(.03,.24),(0,.30)],K('#ff9a2e',.3,0,6),(0,2.60,-.1),(0,1,0),12)
    for i in range(8):t=i/8*6.283;tube([(r0*math.cos(t),y0,r0*math.sin(t)-.1),(.30*math.cos(t),2.38,.30*math.sin(t)-.1)],.012,WOOD,1,False,4)
    tube([(.30*math.cos(i/18*6.283),2.38,.30*math.sin(i/18*6.283)-.1) for i in range(18)],.035,WOOD,1,True,7)
    for i in range(8):t=i/8*6.283+.39;el(1.40*math.cos(t),3.72,1.40*math.sin(t)-.1,.09,.13,.09,GOLD,n=8)
    for k in S2:fil(k,(k*.28,2.38,.05));fil(k,(k*.28,2.38,-.3))
    poignees()
def v_toucan():
    bl=K('#17181f',.5);y=lambda x,z:2.86+.26*math.sin(min(1.57,abs(x)*.85))-.045*x*x
    for k in S2:
        for r,(col,ln,w) in enumerate((('#17181f',2.45,.30),('#1d7ff0',2.05,.28),('#25c46a',1.55,.26),('#ffd23a',1.05,.22))):
            for i in range(7-r):
                x=.42+(ln-.42)*i/(6-r);L_=(1.15-.16*r)*(1-.35*(i/(6-r))**2);z=.42-.10*i/(6-r)
                P=[(k*x-w*.5,z),(k*x+w*.5,z),(k*(x+.12)+w*.42,z-L_*.7),(k*(x+.16),z-L_),(k*(x+.10)-w*.42,z-L_*.7)];h=.035*r+.004*i
                put([(a,y(a,b)+h+dy,b) for dy in(-.02,.02) for a,b in P],[(0,1,2,3,4),(9,8,7,6,5)]+[(j,(j+1)%5,5+(j+1)%5,5+j) for j in range(5)],K(col,.55),True,.008)
        tube([(k*.15,2.98,.36),(k*1.1,y(1.1,0)+.10,.52),(k*2.0,y(2.0,0)+.06,.42),(k*2.5,y(2.5,0)+.02,.20)],lambda u:.12*(1-u)+.03,bl,5,False,10);fil(k,(k*.8,2.98,.3));fil(k,(k*.8,2.95,-.3))
    B([(0,2.96,.10,.30,.27,.70),(0,3.06,.78,.27,.27,.28),(0,2.92,-.55,.20,.17,.42)],bl,.035,5,700);B([(0,2.90,.72,.21,.20,.25),(0,2.82,.45,.20,.16,.25)],K('#fff8ea',.6),.03,4,260)
    loft([[.98,.13,.12,2.86,3.14],[1.25,.13,.11,2.84,3.15],[1.60,.10,.08,2.78,3.08],[1.88,.06,.05,2.66,2.92],[2.0,.02,.02,2.62,2.76]],K('#ff9a12',.25),2.3,20,4);loft([[1.70,.088,.075,2.735,3.03],[1.90,.062,.052,2.655,2.91],[2.015,.022,.022,2.61,2.75]],K('#e8301c',.25),2.3,18,3);tube([(-.13,2.93,1.02),(0,2.91,1.5),(.13,2.93,1.02)],.010,BLK,1,False,4) if 0 else None
    for k in S2:el(k*.215,3.14,.93,.05,.095,.095,K('#2f9bff',.4),n=12);el(k*.25,3.145,.95,.03,.055,.055,BLK,n=10);el(k*.27,3.17,.975,.012,.018,.018,W,n=6);[tube([(k*(.05+.10*i),2.92,-.75),(k*(.10+.16*i),2.96,-1.62)],.055,bl if i else K('#e8301c',.5),1,False,6) for i in range(2)]
    poignees()
def v_poisson():
    o=K('#12a5a0',.35);w=K('#ffe14a',.4);B_=[(0,2.98,.55,.36,.38,.50),(0,3.0,0,.38,.42,.62),(0,3.0,-.60,.25,.30,.50),(0,3.0,-1.02,.12,.17,.30)];B(B_,o,.035,6,1100)
    for z,r,q in((.60,.40,.41),(-.05,.405,.435),(-.72,.24,.29)):
        for e in(-.05,.0,.05):tube([(r*1.0*math.cos(i/22*6.283),3.0+q*math.sin(i/22*6.283),z+e) for i in range(22)],.030,w if 1 else o,1,True,6)
        for e in(-.105,.105):tube([(r*math.cos(i/22*6.283),3.0+q*math.sin(i/22*6.283),z+e) for i in range(22)],.016,BLK,1,True,5)
    y=lambda x:2.94+.22*math.sin(min(1.57,(abs(x)-.3)*.9))
    for k in S2:
        P=[(k*.34,.30),(k*1.0,.62),(k*1.85,.48),(k*2.40,.05),(k*2.10,-.25),(k*2.02,-.52),(k*1.55,-.50),(k*1.35,-.80),(k*.95,-.66),(k*.70,-.82),(k*.36,-.40)];n=len(P)
        for s in(1,-1):put([(k*.36,y(.36)+s*.025,-.02)]+[(k*.36+(x-k*.36)*f,y(k*.36+(x-k*.36)*f)+s*.02,-.02+(z+.02)*f) for f in(.5,1) for x,z in P],[(0,1+i,2+i)[::s] for i in range(n-1)]+[(1+i,1+n+i,2+n+i,2+i)[::s] for i in range(n-1)],K('#7ff0d0',.4))
        for i in(1,2,3,5,7,9):x,z=P[i];tube([(k*.36,y(.36)+.04,0),((x+k*.36)/2,y((x+k*.36)/2)+.045,z*.5),(x,y(x)+.02,z)],lambda u:.035*(1-u)+.012,o,3,False,6)
        tube([(x,y(x),z) for x,z in P],.028,BLK,1,False,6);el(k*.27,3.14,.86,.10,.135,.13,W,n=14);el(k*.335,3.15,.91,.05,.085,.085,BLK,n=10);el(k*.37,3.185,.945,.014,.022,.022,w,n=6);fil(k,(k*.9,3.0,.2));fil(k,(k*.7,2.98,-.4))
    for Pq,m in(([(3.36,.35),(3.72,.0),(3.62,-.45),(3.30,-.55)],o),([(3.08,-1.12),(3.62,-1.72),(3.30,-1.62),(3.0,-1.58),(2.72,-1.64),(2.42,-1.70),(2.92,-1.12)],o)):n=len(Pq);put([(x,a,b) for x in(-.03,.03) for a,b in Pq],[tuple(range(n)),tuple(range(2*n-1,n-1,-1))]+[(i,(i+1)%n,n+(i+1)%n,n+i) for i in range(n)],m,True,.012);tube([(0,a,b) for a,b in Pq],.026,BLK,1,m is o and n>4,6)
    tube([(-.12,2.86,1.02),(0,2.82,1.06),(.12,2.86,1.02)],.020,BLK,3,False,5);poignees()
def v_etoile():
    g=K('#7a3cf0',.3);n=10;R1,R2=2.05,.98;P=[((R1 if i%2==0 else R2)*math.sin(i*math.pi/5),(R1 if i%2==0 else R2)*math.cos(i*math.pi/5)) for i in range(n)];P=lisse(P,1) if 0 else P
    for s in(1,-1):
        put([(0,3.02+s*.30,-.1)]+[(x*f,3.02+s*(.27*(1-f)**.5+.035)+.05*abs(x*f),z*f-.1) for f in(.45,.97) for x,z in P],[(0,1+i,1+(i+1)%n)[::-s] for i in range(n)]+[(1+i,1+n+i,1+n+(i+1)%n,1+(i+1)%n)[::-s] for i in range(n)],g)
    Q=[(x,3.02+.05*abs(x),z-.1) for x,z in P];tube(Q,.085,K('#ff5fb0',.3),1,True,10)
    for i in range(0,n,2):el(Q[i][0]*1.02,Q[i][1],(Q[i][2]+.1)*1.02-.1,.13,.13,.13,W,n=10)
    for r,m in((.62,K('#ffe14a',.35)),(.34,K('#ff5fb0',.35))):etoile((0,3.36-.10*r,-.1),r,m,(0,1,0),h=.06)
    for k in S2:fil(k,(k*.8,2.95,.3));fil(k,(k*.7,2.95,-.6))
    poignees()
def v_banane():
    y=K('#ffd21c',.4);br=K('#6a4312',.7)
    for a,z0 in((-.34,-.55),(0,-.20),(.34,.15)):
        P=[];m=12
        for i in range(m+1):u=i/m*2-1;P.append((2.05*u,3.42-.62*u*u+a*.12,z0-.42*u*u*0+.10*a))
        tube(P,lambda u:.075+.20*math.sin(max(.02,min(.98,u))*math.pi)**.55,y,2,False,5 if 0 else 6)
        for s in(0,-1):p=P[s];d=1 if s else -1;tube([p,(p[0]+d*.12,p[1]-.10,p[2])],lambda u:.085-.02*u,br,1,False,6)
        for i in range(5):u=-.6+.3*i;el(2.05*u,3.42-.62*u*u+.245,z0+.05*((i*7)%3-1),.05+.015*(i%3),.012,.03,br,n=7)
    for k in S2:
        tube([(k*.75,3.30,.45),(k*.75,3.42,.0),(k*.75,3.30,-.9)],.05,K('#23a0e8',.5),4,False,8);el(k*.24,3.20,.40,.08,.10,.05,W,n=10);el(k*.24,3.20,.44,.04,.06,.03,BLK,n=8);fil(k,(k*.75,3.05,.3));fil(k,(k*.75,3.05,-.7))
    tube([(-.16,3.03,.385),(0,2.98,.40),(.16,3.03,.385)],.020,BLK,3,False,5);poignees()
def v_chat():
    # voile en tête de chat
    n=30;h=8;vs=[]
    for i in range(h+1):
        a=i/h*1.36
        for j in range(n):t=j/n*6.283;r=1.75*math.sin(a)/math.sin(1.36);vs.append((r*math.cos(t)*1.12,2.72+1.12*math.cos(a),r*math.sin(t)*.92-.1))
    c=K('#ff9326',.55);f=[(i*n+j,(i+1)*n+j,(i+1)*n+(j+1)%n,i*n+(j+1)%n) for i in range(h) for j in range(n)];put(vs,f,c);put([(x,y_-.035,z) for x,y_,z in vs],[q[::-1] for q in f],K('#ffe0b8',.7))
    P=lambda a,t,e=0:((1.75*math.sin(a)/math.sin(1.36)+e)*math.cos(t)*1.12,2.72+(1.12+e)*math.cos(a)+e*.4,(1.75*math.sin(a)/math.sin(1.36)+e)*math.sin(t)*.92-.1)
    tube([P(1.36,j/n*6.283) for j in range(n)],.05,W,1,True,8)
    for k in S2:
        q=[P(.75,1.57-k*1.15,.0),P(.62,1.57-k*.45,.0)];ax=(k*.85,3.95,.10)
        for m,sc,dz in((c,1,0),(K('#ffb7c5',.7),.62,.05)):
            C_=[P(.95,1.57-k*1.25),P(.62,1.57-k*.35),P(.85,-1.57+k*.9),(k*1.12,4.05,.18)];g_=[sum(p[i] for p in C_)/4 for i in range(3)];C_=[tuple(g_[i]+(p[i]-g_[i])*sc+(dz if i==2 else 0) for i in range(3)) for p in C_];put(C_,[(0,1,3),(1,2,3),(2,0,3),(0,2,1)],m,True,.05)
        el(*P(.98,1.57-k*.42,.0),.20,.24,.10,W,-.5,0,0,14);p=P(.98,1.57-k*.42,.0);el(p[0],p[1]-.01,p[2]+.075,.085,.17,.06,BLK,-.5,0,0,12);el(p[0]-.03,p[1]+.09,p[2]+.10,.03,.04,.03,W,-.5,0,0,6)
        for i in range(3):p=P(1.20,1.57-k*.55,.03);tube([p,(p[0]+k*.85,p[1]+.10-.13*i,p[2]-.05)],.014,W,1,False,4)
        for i in range(3):tube([P(.55+.0*i,-1.57+k*(.25+.35*i),.012),P(.95,-1.57+k*(.25+.32*i),.012)],.045,K('#c85a08',.6),1,False,6)
        fil(k,(k*1.2,2.75,.5));fil(k,(k*1.1,2.75,-.8))
    [tube([P(.10+.05*abs(i),-1.2+i,.012),P(.45,1.57+i*.32,.012)],.045,K('#c85a08',.6),2,False,6) for i in(-1,0,1)]
    el(*P(1.14,1.57,.03),.10,.07,.06,K('#ff6f8f',.4),n=10);p=P(1.24,1.57,.03);tube([(-.20,p[1]-.02,p[2]-.03),(-.09,p[1]-.09,p[2]+.01),(0,p[1],p[2]+.02),(.09,p[1]-.09,p[2]+.01),(.20,p[1]-.02,p[2]-.03)],.020,BLK,3,False,5);poignees()
GV=dict(coeur=v_coeur,livre=v_livre,montgo=v_montgo,toucan=v_toucan,poisson=v_poisson,etoile=v_etoile,banane=v_banane,chat=v_chat);DR2={}
for k,f in GV.items():FN['v_'+k]=f
exec(W2S[W2S.index("if A and A[0] in('voiles'"):].replace("world2.json","world3.json").replace("H='2.6',ZM='2.4',RY='750',W='5.9'","H='3.6',ZM='3.7',RY='750',W='6.6'"))
