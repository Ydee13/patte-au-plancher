import sys
from PIL import Image
L=sys.argv[1:];o=Image.new('RGB',(1072,165*len(L)))
for i,m in enumerate(L):o.paste(Image.open(f'th4_{m}.jpg'),(0,i*165))
o.save('c2.jpg',quality=86)
