exec(open('f24.py').read().split("op('p1.js')")[0])
import re
op('p3.js')
for k,n in(('pois',"{id:'pois',n:'Acier brossé',p:8,c:'#8b939f',c2:'#5d6570',px:120,m:.7,r:.32,css:'linear-gradient(120deg,#c9ced6,#6b727c 50%,#aab1bc)'},"),('coeurs',"{id:'coeurs',n:'Endurance',p:1,c:'#12294a',c2:'#e8600f',px:280,css:'linear-gradient(90deg,#12294a 38%,#e8600f 38% 46%,#12294a 46% 54%,#e8600f 54% 62%,#12294a 62%)'},"),('arcenciel',"{id:'arcenciel',n:'Titane bleui',p:0,c:'#5a63a8',c2:'#fff',px:600,m:1,r:.2,e:1.5,css:'linear-gradient(150deg,#b88a5a,#6a4a8a 45%,#3a63a8 70%,#8fb0c9)'},")):
    s,q=re.subn(r"^\{id:'%s'.*?'\},$"%k,lambda m:n,s,flags=re.M);assert q==1,k
op('')
