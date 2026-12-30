import json
g=json.load(open('../bl/garage3.json'));w=json.load(open('../bl/world3.json'))
open('../rallye/garage3.js','w').write("// troisième série : véhicules, roues et parachutes\n(function(o){Object.assign(GAR.cars,o.cars);GAR.wld=o.wld})("+json.dumps(dict(cars=g,wld=w),separators=(',',':'))+");\n")
