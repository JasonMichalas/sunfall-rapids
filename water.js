const waterScene=new T.Scene(),mirrorCam=cam.clone(),rt=new T.WebGLRenderTarget(movie?1024:480,movie?576:270,{samples:0})
let shader=new T.ShaderMaterial({transparent:true,side:T.DoubleSide,depthWrite:false,uniforms:{tm:{value:0},kay:{value:V()},churn:{value:0},mirror:{value:rt.texture},grain:{value:noise},mirrorVP:{value:new T.Matrix4()},hit:{value:V(0,0,-10)}},vertexShader:`
uniform float tm;uniform vec3 kay,hit;uniform mat4 mirrorVP;
varying vec3 wp;varying vec2 sides;varying vec4 ref;
void main(){
 vec3 q=position;float u=-q.z;
 q.y+=.042*sin(u*2.7-tm*5.2+q.x*.98)+.022*sin(1.63*q.x-u*1.41+tm*3.)+.014*cos(u*5.3-tm*14.+q.x*2.7);
 float r=distance(q.xz,hit.xy);float age=tm-hit.z;
 q.y+=.14*sin(r*6.-age*11.)*exp(-abs(r-age*2.2)*2.5)*max(0.,1.-age*.68);
 wp=q;sides=uv;ref=mirrorVP*vec4(q,1.);gl_Position=projectionMatrix*viewMatrix*vec4(q,1.);
}`,fragmentShader:`
uniform sampler2D grain,mirror;uniform float tm,churn;uniform vec3 kay,hit;
varying vec3 wp;varying vec2 sides;varying vec4 ref;
float n(vec2 p){return texture2D(grain,(p+.5)/512.,-1.).r;}
vec2 flow(vec2 p){vec2 q=vec2(0.);
for(int i=0;i<4;i++){q+=(texture2D(grain,p/512.,-.6).rg-.5)*vec2(.55,.38)/float(1+i);p=mat2(1.81,1.22,-1.24,2.1)*p;}
return q;}
void main(){
 vec2 d=wp.xz-kay.xz;float time=tm;
 vec2 p=vec2(wp.x*4.,(wp.z+time*3.1)*2.);
 vec2 rip=flow(p+vec2(.8*sin(p.y*.6),.2*cos(p.x)))+flow(p*.6-vec2(time,time*2.4));
 float u=-wp.z;float ax=cos(u*2.7-tm*5.2+wp.x*.98),az=cos(1.63*wp.x-u*1.41+tm*3.),ab=sin(u*5.3-tm*14.+wp.x*2.7);
 float grad=-.12566*cos(u*.02618)-.18849*cos(u*.07854)-2.*clamp((u-163.)/36.,0.,1.)*(1.-clamp((u-163.)/36.,0.,1.))+1.756*clamp((u-421.)/41.,0.,1.)*(1.-clamp((u-421.)/41.,0.,1.));
 vec3 base=normalize(vec3(-.0764*ax-.07*az+.07*ab,1.,grad+.2106*ax-.061*az-.138*ab));
 float rad=length(wp.xz-hit.xy),life=tm-hit.z;
 base.xz+=normalize(wp.xz-hit.xy+vec2(.0001))*.38*cos(rad*6.-life*11.)*exp(-abs(rad-life*2.2)*2.5)*max(0.,1.-life*.68);
 vec3 N=normalize(mix(base,vec3(0.,1.,0.),.58)+vec3(rip.x*.32,0.,rip.y*.32));
 vec3 eye=normalize(cameraPosition-wp);
 float grazing=pow(1.-clamp(dot(N,eye),.0,1.),3.);
 vec2 uv=ref.xy/ref.w*.5+.5+N.xz*.124;
 vec3 above=texture2D(mirror,clamp(uv,.005,.995)).rgb;
 float edge=abs(sides.x);float wake=abs(d.x+churn*d.y*.54)-.27-max(d.y+.7,0.)*.29;
 float w=exp(-abs(wake+rip.x*.22)*8.)*smoothstep(-1.3,-.4,d.y)*(1.-smoothstep(.2,5.7,d.y));
 float spray=smoothstep(.86,1.,edge+rip.x*.11);
 float f=n(p*9.+rip*6.);
 float foam=smoothstep(.28,.91,(spray*.76+w*1.16*(.77+.34*sin(wp.z*6.+tm*12.)))*(f+1.6*abs(rip.y)+.4));
 float glitter=pow(max(0.,dot(reflect(-eye,N),normalize(vec3(-.32,.37,-1.)))),125.);
 vec3 col=mix(vec3(.016,.201,.226),vec3(.048,.48,.52),clamp(.45+rip.y+.36*base.z,0.,1.));
 col=mix(col,above*1.2,.19+.67*grazing);
 col+=vec3(.16,.29,.26)*pow(max(0.,1.-abs(rip.x+rip.y)*3.),8.)*.26;
 col+=glitter*vec3(2.,1.56,1.1);
 col*=1.-.61*exp(-d.x*d.x*4.-d.y*d.y*.68);
 col=mix(col,vec3(.84,.98,1.),foam*.91);
 float opacity=clamp(.59+.34*grazing+.42*foam+glitter,.55,.99);
 gl_FragColor=vec4(mix(col,vec3(.86,.61,.43),smoothstep(25.,83.,distance(cameraPosition,wp))),opacity);
 #include <colorspace_fragment>
}`})
shader.forceSinglePass=true
function ribbon(u,span,fn,n,k,water=false){
 let vs=[],uv=[],ix=[]
 for(let i=0;i<=n;i++)for(let j=0;j<=k;j++){
 let a=u+span*i/n,b=j/k,id=vs.length/3
 vs.push(...fn(a,b));uv.push(water?b*2-1:vs[vs.length-3]/3,a/(water?5:3))
 if(i*j)ix.push(id-k-2,id-k-1,id,id-k-2,id,id-1)
 }
 let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(vs,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(ix);g.computeVertexNormals();return g
}
