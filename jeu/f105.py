exec(open('f24.py').read().split("op('p1.js')")[0])
import re
def rx(a,b,n=1):
    global s;assert s.count(a)==n,(s.count(a),a[:90]);s=s.replace(a,b)
op('asm.py')
rx('"mix(vec3(l),c,.90);c=','"mix(vec3(l),c,sa);c=')
rx("CT=1\n","CT=1\n");rx("assert P.count('c*c*(3.-2.*c),.22)')==1;","assert P.count('c*c*(3.-2.*c),.22)')==1;P=rr(P,'uw:{value:0},lite','sa:{value:.9},uw:{value:0},lite');P=rr(P,'tm,ex,uw,lite;','tm,ex,uw,lite,sa;');")
op('maps2d.js')
def bloc(k,f):
    global s
    i=s.index("nv('%s'"%k);j=s.find("\nnv('",i+5);j=len(s) if j<0 else j;s=s[:i]+f(s[i:j])+s[j:]
def bon(b):
    b=b.replace('Royaume des bonbons','Vieille confiserie')
    b=re.sub(r"sky:\[\[.*?\]\],cl:\.5","sky:[[.74,.50,.44],[.36,.36,.50],[.12,.15,.30],[1,.62,.4],[1,.84,.70]],cl:.75",b);b=b.replace('fog:[0xf4b4cc,.0008]','sa:.56,fog:[0xb08a88,.0012]').replace('sun:[0xfff0dc,5.0]','sun:[0xffc898,4.6]').replace('hemi:[0xb8d0ff,0xff9cc0,.95]','hemi:[0x8f9cc4,0xa07880,.85]')
    return b
def jou(b):
    b=b.replace('Chambre à jouets','Grenier oublié')
    b=re.sub(r"sky:\[\[.*?\]\],cl:\.5","sky:[[.66,.62,.56],[.40,.46,.54],[.18,.24,.34],[1,.8,.6],[1,.94,.86]],cl:.85",b);b=b.replace('fog:[0xf0e4d0,.0008]','sa:.36,fog:[0xa8a49a,.0014]').replace('sun:[0xfff0d8,5.4]','sun:[0xffe8cc,4.4]').replace('hemi:[0xc8e0ff,0xf0c890,1.05]','hemi:[0xa8b4c8,0x9a8c78,.85]')
    return b
s=s.replace('Planète gluante','Planète toxique')
bloc('bonbon',bon);bloc('jouets',jou)
for k,v in(('foire',.72),('nuages',.8),('etoiles',.78),('champi',.85)):bloc(k,lambda b:b.replace(' ea:',' sa:%g,ea:'%v,1))
assert s.count('sa:')==6,s.count('sa:')
op('p3.js');rx("n:'Coupe Gourmande'","n:'Coupe des Vallées'")
op('')
