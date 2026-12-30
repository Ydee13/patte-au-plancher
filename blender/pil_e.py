exec(open('pilotes.py').read())
FN['b_mino']=lambda:tronc('#23262e','#d9771a','#d9dce2',12);FN['h_mino']=lambda:casque('#d9771a','#16181d','#e8eaee',oreilles());W={}
for k in('b_mino','h_mino'):SZ[k]=.9;W[k]=export(k);W[k+'_f']=W[k]
open('/home/claude/rallye_e/pil.js','w').write('Object.assign(WLD,'+json.dumps(W,separators=(',',':'))+');')
