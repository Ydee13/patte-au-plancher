import bpy,math,os
from PIL import Image
import numpy as np
D=bpy.data;im=[]
for k in range(4):
    bpy.ops.wm.read_factory_settings(use_empty=True);s=bpy.context.scene;s.render.engine='CYCLES';s.cycles.samples=48;s.cycles.use_denoising=True;s.cycles.volume_bounces=2;s.render.film_transparent=True;s.render.resolution_x=s.render.resolution_y=192;s.view_settings.view_transform='Standard'
    bpy.ops.mesh.primitive_cube_add(size=2.4);o=bpy.context.object;m=D.materials.new('v');m.use_nodes=True;t=m.node_tree;n=t.nodes;n.clear();lk=t.links.new
    out=n.new('ShaderNodeOutputMaterial');v=n.new('ShaderNodeVolumePrincipled');v.inputs['Color'].default_value=(.95,.95,.95,1);lk(v.outputs[0],out.inputs['Volume']);tc=n.new('ShaderNodeTexCoord')
    ns=n.new('ShaderNodeTexNoise');ns.noise_dimensions='4D';ns.inputs['W'].default_value=k*3.7;ns.inputs['Scale'].default_value=1.7;ns.inputs['Detail'].default_value=5;lk(tc.outputs['Object'],ns.inputs['Vector'])
    ln=n.new('ShaderNodeVectorMath');ln.operation='LENGTH';lk(tc.outputs['Object'],ln.inputs[0])
    a=n.new('ShaderNodeMath');a.operation='MULTIPLY_ADD';lk(ns.outputs[0],a.inputs[0]);a.inputs[1].default_value=2.3;a.inputs[2].default_value=-.42
    b=n.new('ShaderNodeMath');b.operation='SUBTRACT';lk(a.outputs[0],b.inputs[0]);lk(ln.outputs['Value'],b.inputs[1])
    c=n.new('ShaderNodeMath');c.operation='MULTIPLY';c.use_clamp=False;lk(b.outputs[0],c.inputs[0]);c.inputs[1].default_value=16
    e=n.new('ShaderNodeMath');e.operation='MAXIMUM';lk(c.outputs[0],e.inputs[0]);e.inputs[1].default_value=0;lk(e.outputs[0],v.inputs['Density']);o.data.materials.append(m)
    l=D.lights.new('s','SUN');l.energy=6;q=D.objects.new('s',l);q.rotation_euler=(.6,.5,0);bpy.context.collection.objects.link(q);w=D.worlds.new('w');s.world=w;w.use_nodes=True;w.node_tree.nodes['Background'].inputs[0].default_value=(.45,.5,.6,1)
    cd=D.cameras.new('c');cd.type='ORTHO';cd.ortho_scale=2.5;co=D.objects.new('c',cd);co.location=(0,-6,0);co.rotation_euler=(math.pi/2,0,0);bpy.context.collection.objects.link(co);s.camera=co;s.render.filepath=os.path.abspath(f'o/puff{k}.png');bpy.ops.render.render(write_still=True);im.append(Image.open(s.render.filepath).convert('RGBA'))
S=Image.new('RGBA',(384,384))
for k,i in enumerate(im):S.paste(i,((k%2)*192,(k//2)*192))
a=np.array(S).astype(float);g=a[...,:3].mean(-1);g=np.where(a[...,3]>8,g,200);a[...,:3]=np.clip(g[...,None]*(235/np.percentile(g[a[...,3]>128],97)),0,255);Image.fromarray(a.astype('u1')).save('/home/claude/rallye/tx/puff.webp',quality=86,exact=True);print('alpha max',a[...,3].max(),a[...,3].mean())
