BL='#ffffff';OR_='#ffc93a';AZ='#7fc4ff';RO='#ffb8d8'
def nu(P,c=BL,v=.20,t=500):B(P,K(c,.8),v,4,t)
def tas(R_,x,z,r,n=7,y=0):return [(x+R_.uniform(-1,1)*r,y+R_.uniform(-.2,.3)*r*.5,z+R_.uniform(-1,1)*r*.7,r*R_.uniform(.45,.75),r*R_.uniform(.35,.55),r*R_.uniform(.45,.7)) for _ in range(n)]
def nc_temple():
    R_=random.Random(3);cyl(0,.1,0,5.0,.5,BL,.5,34);cyl(0,.6,0,4.5,.4,'#f0f4fc',.5,34)
    for i in range(10):
        a=(i+.5)/10*TAU;x,z=math.cos(a)*3.9,math.sin(a)*3.9;cyl(x,1.0,z,.52,.25,OR_,.3,14,m=.5);lat([(.40,0),(.36,2.4),(.31,4.8)],K(BL,.45),(x,1.2,z),(0,1,0),10);[tube([(x+math.cos(b)*.40,1.3,z+math.sin(b)*.40),(x+math.cos(b)*.32,5.9,z+math.sin(b)*.32)],.045,K('#dfe6f4',.6),1,False,4) for b in[j/8*TAU for j in range(8)]];cyl(x,6.0,z,.36,.35,OR_,.3,14,.55,m=.5)
    lat([(3.3,6.3),(4.6,6.3),(4.7,6.9),(4.4,7.2),(3.3,7.2)],K(BL,.45),(0,0,0),(0,1,0),36);lat([(4.3*math.cos(t),7.2+3.0*math.sin(t)) for t in[i/8*1.5708 for i in range(9)]],K(AZ,.3),(0,0,0),(0,1,0),32)
    for i in range(12):a=i/12*TAU;tube([(math.cos(a)*4.33*math.cos(t),7.2+3.04*math.sin(t),math.sin(a)*4.33*math.cos(t)) for t in[j/5*1.5 for j in range(6)]],.07,K(OR_,.3,.6),1,False,5)
    lat([(.5,0),(.62,.4),(.2,.7),(.12,1.5),(0,1.7)],K(OR_,.2,.8),(0,10.1,0),(0,1,0),14);cyl(0,1.0,0,1.1,.9,'#f0f4fc',.5,20)
    el(0,2.9,0,.78,.90,.62,K(OR_,.2,.7),n=14);el(0,4.1,.1,.62,.55,.55,K(OR_,.2,.7),n=14);[lat([(.26,0),(0,.55)],K(OR_,.2,.7),(k*.36,4.45,.1),(k*.25,1,0),5) for k in S2]
    nu([p for a in[i/9*TAU for i in range(9)] for p in tas(R_,math.cos(a)*5.2,math.sin(a)*5.2,1.5,4)],BL,.30,1200)
def nc_arc():
    for i,c in enumerate(('#ff4a5a','#ff9a3a','#ffd93a','#4fd87a','#3fa8ff','#a86aff')):R0=5.6-i*.42;tube([(math.cos(t)*R0,math.sin(t)*R0*1.05,0) for t in[math.pi*j/18 for j in range(19)]],.23,K(c,.35),1,False,9)
    R_=random.Random(5);nu(tas(R_,-4.6,0,1.9,9,.3)+tas(R_,4.6,0,1.9,9,.3),BL,.24,800)
def nc_ile():
    # île flottante avec petit château
    R_=random.Random(8);y=5.2
    lat([(0,-3.8),(.9,-3.0),(1.9,-1.7),(3.1,-.5),(3.3,0),(0,.02)],K('#a88a6a',.95),(0,y,0),(0,1,0),13);B([(math.cos(a)*2.3,y+.05,math.sin(a)*2.3,1.25,.42,1.2) for a in[i/8*TAU for i in range(8)]]+[(0,y+.1,0,2.4,.45,2.3)],K('#7fc85a',.9),.18,3,420)
    cyl(0,y+.3,0,1.1,2.6,BL,.5,14);lat([(1.35,0),(.7,1.2),(0,2.8)],K(RO,.4),(0,y+2.9,0),(0,1,0),14);[(cyl(k*1.5,y+.3,.4,.6,1.7,BL,.5,12),lat([(.78,0),(0,1.7)],K(AZ,.4),(k*1.5,y+2.0,.4),(0,1,0),12)) for k in S2];[fen(0,y+d,1.10,.4,.6,0,'#ffe08a',OR_) for d in(1.0,2.1)];prisme([(0,y+6.6),(.9,y+6.35),(0,y+6.1)],-.02,.02,OR_,.4,0);tube([(0,y+5.6,0),(0,y+6.6,0)],.035,K(OR_,.3,.6),1,False,4)
    for i in range(6):a=i*1.05;tube([(math.cos(a)*2.2,y-.6,math.sin(a)*2.2),(math.cos(a)*2.3,y-1.8,math.sin(a)*2.3)],.07,K('#5fa83a',.9),2,False,4)
    nu(tas(R_,-3.4,1.0,1.1,6,3.6)+tas(R_,3.6,-.4,1.2,6,4.4),BL,.18,460);nu(tas(R_,0,0,2.4,10,.2),BL,.26,500)
def nc_etoile():
    R_=random.Random(2)
    for x,y,z,s,c in((0,3.6,0,1.5,OR_),(-2.2,2.2,.6,.8,RO),(2.1,2.0,.5,.9,AZ)):
        P=[];[P.append((x+math.sin(i/10*TAU)*s*(1 if i%2==0 else .5),y+math.cos(i/10*TAU)*s*(1 if i%2==0 else .5))) for i in range(10)];n=10;put([(a,b,z) for a,b in P]+[(x,y,z+s*.36),(x,y,z-s*.36)],[(i,(i+1)%n,n) for i in range(n)]+[((i+1)%n,i,n+1) for i in range(n)],K(c,.25,.2),False,.05);[el(x+k*s*.17,y+.05*s,z+s*.32,.06*s,.10*s,.05*s,BLK,n=6) for k in S2];tube([(x,0,z),(x,y-s*.5,z)],.04,K(OR_,.3,.6),1,False,4)
    nu(tas(R_,0,.2,1.7,11,.2),BL,.18,460)
def nuarbre(sd,H,c,c2):
    def f():
        R_=random.Random(sd);tube([(0,-.2,0),(.15,H*.3,0),(0,H*.55,0)],lambda u:H*.045*(1-.3*u),K(OR_,.3,.4),4,False,9);B([(R_.uniform(-1,1)*H*.20,H*R_.uniform(.58,.86),R_.uniform(-1,1)*H*.18,H*R_.uniform(.13,.19),H*R_.uniform(.11,.15),H*R_.uniform(.13,.18)) for _ in range(9)],K(c,.8),.18,4,620);B([(R_.uniform(-1,1)*H*.24,H*R_.uniform(.55,.66),R_.uniform(-1,1)*H*.2,H*.12,H*.09,H*.12) for _ in range(5)],K(c2,.8),.18,3,240)
    return f
def nc_roule():
    B([(0,0,0,1.25,1.25,1.25)]+[(math.sin(t)*math.cos(a)*1.0,math.cos(t)*1.0,math.sin(t)*math.sin(a)*1.0,.62,.62,.62) for t,a in[(math.acos(1-2*(i+.5)/16),i*2.39996) for i in range(16)]],K('#8a94b8',.7),.12,3,900)
    for s in S2:[(el(k*.42,.25,s*1.45,.26,.32,.12,W,n=10),el(k*.40,.22,s*1.55,.12,.16,.06,BLK,n=7),tube([(k*.12,.62,s*1.5),(k*.45,.74,s*1.45),(k*.75,.58,s*1.32)],.07,K('#4a5270',.6),2,False,5)) for k in S2];lat([(.5,0),(0,0.01)],K('#ffd23a',.3,0,1),(0,-.5,s*1.5),(0,0,s),4)
faire('nuages',[nc_temple,nc_arc,nc_ile,nc_etoile,nc_roule],('nuarbre',[nuarbre(3,8.0,BL,'#e4ecfb'),nuarbre(8,7.0,'#ffe0ee',BL),nuarbre(13,9.0,'#e0f0ff',BL),nuarbre(19,6.0,BL,'#ffe9c8')],(8,9),500,562),
 [lambda:B([(0,.1,0,.42,.24,.34),(.34,.06,.1,.28,.17,.24),(-.3,.05,-.05,.26,.15,.22)],K(BL,.8),.07,3,90),lambda:B([(0,.08,0,.3,.18,.26),(.22,.05,.1,.2,.12,.18)],K('#ffe0ee',.8),.06,3,60),lambda:[el(0,.35,0,.10,.10,.10,K(OR_,.3,0,1),n=6),tube([(0,0,0),(0,.3,0)],.02,K(OR_,.3),1,False,4)]],
 dict(h=[.56,.74,1.],m=[.24,.52,.98],z=[.06,.20,.80],sol=[.5,.42,.25],nuage=([1.15,1.12,1.10],[.70,.74,.94],.44,1.5,.96),el0=36,arc=.5,sd=131),
 "h=170,b=34,m=lambda c,s:.55+.7*ss(.3,.75,vn(c*2.2+67,s*2.2+31)*.6+.5),K=.002,tal=.9")
