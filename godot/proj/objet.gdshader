shader_type spatial;
render_mode cull_disabled;
uniform vec3 teinte=vec3(1.);
void fragment(){ALBEDO=COLOR.rgb*teinte;METALLIC=UV2.x;ROUGHNESS=max(UV2.y,.08);SPECULAR=.5;EMISSION=COLOR.rgb*(1.-COLOR.a)*2.2;}
