import json,os
s=open('v2.html').read()
def sl(a,b):
    i=s.index(a);j=s.index(b,i);return s[i:j]
# style adulte : contraste
CT=1
def rr(t,a,b):
    assert t.count(a)==1,(t.count(a),a[:70]);return t.replace(a,b)
A=sl("const $=i=>","/* ---------- Moteur")
G=sl("function merge(list)","{ // sapins")
C=sl("/* ---------- Voitures","const PL=")
C=rr(C,"mTyre=new THREE.MeshStandardMaterial({color:0x101014,roughness:.95})","mTyre=snowy(new THREE.MeshStandardMaterial({color:0x101014,roughness:.95}),4)")
C=rr(C,"color:0xd9dbe4,roughness:.8}),2)","color:0xd9dbe4,roughness:.8}),1)")
P=sl("const HF=","function size()")
P=rr(P,"tm:{value:0}}","tm:{value:0},ex:{value:.8}}");P=rr(P,"tm:{value:0},ex","uw:{value:0},tm:{value:0},ex");P=rr(P,"uniform float m,as,tm;","uniform float m,as,tm,ex,uw;");P=rr(P,"aces(c*.80)","aces(mix(c,c*vec3(.62,1.12,1.18)+vec3(.0,.012,.018),uw)*ex)")
P=rr(P,"rgb*.16+","rgb*.07+");P=rr(P,"rgb*.2;","rgb*.07;");P=rr(P,"*.026*s.z","*.006*s.z");P=rr(P,"vec3(.93,1.0,1.06),c*vec3(1.03,1.,.94)","vec3(.97,1.0,1.03),c*vec3(1.01,1.,.98)");P=rr(P,"mix(vec3(l),c,1.);","mix(vec3(l),c,sa);c=mix(c*vec3(.92,.99,1.08),c*vec3(1.04,1.0,.94),smoothstep(.05,.65,l));");P=rr(P,"r)*.5;","r)*.34;");P=rr(P,"*.022;","*.007;");P=rr(P,"*.085:0","*.03:0");P=rr(P,"smoothstep(.95,1.7,length(k*vec2(.85,.95)))","smoothstep(1.3,2.3,length(k*vec2(.85,.8)))")
P=rr(P,"uw:{value:0},tm","uw:{value:0},lite:{value:0},tm");P=rr(P,"tm,ex,uw;","tm,ex,uw,lite;");P=rr(P,"for(int i=0;i<9;i++)c+=texture2D(t,u-d*bl*(float(i)+n-.5)/9.).rgb;c/=9.;","if(bl<.0004||lite>.5)c=texture2D(t,u).rgb;else{for(int i=0;i<6;i++)c+=texture2D(t,u-d*bl*(float(i)+n-.5)/6.).rgb;c/=6.;}");P=rr(P,"if(s.z>0.){","if(s.z>0.&&lite<.5){");P=rr(P,"i<18","i<9");P=rr(P,"/22.;","/11.;");P=rr(P,"*.006*s.z","*.012*s.z")
Z=sl("function size()","addEventListener('resize',size);")
Z=rr(Z,"R.setPixelRatio(pr)","R.setPixelRatio(max(pr,outR))")
P=rr(P,"if(bl<.0004||lite>.5)c=texture2D(t,u).rgb;","if(bl<.0004||lite>.5)c=fx(u);")
P=rr(P,"void main(){float n=h(gl_FragCoord","uniform vec2 px;\n// agrandissement net : bicubique (5 lectures) puis accentuation bornée\nvec3 up(vec2 u){vec2 p=u/px,c=floor(p-.5)+.5,f=p-c,f2=f*f,f3=f2*f;vec2 w0=-.5*f3+f2-.5*f,w1=1.5*f3-2.5*f2+1.,w3=.5*f3-.5*f2,w2=1.-w0-w1-w3,w12=w1+w2,tc=(c+w2/w12)*px,t0=(c-1.)*px,t3=(c+2.)*px;\n vec3 m=texture2D(t,tc).rgb,a1=texture2D(t,vec2(tc.x,t0.y)).rgb,a2=texture2D(t,vec2(t0.x,tc.y)).rgb,a3=texture2D(t,vec2(t3.x,tc.y)).rgb,a4=texture2D(t,vec2(tc.x,t3.y)).rgb;float k1=w12.x*w0.y,k2=w0.x*w12.y,k3=w3.x*w12.y,k4=w12.x*w3.y,k0=w12.x*w12.y;\n vec3 r=(m*k0+a1*k1+a2*k2+a3*k3+a4*k4)/(k0+k1+k2+k3+k4),lo=min(m,min(min(a1,a2),min(a3,a4))),hi=max(m,max(max(a1,a2),max(a3,a4)));r+=(r-(a1+a2+a3+a4)*.25)*.22;return clamp(r,lo,hi);}\nvec3 tq(vec2 u){vec3 c=min(texture2D(t,u).rgb,vec3(6.));return c/(1.+max(c.r,max(c.g,c.b)));}\nfloat lu(vec3 c){return dot(c,vec3(.3,.59,.11));}\n// contours lissés\nvec3 fx(vec2 u){vec3 cu=up(u);float a=lu(tq(u+px*vec2(-.75))),b=lu(tq(u+px*vec2(.75,-.75))),d=lu(tq(u+px*vec2(-.75,.75))),e=lu(tq(u+px*vec2(.75))),mn=min(min(a,b),min(d,e)),mx=max(max(a,b),max(d,e)),rg=(mx-mn)/(mx+.08);if(rg<.12)return cu;\n vec2 q=vec2(-((a+b)-(d+e)),(a+d)-(b+e));float k=1./(min(abs(q.x),abs(q.y))+max((a+b+d+e)*.031,.004));q=clamp(q*k,-5.,5.)*px;vec3 A=.5*(tq(u-q*.1667)+tq(u+q*.1667)),B=A*.5+.25*(tq(u-q*.5)+tq(u+q*.5));float l=lu(B);if(l<mn||l>mx)B=A;B/=max(1.-max(B.r,max(B.g,B.b)),.1);return mix(cu,B,smoothstep(.12,.3,rg));}\nvoid main(){float n=h(gl_FragCoord")
P=rr(P,"U.as.value=cam.aspect;","U.as.value=cam.aspect;U.px.value.set(1/w,1/h);")
P=rr(P,"function draw(t){","function draw(t){if(ECO){R.toneMappingExposure=mF.uniforms.ex.value;R.setRenderTarget(null);R.render(scene,cam);return}")
P=rr(P,"lite:{value:0},tm","lite:{value:0},px:{value:new THREE.Vector2(1,1)},tm")
f=lambda n:open(n).read().replace('/*MDL*/',open('/home/claude/bl/models.min.json').read()) if n=='p2.js' else open(n).read()
import subprocess;subprocess.run(['python3','maps2.py'],check=True);p1=f('p1.js');assert p1.count("let M,T,L,DS,curve,mb$='';")==1
_i=p1.index('const E0=');_j=p1.index('\nconst mod=',_i);p1=p1[:_j]+'\n'+f('maps2.js')+p1[_j:]
assert P.count('c*c*(3.-2.*c),.22)')==1;P=rr(P,'uw:{value:0},lite','sa:{value:.9},uw:{value:0},lite');P=rr(P,'tm,ex,uw,lite;','tm,ex,uw,lite,sa;');P=P.replace('c*c*(3.-2.*c),.22)','c*c*(3.-2.*c),.58)')
open('/home/claude/rallye/index.html','w').write(f('head.html')+A+p1+G+f('p2.js')+f('p2k.js')+f('p2g.js')+C+f('p3.js')+f('p3h.js')+f('p3m.js')+f('p3n.js')+P+Z+f('p35.js')+f('sco2.js')+f('p4.js')+f('p44.js')+f('p45.js')+f('p5.js'))
