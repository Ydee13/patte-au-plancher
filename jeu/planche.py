import glob,sys
from PIL import Image
F=sorted(glob.glob(sys.argv[1]));n=int(sys.argv[2]);w=1700//n;I=[Image.open(f).convert('RGB') for f in F];h=max(i.height*w//i.width for i in I);o=Image.new('RGB',(1700,(len(I)+n-1)//n*h))
for k,i in enumerate(I):o.paste(i.resize((w,i.height*w//i.width),3),(k%n*w,k//n*h))
o.save('pl.jpg',quality=86);print(F)
