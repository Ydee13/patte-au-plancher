VE='#7aef4a';V2='#4ac83a';VI='#7a3ab8';V3_='#4a2a80';RO='#ff4ad0';MT='#aab4d0';MD='#5a6488'
def al_ovni():
    m=K(MT,.22,.8);lat([(0,3.0),(1.6,3.05),(4.2,3.75),(4.5,4.0),(4.2,4.25),(1.9,4.75),(0,4.8)],m,(0,0,0),(.10,1,.05),34);lat([(1.85,0),(1.7,.8),(1.1,1.45),(0,1.7)],K('#7af0ff',.08,.1),(.25,4.7,.1),(.10,1,.05),20);el(.2,5.2,.3,.5,.62,.45,K(VE,.5),n=10);[el(.2+k*.2,5.35,.68,.14,.20,.10,K('#15151c',.2),n=7) for k in S2]
    for i in range(14):a=i/14*TAU;el(math.cos(a)*4.25,3.92-.42*math.cos(a)*.98,math.sin(a)*4.25,.24,.20,.24,K([VE,RO,'#ffe04a'][i%3],.3,0,1),n=7)
    [tube([(math.cos(a)*1.5,3.2,math.sin(a)*1.5),(math.cos(a)*2.6,1.4,math.sin(a)*2.6),(math.cos(a)*2.9,.1,math.sin(a)*2.9)],.13,K(MD,.35,.7),2,False,7) or cyl(math.cos(a)*2.9,0,math.sin(a)*2.9,.5,.18,MD,.4,10,None,.6) for a in(.5,2.6,4.7)];lat([(1.2,3.05),(1.25,2.95),(0,2.95)],K('#ffff9a',.3,0,1),(0,0,0),(0,1,0),18);boite(0,1.5,2.0,1.0,.1,3.6,MD,.4,0,0,.6) if 0 else bx((1.1,.12,3.8),(0,1.45,2.2),K(MD,.4,.6),(.85,0,0),.02)
def al_plante():
    tube([(0,0,0),(.6,2.0,.2),(-.5,4.0,0),(.4,5.6,.6)],lambda u:.55*(1-u*.45),K(V3_,.6),9,False,10);n=9
    for i in range(n):a=i/n*TAU;c=(.4,5.8,.8);put([c,(c[0]+math.cos(a-.28)*1.5,c[1]+math.sin(a-.28)*1.5,c[2]+.7),(c[0]+math.cos(a)*2.7,c[1]+math.sin(a)*2.7,c[2]+.35),(c[0]+math.cos(a+.28)*1.5,c[1]+math.sin(a+.28)*1.5,c[2]+.7)],[(0,1,2,3)],K([RO,'#c82aa8'][i%2],.5),False)
    el(.4,5.8,1.1,.85,.85,.6,K('#ffe04a',.4,0,1),n=14);el(.4,5.8,1.6,.42,.5,.25,K('#2a1040',.3),n=10)
    for i in range(6):a=i*1.05;tube([(0,.2,0),(math.cos(a)*1.4,1.2,math.sin(a)*1.4),(math.cos(a)*2.5,.8,math.sin(a)*2.5),(math.cos(a)*2.9,1.4,math.sin(a)*2.9)],lambda u:.22*(1-u*.7),K(VI,.6),5,False,7);el(math.cos(a)*2.9,1.55,math.sin(a)*2.9,.28,.28,.28,K(VE,.3,0,1),n=8)
def al_oeufs():
    for x,z,h,t in((0,0,3.2,.0),(1.8,.5,2.3,.2),(-1.7,.6,2.6,-.2),(.6,1.8,1.7,.1)):lat([(h*.22,0),(h*.34,h*.28),(h*.33,h*.55),(h*.18,h*.88),(0,h)],K(V2,.3),(x,-.05,z),(t,1,0),14);[el(x+math.cos(a)*h*.31+t*h*.4,h*(.3+.12*(i%3)),z+math.sin(a)*h*.31,h*.06,h*.08,h*.06,K('#d8ff6a',.3,0,1),n=6) for i,a in enumerate([j*1.05 for j in range(6)])]
    lat([(3.6,0),(3.2,.12),(0,.18)],K('#3a9a2a',.25),(0,0,.4),(0,1,0),18);[tube([(math.cos(a)*2.4,.05,math.sin(a)*2.2),(math.cos(a)*3.4,.6,math.sin(a)*3.2),(math.cos(a)*4.2,.1,math.sin(a)*4.0)],.16,K(VI,.5),4,False,6) for a in(.4,1.8,3.1,4.4,5.5)]
def al_dome():
    cyl(0,0,0,3.4,.7,MD,.4,24,3.2,.6);lat([(3.05,0),(2.9,1.1),(2.2,2.2),(1.1,2.9),(0,3.1)],K('#7af0ff',.08,.1),(0,.7,0),(0,1,0),24);[tube([(math.cos(a)*3.08,.7,math.sin(a)*3.08),(math.cos(a)*2.95,1.85,math.sin(a)*2.95),(math.cos(a)*2.24,2.95,math.sin(a)*2.24),(math.cos(a)*1.12,3.66,math.sin(a)*1.12),(0,3.86,0)],.09,K(MT,.3,.8),4,False,5) for a in[i*TAU/8+.2 for i in range(8)]];tube([(0,3.8,0),(0,5.6,0)],.09,K(MT,.3,.8),1,False,6);el(0,5.8,0,.3,.3,.3,K(RO,.3,0,1),n=9);ring(.7,.06,(0,5.0,0),K(MT,.3,.8),0,n=16,v=4)
    boite(0,1.2,3.0,1.6,2.0,1.0,MT,.3,0,.08,.7);boite(0,1.1,3.52,.95,1.5,.06,VE,.3,0,0,0,1);[el(math.cos(a)*3.42,.45,math.sin(a)*3.42,.16,.16,.16,K([VE,RO][i%2],.3,0,1),n=6) for i,a in enumerate([j*TAU/12 for j in range(12)])]
def tentac(sd,H,c,cl):
    def f():
        R_=random.Random(sd);b=R_.uniform(-.8,.8);P=[(0,-.2,0),(b,H*.25,.2),(-b*.6,H*.5,-.2),(b*.4,H*.72,0)];tube(P,lambda u:H*.075*(1-.55*u),K(c,.6),7,False,10)
        for i in range(7):
            a=i*TAU/7+sd;l=H*R_.uniform(.22,.32);x,y,z=P[-1];tube([(x,y,z),(x+math.cos(a)*l*.7,y+l*.55,z+math.sin(a)*l*.7),(x+math.cos(a)*l*1.15,y+l*.35,z+math.sin(a)*l*1.15),(x+math.cos(a)*l*1.1,y-l*.15,z+math.sin(a)*l*1.1)],lambda u:H*.032*(1-u*.6),K(c,.6),6,False,7);el(x+math.cos(a)*l*1.1,y-l*.28,z+math.sin(a)*l*1.1,H*.042,H*.055,H*.042,K(cl,.3,0,1),n=8)
        for i in range(8):a=i*2.4;t=i/8*3;j=min(2,int(t));p=Vector(P[j]).lerp(Vector(P[j+1]),t-j);el(p.x+math.cos(a)*H*.055,p.y,p.z+math.sin(a)*H*.055,H*.022,H*.022,H*.022,K(cl,.4,0,1),n=5)
    return f
def al_gelee():el(0,0,0,1.35,1.35,1.35,K(V2,.15),n=20);[el(1.2*d[0],1.2*d[1],1.2*d[2],.3,.3,.3,K(c,.3,0,1),n=7) for d,c in[((math.cos(i*2.4)*math.sqrt(1-(1-2*(i+.5)/14)**2),1-2*(i+.5)/14,math.sin(i*2.4)*math.sqrt(1-(1-2*(i+.5)/14)**2)),['#d8ff6a',RO][i%2]) for i in range(14)]]
faire('alien',[al_ovni,al_plante,al_oeufs,al_dome,al_gelee],('tentac',[tentac(1,8.6,VI,VE),tentac(2,6.8,V3_,RO),tentac(3,9.8,'#2a7a6a','#ffe04a'),tentac(4,5.8,VI,'#6af0ff')],(9,10.6),500,590),
 [touffe_(1,['#5ac83a','#8ae04a'],.6,9,.05),lambda:[ (tube([(x,0,z),(x*1.4,.3,z*1.3)],.03,K(VI,.6),1,False,4),el(x*1.4,.36,z*1.3,.10,.10,.10,K(RO,.3,0,1),n=6)) for x,z in((0,.02),(.18,.05),(-.15,.1),(.02,-.16))],touffe_(9,['#d84aa8','#a83a98'],.7,10,.05)],
 dict(h=[.42,.78,.40],m=[.16,.30,.40],z=[.06,.03,.18],etoiles=1.0,sol=[.4,.8,.2],nuage=([.62,.95,.42],[.16,.20,.34],.52,1.3,.8),planete=[(-58,30,.26,[.95,.45,.85],[.45,.15,.6],[1.,.8,.5]),(64,46,.10,[.6,.95,1.],[.2,.45,.7],None)],el0=28,sd=221),
 "h=270,b=26,m=lambda c,s:.4+1.0*ss(.34,.70,vn(c*2.3+41,s*2.3+83)*.6+.5),K=.018,tal=2.8")
