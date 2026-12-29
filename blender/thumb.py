import sys,subprocess
which=sys.argv[1];sys.argv=['x','none'];from PIL import Image
if which=='g':
    exec(open('garage.py').read().split("if __name__=='__main__'")[0])
    PC=dict(kart='#e88a05',rally='#e88a05',buggy='#3fae2a',retro='#0f6a42',bolide='#0aa5d8',fusee='#e4e9f3',requin='#3f7fc4',baignoire='#18b8a8',burger='#dc8c2c',soucoupe='#7a3cf0',abeille='#ffc414',guitare='#d01226')
    def lin(h):return tuple((x/12.92 if x<=.04045 else((x+.055)/1.055)**2.4) for x in[int(h[i:i+2],16)/255 for i in(1,3,5)])
    def go(nm):
        def F():
            if nm in PC:MATS['paint']=mat('paint',lin(PC[nm]),0,.22,None,0,1)
            ALL[nm]()
            if nm in WP:
                for x,z,r,w in WP[nm]:
                    for k in S2:
                        b0=set(bpy.context.scene.objects);wheel()
                        for o in bpy.context.scene.objects:
                            if o not in b0:o.matrix_world=Matrix.Translation(G(k*x,r,z))@Matrix.Diagonal((w,r,r,1))@o.matrix_world
        shot(f'o/th_{nm}.png',F,(-4,-5,3) if nm in WP else(-4,-2.2,1.2),5.3 if nm in WP else 2.9,(0,0,.85 if nm=='buggy' else .62) if nm in WP else(0,0,0))
    L=list(ALL)
else:
    exec(open('world.py').read().split("if A[0]=='shot'")[0]);SPEC[TINT]=('#ff3340',.4,0,2);os.environ.update(H='2.6',ZM='2.4',RY='750',W='5.9')
    def go(nm):shot([nm],f'o/th_{nm}.png')
    L='v_pizza v_ovni v_rond v_delta v_papillon v_dragon v_ballons v_biplan glider'.split()
for n in L:
    go(n);a=Image.open(f'o/th_{n}.png').convert('RGBA');b=a.getbbox();a=a.crop(b);w,h=a.size;s=min(300/w,210/h);a=a.resize((int(w*s),int(h*s)),Image.LANCZOS);c=Image.new('RGBA',(320,230));c.paste(a,((320-a.width)//2,(230-a.height)//2));c.save(f"/home/claude/rallye/ui/g_{n.strip('_')}.webp",quality=86,method=6);print(n,flush=True)
