shader_type spatial;
uniform sampler2D ta:source_color,filter_linear_mipmap_anisotropic,repeat_enable;uniform sampler2D tn:hint_normal,filter_linear_mipmap_anisotropic,repeat_enable;uniform sampler2D bruit:filter_linear_mipmap,repeat_enable;
varying vec3 w;void vertex(){w=(MODEL_MATRIX*vec4(VERTEX,1.)).xyz;}
void fragment(){float o=UV.x,s=UV.y,a=abs(o),f=fwidth(o)+.01;float z=texture(bruit,w.xz*.02).r,z2=texture(bruit,w.xz*.11).r;vec3 c=mix(texture(ta,w.xz*.3).rgb,texture(ta,w.xz*.06).rgb,.4)*vec3(1.35,1.3,1.22)*(.75+.5*z);c*=1.-.22*exp(-pow((a-2.7)/.8,2.));
 float l=smoothstep(7.2-f,7.2+f,a)*(1.-smoothstep(7.5-f,7.5+f,a));float d=mod(s,10.);l=max(l,(1.-smoothstep(.12,.12+f,a))*step(d,4.6));c=mix(c,vec3(.86,.83,.74),l*.85*smoothstep(.1,.4,z2+.2));float dk=step(0.,s)*step(s,3.)+step(2696.,s);c=mix(c,vec3(mod(floor(o*1.4)+floor(s*1.4),2.)),clamp(dk,0.,1.));
 float pu=smoothstep(.60,.70,z*.7+z2*.3);ALBEDO=c*(1.-.45*pu);NORMAL_MAP=texture(tn,w.xz*.3).xyz;NORMAL_MAP_DEPTH=mix(.8,.05,pu);ROUGHNESS=mix(.82,.08,pu);SPECULAR=.5;}
