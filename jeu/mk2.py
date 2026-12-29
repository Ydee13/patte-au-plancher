import json
g=json.load(open('../bl/garage2.json'));w=json.load(open('../bl/world2.json'))
open('../rallye/garage2.js','w').write("// véhicules, roues, parachutes et pilotes ajoutés : chargés après le reste\n(function(o){Object.assign(GAR.cars,o.cars);GAR.wld=o.wld})("+json.dumps(dict(cars=g,wld=w),separators=(',',':'))+");\n")
