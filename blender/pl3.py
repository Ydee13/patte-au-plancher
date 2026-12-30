import sys
from PIL import Image
L=sys.argv[2:];S=Image.new('RGB',(480*4,360*((len(L)+3)//4)),(70,110,160))
for i,n in enumerate(L):a=Image.open(n).convert('RGBA').resize((480,360),3);S.paste(a,(i%4*480,i//4*360),a)
S.save(sys.argv[1])
