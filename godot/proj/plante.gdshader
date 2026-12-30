shader_type spatial;
render_mode cull_disabled;
uniform sampler2D tex : source_color, filter_linear_mipmap_anisotropic;
uniform bool img=false;uniform float vent=1.;uniform vec3 perso;uniform float pousse=0.;
varying float vh;
void vertex(){vec3 w=(MODEL_MATRIX*vec4(VERTEX,1.)).xyz;float h=VERTEX.y;float b=sin(TIME*1.5+w.x*.13+w.z*.09)*.6+sin(TIME*3.3+w.x*.7+w.z*.5)*.25;VERTEX.x+=b*h*h*.02*vent*(pousse>0.?9.:1.);VERTEX.z+=b*h*h*.012*vent*(pousse>0.?9.:1.);
 if(pousse>0.){vec3 d=w-perso;d.y=0.;float r=length(d);float k=smoothstep(1.9,.4,r)*h;VERTEX.y-=k*.75;}
 vh=clamp(h,0.,1.);}
void fragment(){vec4 c=vec4(1.);if(img){c=texture(tex,UV);if(c.a<.45)discard;}ALBEDO=c.rgb*COLOR.rgb;float gr=smoothstep(.02,.10,max(ALBEDO.r,max(ALBEDO.g,ALBEDO.b)));ALBEDO+=vec3(.055,.038,.026)*(1.-gr);ROUGHNESS=.9;SPECULAR=.2;NORMAL=normalize(FRONT_FACING?NORMAL:-NORMAL);BACKLIGHT=ALBEDO*.55;}
