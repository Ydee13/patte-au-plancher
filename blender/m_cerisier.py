VR='#d8321f';NO='#2a2226';PI_='#a49c92';PI2='#8b847c';TU='#3f4c5c'
def toitp(y,a,h,c=TU,releve=.55,ep=.22):
    # toit japonais carré à coins relevés
    n=8;vs=[];R9=[(1.0,0),(.72,.30),(.46,.62),(.30,1.0)]
    for r,t in R9:
        for i in range(4*n):
            k=i//n;u=(i%n)/n*2-1;x,z=[(u,1),(1,-u),(-u,-1),(-1,u)][k];up=releve*(abs(u)**3)*(r**3);vs.append((x*a*r,y+h*t+up,z*a*r))
    m=4*n;put(vs+[(x,q-ep,z) for x,q,z in vs[:m]],[(j*m+i,j*m+(i+1)%m,(j+1)*m+(i+1)%m,(j+1)*m+i) for j in range(3) for i in range(m)]+[(4*m+i,4*m+(i+1)%m,(i+1)%m,i) for i in range(m)]+[tuple(4*m+i for i in range(m))[::-1],tuple(3*m+i for i in range(m))],K(c,.55),False)
    for sx in S2:
        for sz in S2:tube([(sx*a*.31,y+h,sz*a*.31),(sx*a*.6,y+h*.48,sz*a*.6),(sx*a*1.0,y+releve+.05,sz*a*1.0),(sx*a*1.07,y+releve+.35,sz*a*1.07)],.13,K('#2c3643',.5),4,False,6)
def cr_pagode():
    boite(0,.45,0,8.4,.9,8.4,PI_,.9,bev=.1);boite(0,1.0,0,7.4,.4,7.4,PI2,.9)
    for i in range(3):boite(0,.75-i*.3,4.4+i*.45,2.6,.3,.5,PI2,.9)
    y=1.2
    for i,(a,h) in enumerate(((2.7,2.7),(2.25,2.0),(1.85,1.8),(1.45,1.6),(1.1,1.4))):
        boite(0,y+h/2,0,a*2,h,a*2,'#f2e9da',.8,bev=.02)
        for sx in(-1,-.33,.33,1):
            for s in S2:boite(sx*a,y+h/2,s*(a+.03),.22,h,.2,VR,.45,bev=.02);boite(s*(a+.03),y+h/2,sx*a,.2,h,.22,VR,.45,bev=.02)
        for s in S2:
            boite(0,y+.25,s*(a+.05),a*2+.3,.18,.16,VR,.45,bev=0);boite(0,y+h-.2,s*(a+.05),a*2+.3,.24,.18,VR,.45,bev=0);boite(s*(a+.05),y+.25,0,.16,.18,a*2+.3,VR,.45,bev=0);boite(s*(a+.05),y+h-.2,0,.18,.24,a*2+.3,VR,.45,bev=0)
            if i:fen(0,y+h*.52,s*(a+.02),a*.46,h*.42,0,'#ffd88a',NO);fen(s*(a+.02),y+h*.52,0,a*.46,h*.42,1,'#ffd88a',NO)
        toitp(y+h,a+1.45,.95);y+=h+.78
        for sx in S2:
            for sz in S2:x,z=sx*(a+1.3),sz*(a+1.3);q=y-.78+.12;el(x,q,z,.17,.22,.17,K('#ff7a3a',.4,0,1),n=8)
    boite(0,2.3,2.76,1.5,2.2,.12,NO,.6);cyl(0,y,0,.13,3.6,'#d9a53a',.3,8,.05,.8)
    for i in range(6):ring(.42-.045*i,.06,(0,y+.6+i*.42,0),K('#d9a53a',.3,.8),0,n=14,v=5)
def cr_torii():
    for k in S2:
        tube([(k*3.35,0,0),(k*3.15,3.6,0),(k*2.95,7.2,0)],lambda u:.42-.06*u,K(VR,.35),2,False,14);cyl(k*3.35,-.1,0,.62,.75,NO,.6,14)
        for z in S2:tube([(k*3.5,0,z*1.3),(k*3.38,3.0,z*1.05)],.20,K(VR,.35),1,False,9);cyl(k*3.5,-.1,z*1.3,.3,.4,NO,.6,9)
        for y in(1.0,2.4):boite(k*3.35,y,0,.22,.26,2.9,VR,.4)
    boite(0,5.6,0,8.0,.52,.46,VR,.35);P=[(-5.0,7.95),(-2.6,7.32),(0,7.14),(2.6,7.32),(5.0,7.95)];n=len(P)
    for dy,h,d,c in((0,.55,.62,VR),(.55,.34,.86,NO)):prisme([(x*(1+.03*(dy>0)),y+dy) for x,y in P]+[(x*(1+.03*(dy>0)),y+dy+h) for x,y in P[::-1]],-d/2,d/2,c,.4,.03)
    boite(0,6.42,.05,1.15,1.25,.30,NO,.5);bx((.9,1.0,.08),(0,6.42,.22),K('#d9a53a',.3,.7),bev=.02);patte(0,6.42,.30,.9,K(NO,.6))
    # corde sacrée et papiers
    tube([(-2.9,5.1,.3),(-1.5,4.62,.42),(0,4.48,.46),(1.5,4.62,.42),(2.9,5.1,.3)],lambda u:.13+.14*math.sin(u*math.pi),K('#e6d6a4',.85),6,False,9)
    for x in(-1.9,-.65,.65,1.9):
        y=4.45+abs(x)*.12
        for i in range(3):prisme([(x-.16+.12*(i%2),y-.3-i*.36),(x+.16+.12*(i%2),y-.22-i*.36),(x+.16+.12*(i%2),y+.08-i*.36),(x-.16+.12*(i%2),y-i*.36)],.42,.45,'#ffffff',.7,0)
def cr_lanterne():
    c=PI_;d=PI2;R_=random.Random(3)
    lat([(0,0),(1.0,0),(1.0,.28),(.72,.40),(.40,.55),(.36,1.9),(.52,2.1),(.92,2.3),(.92,2.55),(0,2.55)],K(c,.9),(0,0,0),(0,1,0),6)
    for i in range(6):a=(i+.5)/6*TAU;boite(math.cos(a)*.62,3.0,math.sin(a)*.62,.16,.95,.16,d,.9,-a)
    lat([(0,0),(.46,0),(.46,.85),(0,.85)],K('#ffc46a',.4,0,1),(0,2.56,0),(0,1,0),6);lat([(.95,3.42),(1.45,3.38),(1.5,3.55),(.85,3.95),(.34,4.25),(0,4.3)],K(c,.9),(0,0,0),(0,1,0),6);lat([(.18,4.25),(.34,4.4),(.36,4.6),(.2,4.8),(0,5.05)],K(d,.9),(0,0,0),(0,1,0),10)
    for i in range(5):a=R_.uniform(0,TAU);mousse(R_,math.cos(a)*.95,.3,math.sin(a)*.95,.3)
    mousse(R_,.5,4.0,.4,.35)
    for i in range(6):a=R_.uniform(0,TAU);r=R_.uniform(1.4,2.2);s=R_.uniform(.25,.5);el(math.cos(a)*r,s*.4,math.sin(a)*r,s,s*.7,s*.9,K(ST[i%5],.9),n=7)
def cr_pont():
    # bassin, pont rouge bombé, carpes
    lat([(0,.10),(4.3,.10),(4.5,.05)],K('#3aa7b8',.08,.1),(0,0,0),(0,1,0),30);R_=random.Random(8)
    for i in range(22):a=i/22*TAU;s=R_.uniform(.35,.65);el(math.cos(a)*4.6,.16,math.sin(a)*4.6,s,s*.55,s*.8,K(ST[i%5],.9),0,a,0,7)
    n=9;Y=lambda x:.35+1.9*math.cos(x/5.4*1.45)
    for i in range(n*2):x=-5.0+i*(10.0/(n*2-1));bx((.52,.14,2.2),(x,Y(x),0),K('#b8482e' if i%2 else '#c9553a',.6),(0,0,-math.sin(x/5.4*1.45)*.48),.02)
    for z in S2:
        tube([(x,Y(x)+1.05,z*1.1) for x in[-5.0+i for i in range(11)]],.10,K(VR,.35),2,False,7);tube([(x,Y(x)-.1,z*1.0) for x in[-5.0+i for i in range(11)]],.16,K(VR,.4),2,False,7)
        for x in(-5,-3.3,-1.65,0,1.65,3.3,5):cyl(x,Y(x)-.1,z*1.1,.12,1.3,VR,.35,8);el(x,Y(x)+1.28,z*1.1,.15,.19,.15,K('#d9a53a',.3,.7),n=8)
    for x,z,a,c in((-1.5,2.6,.4,'#ff7a2a'),(1.7,2.9,2.2,'#ffffff'),(.4,-2.9,1.2,'#ff4a2a')):el(x,.16,z,.52,.07,.16,K(c,.3),0,a,0,9);el(x-math.cos(a)*.55,.16,z+math.sin(a)*.55,.18,.04,.22,K(c,.3),0,a,0,7)
    for x,z in((-2.9,-1.9),(2.6,1.9),(-2.4,2.2)):
        for i in range(3):cyl(x+i*.5-.4,.12,z+(i%2)*.5,.36,.04,'#4f9a4a',.7,10)
        el(x,.28,z,.18,.16,.18,K('#ff9ac8',.5),n=8)
def cr_daruma():
    el(0,0,0,1.62,1.62,1.62,K(VR,.3),n=24);lat([(1.18,-.12),(1.22,0),(1.05,.10),(0,.12)],K('#fbeee0',.4),(0,.25,1.02),(0,.1,1),24)
    for k in S2:el(k*.42,.42,1.55,.27,.30,.12,K('#ffffff',.3),n=12);el(k*.40,.40,1.65,.12,.14,.06,BLK,n=9);tube([(k*.16,.78,1.52),(k*.45,.92,1.42),(k*.80,.76,1.26)],.085,K(NO,.6),3,False,6);lat([(.42,0),(.30,.35),(0,.8)],K(VR,.3),(k*.82,1.20,.2),(k*.45,1,0),6);[tube([(k*.30,-.02+d,1.62),(k*.95,.04+d*1.8,1.32)],.035,K(NO,.6),1,False,5) for d in(-.12,.05)]
    el(0,.10,1.70,.12,.09,.07,K('#ff8fa0',.3),n=8);prisme([(-.5,-.55),(.5,-.55),(.5,-.75),(-.5,-.75)],1.35,1.52,'#ffd23a',.3,.02)
    for k in S2:tube([(k*.2,-.6,1.5),(k*.8,-.9,1.2),(k*1.1,-.5,1.1)],.07,K('#ffd23a',.35),3,False,6)
SA=['#ffb1cf','#ff93bd','#ffd0e2']
faire('cerisier',[cr_pagode,cr_torii,cr_lanterne,cr_pont,cr_daruma],('cerise',[a_boules(3,9.2,'#4a342c',SA[:2],1.1,7),a_boules(9,8.0,'#54392f',SA[1:],1.15,7),a_boules(16,9.8,'#4a342c',[SA[0],SA[2]],1.05,8),a_boules(27,7.4,'#5a4034',SA[:2],1.2,6)],(11,10.8),560,560),
 [touffe_(1,['#7fae4a','#96c25a','#6a9a3e'],.45,9,.05,['#ffd0e2','#ffffff']),touffe_(5,['#6a9a3e','#8bb850'],.38,8,.06,['#ff93bd']),lambda:[el(math.cos(i*2.4)*.2*i/4,.03,math.sin(i*2.4)*.2*i/4,.09,.02,.07,K(SA[i%3],.7),n=5) for i in range(9)]],
 dict(h=[1.,.64,.52],m=[.42,.58,.92],z=[.11,.26,.76],sol=[.8,.36,.20],nuage=([1.08,.84,.82],[.58,.46,.70],.55,1.2,.9),el0=22,sd=31),
 "h=300,b=26,m=lambda c,s:.22+1.25*ss(.42,.72,vn(c*1.5+91,s*1.5+33)*.6+.5),K=.028,tal=1.4")
