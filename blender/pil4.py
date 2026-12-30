# 20 pilotes : un corps et un casque communs (couleurs posées dans le jeu) + un signe distinctif par pilote
import sys;MODE=sys.argv[1:]
src=open('pilotes.py').read().replace("ID_=sys.argv[1:];","")
exec(src)
_K=K
def K(c,r=.6,m=0,k=0):
    if isinstance(c,str) and c[0]=='@':return _K('#ffffff',r,m,1.7+.1*int(c[1]))
    return _K(c,r,m,k)
A1,A2,A3='@1','@2','@3';AC='#aab1bc'
def rond(r=.12,x=.24,y=.30,z=-.06,e=.04,d=.55,c=A1,ci=A2):
    def f():
        for k in S2:
            n=Vector((k*.12,.15,1)).normalized();p=Vector((k*x,y,z));lat([(0,-e*.6),(r*.8,-e*.6),(r,-e*.2),(r,e*.4),(r*.86,e*.7),(r*.70,e*.35),(0,e*.25)],K(c,.25,.15),tuple(p),tuple(n),20);lat([(0,e*.42),(r*.66,e*.42)],K(ci,.4),tuple(p),tuple(n),16)
    return f
def lamef(P,x=.012,c=A2,bev=.004):
    """lame verticale au milieu du casque, contour (y,z)"""
    n=len(P);put([(s*x,y,z) for s in(-1,1) for y,z in P],[tuple(range(n)),tuple(range(n,2*n))[::-1]]+[(i,n+i,n+(i+1)%n,(i+1)%n) for i in range(n)],K(c,.3,.2),True,bev)
def corne(P,r,c=AC,k=1,m=.7):tube([(k*x,y,z) for x,y,z in P],lambda u:r*(1-u)**.8+.004,K(c,.25,m),5,False,10)
def lames(L,c=A2,w=.05):
    """plumes ou crinière : (x,y,z, dx,dy,dz, longueur)"""
    for x,y,z,dx,dy,dz,l in L:
        for k in((1,-1) if x>.001 else (1,)):
            b=Vector((k*x,y,z));d=Vector((k*dx,dy,dz)).normalized();s=d.cross(Vector((0,0,1)) if abs(d.z)<.8 else Vector((1,0,0))).normalized();t=d.cross(s);put([tuple(b+s*w),tuple(b-s*w),tuple(b+t*w*.45),tuple(b-t*w*.35),tuple(b+d*l)],[(0,2,4),(2,1,4),(1,3,4),(3,0,4),(0,3,1,2)],K(c,.3,.15),False)
def oreil(*a,**k):f=oreilles(*a,**k);return lambda:f(A1,A2,A3)
def et(*F):return lambda:[f() for f in F]
def led(x,y,z,c,r=.03):[el(k*x,y,z,r,r,r,K(c,.3,0,1),n=10) for k in((1,-1) if x else (1,))]
ORN=dict(
 bruno=rond(.095,.225,.315,-.05,.045),
 lila=oreil(.46,.085,.16,.115,-.08,-.62),
 piko=lambda:(lamef([(.33,.14),(.44,.0),(.52,-.22),(.46,-.44),(.30,-.34),(.36,-.12)]),lames([(.10,.36,-.02,.35,1,-1.1,.20)],A3,.035)),
 mino=oreil(.20,.10),
 drago=lambda:([corne([(.17,.30,-.02),(.24,.42,-.12),(.27,.50,-.30),(.24,.55,-.48)],.055,AC,k) for k in S2],[lamef([(.36-.03*i*i*.4,.10-.14*i),(.47-.03*i*i*.5,-.04-.15*i),(.33-.035*i*i*.5,-.05-.14*i)],.014,A2) for i in range(4)]),
 zip=lambda:([lat([(.0,.0),(.09,.0),(.10,.03),(.07,.055),(.0,.055)],K(AC,.25,.9),(k*.325,.04,-.05),(k,0,0),20) for k in S2],tube([(.20,.32,-.12),(.23,.52,-.20),(.23,.68,-.26)],.010,K(CO,.4),3,False,6),led(0,0,0,'#5ff5e0',.001),el(.23,.69,-.262,.024,.024,.024,K('#5ff5e0',.3,0,1),n=10),lamef([(.34,.16),(.41,.10),(.41,-.20),(.33,-.26)],.05,A2,.012)),
 groin=et(oreil(.13,.09,.75,.22,-.02,.35),lambda:[corne([(.17,-.20,.40),(.215,-.14,.46),(.215,-.04,.485)],.026,'#e6dcc4',k,.1) for k in S2]),
 coa=lambda:[(el(k*.17,.335,.10,.095,.085,.10,K(A1,.2,.15),n=16),lat([(0,.055),(.05,.05),(.068,.02),(.07,-.02)],K('#101722',.05,.8),(k*.17,.352,.155),(k*.1,.25,1),16),ring(.068,.012,(k*.17,.353,.160),K(A2,.3),1.35,n=18,v=6)) for k in S2],
 mimi=rond(.165,.275,.345,-.08,.028),
 koko=rond(.135,.335,.215,-.05,.05),
 margot=lambda:[(corne([(.27,.24,-.04),(.42,.27,-.03),(.50,.36,.0),(.50,.47,.03)],.050,'#d9d2c2',k,.15),lat([(.06,-.02),(.065,.03),(.05,.045)],K(AC,.3,.9),(k*.285,.245,-.04),(k,.25,0),14)) for k in S2],
 bao=rond(.105,.225,.315,-.05,.05,c='#15161c',ci=A3),
 tina=lambda:[pat((.335,.355,.40),a-16,a+16,e,e+21,A2 if (i+j)%2 else A3,.3,.2,0,.010,4,3,th=.022) for j,e in enumerate((8,33,58)) for i,a in enumerate((142,180,218))],
 momo=et(rond(.10,.365,.07,-.03,.045),lambda:lamef([(.35,.12),(.43,.05),(.45,-.15),(.38,-.33),(.27,-.36)],.022,A2)),
 roxy=et(oreil(.27,.115,.40,.20,-.05,-.30),lambda:None),
 hugo=et(oreil(.24,.055,.95,.20,.04,-.55),lambda:lames([(.12,.34,-.10,.5,1,-1.3,.17),(.05,.36,-.16,.1,1,-1.4,.17)],A2,.035)),
 leon=lambda:lames([(.33*math.sin(t),.02+.35*math.cos(t),-.10-.05*(i%2),1.0*math.sin(t),1.0*math.cos(t),-1.0,.27-.05*(i%2)) for i in range(9) for t in[i/8*2.45]],A2,.062),
 bouh=lambda:(lames([(.0,.33,-.18,0,.35,-1,.42),(.13,.26,-.22,.25,.25,-1,.34),(.22,.10,-.24,.35,.0,-1,.28)],A2,.075)),
 zork=lambda:[(tube([(k*.13,.34,-.02),(k*.20,.50,-.06),(k*.27,.60,-.16)],.013,K(AC,.3,.8),4,False,7),el(k*.275,.605,-.17,.034,.034,.034,K('#7dff4a',.3,0,1),n=10)) for k in S2],
 stella=lambda:(tube([(0,.30,.20),(0,.48,.34),(0,.66,.47)],lambda u:.050*(1-u)+.004,K('#d8b25a',.2,.95),6,False,10),lamef([(.36,.04),(.46,-.10),(.44,-.38),(.27,-.42),(.33,-.18)],.016,A2)))
FN['b_pil']=lambda:tronc(A1,A2,A3,1);FN['h_pil']=lambda:casque(A1,A2,A3,lambda *a:None);FN['b_pil_f']=far(FN['b_pil']);FN['h_pil_f']=far(FN['h_pil'])
for k,f in ORN.items():FN['h_o_'+k]=f
if __name__=='__main__':
    W={}
    for k in['b_pil','h_pil','b_pil_f','h_pil_f']+['h_o_'+k for k in ORN]:SZ[k]=.9;W[k]=export(k)
    json.dump(W,open('pil.json','w'),separators=(',',':'));open('/home/claude/rallye/pilotes.js','w').write('Object.assign(WLD,'+json.dumps(W,separators=(',',':'))+');');print(os.path.getsize('pil.json')//1024,'Ko')
