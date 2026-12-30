P1='#a89a84';P2='#8f826e';P3='#bdb098';RG='#c82a20';OR_='#f0b83a';VT='#2f6a5a';BO='#6a2a1c'
def briques(x,y,z,w,h,R_,n,s=1):[boite(x+R_.uniform(-w/2,w/2)*.94,y+R_.uniform(.2,h-.2),z+s*.02,.75,.30,.12,R_.choice([P2,P3]),.95,0,0) for i in range(n)]
def toitc(x,y,z,w,d,h=1.3,c=VT):
    # toit relevé aux coins
    n=6;vs=[];F_=[]
    for j in range(n+1):
        t=j/n;q=1-t;yy=y+h*(t**1.7);W=w/2*(q*.92+.08)+.0;D_=d/2*q*.95;up=.55*q**3
        vs+=[(x-W,yy+up,z-D_),(x,yy,z-D_),(x+W,yy+up,z-D_),(x+W,yy+up*.4,z),(x+W,yy+up,z+D_),(x,yy,z+D_),(x-W,yy+up,z+D_),(x-W,yy+up*.4,z)]
    for j in range(n):
        for i in range(8):F_.append((8*j+i,8*j+(i+1)%8,8*j+8+(i+1)%8,8*j+8+i))
    put(vs,F_,K(c,.45),False);put(vs[:8],[tuple(range(8))],K(BO,.8),False);tube([(x-w*.05,y+h+.05,z),(x+w*.05,y+h+.05,z)],.14,K(OR_,.4,.4),1,False,6)
    for k in S2:
        for s in S2:el(x+k*w/2,y+.62,z+s*d*.475,.13,.13,.13,K(OR_,.3,.6),n=6)
def lant(x,y,z,s=1):lat([(.12*s,.32*s),(.32*s,.12*s),(.32*s,-.12*s),(.12*s,-.32*s)],K('#ff4a30',.4,0,1),(x,y,z),(0,1,0),9);[lat([(0,k*.32*s),(.14*s,k*.32*s),(.14*s,k*.40*s),(0,k*.42*s)],K(OR_,.4,.5),(x,y,z),(0,1,0),7) for k in S2];tube([(x,y-.4*s,z),(x,y-.75*s,z)],.03*s,K(OR_,.6),1,False,4)
def mu_mur():
    R_=random.Random(2);boite(0,2.4,0,17,4.8,3.0,P1,.95,0,.06);briques(0,0,1.5,16.6,4.6,R_,46);briques(0,0,-1.56,16.6,4.6,R_,20)
    for i in range(12):
        for s in S2:boite(-7.8+i*1.42,5.2,s*1.35,.85,.85,.32,P3,.95,0,0)
    for x in(-7.0,7.0):boite(x,3.4,0,3.6,6.8,4.2,P1,.95,0,.06);briques(x,.2,2.12,3.3,6.2,R_,16);boite(x,7.9,0,2.9,2.4,3.3,RG,.7,0,.03);[tube([(x+k*1.35,6.8,1.75),(x+k*1.35,9.1,1.75)],.13,K(BO,.7),1,False,6) for k in S2];boite(x,7.9,1.68,1.1,1.4,.08,'#ffd88a',.4,0,0,0,1);toitc(x,9.0,0,4.8,5.0,1.7);[lant(x+k*1.9,8.3,2.3,.9) for k in S2]
    prisme([(-1.2,0),(1.2,0),(1.2,2.2),(.85,3.0),(0,3.4),(-.85,3.0),(-1.2,2.2)],1.46,1.58,'#1c1814',.95,0);[prisme([(x-.5,4.6),(x+.5,4.6),(x+.5,2.2),(x,1.7),(x-.5,2.2)][::-1],1.60,1.66,RG,.8,0) or patte(x,3.4,1.70,.75,K(OR_,.4,.4)) for x in(-3.4,3.4)]
def mu_pagode():
    boite(0,.3,0,6.4,.6,6.4,P3,.9,0,.05);y=.6
    for i in range(4):
        w=4.2-i*.72;boite(0,y+.9,0,w,1.8,w,RG,.7,0,.02);[tube([(k*w*.5,y,s*w*.5),(k*w*.5,y+1.8,s*w*.5)],.12,K(BO,.7),1,False,6) for k in S2 for s in S2]
        for a in range(4):ry=a*math.pi/2;boite(math.sin(ry)*w*.51,y+.9,math.cos(ry)*w*.51,w*.34,1.1,.06,'#ffd88a',.4,ry,0,0,1)
        toitc(0,y+1.75,0,w+2.1,w+2.1,1.0,VT);[lant(k*(w/2+.75),y+1.5,w/2+.75,.7) for k in S2];y+=2.55
    lat([(.22,0),(.12,.5),(.26,.8),(.08,1.2),(0,2.0)],K(OR_,.3,.8),(0,y+.0,0),(0,1,0),10)
def mu_dragon():
    c=K('#e03a28',.5);n=17;P=[];
    for i in range(n):t=i/(n-1);P.append((-6+12*t,2.3+1.5*math.sin(t*9.5),.9*math.sin(t*6)))
    tube(P,lambda u:.62*(1-.0*u) if u>.2 else .15+2.35*u,c,16,False,9);[lat([(.24,0),(0,.62)],K(OR_,.5),(p[0],p[1]+.52,p[2]),(-.4,1,0),5) for p in P[2:-1]]
    for i in(4,8,12):p=P[i];[(tube([(p[0],p[1],p[2]+k*.4),(p[0]+.3,p[1]-.8,p[2]+k*.95),(p[0]+.7,p[1]-1.1,p[2]+k*1.0)],.16,c,2,False,6),[lat([(.07,0),(0,.32)],K(OR_,.4),(p[0]+.7,p[1]-1.1,p[2]+k*1.0+d),(1,-.4,d*3),4) for d in(-.1,.1)]) for k in S2]
    hx_,hy,hz=P[-1];B([(hx_+.4,hy+.2,hz,.95,.75,.80),(hx_+1.35,hy+.0,hz,.75,.45,.60)],c,.09,3,300)
    for k in S2:el(hx_+.75,hy+.75,hz+k*.45,.26,.30,.24,K('#ffffff',.3),n=9);el(hx_+.95,hy+.78,hz+k*.52,.12,.15,.12,K('#15151c',.3),n=7);tube([(hx_+.0,hy+.8,hz+k*.4),(hx_-.7,hy+1.5,hz+k*.6),(hx_-1.0,hy+2.0,hz+k*.5)],.10,K(OR_,.4,.4),3,False,6);tube([(hx_+1.9,hy+.1,hz+k*.35),(hx_+2.4,hy+.5,hz+k*1.0),(hx_+1.8,hy+1.0,hz+k*1.6)],.05,K(OR_,.5),5,False,4);el(hx_-.3,hy+.2,hz+k*.85,.55,.7,.2,K(OR_,.6),0,k*.5,.3,7)
    [tube([(P[i][0],0,P[i][2]),(P[i][0],P[i][1],P[i][2])],.10,K(P2,.8),1,False,6) for i in(2,6,10,14)];boite(0,.08,0,13,.3,2.6,P3,.95,0,.04)
def mu_porte():
    for k in S2:tube([(k*3.0,0,0),(k*3.0,6.0,0)],.32,K(RG,.6),1,False,10);boite(k*3.0,.35,0,1.1,.7,1.1,P3,.9,0,.04);tube([(k*3.0,0,1.0),(k*3.0,3.4,.2)],.14,K(BO,.7),1,False,6)
    boite(0,5.0,0,7.4,.45,.4,BO,.7,0,.02);boite(0,5.9,0,7.0,1.1,.3,'#2a5aa0',.6,0,.02);patte(0,5.9,.17,.85,K(OR_,.4,.4));[boite(x,5.9,.17,.7,.6,.05,OR_,.5,0,0) for x in(-2,2)];toitc(0,6.6,0,8.8,2.6,1.2);[lant(x,4.3,0,1.0) for x in(-1.9,0,1.9)]
def pin_c(sd,H):
    def f():
        R_=random.Random(sd);m=K('#6a4a38',.9);b=R_.choice((-1,1));P=[(0,-.2,0),(b*H*.06,H*.25,0),(-b*H*.03,H*.5,.1),(b*H*.08,H*.78,0)];tube(P,lambda u:H*.045*(1-.5*u),m,7,False,9)
        for x,y,r in((b*H*.10,H*.86,.26),(-b*H*.20,H*.62,.21),(b*H*.24,H*.50,.20),(-b*H*.05,H*.98 if 0 else H*.74,.17)):
            tube([(0,y-H*.09,0),(x*.6,y-H*.05,0),(x,y,0)],H*.02,m,2,False,5);B([(x+math.cos(a)*H*r*.55*q,y+R_.uniform(-.1,.1),math.sin(a)*H*r*.55*q,H*r*.5,H*.045,H*r*.5) for a,q in[(j*1.05,1) for j in range(6)]+[(0,0)]],K(['#3f7a44','#5a9450'][int(r*100)%2],.9),.20,1,170)
    return f
def mu_tambour():lat([(1.15,-.6),(1.3,-.3),(1.3,.3),(1.15,.6)],K(RG,.5),(0,0,0),(1,0,0),22);[lat([(0,k*.62),(1.14,k*.62),(1.14,k*.52)],K('#f4e8cc',.7),(0,0,0),(1,0,0),22) for k in S2];[el(k*.55,math.cos(a)*1.2,math.sin(a)*1.2,.09,.09,.09,K(OR_,.3,.7),n=5) for k in S2 for a in[i*TAU/14 for i in range(14)]]
faire('muraille',[mu_mur,mu_pagode,mu_dragon,mu_porte,mu_tambour],('pinc',[pin_c(1,8.2),pin_c(5,6.6),pin_c(9,9.4),pin_c(12,7.4)],(9.4,10),520,553),
 [touffe_(1,['#7a9a48','#96b058'],.5,9,.05),touffe_(5,['#6a9040','#8aa850'],.45,8,.045,['#ff5a5a','#ffffff']),touffe_(9,['#88a850','#a8bc68'],.7,10,.045)],
 dict(h=[.98,.80,.66],m=[.62,.68,.78],z=[.22,.38,.60],sol=[.9,.5,.25],nuage=([1.1,.92,.80],[.62,.60,.68],.46,1.3,.85),brume=[.92,.82,.74],el0=22,sd=211),
 "h=330,b=28,m=lambda c,s:.3+1.1*ss(.38,.66,vn(c*3.0+71,s*3.0+29)*.6+.5),K=.018,tal=3.0")
