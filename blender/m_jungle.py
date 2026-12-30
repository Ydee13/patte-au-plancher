PI1=['#7d8a72','#6b7862','#8f9a80','#5d6a58'];MO_='#5f8a34';OR_='#e8b43a'
def pj(R_,x,y,z,a,b,c,ry=0):pierre(R_,x,y,z,a,b,c,ry,.05,R_.choice(PI1),.05)
def liane(R_,x,y0,y1,z,am=.4):
    P=[(x+am*math.sin(i*1.1+x),y0+(y1-y0)*i/6,z+am*.4*math.cos(i*1.3)) for i in range(7)];tube(P,.06,K('#4f7a2c',.9),2,False,5)
    for p in P[1:-1]:el(p[0]+.12,p[1],p[2]+.05,.20,.05,.13,K(R_.choice(['#6fa03a','#86b848']),.85),0,0,.5,6)
def ju_temple():
    R_=random.Random(4)
    for i,(a,h) in enumerate(((7.2,1.5),(6.0,1.5),(4.8,1.4),(3.7,1.3))):
        y=sum((1.5,1.5,1.4,1.3)[:i]);n=int(a*2/1.7)
        boite(0,y+h/2,0,a*2-.3,h,a*2-.3,'#5d6a58',.95)
        for s in range(4):
            for j in range(n):
                u=-a+(j+.5)*2*a/n;x,z=[(u,a),(a,u),(u,-a),(-a,u)][s]
                if s==0 and abs(u)<1.7:continue
                pj(R_,x,y+h/2,z,2*a/n*.96 if s%2==0 else .8,h*.94,.8 if s%2==0 else 2*a/n*.96)
    for i in range(12):boite(0,.24+i*.475,8.6-i*.42,3.0,.48,.9,PI1[i%3],.95,bev=.04)
    for k in S2:
        for i in range(4):boite(k*1.85,.8+i*1.4,8.4-i*1.25,.6,1.5,1.5,PI1[i%4],.95,bev=.06)
    y=5.7;boite(0,y+1.5,-.3,5.4,3.0,4.6,'#6b7862',.95,bev=.08);boite(0,y+1.3,2.1,1.7,2.4,.3,'#141a12',.95);boite(0,y+3.3,-.3,6.2,.7,5.4,PI1[2],.95,bev=.1);boite(0,y+3.95,-.3,4.4,.7,3.6,PI1[0],.95,bev=.1)
    # masque de chat au-dessus de la porte
    B([(0,y+4.7,1.6,1.5,1.2,.55),(-.5,y+4.35,2.0,.5,.36,.3),(.5,y+4.35,2.0,.5,.36,.3)],K(PI1[2],.95),.10,3,420)
    for k in S2:lat([(.5,0),(0,1.0)],K(PI1[2],.95),(k*1.0,y+5.5,1.5),(k*.2,1,0),4);el(k*.55,y+4.95,2.1,.26,.20,.12,K('#ffd23a',.3,0,1),n=9)
    for k in S2:cyl(k*2.3,y,2.6,.34,.9,PI1[1],.95,8,.46);lat([(0,0),(.34,.1),(.26,.5),(0,1.1)],K('#ff9a1e',.4,0,1),(k*2.3,y+.9,2.6),(0,1,0),8)
    for i in range(16):a=R_.uniform(-7,7);l=R_.choice([(1.5,7.1),(3.0,5.9),(4.4,4.7),(5.7,3.7)]);s=R_.choice([0,2,1,3]);u=max(-l[1],min(l[1],a));x,z=[(u,l[1]),(l[1],u),(u,-l[1]),(-l[1],u)][s];mousse(R_,x,l[0]+.02,z,R_.uniform(.4,.8))
    for x,z in((-6.4,7.6),(5.6,7.6),(-3.4,6.4),(3.9,6.4),(7.5,2),(7.5,-3)):liane(R_,x,.2,1.5 if abs(z)>7 or x>7 else 3.0,z)
def ju_totem():
    y=0;R_=random.Random(3)
    for i,(c,c2) in enumerate((('#b8562e','#2f8a7a'),('#2f7a9a','#ffb43a'),('#8a9a3a','#d8432e'))):
        h=2.3;cyl(0,y,0,1.05-.06*i,h,c,.8,18);q=1.05-.06*i;yy=y+h*.55
        for k in S2:el(k*.40,yy+.30,q*.93,.30,.30,.16,K('#fbf6e6',.6),n=10);el(k*.38,yy+.28,q*1.05,.14,.15,.08,BLK,n=8);lat([(.36,0),(0,.75)],K(c2,.7),(k*.75,y+h*.86,.1),(k*.8,.9,0),4);tube([(k*.14,yy+.62,q*1.0),(k*.45,yy+.74,q*.95),(k*.78,yy+.55,q*.72)],.09,K(c2,.7),2,False,6)
        el(0,yy-.02,q*1.05,.17,.13,.14,K(c2,.6),n=8)
        if i%2==0:boite(0,yy-.52,q*.95,1.0,.42,.2,'#2a1814',.8,bev=.05);[lat([(.09,0),(0,-.3)],K('#fbf6e6',.5),(x,yy-.33,q*1.05),(0,1,0),4) for x in(-.35,-.12,.12,.35)]
        else:tube([(-.5,yy-.40,q*.88),(0,yy-.62,q*1.0),(.5,yy-.40,q*.88)],.10,K('#2a1814',.7),3,False,6)
        ring(q+.03,.11,(0,y+.12,0),K(c2,.7),0,n=20,v=6);y+=h
    for k in S2:P=[(k*.7,y-.9),(k*3.0,y+.5),(k*3.3,y-.1),(k*2.6,y-.9),(k*1.6,y-1.6),(k*.8,y-1.8)];prisme(P if k<0 else P[::-1],-.12,.12,'#ffb43a',.75,.05);[prisme([(k*(1.0+j*.65),y-1.45+j*.28),(k*(1.25+j*.65),y-1.35+j*.28),(k*(1.6+j*.6),y-.35+j*.25),(k*(1.35+j*.6),y-.35+j*.25)][::(-1 if k>0 else 1)],.12,.18,'#d8432e',.75,0) for j in range(3)]
    for i in range(5):a=(i-2)*.38;tube([(math.sin(a)*.4,y,0),(math.sin(a)*1.1,y+.9,0),(math.sin(a)*1.3,y+1.6,-.1)],lambda u:.20*(1-u)+.05,K(['#d8432e','#ffb43a','#2f8a7a'][i%3],.7),3,False,6)
    mousse(R_,.5,.05,.9,.5);mousse(R_,-.8,.05,.6,.4)
def ju_cascade():
    R_=random.Random(8)
    for i in range(34):a=R_.uniform(-1.9,1.9);y=R_.uniform(0,8.2);r=4.6-y*.18;s=R_.uniform(1.1,1.9);el(math.sin(a)*r,y,-1.6-math.cos(a)*1.9+abs(math.sin(a))*1.6,s,s*.85,s*.9,K(R_.choice(['#6f6a58','#5d5a4c','#7d7864']),.95),R_.uniform(-.3,.3),0,R_.uniform(-.3,.3),7)
    e=K('#bff0f4',.05,.05);n=10
    for k,(x,w) in enumerate(((0,1.5),(-1.7,.5),(1.6,.55))):
        P=[(8.6,-2.2),(8.8,-1.1),(8.0,-.3),(5.6,.1),(3.0,.25),(.2,.4)];vs=[]
        for j,(y,z) in enumerate(P):
            for i in range(n):u=i/(n-1)*2-1;vs.append((x+u*w*(1+.06*j),y,z+.16*math.sin(i*2.1+j)+.2*(1-u*u)))
        put(vs,[(j*n+i,j*n+i+1,(j+1)*n+i+1,(j+1)*n+i) for j in range(5) for i in range(n-1)],e if k==0 else K('#dcfbff',.08))
    lat([(0,.12),(3.9,.12),(4.1,.05)],K('#3fb8b0',.05,.1),(0,0,2.2),(0,1,0),26);B([(R_.uniform(-1.6,1.6),.2,.8+R_.uniform(-.4,.6),.42,.26,.40) for _ in range(12)],K('#f4ffff',.5),.10,3,340)
    for i in range(16):a=i/16*TAU;s=R_.uniform(.35,.7);el(math.cos(a)*4.1,.2,2.2+math.sin(a)*3.9,s,s*.6,s,K('#6f6a58',.95),n=6)
    for i in range(12):mousse(R_,R_.uniform(-4.4,4.4),R_.uniform(1,8.4),-.2+R_.uniform(-.3,.4),R_.uniform(.5,.9))
    for x in(-3.6,3.7,-2.6):liane(R_,x,2.0,8.2,.2,.25)
    for x,z in((-3.0,3.4),(2.4,4.2),(3.2,1.6)):[tube([(x,.1,z),(x+math.cos(a)*.5,1.1,z+math.sin(a)*.5),(x+math.cos(a)*1.3,1.0,z+math.sin(a)*1.3)],lambda u:.16*math.sin(max(.05,u)*3.0)+.02,K('#4f8a34',.85),3,False,4) for a in[j*1.05 for j in range(6)]]
def ju_fleur():
    # plante géante à dents
    tube([(0,0,0),(.4,1.6,.1),(-.1,3.0,.3),(.1,4.1,.9)],.26,K('#4f8a34',.7),6,False,9);c=K('#d83a6a',.4);B([(0,4.7,1.2,1.15,.72,1.25)],c,.08,3,260);B([(0,3.95,1.5,1.05,.42,1.15)],c,.08,3,240);el(0,4.32,1.55,.95,.16,1.0,K('#7a1836',.5),n=14)
    for i in range(9):a=(i-4)*.33;x,z=math.sin(a)*1.0,1.45+math.cos(a)*1.0;lat([(.10,0),(0,-.38)],K('#fffbe8',.4),(x,4.55,z),(0,1,0),5);lat([(.10,0),(0,.34)],K('#fffbe8',.4),(x,4.10,z),(0,1,0),5)
    for k in S2:el(k*.5,5.25,1.55,.17,.17,.17,W,n=9);el(k*.5,5.28,1.70,.08,.09,.05,BLK,n=7)
    for i in range(9):a=i*2.1;el(math.sin(a)*.75,4.95+.15*math.cos(i),.9+math.cos(a)*.7,.17,.10,.17,K('#ffd23a',.5),n=7)
    for i in range(6):a=i/6*TAU;P=[(math.cos(a)*.2,.1,math.sin(a)*.2),(math.cos(a)*1.2,.9,math.sin(a)*1.2),(math.cos(a)*2.3,.6,math.sin(a)*2.3)];tube(P,lambda u:.42*math.sin(max(.06,u)*3.0)+.03,K('#5f9a3a' if i%2 else '#4f8a34',.8),4,False,4)
def fougerier(sd,H):
    # grand arbre de jungle à palmes larges et lianes
    def f():
        R_=random.Random(sd);b=R_.uniform(-.8,.8);tr=K('#6a5236',.9);P=[(0,-.2,0),(b*.3,H*.3,.1),(b*.8,H*.62,0),(b,H*.80,0)];tube(P,lambda u:H*.040*(1-.45*u),tr,6,False,9)
        for i in range(6):a=i*1.05;tube([(0,1.2,0),(math.cos(a)*.5,.4,math.sin(a)*.5),(math.cos(a)*1.0,-.1,math.sin(a)*1.0)],lambda u:.17*(1-u)+.03,tr,3,False,5)
        for k in range(15):
            a=k*2.4+R_.uniform(-.2,.2);l=H*R_.uniform(.30,.42);e=.55-.028*k;c=['#4f8a2c','#66a838','#3f7424'][k%3];n=7;vs=[]
            for i in range(n):t=i/(n-1);r=l*t;y=H*.80+l*e*math.sin(t*2.2)-l*.55*t*t;w=l*.17*math.sin(min(1,t*.92+.08)*math.pi)**.7+.02;x0,z0=b+math.cos(a)*r,math.sin(a)*r;nx,nz=-math.sin(a)*w,math.cos(a)*w;vs+=[(x0+nx,y-.18*w,z0+nz),(x0,y+.10,z0),(x0-nx,y-.18*w,z0-nz)]
            put(vs,[(3*i+j,3*i+j+1,3*i+j+4,3*i+j+3) for i in range(n-1) for j in(0,1)],K(c,.8),False)
        for i in range(3):a=i*2.1+sd;tube([(b+math.cos(a)*H*.2,H*.80,math.sin(a)*H*.2),(b+math.cos(a)*H*.21,H*.55,math.sin(a)*H*.21),(b+math.cos(a)*H*.19,H*.36,math.sin(a)*H*.19)],.04,K('#5f8a34',.9),2,False,4)
    return f
def ju_boule():
    R_=random.Random(3);el(0,0,0,1.55,1.55,1.55,K(PI1[0],.95),n=18)
    for ax in range(3):ring(1.52,.16,(0,0,0),K(PI1[1],.95),[0,math.pi/2,0][ax],[0,0,math.pi/2][ax],26,6)
    for s in S2:patte(0,0,s*1.62,1.5,K(OR_,.35,.7))
    for i in range(9):v=Vector((R_.gauss(0,1),R_.gauss(0,1),R_.gauss(0,1))).normalized()*1.5;B([(v.x,v.y,v.z,.34,.30,.34)],K(MO_,.95),.10,2,50)
faire('jungle',[ju_temple,ju_totem,ju_cascade,ju_fleur,ju_boule],('fouge',[fougerier(3,12.5),fougerier(8,10.5),fougerier(15,13.5),fougerier(22,8.8)],(12,14),512,600),
 [touffe_(1,['#4f9a34','#66b040','#3f7a28'],.7,10,.08),touffe_(5,['#3f7a28','#5a9a34'],.55,8,.10,['#ff5a8a','#ffb43a','#b48cf0']),touffe_(9,['#5fa83a','#7ac24c'],.85,9,.09)],
 dict(h=[.86,.95,.80],m=[.36,.66,.80],z=[.08,.32,.62],sol=[.6,.55,.25],nuage=([1.08,1.10,1.0],[.56,.68,.66],.50,1.3,.9),el0=42,sd=61),
 "h=320,b=28,m=lambda c,s:.45+1.0*ss(.35,.70,vn(c*2.6+37,s*2.6+71)*.6+.5),K=.020,tal=3.0")
