shader_type sky;
uniform sampler2D im:source_color,filter_linear;uniform float yw;
void sky(){float y=asin(clamp(EYEDIR.y,-1.,1.))/1.5707963;vec2 u=vec2(fract(atan(EYEDIR.x,EYEDIR.z)/6.2831853+yw),1.-clamp(y,.004,.996));vec3 c=textureLod(im,u,0.).rgb;float h=max(max(c.r,max(c.g,c.b))-.7,0.)/.3;c=c*.92*(1.+h*h*.7);COLOR=mix(c,vec3(.80,.62,.44),smoothstep(0.,-.06,y));}
