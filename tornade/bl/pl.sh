python3 -c "
from PIL import Image
im=Image.new('RGB',(1560,1040),'#556')
for i,f in enumerate(('bruit.png','terre.jpg','terre_n.png','champ.jpg','bois.png','ble.png')):
    a=Image.open('tex/'+f).convert('RGBA');a.thumbnail((515,515));b=a.convert('RGB') if f!='ble.png' else a;im.paste(b,(i%3*520,i//3*520),a if f=='ble.png' else None)
im.save('out/t.jpg')"
