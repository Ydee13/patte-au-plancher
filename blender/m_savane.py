PA='#d9ae52';BO='#7a5232';TE='#b8683a'
def sa_case():
    R_=random.Random(3)
    for x,z,s in((0,0,1.0),(-5.4,1.4,.78),(4.9,2.0,.7)):
        r=2.3*s;cyl(x,0,z,r,2.5*s,TE,.95,22);[ring(r+.02,.05,(x,y*s,z),K('#8a4a28',.95),0,n=22,v=4) for y in(.5,1.9)]
        for i in range(11):a=i/11*TAU;prisme2=[(x+math.cos(a+d)*(r+.03),y*s,z+math.sin(a+d)*(r+.03)) for d,y in((-.13,1.0),(.13,1.0),(0,1.5))];put(prisme2,[(0,1,2),(2,1,0)],K('#f4e6c8' if i%2 else '#2a1c14',.9),False)
        for k,(R1,y,h) in enumerate(((3.4,2.2,1.4),(2.5,3.1,1.3),(1.5,4.0,1.3))):
            n=26;vs=[]
            for i in range(n):a=i/n*TAU;q=R1*s*(1+.05*(i%2));vs+=[(x+math.cos(a)*q,(y-.12*(i%2))*s,z+math.sin(a)*q),(x+math.cos(a)*q*.30,(y+h)*s,z+math.sin(a)*q*.30)]
            put(vs,[(2*i,2*i+1,(2*i+3)%(2*n),(2*i+2)%(2*n)) for i in range(n)],K([PA,'#c99a40','#e4bd66'][k],.95),False)
        lat([(.25*s,0),(.16*s,.5*s),(0,.75*s)],K('#a87830',.9),(x,5.1*s,z),(0,1,0),8);boite(x,1.05*s,z+r-.02,1.1*s,2.1*s,.2,'#2a1810',.95);[tube([(x+k*.6*s,0,z+r+.08),(x+k*.6*s,2.15*s,z+r+.08)],.08,K(BO,.9),1,False,5) for k in S2]
    for i in range(3):tube([(math.cos(i*2.1)*.7+1.9,0,math.sin(i*2.1)*.7+4.2),(1.9,1.5,4.2)],.05,K(BO,.9),1,False,5)
    lat([(0,-.1),(.36,.02),(.42,.3),(.34,.42)],K('#2a2422',.5,.4),(1.9,.75,4.2),(0,1,0),12);[lat([(.13,0),(.10,.25),(0,.55)],K(['#ff6a1e','#ffc23a'][i%2],.4,0,1),(1.9+math.cos(i*1.6)*.2,.05,4.2+math.sin(i*1.6)*.2),(0,1,0),6) for i in range(4)]
def animal_ele():
    g=K('#8f8f98',.85);g2=K('#a3a3ac',.85);B([(0,3.0,-.4,1.65,1.55,2.3),(0,3.5,1.5,1.25,1.25,1.1),(0,2.7,-2.0,1.4,1.4,1.0)],g,.15,3,700);B([(0,4.1,2.6,1.05,1.12,1.0)],g2,.13,3,240)
    for k in S2:
        for z in(1.0,-1.8):tube([(k*.95,2.6,z),(k*1.0,1.3,z),(k*1.0,.05,z)],lambda u:.50-.06*u,g,2,False,12);[el(k*1.0+d,.14,z+.46,.13,.12,.08,K('#e4e0d4',.7),n=6) for d in(-.22,0,.22)]
        vs=[(k*.75,4.9,2.3),(k*1.9,5.3,1.9),(k*2.7,4.5,1.7),(k*2.6,3.3,1.8),(k*1.7,2.8,2.0),(k*.95,3.3,2.3)];put(vs+[(x,y,z-.14) for x,y,z in vs]+[(k*1.75,4.1,2.05)],[(i,(i+1)%6,12) for i in range(6)]+[(6+(i+1)%6,6+i,11 if 0 else 6+(i+2)%6) for i in range(0,6,2)]+[(i,6+i,6+(i+1)%6,(i+1)%6) for i in range(6)]+[(6,7,8,9,10,11)],g2,True)
        tube([(k*.48,3.5,3.3),(k*.62,3.0,3.9),(k*.55,3.1,4.6),(k*.45,3.5,5.0)],lambda u:.17*(1-u*.75),K('#f6f0dc',.35),4,False,7);el(k*.62,4.45,3.35,.13,.15,.09,BLK,n=8)
    tube([(0,3.9,3.4),(0,3.1,4.1),(0,2.0,4.3),(0,1.0,4.2),(.1,.5,4.6),(.2,.8,5.0)],lambda u:.42*(1-u*.62),g2,5,False,10);tube([(0,3.6,-2.8),(.1,2.6,-3.3),(.1,1.8,-3.3)],.07,g,3,False,5);el(.1,1.65,-3.3,.12,.24,.12,K('#4a4a52',.9),n=6)
def sa_elephant():animal_ele()
def sa_girafe():
    j=K('#e8b458',.75);br=K('#a8622c',.8);R_=random.Random(2);B([(0,4.5,0,.95,.98,1.6),(0,4.9,1.0,.80,.95,.85)],j,.12,3,420);tube([(0,5.0,1.1),(0,6.9,1.75),(0,9.2,2.2)],lambda u:.56-.22*u,j,4,False,11);B([(0,9.55,2.35,.42,.44,.5),(0,9.30,2.95,.30,.26,.44)],j,.08,3,200)
    for k in S2:
        for z in(1.1,-1.1):tube([(k*.55,4.0,z),(k*.6,2.0,z+.1),(k*.6,.12,z)],lambda u:.26-.09*u,j,3,False,9);cyl(k*.6,-.02,z,.20,.24,'#4a3020',.8,9)
        tube([(k*.17,9.9,2.2),(k*.20,10.4,2.15)],.06,j,1,False,5);el(k*.20,10.45,2.15,.10,.10,.10,br,n=6);el(k*.36,9.7,2.6,.10,.12,.09,BLK,n=7);lat([(.16,0),(.12,.3),(0,.5)],j,(k*.40,9.7,2.1),(k,.25,0),6)
    for i in range(34):
        if i<18:a=R_.uniform(0,TAU);u=R_.uniform(-1.3,1.6);r=.93*math.sqrt(max(.1,1-(u/1.95)**2));p=(math.cos(a)*r*1.0,4.55+.2*(u>.6)+math.sin(a)*r*.98,u)
        else:t=(i-18)/16;a=R_.uniform(0,TAU);r=.55-.22*t;p=(math.cos(a)*r,5.4+3.6*t,1.25+.95*t+math.sin(a)*r)
        s=R_.uniform(.17,.32)*(1 if i<18 else .7);el(*p,s,s*.9,s,br,n=5)
    tube([(0,4.8,-1.5),(0,3.8,-1.9),(0,2.9,-1.9)],.06,j,2,False,5);el(0,2.7,-1.9,.12,.28,.12,K('#3a2418',.9),n=6)
def sa_rocher():
    R_=random.Random(6);c=['#b87850','#c98a5c','#a4663f']
    for x,y,z,s in((0,1.6,0,3.0),(-2.6,1.2,.8,2.0),(2.7,1.1,.4,2.1),(.4,4.2,-.2,2.2),(-1.2,3.2,.6,1.4),(.2,6.2,0,1.3),(3.8,.6,2.0,1.1),(-3.8,.6,2.2,1.0)):el(x,y,z,s*1.05,s*.80,s*.95,K(c[R_.randrange(3)],.95),R_.uniform(-.2,.2),R_.uniform(0,3),R_.uniform(-.2,.2),9)
    # lion allongé au sommet
    l=K('#e2a848',.75);m=K('#8a4a1e',.9);B([(0,7.45,-.2,.62,.52,1.2),(0,7.8,.85,.50,.55,.45)],l,.09,3,260);B([(0,8.35,.95,.78,.80,.46)],m,.10,3,260);B([(0,8.35,1.2,.46,.46,.42),(0,8.18,1.55,.26,.20,.22)],l,.07,3,200);el(0,8.28,1.76,.09,.07,.05,BLK,n=6)
    for k in S2:el(k*.19,8.48,1.55,.07,.08,.05,BLK,n=6);tube([(k*.35,7.35,.7),(k*.38,7.1,1.5)],.17,l,1,False,7);el(k*.45,8.85,1.15,.16,.17,.10,l,n=7)
    tube([(0,7.5,-1.3),(.7,7.3,-1.7),(1.2,7.7,-1.5)],.08,l,4,False,5);el(1.25,7.8,-1.48,.17,.17,.17,m,n=7)
def acacia(sd,H):
    def f():
        R_=random.Random(sd);m=K('#6a4a34',.9);T=[]
        for i in range(3):a=i*2.1+R_.uniform(-.3,.3);P=[(0,-.2,0),(math.cos(a)*.15,H*.28,math.sin(a)*.15),(math.cos(a)*H*.12,H*.55,math.sin(a)*H*.12),(math.cos(a)*H*.27,H*.80,math.sin(a)*H*.27)];tube(P,lambda u:H*.034*(1-.55*u),m,5,False,7);T.append(P[-1]);[tube([P[2],(P[3][0]+math.cos(a+d)*H*.10,H*.82,P[3][2]+math.sin(a+d)*H*.10)],lambda u:H*.014*(1-.5*u),m,1,False,5) for d in(-.8,.8)]
        for k,c in enumerate(('#7a8f34','#93a842')):B([(t[0]+math.cos(j*1.05)*H*.13,t[1]+H*(.04+.05*k)+R_.uniform(-.1,.1),t[2]+math.sin(j*1.05)*H*.13,H*.115,H*.034,H*.115) for t in T for j in range(6)]+[(t[0]*.4,H*(.92+.03*k),t[2]*.4,H*.17,H*.036,H*.17) for t in T],K(c,.9),.16,2,520)
    return f
def baobab(sd,H):
    def f():
        R_=random.Random(sd);m=K('#9a7a60',.9);lat([(H*.17,-.3),(H*.145,H*.12),(H*.13,H*.38),(H*.105,H*.58),(H*.05,H*.66)],m,(0,0,0),(0,1,0),14)
        for i in range(7):a=i*.9;r=H*R_.uniform(.20,.32);e=(math.cos(a)*r,H*R_.uniform(.76,.90),math.sin(a)*r);tube([(math.cos(a)*H*.05,H*.58,math.sin(a)*H*.05),(math.cos(a)*r*.6,H*.72,math.sin(a)*r*.6),e],lambda u:H*.034*(1-.65*u),m,3,False,6);B([(e[0]+R_.uniform(-.4,.4),e[1]+R_.uniform(0,.4),e[2]+R_.uniform(-.4,.4),H*.085,H*.06,H*.085) for _ in range(4)],K(['#7a8f34','#8aa03c'][i%2],.9),.16,2,90)
    return f
def sa_bouse():
    R_=random.Random(3);el(0,0,0,1.45,1.45,1.45,K('#7a5a34',.95),n=16)
    for i in range(26):v=Vector((R_.gauss(0,1),R_.gauss(0,1),R_.gauss(0,1))).normalized()*1.38;s=R_.uniform(.22,.42);el(v.x,v.y,v.z,s,s*.8,s,K(['#6a4a28','#8a6a3e','#c9a04a'][i%3],.95),n=6)
    for i in range(14):v=Vector((R_.gauss(0,1),R_.gauss(0,1),R_.gauss(0,1))).normalized()*1.5;d=Vector((R_.gauss(0,1),R_.gauss(0,1),R_.gauss(0,1))).normalized()*.4;tube([tuple(v-d),tuple(v+d)],.035,K(PA,.95),1,False,3)
faire('savane',[sa_case,sa_elephant,sa_girafe,sa_rocher,sa_bouse],('acacia',[acacia(3,9.5),acacia(8,8.2),baobab(4,11.0),acacia(15,10.5)],(12,12),560,560),
 [touffe_(1,['#d9b252','#c99a3e','#e8c86a'],.85,12,.035),touffe_(5,['#c9a448','#b88a36'],.65,10,.04),touffe_(9,['#e0bc5e','#a8983e'],.95,11,.03)],
 dict(h=[1.0,.52,.20],m=[.92,.46,.32],z=[.24,.20,.44],sol=[1.2,.6,.2],nuage=([1.15,.62,.36],[.52,.26,.36],.53,1.1,.9),el0=11,sd=91),
 "h=190,b=22,m=lambda c,s:1.05*ss(.55,.74,vn(c*1.6+3,s*1.6+53)*.6+.5)+.12,K=.018,tal=1.8,ter=1")
