# pouvoirs version sérieuse : plus d'yeux ni de jouets. python3 pouv2.py
import sys
sys.argv=['x','rien'];src=open('pouv.py').read();exec(src.split("GAME2=dict(")[0])
def yeux(*a,**k):pass
exec(src[src.index("GAME2=dict("):].split("if A[0]=='export'")[0]) if 0 else None
F9='#ff5a10'
def cable():
    c=K('#8b939f',.35,.85);c2=K('#5d6570',.4,.8);el(0,0,0,.78,.78,.78,K('#23272f',.6,.4),n=16)
    for k,(ax,ay) in enumerate(((0,0),(.9,.5),(1.7,1.1),(.5,2.1),(2.4,.3))):
        R_=Matrix.Rotation(ax,3,'X')@Matrix.Rotation(ay,3,'Z')
        for j in(-1,0,1):h=j*.2;r=math.sqrt(.80**2-h*h)+.012;tube([tuple(R_@Vector((r*math.cos(t),h,r*math.sin(t)))) for t in[i/14*TAU for i in range(14)]],.075,c if (j+k)%2 else c2,1,True,4)
    for i in range(10):
        a=i*2.39996;y=1-2*(i+.5)/10;r=math.sqrt(1-y*y);d=Vector((r*math.cos(a),y,r*math.sin(a)));lat([(.10,-.05),(0,.28)],K('#c9ced6',.25,.9),tuple(d*.80),tuple(d),6)
def missile(c='#d8dce2',c2=F9,feu=1):
    m=K(c,.3,.3);lat([(0,-1.0),(.34,-1.0),(.40,-.9),(.40,.35),(.33,.70),(.18,1.0),(0,1.14)],m,(0,0,0),(0,0,1),24);lat([(.41,.30),(.415,.34),(.415,.46),(.40,.48)],K(c2,.35),(0,0,0),(0,0,1),24);lat([(.41,-.55),(.415,-.52),(.415,-.40),(.41,-.36)],K('#23272f',.4),(0,0,0),(0,0,1),24)
    for i in range(4):
        a=i*math.pi/2+math.pi/4;d=Vector((math.cos(a),math.sin(a),0));s=Vector((-d.y,d.x,0))
        for P in([(.36,-.45),(.84,-.95),(.84,-1.15),(.34,-.98)],[(.36,.20),(.60,.0),(.60,-.12),(.36,-.05)]):
            vs=[tuple(d*r+s*e+Vector((0,0,z))) for e in(-.025,.025) for r,z in P];put(vs,[(0,1,2,3),(7,6,5,4)]+[(i_,4+i_,4+(i_+1)%4,(i_+1)%4) for i_ in range(4)],K('#23272f',.4,.3),False)
    if feu:
        for r,l,cc in((.32,1.1,'#ff4a08'),(.20,.8,'#ffb01a')):lat([(0,0),(r*.8,-.03),(r,-.2),(r*.7,-l*.55),(0,-l)],K(cc,.4,0,1),(0,0,-.98),(0,0,1),14)
def huile():B([(0,.02,0,1.0,.10,.85),(.85,.02,.35,.50,.09,.42),(-.80,.02,-.30,.52,.09,.48),(-.45,.02,.75,.42,.09,.36),(.40,.02,-.80,.40,.09,.34),(1.25,.02,-.35,.20,.08,.18),(-1.2,.02,.45,.18,.08,.17)],K('#0a0b10',.04,.3),.04,8,1500)
def mine3():
    el(0,.62,0,.60,.52,.60,K('#23272f',.4,.6),n=22);ring(.60,.06,(0,.62,0),K('#5d6570',.35,.85),n=26,v=7)
    for d in[(0,1,0)]+[(math.cos(a)*c,s,math.sin(a)*c) for s,c,n,o in((.42,.9,6,.52),(-.35,.93,6,0)) for a in[o+i/n*6.283 for i in range(n)]]:
        v=Vector(d).normalized();c=Vector((0,.62,0))+Vector((v.x*.56,v.y*.49,v.z*.56));lat([(.12,-.02),(.10,.12),(.0,.13)],K('#8b939f',.3,.85),tuple(c),tuple(v),10);lat([(.07,.12),(.06,.19),(0,.21)],K('#ff3018',.3,0,1),tuple(c),tuple(v),10)
def nuage(c1='#3b4150',c2='#596174'):B([(0,.05,0,.62,.46,.46),(-.62,-.10,0,.46,.36,.38),(.62,-.10,0,.46,.36,.38),(-.30,.38,0,.42,.36,.36),(.36,.32,.02,.40,.34,.36),(0,-.22,.1,.70,.26,.36)],K(c1,.8),.035,10,2600)
G5=dict(comete=comete,mine2=mine3,px_lait=huile,px_pelote=cable,px_souris=missile,px_poisson=lambda:missile('#3a4048','#d9a41a',0),px_orage=nuage)
FN.update(G5);SZ.update({k:.5 for k in G5});W={k:export(k) for k in G5}
p='/home/claude/rallye/blocs.js';s0=open('/home/claude/rallye_avant_adulte/blocs.js').read();open(p,'w').write(s0+'/*P5*/Object.assign(WLD,'+json.dumps(W,separators=(',',':'))+');')
