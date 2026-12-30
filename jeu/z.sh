timeout 280 node g.js b1.js
python3 - <<'E'
from PIL import Image;import base64,io,json
o={}
for m in['neige','lagon','canyon','volcan']:
    b=io.BytesIO();Image.open(f'th_{m}.png').convert('RGB').resize((320,195),Image.LANCZOS).save(b,'JPEG',quality=80);o[m]='data:image/jpeg;base64,'+base64.b64encode(b.getvalue()).decode()
json.dump(o,open('th.json','w'))
E
python3 asm.py
timeout 420 node g.js a5.js
W='{"neige":[{"s":700}],"canyon":[{"s":560}],"lagon":[{"s":1345}],"volcan":[{"s":60}]}' D=2 timeout 240 node g.js a6.js
D=1.75 timeout 170 node g.js m1.js
D=2 timeout 150 node g.js r1.js
echo DONE
