# mise en ligne : bash dep.sh "message"
cd /home/claude/memory-3d && cp -r /home/claude/tor/site/* . && sed -i "s/src=\"jeu.js\"/src=\"jeu.js?v=$(md5sum jeu.js|cut -c1-8)\"/" index.html; git add -A; git commit -qm "$1

Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>"; git push -q origin main 2>&1 | grep -i err
cd /home/claude/src; cp -r /home/claude/tor/{src,bl,index.html,build.sh,dep.sh} tornade/; cp /home/claude/tor/{d1,d2,d3,m1,m2,o2,e_auto}.js tornade/; git add tornade; git commit -qm "$1

Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>"; git push -q origin HEAD 2>&1 | grep -i err; sleep 60; gh run list -R Ydee13/patte-au-plancher -w pages-build-deployment -L 1
