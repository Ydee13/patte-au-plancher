CO=['#ff5a6a','#ff9a4a','#ffd25a','#c86af0','#4fd0c8','#ff8fc0'];SA='#d9c49a'
def branche(R_,p,d,l,r,m,n,bout=None):
    p=Vector(p);d=Vector(d).normalized();q=p+d*l;tube([tuple(p),tuple(p+d*l*.5+Vector((R_.uniform(-.1,.1),0,R_.uniform(-.1,.1)))*l),tuple(q)],lambda u:r*(1-.3*u),m,1,False,5)
    if n==0:el(q.x,q.y,q.z,r*1.15,r*1.15,r*1.15,bout or m,n=5);return
    for k in range(3 if n>1 else 2):a=k*2.1+R_.uniform(0,1.2);branche(R_,q,(d*.8+Vector((math.cos(a)*.75,.45,math.sin(a)*.75))),l*R_.uniform(.62,.8),r*.72,m,n-1,bout)
def corail(sd,H,c,b=None):
    def f():
        R_=random.Random(sd);m=K(c,.55);b_=K(b or '#fff2e0',.5)
        for i in range(3):a=i*2.1+sd;branche(R_,(math.cos(a)*.3,-.2,math.sin(a)*.3),(math.cos(a)*.35,1,math.sin(a)*.35),H*.30*R_.uniform(.8,1.1),H*.040,m,2,b_)
    return f
def algue(sd,H,cs):
    def f():
        R_=random.Random(sd)
        for i in range(6):
            a=i*1.05+sd;x,z=math.cos(a)*.7,math.sin(a)*.7;h=H*R_.uniform(.6,1);n=11;vs=[];ph=R_.uniform(0,6);w=H*.045
            for j in range(n):t=j/(n-1);cx=x*(1+t*.6)+math.sin(t*7+ph)*.42*t;cz=z*(1+t*.6)+math.cos(t*6+ph)*.35*t;q=w*(1.15-t)*(1.2 if j%2 else .75);vs+=[(cx-math.sin(a)*q,h*t-.2,cz+math.cos(a)*q),(cx+math.sin(a)*q,h*t-.2,cz-math.cos(a)*q)]
            put(vs,[(2*j,2*j+1,2*j+3,2*j+2) for j in range(n-1)],K(cs[i%len(cs)],.6),True)
    return f
def oc_epave():
    R_=random.Random(5);b=['#7a5232','#6a4428','#8a6040'];n=13;L_=8.5
    def sec(t):w=2.9*math.sin(min(1,.16+t*.95)*math.pi)**.55;h=3.4+1.7*(2*t-1)**2;return w,h
    for i in range(6):
        vs=[]
        for j in range(n):
            t=j/(n-1);w,h=sec(t);z=-L_+2*L_*t
            for k_ in(i,i+.94):u=k_/6;vs+=[(w*math.sin(u*1.45)*1.04,h*u**1.4,z)]
        for s in S2:
            for a,b_ in((0,5),(5,8),(8,12)):
                if s>0 and a==5 and i in(1,2,3):continue
                put([(s*x,y,z) for x,y,z in vs[a*2:(b_+1)*2]],[(2*j,2*j+1,2*j+3,2*j+2) for j in range(b_-a)],K(b[(i+a)%3],.9),False)
    for j in range(8):
        t=.08+j*.12;w,h=sec(t);z=-L_+2*L_*t
        for s in S2:tube([(0,.1,z),(s*w*.62,h*.2,z),(s*w*.95,h*.6,z),(s*w*1.03,h*1.08,z)],.16,K('#54361f',.95),3,False,6)
    for j in range(9):
        if j in(4,5):continue
        z=-6.6+j*1.6;w,h=sec((z+L_)/2/L_);boite(0,2.75,z,w*1.75,.16,1.45,b[j%3],.9,R_.uniform(-.05,.05))
    for z,h in((-2.5,8.6),(3.4,5.2)):
        tube([(0,1,z),(.35,h*.6,z+.2),(.8,h,z+.5)],.26,K('#6a4428',.9),2,False,9);tube([(-2.2,h*.66,z+.2),(2.9,h*.74,z+.3)],.13,K('#6a4428',.9),1,False,7)
    P=[(-2.0+x*.9+.1*math.sin(y*2),5.7-y*.75+x*.10,-2.2+.35*math.sin(x*1.2+y)) for y in range(5) for x in range(5)];put(P,[(5*i+j,5*i+j+1,5*i+j+6,5*i+j+5) for i in range(4) for j in range(4) if (i,j) not in((2,3),(3,1),(3,3))],K('#e6dcc4',.9))
    prisme([(.85,8.5),(2.6,8.2),(2.4,7.6),(2.7,7.0),(.8,7.3)],-2.05,-1.99,'#23252e',.8,0);patte(1.6,7.8,-1.95,.75,K('#f4f4f6',.6))
    for i in range(4):
        q=set(bpy.context.scene.objects);corail(i+2,2.2,CO[i])();M_=Matrix.Translation(G([-3.9,4.1,3.6,-3.5][i],0,[-4,2.4,-5.5,4.6][i]))
        for o in set(bpy.context.scene.objects)-q:o.matrix_world=M_@o.matrix_world
def oc_coraux():
    R_=random.Random(3)
    for i,(x,z,h) in enumerate(((0,0,4.6),(2.6,.8,3.2),(-2.4,.6,3.6),(1.0,2.4,2.0),(-1.0,2.2,1.6))):
        q=set(bpy.context.scene.objects)
        if i==1:
            for j in range(7):a=j*.9;r=.55+.25*(j%3);tube([(math.cos(a)*.7,0,math.sin(a)*.7),(math.cos(a)*.75,h*(.5+.07*j),math.sin(a)*.75)],r*.55,K(CO[3],.5),1,False,12);ring(r*.55,.09,(math.cos(a)*.75,h*(.5+.07*j),math.sin(a)*.75),K('#e8b4ff',.4),0,n=14,v=5);el(math.cos(a)*.75,h*(.5+.07*j)-.05,math.sin(a)*.75,r*.45,.05,r*.45,K('#5a2478',.8),n=10)
        elif i==3:el(0,.8,0,1.3,1.05,1.3,K(CO[2],.6),n=20);[tube([(math.cos(a+t*.25)*1.31*math.sin(t*.5+.12),.8+1.06*math.cos(t*.5+.12),math.sin(a+t*.25)*1.31*math.sin(t*.5+.12)) for t in range(4)],.07,K('#e8a83a',.6),4,False,5) for a in[k*.52 for k in range(12)]]
        else:corail(i+3,h,CO[i])()
        for o in set(bpy.context.scene.objects)-q:o.matrix_world=Matrix.Translation(G(x,0,z))@o.matrix_world
    for i in range(9):a=R_.uniform(0,TAU);r=R_.uniform(2.4,3.8);s=R_.uniform(.3,.7);el(math.cos(a)*r,s*.35,math.sin(a)*r,s,s*.65,s*.9,K(['#8a93a0','#a39a86'][i%2],.9),n=7)
    # étoile de mer
    for k in range(5):a=k/5*TAU+.3;tube([(3.0,.35,2.4),(3.0+math.cos(a)*.75,.18,2.4+math.sin(a)*.75)],lambda u:.22*(1-u*.65),K('#ff7a3a',.6),2,False,6)
def oc_coquille():
    n=13;vs=[];cs=[]
    for s in(0,1):
        L=[]
        for i in range(n):
            a=(i/(n-1)-.5)*2.5
            for j in range(7):t=j/6;r=3.0*t;b=.55*math.sin(t*2.6)+.10*(1 if i%2 else -1)*t;L.append((math.sin(a)*r,(b*.6+.15) if s==0 else .5+math.cos(.75)*math.cos(a)*r*.9+b*.35,(math.cos(a)*r-.9) if s==0 else -1.0-math.sin(.75)*math.cos(a)*r*.45-b*.7))
        put(L,[(i*7+j,(i+1)*7+j,(i+1)*7+j+1,i*7+j+1) for i in range(n-1) for j in range(6)],K('#ffc4d8' if s else '#ffb0ca',.35))
        put([(x*.98,y+(.10 if s==0 else 0),z+(.0 if s==0 else .12)) for x,y,z in L],[(i*7+j,(i+1)*7+j,(i+1)*7+j+1,i*7+j+1) for i in range(n-1) for j in range(6)],K('#fff0f4',.2))
    el(0,.95,.55,.72,.72,.72,K('#f6f2ff',.05,.1),n=20);boule(.2,1.2,1.15,.12,'#ffffff',.2,6,k=1)
    for x,z,c in((-2.8,1.8,CO[1]),(2.7,2.0,CO[4])):q=set(bpy.context.scene.objects);corail(7,1.6,c)();[setattr(o,'matrix_world',Matrix.Translation(G(x,0,z))@o.matrix_world) for o in set(bpy.context.scene.objects)-q]
def oc_coffre():
    R_=random.Random(2);b='#8a5a34';o='#e8b43a';boite(0,.75,0,2.6,1.5,1.7,b,.8,bev=.05);q=set(bpy.context.scene.objects);lat([(0,-1.3),(.86,-1.3),(.86,1.3),(0,1.3)],K('#7a4c2a',.8),(0,0,0),(1,0,0),18)
    for d in(-1.15,0,1.15):ring(.88,.08,(d,0,0),K(o,.3,.8),0,math.pi/2,20,5)
    M_=Matrix.Translation(G(0,2.0,-1.0))@Matrix.Rotation(-.9,4,'X')
    for ob in set(bpy.context.scene.objects)-q:ob.matrix_world=M_@ob.matrix_world
    for d in(-1.15,0,1.15):boite(d,.75,.87,.2,1.5,.06,o,.3,m=.8,bev=0)
    boite(0,1.15,.92,.5,.5,.12,o,.25,m=.8);B([(R_.uniform(-1.0,1.0),1.5+R_.uniform(0,.25),R_.uniform(-.6,.6),.40,.22,.36) for _ in range(9)],K('#ffc92e',.25,.7),.09,2,200)
    for i in range(20):a=R_.uniform(0,TAU);r=R_.uniform(0,1.0);x,z,y=(math.cos(a)*r,math.sin(a)*r*.7,1.85) if i<10 else(math.cos(a)*2.0,1.2+abs(math.sin(a))*.8,.07);lat([(0,-.04),(.2,-.04),(.2,.04),(0,.04)],K('#ffd23a',.2,.8),(x,y,z),(R_.uniform(-.5,.5),1,R_.uniform(-.5,.5)),9)
    for x,c in((-.5,'#ff3f5e'),(.45,'#3fa8ff'),(.05,'#4fe08a')):el(x,1.98,.35,.17,.17,.17,K(c,.05,.1),n=6)
def oc_poisson():
    # poisson-globe rouleur
    el(0,0,0,1.42,1.42,1.42,K('#ffc84a',.35),n=22);el(0,-.35,0,1.32,1.18,1.32,K('#fff4d8',.4),n=20)
    for i in range(38):y=1-2*(i+.5)/38;r=math.sqrt(1-y*y);a=i*2.39996;d=Vector((r*math.cos(a),y,r*math.sin(a)));lat([(.11,0),(0,.42)],K('#ff8a2a',.4),tuple(d*1.38),tuple(d),5)
    for s in S2:
        for k in S2:el(k*.50,.35,s*1.30,.32,.34,.16,W,n=11);el(k*.47,.35,s*1.43,.15,.17,.08,BLK,n=8)
        tube([(-.25,-.25,s*1.45),(0,-.36,s*1.46),(.25,-.25,s*1.45)],.07,K('#d8582a',.5),2,False,6)
faire('ocean',[oc_epave,oc_coraux,oc_coquille,oc_coffre,oc_poisson],('algue',[algue(2,9.5,['#3f9a5a','#5fc07a','#2f7a4a']),corail(5,6.8,CO[0]),algue(9,8.0,['#a83a6a','#d85a8a','#8a2a5a']),corail(12,6.0,CO[4])],(8,10.6),480,620),
 [touffe_(1,['#3f9a5a','#5fc07a'],.7,9,.05),corail(4,.9,CO[1]),corail(8,.8,CO[5])],
 dict(h=[.10,.52,.62],m=[.04,.32,.56],z=[.20,.72,.86],sol=[.35,.7,.6],el0=62,sd=71,extra=lambda c,U,V,Dd,cs:c+np.array([.35,.8,.75])*((.5+.5*np.sin(np.arctan2(Dd[...,0],Dd[...,2]+.0)*26+vnoise(U*40,V*0+3,5)*5))**3*sst(.15,.95,V)*(.30))[...,None]+np.array([.5,.8,.7])*(np.clip(vnoise(Dd[...,0]/(Dd[...,1]+.05)*5+30,Dd[...,2]/(Dd[...,1]+.05)*5+30,6)*vnoise(Dd[...,0]/(Dd[...,1]+.05)*8+9,Dd[...,2]/(Dd[...,1]+.05)*8+9,7)-.30,0,1)*2.2*sst(.45,.8,V))[...,None]),
 "h=230,b=26,m=lambda c,s:.4+1.0*ss(.35,.72,vn(c*2.0+87,s*2.0+29)*.6+.5),K=.010,tal=2.0")
