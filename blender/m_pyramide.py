SB='#d9b06a';S1='#c99c55';S3='#e6c484';OR_='#e8b43a';LA='#2456b8'
def py_pyramide():
    R_=random.Random(3);n=11;a0=11.5
    for i in range(n):
        a=a0*(1-i/n);h=1.22;c=[SB,S1,S3][i%3];boite(0,i*h+h/2,0,a*2,h,a*2,c,.95,bev=.06)
        if i<8:
            for k in range(7):
                s=R_.randrange(4);u=R_.uniform(-.85,.85)*a;x,z=[(u,a),(a,u),(u,-a),(-a,u)][s];pierre(R_,x,i*h+h/2,z,1.2,h*.92,1.2,0,.03,R_.choice([S1,S3,SB]),.05)
    lat([(1.55,0),(.0,1.9)],K(OR_,.2,.85),(0,n*1.22,0),(0,1,0),4)
    # entrée, rampe, lampes, hiéroglyphes
    for k in S2:boite(k*1.5,2.0,a0+.5,1.0,4.0,1.8,S3,.9,bev=.08);cyl(k*2.7,0,a0+1.9,.42,1.5,S1,.9,8,.55);lat([(0,0),(.36,.1),(.28,.55),(0,1.25)],K('#ff9a1e',.4,0,1),(k*2.7,1.5,a0+1.9),(0,1,0),8)
    boite(0,4.35,a0+.5,4.4,.8,2.0,S3,.9,bev=.08);boite(0,1.8,a0+.35,2.0,3.6,1.0,'#2a1c10',.95);boite(0,4.4,a0+1.52,1.8,.42,.06,LA,.5,bev=0);patte(0,4.4,a0+1.60,.55,K(OR_,.3,.8))
    for i in range(5):boite(0,.16,a0+2.0+i*1.1,2.6,.32,1.0,[SB,S1][i%2],.95)
def py_sphinx():
    c=K(SB,.9);c2=K(S1,.9);boite(0,.55,0,6.0,1.1,12.4,S1,.95,bev=.10);boite(0,1.25,0,5.4,.5,11.8,S3,.95,bev=.08)
    B([(0,3.1,-1.6,1.9,1.7,3.9),(0,3.3,1.6,1.75,2.0,1.6),(-1.75,2.4,-4.0,.85,1.2,1.4),(1.75,2.4,-4.0,.85,1.2,1.4)],c,.20,4,900)
    for k in S2:tube([(k*1.15,2.1,1.2),(k*1.2,2.05,3.6),(k*1.2,2.0,5.4)],.62,c,2,False,10);el(k*1.2,1.95,5.6,.70,.55,.72,c2,n=12);[tube([(k*1.2+d,1.8,6.1),(k*1.2+d,2.2,6.25)],.05,K('#8a6a36',.9),1,False,4) for d in(-.22,0,.22)]
    B([(0,6.6,2.0,1.45,1.35,1.30),(-.42,6.15,3.05,.52,.40,.45),(.42,6.15,3.05,.52,.40,.45),(0,5.0,1.8,1.05,1.3,1.0)],c,.12,3,900)
    # coiffe rayée
    for i in range(9):
        t=i/8;y=7.7-3.6*t;w=1.35+1.15*t-(.35 if i>7 else 0);cc=LA if i%2 else OR_
        for k in S2:bx((.62,.44,1.5-.35*t),(k*w,y,1.55),K(cc,.4,.0 if i%2 else .5),(0,0,k*.18),.05)
    lat([(1.72,0),(1.62,.55),(1.1,1.15),(0,1.35)],K(OR_,.35,.5),(0,7.2,1.7),(0,1,-.10),18)
    for k in S2:lat([(.55,-.1),(.36,.5),(0,1.05)],c,(k*.85,8.0,1.9),(k*.25,1,0),6);el(k*.52,6.85,3.12,.26,.16,.12,K('#5fe8ff',.3,0,1),0,0,k*.15,10);tube([(k*.2,7.12,3.2),(k*.58,7.2,3.15),(k*1.0,7.0,2.85)],.08,K(LA,.5),3,False,6)
    el(0,6.42,3.45,.17,.12,.10,K('#8a6a36',.8),n=8);tube([(0,5.2,3.0),(0,4.4,3.2),(0,4.1,3.1)],.24,K(LA,.5),2,False,8);tube([(0,8.3,2.9),(0,8.9,3.1),(.05,9.2,2.95)],lambda u:.13*(1-u*.5),K(OR_,.3,.8),3,False,7)
    tube([(1.8,1.7,-5.4),(2.9,1.6,-4.4),(2.95,1.6,-2.6),(2.6,1.6,-1.6)],.30,c,5,False,9)
def py_obelisque():
    boite(0,.35,0,3.2,.7,3.2,S1,.95);boite(0,.95,0,2.4,.5,2.4,S3,.95);lat([(1.28,1.2),(.86,10.2)],K(SB,.85),(0,0,0),(0,1,0),4);lat([(.88,10.2),(0,11.6)],K(OR_,.2,.85),(0,0,0),(0,1,0),4)
    R_=random.Random(6)
    for s in range(4):
        q=set(bpy.context.scene.objects)
        for i in range(8):
            y=1.9+i*1.02;z=(.905-(y-1.2)/9*.297)+.02;t=R_.randrange(5);m=K('#7a5a2c',.95)
            if t==0:ring(.20,.05,(0,y,z),m,math.pi/2,0,10,4)
            elif t==1:[boite(d,y,z,.08,.5,.05,'#7a5a2c',.95,bev=0) for d in(-.22,0,.22)]
            elif t==2:patte(0,y,z,.55,m)
            elif t==3:tube([(-.28,y-.1,z),(-.14,y+.12,z),(0,y-.1,z),(.14,y+.12,z),(.28,y-.1,z)],.045,m,1,False,4)
            else:prisme([(-.25,y-.2),(.25,y-.2),(0,y+.25)],z-.02,z+.03,'#7a5a2c',.95,0)
        for o in set(bpy.context.scene.objects)-q:o.matrix_world=Matrix.Rotation(s*math.pi/2,4,'Z')@o.matrix_world
    for a in(.6,2.2,4.1):pierre(R_,math.cos(a)*2.9,.3,math.sin(a)*2.9,.9,.6,.8,a,.3,S1)
def py_colonnes():
    R_=random.Random(5)
    for i,x in enumerate((-5.4,-1.8,1.8,5.4)):
        h=7.4 if i!=3 else 4.2;boite(x,.3,0,2.0,.6,2.0,S1,.95);cyl(x,.6,0,.72,h,SB,.9,16,.64)
        for y in(1.3,2.7,4.4,6.4):
            if y<h:cyl(x,y,0,.755,.26,LA if y in(1.3,4.4) else '#c23a26',.6,16)
        if i!=3:
            lat([(.64,0),(.70,.2),(1.15,1.05),(1.22,1.25),(1.0,1.3)],K('#4f9a6a',.7),(x,h+.6,0),(0,1,0),16)
            for j in range(8):a=j/8*TAU;tube([(x+math.cos(a)*.68,h+.7,math.sin(a)*.68),(x+math.cos(a)*1.14,h+1.75,math.sin(a)*1.14)],.05,K(OR_,.4,.5),2,False,5)
            boite(x,h+2.0,0,1.5,.35,1.5,S3,.95)
    boite(-1.8,10.45,0,9.0,.75,1.8,SB,.95,bev=.08);boite(-1.8,11.0,0,9.6,.4,2.3,S3,.95,bev=.08)
    for k in S2:prisme([(-2.7,10.2),(-1.8,10.75),(-.9,10.2),(-1.8,10.35)],k*.92-.05,k*.92+.05,OR_,.3,0,.7);el(-1.8,10.5,k*.95,.24,.24,.10,K('#c23a26',.3),n=10)
    cyl(5.2,.15,2.6,.70,2.6,SB,.9,14);bpy.context.scene.objects[-1].matrix_world=Matrix.Translation(G(4.2,.75,2.8))@Matrix.Rotation(1.45,4,'Y')@Matrix.Rotation(.35,4,'X')@Matrix.Translation(-G(5.2,.15,2.6))@bpy.context.scene.objects[-1].matrix_world
    for i in range(7):s=R_.uniform(.4,.9);pierre(R_,R_.uniform(-6,7),s*.3,R_.uniform(1.4,3.4),s*1.3,s,s,R_.uniform(0,3),.6,R_.choice([S1,SB]))
def py_vase():
    for x,z,s,c in((0,0,1.5,'#c8643a'),(1.5,.6,1.0,LA),(-1.2,.9,.8,'#d9a24a')):
        lat([(0,0),(.42,0),(.80,.55),(.92,1.05),(.72,1.55),(.36,1.85),(.34,2.05),(.50,2.2),(.40,2.2),(.26,2.0)],K(c,.55),(x,0,z),(0,1,0),20)
        for o in [bpy.context.scene.objects[-1]]:o.matrix_world=Matrix.Translation(G(x,0,z))@Matrix.Scale(s,4)@Matrix.Translation(-G(x,0,z))@o.matrix_world
        for y in(.62,1.42):r=(.845 if y<1 else .79)*s;ring(r,.05*s,(x,y*s,z),K(OR_,.35,.6),0,n=20,v=5)
def py_scarabe():
    c=K('#1f9a8a',.18,.35);d=K('#12645a',.2,.4);el(0,0,0,1.5,1.5,1.5,K('#b98a4a',.9),n=18);R_=random.Random(3)
    for i in range(12):v=Vector((R_.gauss(0,1),R_.gauss(0,1),R_.gauss(0,1))).normalized()*1.35;el(v.x,v.y,v.z,.42,.36,.42,K(['#a87838','#c99c55'][i%2],.95),n=6)
    for s in S2:
        q=set(bpy.context.scene.objects);el(0,0,1.45,.62,.80,.40,c,n=14);tube([(0,.72,1.6),(0,-.75,1.6)],.035,K(OR_,.3,.8),2,False,5);el(0,.80,1.45,.40,.26,.30,d,n=10)
        for k in S2:[tube([(k*.5,y,1.4),(k*.85,y+.12,1.42),(k*1.0,y-.18,1.25)],.06,d,2,False,5) for y in(.4,0,-.4)]
        for o in set(bpy.context.scene.objects)-q:o.matrix_world=Matrix.Rotation(0 if s>0 else math.pi,4,'Z')@o.matrix_world
faire('pyramide',[py_pyramide,py_sphinx,py_obelisque,py_colonnes,py_vase,py_scarabe],None,
 [touffe_(1,['#b8a24a','#c9b25a','#9a8a3a'],.45,7),touffe_(3,['#8a9a4a','#a8a84a'],.5,8),lambda:[el(x,.10,z,r,r*.7,r,K('#b98a50',.95),n=6) for x,z,r in((0,0,.2),(.25,.1,.12),(-.1,.24,.1))]],
 dict(h=[1.,.80,.52],m=[.46,.68,.92],z=[.10,.32,.78],sol=[1.,.6,.25],nuage=([1.1,.98,.84],[.72,.62,.62],.60,1.0,.7),el0=40,sd=41),
 "h=150,b=26,m=lambda c,s:.35+.9*ss(.40,.70,vn(c*2.2+17,s*2.2+41)*.6+.5),K=.010,tal=2.6,ter=1")
