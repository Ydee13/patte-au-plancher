# parachutes sérieux : mêmes identifiants, nouvelles voiles. python3 w4.py voiles|export
import sys,re
sys_A=sys.argv[1:];sys.argv=["x"]
W3S=open('w3.py').read();exec(W3S.split("\nGV=dict(")[0]);A=sys_A
import colorsys
WS=open('world.py').read()
GL=re.search(r"^def glider\(.*?(?=^def |^[A-Z#])",WS,re.M|re.S).group(0)
_K=K
def teinte(f,pal,tout=0):
    """redonne à un modèle existant une palette de compétition"""
    def g():
        global K
        vu={}
        def K(c,*a,**k):
            if not isinstance(c,str):return _K(c,*a,**k)
            r=[int(c[i:i+2],16)/255 for i in(1,3,5)];h,s,v=colorsys.rgb_to_hsv(*r)
            if s<.32 and not tout or c in('#1b2440',):return _K(c,*a,**k)
            if c not in vu:vu[c]=pal[len(vu)%len(pal)]
            return _K(vu[c],*a,**k)
        try:f()
        finally:K=_K
    return g
def para(pal,span=2.35,ch=1.55,ef=.42,fl=1.42,sw=.32):
    s=GL.replace('def glider','def _gl').replace('span=2.35','span=%g'%span).replace('1.55*(1-.42*','%g*(1-%g*'%(ch,ef)).replace('3.55-1.42*','3.55-%g*'%fl).replace('-.32*abs(s)','-%g*abs(s)'%sw)
    ns={}
    def f():exec(s,globals());_gl()
    return teinte(f,pal)
def sym(a,b,n=15):return [b if (abs(i-7)in a) else None for i in range(n)]
def liv(base,**k):
    """palette de 15 caissons : k = {couleur: distances au centre}"""
    P=[base]*15
    for c,d in k.values():
        for i in range(15):
            if abs(i-7) in d:P[i]=c
    return P
def rigide(P,c,c2,th=.11,dih=.10,y0=2.9,deriv=None,moteurs=(),bandes=(),fus=None,led=None):
    """aile rigide : P = demi-contour (x,z) du nez à la queue"""
    def f():
        y=lambda x,z:y0+dih*abs(x);H=P+[(-x,z) for x,z in P[::-1] if x>.001];aile(H,K(c,.32,.25),y,th,1)
        zs=[q[1] for q in P];cz=(max(zs)+min(zs))/2
        for a,b,m in bandes:
            for k in S2:Q=[(P[0],a)]
            for k in S2:
                def bord(x,av):
                    v=[]
                    for i in range(len(P)-1):
                        (x0,z0),(x1,z1)=P[i],P[i+1]
                        if abs(x1-x0)>1e-6 and min(x0,x1)-1e-9<=x<=max(x0,x1)+1e-9:v.append(z0+(z1-z0)*(x-x0)/(x1-x0))
                    return (max(v)-.05 if av else min(v)+.05) if v else 0
                R=[];
                for x in(a,b):R+=[(k*x,y(x,0)+th*1.0,bord(x,1)),(k*x,y(x,0)+th*1.0,bord(x,0))]
                put(R+[(q[0],q[1]-.05,q[2]) for q in R],[(0,1,3,2),(4,6,7,5),(0,2,6,4),(1,5,7,3)],K(m,.35,.2),False)
        if deriv:
            for x,z,h,l,inc in deriv:
                for k in((1,-1) if x else (1,)):
                    B0=[(k*x,y(x,0)+.02,z+l/2),(k*x,y(x,0)+.02,z-l/2),(k*(x+inc*h),y(x,0)+h,z-l*.62),(k*(x+inc*h),y(x,0)+h,z-l*.15)];put([(a+e*.018,b,d) for e in(-1,1) for a,b,d in B0],[(0,1,2,3),(7,6,5,4),(0,4,5,1),(1,5,6,2),(2,6,7,3),(3,7,4,0)],K(c2,.35,.2),False)
        for x,z,r,l in moteurs:
            for k in((1,-1) if x else (1,)):
                yy=y(x,0)-.02;lat([(r*.80,-l*.5),(r*.95,-l*.42),(r,-l*.1),(r,l*.3),(r*.9,l*.5),(r*.78,l*.5),(r*.72,l*.2),(0,l*.18)],K('#3a3f49',.3,.8),(k*x,yy,z),(0,0,1),20);lat([(0,-l*.44),(r*.72,-l*.44)],K('#ff7a1a',.4,0,3),(k*x,yy,z),(0,0,1),16)
        if fus:
            r,z0,z1=fus;tube([(0,y0+.02,z0),(0,y0+.05,z0-.25),(0,y0+.05,(z0+z1)/2),(0,y0+.03,z1)],lambda u:r*(math.sin(min(1,u*3+.12)*1.5708))*(1-.55*max(0,u-.45)/.55),K(c2,.3,.25),12,False,12);el(0,y0+r*.72,z0-.42,r*.55,r*.55,.30,K('#101722',.05,.8),n=12)
        for k in S2:
            if led:x,z=led;el(k*x,y(x,0)+.06,z,.05,.04,.08,K('#ff3a2a' if k>0 else '#30ff6a',.3,0,3),n=8)
            fil(k,(k*.62,y0-.05,.35));fil(k,(k*.62,y0-.05,-.45))
        poignees()
    return f
def drone():
    c=K('#23272f',.4,.4);el(0,2.95,-.1,.42,.16,.52,c,n=18);el(0,3.02,.18,.22,.12,.24,K('#101722',.05,.8),n=12)
    for sx in S2:
        for z,q in((.75,1),(-.95,1)):
            p=(sx*1.25,2.98,z);tube([(sx*.25,2.96,-.1+(z+.1)*.3),(sx*.8,2.98,-.1+(z+.1)*.7),p],.055,c,3,False,8);ring(.66,.05,p,K('#ff6a1a',.35) if z>0 else K('#c9ced6',.35),n=30,v=8);lat([(0,-.06),(.11,-.06),(.12,.08),(.05,.13),(0,.13)],STEEL,p,(0,1,0),14)
            for i in range(3):
                a=i*2.094+.4*sx;put([(p[0]+math.cos(a+d)*r,p[1]+h,p[2]+math.sin(a+d)*r) for r,d,h in((.08,-.3,.06),(.60,-.14,.05),(.60,.14,.09),(.08,.3,.10))],[(0,1,2,3)],K('#3a3f49',.4),False);tube([(p[0]+math.cos(a)*.60,p[1]-.02,p[2]+math.sin(a)*.60),(p[0],p[1]-.03,p[2])],.018,c,1,False,5)
    for k in S2:
        for z in(.3,-.5):fil(k,(k*.3,2.84,z))
        el(k*.16,2.95,.40,.05,.035,.03,K('#dff2ff',.2,0,3),n=8)
    poignees()
def croix(c,c2):
    """parachute cruciforme de freinage"""
    def f():
        h=lambda x,z:3.75-.30*(x*x+z*z)**.95*.72
        for ax in(0,1):
            for lay in(0,1):
                n=16;q=4
                for b,(a0,a1) in enumerate(((-1,-.62),(-.62,-.2),(-.2,.2),(.2,.62),(.62,1))):
                    vs=[]
                    for i in range(7):
                        for j in range(q+1):
                            u=2.05*(a0+(a1-a0)*i/6);v=.62*(-1+2*j/q);x,z=(u,v) if not ax else(v,u);vs.append((x,h(x,z)-.03*lay+.02*ax+.05*math.cos(v*2.4),z*.92-.15))
                    F=[(i*(q+1)+j,(i+1)*(q+1)+j,(i+1)*(q+1)+j+1,i*(q+1)+j+1) for i in range(6) for j in range(q)];put(vs,F if (lay^ax) else [g[::-1] for g in F],K(c if b%2==0 else c2,.45))
        for x,z in((2.05,.6),(2.05,-.6),(.6,2.05),(.6,-2.05)):
            for k in S2:fil(k,(k*x,h(x,z),z*.92-.15))
        poignees()
    return f
O_='#e0560f';N_='#1b1e25';G_='#c4c9d2';R_='#b3202a';B_='#1c3f86';Y_='#d9a41a';V_='#4a5a3a'
def dirige():v_dirigeable()
GV=dict(
 ballons=para(liv(N_,a=('#eceef2',(0,)),b=(O_,(1,)))),
 papillon=rigide([(0,1.45),(.35,1.05),(2.45,-.75),(2.35,-1.0),(1.55,-.62),(.95,-1.05),(.45,-.72),(0,-1.1)],'#2a2e37','#2a2e37',.10,.05,bandes=((1.5,1.75,O_),)),
 biplan=teinte(v_biplan,[R_,'#e9dfc8']),
 pizza=para(liv(R_,a=('#eceef2',(2,5))),2.05,1.75,.12,1.05,.05),
 ovni=drone,
 dragon=teinte(v_dragon,['#1b1e25','#5e1016','#2a2e37','#8b1a22']),
 papier=rigide([(0,1.7),(.12,1.5),(1.75,-1.2),(1.68,-1.32),(.6,-1.05),(0,-1.2)],'#dfe3e9',N_,.08,.14,bandes=((.55,.72,B_),(.80,.88,R_)),deriv=((1.45,-1.05,.45,.5,.15),)),
 cerf=teinte(v_cerf,[N_,O_,'#c4c9d2','#3a3f49','#e9dfc8']),
 pluie=croix(B_,'#eceef2'),
 feuille=para(['#4a5a3a','#3b4830','#5c6644','#2f3a28','#6d6a48','#4a5a3a','#3b4830','#5c6644','#2f3a28','#4a5a3a','#6d6a48','#3b4830','#4a5a3a','#5c6644','#3b4830'],2.2,1.6,.3),
 nuage=para(liv('#eceef2',a=('#5fa3c9',(1,)),b=(B_,(4,7))),2.75,1.30,.55,1.55,.45),
 souris=rigide([(0,1.25),(.30,.95),(.75,.55),(2.35,.35),(2.45,.10),(2.35,-.05),(.85,-.35),(.42,-.75),(.55,-1.35),(0,-1.2)],'#454b56',O_,.10,.08,deriv=((.42,-1.05,.50,.55,.3),),moteurs=((.95,.10,.17,.9),),bandes=((1.75,1.95,'#c4c9d2'),),led=(2.4,.1)),
 tapis=para(liv('#6b1219',a=(Y_,(3,6)),b=('#e9dfc8',(0,))),2.1,1.7,.06,1.0,.0),
 helice=teinte(v_helice,[O_,'#23272f','#3a3f49']),
 raie=rigide([(0,1.15),(.45,1.0),(1.1,.55),(1.9,.05),(2.6,-.65),(1.75,-.55),(1.0,-.85),(.42,-1.15),(0,-1.55)],'#12465a','#0c2f3d',.15,.09,bandes=((1.25,1.36,'#7fd0de'),),deriv=((.55,-.85,.36,.45,.5),),led=(2.5,-.55)),
 dirigeable=teinte(v_dirigeable,['#8a919c','#2a2e37','#3a3f49',R_]),
 plumes=v_plumes,
 banane=para(liv(Y_,a=(N_,(0,3,6))),1.75,1.75,.25,1.1,.1),
 etoile=croix(N_,Y_),
 livre=teinte(v_delta,['#eceef2',B_,N_,R_]),
 coeur=croix(R_,'#eceef2'),
 poisson=rigide([(0,.75),(.25,.62),(2.75,.18),(2.85,.02),(2.7,-.10),(.30,-.22),(.12,-1.6),(.70,-1.75),(.68,-2.0),(0,-2.0)],'#e8eaee',B_,.07,.10,deriv=((0,-1.75,.62,.6,0),),fus=(.17,1.45,-2.05),bandes=((2.2,2.5,B_),),led=(2.75,.05)),
 chat=para(liv('#15161c',a=('#5a35a8',(1,2)),b=('#c4c9d2',(6,))),2.5,1.45,.5,1.5,.38),
 montgo=teinte(v_montgo,['#2a2e37','#8a919c',O_,'#c4c9d2'],1),
 toucan=rigide([(0,2.0),(.10,1.6),(.28,.9),(.55,.35),(1.95,-.75),(1.95,-1.05),(.75,-.95),(.65,-1.2),(1.0,-1.55),(1.0,-1.75),(0,-1.5)],'#8f1f26',N_,.09,.03,deriv=((.42,-1.15,.62,.7,.25),),moteurs=((.20,-1.35,.15,.7),),fus=(.16,1.9,-1.5),bandes=((1.4,1.62,'#e8eaee'),),led=(1.92,-.85)),
 delta=teinte(v_delta,[O_,N_,'#c4c9d2',N_]),
 rond=teinte(v_rond,['#4a5a3a','#5c6644','#4a5a3a','#39452d','#5c6644','#39452d']))
VO=para(liv('#23262e',a=(O_,(0,1)),b=('#eceef2',(2,)),c=(O_,(7,))))
DR2={}
for k,f in GV.items():FN['v_'+k]=f
FN['glider']=VO
S9=W2S[W2S.index("if A and A[0] in('voiles'"):].replace("H='2.6',ZM='2.4',RY='750',W='5.9'","H='3.0',ZM='3.0',RY='750',W='6.2'")
if A and A[0]=='voiles' and 'glider' in A:GV['glider']=VO;FN['v_glider']=VO
if A and A[0]=='export':R={k:export(k) for k in['glider']+['v_'+k for k in GV]};json.dump(R,open('world4.json','w'),separators=(',',':'));print(os.path.getsize('world4.json')//1024,'KB',max((len(v.get('i','')) if isinstance(v,dict) else 0,k) for k,v in R.items()))
elif A:exec(S9)
