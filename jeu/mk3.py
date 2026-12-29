import json
B='/home/claude/bl/';R='/home/claude/rallye/'
open(R+'kit.js','w').write('var KIT='+open(B+'kit.json').read()+';Object.assign(WLD,KIT);')
open(R+'flore.js','w').write('var FLO='+open(B+'flore.json').read()+',MNT='+open(B+'mont.json').read()+';')
