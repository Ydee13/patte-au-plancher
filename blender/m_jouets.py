RG='#ff3f3a';BU='#2f7bff';JA='#ffc52a';VE='#3fc05a';BL='#fbf8f0';BO='#d9a566';VI='#a05aff'
def brq(x,y,z,nx,nz,c,h=1.0):
    boite(x,y+h/2,z,nx*.98,h,nz*.98,c,.25,bev=.05);[cyl(x-nx/2+.5+i,y+h,z-nz/2+.5+j,.30,.20,c,.25,9) for i in range(nx) for j in range(nz) if y>3.9]
def cube(x,y,z,s,c,a=0):
    q=set(bpy.context.scene.objects);boite(0,0,0,s,s,s,BO,.7,bev=.08*s)
    for ax in range(4):
        q2=set(bpy.context.scene.objects);boite(0,0,s*.505,s*.78,s*.78,.05,c,.4,bev=.02)
        if ax%2==0:patte(0,0,s*.54,s*.75,K(BL,.4))
        else:prisme([(math.sin(i/10*TAU)*s*.32*(1 if i%2==0 else .45),math.cos(i/10*TAU)*s*.32*(1 if i%2==0 else .45)) for i in range(10)][::-1],s*.52,s*.56,BL,.4,0)
        for o in set(bpy.context.scene.objects)-q2:o.matrix_world=Matrix.Rotation(ax*math.pi/2,4,'Z')@o.matrix_world
    M_=Matrix.Translation(G(x,y+s/2,z))@Matrix.Rotation(a,4,'Z')
    for o in set(bpy.context.scene.objects)-q:o.matrix_world=M_@o.matrix_world
def jo_chateau():
    for k in S2:
        for i in range(5):brq(k*4,i,0,2,2,[RG,BU,JA,VE][i%4]);brq(k*4,i,-3.98,2,2,[JA,VE,RG,BU][i%4])
        brq(k*4,5,0,2,2,BL);lat([(1.35,0),(0,2.6)],K(BU if k>0 else RG,.3),(k*4,6.2,0),(0,1,0),20);lat([(1.35,0),(0,2.6)],K(RG if k>0 else BU,.3),(k*4,5.2,-4),(0,1,0),20)
        for i in range(4):brq(k*2,i,0,2,2,[BL,JA,VE,BL][i])
    for i in range(4):brq(0,i,-3.98,6,2,[BU,BL,RG,JA][i])
    brq(0,4,0,6,2,RG);[brq(x,5.0,0,1,1,JA) for x in(-2.5,-.5,1.5)];prisme([(-.98,0),(.98,0),(.98,2.6),(0,3.6),(-.98,2.6)],.75,.98,'#6a3a1c',.6,.04);patte(0,2.0,1.02,1.0,K(JA,.3))
def jo_train():
    for i,(c,c2) in enumerate(((RG,BU),(VE,JA),(BU,RG))):
        z=-i*4.2
        boite(0,.95,z,2.0,.35,3.4,c2,.3,bev=.06)
        for k in S2:
            for d in(-1.05,1.05):lat([(0,-.18),(.55,-.18),(.62,-.08),(.62,.08),(.55,.18),(0,.18)],K(JA,.3),(k*1.05,.62,z+d),(1,0,0),16);el(k*1.28,.62,z+d,.14,.14,.14,K(RG,.3),n=8)
        if i==0:
            lat([(0,-1.5),(.82,-1.5),(.82,.9),(0,.9)],K(c,.25),(0,1.95,z+.7),(0,0,1),22);boite(0,2.35,z-1.1,1.9,2.5,1.3,c,.3,bev=.08);boite(0,3.7,z-1.1,2.3,.22,1.7,JA,.3,bev=.06);[fen(s*.98,2.7,z-1.1,.7,.8,1,'#bfeaff',JA,0) for s in S2];cyl(0,2.7,z+1.0,.26,.9,BU,.3,14,.42);el(0,2.95,z+.1,.30,.32,.30,K(JA,.2,.6),n=12);lat([(0,0),(.55,0),(.5,.1),(0,.12)],K(BL,.3),(0,1.95,z+1.6),(0,0,1),18);[el(k*.22,2.08,z+1.72,.10,.13,.06,BLK,n=7) for k in S2];tube([(-.25,1.72,z+1.72),(0,1.62,z+1.74),(.25,1.72,z+1.72)],.045,K(RG,.3),2,False,5);B([(0,4.2,z+1.0,.35,.28,.35),(.3,4.75,z+.8,.5,.4,.5),(.1,5.4,z+.5,.62,.5,.6)],K(BL,.9),.09,3,180)
        else:boite(0,1.65,z,1.9,1.1,3.1,c,.3,bev=.08);[cube(-.45+.9*(j%2),2.0,z-.75+1.4*(j//2),.85,[RG,BU,JA,VI][(i+j)%4],.2*j) for j in range(4)] if i==1 else [el(-.45+.45*(j%3),2.45,z-1.0+.5*(j//3)*1.0,.42,.42,.42,K([RG,JA,BU,VE,VI][j%5],.2),n=11) for j in range(9)]
        if i<2:tube([(0,.95,z-1.7),(0,.95,z-2.5)],.09,K('#4a4e5c',.4,.6),1,False,5)
def jo_robot():
    c=K('#c8d0de',.25,.5);boite(0,3.3,0,2.4,2.6,1.7,BU,.3,bev=.15);boite(0,5.45,0,1.9,1.4,1.5,JA,.3,bev=.15);boite(0,3.5,.88,1.5,1.3,.1,BL,.4);[el(-.42+.42*i,3.8,.96,.13,.13,.08,K([RG,VE,JA][i],.3,0,1),n=8) for i in range(3)];boite(0,3.25,.95,1.1,.14,.06,RG,.4,bev=0)
    for k in S2:el(k*.42,5.6,.76,.30,.30,.12,K('#7fe8ff',.3,0,1),n=12);el(k*.42,5.6,.86,.12,.12,.08,BLK,n=8);[ring(.30,.10,(k*(1.45+.2*i),4.1-.45*i,0),c,0,.5*k,12,5) for i in range(4)];el(k*2.35,2.2,.0,.42,.42,.42,K(RG,.3),n=11);[ring(.36,.12,(k*.65,1.95-.3*i,0),c,0,0,12,5) for i in range(4)];boite(k*.65,.42,.2,1.0,.84,1.5,RG,.3,bev=.12)
    boite(0,5.12,.76,.8,.14,.08,'#4a2a2a',.5,bev=0);tube([(0,6.15,0),(0,6.9,0)],.06,c,1,False,5);el(0,7.0,0,.22,.22,.22,K(RG,.3,0,1),n=9);lat([(.10,-.15),(.10,.6),(.5,.6),(.5,.9),(-.0,.9)],K(JA,.25,.7),(0,3.6,-.9),(0,0,-1),8)
def jo_cubes():
    cube(0,0,0,2.2,RG,.15);cube(2.5,0,.4,2.0,BU,-.3);cube(1.2,2.2,.2,1.9,JA,.5);cube(-2.4,0,.9,1.6,VE,.8);[el(x,r,z,r,r,r,K(c,.15),n=16) for x,z,r,c in((-.6,2.4,.7,VI),(1.6,2.6,.5,RG))];tube([(3.6,.35,2.2),(3.9,.35,-1.4)],.35,K(JA,.4),1,False,6);lat([(.35,0),(.06,.7)],K('#ecd2a8',.7),(3.6,.35,2.2),(-.08,0,1),6);lat([(.38,0),(.38,.3)],K('#ff9ab8',.6),(3.9,.35,-1.4),(.08,0,-1),10)
def jo_arbre(sd,H,cs):
    def f():
        cyl(0,-.2,0,H*.12,H*.05,BO,.6,16);cyl(0,-.1,0,H*.045,H*.9,BO,.6,10)
        for i in range(4):r=H*(.27-.052*i);y=H*(.14+.19*i);lat([(0,0),(r,0),(r*1.04,H*.02),(r*.42,H*.17),(0,H*.17)],K(cs[i%len(cs)],.3),(0,y,0),(0,1,0),18)
        el(0,H*.95,0,H*.055,H*.055,H*.055,K(RG if sd%2 else JA,.2),n=12)
    return f
def brqs(c):
    boite(0,.14,0,.7,.28,.36,c,.25,bev=.02);[cyl(x,.28,z,.075,.06,c,.25,8) for x in(-.26,-.09,.09,.26) for z in(-.09,.09)]
def jo_boule():
    c=[RG,BL,BU,BL,JA,BL,VE,BL]
    for i in range(8):
        vs=[]
        for j in range(9):
            t=j/8*math.pi
            for k in range(3):a=(i+k/2)/8*TAU;vs.append((1.6*math.sin(t)*math.cos(a),1.6*math.cos(t),1.6*math.sin(t)*math.sin(a)))
        put(vs,[(j*3+k,j*3+k+1,(j+1)*3+k+1,(j+1)*3+k) for j in range(8) for k in range(2)],K(c[i],.2))
    for s in S2:lat([(0,.05),(.42,0)],K(BL,.3),(0,s*1.57,0),(0,s,0),14);patte(0,s*0,s*1.62,1.0,K(BU,.3))
faire('jouets',[jo_chateau,jo_train,jo_robot,jo_cubes,jo_boule],('jouarbre',[jo_arbre(1,8.0,[VE,'#5fd87a']),jo_arbre(2,6.8,[BU,'#6fa8ff']),jo_arbre(3,8.8,[VE,JA]),jo_arbre(4,6.0,[VI,'#c89aff'])],(6.4,9),416,585),
 [lambda:brqs(RG),lambda:brqs(BU),lambda:[el(0,.16,0,.16,.16,.16,K(JA,.15),n=9),el(.3,.12,.1,.12,.12,.12,K(VI,.15),n=8)]],
 dict(h=[.86,.74,.56],m=[.36,.62,.98],z=[.12,.36,.90],sol=[.3,.25,.12],nuage=([1.12,1.10,1.06],[.80,.86,1.0],.56,1.8,.95),el0=48,sd=141),
 "h=120,b=30,m=lambda c,s:.5+.6*ss(.3,.7,vn(c*2.4+19,s*2.4+47)*.6+.5),K=.001,tal=.8")
