W='{"neige":[{"s":330}],"canyon":[{"s":1500}],"lagon":[{"s":1000}],"volcan":[{"s":900}]}' D=3 timeout 280 node g.js a6.js
for q in 2 1; do Q=$q MP=neige,lagon D=3 timeout 200 node g.js pf.js 2>&1 | cut -c1-90;done
D=3 timeout 420 node g.js a5.js
echo DONE
