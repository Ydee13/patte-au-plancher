# Matières du sol, de la roche et de la route : relief et brins modélisés puis rendus dans Blender, raccords invisibles
import bpy,sys,os,math,numpy as np
from PIL import Image
from scipy.spatial import cKDTree
from scipy.ndimage import gaussian_filter
A=sys.argv[1:];S=1024;MG=72;RG=np.random.RandomState
def nz(per,seed,sx=1,sy=1,X=None,Y=None):
    r=RG(seed);px,py=per*sx,per*sy;g=r.uniform(0,6.2832,(py,px));x,y=(X,Y) if X is not None else (GX,GY);x=(x%1)*px;y=(y%1)*py;xi=np.floor(x).astype(int);yi=np.floor(y).astype(int);fx=x-xi;fy=y-yi;u=fx**3*(fx*(fx*6-15)+10);v=fy**3*(fy*(fy*6-15)+10)
    f=lambda i,j,dx,dy:(lambda a:np.cos(a)*dx+np.sin(a)*dy)(g[(yi+j)%py,(xi+i)%px]);a=f(0,0,fx,fy);b=f(1,0,fx-1,fy);c=f(0,1,fx,fy-1);d=f(1,1,fx-1,fy-1);return 1.5*((a+(b-a)*u)*(1-v)+(c+(d-c)*u)*v)
GX,GY=np.meshgrid((np.arange(S)+.5)/S,(np.arange(S)+.5)/S)
def fb(per,seed,o=5,g=.5,rid=0,**k):
    q=0;a=1.
    for i in range(o):v=nz(per*2**i,seed+i,**k);q=q+a*((1-2*abs(v)) if rid else v);a*=g
    return q
ss=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1));mx=lambda a,b,t:a+(b-a)*t
def vor(n,seed,sx=1,sy=1,wx=0,wy=0,k=3,jit=1):
    """cellules : distance au 1er, au 2e, numéro ; n points par côté"""
    r=RG(seed);nx,ny=int(n*sx),int(n*sy);i,j=np.meshgrid(np.arange(nx),np.arange(ny));P=np.c_[((i.ravel()+.5+(r.rand(nx*ny)-.5)*jit)/nx)%1,((j.ravel()+.5+(r.rand(nx*ny)-.5)*jit)/ny)%1];sc=np.array([nx,ny])/n;t=cKDTree(P*sc%sc*.999999,boxsize=sc);d,q=t.query(np.c_[((GX+wx)%1).ravel(),((GY+wy)%1).ravel()]*sc*.999999,k=k);return d[:,0].reshape(S,S)*n,d[:,1].reshape(S,S)*n,q[:,0].reshape(S,S)
def rv(q,seed):return RG(seed).rand(q.max()+1)[q]
col=lambda *c:np.array(c,float)
def mixc(a,b,t):return a+(b-a)*t[...,None] if not np.isscalar(t) else a+(b-a)*t
# ---------- géométrie posée sur le relief
EXTRA=[]
def pose(V,F,C):EXTRA.append((np.asarray(V,'f4'),np.asarray(F,'i4'),np.asarray(C,'f4')))
def brins(n,seed,H,lg,w,cols,mask=None,lean=.6,seg=3):
    r=RG(seed);x,y=r.rand(n),r.rand(n)
    if mask is not None:m=mask[(y*S).astype(int)%S,(x*S).astype(int)%S]>r.rand(n);x,y=x[m],y[m];n=len(x)
    a=r.rand(n)*6.2832;l=lg*(.5+.8*r.rand(n));ww=w*(.6+.7*r.rand(n));z=H[(y*S).astype(int)%S,(x*S).astype(int)%S];ci=r.randint(0,len(cols),n);c=np.array(cols)[ci]*(.75+.5*r.rand(n))[:,None];dx,dy=np.cos(a),np.sin(a);ln=lean*(.6+.7*r.rand(n));cv=(r.rand(n)-.5)*.9
    V=[];Cc=[]
    for k in range(seg+1):
        t=k/seg;q=l*ln*t;h=l*(1-ln*.55)*np.sin(t*1.45);bx=x+dx*q-dy*cv*l*t*t*.5;by=y+dy*q+dx*cv*l*t*t*.5;w_=ww*(1-t**1.8)+ww*.06
        for s in(-1,1):V.append(np.c_[bx-dy*w_*s,by+dx*w_*s,z+h+.0004]);Cc.append(c*(.45+.75*t))
    V=np.stack(V,1);Cc=np.stack(Cc,1);m=2*(seg+1);F=np.concatenate([np.stack([np.arange(n)*m+2*k+q for q in(0,1,3,2)],1) for k in range(seg)]);wrap(V,F,Cc,m,x,y,l.max()*1.3)
def wrap(V,F,C,m,x,y,e):
    # recopie ce qui dépasse sur les bords opposés
    n=len(V);b=0;VV=[];FF=[];CC=[];idx=F[:,0]//m
    for ox in(-1,0,1):
        for oy in(-1,0,1):
            k=(x+ox>-e)&(x+ox<1+e)&(y+oy>-e)&(y+oy<1+e)
            if not k.any():continue
            new=np.full(n,-1);new[k]=np.arange(k.sum());VV.append((V[k]+[ox,oy,0]).reshape(-1,3));CC.append(C[k].reshape(-1,3));f=F[k[idx]];FF.append(f-(f[:,:1]//m)*m+(new[f[:,0]//m]*m)[:,None]+b);b+=k.sum()*m
    pose(np.concatenate(VV),np.concatenate(FF),np.concatenate(CC))
def cailloux(n,seed,H,r0,r1,cols,flat=.6,mask=None,sink=.35,pw=3.,poly=2):
    r=RG(seed);x,y=r.rand(n),r.rand(n)
    if mask is not None:m=mask[(y*S).astype(int)%S,(x*S).astype(int)%S]>r.rand(n);x,y=x[m],y[m];n=len(x)
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=poly,radius=1);o=bpy.context.object;B=np.array([v.co for v in o.data.vertices]);Fb=np.array([list(p.vertices) for p in o.data.polygons]);bpy.data.objects.remove(o);m=len(B)
    R=r0+(r1-r0)*r.rand(n)**pw;z=H[(y*S).astype(int)%S,(x*S).astype(int)%S];Q=B[None]*(1+.16*np.sin(B[None]@r.randn(n,3,3)*2.1+r.rand(n,1,3)*6).sum(-1,keepdims=True)*.6);pl=r.randn(n,5,3);pl/=np.linalg.norm(pl,axis=-1,keepdims=True)
    for i in range(5):d=(Q*pl[:,i:i+1]).sum(-1,keepdims=True);Q=Q-np.maximum(0,d-.72)*pl[:,i:i+1]
    Q=Q*np.c_[1+.35*r.rand(n),.75+.25*r.rand(n),flat*(.7+.5*r.rand(n))][:,None];a=r.rand(n)*6.28;c,s=np.cos(a)[:,None],np.sin(a)[:,None];V=np.stack([(Q[...,0]*c-Q[...,1]*s)*R[:,None]+x[:,None],(Q[...,0]*s+Q[...,1]*c)*R[:,None]+y[:,None],Q[...,2]*R[:,None]+(z+R*flat*(1-2*sink)*.5)[:,None]],-1)
    C=np.repeat((np.array(cols)[r.randint(0,len(cols),n)]*(.7+.6*r.rand(n))[:,None])[:,None],m,1);wrap(V,np.concatenate([Fb+i*m for i in range(n)]),C,m,x,y,r1*1.6)
def tiges(n,seed,H,lg,w,cols,mask=None):
    r=RG(seed);x,y=r.rand(n),r.rand(n);a=r.rand(n)*6.28;l=lg*(.4+.9*r.rand(n));V=[];Cc=[];c=np.array(cols)[r.randint(0,len(cols),n)]*(.7+.5*r.rand(n))[:,None];sg=5
    for k in range(sg+1):
        t=k/sg-.5;px=x+np.cos(a)*l*t+np.sin(a)*l*.12*np.sin(t*7+a*3);py=y+np.sin(a)*l*t-np.cos(a)*l*.12*np.sin(t*7+a*3);z=H[(py*S).astype(int)%S,(px*S).astype(int)%S]+w*1.1
        for j in range(5):q=j/5*6.283;V.append(np.c_[px-np.sin(a)*w*np.cos(q),py+np.cos(a)*w*np.cos(q),z+w*np.sin(q)]);Cc.append(c)
    V=np.stack(V,1);m=5*(sg+1);wrap(V,np.concatenate([np.stack([np.arange(n)*m+k*5+j,np.arange(n)*m+k*5+(j+1)%5,np.arange(n)*m+k*5+5+(j+1)%5,np.arange(n)*m+k*5+5+j],1) for k in range(sg) for j in range(5)]),np.stack(Cc,1),m,x,y,lg)
def feuilles(n,seed,H,sz,cols):
    r=RG(seed);x,y=r.rand(n),r.rand(n);a=r.rand(n)*6.28;s=sz*(.6+.7*r.rand(n));c=np.array(cols)[r.randint(0,len(cols),n)]*(.7+.6*r.rand(n))[:,None];z=H[(y*S).astype(int)%S,(x*S).astype(int)%S]+.0025;V=[];C=[]
    for u,w in((-1,0),(-.5,.34),(-.5,-.34),(.1,.40),(.1,-.40),(.6,.24),(.6,-.24),(1.05,0),(-.5,0),(.1,0),(.6,0)):V.append(np.c_[x+(np.cos(a)*u-np.sin(a)*w)*s,y+(np.sin(a)*u+np.cos(a)*w)*s,z+s*(.30*abs(w)+.12*u*u)]);C.append(c*(.8 if w==0 else 1.05))
    F=[(0,2,8),(0,8,1),(8,2,4),(8,4,9),(1,8,9),(1,9,3),(9,4,6),(9,6,10),(3,9,10),(3,10,5),(10,6,7),(5,10,7)];V=np.stack(V,1);wrap(V,np.concatenate([np.array(F)+i*11 for i in range(n)]),np.stack(C,1),11,x,y,sz*1.4)
# ---------- matières : relief H (fraction de la largeur) et couleur C
def snow():
    w=fb(3,5,3)*.06;H=.030*fb(2,1,5,.42,X=GX+w,Y=GY)+.010*abs(np.sin((GY*5+fb(2,9,3)*.55)*6.2832))**3*ss(-.1,.5,fb(2,20,2));H+=.0012*fb(64,30,3,.7);d,e,q=vor(9,3);k=rv(q,4)>.72;H-=.016*np.exp(-(d/.22)**2)*k;C=mixc(col(.66,.70,.78),col(.94,.95,.96),ss(-.5,.6,fb(4,41,5)));C*=(1+.05*fb(128,50,2))[...,None];return H,C
def sand():
    ph=GY*13+1.1*fb(2,1,4,.5)+.35*fb(7,7,3);s=np.sin(ph*6.2832);H=.0050*(s*.7+.3*np.sin(ph*12.566+1))*(.45+.55*ss(-.6,.5,fb(2,11,3)))+.018*fb(2,15,3)+.0010*fb(128,21,2);C=mixc(col(.52,.42,.31),col(.72,.62,.48),ss(-.9,.9,s*.5+fb(4,31,4)*.7));g=RG(3).rand(S,S);C*=(.86+.28*g)[...,None];cailloux(260,4,H,.0012,.0045,[(.75,.70,.62),(.42,.33,.25),(.85,.80,.74)],.6);return H,C
def grass():
    H=.030*fb(3,1,5);m=ss(.18,.42,fb(3,11,4));C=mixc(col(.060,.095,.014),col(.11,.075,.035),m);cailloux(1500,5,H,.003,.013,[(.22,.17,.11),(.30,.24,.16),(.16,.12,.08)],.6,m*.9);brins(52000,6,H,.018,.0011,[(.10,.19,.018),(.15,.23,.025),(.07,.15,.012),(.20,.22,.05)],1-m*.93,.75);return H,C
def mousse():
    d,e,q=vor(30,2,wx=.012*fb(5,3,3),wy=.012*fb(5,4,3));cl=1-ss(0,.75,d);H=.024*fb(3,1,5)+.014*cl*(.4+.6*rv(q,8));m=ss(.05,.45,fb(3,17,4));C=mixc(mixc(col(.19,.24,.04),col(.36,.40,.09),cl),col(.26,.20,.11),m);brins(60000,6,H,.011,.0010,[(.33,.42,.07),(.44,.50,.12),(.24,.34,.05),(.50,.47,.16)],1-m*.8,.6);cailloux(300,9,H,.002,.008,[(.40,.36,.29),(.28,.24,.19)],.6,m);tiges(170,10,H,.07,.0013,[(.26,.17,.09),(.40,.30,.18)]);feuilles(150,12,H,.011,[(.52,.33,.12),(.42,.22,.08),(.58,.46,.20)]);return H,C
def red():
    H=.022*fb(3,1,5)+.0022*fb(40,9,4,.65);cr=ss(.10,.0,(lambda v:v[1]-v[0])(vor(7,4,wx=.03*fb(6,5,4),wy=.03*fb(6,6,4))))*ss(0,.5,fb(2,12,3));H-=.007*cr;C=mixc(col(.10,.032,.018),col(.24,.085,.045),ss(-.8,.8,fb(5,21,5)))*(1-.5*cr)[...,None];cailloux(5200,5,H,.0014,.0075,[(.24,.09,.05),(.32,.15,.09),(.15,.05,.03),(.40,.24,.16)],.65,None,.35,4);cailloux(26,8,H,.012,.022,[(.28,.11,.06),(.20,.07,.04)],.55);return H,C
def strates(ny,seed,cols,amp,crk):
    w=.045*fb(3,seed,4)+.010*fb(16,seed+4,3);y=GY+w;r=RG(seed+9);b=np.sort(r.rand(ny));b=(np.arange(ny)+.75*(r.rand(ny)-.5))/ny%1;b=np.sort(b);yy=y%1;i=np.searchsorted(b,yy)-1;i0=i%ny;lo=b[i0]-(i<0);hi=np.where(i==ny-1,b[0]+1,b[(i+1)%ny]);yv=yy;t=(yv-lo)/(hi-lo);dep=r.rand(ny)[i0]
    n=r.randint(3,8,ny)[i0];xx=(GX+.022*fb(6,seed+20,4)+r.rand(ny)[i0]);u=xx*n;j=np.floor(u).astype(int)%n;ju=u-np.floor(u);cell=(i0*17+j*5)%997;rn=r.rand(997)[cell];ex=np.minimum(ju,1-ju)*(hi-lo)*0+np.minimum(ju,1-ju)/n;ey=np.minimum(t,1-t)*(hi-lo)
    rnd=ss(0,.020,ey)*(.55+.45*ss(0,.009,ex*(rn>.25)+(rn<=.25)));H=amp*(.55*dep+.45*rn)*rnd+amp*.42*rnd+.010*fb(4,seed+30,5)+amp*.10*fb(8,seed+40,5,.6,sy=3)
    d,e,_=vor(5,seed+50,wx=.06*fb(5,seed+51,4),wy=.06*fb(5,seed+52,4));ck=ss(.045,.0,e-d)*ss(-.05,.35,fb(2,seed+60,3));H-=crk*ck;C=np.array(cols)[(i0*3+(rn*2.99).astype(int))%len(cols)];C=C*(1+.35*fb(6,seed+70,5)[...,None]+.15*fb(4,seed+75,4,sy=8)[...,None])*(.40+.60*rnd)[...,None]*(1-.55*ck)[...,None];return H,np.clip(C,.004,1)
def cliff():return strates(11,3,[(.32,.135,.045),(.42,.20,.075),(.25,.095,.035),(.38,.155,.05),(.46,.26,.12)],.075,.03)
def falaise():return strates(13,33,[(.30,.29,.27),(.40,.39,.37),(.24,.235,.23),(.46,.44,.41),(.34,.33,.29)],.070,.035)
def facettes(n,seed,am,sx=1,sy=1,wf=.05):
    d,e,q=vor(n,seed,sx,sy,wf*fb(4,seed+1,4),wf*fb(4,seed+2,4));r=RG(seed+3);k=q.max()+1;a=(r.rand((k,2))-.5)*2;pl=(a[q,0]*np.sin(GX*6.2832)+a[q,1]*np.sin(GY*6.2832))*.35+rv(q,seed+4);b=ss(0,.16,e-d);return am*(pl*b+.4*b),b,q
def dark():
    H,b,q=facettes(6,3,.055,1,1.4);H2,b2,q2=facettes(17,13,.014);H=H+H2+.006*fb(8,30,5,.6);C=mixc(col(.010,.008,.007),col(.028,.022,.018),b*b2)*(.7+.6*rv(q,5))[...,None];rt=ss(.10,.0,1-b)*0+ss(.35,.05,b)*ss(.1,.5,fb(3,40,3));C=mixc(C,col(.13,.05,.015),rt*.8);return H,C
def grey():
    H,b,q=facettes(5,23,.070,1,1.2);H2,b2,q2=facettes(15,24,.018);H=H+H2+.008*fb(6,31,5,.6);C=mixc(col(.035,.026,.018),col(.13,.095,.062),b*(.4+.6*b2))*(.7+.6*rv(q,6))[...,None]*(1+.3*fb(5,60,5))[...,None];m=ss(.05,.4,fb(3,44,4))*(1-b*.5);cailloux(1500,7,H,.003,.013,[(.22,.17,.11),(.30,.25,.18),(.12,.09,.06)],.45,m);return H,C
def pale():
    H=.028*fb(3,1,6,.55)+.010*fb(9,9,4,.6,1);d,e,q=vor(26,5,wx=.02*fb(6,6,3),wy=.02*fb(6,7,3));p=(rv(q,8)>.6)*ss(.42,.12,d);H-=.007*p;C=mixc(col(.16,.12,.075),col(.42,.34,.23),ss(-.9,.8,fb(4,21,6,.6)))*(1-.45*p)[...,None];cailloux(420,8,H,.0015,.006,[(.45,.38,.28),(.25,.19,.13)],.6);return H,C
def ash():
    H=.020*fb(3,1,5,.55)+.0028*fb(48,9,3,.7);C=mixc(col(.030,.026,.020),col(.085,.075,.060),ss(-.8,.8,fb(6,21,5,.6)));cailloux(9000,5,H,.0015,.0062,[(.09,.08,.065),(.045,.038,.03),(.13,.115,.09),(.06,.035,.025)],.8,None,.35,3);return H,C
def road():
    # gravillons noyés dans le bitume
    d,e,q=vor(150,3,jit=.95);r=rv(q,5);k=ss(.55,.22,d)*(r>.28);d2,e2,q2=vor(70,8);k2=ss(.46,.20,d2)*(rv(q2,9)>.74);H=.0016*k+.0026*k2+.005*fb(3,20,4)+.0005*fb(200,30,2);base=mixc(col(.024,.020,.016),col(.042,.035,.028),ss(-.7,.7,fb(5,25,5)));st=mixc(col(.055,.046,.037),col(.17,.15,.125),rv(q,15)**2.2);C=mixc(base,st,k*.75);C=mixc(C,mixc(col(.07,.06,.05),col(.24,.21,.175),rv(q2,16)**1.8),k2*.85);return H,C
def wood():
    n=3;y=GY*n;i=np.floor(y).astype(int);t=y-i;e=np.minimum(t,1-t)/n;sh=np.array([.13,.57,.83])[i];X=(GX+sh)%1;g=t*9+1.6*nz(2,3,1,1,X,(GY*.37+sh)%1)+.7*nz(3,5,1,5,X,GY)
    kn=[(.3,.45,0),(.72,.6,1),(.55,.35,2),(.12,.62,2)];
    for a,b,j in kn:dx=(GX-a+.5)%1-.5;rr=np.sqrt((dx*2.2)**2+((t-b)/n*3.2)**2);g=g+(i==j)*2.6*np.exp(-(rr/.12)**2)
    ring=.5+.5*np.sin(g*6.2832);fi=nz(6,40,1,40)+.6*nz(12,41,1,20);b=ss(0,.012,e);H=.016*b+.0016*ring+.0010*fi;C=mixc(col(.13,.095,.075),col(.36,.285,.23),ring*.65+.18+.2*fi)*(np.array([.92,1.12,1.0])[i]*(.25+.75*b))[...,None]
    for a,b_,j in kn:dx=(GX-a+.5)%1-.5;rr=np.sqrt((dx*2.0)**2+((t-b_)/n*2.4)**2);C=mixc(C,col(.10,.06,.04),(i==j)*ss(.020,.010,rr))
    for a in(.03,.53):
        for f in(.22,.78):dx=(GX-a+.5)%1-.5;rr=np.sqrt(dx**2+((t-f)/n)**2);k=ss(.0075,.0060,rr);H=np.where(k>.5,.0145+.002*np.sqrt(np.maximum(0,1-(rr/.0075)**2)),H);C=mixc(C,col(.10,.10,.11),k)
    return H,np.clip(C,.004,1)
def rendu(n):
    bpy.ops.wm.read_factory_settings(use_empty=True);EXTRA.clear();H,C=globals()[n]();C=np.clip(C,.002,1);s=bpy.context.scene;s.render.engine='CYCLES';s.cycles.device='CPU'
    m=bpy.data.materials.new('m');m.use_nodes=True;t=m.node_tree;t.nodes.clear();a=t.nodes.new('ShaderNodeAttribute');a.attribute_name='Col';d=t.nodes.new('ShaderNodeBsdfDiffuse');o=t.nodes.new('ShaderNodeOutputMaterial');t.links.new(a.outputs['Color'],d.inputs['Color']);t.links.new(d.outputs[0],o.inputs[0])
    M=S+2*MG;ix=(np.arange(M)-MG)%S;h=H[np.ix_(ix,ix)];c=C[np.ix_(ix,ix)];p=((np.arange(M)-MG)+.5)/S;X,Y=np.meshgrid(p,p);V=np.stack([X,Y,h],-1).reshape(-1,3);i,j=np.meshgrid(np.arange(M-1),np.arange(M-1));q=(j*M+i).ravel();F=np.stack([q,q+1,q+M+1,q+M],1)
    for k,(v,f,cc) in enumerate([(V,F,c.reshape(-1,3))]+EXTRA):
        me=bpy.data.meshes.new('g');e=f.shape[1];me.vertices.add(len(v));me.vertices.foreach_set('co',np.asarray(v,'f4').ravel());me.loops.add(f.size);me.loops.foreach_set('vertex_index',f.astype('i4').ravel());me.polygons.add(len(f));me.polygons.foreach_set('loop_start',np.arange(0,f.size,e,dtype='i4'));me.update(calc_edges=True);me.polygons.foreach_set('use_smooth',np.ones(len(f),bool));A_=me.color_attributes.new('Col','FLOAT_COLOR','POINT');A_.data.foreach_set('color',np.c_[cc,np.ones(len(cc))].astype('f4').ravel());me.materials.append(m);ob=bpy.data.objects.new('g',me);s.collection.objects.link(ob)
    w=bpy.data.worlds.new('w');s.world=w;w.use_nodes=True;w.node_tree.nodes['Background'].inputs[0].default_value=(1,1,1,1);cd=bpy.data.cameras.new('c');cd.type='ORTHO';cd.ortho_scale=1;cd.clip_end=10;co=bpy.data.objects.new('c',cd);co.location=(.5,.5,3);s.collection.objects.link(co);s.camera=co
    s.render.resolution_x=s.render.resolution_y=S;s.cycles.samples=int(os.environ.get('SM','40'));s.cycles.use_denoising=False;s.cycles.max_bounces=2;s.cycles.pixel_filter_type='BOX';s.cycles.filter_width=1;s.view_settings.view_transform='Raw';vl=s.view_layers[0];vl.use_pass_normal=True;s.render.image_settings.file_format='OPEN_EXR_MULTILAYER' if 0 else 'OPEN_EXR'
    # deux rendus : couleur éclairée par un ciel blanc, puis orientation des surfaces
    f=os.path.abspath(f'sol/{n}');s.render.filepath=f+'_c.exr';bpy.ops.render.render(write_still=True);t.links.new(t.nodes.new('ShaderNodeNewGeometry').outputs['Normal'],(em:=t.nodes.new('ShaderNodeEmission')).inputs[0]);t.links.new(em.outputs[0],o.inputs[0]);s.cycles.samples=24;s.render.filepath=f+'_n.exr';bpy.ops.render.render(write_still=True)
    def rd(p):im=bpy.data.images.load(p);im.colorspace_settings.name='Non-Color';z=np.empty(S*S*4,'f4');im.pixels.foreach_get(z);return z.reshape(S,S,4)[::-1,:,:3].astype(float)
    c=rd(f+'_c.exr');nn=rd(f+'_n.exr');np.savez_compressed(f+'.npz',c=c.astype('f2'),n=nn.astype('f2'));os.remove(f+'_c.exr');os.remove(f+'_n.exr');print('fait',n,flush=True)
REF='/home/claude/bl/sol/ref/'
def fini(n):
    z=np.load(f'sol/{n}.npz');c=z['c'].astype(float);nn=z['n'].astype(float);r=np.array(Image.open(REF+n+'.webp').convert('RGB')).astype(float)/255;rn=np.array(Image.open(REF+n+'_n.webp').convert('RGB')).astype(float)/127.5-1
    enc=lambda x:np.where(x<=.0031308,12.92*x,1.055*np.maximum(x,1e-6)**(1/2.4)-.055);dec=lambda x:np.where(x<=.04045,x/12.92,((x+.055)/1.055)**2.4);lr=dec(r).reshape(-1,3).mean(0);c=c*(lr/c.reshape(-1,3).mean(0));o=enc(np.clip(c,0,1))
    s=float(os.environ.get('CT','0')) or min(1.6,max(.75,1.25*r.mean(-1).std()/max(.01,o.mean(-1).std())));mo=o.reshape(-1,3).mean(0);o=np.clip(mo+(o-mo)*s,0,1);nn/=np.linalg.norm(nn,axis=-1,keepdims=True);xy=nn[...,:2]-nn[...,:2].reshape(-1,2).mean(0);k=min(2.2,1.1*rn[...,:2].std()/xy.std());xy=xy*k;l=np.sqrt(np.maximum(.02,1-(xy**2).sum(-1)));q=np.concatenate([xy,l[...,None]],-1);q/=np.linalg.norm(q,axis=-1,keepdims=True)
    T='/home/claude/rallye/tx/';im=lambda a:Image.fromarray(np.clip(a*255+.5,0,255).astype('uint8'));im(o).save(T+n+'.webp',quality=84,method=6);b=im(q*.5+.5);sz=Image.open(REF+n+'_n.webp').size[0];b=b.resize((sz,sz),Image.LANCZOS) if sz!=S else b;b.save(T+n+'_n.webp',quality=86,method=6);print(n,'contraste %.2f relief %.2f'%(s,k),os.path.getsize(T+n+'.webp')//1024,os.path.getsize(T+n+'_n.webp')//1024)
if A:
    for n in A[1:]:
        try:
            if A[0]!='fini':rendu(n)
            fini(n)
        except Exception:import traceback;print('KO',n,traceback.format_exc()[-700:],flush=True)
