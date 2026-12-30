for m in $1; do for i in 1 2; do rm -f thn_${m}?.png; s=$(date +%s); MP=$m D=1 timeout 200 node g.js thn.js 2>&1 | grep -aE "PE|ERR|imeout" | cut -c1-200 | head -3; ls thn_${m}3.png >/dev/null 2>&1 && break; done; echo $m $(( $(date +%s)-s ))s; python3 -c "
from PIL import Image
o=Image.new('RGB',(1072,163))
for i in range(4):o.paste(Image.open(f'thn_$m{i}.png').convert('RGB').resize((267,163),3),(i*268,0))
o.save('th4_$m.jpg',quality=88)" 2>&1 | tail -1; done; echo DONE
