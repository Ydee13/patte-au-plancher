# fabrique www/ (le jeu, sans aucun fichier venu d'internet)
import os,re,shutil
S='/home/claude/rallye';A=os.path.dirname(os.path.abspath(__file__));D=A+'/www'
shutil.rmtree(D,ignore_errors=True);os.makedirs(D+'/lib')
for f in os.listdir(S):
    if f in('old.html','tx.js'):continue
    (shutil.copytree if os.path.isdir(S+'/'+f) else shutil.copy)(S+'/'+f,D+'/'+f)
shutil.copy('/home/claude/t/node_modules/three/build/three.min.js',D+'/lib/');shutil.copy(A+'/node_modules/@capacitor/core/dist/capacitor.js',D+'/lib/');shutil.copy(A+'/natif/natif.js',D+'/lib/')
shutil.copy('/home/claude/t/node_modules/three/LICENSE',D+'/lib/three-licence.txt');shutil.copy(A+'/node_modules/@fontsource/inter/LICENSE',D+'/lib/inter-licence.txt')
css=''
for w in(500,700,800):
    shutil.copy(f'{A}/node_modules/@fontsource/inter/files/inter-latin-{w}-normal.woff2',f'{D}/lib/inter{w}.woff2');css+=f"@font-face{{font-family:Inter;font-weight:{w};src:url(lib/inter{w}.woff2) format('woff2');font-display:swap}}"
h=open(D+'/index.html').read()
def r(a,b):
    global h;assert h.count(a)==1,(a,h.count(a));h=h.replace(a,b)
h=re.sub(r'<meta name="claude:search"[^>]*>\n','',h)
r('<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@500;700;800&display=swap">','<style>'+css+'#bnet,#acct,#fs{display:none!important}</style>\n<script src="lib/capacitor.js"></script><script src="lib/natif.js"></script>')
r('https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.min.js','lib/three.min.js')
r('href="confidentialite.html" target="_blank" rel="noopener"','href="https://angelovds.me/patte-au-plancher/confidentialite.html" target="_blank" rel="noopener"')
open(D+'/index.html','w').write(h)
print('restes en ligne :',sorted(set(re.findall(r'https?://[\w./-]+',h))));os.system('du -sh '+D)
