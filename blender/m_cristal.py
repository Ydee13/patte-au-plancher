VI='#a45aff';RO='#ff6ad8';BU='#4a9aff';CY='#6ff0ff';RC='#4a3a68'
def cx(x,z,h,r,tx,tz,c,em=0,y0=-.3,k=6):
    vs=[];L_=[(.92,0),(1.05,.12),(.95,.66),(.02,1.0)]
    for q,t in L_:
        for j in range(k):a=(j+.5)/k*TAU;vs.append((x+tx*t+math.cos(a)*r*q,y0+h*t,z+tz*t+math.sin(a)*r*q))
    put(vs,[(i*k+j,i*k+(j+1)%k,(i+1)*k+(j+1)%k,(i+1)*k+j) for i in range(3) for j in range(k)],K(c,.06,.08,em),False)
def roc(R_,x,y,z,s,c=None):el(x,y,z,s*1.1,s*.85,s,K(c or R_.choice(['#4a3a68','#5a4a7a','#3f3058']),.95),R_.uniform(-.3,.3),R_.uniform(0,3),R_.uniform(-.3,.3),7)
def cs_geode():
    R_=random.Random(3);n=16
    for i in range(n):a=.35+i/(n-1)*(math.pi*2-.7)+math.pi/2;r=4.4;x,y=math.cos(a)*r,4.2+math.sin(a)*r;roc(R_,x,y,0,1.35);roc(R_,x*.98,y,-1.3,1.25)
    for i in range(9):
        for j in range(4):a=R_.uniform(0,TAU);q=R_.uniform(.0,3.4);roc(R_,math.cos(a)*q,4.2+math.sin(a)*q,-2.4,1.2) if j==0 else None
    for i in range(34):
        a=R_.uniform(0,TAU);q=3.55;d=Vector((-math.cos(a),-math.sin(a),R_.uniform(.0,.9))).normalized();l=R_.uniform(.9,2.0);c=[VI,RO,BU,CY][i%4];p=(math.cos(a)*q,4.2+math.sin(a)*q,R_.uniform(-1.4,.3));lat([(.26,0),(.28,l*.6),(0,l)],K(c,.06,.08,1 if i%4==0 else 0),p,tuple(d),6)
    for i in range(9):a=i/9*TAU;q=R_.uniform(.2,1.8);lat([(.34,0),(.36,1.1),(0,1.9)],K([RO,VI,CY][i%3],.06,.08,1 if i%3==2 else 0),(math.cos(a)*q,4.2+math.sin(a)*q,-1.8),(math.cos(a)*.3,math.sin(a)*.3,1),6)
def cs_aiguilles():
    for x,z,h,r,tx,tz,c,e in((0,0,9.6,1.05,.6,.2,VI,0),(1.9,.7,6.4,.75,1.8,.5,RO,0),(-1.8,.5,7.4,.8,-1.7,.3,BU,0),(.6,1.9,4.2,.6,.5,1.5,CY,1),(-.8,-1.7,5.4,.65,-.6,-1.4,RO,1),(3.0,-.6,3.4,.5,1.5,-.6,VI,1),(-3.1,-.3,3.0,.48,-1.4,-.4,CY,0),(-1.6,2.1,2.4,.4,-.8,.9,VI,0),(2.0,2.2,2.0,.36,.9,.8,BU,1)):cx(x,z,h,r,tx,tz,c,e)
    R_=random.Random(2);[roc(R_,math.cos(a)*2.9,.15,math.sin(a)*2.5,R_.uniform(.7,1.1)) for a in[i/9*TAU for i in range(9)]]
def cs_mine():
    b='#7a5232';R_=random.Random(5)
    for k in S2:tube([(k*2.3,0,0),(k*2.1,3.9,0)],.28,K(b,.9),1,False,8)
    tube([(-2.8,4.0,0),(2.8,4.0,0)],.30,K(b,.9),1,False,8);[tube([(k*2.1,2.8,0),(k*1.2,3.9,0)],.15,K(b,.9),1,False,6) for k in S2];prisme([(-2.1,0),(2.1,0),(2.1,2.9),(1.2,3.8),(-1.2,3.8),(-2.1,2.9)],-.9,-.7,'#0f0b18',.98,0);boite(0,4.75,.15,2.6,.8,.14,'#8a6040',.85);patte(0,4.75,.26,.85,K('#ffd23a',.4))
    [roc(R_,math.cos(a)*3.5,1.4+math.sin(a)*3.6,-1.0,1.55) for a in[i/10*math.pi for i in range(11)]];[roc(R_,k*3.3,.4,.2,1.1) for k in S2]
    for k in S2:tube([(k*.6,.12,-.7),(k*.6,.12,4.4)],.07,K('#8a92a4',.35,.8),1,False,5)
    [boite(0,.05,z,1.9,.12,.32,'#6a4428',.95,bev=.02) for z in(0,.8,1.6,2.4,3.2,4.0)]
    prisme([(-.85,1.5),(.85,1.5),(.6,.55),(-.6,.55)][::-1],1.6,3.4,'#5a6272',.45,.04,.6);[lat([(0,-.08),(.28,-.08),(.28,.08),(0,.08)],K('#3a404e',.4,.7),(k*.62,.32,z),(1,0,0),12) for k in S2 for z in(2.0,3.0)]
    for i in range(10):cx(R_.uniform(-.55,.55),2.5+R_.uniform(-.65,.65),R_.uniform(.7,1.2),.17,R_.uniform(-.2,.2),R_.uniform(-.2,.2),[VI,RO,CY,BU][i%4],i%2,1.3)
    tube([(1.9,2.7,.35),(1.9,2.3,.35)],.03,K('#3a404e',.4,.7),1,False,4);el(1.9,2.1,.35,.18,.24,.18,K('#ffd88a',.3,0,1),n=8)
def cs_arche():
    R_=random.Random(8);n=13
    for i in range(n):t=i/(n-1);a=math.pi*t;roc(R_,math.cos(a)*5.0,math.sin(a)*5.8,0,1.25+.5*abs(math.cos(a)))
    for i in range(15):a=math.pi*R_.uniform(.1,.9);l=R_.uniform(.8,1.8);lat([(.22,0),(.24,l*.6),(0,l)],K([VI,CY,RO][i%3],.06,.08,1 if i%3==1 else 0),(math.cos(a)*4.2,math.sin(a)*4.9,R_.uniform(-.5,.5)),(-math.cos(a)*.3,-1,0),6)
def cs_pilier(sd,H,c,c2):
    def f():
        R_=random.Random(sd);[cx(x*H*.05,z*H*.05,H*h,H*.075*r,x*H*.05,z*H*.05,[c,c2][i%2],1 if i==1 else 0) for i,(x,z,h,r) in enumerate(((0,0,1,1),(1.6,.4,.62,.7),(-1.5,.5,.7,.75),(.3,1.6,.42,.6),(-.6,-1.4,.5,.62)))];[roc(R_,math.cos(a)*H*.12,.05,math.sin(a)*H*.12,H*.06) for a in(.3,1.8,3.2,4.9)]
    return f
def cs_roule():
    el(0,0,0,1.15,1.15,1.15,K(RC,.9),n=14)
    for i in range(26):y=1-2*(i+.5)/26;r=math.sqrt(1-y*y);a=i*2.39996;d=Vector((r*math.cos(a),y,r*math.sin(a)));l=.45+.2*(i%3);lat([(.20,-.1),(.22,l*.55),(0,l)],K([VI,RO,CY,BU][i%4],.06,.08,1 if i%4==2 else 0),tuple(d*1.08),tuple(d),6)
faire('cristal',[cs_geode,cs_aiguilles,cs_mine,cs_arche,cs_roule],('crpil',[cs_pilier(1,8.5,VI,CY),cs_pilier(2,6.6,RO,VI),cs_pilier(3,9.8,BU,CY),cs_pilier(4,5.4,'#7a5aff',RO)],(6,10.4),380,660),
 [lambda:[cx(x,z,h,.09,x*.5,z*.5,c,e,-.05) for x,z,h,c,e in((0,0,.6,VI,1),(.17,.05,.4,CY,0),(-.13,.1,.45,RO,0))],lambda:[cx(x,z,h,.08,x*.5,z*.5,c,e,-.05) for x,z,h,c,e in((0,0,.45,BU,0),(.15,-.05,.34,CY,1))],lambda:[el(x,.07,z,r,r*.7,r,K('#5a4a7a',.95),n=6) for x,z,r in((0,0,.2),(.25,.1,.12))]],
 dict(h=[.20,.07,.34],m=[.075,.03,.18],z=[.02,.012,.07],etoiles=.5,el0=52,sol=[.5,.25,.8],nuage=([.30,.12,.44],[.06,.03,.14],.44,1.6,.9),sd=171),
 "h=340,b=30,m=lambda c,s:.7+.75*ss(.28,.70,vn(c*2.8+5,s*2.8+23)*.6+.5),K=.014,tal=4.0")
