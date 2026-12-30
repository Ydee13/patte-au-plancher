D=1 timeout 200 node g.js ps.js > ps.log 2>&1
timeout 280 node mp.js mp2.js > mp.log 2>&1
timeout 600 node g.js a5.js > a5.log 2>&1
echo DONE
