W='{"volcan":[{"s":900}],"lagon":[{"s":1000}],"neige":[{"s":330}]}' D=3 timeout 280 node g.js a6.js
for q in 2 1 0; do Q=$q MP=neige D=3 timeout 300 node g.js pf.js 2>&1 | cut -c1-300;done
echo DONE
