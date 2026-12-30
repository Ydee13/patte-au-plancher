exec(open('f1.py').read().split("ed('p1.js'")[0])
ed('p2.js',[
("diffuseColor.a*=1.+max(0.,log2(length(fwidth(vMapUv*vec2(${W2}.,${HH}.)))))*.35;","float lod=max(0.,log2(length(fwidth(vMapUv*vec2(${W2}.,${HH}.)))));diffuseColor.a*=1.+min(lod,3.)*.1;"),
("(diffuseColor.a-.42)/max(fwidth(diffuseColor.a),.0001)+.5","(diffuseColor.a-.4)/mix(.22,.75,min(lod/3.,1.))+.5"),
])
ed('p3.js',[("dt*(st===c.dr?1.25:st?.6:.9)","dt*(st===c.dr?1.7:st?.8:1.25)")])
