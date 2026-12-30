def ed(f,L):
    s=open(f).read()
    for a,b in L:
        assert s.count(a)==1,(f,s.count(a),a[:80]);s=s.replace(a,b)
    open(f,'w').write(s)
ed('p1.js',[
("ea:.22,bank:.8","ea:.15,bank:.5"),("lvl:-5,","lvl:-3.1,"),("lerp(b,-14+fbm(x*.009+3,z*.009)*13,ss(44,98,d))","lerp(b,-11+fbm(x*.009+3,z*.009)*12.5,ss(29,66,d))"),
("smoothstep(-3.4,-1.4,p.y)*e","smoothstep(-2.5,-1.2,p.y)*e"),("smoothstep(-3.7,-4.7,p.y)*e","smoothstep(-2.1,-2.9,p.y)*e"),
("n:[1500,2300],r:[14.6,34],cl:.3","n:[620,900],r:[14.6,26],cl:.4"),
("float rs=1.-smoothstep(.6,.88,nn.y);","float rs=(1.-smoothstep(.6,.88,nn.y))*smoothstep(150.,25.,length(vViewPosition));"),
("vec3(.30,.085,.04),vec3(.56,.235,.105)","vec3(.25,.095,.055),vec3(.47,.225,.125)"),("rk*=.55+.8*n3(p*vec3(.7,3.2,.7))","rk*=.7+.5*mix(.5,n3(p*vec3(.7,2.4,.7)),smoothstep(160.,30.,length(vViewPosition)))"),
("ss(42,78,d))}","ss(30,62,d))}"),("bank:1.1,sky:[[.42","bank:.7,sky:[[.42")])
ed('p2.js',[("new THREE.Color(2.6,2.1,1.7)","new THREE.Color(1.5,1.0,.75)")])
ed('p3.js',[("rgba(10,14,34,.1)","rgba(8,8,14,.1)"),("gl_PointSize=min(d.x*h/max(-m.z,.5),h*.3);","gl_PointSize=min(d.x*h/max(-m.z,.5),h*mix(.3,.0125,s));"),
(".05+rnd()*.09,.95,0)",".03+rnd()*.075,.9,0)"),("(rear?.42:.3)*D","(rear?.36:.26)*D")])
