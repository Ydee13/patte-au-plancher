# Interface : tableau de bord, boutons, molettes, interrupteurs, icônes. Vue de dessus (z vers l'œil)
import sys
A7=sys.argv[1:];sys.argv=['x'];exec(open('piege.py').read().split("def stalac():")[0]);A=A7
from PIL import Image,ImageFilter
RR=lambda w,h,q,n=9:[(sx*(w-q)+q*math.cos(a0+i*math.pi/2/n),sy*(h-q)+q*math.sin(a0+i*math.pi/2/n)) for sx,sy,a0 in((1,1,0),(-1,1,math.pi/2),(-1,-1,math.pi),(1,-1,1.5*math.pi)) for i in range(n+1)]
def prof(w,h,q,L_,m,top=True,bot=False,sm=True):
    """couches [retrait, z] : solide à profil constant autour d'un rectangle arrondi"""
    vs=[];n=40
    for d,z in L_:vs+=[(x,y,z) for x,y in RR(w-d,h-d,max(.012,q-d))]
    f=[(r*n+i,r*n+(i+1)%n,(r+1)*n+(i+1)%n,(r+1)*n+i) for r in range(len(L_)-1) for i in range(n)]
    if top:f.append(tuple((len(L_)-1)*n+i for i in range(n)))
    if bot:f.append(tuple(range(n))[::-1])
    return put(vs,f,m,sm)
NV=K('#17213f',.28,.35);NV2=K('#101935',.55);CH=K('#e6ebf5',.12,.95);OR=K('#ffc02a',.18,.75);BK=K('#0a0f20',.35);RB=K('#171b2b',.75)
def dome(w,h,q,col,z=.0,H=.16,r=.22):
    prof(w,h,q,[(0,z),(0,z+H*.45),(.02,z+H*.70),(.055,z+H*.90),(.11,z+H),(.17,z+H*1.02)],K(col,r));prof(w-.045,h-.045,q-.045,[(0,z+H*.80),(.05,z+H*.985),(.10,z+H*1.03)],K(col,r))
def panneau_():
    w=h=1.0;prof(w,h,.26,[(0,0),(0,.05),(.012,.085),(.035,.10),(.058,.085),(.07,.05)],CH,False);prof(w-.07,h-.07,.19,[(0,.03),(0,.055),(.014,.07),(.028,.055),(.030,.03)],OR,False);prof(w-.095,h-.095,.165,[(0,.02),(.0,.035),(.03,.02),(.035,.018)],NV)
    # surpiqûres et vis
    n=0
    for t in range(-9,10):
        for s in S2:
            for ax in(0,1):x,y=(t*.072,s*.83) if ax else(s*.83,t*.072);tube([(x-(.022 if ax else 0),y-(0 if ax else .022),.022),(x+(.022 if ax else 0),y+(0 if ax else .022),.022)],.0065,K('#ffb52e',.6),1,False,6)
    for a in S2:
        for b in S2:lat([(0,.030),(.030,.030),(.040,.018),(.042,0)],CH,(a*.80,b*.80,.015),(0,0,1),24);bx((.05,.009,.004),(a*.80,b*.80,.047),BK,(0,0,.6*a),0);
def bouton(c1,c2):
    w,h=1.0,.42;prof(w,h,.20,[(0,-.02),(0,.03),(.015,.05),(.035,.05),(.045,.03)],BK,False);prof(w-.03,h-.03,.175,[(0,0),(0,.07),(.012,.09),(.03,.09),(.04,.07)],CH,False);dome(w-.075,h-.075,.14,c1,.03,.15,.16);prof(w-.10,h-.10,.12,[(0,.10),(.03,.165),(.06,.185)],K(c2,.2))
def rail_():w,h=1.0,.36;prof(w,h,.34,[(0,0),(0,.05),(.015,.07),(.035,.07),(.05,.045),(.06,.0)],CH,False);prof(w-.05,h-.05,.29,[(0,.02),(.01,-.03),(.04,-.05)],K('#0b1228',.5))
def cle():w,h=1.0,.42;dome(w,h,.40,'#ff9a10',0,.22,.16);prof(w-.09,h-.09,.31,[(0,.17),(.05,.225),(.10,.235)],K('#ffc22e',.2))
def cadran():
    lat([(0,-.02),(.98,-.02),(1.0,.0),(1.0,.05),(.97,.08),(.93,.08),(.90,.05)],CH,(0,0,0),(0,0,1),96);lat([(0,.03),(.90,.03)],K('#0c1430',.45),(0,0,0),(0,0,1),96)
    for i in range(28):
        a=math.radians(225-i*10);r0,r1=(.70,.85);c,s=math.cos(a),math.sin(a);tube([(r0*c,r0*s,.045),(r1*c,r1*s,.045)],.017,K('#2a3a6e',.5),1,False,6)
def cadran_l():
    for i in range(28):
        a=math.radians(225-i*10);r0,r1=(.70,.85);c,s=math.cos(a),math.sin(a);tube([(r0*c,r0*s,.05),(r1*c,r1*s,.05)],.021,K(['#39e08a','#8fe04a','#ffd22a','#ff9a1e','#ff4a2e'][min(4,i*5//28)],.3,0,1),1,False,6)
def molette():
    n=30;P=[];lat([(.0,.0),(.98,.0),(1.0,.04),(.97,.10)],CH,(0,0,0),(0,0,1),96)
    vs=[];L_=[(.92,.06),(.92,.30),(.88,.40),(.80,.44)];N=n*6
    for r,z in L_:
        for i in range(N):a=i/N*6.28318;g=1-.035*(1+math.cos(i/6*6.28318))/2*(z<.42);vs.append((r*g*math.cos(a),r*g*math.sin(a),z))
    put(vs,[(k*N+i,k*N+(i+1)%N,(k+1)*N+(i+1)%N,(k+1)*N+i) for k in range(3) for i in range(N)],RB)
    lat([(.80,.44),(.77,.46),(.74,.44),(.72,.40)],OR,(0,0,0),(0,0,1),96);lat([(0,.42),(.45,.415),(.68,.40),(.725,.395)],K('#22305e',.22,.4),(0,0,0),(0,0,1),96)
    prof(.050,.17,.049,[(0,.39),(0,.46),(.02,.485)],K('#ffd22a',.3,0,1)).location.z  # repère
    for o in list(bpy.context.scene.objects)[-1:]:o.location=G(0,.50,0)
def inter(on):
    w,h=1.0,.56;prof(w,h,.54,[(0,-.02),(0,.06),(.02,.09),(.05,.09),(.07,.06),(.08,.0)],CH,False);prof(w-.07,h-.07,.47,[(0,.03),(.02,-.03),(.06,-.05)],K('#1fd07a' if on else '#1a2140',.35,0,0))
    x=.44 if on else -.44;lat([(0,.34),(.22,.335),(.34,.30),(.40,.22),(.41,.10),(.41,.0)],K('#fffaf0',.2),(x,0,0),(0,0,1),64);lat([(.42,.02),(.44,.05),(.42,.08)],OR,(x,0,0),(0,0,1),64)
    for d in(-.09,0,.09):tube([(x+d,-.13,.335),(x+d,.13,.335)],.018,K('#c9cfdd',.4),1,False,6)
# ---- icônes (vues de face, z vers l'œil)
def i_note():
    c=K('#ffcf2a',.18)
    for k in S2:el(k*.42-.05,-.56,0,.30,.22,.16,c,0,0,.35,24);tube([(k*.42+.20,-.50,0),(k*.42+.20,.55+.09*k,0)],.075,c,1,False,14)
    put([(x,y,z) for z in(-.09,.09) for x,y in((-.29,.44),(.695,.62),(.695,.90),(-.29,.72))],[(3,2,1,0),(4,5,6,7)]+[(i,(i+1)%4,4+(i+1)%4,4+i) for i in range(4)],c,True,.04)
def i_hp():
    c=K('#35b6ff',.18);bx((.34,.56,.34),(-.62,0,0),K('#1b57d8',.2),bev=.07);lat([(.24,-.5),(.26,-.46),(.66,.10),(.68,.16),(.60,.17),(.0,-.20)],c,(-.10,0,0),(1,0,.0),40);
    for r,w in((.50,.07),(.80,.075)):tube([(.12+r*math.cos(a),r*math.sin(a)*1.05,.05) for a in[i/8*1.9-.95 for i in range(9)]],w,K('#ffcf2a',.2),3,False,12)
def i_cle():
    c=K('#dfe6f3',.15,.85);t=.70;tube([(-.52,-.52,0),(.32,.32,0)],.15,c,1,False,14)
    P=[(.10,.52),(.30,.86),(.42,.66),(.52,.52),(.66,.42),(.86,.30),(.52,.10),(.20,.20)];vs=[]
    for z in(-.13,.13):vs+=[(x,y,z) for x,y in((.12,.30),(.16,.72),(.42,.92),(.46,.66),(.66,.46),(.92,.42),(.72,.16),(.30,.12))]
    put(vs,[tuple(range(8)),tuple(range(15,7,-1))]+[(i,(i+1)%8,8+(i+1)%8,8+i) for i in range(8)],c,True,.05);lat([(.10,-.16),(.25,-.16),(.27,0),(.25,.16),(.10,.16)],c,(-.62,-.62,0),(0,0,1),32);lat([(0,.02),(.12,.02)],BK,(-.62,-.62,0),(0,0,1),20)
def i_casque():
    c=K('#ff4232',.16);B([(0,.06,0,.70,.64,.62),(0,-.10,.04,.68,.50,.56)],c,.03,8,3000);loft([[.44,.52,.50,-.18,.26],[.58,.50,.46,-.16,.24],[.68,.40,.36,-.12,.19]],K('#1b2f66',.05,.2),3,40,4);tube([(0,.68,.26),(0,.74,0),(0,.66,-.3)],.11,W,4,False,10)
    for k in S2:lat([(0,.05),(.10,.045),(.12,0)],OR,(k*.68,.03,.12),(k,0,.1),20)
def i_pinceau():
    tube([(-.72,-.72,0),(-.1,-.1,0),(.10,.10,0)],lambda u:.085+.035*u,K('#ffae2a',.25),6,False,18);tube([(.06,.06,0),(.30,.30,0)],.15,CH,1,False,20);tube([(.28,.28,0),(.50,.52,0),(.62,.72,0),(.78,.88,0)],lambda u:(.17+.05*math.sin(u*3.1))*(1-u**3)+.01,K('#ff3f9a',.2),8,False,20);B([(-.05,-.72,.0,.34,.14,.14),(.28,-.66,.0,.16,.10,.10),(.55,-.75,0,.09,.07,.07)],K('#ff3f9a',.12),.02,6,900)
def i_diam():
    n=8;vs=[(.42*math.cos(i/n*6.283+.39),.40,.42*math.sin(i/n*6.283+.39)) for i in range(n)]+[(.78*math.cos(i/n*6.283),.12,.78*math.sin(i/n*6.283)) for i in range(n)]+[(0,-.78,0)];put(vs,[tuple(range(n))]+[(i,n+(i+1)%n,(i+1)%n) for i in range(n)]+[(i,n+i,n+(i+1)%n) for i in range(n)]+[(n+i,2*n,n+(i+1)%n) for i in range(n)],K('#4fe3ff',.04,.15),False)
def i_doigt():
    c=K('#ffd9b8',.5);tube([(.02,-.30,0),(.02,.52,.0)],.17,c,2,False,18);el(.02,.54,0,.17,.17,.17,c,n=16);B([(.10,-.42,0,.42,.34,.22),(.10,-.62,0,.34,.26,.20)],c,.03,8,1200);[el(.27+.17*i,-.10-.06*i,.04,.11,.16,.13,c,n=14) for i in range(2)];tube([(-.20,-.42,.06),(-.42,-.18,.08)],.12,c,2,False,14);el(-.42,-.18,.08,.12,.12,.12,c,n=12);el(.02,.60,.13,.085,.10,.05,K('#fff0e2',.25),n=12)
    for k in S2:put([(k*x+.02,y,z) for z in(.0,.09) for x,y in((.92,.55),(.62,.78),(.62,.32))],[(0,1,2),(5,4,3),(0,1,4,3),(1,2,5,4),(2,0,3,5)],K('#ffcf2a',.2),True,.03)
def i_plein():
    c=K('#39e08a',.2)
    for a in S2:
        for b in S2:
            tube([(a*.24,b*.24,0),(a*.58,b*.58,0)],.10,c,1,False,14);put([(a*x,b*y,z) for z in(-.10,.10) for x,y in((.86,.86),(.86,.34),(.34,.86))],[(0,1,2),(5,4,3),(0,1,4,3),(1,2,5,4),(2,0,3,5)],c,True,.04)
def i_vib():
    B([(-.36,.02,0,.36,.34,.22),(.36,.02,0,.36,.34,.22),(0,.10,0,.40,.24,.18),(-.55,-.36,0,.18,.26,.16),(.55,-.36,0,.18,.26,.16)],K('#f2f4fa',.25),.03,8,2400)
    for k in S2:lat([(0,.10),(.09,.09),(.12,.03),(.12,-.05)],RB,(k*.22,-.12,.18),(0,0,1),20);[tube([(k*r,-.22+.0*r,0),(k*(r+.07),.05,0),(k*r,.32,0)],.045,K('#ffcf2a',.2),4,False,10) for r in(.90,)]
    for d,c in(((0,.09),'#39e08a'),((.09,0),'#ff4232'),((0,-.09),'#35b6ff'),((-.09,0),'#ff8fd0')):el(.42+d[0],.16+d[1],.215,.042,.042,.03,K(c,.2),n=10)
    bx((.24,.075,.05),(-.42,.16,.21),BK,bev=.015);bx((.075,.24,.05),(-.42,.16,.21),BK,bev=.015)
def i_drap():
    tube([(-.62,-.92,0),(-.62,.90,0)],.065,CH,1,False,14);el(-.62,.94,0,.10,.10,.10,OR,n=14)
    for i in range(5):
        for j in range(4):
            f=lambda a,b:(-.56+.27*a,.84-.24*b-.06*math.sin(a*1.1),.12*math.sin(a*1.25));put([tuple(Vector(f(i+u,j+v))+Vector((0,0,z))) for z in(-.02,.02) for u,v in((0,0),(1,0),(1,1),(0,1))],[(3,2,1,0),(4,5,6,7)]+[(q,(q+1)%4,4+(q+1)%4,4+q) for q in range(4)],W if(i+j)%2 else BLK,True)
def i_globe():
    el(0,0,0,.72,.72,.72,K('#2f8bff',.18),n=48)
    for a in(0,.8,-.8):ring(.735,.028,(0,0,0),K('#dff0ff',.25),math.pi/2,0,64,8) if a==0 else tube([(.735*math.sin(a)*math.sin(t),.735*math.cos(t),.735*math.cos(a)*math.sin(t)) for t in[i/16*math.pi for i in range(17)]],.028,K('#dff0ff',.25),2,False,8)
    for y in(-.36,0,.36):r=math.sqrt(.735**2-y*y);tube([(r*math.cos(t),y,r*math.sin(t)) for t in[i/20*math.pi for i in range(21)]],.028,K('#dff0ff',.25),2,False,8)
    for x,y,c in((-.30,.30,'#ffcf2a'),(.34,-.05,'#ff4232'),(-.1,-.42,'#39e08a')):z=math.sqrt(.74**2-x*x-y*y);el(x,y,z,.12,.12,.10,K(c,.2),n=16)
def i_rouage():
    n=9;vs=[];O=[]
    for i in range(n):
        for d,r in((-.26,.62),(-.17,.86),(.17,.86),(.26,.62)):a=(i+d)/n*6.28318;O.append((r*math.cos(a),r*math.sin(a)))
    N=len(O);I_=[(.27*math.cos(i/N*6.28318-.18),.27*math.sin(i/N*6.28318-.18)) for i in range(N)];vs=[(x,y,z) for z in(-.16,.16) for x,y in O+I_];put(vs,[(i,(i+1)%N,N+(i+1)%N,N+i) for i in range(N)]+[(2*N+i,3*N+i,3*N+(i+1)%N,2*N+(i+1)%N) for i in range(N)]+[(i,2*N+i,2*N+(i+1)%N,(i+1)%N) for i in range(N)]+[(N+i,N+(i+1)%N,3*N+(i+1)%N,3*N+i) for i in range(N)],K('#ffb52a',.18,.35),True,.035);lat([(.27,.10),(.30,.20),(.40,.21),(.43,.16)],CH,(0,0,0),(0,0,1),40)
def i_coupe(c1,c2):
    m=K(c1,.16,.55);d=K(c2,.22,.45);lat([(0,-.30),(.13,-.30),(.17,-.24),(.40,-.06),(.56,.22),(.62,.56),(.64,.80),(.68,.84),(.66,.90),(.60,.90),(.56,.80),(.0,.70)],m,(0,0,0),(0,1,0),64);lat([(.60,.60),(.655,.60),(.665,.66),(.655,.72),(.60,.72)],d,(0,0,0),(0,1,0),64)
    lat([(.16,-.30),(.10,-.36),(.09,-.48),(.15,-.56),(.20,-.58)],m,(0,0,0),(0,1,0),40);lat([(0,-.56),(.34,-.56),(.38,-.62),(.38,-.66),(0,-.66)],d,(0,0,0),(0,1,0),48);bx((.44,.12,.34),(0,-.80,0),K('#2f55c8',.25),bev=.05)
    for k in S2:tube([(k*.58,.66,0),(k*.86,.68,0),(k*.92,.44,0),(k*.78,.16,0),(k*.44,.02,0)],.065,d,8,False,14)
    P=K('#fff8e6',.25);el(0,.20,.555,.19,.15,.09,P,n=22)
    for x,y in((-.25,.37),(-.09,.49),(.09,.49),(.25,.37)):el(x,y,(.625**2-x*x)**.5-.01,.078,.10,.07,P,n=16)
P_=dict(pan=(panneau_,1.02,1.02,512,512),bt_o=(lambda:bouton('#ff8a08','#ffb422'),1.02,.44,480,207),bt_b=(lambda:bouton('#1d4fd8','#3f86ff'),1.02,.44,480,207),bt_r=(lambda:bouton('#c8142a','#ff4a4a'),1.02,.44,480,207),seg=(rail_,1.02,.38,480,179),seg_on=(cle,1.02,.44,480,207),cad=(cadran,1.02,1.02,320,320),cad_l=(cadran_l,1.02,1.02,320,320),mol=(molette,1.03,1.03,300,300),sw1=(lambda:inter(1),1.02,.58,320,182),sw0=(lambda:inter(0),1.02,.58,320,182))
IC_=dict(or_=lambda:i_coupe('#ffb80f','#ff8a08'),argent=lambda:i_coupe('#c9d4ea','#8fa0c4'),bronze=lambda:i_coupe('#e08a4a','#a8522a'),note=i_note,hp=i_hp,cle=i_cle,casque=i_casque,pinceau=i_pinceau,diam=i_diam,doigt=i_doigt,plein=i_plein,vib=i_vib,drap=i_drap,globe=i_globe,rouage=i_rouage)
def lum(k=1):area((-2.4,2.8,4.6)and(-2.4,-4.6*0+2.8,4.6),2.2,0) if 0 else None
for nm in A or list(P_)+list(IC_):
    reset();MATS.clear();s=bpy.context.scene;ic=nm in IC_
    if ic:IC_[nm]();w=h=1.12;X=Y=256
    else:f,w,h,X,Y=P_[nm];f()
    for k,m in MATS.items():
        b=m.node_tree.nodes['Principled BSDF'].inputs;b['Coat Weight'].default_value=.7 if SPEC[k][1]<.5 else .0
        if SPEC[k][3]==1:b['Emission Strength'].default_value=1.1
    # G(x,y,z)=(x,-z,y) : l'œil est en -y Blender
    area((-2.2,-4.2,3.4),1.8,300 if not ic else 380);area((2.8,-3.4,.6),1.6,70 if not ic else 130,(.72,.85,1));area((0,-1.6,3.6),2.4,130,(1,.95,.85));area((0,-5,-3),3,50 if not ic else 90)
    cam((0 if not ic else -1.2,-8,.0 if not ic else 1.3),2*max(w,h),(0,0,0));s.cycles.samples=64;s.render.resolution_x=X;s.render.resolution_y=Y;s.render.filepath=os.path.abspath(f'o/u_{nm}.png');bpy.ops.render.render(write_still=True);a=Image.open(s.render.filepath).convert('RGBA')
    if ic:
        c=Image.new('RGBA',(296,296));c.paste(a,(20,20));al=c.split()[3].point(lambda v:255 if v>90 else 0)
        o=al.filter(ImageFilter.MaxFilter(9)).filter(ImageFilter.MaxFilter(5)).filter(ImageFilter.GaussianBlur(2)).point(lambda v:max(0,min(255,int((v-96)*4))));z=Image.new('RGBA',c.size,(16,22,46,255));z.putalpha(o);a=Image.alpha_composite(z,c).crop((8,8,288,288)).resize((160,160),Image.LANCZOS)
    a.save(f'/home/claude/rallye/ui/u_{nm}.webp',quality=90,method=6);print('ok',nm,flush=True)
