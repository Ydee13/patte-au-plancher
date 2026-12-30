p='/home/claude/rallye/index.html';s=open(p).read()
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:80]);s=s.replace(a,b)
r("const SH=62;","const SH=50;");r("shadow.radius=2.4","shadow.radius=3.4");r("const f=30,q=","const f=state==='home'||!$('end').hidden?4:26,q=")
r("mix(vec3(l),c,.9)","mix(vec3(l),c,1.)")
r("setRGB(2.4,.07,.05)","setRGB(1.5,.02,.012)");r("setRGB(9,.7,.35)","setRGB(6,.16,.08)")
r("box(.03,.05,.8,k*.99,.93,-1.28),","")
r("min(devicePixelRatio||1,2)","min(devicePixelRatio||1,touch?1.75:2)")
r("pr=max(.7,pr*.8);slow=0;size()","pr=max(.7,pr*.8);slow=0;size();if(pr<1.2&&sun.shadow.mapSize.x>1024){sun.shadow.mapSize.set(1024,1024);sun.shadow.map.dispose();sun.shadow.map=null}")
open(p,'w').write(s)
t=open('t2.js').read();i=t.index("await S('4.png')");j=t.index("await p.setViewportSize")
t=t[:i]+"await S('4.png');await run(30000);await p.waitForTimeout(7000);await p.screenshot({path:'6.png',timeout:90000});console.log(await p.evaluate(()=>game.rows.map(r=>r.c.n+' '+r.t.toFixed(1)).join(' | ')));"+t[j:]
open('t4.js','w').write(t)
