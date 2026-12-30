D=1 timeout 105 node g.js sw.js 2>&1 | cut -c1-300; python3 -c "
from PIL import Image
a=[Image.open(f'sw{i}.png').convert('RGB') for i in(0,1)];s=Image.new('RGB',(a[0].width*2,a[0].height));s.paste(a[0],(0,0));s.paste(a[1],(a[0].width,0));s.save('s.png')"
