import sys
A0=sys.argv[1:];sys.argv=['x','none']
exec(open('car.py').read().split("def shot(fn")[0])
A=A0;from mathutils import Euler
SPEC={}
def lin(h):
    v=[int(h[i:i+2],16)/255 for i in(1,3,5)];return tuple(x/12.92 if x<=.04045 else((x+.055)/1.055)**2.4 for x in v)
def K(h,r=.6,m=0,k=0):
    n=f'{h}|{r}|{m}|{k}';SPEC[n]=(h,r,m,k);return n
def M(k):
    if k in MATS:return MATS[k]
    h,r,m,kd=SPEC[k];c=lin(h);MATS[k]=mat(k,c,m,r,c if kd==1 else None,2 if kd==1 else 0);return MATS[k]
W=K('#f4f4f6',.4);BLK=K('#0b0b12',.15);DK=K('#23252e',.6);TINT=K('#ffffff',.4,0,2);STEEL=K('#c4c9d2',.3,.8);WOOD=K('#8a5a30',.8);WOOD2=K('#6a4222',.85);SNOW=K('#f2f5fb',.85);GOLD=K('#e8a92c',.25,.9)
def el(x,y,z,a,b,c,m,rx=0,ry=0,rz=0,n=16):
    q=Euler((rx,ry,rz)).to_matrix();vs=[];fs=[];h=max(5,n*5//8)
    for i in range(h+1):
        t=i/h*math.pi
        for j in range(n):p=j/n*2*math.pi;v=q@Vector((a*math.sin(t)*math.cos(p),b*math.cos(t),c*math.sin(t)*math.sin(p)));vs.append((x+v.x,y+v.y,z+v.z))
    for i in range(h):
        for j in range(n):fs.append((i*n+j,i*n+(j+1)%n,(i+1)*n+(j+1)%n,(i+1)*n+j))
    me=D.meshes.new('e');bm=bmesh.new();V_=[bm.verts.new(G(*v)) for v in vs]
    for f in fs:bm.faces.new([V_[i] for i in f])
    bmesh.ops.remove_doubles(bm,verts=bm.verts,dist=1e-5);bmesh.ops.recalc_face_normals(bm,faces=bm.faces);bm.to_mesh(me);bm.free();o=D.objects.new('e',me);bpy.context.collection.objects.link(o);return fin(o,M(m)) if m else o
def caps(a,b,r,r2=None,m=None,n=5,seg=12):
    a,b=Vector(a),Vector(b);r2=r2 or r;return [(*(a+(b-a)*i/(n-1)),)+(r+(r2-r)*i/(n-1),)*3 for i in range(n)]
def B(parts,m,vox=.022,sm=6,tris=700):
    """ellipsoïdes fondus en une seule forme sculptée"""
    os_=[el(*p[:6],None,*(p[6:]),n=20) for p in parts];bm=bmesh.new()
    for o in os_:bm.from_mesh(o.data);me=o.data;D.objects.remove(o);D.meshes.remove(me)
    me=D.meshes.new('b');bm.to_mesh(me);bm.free();o=D.objects.new('b',me);bpy.context.collection.objects.link(o)
    q=o.modifiers.new('r','REMESH');q.mode='VOXEL';q.voxel_size=vox;q.use_smooth_shade=True;s=o.modifiers.new('s','SMOOTH');s.factor=.5;s.iterations=sm
    n=len(o.evaluated_get(bpy.context.evaluated_depsgraph_get()).to_mesh().loop_triangles) or 1
    e=o.evaluated_get(bpy.context.evaluated_depsgraph_get()).to_mesh();e.calc_loop_triangles();n=len(e.loop_triangles)
    d=o.modifiers.new('d','DECIMATE');d.ratio=min(1,tris/n);o['own']=1;return fin(o,M(m))
S2=(-1,1)
def cylg(r,h,x,y,z,m,r2=None,n=16,ax=(0,1,0)):return lat([(0,-h/2),(r,-h/2),(r2 if r2 is not None else r,h/2),(0,h/2)],m,(x,y,z),ax,n)
tube0=tube
def tube(P,r,m,res=8,cyc=False,v=10):
    if len(P)==2 and res==1 and not cyc and (Vector(P[1])-Vector(P[0])).length>1 and not nofine:res=3
    return tube0(P,r,m,res,cyc,v)
nofine=0
def ring(R,r,c,m,rx=0,rz=0,n=24,v=8,sx=1,sz=1):
    q=Euler((rx,0,rz)).to_matrix();P=[tuple(q@Vector((R*sx*math.cos(i/n*6.28318),0,R*sz*math.sin(i/n*6.28318)))+Vector(c)) for i in range(n)];return tube(P,r,m,1,True,v)
# ---------------------------------------------------------------- pilotes
def eyes(iris,y=.06,x=.145,z=.30,lid=None,s=1):
    for k in S2:
        el(k*x,y,z,.105*s,.138*s,.062,K('#ffffff',.12),n=18);el(k*(x-.014),y-.006,z+.034,.066*s,.092*s,.038,K(iris,.12),n=16);el(k*(x-.016),y-.006,z+.052,.040*s,.060*s,.026,BLK,n=14)
        el(k*(x-.016)+.022,y+.040,z+.074,.019*s,.024*s,.010,K('#ffffff',.1,0,1),n=8);el(k*(x-.016)-.018,y-.040,z+.072,.010*s,.012*s,.008,K('#ffffff',.1,0,1),n=6)
        if lid:tube([(k*(x-.10*s),y+.075*s,z+.045),(k*(x-.04),y+.135*s,z+.05),(k*(x+.05),y+.128*s,z+.035),(k*(x+.108*s),y+.055*s,z+.005)],.016,lid,4,False,6)
def brow(c,y=.25,x=.15,z=.31,t=.0):
    for k in S2:tube([(k*(x-.075),y-t,z+.03),(k*x,y+.025,z+.025),(k*(x+.075),y,z-.02)],lambda u:.020*math.sin(.5+u*2.2)+.004,c,3,False,6)
def goggles(band,lens,frame='#e8ebf2'):
    ring(.365,.036,(0,.165,-.02),K(band,.5),-.33,n=28,sx=1.0);ring(.374,.010,(0,.165,-.02),W,-.33,n=28,sx=1.0,v=5)
    for k in S2:
        q=(k*.128,.275,.300);a=Vector((k*.18,.50,.86)).normalized();lat([(.080,-.05),(.112,-.045),(.124,0),(.118,.035),(.095,.042),(.088,.01)],K(frame,.22,.5),q,a,22);lat([(0,.034),(.05,.028),(.092,.008)],K(lens,.06,.1),q,a,20)
    tube([(-.03,.295,.345),(.03,.295,.345)],.022,K(frame,.22,.5),2,False,6)
def smile(c='#5a1a1a',y=-.17,z=.36,w=.085,d=.03,r=.010):tube([(-w,y+d*.6,z-.035),(-w*.5,y-d*.3,z),(0,y-d*.5,z+.012),(w*.5,y-d*.3,z),(w,y+d*.6,z-.035)],r,K(c,.5),3,False,5)
def hB():
    f=K('#8a5530',.75);B([(0,0,0,.385,.35,.36),(0,-.10,.04,.35,.25,.33),(-.2,-.08,.08,.2,.18,.2),(.2,-.08,.08,.2,.18,.2),*[(k*.27,.30,-.03,.125,.13,.08) for k in S2],(0,.33,.05,.10,.07,.10),(.05,.37,.04,.05,.06,.05,.4,0,-.4)],f,.02,7,1500)
    for k in S2:el(k*.272,.305,.035,.078,.082,.035,K('#e0b081',.8),n=12)
    B([(0,-.12,.27,.20,.145,.15),(0,-.2,.22,.15,.09,.12)],K('#e9c394',.75),.02,5,420);el(0,-.045,.415,.075,.052,.05,K('#24130e',.18),n=14);el(.02,-.025,.452,.02,.012,.01,K('#ffffff',.2),n=6);tube([(0,-.09,.425),(0,-.15,.418)],.008,K('#24130e',.5),1,False,5);smile(z=.40,y=-.165)
    eyes('#7a4a1c',.085,.15,.295,K('#3a2010',.6));brow(K('#4a2a14',.8),.27)
    r=K('#d3262f',.85);ring(.31,.085,(0,-.33,-.02),r,.05,n=26,v=10);ring(.315,.022,(0,-.29,.02),K('#ffd23a',.8),.05,n=26,v=6,sx=1.18,sz=1.18);B([(.19,-.42,-.27,.07,.15,.04,.5,0,.3),(.29,-.45,-.33,.06,.16,.035,.9,0,.6)],r,.02,3,200)
def hL():
    f=K('#fbf6fa',.7);B([(0,0,0,.37,.355,.36),(0,-.09,.05,.33,.22,.31),(-.19,-.08,.1,.17,.15,.17),(.19,-.08,.1,.17,.15,.17),(0,.35,.08,.07,.08,.07),(.05,.38,.10,.05,.07,.04,.5,0,-.5),(-.04,.39,.1,.04,.07,.04,.5,0,.5)],f,.02,7,1300)
    for k in S2:
        B([(k*(.15+.0055*i),.30+.05*i,-.06-.0095*i,.085+.03*math.sin(i*.35),.09,.05) for i in range(12)],f,.02,6,420);B([(k*(.155+.006*i),.42+.045*i,-.004-.0095*i,.045+.02*math.sin(i*.4),.06,.02) for i in range(10)],K('#ff9fc0',.7),.014,4,160)
        el(k*.245,-.10,.275,.065,.04,.03,K('#ffb3cc',.8),n=10)
        for j in(-1,0,1):tube([(k*.13,-.115+.02*j,.36),(k*.38,-.10+.055*j,.31)],.0045,K('#c9bcc8',.6),1,False,4)
    B([(k*.07,-.13,.315,.095,.075,.07) for k in S2],K('#ffffff',.7),.016,4,300);el(0,-.065,.385,.048,.034,.032,K('#ff7fa8',.25),n=12);[bx((.034,.052,.018),(k*.019,-.208,.352),K('#ffffff',.2),(0,0,0),.006) for k in S2]
    eyes('#a4298f',.065,.145,.292,K('#4a2440',.5));goggles('#e8568f','#ffb8d6')
def hP():
    f=K('#2f63ea',.6);B([(0,0,0,.37,.37,.36),(0,-.12,.02,.34,.24,.32),*[(0+.01*j,.36+.05*j+(-.03 if i==0 else 0),z+.0-.045*j,.05-.006*j,.09,.075-.012*j,-.5-.2*j) for i,z in enumerate((.16,.05,-.08)) for j in range(3+(i==1))]],f,.02,5,1500)
    B([(0,-.09,.15,.29,.25,.21),(-.14,.05,.2,.14,.15,.12),(.14,.05,.2,.14,.15,.12)],K('#ffffff',.7),.02,6,500)
    y=K('#ff9d1c',.3);B([(0,-.075,.38+.05*i,.125-.024*i,.062-.010*i,.075) for i in range(4)],y,.016,3,300);B([(0,-.155,.36+.035*i,.095-.02*i,.032,.06) for i in range(3)],K('#e07c10',.35),.016,3,160);[el(k*.04,-.045,.47,.010,.007,.012,K('#7a3c08'),n=6) for k in S2]
    eyes('#1b2a6a',.10,.15,.285,K('#10204a',.5));brow(K('#10307a',.7),.29,t=.03);ring(.33,.075,(0,-.32,0),K('#ffcf2e',.8),0,n=26,v=10)
def hM():
    f=K('#f58a1c',.72);B([(0,0,0,.385,.345,.36),(0,-.09,.04,.35,.23,.32),(-.22,-.09,.06,.18,.15,.18),(.22,-.09,.06,.18,.15,.18),*[(k*(.215+.028*j),.27+.075*j,-.045,.115-.030*j,.085,.06-.008*j,-.1,0,-k*.35) for k in S2 for j in range(4)],*[(k*(.38+.02),-.13,.03,.06,.035,.07,0,0,k*.4) for k in S2]],f,.018,6,1700)
    for k in S2:
        B([(k*(.22+.022*j),.285+.055*j,.005,.068-.018*j,.06,.028,-.1,0,-k*.35) for j in range(4)],K('#ffd0bd',.8),.014,3,150)
        for j in(-1,0,1):tube([(k*.13,-.125+.02*j,.365),(k*.42,-.115+.06*j,.30)],.0045,K('#fff4e4',.6),1,False,4)
    B([*[(k*.082,-.13,.30,.112,.088,.085) for k in S2],(0,-.225,.25,.10,.065,.08)],K('#fff4e4',.75),.018,5,420);el(0,-.062,.393,.046,.032,.032,K('#e8506a',.25),n=12);smile(z=.385,y=-.19,w=.07)
    st=K('#c4540a',.75)
    T=tree(*[o for o in bpy.context.scene.objects if o.type=='MESH' and o.get('own')][:1])
    for x0,z0,w in((0,.02,.17),(0,-.12,.21),(0,-.26,.18)):decal(T,[(x0-w,z0-.0),(x0,z0+.035),(x0+w,z0),(x0,z0-.035)],'y',st,.005,.05)
    for k in S2:
        for y0,w in((.02,.10),(-.07,.085)):decal(T,[(-.10,y0-.012),(-.10+w,y0+.004),(-.10,y0+.026),(-.18,y0+.01)],'x' if k>0 else '-x',st,.005,.04)
    for y0,w in((.14,.2),(.0,.22),(-.13,.18)):decal(T,[(-w,y0),(0,y0+.03),(w,y0),(0,y0-.03)],'-z',st,.005,.05)
    eyes('#1c9a5a',.065,.152,.300,K('#5a2606',.5));goggles('#2456c8','#8fdcff')
def hD():
    f=K('#d8323a',.45);B([(0,0,0,.375,.345,.365),(0,-.10,.10,.32,.21,.30),(0,-.11,.28,.215,.145,.19),(-.10,-.05,.42,.075,.06,.06),(.10,-.05,.42,.075,.06,.06),(-.2,.17,.2,.11,.05,.10),(.2,.17,.2,.11,.05,.10)],f,.02,6,1500)
    h=K('#ffe0a0',.4)
    for k in S2:
        tube([(k*.19,.24,-.08),(k*.32,.38,-.16),(k*.33,.54,-.25),(k*.27,.70,-.30)],lambda u:.075*(1-u)+.010,h,5,False,10);el(k*.066,-.02,.468,.022,.018,.012,K('#4a0a10',.5),n=8);B([(k*.37,.03,-.04,.03,.10,.09),(k*.43,.08,-.10,.02,.09,.08,0,0,-k*.4),(k*.48,.14,-.16,.012,.07,.06,0,0,-k*.6)],K('#ff8a2e',.5),.016,3,180);bx((.035,.06,.02),(k*.10,-.215,.415),K('#ffffff',.2),(0,0,k*.1),.008)
    for i,(y,z) in enumerate(((.36,.10),(.40,-.04),(.37,-.18),(.27,-.30),(.13,-.38))):B([(0,y+.05*j,z-.035*j,.035-.007*j,.05,.065-.016*j,-.4-.35*i) for j in range(3)],K('#ffb02e',.45),.016,2,110)
    B([(0,-.245,.18,.17,.07,.17)],K('#ffc65a',.6),.02,2,160);smile('#5a0a10',-.165,.462,.13,.05,.010);eyes('#e08a00',.10,.145,.285,K('#6a0a14',.5));brow(K('#8a1018',.5),.265,t=.045)
def hZ():
    f=K('#8a4be8',.22,.25);sv=K('#d9dee8',.18,.9);g=K('#5ff5e0',.3,0,1);loft([[-.36,.20,.20,-.20,.20],[-.31,.33,.33,-.29,.30],[-.15,.415,.40,-.34,.345],[.08,.425,.41,-.35,.35],[.24,.38,.37,-.31,.31],[.33,.31,.30,-.25,.25]],f,3.4,28,3)
    loft([[.26,.345,.345,-.215,.235],[.335,.335,.335,-.205,.225],[.375,.295,.295,-.17,.19]],K('#0b1026',.08,.2),4,28,3);ring(.37,.020,(0,.01,.285),sv,math.pi/2,n=30,v=6,sz=.66)
    for k in S2:
        lat([(0,-.05),(.13,-.05),(.14,0),(.12,.055),(.05,.07),(0,.07)],f,(k*.435,0,0),(k,0,0),20);lat([(.06,.066),(.095,.075),(.12,.06)],sv,(k*.435,0,0),(k,0,0),20);el(k*.505,0,0,.018,.055,.055,g,n=10);el(k*.128,.045,.378,.058,.092,.020,g,n=16);el(k*.128+.018,.075,.396,.016,.022,.006,K('#ffffff',.2,0,1),n=6);bolt((k*.33,.27,.12),(k*.6,.8,.2),.022,sv)
    tube([(-.10,-.085,.386),(-.05,-.118,.390),(.05,-.118,.390),(.10,-.085,.386)],.011,g,4,False,6);tube([(0,.33,-.05),(0,.42,-.05),(.0,.55,-.09)],.017,sv,3,False,6);el(0,.59,-.10,.062,.062,.062,g,n=12);[ring(.05,.010,(0,.37+.04*i,-.05),sv,n=12,v=5) for i in range(3)]
def body(suit,tr,skin,extra,glove='#ffffff'):
    s=K(suit,.55);t=K(tr,.5);g=K(glove,.6)
    B([(0,.86,-.20,.285,.30,.225),(0,1.02,-.19,.27,.16,.19),(0,.68,-.18,.27,.17,.22),*[p for k in S2 for p in caps((k*.24,1.05,-.19),(k*.355,.86,.03),.105,.09)],*[p for k in S2 for p in caps((k*.355,.86,.03),(k*.225,.89,.27),.088,.072)],*[p for k in S2 for p in caps((k*.13,.60,-.1),(k*.16,.58,.22),.115,.10)]],s,.022,5,2000)
    B([(0,1.19,-.17,.135,.10,.125)],K(skin,.7),.02,2,120)
    for k in S2:
        ring(.082,.024,(k*.215,.892,.285),t,math.pi/2,k*.35,14,7);B([(k*.185,.925,.345,.075,.066,.06),*[(k*(.15+.022*i),.975-.028*i,.375+.012*i,.034,.03,.05) for i in range(4)],*[(k*(.148+.022*i),.94-.028*i,.415+.006*i,.030,.03,.028) for i in range(4)],(k*.125,.90,.35,.03,.05,.03,0,0,k*.5)],g,.015,3,420)
        tube([(k*.13,1.155,-.06),(k*.25,1.11,-.13),(k*.335,.99,-.08),(k*.405,.87,.02)],.014,t,4,False,5)
    ring(.165,.042,(0,1.165,-.17),t,.12,n=20,v=8)
    T=tree(*[o for o in bpy.context.scene.objects if o.type=='MESH' and o.get('own')][:1]);seam(T,[(0,1.1),(0,.72)],'z',.010,STEEL);decal(T,[(-.24,.76),(.24,.76),(.24,.70),(-.24,.70)],'z',DK,.006,.05);decal(T,[(-.05,.765),(.05,.765),(.05,.695),(-.05,.695)],'z',GOLD,.012,.05)
    decal(T,[(-.13,1.02),(.13,1.02),(.13,.84),(-.13,.84)],'-z',W,.006,.05,.04)
    extra()
def xB():B([(0,.60,-.45,.10,.10,.09)],K('#8a5530',.75),.02,3,120)
def xL():B([(0,.64,-.50,.13,.13,.12),(.05,.70,-.55,.07,.07,.07),(-.05,.60,-.57,.07,.07,.07)],K('#ffffff',.85),.02,3,260)
def xP():
    for x in(-.13,0,.13):B([(x*(1+.35*j),.62+.09*j,-.46-.07*j,.055,.09,.03,-.6,0,-x*2) for j in range(4)],K('#2f63ea',.6),.018,3,150)
def xM():
    o=K('#f58a1c',.72);P=[(0,.62,-.42),(.10,.60,-.70),(.30,.78,-.86),(.37,1.05,-.84),(.31,1.27,-.74)]
    tube(P,lambda u:.062+.022*math.sin(u*3),o,6,False,12);B([(.305,1.285,-.735,.082,.10,.082),(.285,1.37,-.70,.055,.09,.055,0,0,.3)],K('#fff4e4',.75),.018,3,200)
    for p in((.10,.60,-.70),(.305,.79,-.86),(.37,1.03,-.845)):ring(.080,.018,p,K('#c4540a',.75),.9 if p[1]<.7 else .25,0 if p[1]<.9 else .2,12,5)
def xD():
    tube([(0,.62,-.42),(-.12,.56,-.75),(-.34,.74,-.92),(-.45,1.02,-.86)],lambda u:.105*(1-u)+.03,K('#d8323a',.45),6,False,12);extr2=B([(-.47,1.08,-.85,.10,.07,.03,0,0,.4),(-.485,1.16,-.84,.05,.09,.025,0,0,.2)],K('#ffb02e',.45),.018,2,150)
    for i in range(4):B([(-.09-.085*i,.70+.055*i+.0,-.72-.055*i,.022,.06,.045)],K('#ffb02e',.45),.018,1,70)
    for k in S2:
        a=(k*.14,.98,-.38);t=[(k*.62,1.28,-.62),(k*.60,1.00,-.66),(k*.46,.80,-.60),(k*.22,.74,-.42)]
        for q in t[:3]:tube([a,(a[0]*.45+q[0]*.55,a[1]*.45+q[1]*.55+.05,a[2]*.45+q[2]*.55),q],lambda u:.034*(1-u)+.008,K('#d8323a',.45),3,False,6)
        vs=[a]+[v for i in range(3) for v in(t[i],tuple((t[i][c]+t[i+1][c])/2*.86+a[c]*.14 for c in range(3)))]+[t[3]];put(vs,[(0,i,i+1) for i in range(1,7)],K('#ff8a2e',.5))
def xZ():
    sv=K('#d9dee8',.18,.9);loft([[-.62,.17,.15,.72,1.10],[-.50,.21,.19,.68,1.14],[-.40,.20,.18,.70,1.12]],sv,4,20,2);[lat([(.0,-.02),(.06,-.02),(.075,.10),(.055,.10),(.05,0)],DK,(k*.09,.66,-.53),(0,-1,0),14) for k in S2];[el(k*.09,.60,-.53,.05,.03,.05,K('#5ff5e0',.3,0,1),n=10) for k in S2]
DRV=dict(bruno=(hB,lambda:body('#1f7a4a','#ffd23a','#8a5530',xB)),lila=(hL,lambda:body('#e8568f','#ffffff','#fbf6fa',xL)),piko=(hP,lambda:body('#ffcf2e','#2348d8','#2f63ea',xP)),mino=(hM,lambda:body('#2456c8','#ff4a3a','#f58a1c',xM)),drago=(hD,lambda:body('#2c2c3a','#ff8a2e','#d8323a',xD,'#ffb02e')),zip=(hZ,lambda:body('#38cdb0','#8a3fd0','#d9dee8',xZ,'#e8ecf4')))
# ---------------------------------------------------------------- public
def fan(p):
    skin=K(['#f0c09a','#b87a4e','#6e4426'][p],.7);hair=K(['#3a2214','#1c1614','#14100e'][p],.8);pt=K(['#2c3c66','#3a3a44','#c8b48a'][p],.8)
    B([(0,1.02,0,.215,.27,.15),(0,.86,0,.20,.14,.15),*[(k*.2,1.2,0,.09,.09,.09) for k in S2]],TINT,.05,3,70)
    for k in S2:
        tube([(k*.10,.80,0),(k*.115,.42,.02),(k*.12,.10,0)],lambda u:.105-.025*u,pt,1,False,5);el(k*.12,.055,.05,.075,.06,.14,W,n=5)
    arm={0:[[(.21,1.2,0),(.36,1.42,.05),(.33,1.70,.06)],[(-.21,1.2,0),(-.36,1.42,.05),(-.33,1.70,.06)]],1:[[(.21,1.2,0),(.36,1.40,.06),(.40,1.68,.08)],[(-.21,1.2,0),(-.33,1.02,.06),(-.22,.92,.22)]],2:[[(.21,1.2,0),(.30,1.05,.16),(.05,1.20,.32)],[(-.21,1.2,0),(-.30,1.05,.16),(-.05,1.20,.32)]]}[p]
    for a in arm:tube(a[:2],.07,TINT,1,False,5);tube(a[1:],lambda u:.052,skin,1,False,5);el(*a[2],.07,.075,.065,skin,n=5)
    el(0,1.52,0,.205,.215,.195,skin,n=9);el(0,1.50,.20,.03,.03,.03,skin,n=4)
    for k in S2:el(k*.078,1.545,.172,.026,.042,.018,BLK,n=4)
    el(0,1.435,.172,.06,.032 if p<2 else .02,.02,K('#8a1c24',.5),n=5)
    if p==0:
        el(0,1.655,-.02,.222,.13,.215,TINT,n=8);loft([[.12,.17,.17,1.645,1.675],[.35,.12,.12,1.635,1.66]],TINT,4,10,1)
    elif p==1:
        B([(0,1.60,-.04,.225,.17,.205),(0,1.50,-.12,.2,.2,.12),(.0,1.76,-.10,.09,.09,.09)],hair,.035,2,60);cylg(.014,1.0,.42,1.98,.1,W,n=5);put([(.42,2.46,.1),(.42,2.06,.1),(.72,2.10,.02),(1.0,2.04,.12),(1.0,2.42,.12),(.72,2.50,.02)],[(0,1,2,5),(5,2,3,4)],TINT)
    else:
        B([(0,1.63,-.03,.235,.17,.225),(0,1.52,-.13,.21,.2,.13)],hair,.035,1,60);tube([(-.215,1.5,0),(-.20,1.70,0),(0,1.78,0),(.20,1.70,0),(.215,1.5,0)],.018,TINT,1,False,5)
# ---------------------------------------------------------------- circuit
def truss(a,b,w,m,d,r=.075,n=8):
    a,b=Vector(a),Vector(b);ax=(b-a).normalized();u=Vector((0,0,1));v=ax.cross(u);c=[a+(u*i+v*j)*w/2 for i,j in((-1,-1),(1,-1),(1,1),(-1,1))];L_=(b-a)
    for p in c:tube([tuple(p),tuple(p+L_)],r,m,1,False,8)
    for i in range(n):
        for q in range(4):p=c[q]+L_*(i/n);e=c[(q+1)%4]+L_*((i+1)/n);tube([tuple(p),tuple(e)],r*.5,d,1,False,5)
def arch():
    for k in S2:
        truss((k*10.4,-1.5,0),(k*10.4,8.5,0),.95,TINT,STEEL,.095,9);loft([[-.95,1.0,.8,-2,.9],[.95,1.0,.8,-2,.9]],K('#e9ebf2',.7),7,24,1,k*10.4);bx((1.7,.14,1.7),(k*10.4,.95,0),TINT,bev=.04)
        for y in(5.0,7.45):bx((1.25,.22,1.25),(k*10.4,y,0),K('#1b2440',.4),bev=.05)
        lat([(0,0),(.42,0),(.46,.12),(.30,.35),(.12,.5),(0,1.0)],TINT,(k*10.4,8.5,0),(0,1,0),20);el(k*10.4,9.55,0,.16,.16,.16,GOLD,n=12)
    truss((-9.9,7.95,0),(9.9,7.95,0),.7,TINT,STEEL,.07,18)
    for y in(5.02,7.38):tube([(-10,y,0),(10,y,0)],.13,K('#1b2440',.35),1,False,10)
    bx((20.2,2.3,.80),(0,6.2,0),K('#1b2440',.5),bev=.06)
    h=K('#1b2030',.35,.2);loft([[-.42,3.55,3.55,3.0,5.1],[-.36,3.65,3.65,2.92,5.18],[.30,3.65,3.65,2.92,5.18],[.36,3.55,3.55,3.0,5.1]],h,9,40,1)
    for i in(-1,0,1):
        lat([(.80,0),(.98,.0),(.98,.10),(.86,.14),(.80,.08)],STEEL,(i*2.3,4.05,-.42),(0,0,-1),28);P=[(math.cos(t)*.93,math.sin(t)*.93) for t in[math.radians(a) for a in range(-15,196,15)]];n=len(P);vs=[(i*2.3+x*q,4.05+y*q,z) for z,q in((-.5,1),(-1.15,1.03)) for x,y in P]+[(i*2.3+x*q,4.05+y*q,z) for z,q in((-1.15,.99),(-.5,.96)) for x,y in P];put(vs,[(r*n+j,r*n+j+1,(r+1)*n+j+1,(r+1)*n+j) for r in range(3) for j in range(n-1)],K('#0e111a',.5))
    for k in S2:
        for x in(3.2,6.2):tube([(k*x,5.0,0),(k*x*.95,4.9 if x>4 else 5.1,0)],.05,STEEL,1,False,6)
def stand():
    # module de 20,6 m : x vers l'extérieur, z le long de la piste ; marche 0 = y 0
    c=K('#dfe3ec',.75);L_=20.6
    for q in range(4):
        x=q*1.5;y=q*.85;bx((1.5,.22,L_),(x,y-.11,0),c,bev=.03);bx((.10,.85+.2,L_),(x-.72,y-.5,0),K('#aab2c4',.7),bev=0);loft([[-L_/2+.2,.24,.24,y+.34,y+.46],[L_/2-.2,.24,.24,y+.34,y+.46]],TINT,4,8,1,x+.42)
        for i in range(8):bx((.12,.36,.08),(x+.42,y+.17,-L_/2+1.2+i*2.6),STEEL,bev=0)
    bx((6.3,3,.3),(2.3,-1.6,-L_/2+.15),c,bev=.03);bx((6.3,3,.3),(2.3,-1.6,L_/2-.15),c,bev=.03);bx((.3,2.2,L_),(-.85,-1.0,0),W,bev=.05)
    for i in range(10):bx((.05,.9,1.7),(-1.02,-.55,-L_/2+1.1+i*2.05),TINT if i%2 else W,bev=.02)
    for y in(.35,.85):tube([(-.9,y,-L_/2+.1),(-.9,y,L_/2-.1)],.035,STEEL,1,False,6)
    for i in range(6):z=-L_/2+.2+i*(L_-.4)/5;tube([(-.9,-.1,z),(-.9,.86,z)],.035,STEEL,1,False,6)
    for z in(-9.6,-3.2,3.2,9.6):
        tube([(5.6,-3,z),(5.6,5.9,z)],.14,STEEL,1,False,10);tube([(5.6,3.6,z),(4.2,5.3,z),(1.2,6.0,z)],.075,STEEL,3,False,6);tube([(5.6,5.7,z),(-1.4,6.65,z)],.09,STEEL,1,False,6)
    # toile tendue
    n=16;vs=[];fs=[];N_=10
    for i in range(n+1):
        for j in range(N_+1):t=i/n*3;s_=abs(math.sin(t*math.pi))**.8;x=-1.5+7.6*j/N_;vs.append((x,6.75-.14*(x+1.5)-.38*s_*math.sin(j/N_*math.pi*.9+.15),-L_/2+L_*i/n))
    m=len(vs);vs+=[(x,y-.07,z) for x,y,z in vs]
    for i in range(n):
        for j in range(N_):a=i*(N_+1)+j;fs+=[(a,a+1,a+N_+2,a+N_+1),(m+a,m+a+N_+1,m+a+N_+2,m+a+1)]
    put(vs,fs,TINT)
    for i in range(20):
        z=-L_/2+(i+.5)*L_/20;put([(-1.5,6.72,z-.5),(-1.5,6.72,z+.5),(-1.56,6.22,z+.25),(-1.56,6.12,z),(-1.56,6.22,z-.25)],[(0,1,2,3,4)],W if i%2 else TINT,False)
def balloon():
    n=16;v=9;pr=[];N_=22
    for i in range(N_+1):u=i/N_;q=u*2.62-1.05;pr.append((max(.02,(5.5*math.cos(max(0,q)) if q>0 else 5.5*(1-.80*(q/-1.05)**1.9)) if u<1 else .02),6.2*math.sin(max(0,q))**1 *.93 if q>0 else 6.9*q/1.05))
    for g in range(n):
        vs=[];fs=[]
        for r,y in pr:
            for j in range(4):t=(g+j/3)/n*2*math.pi;b=1+.055*math.sin(j/3*math.pi);vs.append((r*b*math.cos(t),y,r*b*math.sin(t)))
        for i in range(N_):
            for j in range(3):a=i*4+j;fs.append((a,a+4,a+5,a+1))
        put(vs,fs,TINT if g%2 else W)
    ring(1.05,.10,(0,-6.9,0),DK,n=20);R=1.05
    for i in range(4):t=i*math.pi/2+.785;c,s=math.cos(t),math.sin(t);tube([(1.02*c,-6.9,1.02*s),(.95*c,-8.75,.95*s)],.03,DK,1,False,5)
    b=K('#a8702f',.85);loft([[-.85,.80,.92,-10.1,-8.8],[-.75,.88,1.0,-10.2,-8.75],[.75,.88,1.0,-10.2,-8.75],[.85,.80,.92,-10.1,-8.8]],b,6,24,1)
    for i in range(5):loft([[-.93,.83+.02*i,.83+.02*i,-10.0+.25*i,-9.93+.25*i],[.93,.83+.02*i,.83+.02*i,-10.0+.25*i,-9.93+.25*i]],K('#7a4c1c',.9),8,20,1)
    tube([(-.95,-8.72,-.85),(.95,-8.72,-.85),(.95,-8.72,.85),(-.95,-8.72,.85)],.09,K('#5a2f14',.6),1,True,8);cylg(.22,.35,0,-8.05,0,STEEL,n=12);el(0,-7.6,0,.16,.38,.16,K('#ffb040',.4,0,1),n=10)
    for i in range(4):t=i*math.pi/2;el(1.02*math.cos(t),-9.5,.95*math.sin(t),.14,.24,.14,K('#d8c49a',.9),n=8)
def gate():
    n=14
    for i in range(n):
        vs=[];fs=[];U=7;V_=16
        for a in range(U+1):
            t=(i+a/U)/n*math.pi;b=.93+.12*math.sin(a/U*math.pi)**.55
            for j in range(V_):p=j/V_*2*math.pi;r=9.3+1.08*b*math.cos(p);vs.append((r*math.cos(t),r*math.sin(t),1.08*b*math.sin(p)))
        for a in range(U):
            for j in range(V_):fs.append((a*V_+j,a*V_+(j+1)%V_,(a+1)*V_+(j+1)%V_,(a+1)*V_+j))
        put(vs,fs,W if i%2 else TINT)
    for k in S2:
        lat([(0,-1.4),(1.75,-1.4),(1.85,-.5),(1.6,.12),(1.2,.25),(0,.25)],K('#1b2440',.45),(k*9.3,0,0),(0,1,0),24);lat([(1.24,.2),(1.36,.3),(1.24,.42)],GOLD,(k*9.3,0,0),(0,1,0),24)
        for z in S2:tube([(k*8.6,5.6,z*.6),(k*11.2,-1,z*4.2)],.03,W,1,False,5);cylg(.35,.6,k*11.2,-.8,z*4.2,DK,n=10)
    # étoiles en relief
    for i in range(7):
        t=(i+.5)*math.pi/7
        for z in S2:
            q=[(9.3+(.55 if j%2==0 else .24)*math.cos(j*math.pi/5+t),0) for j in range(10)];cx,cy=9.3*math.cos(t),9.3*math.sin(t);pts=[(cx+(.55 if j%2==0 else .24)*math.cos(j*math.pi/5+t),cy+(.55 if j%2==0 else .24)*math.sin(j*math.pi/5+t),z*1.06) for j in range(10)]+[(cx,cy,z*1.22)];put(pts,[(j,(j+1)%10,10) for j in range(10)],GOLD,False)
def sign(s):
    for k in S2:cylg(.07,2.6,k*1.05,-.7,-.09,STEEL,n=8)
    loft([[-.06,1.42,1.42,-.75,.75],[.03,1.42,1.42,-.75,.75]],W,9,28,1);loft([[-.02,1.33,1.33,-.66,.66],[.055,1.33,1.33,-.66,.66]],TINT,9,28,1)
    for x in(-.85,0,.85):vs=[(x+s*a,b,z) for z in(.05,.11) for a,b in((-.30,.46),(-.02,.46),(.36,0),(-.02,-.46),(-.30,-.46),(.06,0))];put(vs,[(0,1,2,5),(5,2,3,4),(6,11,8,7),(11,10,9,8)]+[(j,(j+1)%6,6+(j+1)%6,6+j) for j in range(6)],W,False)
def tyres():
    r=K('#17171b',.85)
    for i,x in enumerate((-1.45,-.48,.48,1.45)):
        for j in range(3):
            m=W if(i+j)%2==0 else TINT;c=(x+.02*math.sin(i*5+j),.17+.31*j,.03*math.cos(i*3+j*2));lat([(.26,-.13),(.40,-.15),(.48,-.05),(.48,.05),(.40,.15),(.26,.13)],m if j!=1 else r,c,(0,1,0),11)
def mark():lat([(0,-.9),(.055,-.9),(.055,-.1)],TINT,(0,0,0),(0,1,0),8);lat([(.055,-.1),(.055,.3)],W,(0,0,0),(0,1,0),8);lat([(.055,.3),(.055,.72)],TINT,(0,0,0),(0,1,0),8);lat([(.055,.72),(.075,.75),(.075,.88),(.04,.94),(0,.95)],W,(0,0,0),(0,1,0),8)
def rock(sd):
    from mathutils import noise as N_;o=el(0,.12,0,1,.72,.85,None,n=40);R_=random.Random(sd);pl=[(Vector((R_.uniform(-1,1),R_.uniform(-.2,1),R_.uniform(-1,1))).normalized(),R_.uniform(.55,.85)) for _ in range(11)]
    for v in o.data.vertices:
        p=v.co.copy()
        for n,d in pl:
            q=G(n.x,n.y,n.z);e=p.dot(q)-d*(.8+.2*abs(q.x))
            if e>0:p-=q*e*.92
        s=Vector((sd*7.3,0,0));p*=1+.16*N_.fractal(p*1.8+s,.9,2,5);p+=p.normalized()*.05*N_.noise(p*7+s);v.co=p
    q=o.modifiers.new('d','DECIMATE');q.ratio=.36;o['own']=1;fin(o,M(TINT))
# ---------------------------------------------------------------- décors par circuit
def plank(x0,x1,y,z,m,h=.3,d=.16):bx((abs(x1-x0),h,d),((x0+x1)/2,y,z),m,bev=.03)
def snowroof(w,l,y,h,t=.32):
    # pan double avec neige épaisse et bord arrondi
    for k in S2:
        a=math.atan2(h,w);n=6;vs=[];
        q=Euler((0,0,-k*a)).to_matrix();c=Vector((k*w/2,y+h/2,0));L_=math.hypot(w,h)+.5
        bx((L_,.14,l),tuple(c+Vector((k*.12,-.05,0))),WOOD2,(0,0,-k*a),.03);loft([[-l/2-.05,L_/2-.1,L_/2-.25,.0,t*.7],[-l/2+.3,L_/2+.02,L_/2-.08,-.02,t],[l/2-.3,L_/2+.02,L_/2-.08,-.02,t],[l/2+.05,L_/2-.1,L_/2-.25,0,t*.7]],SNOW,4,20,2)
        o=bpy.context.scene.objects[-1] if False else D.objects[-1];ob=[x for x in bpy.context.scene.objects][-1];ob.rotation_euler=(0,k*a,0);ob.location=G(*(c+Vector((k*.12,.05,0))))
def chalet():
    st=K('#8d8a90',.9);lg=K('#8f5a2e',.8);w=3;l=3.6
    loft([[-l,w+.1,w+.05,-1.5,.7],[l,w+.1,w+.05,-1.5,.7]],st,12,20,1)
    for i in range(8):
        y=.9+i*.34
        for k in S2:tube([(k*w,y,-l-.35),(k*w,y,l+.35)],.185,lg,1,False,8);tube([(-w-.35,y+.17,k*l),(w+.35,y+.17,k*l)],.185,lg,1,False,8)
    for i in range(6):
        y=3.6+i*.34;x=w*(1-(i+.3)/6)
        for k in S2:tube([(-x,y,k*l),(x,y,k*l)],.18,lg,1,False,8)
    snowroof(3.8,9,3.35,2.55,.42);tube([(0,6.15,-4.4),(0,6.22,0),(0,6.15,4.4)],.26,SNOW,2,False,10)
    g=K('#ffc860',.4,0,1)
    for k in S2:
        for x in(-1.7,1.7):bx((1.0,1.05,.14),(x,2.2,k*(l+.16)),g,bev=.02);bx((1.25,.12,.24),(x,2.78,k*(l+.2)),W,bev=.02);bx((1.35,.14,.34),(x,1.62,k*(l+.22)),W,bev=.03);bx((.08,1.05,.2),(x,2.2,k*(l+.18)),W,bev=.01);bx((1.0,.08,.2),(x,2.2,k*(l+.18)),W,bev=.01);[bx((.42,1.15,.1),(x+q*.86,2.2,k*(l+.22)),K('#c0342c',.6),bev=.03) for q in S2]
        for z in(-1.6,1.6):bx((.14,1.0,1.0),(k*(w+.16),2.2,z),g,bev=.02);bx((.2,1.0,.08),(k*(w+.18),2.2,z),W,bev=.01);bx((.3,.14,1.3),(k*(w+.2),1.62,z),SNOW,bev=.05)
    for k in S2:bx((1.05,2.0,.16),(0,1.75,k*(l+.17)),K('#5a3216',.7),bev=.04);el(.32,1.7,k*(l+.28),.06,.06,.06,GOLD,n=8);bx((1.7,.2,1.1),(0,.62,k*(l+.6)),st,bev=.05)
    bx((.95,2.4,.95),(1.7,5.7,-1.2),st,bev=.06);bx((1.15,.2,1.15),(1.7,6.85,-1.2),DK,bev=.04);el(1.7,7.0,-1.2,.62,.2,.62,SNOW,n=12)
    for z in S2:
        for i in range(9):x=-3.6+.9*i;y=3.42+2.55*(1-abs(x)/3.8);lat([(0,-.28-.12*(i%3)),(.05,-.05),(.06,.04)],K('#cfe6f7',.08),(x,y-.02,z*4.42),(0,1,0),6)
def pad():
    # plaque turbo : x -1,7..1,7 ; z 0..7 (sens de la course) ; posée sur la route
    n=14;dk=K('#10131f',.22,.55);fr=K('#c9d0dc',.22,.95);gn=K('#3a4152',.35,.9)
    for i in range(n):
        for k in S2:put([(k*x,y,z) for z in(i*.5+.0,(i+1)*.5) for x,y in((0,.05),(1.42,.05))],[(0,1,3,2)],dk,False)
    for i in range(27):put([(x,.054,.14+i*.255+d) for d in(0,.03) for x in(-1.4,0,1.4)],[(0,1,4,3),(1,2,5,4)],gn,False)
    for k in S2:
        Z=[i*.5 for i in range(15)];pr=[(1.40,.0),(1.40,.13),(1.46,.17),(1.52,.17),(1.52,.0)];vs=[(k*x,y,z) for z in Z for x,y in pr];put(vs,[(i*5+j,i*5+j+1,i*5+j+6,i*5+j+5) for i in range(14) for j in range(4)],fr,False)
        pr=[(1.60,.0),(1.60,.17),(1.67,.17),(1.86,.0)];vs=[(k*x,y,z) for z in Z for x,y in pr];put(vs,[(i*4+j,i*4+j+1,i*4+j+5,i*4+j+4) for i in range(14) for j in range(3)],fr,False)
        tube([(k*1.56,.155,z) for z in Z],.062,K('#ff9a14',.3,0,1),1,False,8)
        for i in range(7):bolt((k*1.72,.135,.5+i),(k*.67,.74,0),.055,gn)
    for z0,z1,h in((-.42,.02,1),(7.42,6.98,1)):
        xs=[-1.86+3.72*i/12 for i in range(13)];vs=[(x,y,z) for x in xs for y,z in((.0,z0),(.15,z1),(.15,z1+(.14 if z1<1 else -.14)),(.05,z1+(.16 if z1<1 else -.16)))];put(vs,[(i*4+j,i*4+j+1,i*4+j+5,i*4+j+4) for i in range(12) for j in range(3)],fr,False)
        for i in range(7):x=-1.5+i*.5;w=.15;put([(x-w,.02+.128*.18,z0+(z1-z0)*.18),(x+w-.1,.02+.128*.18,z0+(z1-z0)*.18),(x+w,.02+.128*.88,z0+(z1-z0)*.88),(x-w+.1,.02+.128*.88,z0+(z1-z0)*.88)],[(0,1,2,3)],K('#ffb01e',.4),False)
    # flèches en relief
    C=['#ff5a0a','#ff7a10','#ff9a18','#ffba28','#ffdc48']
    for i,c in enumerate(C):
        z=.45+i*1.27
        def chev(z,w,t,y0,y1,b,m):
            out=[(-w,0),(0,.82),(w,0),(w,t),(0,.82+t),(-w,t)];cx=[(x*(1-b/w) if x else 0,zz+(b*1.1 if q<3 else -b*1.1)) for q,(x,zz) in enumerate(out)]
            vs=[(x,y0,z+a) for x,a in out]+[(x,y1,z+a) for x,a in cx];put(vs,[(q,(q+1)%6,6+(q+1)%6,6+q) for q in range(6)]+[(6,7,10,11),(7,8,9,10)],m,False)
        chev(z-.05,1.27,.62,.05,.085,.05,fr);chev(z,1.17,.52,.08,.135,.07,K(c,.3,0,1))
def glider():
    # parapente : voile à caissons gonflés, x envergure, z avant, y haut ; pilote vers y 1.6
    N=15;U=4;V_=12;span=2.35;st=K('#f4f4f8',.55);dk=K('#1b2440',.5)
    def P(s,c,up):
        # s -1..1 envergure ; c 0..1 corde (0 = bord d'attaque)
        a=s*1.02;ch=1.55*(1-.42*abs(s)**2.4);x=span*math.sin(a)/math.sin(1.02);y=3.55-1.42*(1-math.cos(a))/(1-math.cos(1.02))
        th=.30*ch*(2.6*math.sqrt(max(c,0))*(1-c)**1.15)*(1 if up else -.30)*(1-.35*abs(s)**3)
        nx,ny=math.sin(a)*.75,math.cos(a);z=.62-ch*c-.32*abs(s)**2;return Vector((x+nx*th,y+ny*th+.10*(1-c),z))
    for i in range(N):
        s0=-1+2*i/N;s1=-1+2*(i+1)/N;m=K(['#00c2d8','#0aa0e8','#2f6bff','#5a48f5','#8a3cf0','#b833e0','#e02fc0','#ff3f9a','#ff4d6a','#ff6a3a','#ff8c1e','#ffae12','#ffd01c','#c8dc28','#5fd048'][i],.4)
        for up in(1,0):
            vs=[]
            for j in range(V_+1):
                c=(j/V_)**1.6
                for u in range(U+1):
                    f=u/U;p=P(s0+(s1-s0)*f,c,up);b=math.sin(f*math.pi)*.075*math.sin(min(1,c*3+.35)*math.pi*.5)*(1-c*.55);a=(s0+(s1-s0)*f)*1.02;k=1 if up else -.55;vs.append((p.x+math.sin(a)*b*k,p.y+math.cos(a)*b*k,p.z))
            put(vs,[(j*(U+1)+u,j*(U+1)+u+1,(j+1)*(U+1)+u+1,(j+1)*(U+1)+u) for j in range(V_) for u in range(U)],m)
        # bouches d'entrée d'air
        a,b=P(s0+.012,.035,1),P(s1-.012,.035,1);c,d=P(s1-.012,.05,0),P(s0+.012,.05,0);f=Vector((0,0,.035));put([tuple(q+f) for q in(a,b,c,d)],[(0,1,2,3)],K('#0b0f1c',.9),False)
    # bouts d'aile et liseré
    for k in S2:
        q=[P(k,(j/8)**1.5,1) for j in range(9)]+[P(k,(j/8)**1.5,0) for j in range(8,-1,-1)];o=Vector((k*.03,-.02,0));put([tuple(x+o) for x in q],[tuple(range(18))],dk);tube([tuple(P(k,(j/8)**1.5,1)) for j in range(9)],.022,GOLD,1,False,6)
    tube([tuple(P(-1+2*i/30,1,1)+Vector((0,.01,0))) for i in range(31)],.018,GOLD,1,False,5)
    tube([tuple(P(-1+2*i/30,.0,1)+Vector((0,.015,.02))) for i in range(31)],.026,GOLD,1,False,6)
    # étoile sur la voile
    pts=[]
    for j in range(10):r=.34 if j%2==0 else .15;t=j*math.pi/5+math.pi/2;s=r*math.cos(t)/span;c=.50-r*math.sin(t)/1.55;p=P(s,c,1);pts.append((p.x,p.y+.068,p.z))
    p=P(0,.50,1);pts.append((p.x,p.y+.088,p.z));put(pts,[(j,(j+1)%10,10) for j in range(10)],GOLD,False)
    pts=[]
    for j in range(10):r=.40 if j%2==0 else .17;t=j*math.pi/5+math.pi/2;s=r*math.cos(t)/span;c=.52-r*math.sin(t)/1.55;p=P(s,c,0);pts.append((p.x,p.y-.075,p.z))
    p=P(0,.52,0);pts.append((p.x,p.y-.095,p.z));put(pts,[(j,(j+1)%10,10) for j in range(10)],GOLD,False)
    # suspentes
    for k in S2:
        h=Vector((k*.44,1.42,-.12));el(*h,.05,.05,.05,STEEL,n=8);tube([(k*.40,.55,-.35),tuple(h)],.028,STEEL,1,False,6)
        for s in(.14,.40,.66,.92):
            for c in(.12,.72):tube([tuple(h),tuple(P(k*s,c,0))],.0085,st,1,False,4)
def poignees():
    for k in S2:h=Vector((k*.44,1.42,-.12));el(*h,.05,.05,.05,STEEL,n=8);tube([(k*.40,.55,-.35),tuple(h)],.028,STEEL,1,False,6)
def fil(k,p,c=None):tube([(k*.44,1.42,-.12),tuple(p)],.0095,c or K('#f4f4f8',.55),1,False,4)
def v_rond():
    n=12;R_=2.0;pr=[(0,1.30),(.35,1.27),(.80,1.13),(1.22,.88),(1.58,.52),(1.82,.12),(1.90,-.12)]
    for g in range(n):
        for lay in(0,1):
            vs=[];fs=[]
            for r,y in pr:
                for j in range(5):t=(g+j/4)/n*6.28318;b=1+(.07*math.sin(j/4*math.pi) if r>.3 else 0);d=.0 if not lay else -.03;sc=.10*(1-math.sin(j/4*math.pi)) if y<0 else 0;vs.append(((r*b+d)*math.cos(t),2.75+y+sc+d+.05*math.sin(j/4*math.pi)*(r>.3),(r*b+d)*math.sin(t)*.92-.15))
            for i in range(len(pr)-1):
                for j in range(4):a=i*5+j;fs.append((a,a+5,a+6,a+1))
            put(vs,fs,K(['#ff3348','#ff8a1e','#ffd21e','#38c850','#1e9bff','#8a3cf0'][g%6],.4))
        t=g/n*6.28318;p=(1.88*math.cos(t),2.75-.02,1.88*math.sin(t)*.92-.15);fil(1 if p[0]>0.01 else -1,p)
    ring(.24,.035,(0,4.03,-.15),GOLD,n=16,v=6);el(0,4.08,-.15,.14,.07,.14,DK,n=10);poignees()
def toile(P,m,nu=8,nv=6,b=0,th=.02):
    """surface bilinéaire bombée entre 4 coins"""
    P=[Vector(p) for p in P];vs=[]
    for lay in(0,1):
        for i in range(nu+1):
            for j in range(nv+1):u,v=i/nu,j/nv;p=P[0]*(1-u)*(1-v)+P[1]*u*(1-v)+P[2]*u*v+P[3]*(1-u)*v;p.y+=b*4*u*(1-u)*(v*.6+.4)-lay*th;vs.append(tuple(p))
    n=(nu+1)*(nv+1);fs=[]
    for i in range(nu):
        for j in range(nv):a=i*(nv+1)+j;fs+=[(a,a+1,a+nv+2,a+nv+1),(n+a,n+a+nv+1,n+a+nv+2,n+a+1)]
    put(vs,fs,m)
def v_delta():
    N=Vector((0,2.95,1.35));T_=Vector((0,2.90,-1.15))
    for k in S2:
        tip=Vector((k*2.55,2.72,-.95));tq=Vector((k*2.45,2.70,-1.25));m1=N.lerp(tip,.36);m2=N.lerp(tip,.70);e1=Vector((k*.95,2.80,-1.12));e2=Vector((k*1.75,2.74,-1.05))
        toile([N,m1,e1,T_],K('#ff2f7a',.4),8,6,.16);toile([m1,m2,e2,e1],K('#ff7a1c',.4),6,6,.12);toile([m2,tip,tq,e2],K('#ffd21e',.4),6,5,.08)
        tube([tuple(N),tuple(tip)],.035,STEEL,1,False,8);tube([(0,2.86,-.1),(k*1.55,2.78,-.30)],.024,STEEL,1,False,6)
        for f in(.36,.70):a=N.lerp(tip,f);e=e1 if f<.5 else e2;tube([tuple(a),((a.x+e.x)/2,(a.y+e.y)/2+.13,(a.z+e.z)/2),tuple(e)],.012,DK,3,False,5)
        el(*tip,.05,.05,.05,GOLD,n=8);tube([(0,3.40,-.05),tuple(N.lerp(tip,.72))],.007,W,1,False,4);tube([(k*.40,.55,-.35),(k*.62,1.25,.05),(k*.10,2.85,-.05)],.026,STEEL,2,False,6)
    tube([tuple(N+Vector((0,-.03,.1))),tuple(T_+Vector((0,-.03,-.35)))],.036,STEEL,1,False,8);tube([(0,2.9,-.05),(0,3.42,-.05)],.022,STEEL,1,False,6);el(0,3.44,-.05,.045,.045,.045,GOLD,n=8);tube([(-.62,1.25,.05),(.62,1.25,.05)],.026,STEEL,1,False,6)
    vs=[(x,y,z) for x in(-.015,.015) for y,z in((2.92,-1.0),(3.35,-1.42),(3.35,-1.62),(2.92,-1.5))];put(vs,[(0,1,2,3),(4,7,6,5),(0,4,5,1),(1,5,6,2),(2,6,7,3),(3,7,4,0)],K('#5a2ff0',.4),False)
def aile(P,m,y,th,sub=1):
    n=len(P);c=Vector((sum(p[0] for p in P)/n,sum(p[1] for p in P)/n));vs=[]
    for lay in(1,-1):
        vs+=[(x,y(x,z)+lay*th*.35,z) for x,z in P]+[(c.x+(x-c.x)*.55,y(c.x+(x-c.x)*.55,c.y+(z-c.y)*.55)+lay*th,c.y+(z-c.y)*.55) for x,z in P]+[(c.x,y(c.x,c.y)+lay*th*1.1,c.y)]
    q=2*n+1;fs=[]
    for i in range(n):
        j=(i+1)%n;fs+=[(i,j,n+j,n+i),(n+i,n+j,2*n),(q+i,q+n+i,q+n+j,q+j),(q+n+i,q+2*n,q+n+j),(i,q+i,q+j,j)]
    put(vs,fs,m,True,0,sub)
def lisse(P,k=4):
    n=len(P);Q=[]
    for i in range(n):
        a,b,c,d=[P[(i+q)%n] for q in(-1,0,1,2)]
        for u in range(k):t=u/k;Q.append(tuple(.5*(2*b[z]+(c[z]-a[z])*t+(2*a[z]-5*b[z]+4*c[z]-d[z])*t*t+(3*b[z]-a[z]-3*c[z]+d[z])*t**3) for z in(0,1)))
    return Q
def v_papillon():
    y=lambda x,z:2.62+.20*abs(x)+.05*x*x;bk=K('#1a1626',.5)
    for k in S2:
        A_=[(k*x,z) for x,z in((.06,.15),(.55,.95),(1.35,1.45),(2.15,1.35),(2.40,.75),(2.05,.10),(1.2,-.18),(.35,-.10))];B_=[(k*x,z) for x,z in((.06,-.12),(.7,-.20),(1.45,-.22),(1.85,-.65),(1.70,-1.25),(1.25,-1.65),(.85,-1.35),(.40,-.80))]
        for P in(A_,B_):
            aile(lisse(P,3),bk,y,.05,0);c=(sum(p[0] for p in P)/len(P),sum(p[1] for p in P)/len(P))
            for s in(1,-1):
                yy=lambda x,z,s=s:y(x,z)+s*.045
                for i in range(len(P)):
                    a,b=P[i],P[(i+1)%len(P)];cel=[(c[0]+(q[0]-c[0])*f,c[1]+(q[1]-c[1])*f) for q,f in((a,.22),(a,.80),(b,.80),(b,.22))];g=(sum(p[0] for p in cel)/4,sum(p[1] for p in cel)/4);cel=[(g[0]+(p[0]-g[0])*.86,g[1]+(p[1]-g[1])*.86) for p in cel];aile(lisse(cel,2),K(('#14d6c8' if i%2 else '#1e8cff') if P is A_ else('#ff4fb0' if i%2 else '#b44dff'),.35),yy,.018,0)
        for x,z,r in((2.17,1.10,.10),(2.25,.72,.08),(1.68,-1.12,.09),(1.32,-1.42,.07)):el(k*x,y(x,z)+.02,z,r,.085,r,GOLD,n=8)
        tube([(k*.03,2.72,.75),(k*.18,2.95,1.10),(k*.42,3.10,1.25)],.018,bk,4,False,6);el(k*.44,3.11,1.26,.05,.05,.05,GOLD,n=8)
        for p in((k*.75,2.72,.35),(k*1.5,2.98,.5),(k*1.1,2.86,-.7)):fil(k,p)
    loft([[-.95,.03,.03,2.60,2.66],[-.5,.09,.08,2.54,2.74],[.1,.11,.10,2.52,2.78],[.5,.09,.09,2.55,2.76],[.72,.12,.11,2.55,2.80],[.88,.06,.06,2.60,2.74]],bk,2.2,16,3);poignees()
def v_dragon():
    bone=K('#15553a',.45);y=lambda x,z:2.70+.34*math.sin(min(1.57,abs(x)*.75))-.05*x*x
    for k in S2:
        J_=(k*1.05,1.05);tips=[(k*2.60,.55),(k*2.35,-.55),(k*1.55,-1.15),(k*.60,-1.20)];root=[(k*.10,-.95),(k*.10,.45)];P=[root[1],(k*.55,.85),J_]
        for i,t in enumerate(tips):
            P.append(t);b=tips[i+1] if i<3 else root[0];P.append(((t[0]+b[0])/2*.90+J_[0]*.10,(t[1]+b[1])/2*.78+J_[1]*.22))
        P.append(root[0])
        # membrane en éventail
        for s in(1,-1):
            vs=[(J_[0],y(*J_)+s*.02,J_[1])];
            Q=[root[1]]+[root[0]]+P[-2:2:-1]
            for f in(.35,.70,1):vs+=[(J_[0]+(x-J_[0])*f,y(J_[0]+(x-J_[0])*f,J_[1]+(z-J_[1])*f)+s*.02+.10*math.sin(f*3.1)*(.6 if i%2 else 1),J_[1]+(z-J_[1])*f) for i,(x,z) in enumerate(Q)]
            n=len(Q);fs=[(0,1+i,2+i) for i in range(n-1)]+[(1+l*n+i,1+(l+1)*n+i,2+(l+1)*n+i,2+l*n+i) for l in(0,1) for i in range(n-1)];put(vs,fs,K('#1fc46a' if s>0 else '#ffb01e',.5))
        pt=lambda p:(p[0],y(*p)+.03,p[1]);tube([pt(root[1]),pt((k*.55,.85)),pt(J_)],lambda u:.075-.02*u,bone,4,False,8)
        for t in tips:m=((J_[0]+t[0])/2,(J_[1]+t[1])/2);tube([pt(J_),(m[0],y(*m)+.12,m[1]),pt(t)],lambda u:.05*(1-u)+.014,bone,4,False,7);el(t[0],y(*t)+.02,t[1],.035,.035,.075,W,n=8)
        lat([(.05,0),(.035,.12),(0,.28)],W,pt(J_),(k*.3,.4,1),8)
        for p in((k*.8,y(.8,.3),.3),(k*1.5,y(1.5,.1),.1),(k*.9,y(.9,-.6),-.6)):fil(k,p)
    loft([[-1.0,.05,.05,2.66,2.74],[-.5,.11,.10,2.60,2.82],[.2,.13,.12,2.58,2.84],[.55,.06,.06,2.64,2.78]],bone,2.4,14,3);[lat([(.05,0),(0,.16)],GOLD,(0,2.80-.02*abs(i-2),-.6+.25*i),(0,1,-.3),7) for i in range(5)];poignees()
def v_ballons():
    C_=['#ff4d5e','#ffc928','#2f8bff','#18c9a0','#9a4dff','#ff7ac2','#ff8a2e'];R_=random.Random(4);P=[(0,3.75,-.1),(-.62,3.55,.15),(.62,3.55,.15),(-.35,3.45,-.62),(.38,3.45,-.60),(0,3.30,.62),(-1.12,3.05,-.15),(1.12,3.05,-.15),(-.72,2.95,.62),(.72,2.95,.62),(0,2.95,-.95)]
    for i,(x,y,z) in enumerate(P):
        m=K(C_[i%7],.12);r=.40+.05*R_.random();lat([(0,-r*1.32),(r*.10,-r*1.27),(r*.30,-r*1.02),(r*.68,-r*.62),(r*.93,-r*.15),(r*1.0,r*.18),(r*.90,r*.58),(r*.60,r*.90),(r*.25,r*1.04),(0,r*1.06)],m,(x,y,z),(x*.18,1,z*.18),16);d=Vector((x*.18,1,z*.18)).normalized();b=Vector((x,y,z))-d*r*1.34;lat([(0,.04),(.03,.03),(.055,-.03),(0,-.03)],m,tuple(b),tuple(d),8);k=1 if x>.01 or(x==0 and i%2) else -1;h=Vector((k*.44,1.42,-.12));tube([tuple(b),tuple((b+h)/2+Vector((k*.05,0,.03))),tuple(h)],.0095,W,2,False,4)
    poignees()
def v_biplan():
    def wing(y,sp,ch,m,z=.0):
        n=10;vs=[];q=12
        for i in range(-n,n+1):
            s=i/n;c=ch*(1-.28*abs(s)**4)
            for j in range(q):
                t=j/q*6.283;u=.5+.5*math.cos(t);th=.11*(1.9*math.sqrt(max(0,1-u))*(u*.9+.1)+.0)*(1 if math.sin(t)>=0 else -.35);vs.append((s*sp,y+.12*abs(s)+th*1.1,z+c*(u-.5)))
        for i in range(2*n):
            f=[(i*q+j,i*q+(j+1)%q,(i+1)*q+(j+1)%q,(i+1)*q+j) for j in range(q)];g=abs(i-n+.5)/n;put([v for v in vs],f,K('#ffcf2e',.4) if .42<g<.62 else m)
        for i in(0,2*n):put(vs,[tuple(i*q+j for j in range(q))],DK)
    wing(3.35,2.35,.95,K('#1e7bff',.4));wing(2.55,2.05,.85,K('#1e7bff',.4),-.12)
    for k in S2:
        for x in(.75,1.65):
            for z in(-.30,.28):tube([(k*x,2.62+.05*x,z-.1),(k*(x+.05),3.36+.05*x,z)],.028,WOOD,1,False,6)
            tube([(k*x,2.65,-.1),(k*(.05 if x<1 else .75),3.38,0)],.008,STEEL,1,False,4)
        ring(.20,.03,(k*1.95,3.60,0),GOLD,n=16,v=5);el(k*1.95,3.56,0,.19,.05,.19,W,n=12);el(k*1.95,3.575,0,.10,.06,.10,K('#1e7bff',.4),n=10);tube([(k*.44,1.42,-.12),(k*.42,2.56,-.12)],.026,STEEL,1,False,6)
    loft([[-.55,.12,.10,2.72,2.92],[-.1,.17,.16,2.64,3.02],[.35,.19,.18,2.62,3.04],[.50,.15,.14,2.66,3.0]],K('#1e7bff',.4),2.4,18,3);lat([(0,.0),(.17,.0),(.18,.06),(.10,.16),(0,.20)],STEEL,(0,2.83,.50),(0,0,1),16)
    for i in range(3):
        a=i*2.094;vs=[]
        for r,w in((.06,.05),(.32,.085),(.58,.05)):
            for s in(-1,1):vs.append((r*math.cos(a)-s*w*math.sin(a),2.83+r*math.sin(a)+s*w*math.cos(a),.62+s*.035))
        vs+=[(x,y,z-.03) for x,y,z in vs];put(vs,[(0,1,3,2),(2,3,5,4),(6,8,9,7),(8,10,11,9),(0,2,8,6),(2,4,10,8),(1,7,9,3),(3,9,11,5),(4,5,11,10)],WOOD2,False)
    el(0,2.83,.70,.07,.07,.08,GOLD,n=10);poignees()
def v_pizza():
    ch=K('#ffc93c',.4);cr=K('#c97a2c',.8);pp=K('#d02a22',.45);ol=K('#1c1a22',.3);ba=K('#2fa53a',.5)
    y=lambda x,z:3.0-.07*x*x+.10*math.sin(z*1.3)
    n=14;m=12;vs=[]
    for lay in(0,1):
        for i in range(m+1):
            v=i/m
            for j in range(n+1):u=j/n*2-1;w=.05+2.15*v;x=u*w;z=1.75-2.75*v-.22*(1-u*u)*v;vs.append((x,y(x,z)-.10*lay+(.02*math.sin(x*7)*math.sin(z*6) if not lay else 0),z))
    N=(m+1)*(n+1)
    for lay,mt in((0,ch),(1,K('#ffbe2e',.5))):
        fs=[]
        for i in range(m):
            for j in range(n):b=i*(n+1)+j;f=(b,b+1,b+n+2,b+n+1);fs.append(f if not lay else tuple(q+N for q in f[::-1]))
        put(vs,fs,mt)
    for k in S2:put([vs[i*(n+1)+(n if k>0 else 0)] for i in range(m+1)]+[vs[N+i*(n+1)+(n if k>0 else 0)] for i in range(m+1)],[(i,i+1,m+2+i,m+1+i) for i in range(m)],cr)
    tube([(x,y(x,-1.0)-.02,-1.02-.22*(1-(x/2.2)**2)) for x in[-2.25+4.5*i/12 for i in range(13)]],lambda u:.20+.03*math.sin(u*31),cr,3,False,9)
    for x,z in((0,.85),(-.62,.10),(.60,.15),(-1.25,-.62),(-.05,-.42),(1.20,-.60)):
        for s_ in(1,-1):lat([(0,.035),(.20,.035),(.245,.02),(.25,0)],pp,(x,y(x,z)+(.02 if s_>0 else -.11),z),(0,s_,0),16)
    for x,z in((.28,.45),(-.75,-.55),(.62,-.72),(-.25,.35),(.0,.30)):ring(.07,.028,(x,y(x,z)+.05,z),ol,n=12,v=6)
    for x,z,r in((-.35,-.12,.5),(.42,-.25,2),(1.45,-.92,1),(-1.55,-.90,.2),(.12,1.25,1.6)):el(x,y(x,z)+.045,z,.14,.025,.07,ba,0,r,.2,n=10)
    for x,z,l in((-1.0,.62,.42),(.80,.80,.55),(1.35,.08,.36),(-1.55,-.05,.5)):tube([(x*.98,y(x,z)-.02,z),(x,y(x,z)-l*.6,z),(x,y(x,z)-l,z)],lambda u:.05-.03*u+.035*max(0,u-.8)*5,ch,3,False,7)
    for k in S2:
        for p in((k*.35,2.88,.55),(k*1.0,2.85,-.2),(k*1.5,2.75,-.8)):fil(k,p)
    poignees()
def v_ovni():
    a=K('#c9d3e2',.18,.85);b=K('#7a3cf0',.3,.2);g=['#3affc8','#ff4fd0','#ffe03a','#4ab8ff'];lat([(0,2.52),(.55,2.50),(1.25,2.66),(1.85,2.86),(1.98,2.96),(1.90,3.06),(1.40,3.20),(.85,3.30),(.80,3.34),(0,3.36)],a,(0,0,-.05),(0,1,0),36);lat([(1.30,3.215),(1.42,3.20),(1.86,3.085),(1.80,3.12),(1.36,3.24)],b,(0,0,-.05),(0,1,0),36)
    lat([(.78,3.32),(.74,3.55),(.58,3.78),(.32,3.92),(0,3.97)],K('#66e8ff',.05,.1),(0,0,-.05),(0,1,0),28);ring(.80,.045,(0,3.33,-.05),b,n=28);el(0,3.52,-.05,.22,.26,.2,K('#5fe04a',.5),n=12)
    for k in S2:el(k*.09,3.58,.10,.07,.10,.05,BLK,0,0,-k*.3,n=8)
    for i in range(12):
        t=i/12*6.283;el(1.62*math.cos(t),2.80,1.62*math.sin(t)-.05,.12,.09,.12,K(g[i%4],.3,0,1),n=10);el(1.63*math.cos(t+.26),3.155,1.63*math.sin(t+.26)-.05,.09,.05,.09,K(g[(i+1)%4],.3,0,1),n=8)
    lat([(.16,2.52),(.40,2.42),(.44,2.38),(.30,2.36),(0,2.38)],K('#3affc8',.3,0,1),(0,0,-.05),(0,1,0),20);tube([(0,3.95,-.05),(0,4.2,-.05)],.018,a,1,False,5);el(0,4.24,-.05,.06,.06,.06,K('#ff4fd0',.3,0,1),n=8)
    for k in S2:tube([(k*.44,1.42,-.12),(k*.55,2.0,-.10),(k*.72,2.56,-.08)],.03,STEEL,2,False,6)
    poignees()
def snowman():
    B([(0,.62,0,.78,.70,.78),(0,1.55,0,.56,.52,.56)],SNOW,.05,3,420);el(0,2.28,0,.40,.38,.40,SNOW,n=16);lat([(.075,0),(.045,.28),(0,.52)],K('#ff7a1c',.6),(0,2.25,.36),(0,-.05,1),10)
    for k in S2:el(k*.14,2.40,.36,.05,.06,.03,BLK,n=8);tube([(k*.48,1.65,0),(k*.95,1.98,.1),(k*1.25,2.35,.12)],.035,WOOD2,2,False,5);tube([(k*1.05,2.08,.1),(k*1.32,2.08,.18)],.022,WOOD2,1,False,4)
    for i in range(5):el(-.16+.08*i,2.10-.03*math.sin(i/4*3.14),.375-.02*abs(i-2),.025,.025,.02,BLK,n=6)
    for y,z in((1.85,.50),(1.55,.57),(1.25,.62)):el(0,y,z,.055,.055,.04,BLK,n=8)
    ring(.40,.105,(0,1.95,0),K('#d3262f',.85),.06,n=20,v=8);B([(.25,1.72,.45,.10,.24,.06,-.2,0,.15),(.29,1.45,.55,.11,.12,.05)],K('#d3262f',.85),.04,2,90);lat([(0,.0),(.52,0),(.54,.05),(.33,.08),(.31,.55),(.27,.60),(0,.60)],K('#1c1c24',.6),(0,2.55,0),(.08,1,0),20);lat([(.335,.09),(.345,.2),(.32,.21)],K('#d3262f',.7),(0,2.55,0),(.08,1,0),20)
def igloo():
    s=K('#e2ecf6',.6)
    for r in range(6):
        t0=r/6*1.5;t1=(r+.92)/6*1.5;n=[14,14,12,10,8,5][r]
        for i in range(n):
            a0=(i+(r%2)*.5)/n*6.283;a1=a0+6.283/n*.94;am=(a0+a1)/2
            if r<3 and abs((am-1.5708+3.14159)%6.283-3.14159)<.42:continue
            vs=[]
            for R_ in(2.2,2.62):
                for t in(t0,t1):
                    for a in(a0,(a0+a1)/2,a1):vs.append((R_*math.cos(t)*math.cos(a),R_*math.sin(t)-.1,R_*math.cos(t)*math.sin(a)))
            put(vs,[(0,1,4,3),(1,2,5,4),(6,9,10,7),(7,10,11,8),(0,6,7,1),(1,7,8,2),(3,4,10,9),(4,5,11,10),(0,3,9,6),(2,8,11,5)],s,False)
    for i in range(7):
        t=i/7*math.pi;t1=(i+.92)/7*math.pi;vs=[(R_*math.cos(a),R_*math.sin(a)*1.15-.1,z) for z in(1.9,3.3) for R_ in(.85,1.2) for a in(t,t1)];put(vs,[(0,1,3,2),(4,6,7,5),(0,2,6,4),(1,5,7,3),(2,3,7,6),(0,4,5,1)],s,False)
    put([(math.cos(a)*.86,math.sin(a)*.98-.1,2.2) for a in[i/10*math.pi for i in range(11)]],[tuple(range(11))],K('#1c3a5c',.8));cylg(.05,1.6,0,3.0,0,WOOD,n=6);put([(0,3.8,0),(0,3.2,0),(1.1,3.45,.12)],[(0,1,2)],K('#d3262f',.7))
def hut():
    th=K('#c9a050',.95);th2=K('#a87f38',.95)
    for i in range(9):bx((4.6,.12,.44),(0,.42,-2+i*.5),WOOD,bev=.02)
    for x in(-2,2):
        for z in(-1.9,1.9):tube([(x,-1.2,z),(x*1.01,1.6,z),(x,3.3,z)],.12,WOOD2,2,False,8)
    for lv,(y0,y1,r0,r1) in enumerate(((3.0,4.0,3.5,2.35),(3.75,4.75,2.7,1.45),(4.5,5.7,1.8,.15))):
        n=44;vs=[];fs=[]
        for i in range(n):
            a=i/n*6.283;j=.16*math.sin(i*7.3+lv)+.1*math.sin(i*3.1);sq=1/max(abs(math.cos(a)),abs(math.sin(a)))**.45;vs+=[(r0*sq*math.cos(a),y0-.15+j,r0*sq*math.sin(a)),((r0*.62+r1*.38)*sq*math.cos(a),y0*.6+y1*.4+.1,(r0*.62+r1*.38)*sq*math.sin(a)),(r1*sq*math.cos(a),y1,r1*sq*math.sin(a))]
        for i in range(n):a=i*3;b=((i+1)%n)*3;fs+=[(a,a+1,b+1,b),(a+1,a+2,b+2,b+1)]
        put(vs,fs,th if lv%2==0 else th2,False)
    lat([(0,.5),(.2,.3),(.28,.0),(.2,-.1)],th2,(0,5.6,0),(0,1,0),10)
    bx((3.7,1.0,.18),(0,.98,1.85),K('#18a5a0',.6),bev=.03);bx((4.1,.14,.7),(0,1.55,1.9),WOOD,bev=.04)
    for i in range(7):bx((.08,.95,.06),(-1.65+i*.55,.98,1.96),W,bev=.01)
    for i,c in enumerate(('#ff5a4a','#ffd23a','#7ad84a','#ff8a2e')):lat([(0,0),(.08,0),(.10,.26),(.085,.26),(.07,.2),(0,.2)],K(c,.15),(-1.3+i*.85,1.63,1.95),(0,1,0),10);tube([(-1.3+i*.85,1.8,1.95),(-1.2+i*.85,2.05,1.95)],.012,W,1,False,4)
    for x in(-1.2,0,1.2):cylg(.24,.09,x,1.05,2.9,WOOD,n=12);[tube([(x+.12*a,1.0,2.9+.12*b),(x+.24*a,-.2,2.9+.24*b)],.03,WOOD2,1,False,5) for a in S2 for b in S2]
    P=[(-2.2,3.05,2.15),(-1.1,2.65,2.2),(0,2.95,2.2),(1.1,2.65,2.2),(2.2,3.05,2.15)];tube(P,.012,DK,4,False,4)
    for i in range(9):u=i/8*4;a=int(min(3,u));f=u-a;p=[P[a][q]*(1-f)+P[a+1][q]*f for q in range(3)];el(p[0],p[1]-.12,p[2],.085,.10,.085,K(['#ff6a4a','#ffd23a','#4ad8ff'][i%3],.3,0,1),n=8)
def parasol():
    cylg(.05,3.4,0,1.2,0,W,n=8);n=12
    for i in range(n):
        vs=[]
        for r,y in((.04,2.95),(.7,2.82),(1.35,2.55),(1.85,2.18)):
            for j in range(3):a=(i+j/2)/n*6.283;b=1-.03*math.sin(j/2*3.14)*(r>1);vs.append((r*b*math.cos(a),y+(.05 if j==1 and r>1.5 else 0),r*b*math.sin(a)))
        m=len(vs);vs+=[(x,y-.04,z) for x,y,z in vs];f=[(q*3+j,q*3+j+1,q*3+j+4,q*3+j+3) for q in range(3) for j in range(2)];put(vs,f+[tuple(m+x for x in q[::-1]) for q in f],TINT if i%2 else W)
    el(0,3.0,0,.09,.09,.09,GOLD,n=8)
    for k in S2:
        x=k*1.35
        for i in range(9):z=-.75+i*.2;bx((.72,.05,.14),(x,.42 if i>2 else .42+(3-i)*.17,z+(0 if i>2 else (3-i)*.02)),W if i%2 else TINT,(0 if i>2 else -.75,0,0),.015)
        for q in S2:bx((.06,.08,1.5),(x+q*.36,.36,.15),WOOD,bev=.01);[bx((.07,.4,.07),(x+q*.36,.18,z),WOOD,bev=.01) for z in(-.4,.8)]
    el(1.0,.28,1.6,.28,.28,.28,K('#ff5a4a',.3),n=14);[ring(.283,.018,(1.0,.28,1.6),W,a,b,16,4) for a,b in((0,0),(1.57,0))]
def boat():
    h=K('#f4f4f6',.35);loft([[-2.9,.75,.95,-.35,.75],[-2.2,.85,1.15,-.55,.72],[-.5,.95,1.32,-.65,.72],[1.4,.7,1.12,-.55,.80],[2.8,.2,.5,-.2,.98],[3.3,.03,.08,.35,1.08]],h,3,24,4);loft([[-2.95,.99,1.0,.52,.66],[-2.2,1.17,1.18,.48,.62],[-.5,1.34,1.35,.48,.62],[1.4,1.13,1.15,.56,.70],[2.8,.50,.52,.74,.88]],K('#18a5a0',.35),4,24,4);bx((1.7,.06,4.2),(0,.78,-.6),WOOD,bev=.02)
    loft([[-1.6,.65,.55,.75,1.45],[-1.2,.7,.6,.75,1.6],[.3,.6,.5,.75,1.5],[.8,.45,.3,.75,1.2]],h,4,20,3);cylg(.06,6.6,0,4.0,.55,STEEL,n=8);tube([(0,1.75,.55),(0,1.7,-2.7)],.045,STEEL,1,False,6)
    def sail(P,Q,R_,b,m):
        P,Q,R_=map(Vector,(P,Q,R_));n=8;vs=[];fs=[];ix={}
        for i in range(n+1):
            for j in range(n+1-i):u,v=i/n,j/n;w=1-u-v;p=P*w+Q*u+R_*v;p.x+=b*4*(u*v+v*w+w*u)*.8;ix[i,j]=len(vs);vs.append(tuple(p))
        for i in range(n):
            for j in range(n-i):
                fs.append((ix[i,j],ix[i+1,j],ix[i,j+1]))
                if j<n-i-1:fs.append((ix[i+1,j],ix[i+1,j+1],ix[i,j+1]))
        m_=len(vs);put(vs+[(x-.03,y,z) for x,y,z in vs],fs+[tuple(m_+q for q in f[::-1]) for f in fs],m)
    sail((0,1.9,.45),(0,7.1,.45),(0,1.85,-2.6),.35,W);sail((0,1.3,3.1),(0,6.5,.65),(0,1.5,.75),.3,TINT);put([(0,7.3,.55),(0,6.95,.55),(.1,7.12,-.3)],[(0,1,2)],K('#ff5a4a',.6))
def phare():
    for i in range(5):y=i*2.1;r=lambda q:1.75-.075*q;lat([(r(y),y),(r(y+2.1),y+2.1)],W if i%2 else K('#d8323a',.5),(0,0,0),(0,1,0),24)
    B([(math.cos(i*1.3)*1.6,-.2,math.sin(i*1.3)*1.6,.9,.65,.8,0,i) for i in range(6)],K('#8a8076',.9),.12,2,300);lat([(.95,10.4),(1.6,10.5),(1.65,10.7),(1.0,10.72)],DK,(0,0,0),(0,1,0),24)
    for i in range(12):a=i/12*6.283;tube([(1.55*math.cos(a),10.7,1.55*math.sin(a)),(1.55*math.cos(a),11.5,1.55*math.sin(a))],.03,W,1,False,4)
    ring(1.55,.04,(0,11.5,0),W,n=24,v=5);lat([(.8,10.7),(.8,12.3)],K('#ffe9a0',.2,0,1),(0,0,0),(0,1,0),16)
    for i in range(8):a=i/8*6.283;tube([(.84*math.cos(a),10.7,.84*math.sin(a)),(.84*math.cos(a),12.3,.84*math.sin(a))],.04,DK,1,False,4)
    lat([(0,12.3),(1.15,12.3),(1.1,12.45),(.7,12.95),(.2,13.35),(0,13.9)],K('#d8323a',.4),(0,0,0),(0,1,0),20)
    for y,a in((1.1,1.57),(4.2,.7),(7.2,2.4)):c,s=math.cos(a),math.sin(a);el(c*(1.72-.075*y),y+.2,s*(1.72-.075*y),.32,.5,.32,K('#3a4a66',.2),n=12)
def tour():
    for a in S2:
        for b in S2:tube([(a*1.9,-1,b*1.9),(a*1.45,5.2,b*1.45)],.17,WOOD2,1,False,8)
    for y,r in((1.6,1.72),(3.6,1.58)):
        for k in S2:tube([(-r,y,k*r),(r,y,k*r)],.09,WOOD2,1,False,6);tube([(k*r,y,-r),(k*r,y,r)],.09,WOOD2,1,False,6);tube([(-r,y-1.5,k*r),(r*.95,y+1.2,k*r*.97)],.06,WOOD2,1,False,5);tube([(k*r,y-1.5,r),(k*r*.97,y+1.2,-r*.95)],.06,WOOD2,1,False,5)
    lat([(0,5.1),(2.5,5.1),(2.5,5.32),(0,5.32)],WOOD,(0,0,0),(0,1,0),24)
    for i in range(24):a=i/24*6.283;c,s=math.cos(a),math.sin(a);bx((.53,3.0,.16),(2.02*c,6.8,2.02*s),K(['#9a6434','#8a5628','#a87040'][i%3],.85),(0,-a+math.pi/2,0),.03)
    for y in(5.7,6.8,7.9):ring(2.13,.05,(0,y,0),K('#5c5f66',.45,.8),n=28,v=5)
    lat([(2.45,8.2),(2.5,8.3),(1.2,9.3),(.12,9.95),(0,9.95)],K('#b0432a',.7),(0,0,0),(0,1,0),24);el(0,10.0,0,.16,.2,.16,GOLD,n=8);tube([(0,5.2,1.9),(0,4.5,2.3),(0,3.4,2.5)],.13,K('#5c5f66',.45,.8),3,False,8)
    for i in range(9):tube([(2.25,-.3+i*.62,-.28),(2.25,-.3+i*.62,.28)],.03,WOOD,1,False,4)
    for k in S2:tube([(2.25,-.8,k*.28),(2.25,5.2,k*.28)],.045,WOOD,1,False,5)
def wagon():
    for k in S2:
        for z in(-1.45,1.45):
            R_=.95 if z<0 else .78;c=(k*1.12,R_-.05,z);ring(R_-.07,.075,c,WOOD2,0,math.pi/2,24,6);ring(R_,.028,c,K('#5c5f66',.4,.8),0,math.pi/2,24,4)
            for i in range(10):a=i/10*6.283;tube([c,(c[0],c[1]+(R_-.08)*math.cos(a),c[2]+(R_-.08)*math.sin(a))],.035,WOOD,1,False,5)
            cylg(.15,.32,*c,WOOD2,n=10,ax=(1,0,0))
    for z in(-1.45,1.45):tube([(-1.1,.85,z),(1.1,.85,z)],.08,WOOD2,1,False,6)
    bx((1.75,.12,4.1),(0,1.25,0),WOOD,bev=.03)
    for k in S2:[bx((.1,.26,4.2),(k*(.90+.03*i),1.42+.28*i,0),K(['#9a6434','#8a5628'][i%2],.85),(0,0,-k*.1),.025) for i in range(3)];[bx((1.8,.26,.1),(0,1.42+.28*i,k*2.08),K(['#8a5628','#9a6434'][i%2],.85),bev=.025) for i in range(3)]
    n=24;N_=14;vs=[];fs=[]
    for i in range(n+1):
        z=-2.35+4.7*i/n;b=1+.035*math.cos(i/n*4*6.283)+.10*abs(2*i/n-1)**3
        for j in range(N_+1):a=j/N_*math.pi*1.12-.06*math.pi;vs.append((1.08*b*math.cos(a),2.15+1.35*b*math.sin(a),z))
    for i in range(n):
        for j in range(N_):a=i*(N_+1)+j;fs.append((a,a+1,a+N_+2,a+N_+1))
    m=len(vs);put(vs+[(x*.97,2.15+(y-2.15)*.97,z) for x,y,z in vs],fs+[tuple(m+q for q in f[::-1]) for f in fs],K('#efe3c8',.9));tube([(0,.8,2.0),(0,.55,4.4)],.07,WOOD2,1,False,6)
    lat([(0,-.42),(.27,-.42),(.33,0),(.27,.42),(0,.42)],WOOD,(1.35,.75,0),(0,1,0),12);[ring(.31,.022,(1.35,.75+y,0),DK,n=14,v=4) for y in(-.2,.2)]
def crane():
    b=K('#f2e6cc',.8);B([(0,.95,-.2,.82,.75,1.0),(0,.55,.75,.48,.38,.9),(0,.42,1.45,.36,.25,.4),*[(k*.55,.72,.35,.3,.28,.4) for k in S2]],b,.05,5,900)
    for k in S2:el(k*.40,.88,.62,.24,.26,.22,K('#2a1a14',.95),n=12);el(k*.14,.62,1.75,.07,.12,.10,K('#2a1a14',.95),n=8);tube([(k*.60,1.35,-.15),(k*1.45,1.55,-.05),(k*2.05,2.05,.35),(k*2.15,2.75,.55)],lambda u:.22*(1-u)+.03,K('#cdb68c',.7),6,False,10)
    for i in range(6):bx((.09,.2,.09),(-.23+.092*i,.22,1.62+.05*(1-abs(i-2.5)/2.5)),W,bev=.02)
    B([(-1.1,.0,.3,.7,.14,.6),(.9,-.02,-.4,.9,.15,.7)],K('#b5713c',.95),.08,2,120)
def eolienne():
    for a in S2:
        for b in S2:tube([(a*1.35,-1,b*1.35),(a*.22,8.6,b*.22)],.085,STEEL,1,False,6)
    for i in range(6):
        y=.6+i*1.35;r=1.35-(y+1)*.1177;r2=1.35-(y+2.35)*.1177
        for k in S2:tube([(-r,y,k*r),(r,y,k*r)],.045,STEEL,1,False,4);tube([(k*r,y,-r),(k*r,y,r)],.045,STEEL,1,False,4);tube([(-r,y,k*r),(r2,y+1.35,k*r2)],.03,STEEL,1,False,4);tube([(k*r,y,r),(k*r2,y+1.35,-r2)],.03,STEEL,1,False,4)
    loft([[-.6,.2,.2,8.6,9.05],[.5,.26,.26,8.55,9.1],[.75,.1,.1,8.7,8.95]],K('#b0432a',.5),3,14,2)
    for i in range(14):
        a=i/14*6.283;c,s=math.cos(a),math.sin(a);vs=[]
        for r,w in((.45,.13),(1.95,.36)):vs+=[(r*c-w*s,8.82+r*s+w*c,.85+.10),(r*c+w*s,8.82+r*s-w*c,.85-.10)]
        vs+=[(x,y,z-.03) for x,y,z in vs];put(vs,[(0,1,3,2),(4,6,7,5)],W if i%2 else K('#d3452a',.6),False)
    ring(1.2,.03,(0,8.82,.85),STEEL,math.pi/2,n=24,v=4);el(0,8.82,.9,.2,.2,.14,GOLD,n=10);tube([(0,8.85,-.5),(0,8.85,-2.0)],.05,STEEL,1,False,5);put([(0,9.5,-3.0),(0,9.1,-1.9),(0,8.6,-1.9),(0,8.2,-3.0),(.04,8.85,-2.7)],[(0,1,2,3,4)],K('#d3452a',.6),False)
def cristaux():
    R_=random.Random(4);c=[K('#ff5a1c',.12,0,1),K('#ff8a2a',.12,0,1),K('#c22cff',.12,0,1)]
    for i in range(9):
        a=i*2.4;r=.15+.28*math.sqrt(i);h=3.3/(1+.28*i)*R_.uniform(.85,1.1);w=.36/(1+.09*i);ax=Vector((math.cos(a)*r*.32,1,math.sin(a)*r*.32));lat([(w*.8,-.5),(w,h*.68),(0,h)],c[2 if i%3==2 else 0 if i%2 else 1],(math.cos(a)*r,0,math.sin(a)*r),ax,6)
        for p in D.objects[-1:]:pass
    for o in bpy.context.scene.objects:
        for p in o.data.polygons:p.use_smooth=False
    B([(math.cos(i)*.95,-.15,math.sin(i)*.95,.6,.42,.5,0,i) for i in range(7)],K('#2a2529',.95),.08,1,200)
def brasero():
    s=K('#4a4448',.9);s2=K('#39343a',.9);g=K('#ff7a1c',.4,0,1);bx((2.0,1.4,2.0),(0,-.1,0),s2,bev=.12);bx((1.5,.4,1.5),(0,.75,0),s,bev=.08);lat([(.55,.9),(.42,1.3),(.42,2.5),(.6,2.9)],s,(0,0,0),(0,1,0),8)
    for i in range(4):a=i*1.5708;c,z=math.cos(a),math.sin(a);bx((.12,.9,.12),(.46*c,1.9,.46*z),g,(0,-a,0),.02)
    lat([(.5,2.85),(1.15,3.2),(1.35,3.7),(1.2,3.75),(1.0,3.35),(0,3.2)],s2,(0,0,0),(0,1,0),16);lat([(1.30,3.42),(1.38,3.55),(1.33,3.62)],GOLD,(0,0,0),(0,1,0),16);el(0,3.5,0,1.0,.22,1.0,K('#ff5a10',.8,0,1),n=14)
    for i in range(7):a=i*2.4;r=.16*i**.6;h=1.7-.17*i;tube([(math.cos(a)*r,3.45,math.sin(a)*r),(math.cos(a)*r*1.25,3.6+h*.35,math.sin(a)*r*1.25),(math.cos(a+.8)*r*.8,3.6+h*.7,math.sin(a+.8)*r*.8),(math.cos(a+1.4)*r*.6,3.6+h,math.sin(a+1.4)*r*.6)],lambda u:.27*(1-u)**.8+.01,K('#ffc23a' if i<3 else '#ff7a1c',.8,0,1),4,False,7)
def idole():
    s=K('#5a5257',.95);s2=K('#443d42',.95);g=K('#ff9a2e',.3,0,1);bx((4.2,1.6,3.6),(0,-.2,0),s2,bev=.18);bx((3.6,.5,3.0),(0,.8,0),s,bev=.12)
    loft([[-1.3,1.25,1.1,1.0,5.0],[-1.0,1.45,1.25,1.0,5.4],[.8,1.5,1.3,1.0,5.5],[1.15,1.3,1.1,1.0,5.2]],s,6,28,2)
    loft([[.9,1.55,1.4,4.35,4.95],[1.6,1.35,1.2,4.45,4.85]],s2,6,20,1);loft([[.9,.38,.28,3.0,4.5],[1.65,.5,.3,3.0,3.9]],s,5,16,2)
    for k in S2:el(k*.72,3.95,1.2,.36,.30,.14,g,n=12);bx((.5,1.0,1.4),(k*1.65,3.8,0),s2,bev=.12);tube([(k*.9,5.3,.2),(k*1.5,6.0,.1),(k*1.75,6.9,.5)],lambda u:.34*(1-u)+.04,s2,4,False,8);cylg(.30,.2,k*1.92,3.35,.1,GOLD,n=12,ax=(1,0,0))
    loft([[1.0,1.05,1.05,1.75,2.75],[1.32,.95,.95,1.85,2.65]],K('#ff6a14',.6,0,1),6,20,1)
    for i in range(6):[bx((.27,.36,.34),(-.82+.33*i,y,1.32),K('#d8ccb4',.7),bev=.05) for y in(2.62,1.92)]
    for i in range(3):bx((.42,.8-.15*abs(i-1),.5),(-.55+.55*i,5.75,.6),K('#ff8a2e',.5),(0,0,(1-i)*.2),.08)
def basalte():
    R_=random.Random(2)
    for q in range(-3,4):
        for r in range(-2,3):
            if abs(q+r)>3:continue
            x=(q+r/2)*.92;z=r*.80;d=math.hypot(x,z);h=max(.4,4.6-d*1.25+R_.uniform(-.7,.7));lat([(.50,-1.2),(.50,h-.05),(.44,h),(0,h+.02)],K(['#2f2b30','#38333a','#28242a'][(q+r*2)%3],.8),(x,0,z),(R_.uniform(-.02,.02),1,0),6)
    for o in bpy.context.scene.objects:
        for p in o.data.polygons:p.use_smooth=False
def far(f):
    def g():
        f()
        for o in bpy.context.scene.objects:
            if o.type=='MESH' and len(o.data.polygons)>30:
                d=o.modifiers.new('far','DECIMATE');d.ratio=.28
    return g
FN={**{k+n+'_f':far(v[i]) for n,v in DRV.items() for i,k in enumerate(('h_','b_'))},**{'h_'+k:v[0] for k,v in DRV.items()},**{'b_'+k:v[1] for k,v in DRV.items()},'fan0':lambda:fan(0),'fan1':lambda:fan(1),'fan2':lambda:fan(2),'signR':lambda:sign(1),'signL':lambda:sign(-1),'rock0':lambda:rock(1),'rock1':lambda:rock(2),'rock2':lambda:rock(5)}
for n in 'v_pizza v_ovni v_rond v_delta v_papillon v_dragon v_ballons v_biplan glider pad arch stand balloon gate tyres mark chalet snowman igloo hut parasol boat phare tour wagon crane eolienne cristaux brasero idole basalte'.split():FN[n]=globals()[n]
import base64
SZ=dict(arch=1.2,stand=1.5,balloon=2.5,gate=1.5,chalet=1.6,igloo=1,hut=1.6,phare=1.6,boat=1.2,tour=1.4,wagon=1,idole=1.4,basalte=1.4,brasero=1,eolienne=.8,cristaux=.9)
def export(nm):
    global MATS
    reset();MATS={};FN[nm]()
    for o in bpy.context.scene.objects:
        if nm=='pad' and o.type=='MESH' and all(p.normal.z<.05 for p in o.data.polygons):o.data.flip_normals()
        if o.type=='MESH' and not o.get('own') and nm[:2] not in('h_',):o.data.set_sharp_from_angle(angle=.9)
    dg=bpy.context.evaluated_depsgraph_get();obs=[o for o in bpy.context.scene.objects if o.type=='MESH' and not o.get('cut')];T=tree(*obs);R_=SZ.get(nm,.4 if nm[1]=='_' and nm[0]!='v' else .7);dirs=[];n=48
    for i in range(n):z=1-(i+.5)/n;a=i*2.39996;r=math.sqrt(1-z*z);dirs.append(Vector((r*math.cos(a),r*math.sin(a),z)))
    key={};P=[];Nn=[];Q=[];I=[];gnd=nm[:2] not in('h_','b_','v_') and nm not in('balloon','rock0')
    for o in obs:
        e=o.evaluated_get(dg);me=e.to_mesh();me.calc_loop_triangles();cn=me.corner_normals;h,r,m,kd=SPEC[o.data.materials[0].name];c=lin(h);oi=o.name
        for t in me.loop_triangles:
            for li in t.loops:
                p=o.matrix_world@me.vertices[me.loops[li].vertex_index].co;v=o.matrix_world.to_3x3()@Vector(cn[li].vector)
                if v.length<.1:v=Vector((0,0,1))
                v.normalize();k=(oi,round(p.x,3),round(p.y,3),round(p.z,3),round(v.x,1),round(v.y,1),round(v.z,1));i=key.get(k)
                if i is None:
                    i=key[k]=len(P);q=v.to_track_quat('Z','Y');s=w=0
                    for d in dirs:
                        w+=d.z;d2=q@d;b=T.ray_cast(p+v*.01*max(1,R_),d2,R_);s+=d.z*(1 if b[0] is None else .75*min(1,b[3]/R_))
                    ao=(s/w)**1.1*(.74+.26*min(1,(v.z+1)*.75));ao=1 if kd==1 else ao;P.append((p.x,p.z,-p.y));Nn.append((v.x,v.z,-v.y));Q.append([math.sqrt(max(0,min(1,x*ao)))*255 for x in c]+[m*255,r*255,kd*100])
                I.append(i)
    P=np.array(P);sc=float(np.abs(P).max())*1.001;E_=lambda a,t:base64.b64encode(np.round(np.array(a)).astype(t).tobytes()).decode();print(nm,'tris',len(I)//3,'verts',len(P),flush=True)
    return dict(s=round(sc,4),p=E_(P/sc*32767,'<i2'),n=E_(np.array(Nn)*127,'i1'),q=E_(Q,'u1'),i=E_(I,'<u2' if len(P)<65536 else '<u4'))
def shot(nms,fn):
    global MATS
    reset();MATS={};s=bpy.context.scene;x=0;sp=float(os.environ.get('SP','1.4'))
    for nm in nms:
        b=set(bpy.context.scene.objects);FN[nm]()
        for o in bpy.context.scene.objects:
            if o not in b:o.location.x+=x
        x+=sp
    X=(x-sp)/2;k=float(os.environ.get('ZM','1'));h=float(os.environ.get('H','0'));area((X-4*k,-5*k,6*k+h),3.5*k,700*k*k);area((X+5*k,-1*k,4*k+h),3*k,300*k*k,(.8,.9,1));area((X,5*k,4*k+h),3.5*k,420*k*k);bk=os.environ.get('BK');cam((X+(-1.6*k),(5 if bk else -5)*k,1.3*k+h),float(os.environ.get('W',x)),(X,0,h));s.cycles.samples=12;s.render.resolution_x=1000;s.render.resolution_y=int(os.environ.get('RY','500'));s.render.filepath=os.path.abspath(fn);bpy.ops.render.render(write_still=True)
if A[0]=='shot':shot(A[2:],A[1])
else:
    R={}
    if len(A)>1 and os.path.exists('world.json'):R=json.load(open('world.json'))
    for nm in(A[1:] or FN):R[nm]=export(nm)
    json.dump(R,open('world.json','w'),separators=(',',':'));print(os.path.getsize('world.json')//1024,'KB')
