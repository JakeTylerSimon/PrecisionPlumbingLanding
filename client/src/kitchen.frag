in vec3 P;
in vec3 N;
in vec2 occ;
flat in int mat;
flat in int level;
uniform mat3 camera;
uniform vec3 explode;
uniform float clock;
uniform float ghost;
out vec4 frag;
float sat(float h){return clamp(h,0.,1.);}
float sq(float h){return h*h;}
float noise(vec2 p){vec3 v=fract(p.xyx*vec3(.1031,.103,.0973)); v+=dot(v,v.yzx+33.33);return fract((v.x+v.y)*v.z);}
float line(float x,float a,float w){return 1.-smoothstep(w,w+max(.002,fwidth(x)),abs(x-a));}
const vec3 pearl=vec3(.97,.987,1.);
vec3 studio(vec3 R,vec3 p,float rough){
 vec2 rt=vec2(R.x+.18*p.z,R.z-.19*p.x);
 float a=R.y+.072*p.z-.13*p.x;
 float z=R.z-.22*p.x+.15*p.y;
 float g=.57+.38*smoothstep(-.1,.64,R.y);
 float w=rough*.62+.013;
 vec3 c=vec3(.91,.953,1.)*g;
 c+=pearl*(.66*exp(-sq((a-.32)/(.11+w)))+.91*exp(-sq((a+.33)/(.18+w))));
 c+=pearl*1.22*exp(-sq((z-.52)/(.103+w)))*smoothstep(-.76,.4,R.x);
 c+=pearl*.81*exp(-sq((rt.x-.33)/(.108+w)))*smoothstep(-.42,.02,R.z);
 c+=vec3(1.,.91,.72)*.93*exp(-sq((a-.013)/(.033+w*.2)))*smoothstep(-.21,.12,R.z);
 c*=1.-.83*exp(-sq((rt.x+.51)/(.093+w)));
 c*=1.-.78*exp(-sq((rt.y+.27)/(.071+w)));
 float k=exp(-sq((a+.61)/.31));
 c=mix(c,vec3(.518,.414,.36)*(.75+.35*rt.x),k*sat(-2.*R.y));
 return c;
}
void main(){
 vec3 n=normalize(N);vec3 p=P;
 vec3 eye=camera[2];
 if(dot(eye,n)<0.)n=-n;
 vec3 view=normalize(eye-.043*P);
 vec3 R=reflect(-view,n);
 float fres=pow(sat(1.-dot(n,view)),3.);
 float ao=sat(occ.x);
 float key=sat(occ.y);
 float u=sat(.61*n.y+.4);
 float keyLambert=sat(dot(n,normalize(vec3(.43,1.,.62))));
 float L=.314+.692*ao+.193*key;
 vec3 lit=mix(vec3(.85,.912,1.),vec3(1.,.975,.91),key*keyLambert);
 lit*=L*(.752+.25*u+.29*keyLambert);
 float noiseA=noise(420.*vec2(p.x+p.y,p.z+p.y*.87));
 float flake=noiseA-.5;
 float strip=exp(-sq((p.x-.77)/1.42)-sq((p.z+1.08)/.68)-sq((p.y-1.4)/1.01));
 lit+=vec3(.44,.30,.19)*strip;
 vec3 c;
 float warm=strip*(.7+.3*n.y);
 if(mat==0||mat==1||mat==3||mat==8||mat==26||mat==22){
   float k=mat==1?.026:mat==0?.21:.15;
   vec3 env=studio(R,p,k);
   float grain=noise(vec2((p.x+p.z)*5.,p.y*1400.))-.5;
   c=(mat==1?.081:.233)*lit+env*vec3(.59,.615,.64)*(.53+.47*ao)*(.79+.21*key);
   if(mat==0||mat==26){
    c+=grain*.036+flake*.03;
    c+=vec3(.288,.188,.087)*warm;
    c=mix(c,c*vec3(.88,.98,1.123),sat(1.-strip));
    if(abs(n.z)>.94&&p.y>2.04)c+=.26*exp(-sq((p.x+.1-p.y*1.4+2.04)*1.97))+.14*exp(-sq((p.x+.1-p.y*1.4+1.51)*6.));
    if(p.x< -1.78&&p.y>.294&&p.y<1.3)c+=vec3(.064,.093,.115);
   }
   if(mat==8)c=c*.3+.036;
   if(mat==3)c=c*.42+.021;
   if(mat==26)c=c*.73+.097;
   if(mat==22)c=c*vec3(.139,.194,.24)+.043;
 }else if(mat==4){
   vec2 uv=vec2(n.x>.66?p.z:p.x,p.y);
   float h=uv.y/.126;
   float a=uv.x/.289+floor(h)*.5;
   float diff=min(abs(fract(a+.5)-.5)*.289,abs(fract(h+.5)-.5)*.126);
   float seam=1.-smoothstep(.0008,.0045,diff);
   vec3 col=vec3(.935,.964,.985)*.887;
   float variation=noise(floor(vec2(a,h)))*.042;
   if(h>=18.&&h<19.)col=vec3(.027,.233,.556);
   if(h>=17.86&&h<18.)col=vec3(.149,.578,.924);
   c=(col+variation)*(.285+.754*lit);
   c+=.07*exp(-sq((p.y-1.366)/.213));
   c=mix(c,vec3(.534,.599,.64)*(.86+.24*key),seam*.69);
   c+=line(diff,.006,.001)*.08;
   c+=.011*flake;
 }else if(mat>=30){
   float d=float(mat-30)*.019;
   vec3 terracotta=vec3(.564+d,.235+d,.124+d*.82);
   vec3 custom=explode.z<1.5?vec3(.293+d,.326+d,.37+d):vec3(.764+d,.697+d,.553+d);
   c=mix(terracotta,custom,step(.5,explode.z))*lit;
   c+=.043*flake+.029*noise(floor(p.xz*179.));
   c+=.057*studio(R,p,.39)*ao+.044*fres;
   c*=.86+.14*u;
 }else if(mat==9||mat==12){
   vec3 env=studio(R,p,.085);
   vec3 base=mat==9?vec3(.969,.474,.232):vec3(.972,.719,.32);
   c=base*(lit*.46+env*.623)+.042+fres*.21;
 }else{
   vec3 D=vec3(.89,.91,.943);
   if(mat==2)D=vec3(.066,.075,.09);
   if(mat==5)D=vec3(.581,.579,.56);
   if(mat==6)D=vec3(.027,.091,.234);
   if(mat==10)D=vec3(.026,.358,.936);
   if(mat==11)D=vec3(.91,.102,.064);
   if(mat==14)D=vec3(.829,.547,.298)+.05*sin(p.z*737.+3.*sin(p.x*11.));
   if(mat==15)D=vec3(.108,.361,.063);
   if(mat==16)D=vec3(.334,.56,.097);
   if(mat==17)D=vec3(.433,.155,.046);
   if(mat==18)D=vec3(.607,.624,.644)+.104*flake+.042*(noise(floor(p.xy*92.))-.5);
   if(mat==19)D=vec3(.186,.214,.254);
   if(mat==21)D=vec3(.014,.016,.022);
   if(mat==24)D=vec3(.994,.641,.076);
   if(mat==25)D=vec3(.06,.337,.719);
   c=D*lit;
   if(mat!=18&&mat!=19&&mat!=21)c+=.044*studio(R,p,.2)+vec3(.12,.165,.223)*fres;
   if(mat==13)c=vec3(1.,.992,.88);
 }
 if(level==3){
    vec2 q=abs(p.xz-vec2(1.67,.91));
    c*=1.-.18*(1.-smoothstep(-.06,.28,max(q.x-.773,q.y-.343)));
    float legs=length(q-vec2(.73,.32));
    c*=1.-.39*exp(-sq(legs/.096));
    c*=.87+.13*smoothstep(.03,.34,min(p.x+2.59,p.z+1.68));
    c+=vec3(.125,.109,.087)*exp(-sq((p.x+.72)*.69)-sq((p.z-.75)*1.07));
  }
  if(level==1){
   c*=1.16;
   float flow=fract((p.x-p.z+p.y)*.847-clock*.778);
   if(mat==8||mat==10)c+=vec3(.068,.42,.95)*explode.y*(.79+.55*exp(-sq((flow-.5)*9.)));
   if(mat==9)c+=vec3(.25,.081,.013)*explode.y;
 }
 if(level==0)c*=.985;
 c=clamp(c,vec3(.018),vec3(1.));
 c=.5+(c-.5)*1.064;
 if(ghost>.5){
   vec3 tint=mix(vec3(.229,.469,.823),vec3(.71,.877,.99),.68*u+.15*key);
   c=mix(c,tint,explode.y*.56);
 }
 frag=vec4(c,ghost>.5?1.-.736*explode.y:1.);
}
