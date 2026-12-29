import sys
from PIL import Image
o,c,w,h=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),int(sys.argv[4]);L=sys.argv[5:]
s=Image.new('RGB',(c*w,-(-len(L)//c)*h),'#9fb4d0')
for i,n in enumerate(L):
    a=Image.open(n).convert('RGBA');a.thumbnail((w,h));s.paste(a,((i%c)*w+(w-a.width)//2,(i//c)*h+(h-a.height)//2),a)
s.save(o)
