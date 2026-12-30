shader_type spatial;
uniform sampler2D ta:source_color,filter_linear_mipmap_anisotropic,repeat_enable;uniform sampler2D tn:hint_normal,filter_linear_mipmap_anisotropic,repeat_enable;
uniform sampler2D ra:source_color,filter_linear_mipmap_anisotropic,repeat_enable;uniform sampler2D rn:hint_normal,filter_linear_mipmap_anisotropic,repeat_enable;uniform sampler2D bruit:filter_linear_mipmap,repeat_enable;
varying vec3 w;varying vec3 nw;
void vertex(){w=(MODEL_MATRIX*vec4(VERTEX,1.)).xyz;nw=NORMAL;}
vec3 tri(sampler2D t,vec3 b,float k){return texture(t,w.zy*k).rgb*b.x+texture(t,w.xz*k).rgb*b.y+texture(t,w.xy*k).rgb*b.z;}
void fragment(){vec3 n=normalize(nw);float z1=texture(bruit,w.xz*.006).r,z2=texture(bruit,w.xz*.05).r;vec3 g=mix(texture(ta,w.xz*.16).rgb,texture(ta,w.xz*.031).rgb,.45);g*=mix(vec3(.52,.80,.30),vec3(.92,.95,.46),z1)*(.8+.4*z2);
 vec3 b=pow(abs(n),vec3(4.));b/=b.x+b.y+b.z;vec3 r=mix(tri(ra,b,.075),tri(ra,b,.017),.45)*vec3(1.08,1.0,.90);float st=1.-smoothstep(.66,.86,n.y+(z2-.5)*.22-smoothstep(40.,150.,w.y)*.28);ALBEDO=mix(g,r,st);
 vec3 nt=mix(texture(tn,w.xz*.16).xyz,tri(rn,b,.075),st);NORMAL_MAP=nt;NORMAL_MAP_DEPTH=1.1;ROUGHNESS=.94;SPECULAR=.25;}
