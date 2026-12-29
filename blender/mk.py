import bpy,math,sys,os,json,bmesh,random
from mathutils import Vector,Matrix
D=bpy.data;C=bpy.context
def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    s=bpy.context.scene;s.render.engine='CYCLES';s.cycles.samples=int(os.environ.get('SM','72'));s.cycles.use_denoising=True
    try:s.cycles.denoiser='OPENIMAGEDENOISE'
    except Exception:pass
    s.render.film_transparent=True;s.render.resolution_x=s.render.resolution_y=int(os.environ.get('RS','320'));s.view_settings.view_transform='Standard'
    s.cycles.max_bounces=10;s.render.image_settings.file_format='PNG';s.render.image_settings.color_mode='RGBA'
    w=bpy.data.worlds.new('w');s.world=w;w.use_nodes=True;n=w.node_tree.nodes;bg=n['Background'];g=n.new('ShaderNodeTexGradient');t=n.new('ShaderNodeTexCoord');m=n.new('ShaderNodeMapping');m.inputs['Rotation'].default_value=(0,math.pi/2,0);r=n.new('ShaderNodeValToRGB')
    r.color_ramp.elements[0].color=(.10,.12,.17,1);r.color_ramp.elements[1].color=(1,1.04,1.12,1);e=r.color_ramp.elements.new(.5);e.color=(.30,.36,.46,1);L=w.node_tree.links;L.new(t.outputs['Generated'],m.inputs[0]);L.new(m.outputs[0],g.inputs[0]);L.new(g.outputs[0],r.inputs[0]);L.new(r.outputs[0],bg.inputs[0]);bg.inputs[1].default_value=.75
def area(loc,size,p,col=(1,1,1)):
    l=bpy.data.lights.new('a','AREA');l.energy=p;l.size=size;l.color=col;o=bpy.data.objects.new('a',l);o.location=loc;bpy.context.collection.objects.link(o);o.rotation_euler=(-Vector(loc)).to_track_quat('-Z','Y').to_euler()
def mat(name,c,m=0,r=.4,e=None,es=0,coat=0,tr=0,bump=0,bs=8,film=0):
    x=bpy.data.materials.new(name);x.use_nodes=True;b=x.node_tree.nodes['Principled BSDF'];I=b.inputs
    I['Base Color'].default_value=(*c,1);I['Metallic'].default_value=m;I['Roughness'].default_value=r;I['Coat Weight'].default_value=coat;I['Coat Roughness'].default_value=.05;I['Transmission Weight'].default_value=tr
    if film:I['Thin Film Thickness'].default_value=film;I['Thin Film IOR'].default_value=1.45
    if e:I['Emission Color'].default_value=(*e,1);I['Emission Strength'].default_value=es
    if bump:
        n=x.node_tree.nodes;t=n.new('ShaderNodeTexNoise');t.inputs['Scale'].default_value=bs;t.inputs['Detail'].default_value=8;u=n.new('ShaderNodeBump');u.inputs['Strength'].default_value=bump;x.node_tree.links.new(t.outputs[0],u.inputs['Height']);x.node_tree.links.new(u.outputs[0],I['Normal'])
    x['g']=[*c,m,r,*(e or (0,0,0)),es];return x
def fin(o,m,bev=0,seg=3,smooth=True,sub=0):
    if EXP:seg=1
    o.data.materials.clear();o.data.materials.append(m)
    if bev:b=o.modifiers.new('b','BEVEL');b.width=bev;b.segments=seg;b.limit_method='ANGLE';b.angle_limit=.6
    if sub:q=o.modifiers.new('s','SUBSURF');q.levels=q.render_levels=sub
    if smooth:
        for p in o.data.polygons:p.use_smooth=True
        if bev:w=o.modifiers.new('w','WEIGHTED_NORMAL');w.keep_sharp=True
    return o
def cyl(r,h,loc=(0,0,0),rot=(0,0,0),v=64,r2=None):
    if EXP:v=min(v,36 if r>.6 else 9)
    bpy.ops.mesh.primitive_cone_add(vertices=v,radius1=r,radius2=r if r2 is None else r2,depth=h,location=loc,rotation=rot);return bpy.context.object
def sph(r,loc=(0,0,0),s=(1,1,1),seg=48):
    if EXP:seg=28 if r>.5 else 8
    bpy.ops.mesh.primitive_uv_sphere_add(segments=seg,ring_count=seg//2,radius=r,location=loc);o=bpy.context.object;o.scale=s;return o
def cube(s,loc=(0,0,0),rot=(0,0,0)):
    bpy.ops.mesh.primitive_cube_add(size=1,location=loc,rotation=rot);o=bpy.context.object;o.scale=s;bpy.ops.object.transform_apply(location=False,rotation=False,scale=True);return o
def tor(R,r,loc=(0,0,0),rot=(0,0,0),v=96):
    bpy.ops.mesh.primitive_torus_add(major_radius=R,minor_radius=r,major_segments=36 if EXP else v,minor_segments=8 if EXP else 20,location=loc,rotation=rot);return bpy.context.object
def lathe(pr,m,v=72,loc=(0,0,0),rot=(0,0,0)):
    me=bpy.data.meshes.new('l');vs=[];fs=[]
    for i in range(v):
        a=i/v*2*math.pi
        for r,z in pr:vs.append((r*math.cos(a),r*math.sin(a),z))
    n=len(pr)
    for i in range(v):
        for j in range(n-1):a=i*n+j;b=((i+1)%v)*n+j;fs.append((a,b,b+1,a+1))
    me.from_pydata(vs,[],fs);me.validate();o=bpy.data.objects.new('l',me);bpy.context.collection.objects.link(o);o.location=loc;o.rotation_euler=rot;return fin(o,m)
def extr(pts,h,m,bev=.04,loc=(0,0,0),rot=(0,0,0)):
    c=bpy.data.curves.new('c','CURVE');c.dimensions='2D';c.fill_mode='BOTH';c.extrude=h/2;c.bevel_depth=bev;c.bevel_resolution=0 if EXP else 5;s=c.splines.new('POLY');s.points.add(len(pts)-1)
    for p,q in zip(s.points,pts):p.co=(*q,0,1)
    s.use_cyclic_u=True;o=bpy.data.objects.new('e',c);bpy.context.collection.objects.link(o);o.location=loc;o.rotation_euler=rot;c.materials.append(m);return o
def text(t,size,h,m,loc=(0,0,0),shear=0,bev=.012):
    c=bpy.data.curves.new('t','FONT');c.body=t;c.size=size;c.extrude=h;c.bevel_depth=bev;c.bevel_resolution=3;c.align_x='CENTER';c.align_y='CENTER';c.shear=shear
    fp=os.environ.get('FONT')
    if fp:c.font=bpy.data.fonts.load(fp)
    o=bpy.data.objects.new('t',c);bpy.context.collection.objects.link(o);o.location=loc;c.materials.append(m);return o
def cam(loc,sc,tgt=(0,0,0)):
    c=bpy.data.cameras.new('c');o=bpy.data.objects.new('c',c);bpy.context.collection.objects.link(o);c.type='ORTHO';c.ortho_scale=sc;o.location=loc;o.rotation_euler=(Vector(tgt)-Vector(loc)).to_track_quat('-Z','Y').to_euler();bpy.context.scene.camera=o
BOLT=[(.16,.95),(-.52,-.12),(-.06,-.12),(-.26,-.95),(.54,.2),(.06,.2),(.36,.95)]
def star(n,R,r,o=math.pi/2):return[((R if i%2==0 else r)*math.cos(o+i*math.pi/n),(R if i%2==0 else r)*math.sin(o+i*math.pi/n))for i in range(2*n)]
def turbo():
    pa=mat('p',(.02,.10,.62),.25,.28,coat=1);ch=mat('c',(.85,.87,.9),1,.12);wh=mat('w',(.95,.95,.95),0,.4,coat=.6);br=mat('b',(.85,.55,.15),1,.22);bk=mat('k',(.02,.02,.022),0,.5);g=mat('g',(1,.62,.03),.2,.25,coat=1)
    pr=[(0,-1.02),(.36,-1.02),(.46,-.98),(.52,-.88),(.53,-.8),(.53,.42),(.51,.56),(.44,.70),(.32,.80),(.2,.85),(.17,.9),(.17,1.0)];lathe(pr,pa)
    for z in(-.72,.40):lathe([(.532,z-.045),(.55,z-.03),(.55,z+.03),(.532,z+.045)],ch)
    lathe([(.533,-.42),(.539,-.42),(.539,.16),(.533,.16)],wh)
    fin(cyl(.21,.16,(0,0,1.04),v=6),br,.02);fin(cyl(.12,.26,(0,0,1.22)),br,.02);fin(cyl(.075,.42,(.22,0,1.22),(0,math.pi/2,0)),ch,.015);fin(cyl(.11,.09,(.45,0,1.22),(0,math.pi/2,0),v=6),br,.012);fin(tor(.20,.045,(0,0,1.44)),mat('r',(.75,.02,.02),0,.35,coat=.7));fin(cube((.36,.05,.05),(0,0,1.44)),ch,.01);fin(cyl(.05,.2,(0,0,1.38)),ch)
    b=extr([(x*.34,y*.34) for x,y in BOLT],.03,g,.012,(-.0,-.0,-.13));b.rotation_euler=(math.pi/2,0,0);b.location=(0,-.555,-.13)
    for o in list(bpy.context.collection.objects):
        if o.type in('MESH','CURVE'):o.parent=P
def mine():
    m=mat('m',(.055,.06,.07),.85,.38,bump=.18,bs=14);ch=mat('c',(.35,.37,.4),1,.25);rd=mat('r',(.9,.03,.02),0,.25,(1,.04,.02),.8,coat=1)
    fin(sph(.72),m);fin(tor(.722,.045),ch);
    ga=math.pi*(3-5**.5);N=14
    for i in range(N):
        z=1-2*(i+.5)/N;r=math.sqrt(1-z*z);a=i*ga;d=Vector((r*math.cos(a),r*math.sin(a),z));q=d.to_track_quat('Z','Y').to_euler()
        fin(cyl(.15,.08,d*.73,q,24),ch,.02);fin(cyl(.085,.24,d*.86,q,24,.055),m,.01);fin(sph(.075,d*1.0,seg=20),rd)
    for i in range(14):
        a=i/14*2*math.pi;fin(sph(.035,(.75*math.cos(a),.75*math.sin(a),0),seg=12),ch)
def rock():
    m=mat('m',(.045,.032,.03),0,.85);n=m.node_tree.nodes;L=m.node_tree.links;b=n['Principled BSDF'];v=n.new('ShaderNodeTexVoronoi');v.feature='DISTANCE_TO_EDGE';v.inputs['Scale'].default_value=2.3;r=n.new('ShaderNodeValToRGB');r.color_ramp.elements[0].position=.0;r.color_ramp.elements[0].color=(1,.42,.04,1);r.color_ramp.elements[1].position=.085;r.color_ramp.elements[1].color=(0,0,0,1);t=n.new('ShaderNodeTexCoord');ns=n.new('ShaderNodeTexNoise');ns.inputs['Scale'].default_value=2;mx=n.new('ShaderNodeMix');mx.data_type='VECTOR';mx.inputs[0].default_value=.22;L.new(t.outputs['Object'],mx.inputs[4]);L.new(t.outputs['Object'],ns.inputs[0]);L.new(ns.outputs[1],mx.inputs[5]);L.new(mx.outputs[1],v.inputs[0]);L.new(v.outputs[0],r.inputs[0]);L.new(r.outputs[0],b.inputs['Emission Color']);b.inputs['Emission Strength'].default_value=3.2
    nz=n.new('ShaderNodeTexNoise');nz.inputs['Scale'].default_value=5;nz.inputs['Detail'].default_value=10;u=n.new('ShaderNodeBump');u.inputs['Strength'].default_value=.8;L.new(nz.outputs[0],u.inputs['Height']);L.new(u.outputs[0],b.inputs['Normal'])
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=3 if EXP else 5,radius=.78);o=bpy.context.object;random.seed(3);C0=[Vector((random.gauss(0,1),random.gauss(0,1),random.gauss(0,1))).normalized() for _ in range(26)]
    for q in o.data.vertices:
        d=q.co.normalized();k=sorted((d-c).length for c in C0);q.co=d*(.62+.26*min(1,k[0]*1.1)*.0+.17*(1-min(1,(k[1]-k[0])*0))+.12*max(0,.55-k[0]))
    fin(o,m)
    if not EXP:
        fl=mat('f',(0,0,0),0,1);n=fl.node_tree.nodes;L=fl.node_tree.links;n.remove(n['Principled BSDF']);e=n.new('ShaderNodeEmission');e.inputs[0].default_value=(1,.30,.03,1);e.inputs[1].default_value=3.2;tr=n.new('ShaderNodeBsdfTransparent');lw=n.new('ShaderNodeLayerWeight');lw.inputs[0].default_value=.35;ms=n.new('ShaderNodeMixShader');gr=n.new('ShaderNodeTexCoord');sp=n.new('ShaderNodeSeparateXYZ');mr=n.new('ShaderNodeMapRange');mr.inputs[1].default_value=-.6;mr.inputs[2].default_value=2.3;mr.inputs[3].default_value=.95;mr.inputs[4].default_value=0;ml=n.new('ShaderNodeMath');ml.operation='MULTIPLY';iv=n.new('ShaderNodeMath');iv.operation='SUBTRACT';iv.inputs[0].default_value=1;L.new(lw.outputs['Facing'],iv.inputs[1]);L.new(gr.outputs['Object'],sp.inputs[0]);L.new(sp.outputs[2],mr.inputs[0]);L.new(mr.outputs[0],ml.inputs[0]);L.new(iv.outputs[0],ml.inputs[1]);L.new(ml.outputs[0],ms.inputs[0]);L.new(tr.outputs[0],ms.inputs[1]);L.new(e.outputs[0],ms.inputs[2]);L.new(ms.outputs[0],n['Material Output'].inputs[0])
        for i,(dx,dy,s) in enumerate([(0,0,1),(.3,.1,.62),(-.3,-.05,.58),(.1,-.3,.5)]):
            pr=[(.02,-.7*s),(.5*s,-.55*s),(.82*s,0),(.7*s,.55*s),(.42*s,1.1*s),(.18*s,1.7*s),(.01,2.2*s)];q=lathe(pr,fl,40,(dx,dy,0));q.rotation_euler=(-.25,.62,0)
def bubble():
    fin(sph(.95,seg=96),mat('b',(1,1,1),0,.02,tr=1,film=420,coat=1));bpy.context.object.material_slots[0].material.node_tree.nodes['Principled BSDF'].inputs['IOR'].default_value=1.12
    m=mat('s',(.05,.75,.62),.15,.22,coat=1);w=mat('w',(.95,.97,1),1,.14)
    sh=[(0,.62),(.2,.5),(.5,.44),(.5,.05),(.42,-.25),(.24,-.48),(0,-.64),(-.24,-.48),(-.42,-.25),(-.5,.05),(-.5,.44),(-.2,.5)];extr(sh,.10,w,.05,(0,0,0),(math.pi/2,0,0));o=extr([(x*.78,y*.78) for x,y in sh],.12,m,.05,(0,-.05,0),(math.pi/2,0,0))
def horn():
    ch=mat('c',(.88,.9,.93),1,.09);rd=mat('r',(.78,.02,.02),.1,.25,coat=1);bk=mat('k',(.03,.03,.035),0,.4)
    pr=[(.07,-.6),(.09,-.3),(.12,0),(.18,.3),(.28,.52),(.45,.70),(.70,.82),(.74,.83),(.73,.86),(.68,.85),(.42,.74),(.24,.55),(.13,.3),(.05,0)]
    lathe(pr,ch,96,(.12,0,.36),(0,math.pi/2.4,0));fin(sph(.30,(-.5,0,.18),(1,1,.8)),rd)
    lathe([(0,-.95),(.33,-.95),(.40,-.9),(.41,-.8),(.41,-.18),(.36,-.05),(.22,.03),(.16,.05)],rd,loc=(-.52,0,0));lathe([(.413,-.7),(.42,-.7),(.42,-.34),(.413,-.34)],mat('w',(.95,.95,.95),0,.35,coat=.5),loc=(-.52,0,0));fin(cyl(.17,.12,(-.52,0,.06)),ch,.02);fin(cyl(.11,.14,(-.52,0,.45)),bk,.03)
def coin():
    g=mat('g',(1,.56,.08),1,.16);g2=mat('h',(.95,.42,.03),1,.3)
    fin(cyl(.92,.17,v=96),g2,.03);fin(tor(.86,.105,(0,0,.0)),g).scale=(1,1,1.25)
    extr(star(5,.60,.34),.13,g,.04,(0,0,.04));extr(star(5,.60,.34),.13,g,.04,(0,0,-.04))
def box():
    ch=mat('c',(.9,.92,.96),1,.12);gl=mat('g',(.72,.9,1),0,.02,tr=1,film=380);bo=mat('b',(1,.7,.05),.1,.2,(1,.55,.04),2.2)
    if not EXP:fin(cube((1.34,1.34,1.34)),gl,.06)
    s=.72
    for a in range(3):
        for i in(-1,1):
            for j in(-1,1):
                l=[0,0,0];l[(a+1)%3]=i*s;l[(a+2)%3]=j*s;z=[.13]*3;z[a]=1.44;fin(cube(z,l),ch,.045)
    for i in(-1,1):
        for j in(-1,1):
            for k in(-1,1):fin(sph(.14,(i*s,j*s,k*s),seg=20),ch)
    extr([(x*.5,y*.5) for x,y in BOLT],.12,bo,.03,(0,0,0),(math.pi/2,0,0))
def btn(col,icon,rad=.92):
    bk=mat('k',(.018,.02,.026),.4,.42,bump=.05,bs=90);ch=mat('c',(.82,.85,.9),1,.13);cp=mat('p',col,.0,.27,coat=1);wh=mat('w',(.98,.98,.98),0,.28,(1,1,1),.35,coat=.8)
    lathe([(0,-.12),(1.0,-.12),(1.06,-.06),(1.06,.04),(1.0,.10),(.92,.10),(.90,.02)],bk,128);fin(tor(.955,.055,(0,0,.10)),ch)
    lathe([(0,.34),(.35,.335),(.6,.315),(.76,.28),(.84,.22),(.87,.13),(.87,-.05)][::-1],cp,128)
    if icon in'LR':
        k=-1 if icon=='L' else 1;extr([(k*.50,0),(-k*.26,.50),(-k*.10,.0),(-k*.26,-.50)],.10,wh,.05,(0,0,.33))
    if icon=='D':
        t=text('DRIFT',.60,.05,wh,(0,.0,.35),.16,.010)
        for y in(-.36,.36):extr([(-.36,y-.03),(.30,y-.03),(.36,y+.03),(-.30,y+.03)],.05,wh,.02,(0,0,.315))
def slot():
    bk=mat('k',(.012,.016,.028),.2,.2,coat=1);ch=mat('c',(.82,.85,.9),1,.13);rr=lambda h,q:[(sx*(h-q)+q*math.cos(a0+i*math.pi/20),sy*(h-q)+q*math.sin(a0+i*math.pi/20)) for sx,sy,a0 in((1,1,0),(-1,1,math.pi/2),(-1,-1,math.pi),(1,-1,1.5*math.pi)) for i in range(11)]
    extr(rr(.86,.27),.10,ch,.07);extr(rr(.76,.20),.10,bk,.03,(0,0,.075))
J={'turbo':(turbo,(2.2,-5,1.9),2.75,(0,0,.18)),'mine':(mine,(2,-5,2.6),2.35,(0,0,0)),'rock':(rock,(.6,-6,.7),3.0,(.52,0,.42)),'bubble':(bubble,(.8,-6,.9),2.15,(0,0,0)),'horn':(horn,(1.7,-5,1.6),2.5,(.08,0,-.02)),'coin':(coin,(1.5,-1.9,5),2.15,(0,0,0)),'box':(box,(2.3,-5,2.5),2.75,(0,0,0)),
'b_l':(lambda:btn((.045,.17,.62),'L'),(0,-1.1,6),2.3,(0,-.02,0)),'b_r':(lambda:btn((.045,.17,.62),'R'),(0,-1.1,6),2.3,(0,-.02,0)),'b_d':(lambda:btn((.80,.025,.02),'D'),(0,-1.1,6),2.3,(0,-.02,0)),'slot':(slot,(0,-.5,6),2.05,(0,0,0))}
EXP=os.environ.get('EXP');OUT=os.environ.get('OUT','.');X={}
for n in sys.argv[1:]:
    reset();P=None;f,cl,sc,tg=J[n];f()
    if EXP:
        dg=bpy.context.evaluated_depsgraph_get();parts={}
        for o in list(bpy.context.scene.objects):
            if o.type not in('MESH','CURVE','FONT'):continue
            e=o.evaluated_get(dg);me=e.to_mesh();me.calc_loop_triangles();mw=o.matrix_world;nm=mw.to_3x3().inverted().transposed();mt=o.data.materials[0];k=tuple(round(v,3) for v in mt['g']);a=parts.setdefault(k,[[],[]])
            cn=me.corner_normals
            for t in me.loop_triangles:
                for li in t.loops:
                    p=mw@me.vertices[me.loops[li].vertex_index].co;q=(nm@cn[li].vector).normalized();a[0]+=[round(p.x,3),round(p.z,3),round(-p.y,3)];a[1]+=[round(q.x,2),round(q.z,2),round(-q.y,2)]
        X[n]=[dict(m=k,p=v[0],n=v[1]) for k,v in parts.items()];print(n,sum(len(v['p'])//9 for v in X[n]));continue
    K=.42 if n[:2]=='b_' else .62
    area((-3.5,-3.5,6),3.2,620*K);area((4.5,-2.5,3),2,190*K,(.75,.88,1));area((0,4,3.5),3,360*K,(1,.93,.82));area((0,-5,-2),3,50*K)
    cam(cl,sc,tg);bpy.context.scene.render.filepath=os.path.abspath(f'{OUT}/{n}.png');bpy.ops.render.render(write_still=True)
if EXP:json.dump(X,open('models.json','w'))
