D=2 timeout 105 node g.js ph.js | cut -c1-300; python3 - <<'E'
from PIL import Image
a=[Image.open(f'ph{x}.png').convert('RGB') for x in('0m','0','1m','1','2')]
s=Image.new('RGB',(1660,1190))
s.paste(a[0].resize((390,844)),(0,0));s.paste(a[1].resize((390,844)),(400,0));s.paste(a[2].resize((844,390)),(810,0));s.paste(a[3].resize((844,390)),(810,400));s.paste(a[4].resize((667,375)),(810,800));s.save('pa.png')
E
