python3 - <<'E'
from PIL import Image
import os
s=Image.new('RGB',(1650,844))
for i,x in enumerate(('a0','a1')):s.paste(Image.open(f'ph{x}.png').convert('RGB').resize((390,844)),(i*400,0))
for i,x in enumerate(('b0','b1')):
    if os.path.exists(f'ph{x}.png'):s.paste(Image.open(f'ph{x}.png').convert('RGB').resize((844,390)),(805,i*400))
s.save('pa.png')
E
