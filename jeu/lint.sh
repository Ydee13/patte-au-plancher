python3 - <<'P'
import re
s=open('/home/claude/rallye/index.html').read()
b=max(re.findall(r'<script(?![^>]*src)[^>]*>(.*?)</script>',s,re.S),key=len);open('lint/a.js','w').write(b)
P
(cd lint; eslint a.js -f json | python3 -c "
import json,sys
ok='FLO MNT Image document localStorage innerWidth innerHeight atob addEventListener requestAnimationFrame TXD CARS window setTimeout clearTimeout THREE GAR matchMedia WLD performance navigator location setInterval clearInterval'.split()
print(sorted({(m['message'],m['line']) for f in json.load(sys.stdin) for m in f['messages'] if not any(\"'\"+o+\"'\" in m['message'] for o in ok)}))")
