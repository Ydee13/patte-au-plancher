p='/home/claude/rallye/index.html';s=open(p).read()
for a,b in [("(q*q*165+30)*(.45+1.0*","(q*q*92+34)*(.6+.8*"),("u=cos(a)*r/210+40,v=sin(a)*r/210+40","u=cos(a)*r/270+40,v=sin(a)*r/270+40"),("sn=ss(.36,.5,n.y+noise(a.x*.05,a.z*.05)*.3-.12)","sn=ss(.4,.5,n.y+noise(a.x*.05,a.z*.05)*.3-.1)")]:
    assert s.count(a)==1,a;s=s.replace(a,b)
open(p,'w').write(s)
