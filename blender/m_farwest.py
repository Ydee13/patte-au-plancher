BO='#a06a3c';B2='#7a4c28';B3='#c08a54';RG='#b8322a';CR='#f0e0c0'
def planches(x,y,z,w,h,c=(BO,B2),t=.12,n=None):
    n=n or max(3,int(w/.55));[boite(x-w/2+(i+.5)*w/n,y+h/2,z,w/n-.03,h,t,c[i%len(c)],.95,0,0) for i in range(n)]
def facade(x,w,h,c,ens,z=0,et=1):
    boite(x,h*.42,z-2.2,w,h*.84,4.2,c,.95,0,.03);planches(x,0,z,w,h,(c,B2 if c!=B2 else BO));boite(x,h+.05,z,w+.3,.22,.4,CR,.8,0,.02);boite(x,h-.75,z+.12,w*.78,.85,.12,CR,.8,0,.02);ens(x,h-.75,z+.2)
    boite(x,2.75,z+.85,w,.14,1.8,B2,.9,0,0);[tube([(x+k*(w/2-.15),0,z+1.6),(x+k*(w/2-.15),2.75,z+1.6)],.08,K(CR,.8),1,False,6) for k in S2];boite(x,.14,z+.9,w,.28,1.9,B2,.95,0,0)
    if et:[fen(x+k*w*.26,h*.60,z+.10,.7,.95,c='#ffd27a') for k in S2]
def fw_saloon():
    facade(0,6.0,7.2,BO,lambda x,y,z:(patte(x,y,z,.7,K(RG,.6)),[etl(x+k*1.4,y,z,.28) for k in S2]));facade(-5.4,4.4,5.4,'#6f8a94',lambda x,y,z:[boite(x-1.0+i*.5,y,z,.28,.4,.05,RG,.6,0,0) for i in range(5)],0,0);facade(5.4,4.4,5.9,'#b8784a',lambda x,y,z:etl(x,y,z,.36),0,1)
    for k in S2:boite(k*.42,1.35,.16,.78,1.25,.08,B3,.8,k*.35,0)
    boite(0,1.45,.07,1.8,2.4,.04,'#2a1a10',.95,0,0);[fen(x,1.7,.10,.95,1.0) for x in(-2.1,2.1,-6.2,-4.6,4.6,6.3)];tonn(-2.7,1.3,.42,.9);tonn(3.4,1.35,.4,.85,.28);[lamp(k*2.0,2.45,1.5) for k in S2]
def etl(x,y,z,r):prisme([(x+r*math.sin(i*TAU/10)*(1 if i%2==0 else .45),y+r*math.cos(i*TAU/10)*(1 if i%2==0 else .45)) for i in range(10)][::-1],z,z+.06,'#e8a82a',.4,0,.5)
def lamp(x,y,z):el(x,y,z,.14,.2,.14,K('#ffd88a',.3,0,1),n=7)
def tonn(x,z,r,h,y=.28):lat([(r*.84,0),(r,h*.5),(r*.84,h),(0,h)],K(B2,.85),(x,y,z),(0,1,0),12);[ring(r*.92,.045,(x,y+h*t,z),K('#3a3a44',.4,.6),0,n=12,v=4) for t in(.18,.82)]
def fw_eau():
    for k in S2:
        for s in S2:tube([(k*1.9,0,s*1.9),(k*1.35,5.2,s*1.35)],.17,K(B2,.9),1,False,7)
    for s in S2:
        for k in S2:tube([(k*1.8,.8,s*1.8),(-k*1.45,4.4,s*1.45)],.08,K(BO,.9),1,False,5);tube([(s*1.8,.8,k*1.8),(s*1.45,4.4,-k*1.45)],.08,K(BO,.9),1,False,5)
    boite(0,5.3,0,4.2,.25,4.2,B2,.9,0,.02);n=18
    for i in range(n):a=i/n*TAU;boite(math.cos(a)*1.85,6.8,math.sin(a)*1.85,.12,2.8,.64,[BO,B3][i%2],.95,-a,0)
    [ring(1.95,.07,(0,y,0),K('#3a3a44',.4,.6),0,n=22,v=4) for y in(5.8,6.8,7.8)];lat([(2.3,8.15),(1.1,9.2),(0,9.7)],K('#8a4a2a',.85),(0,0,0),(0,1,0),18);patte(0,6.8,1.95,1.2,K(CR,.7));tube([(0,5.6,2.0),(0,5.0,2.7),(0,3.4,2.8)],.13,K('#3a3a44',.4,.6),3,False,7)
def fw_diligence():
    boite(0,2.0,0,2.0,1.7,2.9,RG,.6,0,.12);boite(0,2.95,0,2.2,.2,3.3,B2,.8,0,.05);boite(0,1.1,0,1.4,.2,4.2,B2,.9,0,.02);[boite(k*1.01,2.3,z,.06,.7,.62,'#2a1a10',.8,0,0) for k in S2 for z in(-.85,0,.85)];[boite(k*1.03,1.55,0,.05,.5,2.4,'#e8a82a',.5,0,0) for k in S2];boite(0,2.1,1.9,1.7,.16,.7,B2,.8,0,.02);boite(0,3.3,-.6,1.4,.55,1.0,B3,.9,.1,.03);boite(.1,3.25,.5,.9,.4,.7,'#6a4a34',.9,-.2,.03)
    for k in S2:
        for z,r in((-1.35,1.0),(1.5,.78)):
            p=(k*1.22,r,z);lat([(r*.86,-.08),(r,-.08),(r,.08),(r*.86,.08)],K('#e8a82a',.6),p,(1,0,0),18);el(*p,.16,.17,.17,K(B2,.7),n=7);[tube([p,(k*1.22,r+math.sin(a)*r*.9,z+math.cos(a)*r*.9)],.05,K('#e8a82a',.6),1,False,4) for a in[i*TAU/8 for i in range(8)]]
    [tube([(k*.4,1.0,2.0),(k*.4,.9,4.2)],.06,K(B2,.8),1,False,5) for k in S2];[lamp(k*1.1,2.6,1.6) for k in S2]
def fw_rocher():
    R_=random.Random(4);y=0
    for i,(r,h,c) in enumerate(((3.4,1.3,'#b8582f'),(2.7,1.5,'#c86a38'),(2.0,1.6,'#a84a28'),(1.5,1.5,'#d07a44'),(1.9,1.2,'#b8582f'),(2.3,.8,'#c86a38'))):lat([(r*.94,0),(r,h*.3),(r*.97,h*.8),(r*.88,h),(0,h)],K(c,.95),(R_.uniform(-.15,.15),y,R_.uniform(-.15,.15)),(0,1,0),11);y+=h*.94
    [el(math.cos(a)*3.8,.3,math.sin(a)*3.6,R_.uniform(.5,1.),.6,.8,K('#b8582f',.95),0,a,.2,7) for a in(.3,1.5,2.9,4.2,5.4)]
def cact(sd,H):
    def f():
        R_=random.Random(sd);c=['#4a8a4a','#5a9a50','#3f7a48'][sd%3];tube([(0,-.2,0),(.05,H*.5,0),(0,H,0)],lambda u:H*.085*(1-.12*u),K(c,.7),4,False,10);el(0,H,0,H*.074,H*.07,H*.074,K(c,.7),n=9)
        for k,(y,s) in enumerate(((.36,1),(.50,-1),(.42,.2))[:2+sd%2]):
            a=0 if s==1 else math.pi if s==-1 else 1.5;l=H*R_.uniform(.2,.26);h=H*R_.uniform(.22,.36);X,Z=math.cos(a),math.sin(a);tube([(X*.1,H*y,Z*.1),(X*l*.8,H*y+.05,Z*l*.8),(X*l,H*y+l*.4,Z*l),(X*l,H*y+h,Z*l)],H*.055,K(c,.7),4,False,8);el(X*l,H*y+h,Z*l,H*.055,H*.055,H*.055,K(c,.7),n=8);el(X*l,H*y+h+H*.05,Z*l,.13,.10,.13,K('#ff5a8a',.6),n=6)
        [el(math.cos(a_)*.22,H*1.06,math.sin(a_)*.22,.15,.11,.15,K(['#ff5a8a','#ffd23a'][i%2],.6),n=6) for i,a_ in enumerate((0,2.1,4.2))]
        for i in range(24):a_=i*2.4;yy=H*(.08+.87*i/24);r=H*.082;el(math.cos(a_)*r,yy,math.sin(a_)*r,.05,.05,.05,K('#f0ecc8',.6),n=4)
    return f
def fw_virevolt():
    R_=random.Random(8)
    for i in range(13):
        u=Vector((R_.gauss(0,1),R_.gauss(0,1),R_.gauss(0,1))).normalized();v=u.orthogonal().normalized();r=R_.uniform(.85,1.3);tube([tuple(u*math.cos(a)*r+v*math.sin(a)*r) for a in[j/7*TAU for j in range(8)]],.07,K(['#b8904a','#9a7438','#d0aa60'][i%3],.95),7,False,3)
faire('farwest',[fw_saloon,fw_eau,fw_diligence,fw_rocher,fw_virevolt],('saguaro',[cact(1,7.2),cact(2,5.6),cact(3,8.4),cact(4,6.4)],(5.4,9.4),360,626),
 [touffe_(1,['#c8a850','#b0903f'],.55,9,.045),touffe_(5,['#a8a050','#c8b058'],.4,8,.04,['#ff8a3a']),touffe_(9,['#b89a48','#d0b060'],.75,10,.04)],
 dict(h=[1.,.62,.32],m=[.78,.50,.44],z=[.16,.24,.52],sol=[1.1,.5,.15],nuage=([1.15,.74,.46],[.52,.34,.40],.52,.9,.9),el0=14,sd=201),
 "h=300,b=26,m=lambda c,s:.3+1.1*ss(.46,.56,vn(c*2.0+51,s*2.0+17)*.6+.5),K=.020,tal=3.4")
