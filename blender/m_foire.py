RG='#e8323f';BL='#fdf4e6';JA='#ffd23a';BU='#2f6bff';VI='#a04cff';CY='#35d6e8';NO='#2a2440'
def amp(x,y,z,c=JA,r=.13):el(x,y,z,r,r,r,K(c,.4,0,1),n=6)
def tente(x,z,R0,h,H,c1,c2,n=16):
    for i in range(n):
        a0,a1=i/n*TAU,(i+1)/n*TAU;c=c1 if i%2 else c2;P=lambda a,r,y:(x+math.cos(a)*r,y,z+math.sin(a)*r)
        put([P(a0,R0,0),P(a1,R0,0),P(a1,R0,h),P(a0,R0,h)],[(3,2,1,0)],K(c,.7),False);L=[(R0*1.10,h-.12),(R0*.72,h+(H-h)*.28),(R0*.36,h+(H-h)*.62),(.05,H)];put([P(a,r,y) for r,y in L for a in(a0,a1)],[(2*j,2*j+2,2*j+3,2*j+1) for j in range(3)],K(c,.65),False)
        am=(a0+a1)/2;put([P(a0,R0*1.11,h-.1),P(a1,R0*1.11,h-.1),P(a1,R0*1.11,h-.5),P(am,R0*1.12,h-.8),P(a0,R0*1.11,h-.5)],[(4,3,2,1,0)],K(c2 if i%2 else c1,.7),False);amp(*P(a0,R0*1.14,h-.05),JA,.12)
    tube([(x,H-.1,z),(x,H+1.6,z)],.07,K(JA,.3,.7),1,False,6);prisme([(x,H+1.55),(x+1.3,H+1.2),(x,H+.85)],z-.03,z+.03,c1,.6,0)
def fo_chapiteau():
    tente(0,0,5.6,3.6,8.6,RG,BL,20);tente(-6.4,2.0,2.4,2.4,5.0,BU,BL,12);boite(0,1.7,5.5,2.6,3.4,.5,NO,.8);prisme([(-2.0,3.2),(2.0,3.2),(1.6,4.5),(-1.6,4.5)],5.5,5.8,JA,.4,.05);patte(0,3.85,5.86,1.1,K(RG,.5))
    for i in range(12):t=i/11;amp(-1.85+3.7*t,3.05,5.85,'#fff3c0',.10);amp(-1.5+3.0*t,4.62,5.85,'#fff3c0',.10)
    for k in S2:P=[(k*.1,3.3),(k*1.35,3.3),(k*1.4,.1),(k*1.0,.1)];prisme(P if k>0 else P[::-1],5.7,5.8,RG,.8,.02);cyl(k*2.2,0,6.0,.16,1.1,JA,.3,8,m=.6)
def fo_roue():
    H=8.2;R0=6.6;m=K('#eef1f8',.3,.3)
    for s in S2:
        for k in S2:tube([(k*3.6,0,s*1.5),(0,H,s*.9)],.22,K(BU,.35),1,False,8)
        ring(R0,.15,(0,H,s*.75),m,math.pi/2,0,40,6);ring(R0*.62,.09,(0,H,s*.75),K(VI,.4),math.pi/2,0,30,5)
        for i in range(12):
            a=i/12*TAU;tube([(0,H,s*.75),(math.cos(a)*R0,H+math.sin(a)*R0,s*.75)],.07,m,1,False,5);amp(math.cos(a)*R0*.62,H+math.sin(a)*R0*.62,s*.86,[CY,JA,'#ff5ab0'][i%3],.15)
        for i in range(36):a=i/36*TAU;amp(math.cos(a)*(R0+.02),H+math.sin(a)*(R0+.02),s*.92,[JA,'#ff5ab0',CY][i%3],.13)
        lat([(0,.10),(1.0,.06),(1.05,-.1)],K(RG,.3),(0,H,s*1.0),(0,0,s),20);patte(0,H,s*1.14,1.0 if s>0 else 1.0,K(JA,.3))
    for i in range(12):
        a=i/12*TAU+.0;x,y=math.cos(a)*R0,H+math.sin(a)*R0-.95;c=[RG,JA,CY,VI,'#39c86a','#ff8a2a'][i%6];tube([(x,y+.95,-.75),(x,y+.95,.75)],.07,m,1,False,5);lat([(0,-.62),(.55,-.6),(.72,-.2),(.72,0),(.62,0)],K(c,.3),(x,y,0),(0,1,0),12);lat([(.80,0),(.5,.35),(0,.5)],K(BL,.4),(x,y+.62,0),(0,1,0),12);[tube([(x+q,y-.02,0),(x+q,y+.66,0)],.035,m,1,False,4) for q in(-.6,.6)]
    boite(0,.3,0,8.6,.6,4.6,NO,.7,bev=.08);[boite(k*3.6,.5,s*1.5,1.0,.5,1.0,JA,.4) for k in S2 for s in S2]
def fo_manege():
    cyl(0,0,0,4.4,.55,RG,.4,30);cyl(0,.55,0,4.2,.14,JA,.35,30);cyl(0,.6,0,1.0,3.9,BL,.4,16)
    for i in range(16):
        a0,a1=i/16*TAU,(i+1)/16*TAU;c=[RG,BL][i%2];P=lambda a,r,y:(math.cos(a)*r,y,math.sin(a)*r);put([P(a,r,y) for r,y in((4.9,4.3),(2.6,5.5),(.1,6.7)) for a in(a0,a1)],[(0,2,3,1),(2,4,5,3)],K(c,.55),False);put([P(a0,4.92,4.3),P(a1,4.92,4.3),P(a1,4.92,3.75),P((a0+a1)/2,4.95,3.5),P(a0,4.92,3.75)],[(4,3,2,1,0)],K([JA,BU][i%2],.5),False);amp(*P(a0,5.0,4.32),'#fff3c0',.12);amp(*P((a0+a1)/2,1.02,2.0+(i%3)*.8),[CY,JA,'#ff5ab0'][i%3],.12)
    el(0,6.9,0,.35,.4,.35,K(JA,.25,.8),n=12)
    for i in range(8):
        a=i/8*TAU;x,z=math.cos(a)*3.0,math.sin(a)*3.0;y=1.55+.35*math.sin(i*2.4);tube([(x,.6,z),(x,4.4,z)],.05,K(JA,.25,.8),1,False,5);c=K([BL,'#ffc0d8','#bfe4ff','#ffe6a0'][i%4],.4);q=set(bpy.context.scene.objects)
        B([(0,0,0,.26,.30,.62),(0,.30,.55,.17,.34,.20),(0,.58,.74,.15,.16,.28)],c,.06,2,150);[tube([(k*.14,-.1,d),(k*.14,-.42,d+.12),(k*.14,-.70,d-.05*d)],.065,c,2,False,5) for k in S2 for d in(-.40,.38)];B([(0,.05,-.72,.09,.24,.12)],K([RG,BU,VI][i%3],.6),.05,2,40);boite(0,.30,-.02,.40,.10,.36,[RG,BU,VI][i%3],.5,bev=.03);[lat([(.05,0),(0,.16)],c,(k*.08,.76,.62),(0,1,0),4) for k in S2]
        M_=Matrix.Translation(G(x,y,z))@Matrix.Rotation(-a,4,'Z')
        for o in set(bpy.context.scene.objects)-q:o.matrix_world=M_@o.matrix_world
def fo_stand():
    boite(0,.6,0,3.8,1.2,2.2,RG,.6);[boite(-1.7+i*.68,.6,1.13,.34,1.2,.05,BL,.6,bev=0) for i in range(6)];boite(0,1.28,.2,4.1,.14,2.6,'#8a5a34',.7)
    for k in S2:
        for z in(-1,1):boite(k*1.85,2.2,z,.16,2.0,.16,BL,.6)
    for i in range(8):x=-2.2+i*.63;put([(x,3.9,-1.3),(x+.63,3.9,-1.3),(x+.63,3.2,1.7),(x,3.2,1.7)],[(0,3,2,1)],K([RG,BL][i%2],.6),False);put([(x,3.2,1.7),(x+.63,3.2,1.7),(x+.63,2.9,1.72),(x+.31,2.72,1.72),(x,2.9,1.72)],[(4,3,2,1,0)],K([BL,RG][i%2],.6),False);amp(x+.31,3.24,1.78,'#fff3c0',.09)
    for i in range(5):lat([(0,0),(.16,0),(.22,.42)],K([RG,BL][i%2],.5),(-1.4+i*.7,1.36,.7),(0,1,0),9);B([(-1.4+i*.7,1.86,.7,.24,.18,.24),(-1.35+i*.7,1.98,.72,.12,.12,.12)],K('#fff0b8',.8),.06,2,50)
    for i,(x,y) in enumerate(((-1.2,4.9),(-.7,5.5),(-1.6,5.7),(-1.1,6.1))):el(x,y,-.6,.36,.44,.36,K([CY,RG,JA,VI][i],.15),n=12);tube([(x,y-.42,-.6),(-1.2,3.6,-.6)],.012,K(BL,.6),1,False,3)
def fo_ballonr():
    c=[RG,BL,BU,BL,JA,BL]
    for i in range(6):
        vs=[]
        for j in range(9):
            t=j/8*math.pi
            for k in range(4):a=(i+k/3)/6*TAU;vs.append((1.6*math.sin(t)*math.cos(a),1.6*math.cos(t),1.6*math.sin(t)*math.sin(a)))
        put(vs,[(j*4+k,j*4+k+1,(j+1)*4+k+1,(j+1)*4+k) for j in range(8) for k in range(3)],K(c[i],.3))
    for s in S2:lat([(0,.04),(.36,0)],K(JA,.3),(0,s*1.58,0),(0,s,0),14)
def guirl(sd,H,c):
    # arbre de fête : boule taillée et ampoules
    def f():
        R_=random.Random(sd);tube([(0,-.2,0),(.1,H*.25,0),(0,H*.45,0)],H*.045,K('#5a4030',.85),3,False,8);n=3 if sd%2 else 1
        for i in range(n):y=H*(.62 if n==1 else .46+.21*i);r=H*(.29 if n==1 else .22-.055*i);el(0,y,0,r,r*(.95 if n==1 else .75),r,K(c,.85),n=18);[amp(math.cos(a)*r*.99*math.cos(e),y+(.95 if n==1 else .75)*r*math.sin(e)*.99,math.sin(a)*r*.99*math.cos(e),[JA,'#ff5ab0',CY,'#7aff9a'][j%4],H*.016) for j,(a,e) in enumerate([(j*2.39996,math.asin(1-2*(j+.5)/26)) for j in range(26)])]
        cyl(0,-.2,0,H*.10,H*.10,RG,.6,12,H*.13)
    return f
faire('foire',[fo_chapiteau,fo_roue,fo_manege,fo_stand,fo_ballonr],('guirl',[guirl(1,7.6,'#2f6a4a'),guirl(2,6.4,'#3a7a52'),guirl(3,8.6,'#28604a'),guirl(4,5.6,'#33704a')],(7,9.2),448,588),
 [touffe_(1,['#3f7a4a','#4f8f58'],.42,9,.05),touffe_(5,['#3f7a4a','#356a42'],.36,8,.05,['#ff5ab0','#ffd23a','#7fe0ff']),lambda:[el(math.cos(i*2.4)*.05*i,.02,math.sin(i*2.4)*.05*i,.05,.015,.05,K([RG,JA,CY,VI,BL][i%5],.5),n=4) for i in range(10)]],
 dict(h=[.34,.16,.36],m=[.055,.05,.20],z=[.010,.012,.055],etoiles=1.1,lune=([.98,.95,.85],.0038),el0=36,nuage=([.36,.18,.36],[.06,.05,.16],.55,1.0,.7),sd=81),
 "h=150,b=26,m=lambda c,s:.35+.8*ss(.35,.72,vn(c*1.7+43,s*1.7+77)*.6+.5),K=.020,tal=1.2")
