# pictogrammes sobres (game-icons, CC BY 3.0 ; tabler, MIT)
import json,subprocess
from PIL import Image,ImageDraw,ImageFilter
G=json.load(open('/tmp/f/node_modules/@iconify-json/game-icons/icons.json'))['icons'];T=json.load(open('/tmp/f/node_modules/@iconify-json/tabler/icons.json'))['icons']
import sys
if len(sys.argv)>1:
    for q in sys.argv[1:]:print(q,[k for k in G if q in k][:25],'|',[k for k in T if q in k][:12])
    raise SystemExit
def svg(b,c,S=256,sz=512):
    t=b.replace('currentColor',c);open('/tmp/i.svg','w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {sz} {sz}" fill="{c}">{t}</svg>');subprocess.run(['rsvg-convert','-w',str(S),'-h',str(S),'/tmp/i.svg','-o','/tmp/i.png'],check=True);return Image.open('/tmp/i.png').convert('RGBA')
P=dict(turbo='rocket-thruster',turbo3='rocket-thruster*3',comete='fire-ray',comete3='fire-ray*3',glace='frozen-orb',pelote='spiked-ball',poisson='missile-swarm',piege='land-mine',lait='oil-drum',bulle='shield',fantome='invisible',aimant='magnet',ressort='jump-across',grappin='grapple',geant='expand',dore='gold-shell',creme='splash',orage='lightning-storm',onde='sonic-boom',pilote='missile-pod')
P.update(json.load(open('choix.json')) if __import__('os').path.exists('choix.json') else {})
U='/home/claude/rallye/ui/'
for k,n in P.items():
    m=n.endswith('*3');b=G[n.replace('*3','')]['body'];im=Image.new('RGBA',(256,256))
    if m:
        a=svg(b,'#ffffff',128)
        for x,y in((64,4),(2,122),(126,122)):im.alpha_composite(a,(x,y))
    else:im.alpha_composite(svg(b,'#ffffff',216),(20,20))
    al=im.split()[3];sh=Image.new('RGBA',im.size,(0,0,0,0));sh.putalpha(al.filter(ImageFilter.GaussianBlur(5)).point(lambda v:int(v*.75)));Image.alpha_composite(sh,im).save(f'{U}p_{k}.webp',quality=92,method=6)
Q=dict(u_rouage='settings',u_cle='car',u_or='trophy',u_globe='world',u_drap='flag-3',u_note='music',u_hp='volume',u_diam='photo',u_doigt='hand-finger',u_plein='maximize',u_vib='device-mobile-vibration',u_casque='helmet',u_pinceau='spray',u_argent='trophy',u_bronze='trophy')
for k,n in Q.items():
    c={'u_or':'#f2b632','u_argent':'#c9ced6','u_bronze':'#c07a45','u_casque':'#fff'}.get(k,'#ffffff')
    if k=='u_casque':im=svg(G['full-motorcycle-helmet']['body'],c,128)
    else:im=svg(T[n]['body'],c,128,24)
    im.save(U+k+'.webp',quality=92,method=6)
