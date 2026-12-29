# Décors des circuits « Vallée des ruines » et « Néon City »
import sys
A6=sys.argv[1:];sys.argv=['x'];exec(open('piege.py').read().split("def stalac():")[0]);A=A6
ST=['#8d8a80','#7b7a74','#9c968a','#6e6d69','#a59c8c'];MO='#5f7a34'
def pierre(R_,x,y,z,sx,sy,sz,ry=0,j=.05,c=None,bev=.05):
    c=c or R_.choice(ST);bx((sx*R_.uniform(.93,.99),sy*R_.uniform(.94,.99),sz*R_.uniform(.93,.99)),(x+R_.uniform(-j,j)*.4,y,z+R_.uniform(-j,j)*.4),K(c,.9),(R_.uniform(-j,j)*.4,ry+R_.uniform(-j,j)*.5,R_.uniform(-j,j)*.4),bev)
def mousse(R_,x,y,z,r):B([(x,y,z,r,r*.32,r*.9),(x+r*.5,y-.04,z+r*.3,r*.6,r*.26,r*.55)],K(R_.choice(['#5f7a34','#718c3a','#4c6a2c']),.95),.08,2,60)
def cylpierre(R_,cx,cz,R0,H,n,h,casse=0,ouv=()):
    k=0;y=0
    while y<H:
        for i in range(n):
            a=(i+(k%2)*.5)/n*6.28318
            lim=H-casse*(.5+.5*math.sin(a*1.0+.7))*(1+.25*math.sin(a*3))
            if y+h*.5>lim+R_.uniform(-.4,.4):continue
            if any(abs((a-o+3.1416)%6.2832-3.1416)*R0<w and y0<=y+h*.5<y1 for o,w,y0,y1 in ouv):continue
            pierre(R_,cx+math.cos(a)*R0,y+h/2,cz+math.sin(a)*R0,1.0,h,6.28318*R0/n,-a,.05)
        y+=h;k+=1
def ch_tour():
    R_=random.Random(4);cylpierre(R_,0,0,3.6,13.5,10,1.35,7.5,((1.57,1.1,0,3.3),(4.4,.55,6.0,8.2),(.6,.5,4.8,6.9)))
    lat([(0,-1),(3.2,-1),(3.2,5.5)],K('#33312e',.95),(0,0,0),(0,1,0),16)
    for i in range(9):a=R_.uniform(0,6.28);r=R_.uniform(4.6,6.6);s=R_.uniform(.5,1.05);pierre(R_,math.cos(a)*r,s*.3,math.sin(a)*r,s*1.3,s,s*1.1,R_.uniform(0,3),.6)
    for i in range(12):a=R_.uniform(0,6.28);y=R_.choice([1.05,2.1,3.15,4.2,5.25,6.3]);mousse(R_,math.cos(a)*4.05,y+.02,math.sin(a)*4.05,R_.uniform(.4,.8))
    # étendard
    tube([(0,4.9,4.1),(0,9.3,4.35)],.07,K('#5d3a1e',.8),1,False,6);P=[(x*.62+.0,9.0-y*.62-.05*x*x,4.42+.12*math.sin(y*1.1+x)) for y in range(6) for x in(-1,0,1)];put(P,[(3*i+j,3*i+j+1,3*i+j+4,3*i+j+3) for i in range(5) for j in(0,1)],TINT);patte(0,7.7,4.56,.8,W)
def patte(x,y,z,s,m):
    el(x,y-.10*s,z,.30*s,.23*s,.06*s,m,n=10)
    for dx,dy,r in((-.33,.10,.115),(-.13,.27,.125),(.13,.27,.125),(.33,.10,.115)):el(x+dx*s,y+dy*s,z,r*s,r*1.25*s,.05*s,m,0,0,-dx*.9,8)
def ch_mur():
    R_=random.Random(7)
    for k,y in enumerate(range(7)):
        for i in range(9):
            x=-7.2+(i+(k%2)*.5)*1.75;yy=y*.98+.49
            if abs(x)<2.0 and yy<3.9-abs(x)*.6:continue
            if yy>6.6-1.0*abs(math.sin(x*.9+1))-max(0,x-3)*.9:continue
            pierre(R_,x,yy,0,1.72,.96,1.35)
    for i in range(9):a=math.pi*(i+.5)/9;pierre(R_,math.cos(a)*2.35,2.55+math.sin(a)*2.05,0,.78,.86,1.6,0,.04,'#b0a792');bpy.context.scene.objects[-1].name if 0 else None
    for k in S2:
        for y in range(3):pierre(R_,k*2.35,y*.9+.45,0,.9,.88,1.6,0,.04,'#b0a792')
    for i in range(10):mousse(R_,R_.uniform(-6.5,6),R_.choice([.98,1.96,2.94,3.92,4.9]),.62,R_.uniform(.35,.7))
    for i in range(7):s=R_.uniform(.4,.9);pierre(R_,R_.uniform(-6,7),s*.3,R_.uniform(1.6,3.2),s*1.3,s,s*1.1,R_.uniform(0,3),.6)
def ch_chat():
    # colosse : statue de chat assis, taillée et fendue
    R_=random.Random(2);c=K('#8f8b80',.9);c2=K('#a39c8d',.9);d=K('#5d5b55',.95)
    for i in range(3):bx((5.6-i*.7,.7,5.6-i*.7),(0,.35+i*.7,0),K(ST[i],.9),(0,.02*i,0),.10)
    B([(0,4.1,-.3,1.75,1.9,1.55),(0,5.9,.2,1.15,1.2,1.0),(-.95,2.9,.7,.8,.85,1.1),(.95,2.9,.7,.8,.85,1.1)],c,.16,3,900);B([(0,7.9,.55,1.35,1.12,1.12),(-.45,7.45,1.35,.52,.38,.42),(.45,7.45,1.35,.52,.38,.42)],c,.12,3,700)
    for k in S2:
        lat([(.62,-.1),(.42,.55),(0,1.25)],c,(k*.78,8.55,.35),(k*.25,1,0),7);tube([(k*.62,5.2,1.0),(k*.66,3.6,1.35),(k*.66,2.5,1.5)],.42,c,2,False,9);el(k*.66,2.35,1.85,.52,.34,.62,c2,n=10)
        el(k*.50,8.05,1.52,.27,.16,.12,K('#5fe8ff',.3,0,1),0,0,k*.18,10);tube([(k*.22,8.32,1.60),(k*.55,8.45,1.62),(k*.88,8.28,1.45)],.09,d,2,False,6)
    el(0,7.72,1.75,.17,.12,.10,d,n=8);tube([(1.2,2.6,-1.4),(2.3,2.5,-.6),(2.4,2.5,.7),(1.7,2.5,1.6)],.30,c,4,False,9)
    ring(1.22,.20,(0,6.75,.35),K('#c8842a',.4,.5),0,n=18,v=6);lat([(0,.08),(.34,.07),(.38,0)],K('#ffc23a',.3,.6),(0,6.45,1.55),(0,-.3,1),12)
    for i in range(16):a=R_.uniform(0,6.28);mousse(R_,math.cos(a)*R_.uniform(.9,1.5),R_.choice([2.1,5.2,8.85,3.2]),math.sin(a)*.9-.2,R_.uniform(.3,.6))
def ch_moulin():
    R_=random.Random(9);cylpierre(R_,0,0,2.5,7.4,8,1.23,0,((1.57,.8,0,2.6),));lat([(2.95,7.3),(2.4,8.6),(1.2,10.0),(0,10.7)],K('#b0472e',.8),(0,0,0),(0,1,0),14);lat([(3.1,7.1),(3.1,7.4),(2.6,7.5)],K('#6a4222',.85),(0,0,0),(0,1,0),14);w=K('#6a4222',.85)
    lat([(0,.7),(.4,.6),(.5,0)],w,(0,8.0,2.7),(0,0,1),10)
    for i in range(4):
        a=i*1.5708+.5;c,s=math.cos(a),math.sin(a);tube([(0,8.0,3.2),(c*5.2,8.0+s*5.2,3.2)],.11,w,1,False,6);nx,ny=-s,c;P=[(c*r+nx*q,8.0+s*r+ny*q,3.24) for r,q in((1.1,.1),(5.1,.1),(5.1,1.25),(1.1,1.25))];put(P+[(x,y,z-.05) for x,y,z in P],[(0,1,2,3),(7,6,5,4)],K('#efe6d2',.8),False)
        for r in(1.1,2.1,3.1,4.1,5.1):tube([(c*r+nx*.1,8+s*r+ny*.1,3.27),(c*r+nx*1.25,8+s*r+ny*1.25,3.27)],.045,w,1,False,4)
def bloc_t():
    # pierre unitaire de la tour qui s'effondre
    bx((1,1,1),(0,0,0),K('#8d887c',.9),bev=.07)
# ---------------------------------------------------------------- ville
def imm(w,d,H,seed,cols,etages=3.0,tint='#1a2040'):
    R_=random.Random(seed);m=K(tint,.35,.3);bx((w,H,d),(0,H/2,0),m,bev=.12);bx((w+.5,.8,d+.5),(0,.4,0),K('#0d1124',.4,.4),bev=.08)
    nx=max(3,int(w/1.55));nz=max(3,int(d/1.55));ny=int(H/etages*1.35);dy=(H-3)/ny
    for fx in range(4):
        n,hw,hd=(nx,w,d) if fx%2==0 else(nz,d,w)
        for j in range(ny):
            i=0
            while i<n:
                l=1 if R_.random()<.7 else min(2,n-i);on=R_.random()<.58
                x=-hw/2+(i+l/2)*hw/n;y=2.2+(j+.5)*dy;c=R_.choice(cols) if on else '#0b1024';q=(hw/n*l*.40,dy*.31);z=hd/2+.035;V=[(x-q[0],y-q[1],z),(x+q[0],y-q[1],z),(x+q[0],y+q[1],z),(x-q[0],y+q[1],z)]
                rot={0:lambda p:p,1:lambda p:(p[2],p[1],-p[0]),2:lambda p:(-p[0],p[1],-p[2]),3:lambda p:(-p[2],p[1],p[0])}[fx];put([rot(p) for p in V],[(0,1,2,3)],K(c,.35,0,1 if on else 0),False);i+=l
    return R_
def lis(w,d,y,c):
    for a,b in((1,0),(-1,0)):bx((.09,.16,d+.22),(a*(w/2+.07),y,0),K(c,.3,0,1),bev=0)
    for b in S2:bx((w+.22,.16,.09),(0,y,b*(d/2+.07)),K(c,.3,0,1),bev=0)
def ne_im0():
    imm(9,8,34,1,['#ffd98a','#ffe9b8','#8fd8ff']);lis(9,8,34.0,'#ff2fd0');lis(9,8,1.1,'#ff2fd0');bx((6,5,5.4),(0,36.4,0),K('#141a36',.35,.3),bev=.1);lis(6,5.4,38.8,'#21e0ff');tube([(0,38.8,0),(0,46,0)],.12,STEEL,1,False,6);el(0,46.2,0,.3,.3,.3,K('#ff3040',.3,0,1),n=8)
def ne_im1():
    imm(11,9,22,5,['#ff9ad8','#ffd98a','#b8a0ff'],tint='#241a44');lis(11,9,22.0,'#21e0ff');lis(11,9,11.6,'#21e0ff')
    # enseigne chat géante sur le toit
    for k in S2:tube([(k*2.6,22,3.2),(k*2.6,24.6,3.2)],.14,STEEL,1,False,6)
    c=K('#ff4fd8',.3,0,1);P=[(3.0*math.cos(a),28.0+2.7*math.sin(a),3.4) for a in[i/20*6.2832 for i in range(20)]];tube(P,.17,c,1,True,6)
    for k in S2:tube([(k*2.7,29.3,3.4),(k*2.5,32.4,3.4),(k*.95,30.7,3.4)],.17,c,1,False,6);tube([(k*1.6,28.5,3.4),(k*1.1,29.0,3.4),(k*.6,28.5,3.4)],.15,K('#ffe14a',.3,0,1),3,False,6);[tube([(k*1.4,27.5-.35*i,3.4),(k*3.9,27.7-.75*i,3.4)],.09,K('#21e0ff',.3,0,1),1,False,5) for i in(0,1)]
    tube([(-.7,27.2,3.4),(-.3,26.8,3.4),(0,27.2,3.4),(.3,26.8,3.4),(.7,27.2,3.4)],.13,K('#ffe14a',.3,0,1),3,False,6)
def ne_im2():
    imm(8,8,27,9,['#7ff0e0','#ffe9b8','#8fb8ff'],tint='#12283c');lis(8,8,27,'#3dff9a')
    for i in range(5):y=6+i*4.2;ring(6.6,.14,(0,y,0),K('#3dff9a' if i%2 else '#21e0ff',.3,0,1),0,n=30,v=5)
    lat([(3.4,27),(3.2,29.0),(1.6,31.2),(0,32)],K('#1b3a52',.2,.5),(0,0,0),(0,1,0),16);tube([(0,32,0),(0,37,0)],.1,STEEL,1,False,5)
def ne_holo():
    # panneau néon de rue
    for k in S2:tube([(k*2.3,-1,0),(k*2.3,6.4,0)],.16,STEEL,1,False,7)
    bx((6.6,3.3,.4),(0,5.2,0),K('#10142c',.3,.4),bev=.12);c=K('#21e0ff',.3,0,1);tube([(-3.1,3.75,.26),(3.1,3.75,.26),(3.1,6.65,.26),(-3.1,6.65,.26)],.08,c,1,True,6)
    patte(-1.9,5.2,.32,2.1,K('#ff4fd8',.3,0,1))
    for i,(l,cc) in enumerate(((2.9,'#ffe14a'),(2.3,'#3dff9a'),(2.7,'#ff4fd8'))):bx((l,.34,.1),(-.1+l/2,6.05-.75*i,.27),K(cc,.3,0,1),bev=.03)
def ne_kiosque():
    bx((4.2,2.9,3.0),(0,1.45,0),K('#1d1740',.35,.3),bev=.12);bx((4.7,.3,3.5),(0,3.0,0),K('#ff4fd8',.3,0,1),bev=.05);bx((3.5,1.15,.1),(0,1.75,1.52),K('#ffd98a',.3,0,1),bev=.02);bx((3.9,.16,.8),(0,1.05,1.75),STEEL,bev=.03)
    lat([(.0,0),(.75,0),(.85,.35),(.7,.6),(.55,.62)],K('#f0f2f8',.3),(0,3.2,.4),(0,1,0),16)
    for i in range(6):a=i*1.05;tube([(.45*math.cos(a),3.75,.4+.45*math.sin(a)),(.35*math.cos(a+.8),4.0,.4+.35*math.sin(a+.8)),(0,3.9,.4)],.09,K('#ffd36a',.4),3,False,6)
    for x in(-1.6,1.6):ring(.32,.05,(x,2.6,1.6),K('#21e0ff',.3,0,1),math.pi/2,n=14,v=5)
def laser_p():
    # borne laser (paire de part et d'autre)
    lat([(0,-1),(.62,-1),(.62,.1),(.45,.25),(.38,1.9),(.5,2.0),(.5,2.25),(.3,2.4),(0,2.42)],K('#2a3050',.25,.6),(0,0,0),(0,1,0),14)
    for y in(.62,1.12,1.62):ring(.43,.055,(0,y,0),K('#ff2440',.3,0,1),0,n=16,v=5)
    el(0,2.5,0,.2,.2,.2,K('#ffd02a',.3,0,1),n=10)
def laser_b():
    # faisceau unitaire le long de x (0..1)
    for y in(.62,1.12,1.62):
        n=8;vs=[(x,y+.055*math.sin(j/n*6.283),.055*math.cos(j/n*6.283)) for x in(0,1) for j in range(n)];put(vs,[(j,(j+1)%n,n+(j+1)%n,n+j) for j in range(n)],K('#ff3050',.3,0,1))
GAME=dict(ch_tour=ch_tour,ch_mur=ch_mur,ch_chat=ch_chat,ch_moulin=ch_moulin,bloc_t=bloc_t,ne_im0=ne_im0,ne_im1=ne_im1,ne_im2=ne_im2,ne_holo=ne_holo,ne_kiosque=ne_kiosque,laser_p=laser_p,laser_b=laser_b)
if A[0]=='shot':
    KIT_=A[1:] or [k for k in GAME if k[:3] in('ch_','ne_')];FN.update(GAME);H={'ch_tour':(16,6),'ch_mur':(17,3),'ch_chat':(14,5),'ch_moulin':(18,6),'ne_im0':(52,22),'ne_im1':(42,16),'ne_im2':(44,18),'ne_holo':(10,3.5),'ne_kiosque':(8,2)}
    exec("if 1:\n"+open('kit.py').read().split("if A and A[0]=='shot':\n")[1].split("if A and A[0]=='export'")[0].replace("nm in(A[1:] or KIT_)","nm in KIT_").replace("yc={","yc={'zz':0,**{k:v[1] for k,v in H.items()},").replace("VIEW.get(nm,((-3,-5,2.6),3.4))","((-H.get(nm,(6,1))[0]*.45,-H.get(nm,(6,1))[0]*1.1,H.get(nm,(6,1))[0]*.35),H.get(nm,(6,1))[0])"))
else:
    FN.update(GAME);SZ.update({k:2. for k in GAME});open('/home/claude/rallye/cartes.js','w').write('Object.assign(WLD,'+json.dumps({k:export(k) for k in GAME},separators=(',',':'))+');var TOUR='+open('/home/claude/jolt/tour.json').read()+';')
