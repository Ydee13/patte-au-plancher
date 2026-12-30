import sys
from PIL import Image
L=sys.argv[1:];o=Image.new('RGB',(1070,402*len(L)))
for i,m in enumerate(L):
  a=Image.open(f'pl_{m}.jpg');a=a.crop((0,0,a.width,444)).resize((1070,400));o.paste(a,(0,i*402))
o.save('c1.jpg',quality=84)
