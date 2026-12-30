# copie le jeu dans le dépôt GitHub (page complète : icône, installation, aperçu de lien)
import os,shutil,re,json
from PIL import Image
S='/home/claude/rallye';D='/home/claude/memory-3d';U='https://angelovds.me/patte-au-plancher/'
for f in os.listdir(D):
    if f in('.git','godot-essai'):continue
    p=os.path.join(D,f);shutil.rmtree(p) if os.path.isdir(p) else os.remove(p)
for f in os.listdir(S):
    if f=='old.html' or f=='tx.js' and 'tx.js' not in open(S+'/index.html').read():continue
    p=S+'/'+f;(shutil.copytree if os.path.isdir(p) else shutil.copy)(p,D+'/'+f)
desc="Jeu de course 3D arcade : 30 circuits, 11 coupes, loopings, drift, objets, 20 pouvoirs, 28 véhicules, 20 pilotes. Seul ou en ligne à 6, au doigt, au clavier ou à la manette."
h=open(D+'/index.html').read();h=re.sub(r'<meta name="claude:search"[^>]*>\n','',h)
h=h.replace('<title>Patte au Plancher</title>\n',f'''<title>Patte au Plancher</title>
<meta name="description" content="{desc}">
<meta name="theme-color" content="#1b2440">
<link rel="icon" href="icons/icon-192.png">
<link rel="apple-touch-icon" href="icons/apple-touch-icon.png">
<link rel="manifest" href="manifest.webmanifest">
<meta property="og:title" content="Patte au Plancher">
<meta property="og:description" content="{desc}">
<meta property="og:image" content="{U}icons/apercu.jpg">
<meta property="og:url" content="{U}">
''',1);assert 'og:url' in h;open(D+'/index.html','w').write(h)
os.makedirs(D+'/icons');i=Image.open('icone.png')
for n,s in(('icon-192',192),('icon-512',512),('apple-touch-icon',180)):i.resize((s,s),3).save(f'{D}/icons/{n}.png')
Image.open('gp2.png').convert('RGB').resize((1200,675),3).crop((0,22,1200,652)).save(D+'/icons/apercu.jpg',quality=86)
json.dump({"name":"Patte au Plancher","short_name":"Patte","description":desc,"lang":"fr","id":"./","start_url":"./","scope":"./","display":"fullscreen","display_override":["fullscreen","standalone"],"orientation":"any","background_color":"#1b2440","theme_color":"#1b2440","categories":["games"],"icons":[{"src":f"icons/icon-{s}.png","sizes":f"{s}x{s}","type":"image/png","purpose":"any"} for s in(192,512)]+[{"src":"icons/icon-maskable-512.png","sizes":"512x512","type":"image/png","purpose":"maskable"}]},open(D+'/manifest.webmanifest','w'),ensure_ascii=False,indent=2)
open(D+'/sw.js','w').write('''// Efface les fichiers gardés par l'ancien jeu sur les appareils, puis se désinstalle.
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil((async()=>{
  for(const k of await caches.keys())if(k.startsWith("memory-"))await caches.delete(k);
  await self.registration.unregister();
})()));
''')
open(D+'/README.md','w').write(f'''# Patte au Plancher

Le jeu : {U}

{desc}

| | Téléphone | Clavier | Manette (PS5) |
|---|---|---|---|
| Tourner | flèches à l'écran | ← → | stick ou croix |
| Déraper, figure en l'air | Drift | ↓ | R1 |
| Lancer l'objet | case objet | Espace | L1 |
| Pause | Pause | Échap | Options |

## En ligne

Jusqu'à 6 joueurs, avec un code ou en partie rapide ; des robots complètent la grille.
Les joueurs sont reliés directement entre eux (WebRTC, avec PeerJS pour les présenter) : pas de compte ni de base de données. Le premier du salon le tient, et le suivant prend la relève s'il part.

Les comptes passent par Firebase (Authentication). La sauvegarde du compte demande en plus une Realtime Database, à créer dans la console Firebase.
Les règles de sécurité sont dans `database.rules.json`, à coller dans la console Firebase : Realtime Database, onglet Règles.
''')
open(D+'/.nojekyll','w').close()

c=open('conf.html').read();open(D+'/confidentialite.html','w').write(c)
shutil.copy('database.rules.json',D+'/database.rules.json')
Image.open('icone_m.png').resize((512,512),3).save(D+'/icons/icon-maskable-512.png')
