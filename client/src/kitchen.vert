layout(location=0) in vec3 position;
layout(location=1) in vec3 direction;
layout(location=2) in vec4 surface;
uniform mat3 camera;
uniform vec4 frame;
uniform vec3 pivot;
uniform vec3 explode;
out vec3 P;
out vec3 N;
out vec2 occ;
flat out int mat;
flat out int level;
void main(){
 P=position/9600.;
 N=direction/127.;
 mat=int(surface.x);level=int(surface.y);
 occ=surface.zw/255.;
 float shift=level==0?-1.52:level==1?-.98:level==2?-.26:level==3?.38:1.08;
 vec3 V=P-pivot;
 V.y+=shift*explode.x;
 vec3 p=V*camera;
 gl_Position=vec4(p.xy*frame.xy+frame.zw,-p.z*.066,1.);
}
