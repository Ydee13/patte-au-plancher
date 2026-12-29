# Nuage-chat et ses deux panneaux (demi-tour, retour sur la piste) ; face visible côté -z
import sys
A7=sys.argv[1:];sys.argv=['x'];exec(open('piege.py').read().split("def stalac():")[0]);A=A7
def nuage():
    c=K('#ffffff',.75);c2=K('#dfeaff',.8);pk=K('#ff9cc0',.5)
    B([(0,.05,0,.62,.40,.40),(-.55,-.08,.05,.42,.30,.34),(.55,-.08,.05,.42,.30,.34),(-.30,.30,.08,.36,.30,.30),(.30,.30,.08,.36,.30,.30),(-.92,-.18,.08,.24,.18,.22),(.92,-.18,.08,.24,.18,.22),(0,-.18,-.10,.55,.20,.34)],c,.10,4,900)
    for k in S2:
        lat([(.17,0),(.13,.13),(.05,.27),(0,.31)],c,(k*.33,.50,.05),(k*.28,1,0),12);lat([(.10,.0),(.07,.11),(0,.21)],pk,(k*.335,.52,-.06),(k*.28,1,-.10),8)
        el(k*.20,.14,-.37,.085,.125,.05,BLK,n=14);el(k*.18,.19,-.415,.032,.042,.02,W,n=8);el(k*.40,.0,-.36,.09,.055,.04,pk,n=10)
        for d in(-1,1):tube([(k*.46,-.02+.05*d,-.36),(k*.72,-.01+.11*d,-.36)],.014,NAVY,1,False,5)
    el(0,.03,-.41,.045,.032,.03,pk,n=10);tube([(-.10,-.05,-.395),(-.05,-.085,-.41),(0,-.05,-.415),(.05,-.085,-.41),(.10,-.05,-.395)],.018,NAVY,3,False,6)
    # pattes qui tiennent la perche
    for k in S2:el(k*.16,-.30,-.36,.13,.11,.12,c,n=14)
    tube([(0,-.22,-.40),(0,-.62,-.42)],.040,K('#ffc21a',.3),1,False,8)
def fond(col):
    lat([(0,-.07),(.72,-.07),(.80,-.03),(.80,.03),(.72,.07),(0,.07)],W,(0,-1.32,-.42),(0,0,-1),40);lat([(0,.08),(.66,.08),(.70,.05)],K(col,.35),(0,-1.32,-.42),(0,0,-1),40);lat([(0,.06),(.70,.05)],K(col,.35),(0,-1.32,-.42),(0,0,1),40)
def fl3(P,r,tip,d,both=True):
    """flèche en relief : corps P, pointe en tip direction d"""
    for z in((-.53,-.31) if both else(-.53,)):
        tube([(x,y-1.32,z) for x,y in P],r,W,4,False,8);t=Vector((d[0],d[1],0)).normalized();n=Vector((-t.y,t.x,0));c=Vector((tip[0],tip[1]-1.32,z));put([tuple(q+Vector((0,0,e))) for e in(-.06,.06) for q in(c+t*.30,c+n*.27,c-n*.27)],[(0,1,2),(5,4,3)]+[(i,(i+1)%3,3+(i+1)%3,3+i) for i in range(3)],W,True,.02)
def pan_u():fond('#e8202e');fl3([(.26,-.34),(.26,.10),(.19,.30),(0,.38),(-.19,.30),(-.26,.10),(-.26,-.02)],.085,(-.26,-.10),(0,-1))
def pan_f():fond('#1f6bff');fl3([(-.40,0),(-.1,0),(.12,0)],.10,(.16,0),(1,0))
GAME=dict(nuage=nuage,pan_u=pan_u,pan_f=pan_f)
if A[0]=='shot':
    KIT_=['n1','n2'];FN['n1']=lambda:(nuage(),pan_u());FN['n2']=lambda:(nuage(),pan_f());exec("if 1:\n"+open('kit.py').read().split("if A and A[0]=='shot':\n")[1].split("if A and A[0]=='export'")[0].replace("nm in(A[1:] or KIT_)","nm in KIT_").replace("yc={","yc={'n1':-.6,'n2':-.6,").replace("VIEW.get(nm,((-3,-5,2.6),3.4))","((-.8,6,.6),4.2)"))
else:
    FN.update(GAME);SZ.update({k:.5 for k in GAME});open('/home/claude/rallye/nuage.js','w').write('Object.assign(WLD,'+json.dumps({k:export(k) for k in GAME},separators=(',',':'))+');')
