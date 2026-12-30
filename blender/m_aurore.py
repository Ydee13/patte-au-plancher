GL='#a9e2ff';G2='#e9f8ff';G3='#5cb8f2';NE='#f2f6fd'
def crist(x,z,h,r,tx=0,tz=0,c=GL,y0=-.2,k=6,em=0):
    vs=[];L_=[(1,0),(1.08,.10),(.92,.62),(.55,.86),(0.02,1.0)]
    for q,t in L_:
        for j in range(k):a=(j+.5)/k*TAU;vs.append((x+tx*t+math.cos(a)*r*q,y0+h*t,z+tz*t+math.sin(a)*r*q))
    put(vs,[(i*k+j,i*k+(j+1)%k,(i+1)*k+(j+1)%k,(i+1)*k+j) for i in range(4) for j in range(k)],K(c,.05,.05,em),False)
def ag_palais():
    # palais de glace
    for x,z,r,h in((0,0,2.6,6.6),(-4.0,.8,1.5,4.6),(4.0,.8,1.5,4.6),(-1.9,2.6,.9,3.6),(1.9,2.6,.9,3.6)):
        lat([(r*1.12,0),(r,.5),(r*.92,h*.9),(r*1.12,h*.94),(r*1.12,h),(r*.9,h)],K(GL,.10,.05),(x,0,z),(0,1,0),8);lat([(r*1.16,h),(r*.72,h+r*1.2),(r*.30,h+r*2.6),(0,h+r*3.9)],K(G3,.08,.1),(x,0,z),(0,1,0),8);el(x,h+r*4.0,z,.2,.3,.2,K('#ffffff',.2,0,1),n=8)
        for i in range(8):a=(i+.5)/8*TAU;lat([(.16,0),(0,-.7)],K(G2,.1),(x+math.cos(a)*r*1.1,h*.94,z+math.sin(a)*r*1.1),(0,1,0),5)
        if r>1.2:[prisme([(x-.24,y),(x+.24,y),(x+.24,y+.7),(x,y+1.05),(x-.24,y+.7)],z+r*.93,z+r*1.0,'#fff2b0',.3,0,0,1) for y in(h*.35,h*.62)]
    for k in S2:boite(k*2.9,1.7,1.7,2.4,3.4,.7,G2,.15,bev=.06);[boite(k*(2.0+i*.6),3.6,1.7,.36,.5,.8,GL,.12,bev=.03) for i in range(4)]
    prisme([(-1.1,0),(1.1,0),(1.1,1.8),(0,2.9),(-1.1,1.8)],2.5,2.9,'#1f5aa8',.3,.04);patte(0,1.6,2.95,1.0,K(G2,.3));[boite(0,.3-i*.1,3.4+i*.5,2.6,.2,.6,G2,.2) for i in range(3)]
    B([(math.cos(a)*5.2,.05,math.sin(a)*3.4+.6,1.3,.5,1.0) for a in[i/12*TAU for i in range(12) if i not in(3,)]],K(NE,.85),.22,3,420)
def ag_cristaux():
    R_=random.Random(3)
    for i,(x,z,h,r,tx,tz) in enumerate(((0,0,6.8,.95,.3,0),(1.5,.6,4.4,.62,1.1,.3),(-1.4,.4,5.0,.66,-1.2,.2),(.4,1.6,3.0,.5,.3,.9),(-.6,-1.3,3.8,.55,-.4,-.9),(2.3,-.5,2.6,.42,1.0,-.4),(-2.4,-.4,2.4,.40,-1.0,-.3),(1.0,-1.5,2.2,.36,.5,-.8),(-1.5,1.8,1.7,.30,-.5,.6))):crist(x,z,h,r,tx,tz,[G3,GL,G2,'#8f8fff'][i%4],em=1 if i in(3,6) else 0)
    B([(R_.uniform(-2.6,2.6),0,R_.uniform(-1.9,2.2),.9,.36,.8) for _ in range(9)],K(NE,.85),.18,3,260)
def ag_pingouins():
    for x,z,s,a in((0,0,1.0,.1),(1.7,.5,.8,-.4),(-1.6,.7,.72,.5),(.5,1.9,.5,0)):
        q=set(bpy.context.scene.objects);B([(0,1.25,0,.78,1.15,.70),(0,2.45,.05,.56,.56,.54)],K('#27324a',.45),.08,3,260);el(0,1.15,.28,.60,.92,.52,K('#ffffff',.5),n=16)
        for k in S2:el(k*.20,2.45,.36,.24,.28,.22,K('#ffffff',.5),n=10);el(k*.20,2.52,.57,.075,.09,.05,BLK,n=7);el(k*.82,1.45,.02,.13,.62,.30,K('#1f2940',.45),0,0,k*.32,9);el(k*.30,.08,.34,.28,.10,.36,K('#ffa02a',.5),n=9)
        lat([(.15,0),(.10,.14),(0,.32)],K('#ffa02a',.4),(0,2.32,.54),(0,-.1,1),8);ring(.47,.12,(0,1.98,.04),K(['#e8323f','#2f8bff','#39c86a','#ffd23a'][int(s*10)%4],.8),.1,n=16,v=6);tube([(.3,1.95,.4),(.42,1.4,.60)],.11,K(['#e8323f','#2f8bff','#39c86a','#ffd23a'][int(s*10)%4],.8),1,False,6)
        M_=Matrix.Translation(G(x,0,z))@Matrix.Rotation(-a,4,'Z')@Matrix.Scale(s,4)
        for o in set(bpy.context.scene.objects)-q:o.matrix_world=M_@o.matrix_world
def ag_ours():
    # ours polaire de glace, sculpture
    c=K(G2,.12,.02);B([(0,2.2,-.4,1.35,1.3,2.1),(0,2.5,1.3,1.05,1.1,.95)],c,.12,3,520);B([(0,3.2,2.3,.85,.80,.85),(0,2.95,3.05,.45,.38,.45)],c,.09,3,300);[tube([(k*.8,1.9,z),(k*.85,.9,z+.1),(k*.85,.1,z+.15)],lambda u:.45-.05*u,c,2,False,10) for k in S2 for z in(1.2,-1.6)]
    for k in S2:el(k*.55,3.95,2.05,.27,.27,.16,c,n=9);el(k*.33,3.42,2.98,.09,.11,.06,K('#2a5a9a',.2),n=7)
    el(0,3.10,3.48,.16,.12,.09,K('#2a5a9a',.2),n=8);boite(0,-.1,0,3.4,.5,6.0,GL,.12,bev=.08)
def ag_roule():
    el(0,0,0,1.5,1.5,1.5,K(NE,.8),n=22);R_=random.Random(5)
    for i in range(16):v=Vector((R_.gauss(0,1),R_.gauss(0,1),R_.gauss(0,1))).normalized();s=R_.uniform(.35,.6);el(*(v*1.25),s,s,s,K([NE,'#dfeaf8'][i%2],.85),n=7)
    for i in range(7):v=Vector((R_.gauss(0,1),R_.gauss(0,1),R_.gauss(0,1))).normalized();lat([(.18,0),(.12,.3),(0,.55)],K(G3,.06),tuple(v*1.42),tuple(v),5)
faire('aurore',[ag_palais,ag_cristaux,ag_pingouins,ag_ours,ag_roule],None,
 [lambda:[crist(x,z,h,.08,x*.4,z*.4,c) for x,z,h,c in((0,0,.6,G3),(.16,.05,.4,GL),(-.13,.1,.45,G2))],lambda:B([(0,0,0,.35,.16,.3),(.3,.0,.1,.22,.11,.2)],K(NE,.85),.07,2,60),lambda:[crist(x,z,h,.07,x*.5,z*.5,c) for x,z,h,c in((0,0,.45,'#8f8fff'),(.14,-.04,.35,G3))]],
 dict(h=[.05,.16,.24],m=[.018,.045,.12],z=[.006,.012,.05],etoiles=1.4,aurore=([.05,.95,.45],[.10,.65,.90],[.55,.15,.85]),lune=([.85,.92,1.],.0018),el0=40,sd=121),
 "h=290,b=24,m=lambda c,s:.4+1.0*ss(.28,.74,vn(c*1.8+27,s*1.8+97)*.6+.5),K=.028,tal=1.7")
