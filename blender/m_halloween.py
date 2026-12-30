def hl_manoir():
    c='#8a7fae';c2='#6f6592';t_='#4b4270';b='#a79bc6';R_=random.Random(3)
    boite(0,.35,0,11.4,.7,8.4,'#8b84a0',.9);boite(-1.2,3.2,0,7.6,5.2,6.4,c);boite(3.6,4.6,.6,3.6,8.2,4.6,c2);boite(-1.2,7.0,.0,5.6,2.6,5.0,c2)
    toit(-1.2,8.2,0,5.8,3.6,5.2,t_);toit(-1.2,5.8,0,7.8,1.6,6.6,t_)
    lat([(3.3,0),(2.9,.5),(2.0,2.6),(.7,5.2),(0,5.9)],K(t_,.7),(3.6,8.6,.6),(0,1,0),4);tube([(3.6,14.2,.6),(3.6,15.6,.6)],.06,K('#1c1826',.5),1,False,6);prisme([(3.6,15.6),(4.5,15.35),(3.6,15.1)],.57,.63,'#c8742a')
    for y in range(12):
        for k in S2:boite(-1.2+k*3.81,.9+y*.42,3.2,.08,.30,.10,b,bev=0)
    for x in(-3.6,-1.2,1.2):fen(x,3.9,3.22,.95,1.7,c='#ffb52e')
    for x in(-2.5,.1):fen(x,7.2,2.52,.9,1.3,c='#ffb52e')
    for y in(3.4,6.9):fen(3.6,y,2.92,1.1,1.7,c='#ff9a1e')
    for z in(-1.4,1.4):fen(-5.03,3.6,z,1.0,1.6,1,c='#ffb52e');fen(5.42,5.4,z*.6+.6,.9,1.6,1,c='#ff9a1e')
    # porche, porte, marches
    boite(-1.2,1.7,3.35,1.5,2.5,.18,'#2b1c18');boule(-.75,1.6,3.5,.09,'#d8a53a',.3,m=.8);toit(-1.2,3.05,4.1,3.0,.9,1.9,t_)
    for k in S2:cyl(-1.2+k*1.25,.7,4.8,.11,2.4,b,n=10)
    for i in range(3):boite(-1.2,.52-i*.18,4.8+i*.42,2.8,.18,.5,'#5d566e')
    # cheminée, planches clouées, lierre, chauves-souris
    boite(-3.6,9.6,-1.0,.9,3.2,.9,'#51414a');boite(-3.6,11.2,-1.0,1.15,.25,1.15,c2);bx((1.5,.18,.08),(-3.6,4.1,3.34),K('#6b5038',.9),(0,0,.4),0);bx((1.5,.18,.08),(-3.6,3.6,3.36),K('#6b5038',.9),(0,0,-.3),0)
    for i in range(16):x=R_.uniform(-5,-3.4);el(x,R_.uniform(.8,4.6),3.24,.32,.36,.10,K('#39502e',.95),n=7)
    for x,y,z,a in((1.5,11.6,2.6,.2),(5.6,12.6,1.8,-.3),(-2.6,13.0,1.4,.4)):
        el(x,y,z,.16,.24,.16,K('#17131f',.8),n=8)
        for k in S2:put([(x,y+.1,z),(x+k*.75,y+.42,z+a),(x+k*1.15,y+.05,z+a),(x+k*.72,y-.05,z+a),(x+k*.38,y-.18,z)],[(0,1,2,3,4)],K('#17131f',.8),False)
def visage(R0,y,z0,c='#ffd23a'):
    e=K(c,.4,0,1)
    for k in S2:prisme([(k*.30*R0,y+.12*R0),(k*.62*R0,y+.20*R0),(k*.44*R0,y+.48*R0)],z0*.80,z0*.93,c,k=1,bev=0)
    prisme([(-.09*R0,y),(.09*R0,y),(0,y+.17*R0)],z0*.92,z0*1.0,c,k=1,bev=0)
    P=[(-.62,-.10),(-.40,-.20),(-.33,-.10),(-.20,-.26),(-.08,-.16),(.08,-.28),(.20,-.18),(.33,-.26),(.42,-.12),(.62,-.10),(.44,-.42),(.0,-.54),(-.44,-.42)];put([(x*R0,y+q*R0,z0*(1.0-.30*abs(x)**2+.0)) for x,q in P]+[(0,y-.34*R0,z0*1.02)],[(i,(i+1)%13,13) for i in range(13)],e,False)
def courge(x,y,z,r,c='#f07a16',v=1,n=11,tige=1):
    for i in range(n):a=i/n*TAU;el(x+math.cos(a)*r*.46,y,z+math.sin(a)*r*.46,r*.56,r*.80,r*.56,K(c if i%2 else "#e0650c",.5),n=10)
    if tige:tube([(x,y+r*.62,z),(x+r*.05,y+r*.95,z),(x+r*.22,y+r*1.18,z+.05*r)],lambda u:r*.13*(1-.35*u),K('#5f7a34',.8),4,False,8)
def hl_citrouille():
    courge(0,2.0,0,2.5);visage(2.5,2.0,2.52);courge(3.0,.75,1.2,.95,'#f58a22');courge(-2.8,.6,1.5,.75,'#e86a10');courge(-3.5,.45,.2,.55,'#ffb04a')
    R_=random.Random(2)
    for i in range(5):a=R_.uniform(0,TAU);tube([(math.cos(a)*1.6,.2,math.sin(a)*1.6),(math.cos(a)*2.8,.45,math.sin(a)*2.8),(math.cos(a+.3)*3.8,.12,math.sin(a+.3)*3.8)],.07,K('#4d6b2c',.9),4,False,5);el(math.cos(a)*3.0,.42,math.sin(a)*3.0,.55,.07,.45,K('#5f7a34',.9),n=8)
    # chapeau de sorcière
    lat([(2.1,3.62),(2.0,3.72),(1.15,3.80),(.95,4.3),(.55,5.5),(.2,6.5)],K('#33254f',.8),(0,0,0),(0,1,0),22);tube([(0,6.4,0),(.25,6.9,0),(.75,7.05,0)],lambda u:.24*(1-u)+.04,K('#33254f',.8),4,False,8);lat([(1.17,3.80),(1.20,3.85),(1.08,4.25),(1.0,4.25)],K('#8e4bff',.5),(0,0,0),(0,1,0),22);bx((.62,.5,.1),(0,4.05,1.14),K('#ffcf3a',.3,.7),(-.2,0,0),.05)
def hl_tombes():
    R_=random.Random(5);S9=['#7d7a88','#6b6877','#8d8a96']
    for i,(x,z) in enumerate(((-3.2,0),(-1.1,.6),(1.2,-.2),(3.3,.5),(-2.2,-2.6),(.2,-2.8),(2.4,-2.7))):
        c=S9[i%3];a=R_.uniform(-.12,.12);h=R_.uniform(1.3,1.9);q=set(bpy.context.scene.objects)
        if i%3==2:bx((.24,h+.5,.24),(0,(h+.5)/2,0),K(c,.9),bev=.04);bx((1.0,.24,.24),(0,h*.85,0),K(c,.9),bev=.04)
        else:P=[(-.55,0),(.55,0),(.55,h*.72)]+[(.55*math.cos(t),h*.72+.55*math.sin(t)) for t in(.5,1.05,1.57,2.1,2.64)]+[(-.55,h*.72)];prisme(P,-.13,.13,c,.9,.04);bx((.6,.07,.04),(0,h*.70,.15),K('#4b4857',.9),bev=0);bx((.42,.07,.04),(0,h*.52,.15),K('#4b4857',.9),bev=0);patte(0,h*.95,.14,.5,K('#4b4857',.9))
        M_=Matrix.Translation(G(x,0,z))@Matrix.Rotation(a,4,'Y')
        for o in set(bpy.context.scene.objects)-q:o.matrix_world=M_@o.matrix_world
        B([(x,.02,z+.8,.55,.16,.85)],K('#4a3a34',.95),.10,2,90);mousse(R_,x+R_.uniform(-.4,.4),.06,z+.2,.3)
    # grille en fer
    f=K('#1d1a28',.45,.5)
    for i in range(15):x=-5.2+i*.74;tube([(x,0,2.3),(x,1.75,2.3)],.045,f,1,False,5);lat([(.09,0),(0,.28)],f,(x,1.72,2.3),(0,1,0),6)
    for y in(.35,1.45):tube([(-5.3,y,2.3),(5.3,y,2.3)],.045,f,1,False,5)
    for k in S2:boite(k*5.5,1.1,2.3,.65,2.2,.65,'#5d5968',.9);courge(k*5.5,2.55,2.3,.42)
def hl_lampe():
    f=K('#1d1a28',.45,.5);tube([(0,0,0),(0,4.0,0),(.1,4.8,0),(.75,5.1,0),(1.3,4.8,0)],.10,f,6,False,8);lat([(.42,0),(.34,.22),(.12,.6),(.12,2.0)],f,(0,0,0),(0,1,0),10);tube([(1.3,4.8,0),(1.3,4.4,0)],.03,f,1,False,5);courge(1.3,3.9,0,.55);q=set(bpy.context.scene.objects);visage(.55,0,.56)
    for o in set(bpy.context.scene.objects)-q:o.matrix_world=Matrix.Translation(G(1.3,3.9,0))@o.matrix_world
def hl_roule():
    for i in range(12):a=i/12*TAU;el(math.cos(a)*.62,0,math.sin(a)*.62,.92,1.55,.92,K('#f07a16' if i%2 else '#dc620a',.5),n=12)
    for s in S2:
        q=set(bpy.context.scene.objects);visage(1.6,0,1.60)
        for o in set(bpy.context.scene.objects)-q:o.matrix_world=Matrix.Rotation(0 if s>0 else math.pi,4,'Z')@o.matrix_world
    tube([(0,1.4,0),(.15,1.8,0)],.22,K('#5f7a34',.8),2,False,8)
faire('halloween',[hl_manoir,hl_citrouille,hl_tombes,hl_lampe,hl_roule],('hante',[a_mort(3,10.5),a_mort(8,9.6,'#443646'),a_mort(21,11.2,'#332a34'),a_mort(33,8.6,'#4a3c44')],(12,13),512,560),
 [touffe_(1,['#4a4a3a','#5a5538','#3e4034'],.5),touffe_(2,['#5a4a52','#4a3f4a'],.4,7),lambda:courge(0,.22,0,.30)],
 dict(h=[.62,.20,.05],m=[.13,.045,.16],z=[.018,.010,.055],etoiles=.6,lune=([1.,.72,.30],.0075),el0=26,nuage=([.42,.16,.16],[.07,.03,.10],.47,1.1,.85),sd=9),
 "h=230,b=22,m=lambda c,s:.35+1.0*ss(.35,.72,vn(c*1.9+51,s*1.9+13)*.6+.5),K=.024,tal=1.7")
