RS='#ff7fb4';BL='#fff6f8';CY='#6fd6f2';JA='#ffd95a';MT='#8fe3b0';VI='#b48cf0';RG='#ff3f5e'
def spirale(x,y,z,R0,c1,c2,ep=.42,ang=0,n=30,tours=3.0):
    # disque à spirale en relief, face à z
    lat([(0,-ep),(R0*.90,-ep),(R0,-ep*.45),(R0,ep*.45),(R0*.90,ep),(0,ep)],K(c1,.12),(x,y,z),(math.sin(ang),0,math.cos(ang)),34)
    for s in S2:
        P=[]
        for i in range(n+1):t=i/n;a=t*TAU*tours*s;r=R0*(.06+.84*t);P.append((x+math.cos(a)*r*math.cos(ang)+math.sin(ang)*ep*s,y+math.sin(a)*r,z-math.cos(a)*r*math.sin(ang)+math.cos(ang)*ep*s))
        tube(P,lambda u:R0*.085*(.5+.7*u),K(c2,.12),3,False,6)
def baton(x,y0,y1,z,r=.16,c=BL):tube([(x,y0,z),(x,(y0+y1)/2,z),(x,y1,z)],r,K(c,.35),1,False,10)
def bb_sucette():
    for x,z,h,R0,a,b,an in((0,0,7.2,2.3,RS,BL,.1),(-3.3,1.0,4.9,1.6,CY,BL,-.25),(3.0,.8,5.6,1.75,JA,'#ff8a3a',.3),(1.5,2.4,2.9,1.0,MT,BL,0)):baton(x,-.2,h-R0*.9,z);spirale(x,h,z,R0,a,b,R0*.16,an)
    for x,z,r,c in((-1.6,2.3,.55,VI),(-2.3,2.6,.38,RG),(.2,2.9,.42,CY),(3.6,2.2,.5,RS)):el(x,r*.8,z,r,r*.85,r,K(c,.08),n=14)
    boule(1.35,4.3,0,.0001,BL);prisme([(-.9,4.75),(0,4.4),(-.9,4.05)],.02,.30,RG,.3,.05);prisme([(.9,4.75),(0,4.4),(.9,4.05)],.02,.30,RG,.3,.05);el(0,4.4,.2,.24,.24,.2,K(RG,.25),n=10)
def bb_maison():
    pe='#c97b3c';pf='#a85f28';R_=random.Random(4);boite(0,2.3,0,6.4,4.6,5.2,pe,.75,bev=.15);prisme([(-3.2,4.5),(3.2,4.5),(0,8.2)],-2.6,2.6,pe,.75,.08)
    for k in S2:
        P=[(k*3.9,3.9),(k*0,8.45),(k*0,8.95),(k*4.2,4.1)];prisme(P if k>0 else P[::-1],-3.1,3.1,BL,.35,.10)
        for i in range(6):
            for j in range(5):t=(i+.6)/6.3;x=k*(4.05*t);y=8.72-4.75*t;el(x,y,-2.5+j*1.25+(i%2)*.3,.30,.26,.30,K([RS,CY,JA,MT,VI,RG][(i+j)%6],.1),n=9)
        for z in(-2.72,2.72):cane(k*3.1,0,z,4.1)
    # crème en coulures sur les bords du toit
    for s in S2:B([(-3.9+i*.52,4.05+ (4.6 if 0 else 0)+max(0,(1-abs(-3.9+i*.52)/3.9))*4.55,s*3.12,.34,.22+.16*(i%2),.20) for i in range(16)],K(BL,.3),.08,3,700)
    boite(0,1.55,2.68,1.7,3.1,.2,pf,.6,bev=.08);cyl(0,3.1,2.58,.85,.2,pf,.6,18);el(.5,1.6,2.86,.13,.13,.1,K(JA,.2),n=8);patte(0,2.6,2.82,.9,K(BL,.4))
    for x in S2:
        lat([(0,0),(.68,0),(.72,.1),(0,.12)],K(JA,.35,0,1),(x*2.1,2.7,2.60),(0,0,1),20);ring(.74,.13,(x*2.1,2.7,2.68),K(BL,.3),math.pi/2,0,20,7);tube([(x*2.1-.7,2.7,2.74),(x*2.1+.7,2.7,2.74)],.07,K(BL,.3),1);tube([(x*2.1,2.0,2.74),(x*2.1,3.4,2.74)],.07,K(BL,.3),1)
    lat([(0,0),(.6,0),(.66,.12),(0,.14)],K(RS,.1),(0,6.0,2.62),(0,0,1),18);cyl(1.9,6.2,-.8,.5,2.6,RG,.3,14);el(1.9,9.0,-.8,.62,.42,.62,K(BL,.3),n=12)
    for i in range(9):a=i/9*3.6-.2;el(-4.2+i*1.05,.32,3.4+.3*math.sin(i*2),.38,.36,.38,K([RS,CY,JA,MT,VI][i%5],.08),n=11)
def cane(x,y,z,h,r=.24):
    for i in range(int(h/.42)):cyl(x,y+i*.42,z,r,.42,RG if i%2 else BL,.18,10)
def bb_canne():
    # arche : deux sucres d'orge croisés avec un nœud
    for k in S2:
        P=[(k*3.0,0,0),(k*3.0,3.2,0),(k*2.6,5.2,0),(k*1.5,6.6,0),(k*.0,7.0,0),(k*-1.1,6.3,0),(k*-1.3,5.3,0)];Q=[]
        for i in range(len(P)-1):
            for u in range(4):t=u/4;a,b,c,d=[Vector(P[max(0,min(len(P)-1,i+q))]) for q in(-1,0,1,2)];Q.append(.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t**3))
        Q.append(Vector(P[-1]));z=k*.28
        for i in range(len(Q)-1):tube([(Q[i].x,Q[i].y,z),(Q[i+1].x,Q[i+1].y,z)],.36,K(RG if i%2 else BL,.15),1,False,12)
        el(Q[-1].x,Q[-1].y,z,.36,.36,.36,K(BL,.15),n=12);el(k*3.0,.1,z,.9,.35,.9,K(BL,.35),n=14)
    B([(-.75,5.6,.75,.62,.42,.22),(.75,5.6,.75,.62,.42,.22)],K(MT,.3),.06,3,260);el(0,5.6,.85,.28,.28,.22,K('#4fbf85',.3),n=10)
    for k in S2:prisme([(k*.1,5.5),(k*.95,4.0),(k*.45,3.9),(k*-.05,5.3)] if k>0 else [(k*-.05,5.3),(k*.45,3.9),(k*.95,4.0),(k*.1,5.5)],.62,.76,MT,.3,.03)
def bb_gateau():
    y=0
    for R0,h,c in((3.6,2.1,RS),(2.6,1.9,CY),(1.6,1.7,JA)):
        cyl(0,y,0,R0,h,c,.45,34);n=int(R0*7);B([(math.cos(i/n*TAU)*R0,y+h-.05-.22*(i%3)*.8,math.sin(i/n*TAU)*R0,.32,.30+.13*(i%3),.32) for i in range(n)]+[(math.cos(i/12*TAU)*R0*.75,y+h,math.sin(i/12*TAU)*R0*.75,R0*.4,.16,R0*.4) for i in range(12)],K(BL,.3),.12,3,1100)
        for i in range(n):a=(i+.5)/n*TAU;el(math.cos(a)*(R0+.02),y+.24,math.sin(a)*(R0+.02),.20,.20,.20,K([RG,VI,MT,BL][i%4],.1),n=8)
        y+=h
    for i in range(7):
        a=i/7*TAU;x,z=math.cos(a)*1.05,math.sin(a)*1.05;cyl(x,y+.05,z,.11,1.0,[RG,CY,MT,VI][i%4],.3,8);lat([(0,0),(.12,.12),(.09,.3),(0,.55)],K('#ffb01e',.4,0,1),(x,y+1.08,z),(0,1,0),8)
    el(0,y+.55,0,.55,.55,.55,K(RG,.06),n=20);tube([(0,y+1.0,0),(.15,y+1.5,0),(.5,y+1.8,0)],.05,K('#4c8a3a',.6),4,False,6)
    for i in range(4):a=i*1.57+.6;q=set(bpy.context.scene.objects);lat([(0,-.12),(1.0,-.12),(1.1,0),(1.0,.12),(0,.12)],K(pe_,.7),(math.cos(a)*4.6,1.0,math.sin(a)*4.6),(math.cos(a),.25,math.sin(a)),24)
pe_='#c98a4a'
def bb_roule():
    el(0,0,0,1.55,1.55,1.55,K(RS,.06),n=26)
    for ax in range(3):
        P=[]
        for i in range(28):t=i/28*TAU;c,s=math.cos(t)*1.52,math.sin(t)*1.52;P.append([(c,s,0),(0,c,s),(c,0,s)][ax])
        tube(P,.17,K([BL,JA,CY][ax],.08),1,True,7)
def bb_flaque(c):
    return lambda:[el(x,y*.6+.05,z,r,r*.8,r,K(c[i%len(c)],.08),n=9) for i,(x,y,z,r) in enumerate(((0,.2,0,.16),(.2,.12,.08,.10),(-.15,.1,.14,.09)))]
faire('bonbon',[bb_sucette,bb_maison,bb_canne,bb_gateau,bb_roule],('barbe',[a_boules(2,9.0,BL,[RS,'#ffb3d3'],1.05),a_boules(6,8.2,BL,[CY,'#b7ecfb'],1.0),a_boules(11,9.6,BL,['#d9b8ff',RS],.95),a_boules(14,7.4,BL,['#ffe28a','#ffc0d6'],1.05)],(9.6,10.4),512,560),
 [touffe_(1,['#ff9cc6','#ffc6de','#ff86b8'],.42,9,.055,[BL,CY]),bb_flaque([RG,CY,JA]),bb_flaque([MT,VI,RS])],
 dict(h=[1.0,.55,.62],m=[.46,.62,.98],z=[.17,.30,.86],sol=[.45,.28,.18],nuage=([1.08,.80,.90],[.72,.46,.80],.52,1.25,.92),el0=38,arc=.35,sd=12),
 "h=210,b=34,m=lambda c,s:.55+.75*ss(.3,.75,vn(c*1.8+77,s*1.8+9)*.6+.5),K=.006,tal=1.0")
