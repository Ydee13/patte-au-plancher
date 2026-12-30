import sys
from PIL import Image
a=[Image.open(f).resize((468,936)) if Image.open(f).height>Image.open(f).width else Image.open(f) for f in sys.argv[1:]]
s=Image.new('RGB',(sum(x.width for x in a),max(x.height for x in a)));q=0
for x in a: s.paste(x,(q,0));q+=x.width
s.save('s.png')
