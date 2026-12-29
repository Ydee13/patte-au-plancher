import sys,os
A=sys.argv[1:];sys.argv=['x','none']
exec(open('mk.py').read().split("J={'turbo'")[0]);EXP=None
import numpy as np
R=random.Random()
class Me:
    def __init__(s):s.v=[];s.f=[];s.c=[];s.n=0
    def add(s,vs,fs,c):
        b=s.n;s.v+=vs;s.n+=len(vs)
        for f in fs:s.f.append(tuple(b+i for i in f));s.c.append(c)
    def tube(s,P,rad,c,k=6,rib=0,cf=None):
        vs=[];n=len(P);up=None
        for i,p in enumerate(P):
            p=Vector(p);t=(Vector(P[min(n-1,i+1)])-Vector(P[max(0,i-1)])).normalized()
            if up is None:up=t.orthogonal().normalized()
            up=(up-t*up.dot(t)).normalized();w=t.cross(up);r=rad(i/(n-1)) if callable(rad) else rad
            for j in range(k):a=j/k*6.28318;q=r*(1-(rib if j%2 else 0));vs.append(tuple(p+(up*math.cos(a)+w*math.sin(a))*q))
        for i in range(n-1):s.add(vs[i*k:(i+2)*k],[(j,(j+1)%k,k+(j+1)%k,k+j) for j in range(k)],cf(i/(n-1)) if cf else c)
        s.add(vs[-k:],[tuple(range(k))],cf(1) if cf else c)
    def blob(s,c,r,col,sq=.45,k=7,h=4):
        c=Vector(c);vs=[(c.x,c.y,c.z+r*sq)]
        for i in range(1,h):
            for j in range(k):a=j/k*6.283+i*.4;t=i/h*math.pi*.62;q=1+R.uniform(-.18,.18);vs.append((c.x+r*q*math.sin(t)*math.cos(a),c.y+r*q*math.sin(t)*math.sin(a),c.z+r*sq*math.cos(t)))
        fs=[(0,1+j,1+(j+1)%k) for j in range(k)]
        for i in range(h-2):fs+=[(1+i*k+j,1+(i+1)*k+j,1+(i+1)*k+(j+1)%k,1+i*k+(j+1)%k) for j in range(k)]
        s.add(vs,fs,col)
    def make(s,w):
        x=np.array(s.v);lo,hi=x[:,0].min(),x[:,0].max();k=min(1,w*.95/(hi-lo));x*=k;lo*=k;hi*=k;x[:,0]+=max(0,-w*.475-lo)-max(0,hi-w*.475);s.v=x.tolist()
        me=D.meshes.new('t');me.from_pydata(s.v,[],s.f);o=D.objects.new('t',me);bpy.context.collection.objects.link(o);a=me.attributes.new('col','FLOAT_COLOR','FACE');x=np.ones((len(s.c),4),'f4');x[:,:3]=np.array(s.c);a.data.foreach_set('color',x.ravel());me.polygons.foreach_set('use_smooth',[True]*len(s.f));return o
def L(h):
    v=[int(h[i:i+2],16)/255 for i in(1,3,5)];return np.array([x/12.92 if x<=.04045 else((x+.055)/1.055)**2.4 for x in v])
def J(c,a=.2):return tuple(np.clip(c*(1+R.uniform(-a,a)),0,1))
def pine(m,v):
    H=15.0;W=[2.55,2.2,2.7,2.35][v];m.tube([(0,0,0),(.03,0,H*.5),(0,0,H*.97)],lambda u:.26*(1-u)+.02,tuple(L('#4a3326')),8);N=230
    sn=L('#eef2fa')
    for i in range(N):
        t=(i+R.random())/N;z=H*.985-(t**1.02)*(H-1.3);a=i*2.39996+R.uniform(-.3,.3);l=(.16+W*t**.86)*(.62+.52*R.random())*(.88+.12*math.sin(t*34+v));dr=.20+.35*t;d=Vector((math.cos(a),math.sin(a),0));sd=Vector((-d.y,d.x,0));n=max(4,int(l*5.5));P=[]
        for k in range(n+1):f=k/n;P.append(Vector((0,0,z))+d*l*f+Vector((0,0,l*(.10*f-dr*f*f*.95+.10*f**4))))
        m.tube([tuple(p) for p in P],lambda u:.028*(1-u)*(.6+l*.3)+.006,tuple(L('#3b2a20')),4);b=.65+.5*R.random();g=L('#2f6a3e')*b*1.25 if R.random()<.7 else L('#467a44')*b*1.25
        for k in range(1,n+1):
            f=k/n;p=P[k];w=(.20+l*.30*(1-f*.72))*(.8+R.random()*.4)
            for e in(-1,1):
                tw=p+(sd*e*.82+d*.55)*w+Vector((0,0,-w*(.18+.3*R.random())));ax=(tw-p);al=ax.length;ax.normalize();pr=ax.cross(Vector((0,0,1))).normalized();nn=max(4,int(al*17))
                for q in range(nn):
                    s=(q+.5)/nn;c=p+ax*al*s
                    for e2 in(-1,1):
                        nl=.20*(1.1-s*.5)*(.8+R.random()*.5);t2=c+pr*e2*nl*.8+ax*nl*.75+Vector((0,0,-.03+R.uniform(-.05,.02)));o=ax*.026;m.add([tuple(c-o),tuple(c+o),tuple(t2)],[(0,1,2)],J(g,.25))
                if R.random()<.50:
                    ns=1+int(al*2.2)
                    for q in range(ns):s=(q+R.random())/ns;c=p+ax*al*s;m.blob((c.x,c.y,c.z-.015),(.085+.10*R.random())*(1.05-s*.4)*(1+.35*t),J(sn,.05),.42,6,3)
            if R.random()<.85:m.blob(tuple(p+Vector((0,0,-.01))),(.10+.09*R.random())*(1+.45*t)*(1.1-f*.4),J(sn,.05),.45,7,3)
    m.blob((0,0,H*.99),.10,tuple(sn),1.4)
    for i in range(7):a=i*.9;m.blob((math.cos(a)*.35,math.sin(a)*.35,-.05),.5,tuple(sn),.5)
def leaflet(m,c,dr,up,l,w,col,droop=.25):
    dr=dr.normalized();s=dr.cross(up).normalized();a=c+dr*l*.45+up*l*.05;b=c+dr*l-Vector((0,0,l*droop));m.add([tuple(c),tuple(a+s*w-up*w*.35),tuple(b),tuple(a-s*w-up*w*.35),tuple(a)],[(0,1,4),(1,2,4),(2,3,4),(3,0,4)],col)
def palm(m,v):
    if v==3:
        for i in range(130):
            a=R.random()*6.283;l=.9+R.random()*1.7;el_=.35+R.random()*1.0;d=Vector((math.cos(a),math.sin(a),0));P=[];n=9
            for k in range(n+1):f=k/n;P.append(d*l*f*math.cos(el_)*1.15+Vector((0,0,l*(math.sin(el_)*1.35*f-.62*f*f))))
            g=L(['#4e8a2c','#6aa636','#3c7426'][i%3]);vs=[];w=.075+R.random()*.05;s=Vector((-d.y,d.x,0))
            for k,p in enumerate(P):q=w*math.sin(math.pi*min(1,k/n*.85+.15));vs+=[tuple(p+s*q),tuple(p-Vector((0,0,q*.5))),tuple(p-s*q)]
            c=J(g,.2);m.add(vs,[(k*3+j,k*3+j+1,k*3+j+4,k*3+j+3) for k in range(n) for j in range(2)],c)
        for i in range(26):
            a=R.random()*6.283;r=.3+R.random()*1.1;z=.9+R.random()*.8;c=Vector((math.cos(a)*r,math.sin(a)*r,z*(1.1-r*.35)));hc=L(['#ff4f7a','#ffd23a','#ff7a2e'][i%3])
            for q in range(5):b=q*1.2566;leaflet(m,c,Vector((math.cos(b),math.sin(b),.4)),Vector((0,0,1)),.17,.07,tuple(hc),.1)
            m.blob(tuple(c),.035,tuple(L('#fff0a0')),1)
        return
    H=[9.6,8.9,8.2][v];ln=[-1.5,1.2,.5][v];tr=lambda t:Vector((ln*(t*t-.45),.25*math.sin(t*2),H*t));n=54
    for i in range(n):
        t=i/n;a=tr(t);b=tr((i+1)/n);r=.255-.10*t+(.09*(1-t*9) if t<.11 else 0);c=L('#a08663')*(.72+.4*R.random());m.tube([tuple(a),tuple(a+(b-a)*.75),tuple(b)],lambda u:r*(1.10-.16*u),tuple(c),12)
    top=tr(1)
    for i in range(30):
        a=i*2.39996;q=i/30;el_=1.45-2.0*q+R.uniform(-.12,.12);l=(3.3+R.random()*.7)*(.82 if q<.15 else 1);d=Vector((math.cos(a),math.sin(a),0));N=34;P=[]
        for k in range(N+1):f=k/N;P.append(top+Vector((0,0,.12))+d*l*(f*math.cos(el_*.75)*1.02-.10*f**3)+Vector((0,0,l*(math.sin(el_)*f*.95-.58*f*f*(1.1 if q<.6 else .75)))))
        dead=q>.90;base=L('#5f9a34')*(1.12-.35*q) if not dead else L('#a5803c');m.tube([tuple(p) for p in P],lambda u:.042*(1-u)+.008,tuple(L('#9aa64a') if not dead else L('#8a6a34')),5)
        for k in range(3,N+1):
            f=k/N;tg=(P[k]-P[k-1]).normalized();sd=tg.cross(Vector((0,0,1)));sd=sd.normalized() if sd.length>.05 else Vector((-d.y,d.x,0));up=sd.cross(tg).normalized();ll=.98*math.sin(math.pi*min(1,f*.86+.13))**.7+.12
            for e in(-1,1):
                for h in(0,.5):leaflet(m,P[k]-(P[k]-P[k-1])*h,sd*e+tg*(.55+.5*f)+up*(.10)+Vector((0,0,-.18-R.random()*.25)),up,ll*(.85+R.random()*.25),.036,J(base*(1.0+.25*f),.16),.32)
    for i in range(9):a=i*.698;m.blob((top.x+math.cos(a)*.26,top.y+math.sin(a)*.26,top.z-.18-.12*(i%2)),.17,tuple(L('#7a5230')),1.0,10,6);m.blob((top.x+math.cos(a)*.26,top.y+math.sin(a)*.26,top.z-.20-.12*(i%2)),.165,tuple(L('#5f3f24')),-1.0,10,6)
def cactus(m,v):
    g=L('#5f8a48')
    def col(P,r):
        k=26;Q=[]
        for i in range(len(P)-1):
            a,b=Vector(P[i]),Vector(P[i+1]);n=max(2,int((b-a).length/.12))
            for q in range(n):Q.append(a+(b-a)*q/n)
        Q.append(Vector(P[-1]));e=(Q[-1]-Q[-2]).normalized();L0=len(Q)
        for q in range(1,7):Q.append(Vector(P[-1])+e*r*math.sin(q/6*1.5))
        N=len(Q);rad=lambda u:r*(math.cos((u*(N-1)-L0+1)/6*1.5) if u*(N-1)>L0-1 else (.86+.14*min(1,u*6)));up=None;vs=[]
        for i,p in enumerate(Q):
            t=(Q[min(N-1,i+1)]-Q[max(0,i-1)]).normalized();up=t.orthogonal().normalized() if up is None else(up-t*up.dot(t)).normalized();w=t.cross(up);R0=max(.01,rad(i/(N-1)))
            for j in range(k):
                a=j/k*6.283;ri=j%2==0;q=R0*(1 if ri else .80);o=up*math.cos(a)+w*math.sin(a);x=p+o*q;vs.append(tuple(x))
                if ri and i%2==0 and i<N-1:
                    for z in range(4):d=(o+Vector((R.uniform(-.9,.9),R.uniform(-.9,.9),R.uniform(-.6,.9)))).normalized();s=d.orthogonal().normalized()*.007;m.add([tuple(x-s),tuple(x+s),tuple(x+d*(.075+R.random()*.05))],[(0,1,2)],J(L('#e8d8a8'),.1))
        for i in range(N-1):
            for j in range(k):m.add([vs[i*k+j],vs[i*k+(j+1)%k],vs[(i+1)*k+(j+1)%k],vs[(i+1)*k+j]],[(0,1,2,3)],tuple(g*(1.12 if j%2 else .86)*(.9+.2*i/N)))
        return Q[-1]
    def arm(a,z,o,up,r):
        d=Vector((math.cos(a),math.sin(a)*.6,0)).normalized();P=[(0,0,z)]
        for i in range(8):q=i/7*math.pi/2;P.append(tuple(d*(o-.34+.34*math.sin(q))+Vector((0,0,z+.34-.34*math.cos(q)))))
        P.append(tuple(d*o+Vector((0,0,up))));return col(P,r)
    def fl(t,r):
        for q in range(7):
            b=q*.9;c=Vector(t)+Vector((math.cos(b)*r*.55,math.sin(b)*r*.55,-.02));cc=L(['#ff5a8a','#ff8a3a'][v%2])
            for k in range(6):x=k*1.047;leaflet(m,c,Vector((math.cos(x),math.sin(x),.9)),Vector((0,0,1)),.12,.045,tuple(cc),0)
    if v<2:
        t=col([(0,0,-.1),(0,0,2.5),(.03,0,[6.2,5.1][v])],.36);fl(t,.3)
        for q in([(0.1,2.5,1.12,4.7,.24),(3.0,2.0,1.02,4.0,.23),(3.3,3.3,1.5,5.0,.19)] if v==0 else[(-.1,2.1,1.0,3.9,.24),(3.2,1.5,1.15,3.4,.23)]):fl(arm(*q),.2)
        return
    if v==2:
        def go(p,d,l,r,dep):
            q=p+d*l;m.tube([tuple(p),tuple((p+q)/2+Vector((R.uniform(-.05,.05),0,0))),tuple(q)],lambda u:r*(1-.28*u),J(L('#8a6a4a'),.15),8,.12)
            if dep==0 or r<.05:
                for i in range(70):
                    x=Vector((R.uniform(-1,1),R.uniform(-1,1),R.uniform(-.5,1.2))).normalized();leaflet(m,q,x,x.orthogonal().normalized(),.42+R.random()*.12,.022,J(L('#8a9a58') if x.z>-.1 else L('#a88a54'),.2),.04)
                return
            for k in range(2+(R.random()<.35)):a=R.random()*6.283;go(q,(d*.8+Vector((math.cos(a)*.75,math.sin(a)*.75,.35))).normalized(),l*(.70+R.random()*.14),r*.76,dep-1)
        go(Vector((0,0,-.1)),Vector((.03,0,1)).normalized(),1.75,.27,4);return
    for i in range(750):
        a=R.random()*6.283;e=math.acos(R.random()**.8);l=.8+R.random()*1.0;d=Vector((math.cos(a)*math.sin(e),math.sin(a)*math.sin(e),math.cos(e)*.82));p=d*l;m.tube([(0,0,0),tuple(p*.5+Vector((R.uniform(-.1,.1),R.uniform(-.1,.1),0))),tuple(p)],lambda u:.016*(1-u)+.004,J(L('#a8885a'),.2),3)
        for q in range(7):f=.45+.55*R.random();leaflet(m,p*f,d+Vector((R.uniform(-1,1),R.uniform(-1,1),R.uniform(-.3,1))),d.orthogonal().normalized(),.13,.03,J(L('#8d9654') if q%3 else L('#b4a468'),.22),.1)
def burnt(m,v):
    bk=L('#2c2628');em=(2.0,.25,.02)
    def go(p,d,l,r,dep):
        P=[p];c=d.copy()
        for i in range(5):c=(c+Vector((R.uniform(-.24,.24),R.uniform(-.24,.24),R.uniform(-.08,.16)))).normalized();P.append(P[-1]+c*l/5)
        m.tube([tuple(x) for x in P],lambda u:r*(1-.34*u)*(1+.10*math.sin(u*19)),J(bk,.3),9 if r>.08 else 5,.16)
        if r>.05 and R.random()<.75:
            a=R.random()*6.283;up=c.orthogonal().normalized();w=c.cross(up);Q=[];n=9
            for i in range(n):f=i/(n-1);b=P[int(f*4.99)]+(P[min(5,int(f*4.99)+1)]-P[int(f*4.99)])*(f*4.99%1);a+=R.uniform(-.35,.35);Q.append(tuple(b+(up*math.cos(a)+w*math.sin(a))*r*(1-.34*f)*.93))
            m.tube(Q,lambda u:.022*math.sin(.3+u*2.6),em,4)
        if dep==0 or r<.012:
            if R.random()<.28:m.blob(tuple(P[-1]),.035,em,1,5,3)
            return
        for k in range(2+(R.random()<.45)):a=R.random()*6.283;go(P[-1] if k<2 else P[3],(c*.95+Vector((math.cos(a),math.sin(a),.12))*.72).normalized(),l*(.70+R.random()*.13),r*(.64+R.random()*.1),dep-1)
    if v==3:
        go(Vector((0,0,-.2)),Vector((.05,0,1)),1.5,.46,1)
        for i in range(8):a=i*.8;go(Vector((0,0,.1)),Vector((math.cos(a),math.sin(a),.25)).normalized(),.8,.14,2)
        return
    go(Vector((0,0,-.2)),Vector((.05*(v-1),0,1)).normalized(),[2.7,2.35,2.55][v],[.42,.36,.32][v],6)
    for i in range(6):a=i*1.05;go(Vector((0,0,.12)),Vector((math.cos(a),math.sin(a),-.05)).normalized(),.75,.17,1)
def chene(m,v):
    G_=[L(h) for h in('#5c8a2e','#6f9c36','#4a7526','#86a83e','#a59a3a')]
    def grappe(c,r,n,b=1):
        for i in range(n):
            d=Vector((R.gauss(0,1),R.gauss(0,1),R.gauss(0,.8))).normalized();p=c+d*r*(R.random()**.35);o=(d+Vector((R.uniform(-.7,.7),R.uniform(-.7,.7),R.uniform(-.3,.9)))).normalized();t=o.orthogonal().normalized();t=(t*math.cos(i)+o.cross(t)*math.sin(i));l=.15+R.random()*.10;s=o.cross(t)*l*.42;g=G_[int(R.random()**1.6*4.9)]*b*(.72+.5*(d.z*.5+.5));m.add([tuple(p-t*l*.5),tuple(p+s),tuple(p+t*l*.6),tuple(p-s)],[(0,1,2,3)],J(g,.18))
    if v==3:
        for i in range(9):a=i*.75;q=.55+.3*R.random();grappe(Vector((math.cos(a)*q*1.3,math.sin(a)*q,.45+.35*R.random())),.62,520,1.05)
        return
    H=[8.4,7.4,6.6][v];bk=L('#5a4632');T=[]
    def go(p,d,l,r,dep):
        q=p+d*l;mid=(p+q)/2+Vector((R.uniform(-.12,.12),R.uniform(-.12,.12),0));m.tube([tuple(p),tuple(mid),tuple(q)],lambda u:r*(1-.34*u),J(bk,.2),8,.14)
        if dep==0:T.append(q);return
        for k in range(3 if dep>1 else 2):a=R.random()*.8+k*2.09+dep;go(q,(d*.75+Vector((math.cos(a)*.85,math.sin(a)*.85,.30))).normalized(),l*(.62+R.random()*.14),r*.62,dep-1)
    go(Vector((0,0,-.2)),Vector((.05*(v-1),.03,1)).normalized(),H*.34,.42-.04*v,3)
    for i in range(6):a=i*1.05;m.tube([(math.cos(a)*.1,math.sin(a)*.1,.45),(math.cos(a)*.5,math.sin(a)*.5,.10),(math.cos(a)*.95,math.sin(a)*.95,-.1)],lambda u:.20*(1-u)+.03,J(bk,.2),6)
    for t in T:grappe(t+Vector((0,0,.15)),1.02+.25*R.random(),760)
CF=dict(chene=(9.6,9.6,512,512),pine=(6,16,384,1024),palm=(9.5,14,512,768),cactus=(5.4,7.2,384,512),burnt=(10.4,13,512,640))
def shade(md,snow):
    x=D.materials.new('m'+md);x.use_nodes=True;t=x.node_tree;n=t.nodes;n.clear();lk=t.links.new;o=n.new('ShaderNodeOutputMaterial');e=n.new('ShaderNodeEmission');lk(e.outputs[0],o.inputs[0]);g=n.new('ShaderNodeNewGeometry')
    if md=='c':
        a=n.new('ShaderNodeAttribute');a.attribute_name='col';ao=n.new('ShaderNodeAmbientOcclusion');ao.samples=6;ao.inputs['Distance'].default_value=snow;p=n.new('ShaderNodeMapRange');p.inputs['To Min'].default_value=.22;p.inputs['To Max'].default_value=1.12;lk(ao.outputs['AO'],p.inputs['Value']);v=n.new('ShaderNodeVectorMath');v.operation='SCALE';lk(a.outputs['Color'],v.inputs[0]);lk(p.outputs[0],v.inputs['Scale']);lk(v.outputs[0],e.inputs['Color'])
    else:
        s=n.new('ShaderNodeSeparateXYZ');lk(g.outputs['Normal'],s.inputs[0]);c=n.new('ShaderNodeCombineXYZ')
        def h(sock,k):q=n.new('ShaderNodeMath');q.operation='MULTIPLY_ADD';lk(sock,q.inputs[0]);q.inputs[1].default_value=k;q.inputs[2].default_value=.5;return q.outputs[0]
        lk(h(s.outputs[0],.5),c.inputs[0]);ab=n.new('ShaderNodeMath');ab.operation='ABSOLUTE';lk(s.outputs[2],ab.inputs[0]);lk(h(ab.outputs[0] if f!='burnt' else s.outputs[2],.5),c.inputs[1]);lk(h(s.outputs[1],-.5),c.inputs[2]);lk(c.outputs[0],e.inputs['Color'])
    return x
f=A[0];w,h,TW,HH=CF[f];sm=int(os.environ.get('SM','24'))
from PIL import Image
OUT={'c':Image.new('RGBA',(TW*4,HH)),'n':Image.new('RGBA',(TW*4,HH))}
for v in range(4):
    R.seed(11+v*7);reset();m=Me();globals()[f](m,v);ob=m.make(w);s=bpy.context.scene;s.cycles.samples=sm;s.cycles.use_denoising=False;s.cycles.max_bounces=0;s.world=None;s.render.resolution_x=TW;s.render.resolution_y=HH;s.cycles.pixel_filter_type='BLACKMAN_HARRIS';s.cycles.filter_width=1.2
    c=D.cameras.new('c');c.type='ORTHO';c.ortho_scale=max(w,h);o=D.objects.new('c',c);bpy.context.collection.objects.link(o);o.location=(0,-40,h/2-.2);o.rotation_euler=(math.pi/2,0,0);s.camera=o;c.clip_end=100
    print(f,v,len(m.f),'faces',flush=True)
    for md in'cn':
        ob.data.materials.clear();ob.data.materials.append(shade(md,{'chene':1.1,'pine':.7,'palm':.8,'cactus':.35,'burnt':.5}[f]));s.view_settings.view_transform='Standard' if md=='c' else 'Raw';s.render.filepath=os.path.abspath(f'o/t_{f}_{md}{v}.png');bpy.ops.render.render(write_still=True);OUT[md].paste(Image.open(s.render.filepath),(TW*v,0))
for md in'cn':OUT[md].save(f'o/tr_{f}_{md}.png');OUT[md].save(f'/home/claude/rallye/tx/tree_{f}{"" if md=="c" else "_n"}.webp',quality=84 if md=='c' else 78,method=6)
print('DONE',f)
