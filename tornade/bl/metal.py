# tôle usée raccordable : rayures, crasse, auréoles (R=teinte, V=rugosité)
import numpy as np
from PIL import Image
r=np.random.default_rng(9);N=512
def br(e):
    f=np.fft.fftfreq(N)[:,None];g=np.fft.fftfreq(N)[None];k=np.sqrt(f*f+g*g);k[0,0]=1;a=np.fft.ifft2(np.fft.fft2(r.normal(size=(N,N)))/k**e).real;a-=a.min();return a/a.max()
def s(x,a,b):t=np.clip((x-a)/(b-a),0,1);return t*t*(3-2*t)
g=br(1.5);f=br(.8);c=br(1.15)
ra=np.zeros((N,N))
for _ in range(420):
    x,y=r.random(2)*N;a=r.normal(0,.35)+(1.57 if r.random()<.2 else 0);L=int(20+r.random()**3*260);t=np.arange(L);w=(.25+.75*r.random())*np.sin(t/L*np.pi);ra[(y+np.sin(a)*t).astype(int)%N,(x+np.cos(a)*t).astype(int)%N]+=w
ra=np.clip(ra,0,1);sale=s(g,.50,.72);t=.80+.14*(f-.5)+.18*ra-.42*sale*(.5+.5*c);ro=.34+.40*sale+.16*(c-.5)+.14*(1-ra)*f
rgb=np.stack([t,t*(1-.06*sale),t*(1-.16*sale)],-1);Image.fromarray((np.clip(rgb,0,1)*255).astype('u1')).save('/home/claude/tor/tex/metal.jpg',quality=86)
Image.fromarray((np.clip(np.stack([np.ones_like(ro),ro,np.ones_like(ro)*(1-.55*sale)],-1),0,1)*255).astype('u1')).save('/home/claude/tor/tex/metal_g.jpg',quality=84)
