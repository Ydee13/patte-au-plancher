# Bloc mystère, objets et icônes des pouvoirs, manette tactile
import sys
A7=sys.argv[1:];sys.argv=['x'];exec(open('piege.py').read().split("def stalac():")[0]);A=A7
from PIL import Image,ImageFilter,ImageChops
Y1=K('#ffd21f',.22,.0);Y2=K('#ff9d0a',.25);R1=K('#ff2b2b',.2);R2=K('#c40f1e',.25);B1=K('#2b7bff',.2);B2=K('#1546c8',.25);N1=K('#20263f',.25,.2);P1=K('#7b35e8',.18);P2=K('#4d18a8',.2);W1=K('#ffffff',.25)
def patte(x,y,z,s,m,f=-1):
    el(x,y-.10*s,z,.30*s,.23*s,.16*s,m,n=16)
    for dx,dy,r in((-.33,.10,.115),(-.13,.27,.125),(.13,.27,.125),(.33,.10,.115)):el(x+dx*s,y+dy*s,z,r*s,r*1.25*s,.13*s,m,0,0,-dx*.9,12)
def point(s=1.,m=None,m2=None,z=0):
    """point d'interrogation dont le point est une patte de chat"""
    m=m or W1;P=[(-.27,.20),(-.25,.38),(-.10,.52),(.10,.52),(.26,.38),(.25,.20),(.10,.06),(.0,-.04),(0,-.17)];tube([(x*s,(y+.06)*s,z) for x,y in P],.108*s,m,3,False,10);el(-.27*s,.26*s,z,.108*s,.108*s,.108*s,m,n=10);el(0,-.11*s,z,.108*s,.108*s,.108*s,m,n=10);patte(0,-.40*s,z,.46*s,m2 or m)
def yeux(x,y,z,s,k_=.0):
    for k in S2:
        el(x+k*.22*s,y,z,.19*s,.24*s,.10*s,W1,n=16);el(x+k*.17*s,y-.03*s,z+.085*s,.09*s,.13*s,.05*s,BLK,n=12);el(x+k*.15*s,y+.03*s,z+.13*s,.030*s,.04*s,.02*s,W1,n=8)
        tube([(x+k*.04*s,y+.16*s,z+.12*s),(x+k*.22*s,y+.27*s,z+.12*s),(x+k*.42*s,y+.33*s,z+.06*s)],.055*s,N1,3,False,8)
def cage():
    # coins dorés
    for a in S2:
        for b in S2:
            for c in S2:
                p=Vector((a,b,c))*.60;el(p.x,p.y,p.z,.205,.205,.205,Y1,n=12);el(p.x*1.17,p.y*1.17,p.z*1.17,.085,.085,.085,W1,n=8)
def verre2():bx((1.38,1.38,1.38),(0,0,0),W1,bev=.24)
def qmark():point(1.12,W1,Y1)
def eclat():put([(-.16,-.12,0),(.18,-.05,.03),(.02,.2,0),(0,.02,.06),(0,.02,-.05)],[(0,1,3),(1,2,3),(2,0,3),(1,0,4),(2,1,4),(0,2,4)],W1,False)
def flammes(n,r0,L_,cols,R_=None):
    for i in range(n):
        a=i/n*6.283+.2;c=cols[i%len(cols)];x,y=math.cos(a)*r0,math.sin(a)*r0;l=L_*(1 if i%2 else .72);tube([(x*.75,y*.75,.15),(x*1.12,y*1.12,-.25),(x*.95,y*.95,-.25-l*.5),(x*.45+.08*math.sin(a*3),y*.45,-.25-l)],lambda u:.30*(1-u)**.75+.012,c,5,False,9)
def comete():
    O1=K('#ff7a10',.35,0,1);O2=K('#ffc21a',.35,0,1);O3=K('#ff3d0a',.35,0,1);n=22;vs=[]
    el(0,0,.05,.60,.60,.58,K('#5a2418',.55),n=20)
    R_=random.Random(3)
    for i in range(13):d=Vector((R_.gauss(0,1),R_.gauss(0,1),R_.gauss(-.3,1))).normalized();p=d*.54;B([(p.x,p.y,p.z+.05,.20,.18,.18)],K('#7a3520' if i%2 else '#43190f',.6),.14,2,26)
    for i in range(8):a=i*.785+.3;tube([(.60*math.cos(a),.60*math.sin(a),.12),(.64*math.cos(a+.25),.64*math.sin(a+.25),-.12),(.52*math.cos(a+.1),.52*math.sin(a+.1),-.38)],.045,O2,3,False,6)
    flammes(8,.60,1.5,[O1,O2,O3]);tube([(0,0,-.3),(0,0,-1.0),(0,0,-1.75)],lambda u:.42*(1-u)+.01,O2,4,False,10);yeux(0,.10,.52,.92)
def mine2():
    el(0,.62,0,.60,.60,.60,P1,n=22);ring(.605,.055,(0,.62,0),P2,n=26,v=7)
    for d in[(0,1,0)]+[(math.cos(a)*c,s,math.sin(a)*c) for s,c,n,o in((.42,.9,6,.52),(-.35,.93,6,0)) for a in[o+i/n*6.283 for i in range(n)] if not(s>0 and abs(math.cos(a))<.55 and math.sin(a)>0) and not(s<0 and abs(math.cos(a))<.3 and math.sin(a)>0)]:
        v=Vector(d).normalized();c=Vector((0,.62,0))+v*.56;lat([(.17,-.02),(.15,.06),(.05,.27),(0,.33)],Y1,tuple(c),tuple(v),10);lat([(.20,-.02),(.20,.03),(.15,.05)],N1,tuple(c),tuple(v),10)
    yeux(0,.70,.50,.95);tube([(-.18,.40,.54),(-.09,.45,.575),(0,.40,.585),(.09,.45,.575),(.18,.40,.54)],.035,N1,2,False,7)
def fusee():
    lat([(0,-.62),(.30,-.62),(.42,-.30),(.46,.10),(.40,.50),(.24,.86),(.10,1.04),(0,1.08)],W1,(0,0,0),(0,1,0),32);lat([(.405,.47),(.41,.50),(.25,.87),(.11,1.06),(0,1.11)],R1,(0,0,0),(0,1,0),32);lat([(.462,-.02),(.485,.02),(.485,.10),(.462,.14)],R1,(0,0,0),(0,1,0),32);lat([(.24,-.60),(.36,-.70),(.40,-.84),(.30,-.86)],N1,(0,0,0),(0,1,0),24)
    lat([(0,.05),(.20,.05),(.245,.02),(.25,-.05)],Y1,(0,.30,.40),(0,.12,1),24);lat([(0,.09),(.10,.08),(.165,.05)],K('#53c8ff',.08),(0,.30,.40),(0,.12,1),20);el(-.05,.36,.485,.05,.035,.02,W1,n=8)
    for a in(0,2.094,4.189):
        a+=.52;c,s=math.cos(a),math.sin(a);P=[(.36,-.02),(.80,-.42),(.86,-.84),(.62,-.74),(.34,-.60)];vs=[(c*x*q+s*d,y,s*x*q-c*d) for d,q in((-.075,1),(.075,1)) for x,y in P];put(vs,[tuple(range(5)),tuple(range(9,4,-1))]+[(i,(i+1)%5,5+(i+1)%5,5+i) for i in range(5)],R1,True,.05)
    for r,l,c in((.34,.95,'#ff5a0a'),(.24,.74,'#ffb01a'),(.13,.50,'#fff3a0')):lat([(0,0),(r*.7,-.02),(r,-.18),(r*.72,-l*.55),(0,-l)],K(c,.4,0,1),(0,-.80,.02 if r>.3 else .10 if r>.2 else .19),(0,1,0),18)
def bouclier():
    n=9;P=[(0,.86),(.36,.78),(.72,.80),(.74,.25),(.60,-.28),(.32,-.66),(0,-.88)];Q=[]
    for i in range(len(P)-1):
        for u in range(5):t=u/5;a,b,c,d=[Vector(P[max(0,min(len(P)-1,i+q))]) for q in(-1,0,1,2)];Q.append(.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t**3))
    Q.append(Vector(P[-1]));O=[(p.x,p.y) for p in Q]+[(-p.x,p.y) for p in Q[-2:0:-1]];n=len(O)
    def pl(s0,s1,z0,z1,m,b=.0):
        vs=[(x*s,y*s,z) for s,z in((s0,z0),(s0,z1-.06),(s1,z1)) for x,y in O]+[(0,0,z1+b)];put(vs,[(r*n+i,r*n+(i+1)%n,(r+1)*n+(i+1)%n,(r+1)*n+i) for r in range(2) for i in range(n)]+[(2*n+i,2*n+(i+1)%n,3*n) for i in range(n)]+[tuple(range(n))[::-1]],m,True)
    pl(1.04,.98,-.12,.10,Y1);pl(.86,.80,.0,.17,B1,.16);patte(0,.06,.36,1.05,W1)
def onde():
    lat([(.16,-.72),(.20,-.70),(.24,-.30),(.34,.05),(.56,.42),(.84,.66),(.90,.70),(.90,.76),(.82,.76),(.50,.50),(.2,.12),(0,.0)],Y1,(-.16,0,0),(1,.10,.30),36);lat([(.86,.68),(.93,.70),(.93,.77),(.86,.79)],R1,(-.16,0,0),(1,.10,.30),36);lat([(0,-.90),(.17,-.90),(.22,-.84),(.22,-.70),(.17,-.66)],R1,(-.16,0,0),(1,.10,.30),24);lat([(0,.30),(.17,.27),(.24,.12),(.2,0)],R1,(-.16,0,0),(1,.10,.30),20)
    tube([(-.40,-.18,.0),(-.44,-.52,.05),(-.26,-.62,.12),(-.12,-.34,.12)],.085,N1,5,False,10)
def ondes():
    for i,(r,c) in enumerate(((.52,'#35d6ff'),(.80,'#1f9cff'))):
        P=[]
        for t in range(-4,5):a=t/4*.62+.10;P.append((.52+.34*i+r*math.cos(a)*1.0,.12+r*math.sin(a)*1.25,.45));
        tube(P,lambda u:.085*max(.35,math.sin(u*math.pi)**.35),K(c,.2),3,False,10)
def case():
    # cadre de la case : or bombé, creux bleu avec rayons
    rr=lambda h,q:[(sx*(h-q)+q*math.cos(a0+i*math.pi/20),sy*(h-q)+q*math.sin(a0+i*math.pi/20)) for sx,sy,a0 in((1,1,0),(-1,1,math.pi/2),(-1,-1,math.pi),(1,-1,1.5*math.pi)) for i in range(11)]
    def ann(L_,m):
        n=44;vs=[(x,y,z) for h,q,z in L_ for x,y in rr(h,q)];put(vs,[(r*n+i,r*n+(i+1)%n,(r+1)*n+(i+1)%n,(r+1)*n+i) for r in range(len(L_)-1) for i in range(n)],m,True)
    ann([(1.0,.36,-.05),(1.0,.36,.05),(.985,.35,.13),(.94,.33,.19),(.89,.31,.19),(.85,.29,.13),(.84,.28,.03)],W1);ann([(.955,.335,.185),(.94,.33,.215),(.90,.315,.215),(.885,.31,.185)],Y1)
    vs=[(x,y,.02) for x,y in rr(.86,.29)];put(vs,[tuple(range(44))],K('#1c49c9',.4),False)
    for i in range(12):a=i/12*6.283;b=a+.262;L_=lambda t:min(.86/max(abs(math.cos(t)),abs(math.sin(t))),1.02);put([(0,0,.028)]+[(L_(t)*math.cos(t),L_(t)*math.sin(t),.028) for t in(a,a+.131,b)],[(0,1,2),(0,2,3)],K('#2f74ff',.4),False)
def socle():
    # base du manche : anneau et flèches
    lat([(.0,0),(.86,.0),(.90,.05),(.90,.10)],K('#1b2440',.35),(0,0,-.05),(0,0,1),64);ring(.95,.075,(0,0,.06),W1,math.pi/2,0,72,12);ring(.95,.035,(0,0,.125),B1,math.pi/2,0,72,8)
    for k in S2:put([(k*x,y,z) for z in(.03,.10) for x,y in((.80,0),(.58,.22),(.58,-.22))],[(0,1,2),(3,4,5),(0,1,4,3),(1,2,5,4),(2,0,3,5)],Y1,False,.02)
def manche():
    lat([(0,.36),(.30,.35),(.54,.30),(.68,.19),(.72,.04),(.70,-.06)],B1,(0,0,0),(0,0,1),64);lat([(.70,-.06),(.76,-.04),(.77,.02),(.72,.06)],W1,(0,0,0),(0,0,1),64);patte(0,.02,.33,.92,W1)
GAME=dict(bl_cage=cage,bl_verre=verre2,bl_q=qmark,eclat=eclat,comete=comete,mine2=mine2)
IC=dict(turbo=(fusee,(.9,.5,6),3.0,(0,-.28,0),.42),comete=(comete,(-2.6,1.4,5.4),2.35,(.20,.02,-.30),-.10),piege=(mine2,(.6,1.6,6),1.95,(0,.68,0),0),bulle=(bouclier,(-.9,.4,6),2.05,(0,0,0),-.10),onde=(lambda:(onde(),ondes()),(-.5,.8,6),2.85,(.52,.04,.1),0),slot2=(case,(0,0,6),2.08,(0,0,0),0),st_b=(socle,(0,-.6,6),2.16,(0,0,0),0),st_k=(manche,(0,-.7,6),1.66,(0,0,0),0))
if A[0]=='export':
    FN.update(GAME);SZ.update({k:.5 for k in GAME});open('/home/claude/rallye/blocs.js','w').write('Object.assign(WLD,'+json.dumps({k:export(k) for k in GAME},separators=(',',':'))+');')
if A[0]=='game':
    KIT_=GAME;FN.update(GAME)
if A[0]=='ic':
    for nm in(A[1:] or IC):
        reset();MATS={};f,v,w,tg,roll=IC[nm];f();s=bpy.context.scene
        for k,m in MATS.items():
            b=m.node_tree.nodes['Principled BSDF'].inputs;b['Coat Weight'].default_value=.8;b['Coat Roughness'].default_value=.04
            if SPEC[k][3]==1:b['Emission Strength'].default_value=.75
        area((-3.4,-4.6,5),2.6,560);area((4.5,-3,1.5),2.2,190,(.75,.86,1));area((0,3.2,4),3,420,(1,.95,.85));area((0,-5,-4),3,90)
        cam((tg[0]+v[0],-tg[2]-v[2],tg[1]+v[1]),w,(tg[0],-tg[2],tg[1]));s.camera.rotation_euler.rotate_axis('Z',roll);s.cycles.samples=48;s.render.resolution_x=s.render.resolution_y=512;s.view_settings.look='None';s.render.filepath=os.path.abspath(f'o/ic_{nm}.png');bpy.ops.render.render(write_still=True)
        a=Image.open(f'o/ic_{nm}.png').convert('RGBA');q=np.array(a).astype(float) if 'np' in globals() else None
        import numpy as np2
        q=np2.array(a).astype(float);g=q[...,:3].mean(-1,keepdims=True);q[...,:3]=np2.clip(g+(q[...,:3]-g)*1.18,0,255);a=Image.fromarray(q.astype('uint8'))
        if nm not in('slot2','st_b','st_k'):
            c=Image.new('RGBA',(576,576));c.paste(a,(32,32));al=c.split()[3].point(lambda v:255 if v>90 else 0)
            def dil(im,r):
                for _ in range(r//4):im=im.filter(ImageFilter.MaxFilter(9))
                return im.filter(ImageFilter.GaussianBlur(3)).point(lambda v:max(0,min(255,int((v-96)*4))))
            o1=dil(al,12);o2=dil(al,24);z=Image.new('RGBA',c.size,(20,26,52,0));z.paste((255,255,255,255),(0,0),o2);z.putalpha(o2);n=Image.new('RGBA',c.size,(20,26,52,255));n.putalpha(o1);z=Image.alpha_composite(z,n);a=Image.alpha_composite(z,c);a=a.crop((8,8,568,568))
        a.resize((256,256),Image.LANCZOS).save(f'/home/claude/rallye/ui/{nm if nm[:2]=="st" or nm=="slot2" else "p_"+nm}.webp',quality=90,method=6);print('ok',nm,flush=True)
