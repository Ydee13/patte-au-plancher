OR_='#ffd84a';BL_='#4a9aff';RO='#ff6ad0';VI='#8a5aff';CY='#5af0ff';MT='#c0ccf0'
def eto(x,y,z,r,c,k=1,ep=.22,ry=0):
    ca,sa=math.cos(ry),math.sin(ry);P=[];
    for i in range(10):a=i*TAU/10;q=r*(1 if i%2==0 else .5);P.append((math.sin(a)*q,math.cos(a)*q))
    f=lambda u,v,w:(x+u*ca+w*sa,y+v,z-u*sa+w*ca);put([f(u,v,0) for u,v in P]+[f(0,0,ep*r*1.6),f(0,0,-ep*r*1.6)],[((i+1)%10,i,10) for i in range(10)]+[(i,(i+1)%10,11) for i in range(10)],K(c,.3,0,k),False)
def et_planete():
    el(0,5.0,0,3.0,3.0,3.0,K('#ff9a4a',.6),n=26)
    for i,(y,c) in enumerate(((-1.6,'#e8703a'),(-.6,'#ffc07a'),(.4,'#e8703a'),(1.4,'#ffd8a0'))):r=math.sqrt(9.1-y*y)+.02;lat([(r-.02,y-.28),(r+.04,y),(r-.06,y+.28)],K(c,.6),(0,5,0),(0,1,0),26)
    for r,w,c in((4.0,.32,'#ffe0a0'),(4.6,.20,RO),(5.05,.14,CY)):lat([(r-w,-.05),(r+w,-.05),(r+w,.05),(r-w,.05)],K(c,.4,0,1),(0,5,0),(.28,1,.12),40)
    lat([(1.5,0),(.8,.6),(.4,2.0),(0,2.1)],K('#3a3a88',.6),(0,0,0),(0,1,0),12);[eto(math.cos(a)*1.9,.8,math.sin(a)*1.9,.5,OR_,1,.22,1.57-a) for a in(.6,1.57,2.6,4.7)]
def et_chat():
    # constellation : chat fait d'étoiles et de fils de lumière
    P={'a':(-2.0,6.6),'b':(-1.5,8.6),'c':(-.5,7.4),'d':(.5,7.4),'e':(1.5,8.6),'f':(2.0,6.6),'g':(1.2,5.2),'h':(-1.2,5.2),'i':(-1.9,2.2),'j':(1.9,2.2),'k':(3.4,3.4),'l':(3.0,5.0)}
    for u,v in('ab','bc','cd','de','ef','fg','gh','ha','hi','gj','ij','jk','kl'):tube([(P[u][0],P[u][1],0),(P[v][0],P[v][1],0)],.06,K(CY,.3,0,1),1,False,5)
    for i,(x,y) in enumerate(P.values()):eto(x,y,0,.50,[OR_,'#ffffff',RO][i%3])
    [eto(k*.75,6.4,.1,.34,CY) for k in S2];tube([(0,0,0),(0,2.2,0)],.14,K('#3a3a88',.5),1,False,8);cyl(0,0,0,1.2,.4,'#3a3a88',.5,14)
def et_phare():
    lat([(1.7,0),(1.3,.6),(1.0,3.0),(.85,5.6),(1.2,5.8),(1.2,6.0)],K('#5a4ac8',.45),(0,0,0),(0,1,0),18)
    for y,r in((1.4,1.26),(2.8,1.05),(4.2,.96)):lat([(r-.02,-.25),(r+.05,0),(r-.02,.25)],K(OR_,.4,.2),(0,y,0),(0,1,0),18)
    lat([(.75,6.0),(.75,7.2)],K('#fff6b0',.3,0,1),(0,0,0),(0,1,0),14);lat([(1.15,7.2),(.7,7.8),(0,8.3)],K('#3a3a98',.4),(0,0,0),(0,1,0),16);eto(0,9.2,0,.85,OR_);[eto(math.cos(a)*1.9,.55,math.sin(a)*1.9,.45,[RO,CY][i%2],1,.22,1.57-a) for i,a in enumerate((.4,1.57,2.7))];prisme([(-.45,0),(.45,0),(.45,1.3),(0,1.8),(-.45,1.3)],1.35,1.62,'#2a2a68',.6,0)
def et_comete():
    eto(0,5.6,0,1.7,OR_,1,.26);[tube([(-.5-.1*i,5.4-.5*i,0),(-3.0,4.6-.6*i,-.3*i),(-6.0+.6*i,2.6-.7*i,-.5*i)],lambda u:.36*(1-u)+.04,K(c,.3,0,1),8,False,7) for i,c in enumerate((RO,VI,CY))];tube([(0,0,0),(0,4.2,0)],.12,K(MT,.3,.7),1,False,7);cyl(0,0,0,.9,.35,'#3a3a88',.5,12)
def et_asteroide():
    R_=random.Random(4);B([(0,1.9,0,1.9,1.5,1.6),(1.2,2.5,.3,1.0,.9,1.0),(-1.2,1.5,-.2,1.1,.9,1.1)],K('#6a5ab8',.95),.22,2,340);[lat([(.0,-.04),(.32,-.04),(.44,.08),(.34,.10),(0,-.0)],K('#4a3a98',.95),p,d,9) for p,d in(((.2,2.2,1.55),(.1,.2,1)),((-1.0,2.0,.85),(-.3,.4,1)),((1.3,3.1,.95),(.3,.4,1)))];[lat([(.22,0),(.24,.8),(0,1.4)],K([CY,RO,OR_][i%3],.1,0,i%2),(math.cos(a)*1.3,2.6+.3*math.sin(a),math.sin(a)*.6),(math.cos(a),1,math.sin(a)*.5),6) for i,a in enumerate((.3,1.4,2.5,3.6,4.8))]
def et_arbre(sd,H,c,cl):
    def f():
        R_=random.Random(sd);tube([(0,-.2,0),(R_.uniform(-.3,.3),H*.35,0),(0,H*.62,0)],lambda u:H*.04*(1-.4*u),K('#4a3a98',.5),4,False,8)
        for i in range(8):a=i*2.4;q=H*(.10+.028*i);y=H*(.90-.05*i);tube([(0,H*.5,0),(math.cos(a)*q*.6,y-.3,math.sin(a)*q*.6),(math.cos(a)*q,y,math.sin(a)*q)],H*.013,K('#6a5ac8',.5),2,False,5);eto(math.cos(a)*q,y,math.sin(a)*q,H*.095,[c,cl][i%2],1,.24,1.57-a)
        eto(0,H*.98-.2,0,H*.12,cl)
    return f
def et_roule():el(0,0,0,1.1,1.1,1.1,K('#5a4ac8',.3),n=16);[eto(1.12*math.sin(a)*math.cos(b),1.12*math.sin(b),1.12*math.cos(a)*math.cos(b),.52,[OR_,RO,CY][i%3],1,.24,a) for i,(a,b) in enumerate(((0,0),(1.57,0),(3.14,0),(4.71,0),(.78,.95),(2.9,.95),(5,.95),(.78,-.95),(2.9,-.95),(5,-.95)))]
faire('etoiles',[et_planete,et_chat,et_phare,et_comete,et_asteroide,et_roule],('etarb',[et_arbre(1,8.4,OR_,'#ffffff'),et_arbre(2,6.6,RO,'#ffd0f0'),et_arbre(3,9.6,CY,'#ffffff'),et_arbre(4,5.6,VI,OR_)],(8.4,10.4),480,594),
 [lambda:eto(0,.30,0,.26,OR_),lambda:[eto(0,.22,0,.18,CY),eto(.3,.14,.1,.12,RO)],lambda:[lat([(.08,0),(.09,.3),(0,.5)],K(c,.1,0,k),(x,0,z),(x,1,z),6) for x,z,c,k in((0,0,CY,1),(.16,.05,VI,0),(-.12,.08,RO,0))]],
 dict(h=[.26,.10,.42],m=[.09,.05,.30],z=[.02,.02,.12],etoiles=2.0,nuage=([.85,.30,.80],[.10,.10,.42],.52,1.5,.7),aurore=([.2,.5,1.],[.9,.3,.7]),planete=[(-50,34,.20,[.5,.75,1.],[.2,.3,.8],[.9,.8,1.]),(48,24,.11,[1.,.7,.4],[.8,.35,.3],None),(120,50,.07,[1.,.6,.9],[.6,.2,.6],None)],el0=40,sd=231),
 "h=250,b=26,m=lambda c,s:.4+1.0*ss(.36,.70,vn(c*2.0+13,s*2.0+53)*.6+.5),K=.016,tal=3.2")
