import sys,os
src=open('world.py').read().split("if A[0]=='shot'")[0]
exec(src)
OUT=os.environ.get('OUT','o/ic.png');RES=int(os.environ.get('RES','512'));SMP=int(os.environ.get('SMP','32'))
el_=el
def el(x,y,z,a,b,c,m,rx=0,ry=0,rz=0,n=16):return el_(x,y,z,a,b,c,m,rx,ry,rz,64 if m else 28)
B_=B
def B(parts,m,vox=.022,sm=6,tris=700):return B_(parts,m,vox*.62,int(sm*2.4),tris*14)
t_=tube
def tube(P,r,m,res=8,cyc=False,v=10):return t_(P,r,m,max(res,8) if not cyc else 3,cyc,20)
def smile(*a,**k):
    # grand sourire ouvert
    el(0,-.200,.312,.150,.092,.066,K('#4a0f1c',.45));el(0,-.258,.336,.095,.036,.045,K('#ff6f86',.35))
    for k_ in S2:
        q=lat([(0,-.034),(.010,-.022),(.019,.0),(.021,.018),(0,.022)],K('#ffffff',.15),(k_*.078,-.196,.366),(0,1,0),20)
reset();MATS={}
h=open('world.py').read();i=h.index('def hM():');j=h.index('def hD():');
SRC=h[i:j]
EAR="*[(k*(.215+.028*j),.27+.075*j,-.045,.115-.030*j,.085,.06-.008*j,-.1,0,-k*.35) for k in S2 for j in range(4)]"
EAR2="*[(k*(.205+.0135*j),.23+.027*j,-.045,.150-.0135*j,.075,.070-.0045*j,-.1,0,-k*.35) for k in S2 for j in range(11)]"
assert EAR in SRC;SRC=SRC.replace(EAR,EAR2)
IN="B([(k*(.22+.022*j),.285+.055*j,.005,.068-.018*j,.06,.028,-.1,0,-k*.35) for j in range(4)]"
assert IN in SRC;SRC=SRC.replace(IN,"B([(k*(.212+.0135*j),.275+.026*j,.012-.001*j,.094-.0098*j,.06,.036-.0016*j,-.1,0,-k*.35) for j in range(9)]")
def eyes(iris,y=.06,x=.145,z=.30,lid=None,s=1):
    y-=.012;s=1.12
    for k in S2:
        el(k*x,y,z,.105*s,.138*s,.062,K('#ffffff',.12));el(k*(x-.020),y-.004,z+.036,.070*s,.096*s,.038,K('#17a35c',.12));el(k*(x-.022),y-.004,z+.055,.043*s,.064*s,.026,BLK)
        el(k*(x-.022)+.026,y+.046,z+.078,.024*s,.030*s,.010,K('#ffffff',.1,0,1));el(k*(x-.022)-.022,y-.046,z+.076,.012*s,.014*s,.008,K('#ffffff',.1,0,1))
        # paupières et sourcils décidés
        t_([(k*(x-.125),y+.075,z+.055),(k*(x-.05),y+.128,z+.072),(k*(x+.045),y+.158,z+.045),(k*(x+.135),y+.140,z-.02)],lambda u:.012+.021*math.sin(.35+u*2.5),lid,8,False,16)
def goggles(band,lens,frame='#e8ebf2'):
    P_=[(.385*math.cos(a),.185+.13*math.sin(a),-.02+.375*math.sin(a)) for a in[math.radians(48-i*276/40) for i in range(41)]]
    t_(P_,.040,K(band,.5),1,False,16)
    for k in S2:
        q=(k*.138,.318,.262);a=Vector((k*.16,.62,.80)).normalized();lat([(.088,-.06),(.124,-.05),(.138,0),(.130,.040),(.104,.048),(.096,.012)],K(frame,.2,.55),q,a,64);lat([(0,.040),(.05,.034),(.100,.010)],K('#58c8ff',.05,.0),q,a,64)
        el(q[0]-.03+a.x*.05,q[1]+.03+a.y*.045,q[2]+a.z*.045,.030,.018,.006,K('#ffffff',.1,0,1),-.6,0,.5)
    t_([(-.04,.335,.318),(.04,.335,.318)],.024,K(frame,.2,.55),2,False,16)
exec(SRC.replace("(0,-.225,.25,.10,.065,.08)","(0,-.282,.235,.165,.062,.085)"))
hM()
head=[o for o in bpy.context.scene.objects if o.type=='MESH']
R=Matrix.Rotation(math.radians(-9),4,'Y')@Matrix.Rotation(math.radians(6),4,'X')
S=set(bpy.context.scene.objects)
for o in S:
    if o.parent is None:o.matrix_world=R@o.matrix_world
# buste, volant et pattes gantées
B([(0,-.60,-.06,.36,.30,.26),(0,-.42,-.04,.22,.14,.20),(-.33,-.62,.05,.15,.18,.17),(.33,-.62,.05,.15,.18,.17)],K('#2456c8',.6),.02,6,900)
ring(.235,.052,(0,-.375,-.01),K('#ff4a3a',.6),.05,n=40,v=16)
for k in S2:B([(k*(.44-.018*i),-.66+.012*i,-.02+.036*i,.115,.105,.10) for i in range(8)],K('#2456c8',.6),.02,6,500)
cx,cy,cz=0.02,-.74,.44
ring(.40,.050,(cx,cy,cz),K('#20222c',.38),math.radians(62),n=60,v=18);ring(.40,.018,(cx,cy+.022,cz+.040),K('#ff4a3a',.35),math.radians(62),n=60,v=10)
for k in S2:
    y,z=cy+.215,cz-.10;x=k*.325
    B([(x,y,z+.02,.125,.108,.115),*[(x-k*.05+k*.05*i,y+.035-.012*abs(i-1),z+.12,.050,.060,.058) for i in range(3)],(x-k*.125,y+.0,z+.06,.048,.046,.055)],K('#ffffff',.6),.014,5,600)
for o in bpy.context.scene.objects:
    if o.type=='MESH' and not o.get('own'):o.data.set_sharp_from_angle(angle=1.2)
s=bpy.context.scene
area((-2.6,-3.6,3.4),2.2,210,(1,.95,.88));area((3.4,-1.6,1.2),2.4,80,(.75,.88,1));area((-1.8,3.0,2.6),1.6,420,(.55,.85,1));area((2.4,2.6,1.6),1.4,380,(1,.75,.45));area((0,-3.5,-1.6),2.5,45,(.7,.85,1))
c=D.cameras.new('c');co=D.objects.new('c',c);s.collection.objects.link(co);s.camera=co;c.type='PERSP';c.lens=86
P=Vector((-.62,-3.55,.30));T_=Vector((0.02,0,-.075));co.location=P;co.rotation_euler=(T_-P).to_track_quat('-Z','Y').to_euler()
s.render.engine='CYCLES';s.cycles.samples=SMP;s.cycles.use_denoising=True;s.render.film_transparent=True;s.render.resolution_x=s.render.resolution_y=RES;s.render.resolution_percentage=100;s.render.image_settings.file_format='PNG';s.render.image_settings.color_mode='RGBA';s.render.filepath=os.path.abspath(OUT)
try:s.view_settings.view_transform='Standard'
except Exception as e:print(e)
bpy.ops.render.render(write_still=True)
