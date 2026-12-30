import subprocess
from fontTools.ttLib import TTFont
from PIL import Image,ImageDraw,ImageFont,ImageFilter,ImageOps
U='/home/claude/rallye/ui/'
for n in('700-italic','700-normal'):f=TTFont(f'/tmp/f/node_modules/@fontsource/barlow-condensed/files/barlow-condensed-latin-{n}.woff2');f.flavor=None;f.save(f'/home/claude/bl/barlow-{n}.ttf')
def svg(s,out,w=256,h=256,txt=None):
    open('/tmp/i.svg','w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}">{s}</svg>');subprocess.run(['rsvg-convert','-w',str(w),'/tmp/i.svg','-o','/tmp/i.png'],check=True);im=Image.open('/tmp/i.png').convert('RGBA')
    if txt:
        t,sz,col=txt;f=ImageFont.truetype('barlow-700-italic.ttf',sz);ImageDraw.Draw(im).text((w/2,h/2),t,font=f,fill=col,anchor='mm')
    im.save(U+out,quality=92,method=6)
defs='<defs><linearGradient id="g" x2="0" y2="1"><stop offset="0" stop-color="#2b3038"/><stop offset="1" stop-color="#14171c"/></linearGradient><linearGradient id="o" x2="0" y2="1"><stop offset="0" stop-color="#f26a1b"/><stop offset="1" stop-color="#c8470a"/></linearGradient></defs>'
rond=lambda c,o=.86:defs+f'<circle cx="128" cy="128" r="120" fill="url(#g)" fill-opacity="{o}" stroke="{c}" stroke-width="7"/>'
svg(rond('#8b939f')+'<path d="M150 72 88 128l62 56" fill="none" stroke="#fff" stroke-width="20" stroke-linejoin="miter"/>','b_l.webp')
svg(rond('#8b939f')+'<path d="M106 72l62 56-62 56" fill="none" stroke="#fff" stroke-width="20"/>','b_r.webp')
svg(defs+'<circle cx="128" cy="128" r="120" fill="url(#o)" fill-opacity=".94" stroke="#ffb27a" stroke-width="5"/><circle cx="128" cy="128" r="104" fill="none" stroke="#000" stroke-opacity=".25" stroke-width="4"/>','b_d.webp',txt=('DRIFT',84,'#fff'))
svg(rond('#8b939f',.62)+'<path d="M50 106 28 128l22 22M206 106l22 22-22 22" fill="none" stroke="#fff" stroke-width="8"/>','st_b.webp')
svg(defs+'<circle cx="128" cy="128" r="118" fill="url(#o)" stroke="#ffb27a" stroke-width="6"/><path d="M92 100h72M92 128h72M92 156h72" stroke="#fff" stroke-opacity=".75" stroke-width="9"/>','st_k.webp')
svg(defs+'<path d="M34 8H248V222L222 248H8V34Z" fill="url(#g)" fill-opacity=".9" stroke="#8b939f" stroke-width="7"/>','slot2.webp');svg(defs+'<path d="M34 8H248V222L222 248H8V34Z" fill="url(#g)" stroke="#8b939f" stroke-width="7"/>','slot.webp')
svg('<circle cx="128" cy="128" r="120" fill="#fff"/><circle cx="128" cy="128" r="110" fill="#c81e1e"/><path d="M92 186V110a38 38 0 0 1 76 0v40" fill="none" stroke="#fff" stroke-width="20"/><path d="M138 140h60l-30 42z" fill="#fff"/>','nu_u.webp')
svg('<rect x="3" y="3" width="250" height="138" rx="69" fill="#14171c" stroke="#6b727c" stroke-width="6"/><circle cx="72" cy="72" r="48" fill="#aab1bc"/>','u_sw0.webp',256,144)
svg('<rect x="3" y="3" width="250" height="138" rx="69" fill="#d9530e" stroke="#ffb27a" stroke-width="6"/><circle cx="184" cy="72" r="48" fill="#fff"/>','u_sw1.webp',256,144)
A='/home/claude/rallye_avant_adulte/ui/'
for n in('u_cad','u_mol'):
    a=Image.open(A+n+'.webp').convert('RGBA');g=ImageOps.colorize(ImageOps.grayscale(a),'#0c0e12','#eceef2',mid='#5d6570').convert('RGBA');g.putalpha(a.split()[3]);g.save(U+n+'.webp',quality=90)
a=Image.open(A+'u_cad_l.webp').convert('RGBA');g=Image.new('RGBA',a.size,'#f26a1b');g.putalpha(a.split()[3]);g.save(U+'u_cad_l.webp',quality=90)
a=Image.open(A+'creme.webp').convert('RGBA');g=ImageOps.colorize(ImageOps.grayscale(a),'#0e0b07','#6b5538',mid='#2c2116').convert('RGBA');g.putalpha(a.split()[3]);g.save(U+'creme.webp',quality=88)
