extends Node3D
# Patte au Plancher, essai sous Godot : un circuit, nos modèles, la physique Jolt
const W:=8.5
const TOURS:=3
var L:float
var T:Array=[]
var N:=1200
var DS:float
var JS:float
var JH:float
var hn:int
var hx:float
var hz:float
var hk:float
var hd:PackedFloat32Array
var cars:Array=[]
var me
var cam:Camera3D
var cam_a:=0.0
var etat:="menu"
var temps:=0.0
var compte:=3.6
var hud:Dictionary={}
var obj:ShaderMaterial
var pierre:ShaderMaterial
var herbe_m:Array=[]
var gauche:=0.0
var drift_t:=false
var tid:=-1
var tx0:=0.0
var tours_ph:Array=[]
var blocs:Array=[]
var tactile:=false
var ombre_q:=0

func E(x:float,z:float)->float:
	return .9*(9.*sin(x*.0125+.6)*cos(z*.0105)+4.*sin(z*.021+x*.008))
func relief(x:float,z:float)->float:
	var u:=clampf((x-hx)/hk,0.,hn-1.001);var v:=clampf((z-hz)/hk,0.,hn-1.001);var i:=int(u);var j:=int(v);var a:=u-i;var b:=v-j;var k:=j*hn+i
	return lerpf(lerpf(hd[k],hd[k+1],a),lerpf(hd[k+hn],hd[k+hn+1],a),b)
func kick(s:float,o:float)->float:
	var x:=pres(s,JS)
	return JH*pow((x+22.)/22.,2.) if x>-22. and x<=0. and absf(o)<8.8 else 0.
func pres(s:float,c:float)->float:
	var d:=fposmod(s-c,L)
	return d-L if d>L/2. else d
func sol(s:float,o:float,x:float,z:float)->float:
	var r:=E(x,z)+kick(s,o)
	return lerpf(r,maxf(relief(x,z),r-.2),smoothstep(8.6,10.8,absf(o)))
func pt(s:float,o:float)->Vector3:
	var f:=fposmod(s/DS,N);var i:=int(f);var u:=f-i;var a=T[i%N];var b=T[(i+1)%N];var an:float=a[2]+wrapf(b[2]-a[2],-PI,PI)*u
	return Vector3(lerpf(a[0],b[0],u)+cos(an)*o,an,lerpf(a[1],b[1],u)-sin(an)*o)

func lire(nom:String)->PackedByteArray:
	var b:=FileAccess.get_file_as_bytes("res://b/%s.z"%nom);return b.slice(4).decompress(b.decode_s32(0),FileAccess.COMPRESSION_DEFLATE)
func maille(nom:String)->ArrayMesh:
	var f:=lire(nom+".msh");var n:=f.decode_s32(0);var m:=f.decode_s32(4);var A:=[];A.resize(Mesh.ARRAY_MAX);var p:=8
	A[Mesh.ARRAY_VERTEX]=f.slice(p,p+n*12).to_vector3_array();p+=n*12;A[Mesh.ARRAY_NORMAL]=f.slice(p,p+n*12).to_vector3_array();p+=n*12;A[Mesh.ARRAY_COLOR]=f.slice(p,p+n*16).to_color_array();p+=n*16;A[Mesh.ARRAY_TEX_UV]=f.slice(p,p+n*8).to_vector2_array();p+=n*8;A[Mesh.ARRAY_TEX_UV2]=f.slice(p,p+n*8).to_vector2_array();p+=n*8;A[Mesh.ARRAY_INDEX]=f.slice(p,p+m*4).to_int32_array()
	var r:=ArrayMesh.new();r.add_surface_from_arrays(Mesh.PRIMITIVE_TRIANGLES,A);return r
func mat(sh:String,p:Dictionary={})->ShaderMaterial:
	var m:=ShaderMaterial.new();m.shader=load("res://%s.gdshader"%sh)
	for k in p:m.set_shader_parameter(k,p[k])
	return m
func pose(m:Mesh,ma:Material,t:Transform3D,ombre:=true)->MeshInstance3D:
	var q:=MeshInstance3D.new();q.mesh=m;q.material_override=ma;q.transform=t
	if not ombre:q.cast_shadow=GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
	add_child(q);return q
func multi(m:Mesh,ma:Material,buf:PackedFloat32Array,ombre:bool,fin:=0.)->MultiMeshInstance3D:
	var mm:=MultiMesh.new();mm.transform_format=MultiMesh.TRANSFORM_3D;mm.mesh=m;mm.instance_count=buf.size()/12;mm.buffer=buf
	var q:=MultiMeshInstance3D.new();q.multimesh=mm;q.material_override=ma
	if not ombre:q.cast_shadow=GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
	if fin>0.:q.visibility_range_end=fin;q.visibility_range_end_margin=0.
	add_child(q);return q
func par_cellules(nom:String,ma:Material,ombre:bool,fin:float,c:=110.):
	# découpe un semis en cases pour ne dessiner que ce qui est proche
	var b:=lire(nom+".mm").to_float32_array();var G:={}
	for i in b.size()/12:
		var k:=Vector2i(int(floorf(b[i*12+3]/c)),int(floorf(b[i*12+11]/c)))
		if not G.has(k):G[k]=PackedFloat32Array()
		G[k].append_array(b.slice(i*12,i*12+12))
	var m:=maille(nom)
	for k in G:multi(m,ma,G[k],ombre,fin)

func _ready():
	randomize();tactile=DisplayServer.is_touchscreen_available()
	var P:Dictionary=JSON.parse_string(FileAccess.get_file_as_string("res://b/piste.json"));L=P.L;T=P.T;N=T.size();DS=L/N;JS=P.js;JH=P.jh
	var f:=lire("relief.bin");hn=f.decode_s32(0);hx=f.decode_float(4);hz=f.decode_float(8);hk=f.decode_float(12);hd=f.slice(16).to_float32_array()
	obj=mat("objet");ambiance();monde();voitures(P.cars);interface();get_tree().root.size_changed.connect(cadre);cadre()
	cam=Camera3D.new();cam.fov=64;cam.far=1700;cam.near=.2;add_child(cam);cam.make_current();remise();camera(1.)
	var ar:=OS.get_cmdline_user_args()
	if "--petit" in ar:get_viewport().scaling_3d_scale=.45
	if "--course" in ar:
		depart();compte=.1;auto="--auto" in ar;journal_on="--journal" in ar
		for q in ar:
			if q.begins_with("--s="):
				var s0:=float(q.substr(4));for c in cars:
					var o:float=c.o;c.s+=s0;var p:=pt(c.s,o);c.x=p.x;c.z=p.z;c.a=p.y;c.y=E(p.x,p.z);c.idx=int(fposmod(c.s,L)/DS);c.v=30.;c.vx=sin(c.a)*30.;c.vz=cos(c.a)*30.
				cam_a=me.a

func cadre():
	var w:=get_tree().root;w.content_scale_size=Vector2i(720,1280) if w.size.x<w.size.y else Vector2i(1280,720)
func ambiance():
	var br:=FastNoiseLite.new();br.noise_type=FastNoiseLite.TYPE_SIMPLEX_SMOOTH;br.frequency=.012;br.fractal_octaves=4
	var s:=Sky.new();var cm:=mat("ciel",{"im":load("res://tx/sky_ruines.webp"),"yw":.55-atan2(.62,.52)/TAU});s.sky_material=cm;s.radiance_size=Sky.RADIANCE_SIZE_128;s.process_mode=Sky.PROCESS_MODE_QUALITY
	var e:=Environment.new();e.background_mode=Environment.BG_SKY;e.sky=s;e.ambient_light_source=Environment.AMBIENT_SOURCE_SKY;e.ambient_light_energy=.62;e.reflected_light_source=Environment.REFLECTION_SOURCE_SKY
	e.tonemap_mode=Environment.TONE_MAPPER_ACES;e.tonemap_exposure=.92;e.tonemap_white=6.;e.fog_enabled=true;e.fog_light_energy=.8;e.fog_light_color=Color(.92,.74,.56);e.fog_density=.0011;e.fog_aerial_perspective=.55;e.fog_sun_scatter=.25;e.fog_sky_affect=0.
	e.glow_enabled=true;e.glow_intensity=.5;e.glow_bloom=.04;e.glow_hdr_threshold=1.1;e.adjustment_enabled=true;e.adjustment_saturation=1.14;e.adjustment_contrast=1.05
	if RenderingServer.get_current_rendering_method()=="forward_plus":
		e.ssao_enabled=true;e.ssao_intensity=2.2;e.ssil_enabled=true;e.sdfgi_enabled=true;e.sdfgi_use_occlusion=true;e.ssr_enabled=true;e.volumetric_fog_enabled=true;e.volumetric_fog_density=.006;e.volumetric_fog_albedo=Color(1.,.86,.68);e.volumetric_fog_anisotropy=.7;e.volumetric_fog_length=180.
	var w:=WorldEnvironment.new();w.environment=e;add_child(w)
	var d:=DirectionalLight3D.new();d.light_color=Color(1.,.86,.66);d.light_energy=1.55;d.shadow_enabled=true;d.directional_shadow_max_distance=95.;d.directional_shadow_mode=DirectionalLight3D.SHADOW_PARALLEL_2_SPLITS;d.shadow_bias=.06;d.shadow_normal_bias=1.4;d.light_angular_distance=.6
	soleil=d;add_child(d);d.look_at_from_position(Vector3(.62,.60,.52)*50.,Vector3.ZERO)

func monde():
	var bt:=NoiseTexture2D.new();var br:=FastNoiseLite.new();br.noise_type=FastNoiseLite.TYPE_SIMPLEX_SMOOTH;br.frequency=.014;br.fractal_octaves=4;bt.noise=br;bt.seamless=true;bt.width=256;bt.height=256;bt.generate_mipmaps=true
	var t:=func(n):return load("res://tx/%s.webp"%n)
	# relief en dalles, plus fines près de la piste
	var ms:=mat("sol",{"ta":t.call("mousse"),"tn":t.call("mousse_n"),"ra":t.call("falaise"),"rn":t.call("falaise_n"),"bruit":bt})
	var C:=8;var pas:=(hn-1)/C
	for cj in C:
		for ci in C:
			var V:=PackedVector3Array();var No:=PackedVector3Array();var I:=PackedInt32Array();var loin:=1e9
			var cx:=hx+(ci+.5)*pas*hk;var cz:=hz+(cj+.5)*pas*hk
			for i in range(0,N,8):loin=minf(loin,Vector2(T[i][0]-cx,T[i][1]-cz).length())
			var st:=1 if loin<105. else 3 if pas%3==0 else 2
			if pas%st!=0:st=1
			var n:=pas/st+1
			for j in n:
				for i in n:
					var a:=ci*pas+i*st;var b:=cj*pas+j*st;var k:=b*hn+a;var h:=hd[k]
					V.append(Vector3(hx+a*hk,h,hz+b*hk));var gx:=(hd[k+(1 if a<hn-1 else 0)]-hd[k-(1 if a>0 else 0)])/(2.*hk);var gz:=(hd[k+(hn if b<hn-1 else 0)]-hd[k-(hn if b>0 else 0)])/(2.*hk);No.append(Vector3(-gx,1.,-gz).normalized())
			for j in n-1:
				for i in n-1:
					var q:=j*n+i;I.append_array([q,q+1,q+n,q+1,q+n+1,q+n])
			var A:=[];A.resize(Mesh.ARRAY_MAX);A[Mesh.ARRAY_VERTEX]=V;A[Mesh.ARRAY_NORMAL]=No;A[Mesh.ARRAY_INDEX]=I
			var UVs:=PackedVector2Array();var Ta:=PackedFloat32Array()
			for v in V:UVs.append(Vector2(v.x,v.z));Ta.append_array([1.,0.,0.,1.])
			A[Mesh.ARRAY_TEX_UV]=UVs;A[Mesh.ARRAY_TANGENT]=Ta
			var am:=ArrayMesh.new();am.add_surface_from_arrays(Mesh.PRIMITIVE_TRIANGLES,A);pose(am,ms,Transform3D.IDENTITY,loin<105.)
	var hs:=HeightMapShape3D.new();hs.map_width=hn;hs.map_depth=hn;hs.map_data=hd;var sb:=StaticBody3D.new();var cs:=CollisionShape3D.new();cs.shape=hs;cs.scale=Vector3(hk,1,hk);sb.position=Vector3(hx+(hn-1)*hk/2.,.2,hz+(hn-1)*hk/2.);sb.add_child(cs);var pm:=PhysicsMaterial.new();pm.friction=.8;sb.physics_material_override=pm;add_child(sb)
	var rm:=maille("route");pose(rm,mat("route",{"ta":t.call("road"),"tn":t.call("road_n"),"bruit":bt}),Transform3D.IDENTITY)
	multi(maille("kerb"),obj,lire("kerb.mm").to_float32_array(),false)
	for q in JSON.parse_string(FileAccess.get_file_as_string("res://b/props.json")):
		if not has_meta(q[0]):set_meta(q[0],maille(q[0]))
		pose(get_meta(q[0]),obj,Transform3D(Basis(Vector3.UP,q[4]).scaled(Vector3.ONE*1.1),Vector3(q[1],q[2]-.15,q[3])))
	var fm:=mat("plante",{"tex":t.call("flo_ruines"),"img":true})
	for i in 4:par_cellules("ruines%d"%i,fm,true,190. if tactile else 320.)
	for i in 3:par_cellules("ruines_h%d"%i,mat("plante",{"vent":2.}),false,60. if tactile else 95.,60.);par_cellules("rock%d"%i,mat("objet",{"teinte":Vector3(.42,.37,.31)}),true,200.)
	# hautes herbes : se couchent au passage de la voiture
	var hb:=lire("herbe.mm").to_float32_array();var ce:Array=JSON.parse_string(FileAccess.get_file_as_string("res://b/herbe.json"));var hm:=mat("plante",{"vent":1.,"pousse":1.});herbe_m.append(hm);var me_h:=maille("herbe")
	for i in ce.size()-1:
		if ce[i+1]>ce[i]:multi(me_h,hm,hb.slice(int(ce[i])*12,int(ce[i+1])*12),false,48. if tactile else 78.).add_to_group("herbe")
	# départ
	var a:=pt(0,0);var y:=E(a.x,a.z);var dt:=Transform3D(Basis(Vector3.UP,a.y),Vector3(a.x,y,a.z));pose(maille("arch"),obj,dt.scaled_local(Vector3(1,1.28,1)));pose(maille("pan_arr"),obj,dt.translated_local(Vector3(0,7.95,0)))
	var st_m:=maille("stand");var fans:=[maille("fan0"),maille("fan1"),maille("fan2")]
	for k in [-1,1]:
		for s in [-29.,-9.,11.,31.]:
			var p:=pt(s,k*14.8);pose(st_m,obj,Transform3D(Basis(Vector3.UP,p.y+(PI if k<0 else 0.)),Vector3(p.x,y+1.,p.z)))
		for v in 3:
			var b:=PackedFloat32Array()
			for i in 26:
				var tr:=randi()%4;var p:=pt(-38.+randf()*80.,k*(14.8+tr*1.5));var g:=p.y+(-PI/2 if k>0 else PI/2)+randf_range(-.4,.4);b.append_array([cos(g),0,sin(g),p.x,0,1,0,y+1.05+tr*.85,-sin(g),0,cos(g),p.z])
			multi(fans[v],obj,b,false)
	# tremplin peint
	var fl:=StandardMaterial3D.new();fl.albedo_color=Color(1.,.55,.05);fl.shading_mode=BaseMaterial3D.SHADING_MODE_UNSHADED;fl.cull_mode=BaseMaterial3D.CULL_DISABLED
	var v:=func(s0:float,o:float,ds:float)->Vector3:var p:=pt(s0+ds,o);return Vector3(p.x,E(p.x,p.z)+kick(minf(s0+ds,JS),0)+.06,p.z)
	for i in 4:
		var im:=ImmediateMesh.new();im.surface_begin(Mesh.PRIMITIVE_TRIANGLES,fl);var s0:=JS-19.5+i*4.6
		for d in [-1.,1.]:
			for u in 6:
				var o0:float=d*3.*u/6.;var o1:float=d*3.*(u+1)/6.;var r0:float=2.*(1-absf(o0)/3.);var r1:float=2.*(1-absf(o1)/3.)
				for p in [v.call(s0,o0,r0),v.call(s0,o1,r1),v.call(s0,o0,r0+1.),v.call(s0,o1,r1),v.call(s0,o1,r1+1.),v.call(s0,o0,r0+1.)]:im.surface_set_normal(Vector3.UP);im.surface_add_vertex(p)
		im.surface_end();var mi:=MeshInstance3D.new();mi.mesh=im;add_child(mi)
	for i in 6:
		var p:=pt((i+.5)/6*L,(60 if i%2 else -55));pose(maille("balloon"),obj,Transform3D(Basis.IDENTITY.scaled(Vector3.ONE*1.3),Vector3(p.x,E(p.x,p.z)+38+i*4,p.z)),false).set_meta("b",1)
	# constructions que la voiture peut casser (physique Jolt)
	var bm:=maille("bloc_t");pierre=mat("objet",{"teinte":Vector3(2.3,2.05,1.75)})
	for q in [[470.,-1],[900.,1],[1420.,-1],[1840.,1],[2380.,-1]]:tour(q[0],q[1],bm)
	for q in [[620.,4.],[1130.,-4.],[1650.,3.5],[2010.,-3.5]]:mur(q[0],q[1],bm)

func bloc(bm:Mesh,p:Vector3,g:float,d:Vector3)->RigidBody3D:
	var r:=RigidBody3D.new();r.mass=maxf(4.,d.x*d.y*d.z*26.);var c:=CollisionShape3D.new();var b:=BoxShape3D.new();b.size=d*.985;c.shape=b;r.add_child(c);var m:=MeshInstance3D.new();m.mesh=bm;m.material_override=pierre;m.scale=d;r.add_child(m);r.transform=Transform3D(Basis(Vector3.UP,g),p);r.freeze=true;r.freeze_mode=RigidBody3D.FREEZE_MODE_STATIC;r.collision_layer=2;r.collision_mask=7;r.set_meta("t0",r.transform);add_child(r);blocs.append(r);return r
func tour(s:float,k:int,bm:Mesh):
	var a:=pt(s,k*11.8);var y:=relief(a.x,a.z)+.1;var R:=[]
	for q in 9:
		for i in 6:
			var g:=(i+(q%2)*.5)/6.*TAU;R.append(bloc(bm,Vector3(a.x+cos(g)*1.05,y+.42+q*.84,a.z+sin(g)*1.05),-g,Vector3(.6,.84,1.02)))
	tours_ph.append({"s":s,"k":k,"b":R,"e":0,"d":Vector3(-cos(a.y)*k,0,sin(a.y)*k),"t":0.})
func mur(s:float,o:float,bm:Mesh):
	var a:=pt(s,o);var R:=[];var dx:=Vector3(cos(a.y),0,-sin(a.y));var y:=E(a.x,a.z)+.05
	for q in 3:
		for i in 4-q:R.append(bloc(bm,Vector3(a.x,y+.4+q*.8,a.z)+dx*((i-(3-q)/2.)*1.12),a.y,Vector3(1.08,.8,.8)))
	tours_ph.append({"s":s,"k":0,"b":R,"e":0,"d":Vector3.ZERO,"t":0.,"o":o})

func voitures(D:Array):
	for i in D.size():
		var c:={"i":i,"n":D[i].n,"g":Node3D.new(),"w":[],"moi":D[i].n=="Toi"};add_child(c.g);var b:=Node3D.new();c.g.add_child(b);c.b=b
		var m:=MeshInstance3D.new();m.mesh=maille("car%d_corps"%i);m.material_override=obj;b.add_child(m)
		for k in 4:
			var h:=Node3D.new();var p=D[i].pos[k];h.position=Vector3(p[0],p[1],p[2]);var q:=MeshInstance3D.new();q.mesh=maille("car%d_roue%d"%[i,k]);q.material_override=obj;h.add_child(q);c.g.add_child(h);c.w.append([h,q])
		var an:=AnimatableBody3D.new();an.sync_to_physics=false;an.collision_layer=4;an.collision_mask=2;var cs:=CollisionShape3D.new();var bx:=BoxShape3D.new();bx.size=Vector3(2.0,1.1,3.7);cs.shape=bx;cs.position.y=.65;an.add_child(cs);add_child(an);c.an=an
		var pa:=CPUParticles3D.new();pa.amount=26;pa.lifetime=.7;pa.position=Vector3(0,.15,-1.5);pa.direction=Vector3(0,.6,-1);pa.spread=35;pa.initial_velocity_min=2;pa.initial_velocity_max=5;pa.gravity=Vector3(0,-3,0);pa.scale_amount_min=.25;pa.scale_amount_max=.7;pa.local_coords=false
		var qm:=QuadMesh.new();var sm:=StandardMaterial3D.new();sm.billboard_mode=BaseMaterial3D.BILLBOARD_PARTICLES;sm.transparency=BaseMaterial3D.TRANSPARENCY_ALPHA;sm.shading_mode=BaseMaterial3D.SHADING_MODE_UNSHADED;sm.albedo_color=Color(.72,.62,.46,.28);var gt:=GradientTexture2D.new();gt.fill=GradientTexture2D.FILL_RADIAL;gt.fill_from=Vector2(.5,.5);gt.fill_to=Vector2(.5,0);var gr:=Gradient.new();gr.set_color(0,Color.WHITE);gr.set_color(1,Color(1,1,1,0));gt.gradient=gr;sm.albedo_texture=gt;qm.material=sm;pa.mesh=qm;c.g.add_child(pa);c.pa=pa
		cars.append(c);if c.moi:me=c
func remise():
	if tactile:get_viewport().msaa_3d=Viewport.MSAA_DISABLED
	temps=0.
	var r:=0
	for c in cars:
		var sl:=5 if c.moi else r
		if not c.moi:r+=1
		var s:=-9.-sl*7.;var o:=-3.1 if sl%2 else 3.1;var p:=pt(s,o)
		c.merge({"yaw":0.,"s":s,"o":o,"x":p.x,"z":p.z,"a":p.y,"vx":0.,"vz":0.,"v":0.,"st":0.,"y":E(p.x,p.z),"vy":0.,"air":false,"spin":0.,"idx":int(fposmod(s,L)/DS),"dr":0,"ch":0.,"boost":0.,"fin":0.,"to":o,"sk":[1.,.985,.97,.955,.94,.93][c.i],"tilt":Vector2.ZERO},true)
	for q in tours_ph:
		q.e=0
		for b in q.b:b.freeze=true;b.linear_velocity=Vector3.ZERO;b.angular_velocity=Vector3.ZERO;b.transform=b.get_meta("t0")

func depart():
	etat="grille";compte=3.6;remise();hud.menu.visible=false;hud.jeu.visible=true;hud.aide.text="Glisse le pouce à gauche pour tourner\nReste appuyé à droite pour déraper" if tactile else "Flèches pour tourner, Maj pour déraper";hud.aide.modulate.a=1.;var tw:=create_tween();tw.tween_interval(6.);tw.tween_property(hud.aide,"modulate:a",0.,.6)
func conduire(c:Dictionary,dt:float,st:float,frein:bool,vm:float):
	var fx:=sin(c.a);var fz:=cos(c.a);var vf:float=c.vx*fx+c.vz*fz;var v:=Vector2(c.vx,c.vz).length();c.st+=clampf(st-c.st,-dt*5.5,dt*5.5);c.boost-=dt
	var off:=smoothstep(W-.3,W+3.,absf(c.o));var yaw:float=c.st*(1.12 if c.dr else 1.)*(.35 if c.air else 1.)*(1.75 if frein else 1.28)*smoothstep(0.,14.,v)*(1.-.18*smoothstep(30.,55.,v));c.a+=yaw*dt
	var mx:=vm+(13. if c.boost>0. else 0.);var acc:=-21. if frein else maxf(-14.,(34. if c.boost>0. else 17.)*(1.-pow(vf/mx,2.)))
	acc-=off*(19. if vf>19. else 2.)
	if c.air:acc=0.
	vf=maxf(0.,vf+acc*dt);var f0:float=c.vx*fx+c.vz*fz;var lx:float=c.vx-fx*f0;var lz:float=c.vz-fz*f0;var g:=exp(-dt*(.4 if c.air else 3. if c.dr else 4.1));vf+=Vector2(lx,lz).length()*(1.-g)*.42
	c.vx=sin(c.a)*vf+lx*g;c.vz=cos(c.a)*vf+lz*g;c.v=Vector2(c.vx,c.vz).length();c.x+=c.vx*dt;c.z+=c.vz*dt
	var bd:=1e9;var k:int=c.idx
	for j in range(-6,9):
		var i:=posmod(c.idx+j,N);var d:=Vector2(T[i][0]-c.x,T[i][1]-c.z).length_squared()
		if d<bd:bd=d;k=i
	var q=T[k];var dx:float=c.x-q[0];var dz:float=c.z-q[1];var al:=dx*sin(q[2])+dz*cos(q[2]);c.o=dx*cos(q[2])-dz*sin(q[2]);var ds:float=k*DS+al-fposmod(c.s,L)
	if ds>L/2:ds-=L
	if ds<-L/2:ds+=L
	c.s+=ds;c.idx=k
	if absf(c.o)>21.:
		var e:float=c.o-signf(c.o)*21.;c.x-=cos(q[2])*e;c.z+=sin(q[2])*e;var ve:float=(c.vx*cos(q[2])-c.vz*sin(q[2]))*signf(c.o);if ve>0.:c.vx-=cos(q[2])*ve*signf(c.o);c.vz+=sin(q[2])*ve*signf(c.o)
	var y:=sol(c.s,c.o,c.x,c.z)
	if c.air:
		c.vy-=(23. if c.vy>0. else 12.)*dt;c.y+=c.vy*dt
		if c.y<=y:
			c.y=y;c.air=false
			if c.moi:secousse=.5
	else:
		var x:=pres(c.s,JS)
		if x>0. and x<4. and c.v>12. and absf(c.o)<8.8 and c.y>y+1.:
			c.air=true;c.vy=c.v*.21
			if c.moi:c.boost=.5
		elif y<c.y-1.2:c.air=true;c.vy=0.
		else:c.y=y
	c.spin+=vf*dt/.34;c.yaw=yaw
var secousse:=0.
func place(c:Dictionary,dt:float):
	var a:float=c.a;var fx:=sin(a);var fz:=cos(a);var tl:Vector2=c.tilt
	if not c.air:
		var i:float=c.s;var h1:=sol(i+1.5*cos(a-T[c.idx][2]),c.o,c.x+fx*1.5,c.z+fz*1.5);var h2:=sol(i-1.5*cos(a-T[c.idx][2]),c.o,c.x-fx*1.5,c.z-fz*1.5);var g1:=sol(i,c.o+.9,c.x+fz*.9,c.z-fx*.9);var g2:=sol(i,c.o-.9,c.x-fz*.9,c.z+fx*.9)
		tl=Vector2(atan((h1-h2)/3.),atan((g1-g2)/1.8))
	else:tl=Vector2(clampf(c.vy*.018,-.3,.3),0.)
	c.tilt=c.tilt.lerp(tl,1.-exp(-(4. if c.air else 14.)*dt));c.g.transform=Transform3D(Basis.from_euler(Vector3(-c.tilt.x,a,c.tilt.y),EULER_ORDER_YXZ),Vector3(c.x,c.y,c.z))
	c.b.rotation=Vector3(-.03 if c.boost>0. else 0.,c.dr*.38+c.st*.08,clampf(-c.get("yaw",0.)*c.v*.0022,-.09,.09))
	for k in 4:
		c.w[k][1].rotation.x=c.spin
		if k<2:c.w[k][0].rotation.y=clampf(c.st*.55,-.6,.6)
	c.an.global_transform=c.g.global_transform;c.pa.emitting=c.v>6. and not c.air and (absf(c.o)>8. or c.dr!=0)
func robot(c:Dictionary,dt:float):
	var k:float=c.sk*(1.-clampf(c.s-me.s,-160,160)/160.*.055);var cu:=0.
	for j in range(4,46,6):cu=maxf(cu,absf(wrapf(T[(c.idx+j+6)%N][2]-T[(c.idx+j)%N][2],-PI,PI))/(6.*DS)*(1.-j/92.))
	var vise:=minf(51.,sqrt(34./maxf(cu,.004)))*k;var to:=sin(c.s*.007+c.i*1.7)*3.4
	for d in cars:
		if d!=c:
			var g:float=d.s-c.s
			if g>0. and g<16. and absf(d.o-c.o)<2.5 and d.v<c.v+1.5:to=clampf(d.o+(-3.4 if d.o>c.o else 3.4),-7.,7.)
	for q in tours_ph:
		if q.k==0:
			var g:=pres(q.s,fposmod(c.s,L))
			if g>0. and g<34.:to=-signf(q.o)*4.6
	c.to+=clampf(to-c.to,-5.*dt,5.*dt);var p:=pt(c.s+9.+c.v*.5,c.to);var e:=wrapf(atan2(p.x-c.x,p.z-c.z)-c.a,-PI,PI);conduire(c,dt,clampf(e*2.4,-1,1),vise<c.v-5.,vise)
func _physics_process(dt:float):
	if etat=="grille":
		compte-=dt
		if compte<=0.:etat="course";annonce("Partez !")
		elif ceilf(compte)!=ceilf(compte+dt):annonce(str(int(ceilf(compte))))
	if etat=="course" or etat=="fin":
		temps+=dt
		for c in cars:
			if c.moi and etat=="course" and not auto:
				var st:=clampf(gauche+(1. if Input.is_physical_key_pressed(KEY_LEFT) or Input.is_physical_key_pressed(KEY_A) else 0.)-(1. if Input.is_physical_key_pressed(KEY_RIGHT) or Input.is_physical_key_pressed(KEY_D) else 0.)-(Input.get_joy_axis(0,JOY_AXIS_LEFT_X) if absf(Input.get_joy_axis(0,JOY_AXIS_LEFT_X))>.14 else 0.),-1,1)
				var b:=drift_t or Input.is_physical_key_pressed(KEY_DOWN) or Input.is_physical_key_pressed(KEY_SHIFT) or Input.is_joy_button_pressed(0,JOY_BUTTON_RIGHT_SHOULDER)
				if c.dr:
					if not b or c.air or c.v<14.:
						if c.ch>.65:c.boost=[.7,1.2,1.9][mini(2,int((c.ch-.65)/.8))]
						c.dr=0;c.ch=0.
					else:c.ch+=dt*(1.7 if st*c.dr>.5 else 1.25);st=c.dr*.47+st*.42
				elif b and absf(st)>.2 and c.v>16. and not c.air:c.dr=1 if st>0. else -1;c.ch=0.
				conduire(c,dt,st,false,52.)
			else:robot(c,dt)
		chocs()
	for c in cars:
		place(c,dt)
		if c.s>=L*TOURS and c.fin==0.:
			c.fin=temps
			if c.moi:etat="fin";annonce("Arrivée !");hud.fin.visible=true;hud.res.text="%de place   %s"%[rang(),duree(temps)]
	ruines(dt)
	if journal_on:journal()
var auto:=false
var journal_on:=false
var jt:=0
func journal():
	jt+=1
	if jt%20==0:print("triangles ",RenderingServer.get_rendering_info(RenderingServer.RENDERING_INFO_TOTAL_PRIMITIVES_IN_FRAME)," appels ",RenderingServer.get_rendering_info(RenderingServer.RENDERING_INFO_TOTAL_DRAW_CALLS_IN_FRAME))
	if jt%600==0 or (etat=="fin" and jt%60==0):
		var l:=""
		for c in cars:l+=" %s s=%d o=%.1f v=%.0f f=%.1f"%[c.n,c.s,c.o,c.v,c.fin]
		print("%.0f"%temps,l)
		var bas:=0;for b in blocs:if b.position.y<relief(b.position.x,b.position.z)-1.:bas+=1
		print("  tours ",tours_ph.map(func(q):return q.e)," enfouis ",bas)
func chocs():
	for i in cars.size():
		for j in range(i+1,cars.size()):
			var a=cars[i];var b=cars[j];var d:=Vector2(a.x-b.x,a.z-b.z);var l:=d.length()
			if l<2.5 and absf(a.y-b.y)<1.6:
				var n:=d/maxf(l,.01);var p:=(2.5-l)*.5;a.x+=n.x*p*.6;a.z+=n.y*p*.6;b.x-=n.x*p*.6;b.z-=n.y*p*.6;var r:float=(a.vx-b.vx)*n.x+(a.vz-b.vz)*n.y
				if r<0.:var J:=-r*.62;a.vx+=n.x*J;a.vz+=n.y*J;b.vx-=n.x*J;b.vz-=n.y*J
func ruines(dt:float):
	for q in tours_ph:
		var c0:=q.b[0].get_meta("t0").origin as Vector3
		if q.e==0:
			for c in cars:
				var g:=pres(q.s,fposmod(c.s,L))
				if q.k!=0:
					if c.moi and g<78. and g>12. and c.v>15.:q.e=1;q.t=.15
				elif absf(g)<3.4 and absf(c.o-q.o)<3.6 and c.v>4.:
					q.e=2;q.t=9.
					for b in q.b:b.freeze=false;b.linear_velocity=Vector3(c.vx,0,c.vz)*randf_range(.55,.95)+Vector3(randf_range(-3,3),randf_range(1.5,5.5),randf_range(-3,3));b.angular_velocity=Vector3(randf_range(-6,6),randf_range(-6,6),randf_range(-6,6))
					c.vx*=.72;c.vz*=.72;if c.moi:secousse=1.
					break
		elif q.e==1:
			q.t-=dt
			if q.t<=0.:
				q.e=2;q.t=11.
				for i in q.b.size():
					var b=q.b[i];b.freeze=i<6
					if i>=6:var u:=float(i/6)/9.;b.linear_velocity=q.d*(1.2+8.4*u*u)+Vector3(randf_range(-.8,.8),.6*u,randf_range(-.8,.8));b.angular_velocity=Vector3(q.d.z,0,-q.d.x)*1.2*u
				if (cam.global_position-c0).length()<60.:secousse=.6
		else:
			q.t-=dt
			for c in cars:
				if c.y<3.+c0.y and Vector2(c.x-c0.x,c.z-c0.z).length()<20.:
					for b in q.b:
						if not b.freeze and (b.global_position-c.g.global_position-Vector3(0,.6,0)).length_squared()<2.4 and b.linear_velocity.length()<c.v*.5:b.linear_velocity+=Vector3(c.vx,2.,c.vz)*.6;c.vx*=.93;c.vz*=.93;if c.moi:secousse=maxf(secousse,.35)
			if q.t<=0. and (cam.global_position-c0).length()>70.:
				q.e=0
				for b in q.b:b.freeze=true;b.linear_velocity=Vector3.ZERO;b.angular_velocity=Vector3.ZERO;b.transform=b.get_meta("t0")

func rang()->int:
	var r:=1
	for c in cars:
		if c!=me and ((c.fin>0. and (me.fin==0. or c.fin<me.fin)) or (c.fin==0. and me.fin==0. and c.s>me.s)):r+=1
	return r
func duree(t:float)->String:return "%d:%05.2f"%[int(t)/60,fmod(t,60.)]
func camera(dt:float):
	var P:Vector3=me.g.global_position
	if etat=="menu":
		var b:float=me.a+.62+sin(Time.get_ticks_msec()*.00012)*.55;cam.position=P+Vector3(sin(b)*6.4,2.1,cos(b)*6.4);cam.look_at(P+Vector3(0,.9,0));return
	var va:float=atan2(me.vx,me.vz) if me.v>4. else me.a;var ta:float=me.a+wrapf(va-me.a,-PI,PI)*.45;cam_a+=wrapf(ta-cam_a,-PI,PI)*(1.-exp(-6.5*dt));secousse*=exp(-6.*dt)
	var port:=get_viewport().get_visible_rect().size.aspect()<.8;var k:=smoothstep(10.,54.,me.v);var r:=(6.9 if port else 5.3)+k*.9+(.35 if me.boost>0. else 0.)
	var sh:=Vector3(randf()-.5,randf()-.5,randf()-.5)*secousse*.35;cam.position=Vector3(P.x-sin(cam_a)*r,P.y+(2.8 if port else 2.25),P.z-cos(cam_a)*r)+sh
	cam.look_at(Vector3(P.x+sin(cam_a)*9.,P.y+(.6 if port else 1.),P.z+cos(cam_a)*9.));cam.fov=lerpf(cam.fov,(74. if port else 60.)+k*11.+(6. if me.boost>0. else 0.),1.-exp(-6.*dt))
var niv:=0
var lent:=0.
func qualite(dt:float):
	# baisse la finesse toute seule si l'appareil ne suit pas
	if etat=="menu":return
	lent=lent+dt if Engine.get_frames_per_second()<44. else maxf(0.,lent-dt*2.)
	if lent>1.6 and niv<5 and not auto:
		lent=0.;niv+=1
		if niv==1:get_viewport().scaling_3d_scale=.8
		elif niv==2:
			for g in get_tree().get_nodes_in_group("herbe"):g.visibility_range_end=36. if tactile else 50.
		elif niv==3:get_viewport().scaling_3d_scale=.62;get_viewport().msaa_3d=Viewport.MSAA_DISABLED
		elif niv==4:
			for g in get_tree().get_nodes_in_group("herbe"):g.visibility_range_end=24.
		else:soleil.shadow_enabled=false;get_viewport().scaling_3d_scale=.5
var soleil:DirectionalLight3D
func _process(dt:float):
	qualite(dt)
	camera(dt)
	for m in herbe_m:m.set_shader_parameter("perso",me.g.global_position)
	if hud.jeu.visible:
		hud.pos.text="%d%s"%[rang(),"er" if rang()==1 else "e"];hud.tour.text="Tour %d/%d"%[clampi(int(me.s/L)+1,1,TOURS),TOURS];hud.tps.text=duree(temps);hud.kmh.text="%d km/h"%int(me.v*3.6);hud.fps.text="%d images/s"%Engine.get_frames_per_second();hud.carte.queue_redraw()
func _input(ev:InputEvent):
	var w:=get_viewport().get_visible_rect().size
	if ev is InputEventScreenTouch:
		tactile=true
		if ev.pressed:
			if ev.position.x<w.x*.5:tid=ev.index;tx0=ev.position.x
			else:drift_t=true;did=ev.index
		elif ev.index==tid:tid=-1;gauche=0.
		elif ev.index==did:drift_t=false
	elif ev is InputEventScreenDrag and ev.index==tid:
		var R:=w.x*.09;var d:float=(ev.position.x-tx0)/R
		if absf(d)>1.15:tx0=ev.position.x-signf(d)*R*1.15;d=signf(d)
		gauche=-signf(d)*pow(minf(1.,absf(d)),1.2)
var did:=-1
func annonce(t:String):
	hud.msg.text=t;hud.msg.modulate.a=1.;var tw:=create_tween();tw.tween_interval(.5);tw.tween_property(hud.msg,"modulate:a",0.,.35)
func lab(p:Control,t:String,taille:int,anc:int,pos:Vector2,c:=Color.WHITE)->Label:
	var l:=Label.new();l.text=t;var s:=LabelSettings.new();s.font=load("res://tx/lilita.ttf");s.font_size=taille;s.font_color=c;s.outline_size=int(taille*.3);s.outline_color=Color(.1,.14,.25);l.label_settings=s;p.add_child(l);l.set_anchors_and_offsets_preset(anc);l.position+=pos;return l
func interface():
	var cl:=CanvasLayer.new();add_child(cl);var J:=Control.new();J.set_anchors_preset(Control.PRESET_FULL_RECT);J.mouse_filter=Control.MOUSE_FILTER_IGNORE;cl.add_child(J);hud.jeu=J;J.visible=false
	hud.pos=lab(J,"6e",76,Control.PRESET_TOP_LEFT,Vector2(22,6));hud.tour=lab(J,"",28,Control.PRESET_TOP_LEFT,Vector2(26,98));hud.tps=lab(J,"0:00.00",30,Control.PRESET_TOP_RIGHT,Vector2(-150,12));hud.kmh=lab(J,"",34,Control.PRESET_CENTER_BOTTOM,Vector2(-60,-56));hud.fps=lab(J,"",16,Control.PRESET_BOTTOM_LEFT,Vector2(16,-30))
	hud.msg=lab(J,"",110,Control.PRESET_CENTER,Vector2(0,-130),Color(1,.82,.2));hud.msg.horizontal_alignment=HORIZONTAL_ALIGNMENT_CENTER;hud.msg.grow_horizontal=Control.GROW_DIRECTION_BOTH
	hud.aide=lab(J,"",26,Control.PRESET_CENTER_BOTTOM,Vector2(0,-190));hud.aide.horizontal_alignment=HORIZONTAL_ALIGNMENT_CENTER;hud.aide.grow_horizontal=Control.GROW_DIRECTION_BOTH
	var K:=Control.new();K.set_anchors_preset(Control.PRESET_TOP_RIGHT);K.position=Vector2(-190,60);J.add_child(K);hud.carte=K;K.draw.connect(func():
		var q:=PackedVector2Array();var f:=func(x,z):return Vector2(150-(x+20)*.235,150-(z+300)*.235)
		for i in range(0,N,8):q.append(f.call(T[i][0],T[i][1]))
		q.append(q[0]);K.draw_polyline(q,Color(.1,.14,.25,.7),11.,true);K.draw_polyline(q,Color.WHITE,4.,true)
		for c in cars:K.draw_circle(f.call(c.x,c.z),8. if c.moi else 5.,Color(1,.7,.1) if c.moi else Color(.25,.55,1)))
	var M:=Control.new();M.set_anchors_preset(Control.PRESET_FULL_RECT);cl.add_child(M);hud.menu=M
	var t1:=lab(M,"Patte au plancher",64,Control.PRESET_CENTER_TOP,Vector2(0,40),Color(1,.82,.2));t1.grow_horizontal=Control.GROW_DIRECTION_BOTH;var t2:=lab(M,"Essai avec le moteur Godot : Vallée des ruines",24,Control.PRESET_CENTER_TOP,Vector2(0,122));t2.grow_horizontal=Control.GROW_DIRECTION_BOTH
	bouton(M,"Démarrer",Vector2(-130,-130),depart)
	var F:=Control.new();F.set_anchors_preset(Control.PRESET_FULL_RECT);F.mouse_filter=Control.MOUSE_FILTER_IGNORE;cl.add_child(F);F.visible=false;hud.fin=F;hud.res=lab(F,"",46,Control.PRESET_CENTER,Vector2(0,20));hud.res.grow_horizontal=Control.GROW_DIRECTION_BOTH;bouton(F,"Rejouer",Vector2(-130,-130),func():F.visible=false;depart())
func bouton(p:Control,t:String,pos:Vector2,fn:Callable):
	var b:=Button.new();b.text=t;b.custom_minimum_size=Vector2(260,78);b.add_theme_font_override("font",load("res://tx/lilita.ttf"));b.add_theme_font_size_override("font_size",36)
	for n in ["normal","hover","pressed","focus"]:
		var s:=StyleBoxTexture.new();s.texture=load("res://tx/bouton.webp");s.set_texture_margin_all(0);s.set_content_margin_all(8);if n=="pressed":s.modulate_color=Color(.85,.85,.85)
		b.add_theme_stylebox_override(n,s)
	for n in ["font_color","font_hover_color","font_pressed_color","font_focus_color"]:b.add_theme_color_override(n,Color(.29,.11,0))
	p.add_child(b);b.set_anchors_and_offsets_preset(Control.PRESET_CENTER_BOTTOM);b.grow_horizontal=Control.GROW_DIRECTION_BOTH;b.offset_left=-130;b.offset_right=130;b.offset_bottom=pos.y+86;b.offset_top=pos.y+8;b.pressed.connect(fn)
