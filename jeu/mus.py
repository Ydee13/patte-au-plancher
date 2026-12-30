# compose un air original par circuit -> sco2.js  (motifs + accords, forme A A' B A'')
import random,json
MA=[0,2,4,5,7,9,11];MI=[0,2,3,5,7,8,10];HA=[0,2,3,5,7,8,11];DO=[0,2,3,5,7,9,10];MX=[0,2,4,5,7,9,10];LY=[0,2,4,6,7,9,11];PH=[0,1,4,5,7,8,10]
RY={'vif':[[1,0,1,1,0,1,1,0],[1,1,0,1,1,0,1,0],[1,0,1,0,1,1,1,0]],'calme':[[1,0,0,1,0,0,1,0],[1,0,1,0,1,0,0,0],[1,0,0,0,1,0,1,0]],'saute':[[1,0,1,0,1,0,1,1],[1,1,1,0,1,0,1,0],[1,0,0,1,1,0,1,0]],'marche':[[1,0,0,1,1,0,1,0],[1,0,1,1,1,0,1,0],[1,0,1,0,1,0,1,0]]}
P=[ # id, tonique, tempo, gamme, swing, son, rythme, accords A, accords B, notes permises
('halloween',-3,138,HA,.12,'orgue','saute',[0,0,3,4,0,5,4,0],[3,3,0,0,5,3,4,4],0),
('bonbon',5,150,MA,.14,'cloche','vif',[0,5,3,4,0,5,3,4],[3,4,2,5,3,4,0,4],0),
('cerisier',2,118,MA,.04,'pan','calme',[0,5,0,4,5,3,4,0],[5,2,3,0,5,2,4,4],1),
('pyramide',-1,132,PH,0,'twang','marche',[0,0,1,0,0,3,1,0],[3,3,0,0,5,4,1,0],0),
('lune',-4,126,LY,0,'neon','calme',[0,1,0,1,5,1,4,0],[3,4,5,1,3,4,1,1],0),
('ferme',4,158,MA,.16,'twang','vif',[0,0,3,0,0,3,4,0],[3,3,0,0,1,1,4,4],0),
('jungle',0,144,DO,.10,'pan','saute',[0,0,3,3,0,6,3,0],[2,2,3,3,5,6,0,4],1),
('ocean',3,120,LY,.06,'cloche','calme',[0,1,5,4,0,1,3,4],[5,2,3,0,1,1,4,4],0),
('foire',1,164,MA,.18,'brass','marche',[0,4,4,0,0,5,4,0],[3,0,4,0,3,0,1,4],0),
('savane',-2,140,MX,.08,'pan','vif',[0,3,0,6,0,3,4,0],[5,3,0,4,5,3,6,6],1),
('automne',-5,136,DO,.10,'brass','calme',[0,3,6,2,5,3,4,0],[5,6,0,0,5,6,4,4],0),
('pirate',-3,160,MI,.20,'brass','marche',[0,0,6,6,5,6,0,0],[2,6,0,4,2,6,4,4],0),
('aurore',2,130,MI,0,'cloche','calme',[0,5,2,6,0,5,6,0],[3,3,5,5,2,2,6,4],0),
('nuages',7,134,MA,.08,'pan','calme',[0,2,3,4,5,2,3,4],[3,4,0,5,3,4,1,4],0),
('jouets',5,162,MA,.10,'cloche','saute',[0,3,4,0,0,3,4,0],[5,1,4,0,5,1,4,4],0),
('chateau',-1,142,MX,.04,'brass','marche',[0,6,3,0,0,6,4,0],[5,3,6,0,5,3,4,4],0),
('champi',-2,128,DO,.06,'neon','calme',[0,3,0,3,5,6,3,0],[2,5,6,3,2,5,4,4],0),
('cristal',-4,136,MI,0,'neon','vif',[0,5,3,4,0,5,6,0],[2,6,3,5,2,6,4,4],0),
('dino',-6,146,DO,.06,'twang','saute',[0,0,3,0,6,3,4,0],[2,3,0,0,2,3,4,4],1),
('grece',4,154,PH,.06,'pan','vif',[0,0,1,1,3,1,0,0],[3,3,1,1,5,3,1,0],0),
('farwest',-3,150,MI,.14,'twang','saute',[0,0,6,0,5,6,4,0],[2,2,6,6,5,5,4,4],0),
('muraille',2,138,MA,0,'pan','marche',[0,5,0,4,5,1,4,0],[3,5,0,5,1,4,4,4],1),
('alien',-5,144,LY,0,'neon','saute',[0,1,0,1,0,1,5,4],[2,1,2,1,5,4,1,1],0),
('etoiles',0,166,MA,0,'neon','vif',[0,4,5,3,0,4,3,4],[5,3,0,4,5,3,4,4],0)]
PEN={0,1,2,4,5}
def fit(d,pen):
    if pen:
        while d%7 not in PEN:d-=1
    return d
def near(c,x,pen):return min((d for d in range(-1,12) if (d-c)%7 in(0,2,4) and(not pen or d%7 in PEN)),key=lambda d:(abs(d-x),d))
out={}
for id,r,b,sc,sw,st,ry,A,B,pen in P:
    R=random.Random(id+'7');pat=R.sample(RY[ry],2) if len(RY[ry])>1 else RY[ry]*2;con=[[R.choice((-1,1,1,2,-2)) for _ in range(8)] for _ in range(2)];con[1]=[-x if i%3 else x for i,x in enumerate(con[1])]
    def bar(k,c,x,cad=0,lo=0,hi=8):
        m=[None]*8;y=near(c,x,pen)
        if cad==2:m[0]=near(c,x,pen);m[4]=0 if c==0 else near(c,m[0]-1,pen);m[0]=m[0] if m[0]!=m[4] else fit(m[4]+2,pen);return m,m[4]
        for i in range(8):
            if not pat[k][i]:continue
            if i in(0,4):y=near(c,y+(con[k][i] if i else 0),pen)
            else:y=fit(y+(1 if con[k][i]>0 else -1),pen)
            if y>hi:y=near(c,hi-2,pen)
            if y<lo:y=near(c,lo+2,pen)
            m[i]=y
        if cad==1:
            for i in(5,6,7):m[i]=None
            m[4]=near(c,y,pen)
        return m,y
    M=[];x=R.choice((2,4))
    for q,(pr,lo,hi) in enumerate(((A,0,8),(B,4,11))):
        x=4 if q==0 else 7
        for i,c in enumerate(pr):
            cad=2 if i==7 and q==0 else 1 if i in(3,7) else 0
            m,x=bar(i%2 if i%4<2 else (i+(1 if q else 0))%2,c,x if i%4 else(4 if q==0 else 8),cad,lo,hi);M.append(m)
    M[15]=[near(4 if B[7]==4 else 0,4,pen),None,None,fit(5,pen),fit(4,pen),None,fit(2,pen),None]
    out[id]=dict(r=r,b=b,sc=sc,sw=sw,st=st,m=M,c=A+B)
open('sco2.js','w').write('/* airs des 24 nouveaux circuits, composés par mus.py */\nObject.assign(SCO,'+json.dumps(out,separators=(',',':'))+');\n')
print(len(out));print(out['pirate']['m'][:8])
