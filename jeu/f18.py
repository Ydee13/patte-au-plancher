exec(open('f1.py').read().split("ed('p1.js'")[0])
s=open('p3.js').read()
i=s.index("const cars=PL.map");t=s[i:]
def r(a,b,n=1):
    global t
    assert t.count(a)==n,(t.count(a),a[:80]);t=t.replace(a,b)
r("g.add(b);const br=","const tk=new THREE.Group(),ti=new THREE.Group();g.add(tk);tk.add(ti);tk.position.y=.6;ti.position.y=-.6;ti.add(b);const br=")
r("g.add(h);","ti.add(h);",2)
r("return{...d,i,g,b,br,","return{...d,i,g,b,tk,br,")
r("c.b.rotation.y=c.dv+(c.spT>0?(1-c.spT/1.1)**.7*12.566:0);","c.tk.rotation.set(0,c.dv+(c.spT>0?(1-max(0,min(1,c.spT/1.1)))**.7*12.566:0),0);c.tk.position.y=.6;")
r("if(c.hop>0)c.b.position.y+=sin","if(c.hop>0)c.tk.position.y+=sin")
r("c.trk===2?c.b.rotation.x-=e:c.b.rotation.y+=e*c.trD;","c.trk===2?c.tk.rotation.x-=e:c.tk.rotation.y+=e*c.trD;")
open('p3.js','w').write(s[:i]+t)
