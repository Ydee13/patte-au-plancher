# icônes et écrans de démarrage
from PIL import Image,ImageDraw
import os,glob
T='/home/claude/t/';R='android/app/src/main/res/';NUIT=(16,19,24)
I=Image.open(T+'icone.png').convert('RGB');M=Image.open(T+'icone_m.png').convert('RGB')
def rond(im,s,q):
    m=Image.new('L',(s*4,s*4),0);ImageDraw.Draw(m).rounded_rectangle((0,0,s*4-1,s*4-1),q*4,fill=255);a=im.resize((s,s),3).convert('RGBA');a.putalpha(m.resize((s,s),3));return a
for d,s in dict(mdpi=48,hdpi=72,xhdpi=96,xxhdpi=144,xxxhdpi=192).items():
    p=R+'mipmap-'+d+'/';rond(I,s,int(s*.22)).save(p+'ic_launcher.png');rond(I,s,s//2).save(p+'ic_launcher_round.png');M.resize((s*108//48,)*2,3).save(p+'ic_launcher_foreground.png')
for f in glob.glob(R+'drawable*/splash.png'):os.remove(f)
for d in glob.glob(R+'drawable-land-*')+glob.glob(R+'drawable-port-*'):os.rmdir(d)
open(R+'drawable/splash.xml','w').write('<?xml version="1.0" encoding="utf-8"?>\n<layer-list xmlns:android="http://schemas.android.com/apk/res/android">\n    <item android:drawable="@color/nuit" />\n</layer-list>\n')
open(R+'values/ic_launcher_background.xml','w').write('<?xml version="1.0" encoding="utf-8"?>\n<resources>\n    <color name="ic_launcher_background">#22272F</color>\n    <color name="nuit">#101318</color>\n</resources>\n')
A='ios/App/App/Assets.xcassets/'
I.save(A+'AppIcon.appiconset/AppIcon-512@2x.png')
s=Image.new('RGB',(2732,2732),NUIT);k=rond(I,620,140);s.paste(k,(1056,1056),k)
for f in glob.glob(A+'Splash.imageset/*.png'):s.save(f,optimize=True)
