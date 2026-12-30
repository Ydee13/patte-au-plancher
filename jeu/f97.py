exec(open('f24.py').read().split("op('p1.js')")[0])
def rx(a,b,n=1):
    global s;assert s.count(a)==n,(s.count(a),a[:80]);s=s.replace(a,b)
op('p1.js')
i=s.index("/* Mode très léger, pour");j=s.index("if(ECO){document.document",i);blk=s[i:j];s=s[:i]+s[j:]
blk=blk.replace("const g=R.getContext(),e=","const c=document.createElement('canvas');c.width=c.height=1;const g=c.getContext('webgl2')||c.getContext('webgl'),e=").replace("return String(g.getParameter(e?e.UNMASKED_RENDERER_WEBGL:g.RENDERER))","const r=String(g.getParameter(e?e.UNMASKED_RENDERER_WEBGL:g.RENDERER)),l=g.getExtension('WEBGL_lose_context');if(l)l.loseContext();return r")
rx("const R=new THREE.WebGLRenderer({canvas:$('c'),antialias:false,",blk+"const R=new THREE.WebGLRenderer({canvas:$('c'),antialias:ECO&&!/Mali-(4\\d\\d|T6|T72)|Adreno \\(TM\\) 3|SGX/i.test(GPU),")
op('p2.js')
rx("function wMat(mode,x={}){const m=new THREE.MeshStandardMaterial({","const eMat=o=>{const{metalness,roughness,envMapIntensity,...q}=o;return new THREE.MeshLambertMaterial(q)};\nfunction wMat(mode,x={}){const m=(ECO?eMat:o=>new THREE.MeshStandardMaterial(o))({")
rx("m.customProgramCacheKey=()=>'w'+mode;m.onBeforeCompile=s=>{","m.customProgramCacheKey=()=>'w'+mode;m.onBeforeCompile=s=>{if(ECO&&M)ambi(s,1);")
rx("m.computeBoundingSphere();world.add(m);dcr.push({m,x,z,r:","m.computeBoundingSphere();world.add(m);const gl=ECO&&g.index&&g.index.count>600?lodG(g,.17):0;dcr.push({m,...(gl?{g,h:gl,pt:1}:0),x,z,r:")
rx("const h=q>n?d.h:d.g;","const h=q>(d.pt?-d.r*.62:n)?d.h:d.g;")
rx("q<(ECO?70+d.r*11:","q<(d.pt?f:ECO?70+d.r*11:")
op('')
