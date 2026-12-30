# vw.sh nom carte 'vues json'
MP=$2 V="$3" timeout 170 node g.js lk.js 2>&1 | grep -v '"L"' | cut -c1-400; i=0; while [ -f lk$i.png ]; do mv lk$i.png sh/$1$i.png; i=$((i+1)); done
