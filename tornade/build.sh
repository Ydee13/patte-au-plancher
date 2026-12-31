cd /home/claude/tor; mkdir -p site/tex site/ui; npx esbuild src/jeu.js --bundle --minify --format=iife --target=es2020 --outfile=site/jeu.js 2>&1 | grep -v "^$" ; cp index.html site/; cp tex/{ble.webp,bois.jpg,bruit.png,champ.jpg,beton.jpg,facade.jpg,terre.jpg,terre_n.jpg,asphalte.jpg,asphalte_n.jpg,neige.jpg,neige_n.jpg,sable.jpg,sable_n.jpg,scorie.jpg,scorie_n.jpg,pick_c.webp,pick_g.webp,roue_c.webp,roue_g.webp,pickup.glb,fourgon.glb,pickup_l.glb,fourgon_l.glb,gt_l.glb,berline_l.glb,pick_e.webp,pick_eg.webp,four_e.webp,four_eg.webp,gt_e.webp,gt_eg.webp,berl_e.webp,berl_eg.webp,berline.glb,break.glb,gt.glb,berl_c.webp,berl_g.webp,brea_c.webp,brea_g.webp,gt_c.webp,gt_g.webp,coupe.glb,four_c.webp,four_g.webp,coup_c.webp,coup_g.webp,vol.bin,sapin.webp,metal.jpg,metal_g.jpg} site/tex/
cp ui/*.jpg site/ui/; cp node_modules/@fontsource/inter-tight/files/inter-tight-latin-500-normal.woff2 site/ui/it5.woff2; cp node_modules/@fontsource/inter-tight/files/inter-tight-latin-800-normal.woff2 site/ui/it8.woff2; cp node_modules/@fontsource/saira-condensed/files/saira-condensed-latin-500-normal.woff2 site/ui/sc5.woff2; cp node_modules/@fontsource/saira-condensed/files/saira-condensed-latin-700-normal.woff2 site/ui/sc7.woff2; cp node_modules/@fontsource/saira-stencil-one/files/saira-stencil-one-latin-400-normal.woff2 site/ui/ss.woff2; cp node_modules/@fontsource/vt323/files/vt323-latin-400-normal.woff2 site/ui/vt.woff2; du -sh site

python3 - <<'PY' # reduit
from PIL import Image
for n in('pick','four','coup','berl','brea','gt'):
    for s in'cg':Image.open(f'tex/{n}_{s}.webp').convert('RGB').resize((1024,1024),3).save(f'site/tex/{n}_{s}.webp',quality=84)
for n in('pick','four','gt','berl'):
    for s in('e','eg'):Image.open(f'tex/{n}_{s}.webp').convert('RGB').resize((512,512),3).save(f'site/tex/{n}_{s}.webp',quality=82)
PY
rm -f site/tex/coup_e*.webp
