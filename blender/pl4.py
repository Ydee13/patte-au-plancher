import sys;from PIL import Image,ImageDraw
F=sys.argv[2:];n=int(sys.argv[1]);S=360;h=270
im=Image.new('RGB',(n*S,-(-len(F)//n)*h),'#9aa3ad');d=ImageDraw.Draw(im)
for i,f in enumerate(F):
    a=Image.open(f).convert('RGBA');b=a.getbbox();a=a.crop(b);a.thumbnail((S-10,h-20));x,y=i%n*S,i//n*h;im.paste(a,(x+(S-a.width)//2,y+(h-a.height)//2),a);d.text((x+6,y+4),f.split('/')[-1][:-4],fill='black')
im.save('c4.jpg',quality=88)
