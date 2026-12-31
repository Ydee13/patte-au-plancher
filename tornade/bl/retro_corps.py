# voitures carrées des années 70-80, bricolées pour la route : berline, break, GT
VI=mat('vitre',(.012,.016,.018),.10,0);PL2=mat('plast',(.030,.030,.032),.62,0);ORA=mat('orange',(.55,.17,.02),.35,0);TO=mat('tole',(.16,.155,.15),.55,.8,1.5)
gt=VAR=='gt';br=VAR=='break'
hc=.90 if gt else .965   # hauteur de ceinture
# bas de caisse
LO=[(-2.13,.78,.74,.38,.74),(-2.08,.85,.79,.31,hc-.10),(-1.75,.875,.80,.29,hc-.055),(-.75,.885,.815,.28,hc),(.8,.885,.815,.28,hc+.015),(1.5,.88,.805,.30,hc+.0),(2.02,.86,.79,.33,hc-.03),(2.10,.80,.74,.40,hc-.10)]
b=loft([(*s,8) for s in LO],P,64)
for y in(AV,AR):
    c=tour([(.475,-1.2),(.475,1.2)],BK,(0,y,.40),'X',44);cut(b,c)
lisse(b,32)
# élargisseurs d'aile rivetés
for k in S2:
    for y in(AV,AR):
        A=[(k*.895,y+.50*math.cos(a),.40+.50*math.sin(a)) for a in[pi*(-.06+1.12*i/16) for i in range(17)]];tube(A,.034,PL2,7)
        for a in(.3,.9,1.5,2.1,2.75):tour([(0,.0),(.016,.0),(.012,.012),(0,.014)],CH,(k*.918 if k>0 else -.918,y+.535*math.cos(a),.40+.535*math.sin(a)),'X',7)
# habitacle : base et toit
if gt:Zs=[(hc-.02,.775,-.62,1.86),(hc+.05,.765,-.55,1.72),(1.20,.68,-.18,1.02),(1.285,.635,-.06,.72),(1.315,.57,.02,.60),(1.325,.40,.12,.48)]
elif br:Zs=[(hc-.02,.785,-.74,2.05),(hc+.05,.775,-.68,2.03),(1.33,.68,-.33,1.86),(1.41,.645,-.24,1.80),(1.445,.58,-.16,1.72),(1.455,.40,-.05,1.55)]
else:Zs=[(hc-.02,.785,-.74,1.32),(hc+.05,.775,-.68,1.26),(1.33,.68,-.33,.92),(1.41,.645,-.24,.82),(1.445,.58,-.16,.74),(1.455,.40,-.05,.60)]
v=[];f=[];n=64
for z,w,y0,y1 in Zs:
    for i in range(n):
        a=2*pi*(i+.5)/n;c,s=math.cos(a),math.sin(a);e=8;v.append((w*math.copysign(abs(c)**(2/e),c),(y0+y1)/2+(y1-y0)/2*math.copysign(abs(s)**(2/e),s),z))
for j in range(len(Zs)-1):
    for i in range(n):a=j*n+i;d=j*n+(i+1)%n;f.append((a,d,d+n,a+n))
f+=[tuple(range(n))[::-1],tuple(range((len(Zs)-1)*n,len(Zs)*n))];cb=fin(msh(v,f),P);lisse(cb,30)
def I(z,q):
    for a,d in zip(Zs,Zs[1:]):
        if a[0]<=z<=d[0]:t=(z-a[0])/(d[0]-a[0]);return a[q]+(d[q]-a[q])*t
    return Zs[-1][q]
zb,zh=hc+.055,(1.225 if gt else 1.355)
def pan(P4,m=VI):fin(msh(P4,[tuple(range(len(P4)))]),m,False)
def joint(L,r=.011,m=PL2):tube(L,r,m,6,True)
# pare-brise et lunette
for q,s,bas,ha in((2,-1,zb,zh),(3,1,zb+(.03 if gt else 0),zh)):
    wb,wh=I(bas,1)-.10,I(ha,1)-.085;L=[(-wb,I(bas,q)+s*.012,bas),(wb,I(bas,q)+s*.012,bas),(wh,I(ha,q)+s*.012,ha),(-wh,I(ha,q)+s*.012,ha)];pan(L);joint([(x,y+s*.004,z) for x,y,z in L])
    if s>0 and not gt or gt and s>0:
        for i in range(5):t=(i+.5)/5;z=bas+(ha-bas)*t;w=wb+(wh-wb)*t;tube([(-w,I(z,q)+s*.045,z),(w,I(z,q)+s*.045,z)],.012,TO,5)
# grille soudée devant le pare-brise
for i in range(7):
    x=-.55+i*.183;tube([(x,I(zb,2)-.05,zb),(x*.9,I(zh,2)-.05,zh)],.008,TO,5)
tube([(-.62,I((zb+zh)/2,2)-.055,(zb+zh)/2),(.62,I((zb+zh)/2,2)-.055,(zb+zh)/2)],.009,TO,5)
# vitres latérales
yB=[(I(zb,2)+.16,.27),(.33,I(zb,3)-.20)] if gt else [(I(zb,2)+.17,.20),(.26,1.02)]+([(1.09,1.86)] if br else [])
for k in S2:
    for y0,y1 in yB:
        dy=I(zh,2)-I(zb,2);a0=y0+(dy if y0<0 else 0);a1=y1-((I(zb,3)-I(zh,3)) if (gt and y1>.4) or (not gt and not br and y1>.9) else 0);a1=max(a1,a0+.12)
        L=[(k*(I(zb,1)+.004),y0,zb),(k*(I(zb,1)+.004),y1,zb),(k*(I(zh,1)+.006),a1,zh),(k*(I(zh,1)+.006),a0,zh)];pan(L);joint(L,.010)
    # portières, baguettes, poignées
    D=[-.60,.23]+([] if gt else [1.05])
    for y in D:tube([(k*.889,y,.36),(k*.891,y,.62),(k*.83,y,hc)],.006,BK,5)
    tube([(k*.889,-.60,.36),(k*.889,D[-1],.36)],.006,BK,5)
    for y in D[1:]:bx((.028,.13,.030),(k*.868,y-.12,hc-.10),CH if not gt else PL2)
    tube([(k*.900,-.92,.60),(k*.902,.9,.61)],.018,PL2,6);tube([(k*.893,-.90,.70),(k*.893,.88,.71)],.006,CH,5)
    bx((.05,1.55,.10),(k*.86,-.02,.31),TO,bev=.012)
    bx((.13,.09,.10),(k*.93,-.52,hc+.10),PL2,bev=.02);pan([(k*.88,-.473,hc+.06),(k*.985,-.473,hc+.06),(k*.985,-.473,hc+.14),(k*.88,-.473,hc+.14)],CH);tube([(k*.80,-.5,hc+.02),(k*.88,-.52,hc+.08)],.014,PL2,5)
# capot : jonc, prise d'air, charnières
for k in S2:tube([(k*.70,-2.02,hc-.075),(k*.715,-1.4,hc-.028),(k*.725,-.80,hc+.004)],.006,BK,5)
tube([(-.72,-.80,hc+.006),(.72,-.80,hc+.006)],.006,BK,5)
if gt:
    bx((.46,.62,.09),(0,-1.30,hc+.0),PL2,(.045,0,0),.03);bx((.40,.03,.05),(0,-1.615,hc+.0),BK)
    bx((1.52,.20,.045),(0,2.02,hc+.13),PL2,(-.18,0,0),.02)
    for k in S2:bx((.05,.14,.14),(k*.62,2.0,hc+.05),PL2)
    for k in S2:bx((.17,1.32,.006),(k*.20,-1.42,hc-.020),BK,(.040,0,0),.001);
else:
    for k in S2:
        for q in range(4):bx((.20,.022,.012),(k*.38,-1.02+q*.05,hc-.008),BK,bev=.002)
# calandre et phares carrés
bx((1.50,.05,.20),(0,-2.125,.665),BK,bev=.012)
for i in range(6):bx((.86,.02,.012),(0,-2.155,.585+i*.031),CH,bev=.003)
tube([(-.76,-2.15,.565),(.76,-2.15,.565),(.76,-2.15,.765),(-.76,-2.15,.765)],.012,CH,6,True)
for k in S2:
    for x in((.52,.665) if gt or br else (.60,)):
        w=.125 if gt or br else .24;bx((w,.03,.145),(k*x,-2.15,.665),CH,bev=.012);bx((w-.03,.03,.115),(k*x,-2.163,.665),LP,bev=.012)
    bx((.07,.03,.12),(k*.795,-2.09,.665),ORA,bev=.01)
# feux arrière
for k in S2:
    bx((.36,.04,.16),(k*.60,2.095,hc-.21),PL2,bev=.01)
    for i in range(3 if gt else 2):bx((.10 if gt else .15,.03,.11),(k*((.48+i*.12) if gt else (.52+i*.17)),2.118,hc-.21),FR if i==0 or gt else ORA,bev=.008)
bx((1.56,.02,.012),(0,2.115,hc-.32),CH);tube([(-.70,1.42 if not gt else 1.90,hc+.012),(.70,1.42 if not gt else 1.90,hc+.012)],.006,BK,5)
# pare-chocs épais
for y,s in((-2.20,-1),(2.17,1)):
    bx((1.74,.13,.16),(0,y,.44),CH if not gt else PL2,bev=.03);bx((1.70,.05,.05),(0,y+s*.065,.44),PL2,bev=.012)
    for k in S2:bx((.10,.34,.12),(k*.86,y-s*.10,.44),PL2,bev=.02);bx((.08,.06,.20),(k*.40,y+s*.075,.45),PL2,bev=.015)
# bricolages : tôles boulonnées, galerie, sangles
bx((.02,.62,.30),(.893,.62,.50),TO,(0,0,0),.004);bx((.02,.46,.26),(-.893,-.18,.50),TO,(.06,0,0),.004)
for k,y0,y1 in((1,.36,.88),(-1,-.37,.01)):
    for y in(y0,y1):
        for z in(.39,.61):tour([(0,0),(.017,0),(.012,.012),(0,.014)],CH,(k*.905 if k>0 else -.919,y,z),'X',7)
if not gt:
    zr=Zs[-1][0]+.075;ya,yb=(-.05,1.70) if br else (-.06,.66)
    for k in S2:
        tube([(k*.56,ya,zr),(k*.56,yb,zr)],.014,DK,6)
        for y in(ya+.05,(ya+yb)/2,yb-.05):tube([(k*.56,y,zr),(k*.58,y,zr-.10)],.010,DK,5)
    m=7 if br else 4
    for i in range(m):y=ya+.04+(yb-ya-.08)*i/(m-1);tube([(-.56,y,zr),(.56,y,zr)],.010,DK,5)
    if br:hb=bx((.50,.46,.17),(-.18,.95,zr+.10),HY,(0,0,.08),.04);tour([(0,0),(.13,0),(.14,.02),(.14,.36),(.13,.38),(0,.38)],PR,(.28,1.35,zr+.01),'Z',18)
for k in S2:tour([(.030,-.14),(.040,-.14),(.040,.12),(.030,.12)],CH,(k*.50,2.18,.31),'Y',16)
tube([(.50,.3,.30),(.52,1.2,.28),(.50,2.1,.31)],.030,DK,8);bx((1.3,3.7,.05),(0,0,.32),DK);bx((1.2,.10,.10),(0,AV,.40),DK);bx((1.2,.12,.12),(0,AR,.40),DK)
tube([(.70,1.55,hc),(.71,1.60,1.45),(.70,1.72,2.0)],.005,DK,5)
