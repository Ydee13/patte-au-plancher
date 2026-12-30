R=$(curl -sS -m 20 "https://api.github.com/repos/Ydee13/patte-au-plancher/actions/runs?per_page=1&branch=app" | python3 -c "import json,sys;print(json.load(sys.stdin)['workflow_runs'][0]['id'])")
curl -sS -m 20 "https://api.github.com/repos/Ydee13/patte-au-plancher/actions/runs/$R/jobs" | python3 -c "
import json,sys
for j in json.load(sys.stdin)['jobs']:print(j['name'],j['status'],j['conclusion'],' / '.join(s['name'][:28]+':'+str(s['conclusion'] or s['status']) for s in j['steps'] if s['status']!='pending' and not s['name'].startswith('Post')))"
