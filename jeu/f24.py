s='';F=''
def op(f):
    global s,F
    if F:open(F,'w').write(s)
    F=f;s=open(f).read() if f else ''
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:110]);s=s.replace(a,b)
op('p1.js')
r("const NZ=`","""// ombres : 4 lectures (téléphone) ou 9 (PC) au lieu de 36
{const k='shadowmap_pars_fragment',a='#elif defined( SHADOWMAP_TYPE_PCF_SOFT )',b='#elif defined( SHADOWMAP_TYPE_VSM )',c=CH[k],i=c.indexOf(a),j=c.indexOf(b,i);if(i>0&&j>0)CH[k]=c.slice(0,i+a.length)+`
 {vec2 z=shadowMapSize,ts=1./z,g=shadowCoord.xy*z+.5,f=fract(g),o=(floor(g)-.5)*ts;float Z=shadowCoord.z;
 #define SC(x,y) texture2DCompare(shadowMap,o+vec2(x,y)*ts,Z)
 if(z.x<1500.)shadow=mix(mix(SC(0.,0.),SC(1.,0.),f.x),mix(SC(0.,1.),SC(1.,1.),f.x),f.y);
 else{vec2 h=1.-f;shadow=(h.y*(h.x*SC(-1.,-1.)+SC(0.,-1.)+f.x*SC(1.,-1.))+h.x*SC(-1.,0.)+SC(0.,0.)+f.x*SC(1.,0.)+f.y*(h.x*SC(-1.,1.)+SC(0.,1.)+f.x*SC(1.,1.)))*.25;}}
`+c.slice(j)}
const NZ=`""")
# sol : ne calcule la terre que là où on la voit
r("vec4 z1=texture2D(tZ,p.xz*.0043),z2=texture2D(tZ,p.xz*.031);","vec4 z1=texture2D(tZ,p.xz*.0043),z2=texture2D(tZ,p.xz*.031);vec3 alb=vec3(.5),tn=vec3(0.,0.,1.),wn=nn;")
r(" vec2 gu=p.xz/${X.gs.toFixed(1)};vec3 alb=texture2D(tG,gu).rgb;alb=mix(alb,texture2D(tG,gu*.19+.3).rgb,.42);",""" ${road?`float ro=(vMapUv.x-.5)*66.,ry=vMapUv.y*26.,ra=abs(ro),af=fwidth(ro)+.012,ay=fwidth(ry)+.02;float sno=${M.id==='neige'?'1.':'0.'};
 float inR=(1.-smoothstep(8.-af,8.05+af,ra+sno*(z2.r-.5)*1.1))*smoothstep(.8,.97,vColor.r);float sw=sno*smoothstep(.60,.71,z1.b*.5+z2.r*.32+smoothstep(3.,8.,ra)*.2+z2.g*.08);`:'float inR=0.;'}
 vec2 gu=p.xz/${X.gs.toFixed(1)};${road?'if(inR<.995||sw>.01){':'{'}alb=texture2D(tG,gu).rgb;
 #ifndef LITE
 alb=mix(alb,texture2D(tG,gu*.19+.3).rgb,.42);
 #endif
 """)
r("vec3 tn=texture2D(tGn,gu).xyz*2.-1.;vec3 wn=nn+vec3(tn.x,0.,tn.y)*.75;","if(vd<LN){tn=texture2D(tGn,gu).xyz*2.-1.;wn=nn+vec3(tn.x,0.,tn.y)*.75;}")
r("ga=mix(ga,texture2D(tB,gu*.13).rgb,.35)*vec3(1.35,1.5,1.15)","\n#ifndef LITE\nga=mix(ga,texture2D(tB,gu*.13).rgb,.35);\n#endif\nga*=vec3(1.35,1.5,1.15)")
r("alb=mix(alb,ga,gr);tn=texture2D(tBn,gu*.55).xyz*2.-1.;wn=mix(wn,nn+vec3(tn.x,0.,tn.y)*.9,gr);}","alb=mix(alb,ga,gr);if(vd<LN){tn=texture2D(tBn,gu*.55).xyz*2.-1.;wn=mix(wn,nn+vec3(tn.x,0.,tn.y)*.9,gr);}}")
r("r1=mix(r1,(texture2D(tR,q.zy*.23).rgb*ww.x+texture2D(tR,q.xy*.23).rgb*ww.z),.35)*${v3(X.rt)}*(.78+.45*z1.g);vec3 a1=texture2D(tRn,q.zy).xyz*2.-1.,a2=texture2D(tRn,q.xy).xyz*2.-1.;alb=mix(alb,r1,st*e);wn=mix(wn,nn+vec3(a2.x*ww.z,a1.y*ww.x+a2.y*ww.z,a1.x*ww.x)*1.1,st*e);}","\n#ifndef LITE\nr1=mix(r1,(texture2D(tR,q.zy*.23).rgb*ww.x+texture2D(tR,q.xy*.23).rgb*ww.z),.35);\n#endif\nr1*=${v3(X.rt)}*(.78+.45*z1.g);alb=mix(alb,r1,st*e);if(vd<LN*2.){vec3 a1=texture2D(tRn,q.zy).xyz*2.-1.,a2=texture2D(tRn,q.xy).xyz*2.-1.;wn=mix(wn,nn+vec3(a2.x*ww.z,a1.y*ww.x+a2.y*ww.z,a1.x*ww.x)*1.1,st*e);}}")
r(" float inR=0.,wet=0.;${road?`\n float ro=(vMapUv.x-.5)*66.,ry=vMapUv.y*26.,ra=abs(ro),af=fwidth(ro)+.012,ay=fwidth(ry)+.02;float sno=${M.id==='neige'?'1.':'0.'};\n inR=(1.-smoothstep(8.-af,8.05+af,ra+sno*(z2.r-.5)*1.1))*smoothstep(.8,.97,vColor.r);\n vec2 du"," }${road?`\n if(inR>.005){vec2 du")
r("as=mix(as,texture2D(tD,du*.17).rgb,.4)*${v3(X.road)}","\n#ifndef LITE\nas=mix(as,texture2D(tD,du*.17).rgb,.4);\n#endif\nas*=${v3(X.road)}")
r(" float sw=sno*smoothstep(.60,.71,z1.b*.5+z2.r*.32+smoothstep(3.,8.,ra)*.2+z2.g*.08);\n vec3 dn=texture2D(tDn,du).xyz*2.-1.;vec3 rn=nn+vec3(dn.x,0.,dn.y)*.45;"," vec3 rn=nn;if(vd<LN){vec3 dn=texture2D(tDn,du).xyz*2.-1.;rn+=vec3(dn.x,0.,dn.y)*.45;}")
r("wn=mix(wn,rn,inR);inR*=1.-sw;`:''}","wn=mix(wn,rn,inR);inR*=1.-sw;}`:''}")
r("m.customProgramCacheKey=()=>'g'+M.id+road;","m.customProgramCacheKey=()=>'g'+M.id+road+(ql<2?'L':'');")
r("varying vec3 vW,vN2;uniform sampler2D tG","${ql<2?'#define LITE\\n#define LN 45.':'#define LN 140.'}\nvarying vec3 vW,vN2;uniform sampler2D tG") if 0 else None
i=s.index("s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\\nvarying vec3 vW,vN2;uniform");s=s[:i]+s[i:].replace("'#include <common>\\nvarying vec3 vW,vN2;uniform","'#include <common>\\n'+(ql<2?'#define LITE\\n#define LN 45.':'#define LN 140.')+'\\nvarying vec3 vW,vN2;uniform",1)
r("let pr=min(devicePixelRatio||1,touch?1.75:2);","let pr=1,ql=2;")
op('p5.js');r("let ql=0;const PMIN=min(devicePixelRatio||1,touch?1.15:1);","");op('')
