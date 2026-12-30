python3 - <<'E'
from PIL import Image;import base64,io,json
o={}
for m in['neige','lagon','canyon','volcan']:
    b=io.BytesIO();Image.open(f'th_{m}.png').convert('RGB').resize((320,195),Image.LANCZOS).save(b,'JPEG',quality=80);o[m]='data:image/jpeg;base64,'+base64.b64encode(b.getvalue()).decode()
json.dump(o,open('th.json','w'))
E
