from PIL import Image
import sys
L='turbo comete piege bulle onde turbo3 comete3 orage glace geant dore aimant lait pelote fantome grappin pilote ressort poisson creme'.split()
o=Image.new('RGB',(7*230,3*230),(47,116,255))
for i,k in enumerate(L):
    try:a=Image.open(f'../rallye/ui/p_{k}.webp').convert('RGBA').resize((220,220))
    except Exception as e:print(e);continue
    o.paste(a,(i%7*230,i//7*230),a)
o.save('pi.png')
