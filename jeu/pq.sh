for q in 3 2 1 0; do echo Q$q; Q=$q MP=neige D=3 timeout 170 node g.js pf.js 2>&1 | cut -c1-900; done; echo DONE
