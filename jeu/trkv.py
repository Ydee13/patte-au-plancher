import json
from PIL import Image,ImageDraw
D=json.load(open('trk2.json'));o=Image.new('RGB',(8*200,((len(D)+7)//8)*190),(30,40,60));d=ImageDraw.Draw(o)
for k,t in enumerate(D):
    x,y=k%8*200,k//8*190;f=lambda p:(x+20+(p[0]+60)*.21,y+95-p[1]*.21);d.line([f(p) for p in t['pt']]+[f(t['pt'][0])],fill=(255,255,255),width=4);d.text((x+5,y+3),f"{k} L{t['L']} l{len(t['pick'])} j{len(t['J'])}",fill=(255,210,80));d.ellipse([f(t['pt'][0])[0]-4,f(t['pt'][0])[1]-4,f(t['pt'][0])[0]+4,f(t['pt'][0])[1]+4],fill=(255,80,60))
o.save('trk2.png')
