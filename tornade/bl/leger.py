# version légère d'une voiture pour les ennemis : python3 leger.py nom prefixe
import bpy,sys
from PIL import Image
v,n=sys.argv[1:3];bpy.ops.wm.read_factory_settings(use_empty=True);bpy.ops.import_scene.gltf(filepath=f'tex/{v}.glb')
for o in list(bpy.context.scene.objects):
    if o.type!='MESH':continue
    m=o.modifiers.new('d','DECIMATE');m.ratio=.42 if 'roue' not in o.name else .16
bpy.ops.export_scene.gltf(filepath=f'tex/{v}_l.glb',export_format='GLB',export_apply=True,export_yup=True)
for a,b,q in(('c','e',82),('g','eg',80)):Image.open(f'tex/{n}_{a}.webp').convert('RGB').resize((1024,1024),3).save(f'tex/{n}_{b}.webp',quality=q)
