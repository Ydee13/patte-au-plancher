p='/home/claude/rallye/index.html';s=open(p).read()
def r(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a);s=s.replace(a,b)
r("const a=(i%A)/A*2*PI,r=880+j*26,u=cos(a)*5+20,v=sin(a)*5+20;","const a=(i%A)/A*2*PI,r=860+j*24,u=cos(a)*r/210+40,v=sin(a)*r/210+40;")
r("noise(u*f+j*.055*f+o*7,v*f+j*.05*f)*2-1);q+=am*w*w;am*=.5;f*=2.1}","noise(u*f+o*7,v*f+o*3)*2-1);q+=am*w*w;am*=.5;f*=2.1}")
r("const e=ss(0,17,j)*(1-ss(19,26,j)*.7);return V(CX+cos(a)*r,-12+e*(q*q*118+40)*(.75+.5*noise(u*1.3,v*1.3)),CZ+sin(a)*r)","const e=ss(-2,18,j);return V(CX+cos(a)*r,-14+e*(q*q*165+30)*(.45+1.0*noise(u*.6+9,v*.6)),CZ+sin(a)*r)")
r("sn=ss(.42,.62,n.y+noise(a.x*.03,a.z*.03)*.22-.08)","sn=ss(.36,.5,n.y+noise(a.x*.05,a.z*.05)*.3-.12)")
r("lerp(haze,.28+.5*(1-ss(0,130,y)))","lerp(haze,.1+.55*(1-ss(0,150,y)))")
r("new THREE.Color(0x7c83ad)","new THREE.Color(0x8089b4)")
r("rnd()**1.7*125","rnd()**1.5*95");r("touch?2300:3200","touch?3000:4000");r("a.z*.02)<.33","a.z*.02)<.3")
r("0xffc08a,4.1","0xffb676,5.2");r("0x8fa6e0,0x8a8fb8,.85","0x86a2e6,0x8a8fb0,.8");r("0xcfb0ad,.00185","0xd9b29c,.0017");r("toneMappingExposure=.98","toneMappingExposure=1.04")
r("v*96+abs(q)*3","v*150+abs(q)*3");r("?.13:0),t*.8","?.09:0),t*.75")
r("float w=.72-smoothstep(.95,.3,vP.y)*.33","float w=.76-smoothstep(.85,.3,vP.y)*.27")
r("#lap{text-align:center;","#lap{white-space:pre;text-align:center;")
r("AI=[.9,.975,1.035]","AI=[.9,.975,1.05]")
open(p,'w').write(s)
t=open('/home/claude/t/t.js').read()
i=t.index("await run(100);");j=t.index("await p.setViewportSize")
t=t[:i]+"""const S=async f=>{await p.waitForTimeout(700);await p.screenshot({path:f,timeout:90000})};
await run(260);await S('2.png');await run(900);await S('3.png');
await p.evaluate(()=>0);for(let i=0;i<400;i++){const s=await p.evaluate(()=>game.me.s%game.L);if(s>game_L-75)break;await run(s>game_L-250?10:120)}await S('4.png');await run(500);await S('5.png');await run(900);await S('6.png');
""".replace('game_L','2074.8')+t[j:]
open('/home/claude/t/t2.js','w').write(t)
