python3 - "$@" <<'P'
import sys
from PIL import Image
f=sys.argv[2:];w=800;h=450;c=2;s=Image.new('RGB',(c*w,-(-len(f)//c)*h))
for i,n in enumerate(f):s.paste(Image.open(n).convert('RGB').resize((w,h)),(i%c*w,i//c*h))
s.save(sys.argv[1])
P
