# bruit de nuage en volume (64x64x64, sans raccord) : cellules rondes emboîtées = choux-fleurs
import numpy as np
n=64;out=np.zeros((n,n,n));g=(np.indices((n,n,n)).transpose(1,2,3,0)+.5)/n
def cell(k,seed):
    r=np.random.default_rng(seed).random((k,k,k,3));x=g*k;i=x.astype(int);d=np.full((n,n,n),9.)
    for a in(-1,0,1):
        for b in(-1,0,1):
            for c in(-1,0,1):
                j=i+np.array([a,b,c]);q=j+r[j[...,0]%k,j[...,1]%k,j[...,2]%k];d=np.minimum(d,((q-x)**2).sum(-1))
    return 1-np.clip(np.sqrt(d),0,1)
for k,w,s in((4,.58,1),(8,.27,2),(16,.15,3)):out+=w*cell(k,s)
s=np.argsort(out.ravel());o=np.empty(out.size);o[s]=np.linspace(0,1,out.size);o=.55*o.reshape(out.shape)+.45*(out-out.min())/(out.max()-out.min())
(o*255).astype('u1').tofile('/home/claude/tor/tex/vol.bin')
