shader_type spatial;
render_mode blend_mix,depth_draw_never,cull_disabled,unshaded;
varying vec3 p;void vertex(){p=VERTEX;}
void fragment(){float f=pow(1.-abs(dot(normalize(VIEW),normalize(NORMAL))),1.6);float h=dot(p,vec3(.42,.55,.36))-TIME*.28+f*.45;vec3 c=.56+.46*cos(6.2832*(h+vec3(0.,.33,.67)));c*=c;vec3 e=abs(p);float d=smoothstep(.49,.60,max(min(e.x,e.y),max(min(e.y,e.z),min(e.x,e.z))));ALBEDO=mix(c*1.2,vec3(1.4),d*.8);ALPHA=clamp(.42+f*.3+d*.4,0.,.95);}
