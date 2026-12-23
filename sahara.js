const dry=u=>u>=-16&&((u<104)||(u>210&&u<300))
const trail=new T.DataTexture(new Uint8Array(2048*4),2048,1)
trail.magFilter=trail.minFilter=T.LinearFilter;trail.needsUpdate=true
const sandSkin=new T.MeshStandardMaterial({roughness:.89,side:T.DoubleSide})
sandSkin.onBeforeCompile=g=>{
 g.uniforms.roughNoise={value:noise};g.uniforms.prints={value:trail}
 g.vertexShader='varying vec3 land;\n'+g.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nland=position;')
 g.fragmentShader='varying vec3 land;uniform sampler2D roughNoise,prints;\n'+g.fragmentShader.replace('#include <map_fragment>',`
 vec2 p=land.xz;float dz=distance(cameraPosition,land);
 float n=texture2D(roughNoise,p*.0071).x;
 float r=texture2D(roughNoise,p*.00091).y;
 float grain=texture2D(roughNoise,p*.32).r;
 float a=sin(p.y*26.+p.x*7.+4.*sin(p.x*1.7+p.y*.53)+1.2*n+3.*r);
 float b=sin(p.y*44.+p.x*13.+3.*sin(p.x*.9+p.y)+1.7*n);
 float crests=(a+.45*b)*(1.-smoothstep(4.,24.,dz));
 vec3 base=mix(vec3(.69,.255,.073),vec3(.99,.664,.307),.39*r+.28*n+.18);
 float path=texture2D(prints,vec2((-p.y+32.)/512.,.5)).r*56.-28.;
 float off=abs(path-p.x);
 float track=1.-smoothstep(.24,.38,off);
 diffuseColor.rgb=base*.536*(.87+.134*crests+.38*(grain-.5)+.113*n)*(1.-.39*track+.32*exp(-abs(off-.37)*24.));
 `).replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\nnormal=normalize(normal+vec3(.028*crests,.058*crests+.094*(grain-.5),0.));')
}
const strata=organic('rock_face_03',0xffb881)
strata.onBeforeCompile=g=>{
 g.vertexShader='varying vec3 wpos;\n'+g.vertexShader.replace('#include <project_vertex>',`#include <project_vertex>
 vec4 q=vec4(transformed,1.);
 #ifdef USE_INSTANCING
 q=instanceMatrix*q;
 #endif
 wpos=(modelMatrix*q).xyz;`)
 g.fragmentShader='varying vec3 wpos;\n'+g.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
 float h=wpos.y+.25*sin(wpos.x*.73+wpos.z*.12)+.077*wpos.x;
 float band=.42+.18*sin(2.31*h)+.24*sin(4.4*h)+.095*cos(17.*h);
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.61,.21,.067),.35)*mix(vec3(.84,.45,.28),vec3(1.33,1.21,.93),band);`)
}
let mesas=[]
for(let j=0;j<4;j++){
 let geo=new T.CylinderGeometry(.72,1,1,24,21)
 let p=geo.attributes.position
 for(let i=0;i<p.count;i++){
 let h=p.getY(i),th=atan2(p.getX(i),p.getZ(i)),f=1+.07*sin(th*7+j)+.076*sin(th*4+j)+.033*sin(54*h)+.047*cos(h*21)+.026*sin(14*th+4*h)
 p.setXYZ(i,p.getX(i)*f,h+.023*cos(th*6+j),p.getZ(i)*f)
 }
 geo.computeVertexNormals();mesas.push(geo)
}
function dune(u,h){
 let dryLine=1-pulse(u,110,204,8)-pulse(u,307,510,9)
 let s=abs(h),b=max(0,s-W(u)+1.4)
 let swell=b*(.39+.22*sin(u*.108+h*.13)+.112*sin(u*.26-.27*h))+.13*cos(h*1.4+u*.36)*min(1,b)
 return Y(u)+swell-(1-dryLine)*(.78+.14*sin(.42*u+h))+.068*dryLine*sin(u*.71+h*.54)
}
let sandstone=[]
for(let start=-16;start<512;start+=16){
 let a=group(world)
 mesh(a,ribbon(start,16,(u,b)=>{let h=(b-.5)*122;return [X(u)+h,dune(u,h),-u]},54,228),sandSkin,0,0,0)
 let small=new T.InstancedMesh(chunk,stone,420),tmp=new T.Object3D()
 for(let n=0;n<420;n++){
 let u=start+rnd(0,16),h=rnd(-8,8),r=rnd(.025,.184)
 if(dry(u)&&abs(h)<4)r*=.17
 tmp.position.set(X(u)+h,dune(u,h),-u);tmp.rotation.set(.15,u,.23);tmp.scale.set(r,r*.62,r*1.23);tmp.updateMatrix()
 small.setMatrixAt(n,tmp.matrix);small.setColorAt(n,color(pick([0xffc49a,0xe89c54,0xdac297,0x897262])))
 }
 small.receiveShadow=true;small.userData.detail=true;a.add(small)
 for(let j of signs){
 for(let k=0;k<6;k++){
 let u=start+rnd(0,16),h=j*rnd(15,48),r=rnd(2,9),l=rnd(7,29)
 if(u<43&&k>2)continue
 if(u>350&&u<412&&j<0)continue
 shape(a,pick(mesas),strata,X(u)+h,Y(u)+l*.26,-u,r,l,r*.92).rotation.y=u
 }
 for(let k=0;k<22;k++){
 let u=start+rnd(0,16),h=j*(W(u)+rnd(.11,5.4)),r=rnd(.31,2.4)
 if(dry(u)&&k>6)continue
 shape(a,chunk,strata,X(u)+h,dune(u,h)-.21,-u,r,r*rnd(.49,1.73),r*1.1).rotation.y=u
 if(abs(h)<W(u)+r-.1)hazards.push([u,h,r*.73])
 }
 }
 batch(a);blocks.push({a,u:start})
}
for(let u of [48,134,255,324,434]){
 let a=place(u,0,0,129)
 for(let i=0;i<19;i++){
 let q=PI*i/18
 let m=shape(a,chunk,strata,11*cos(q),13*sin(q),sin(3*q),3.1,2.86,3.54)
 m.rotation.set(q*.19,.28*sin(q*3),q)
 }
 batch(a)
}
const quartz=new T.MeshPhongMaterial({color:0xffe6be,shininess:67})
for(let u of [16,28,65,84,219,238,269,281]){
 let j=pick(signs),a=place(u,j*(W(u)-.74),-.3)
 shape(a,chunk,strata,0,0,0,1.02,1.54,1.29)
 tube(a,quartz,[[-.56,.84,.83],[-.21,1.36,.41],[.19,1.26,.4],[.59,.78,.85]],.036)
 hazards.push([u,j*(W(u)-.74),1.08])
}
let silks=[]
for(let i=0;i<16;i++){
 let u=22+24*i,j=i%2?1:-1,a=place(u,j*rnd(5,16),rnd(9,24),135)
 let palette=pick([[0x972d13,0xffdb99],[0x005963,0xffcc79],[0xec6724,0x601f30]])
 for(let k=0;k<16;k++){
 let q=k*tau/16
 oval(a,palette[k%2],1.61*sin(q),0,1.61*cos(q),1.03,3.22,1.03)
 if(k%2===0)rod(a,ink,V(1.6*sin(q),-1.6,1.6*cos(q)),V(.46*sin(q),-4.39,.46*cos(q)),.022)
 }
 box(a,bark,0,-4.41,0,1.11,.81,1.11);glow(a,0xff8c32,0,-3.49,0,1.88)
 batch(a);silks.push([a,a.position.y])
}
function wind(d,t){
 for(let [a,y] of silks){a.position.y=y+.76*sin(t*.71+y);a.rotation.z=.047*sin(t+y)}
 let n=floor((d+32)*4)
 if(n>0&&n<2048&&jump<.24){trail.image.data[4*n]=clamp((X(d)+x+28)/56)*255;trail.needsUpdate=true}
 let s=dry(d)&&d>=-2
 splash.material.color.setHex(s?0xffbe6a:0xe4ffff)
 foam.material.color.setHex(s?0xeeb26c:0xb8f7ff)
 if(s){
 splash.position.y=.154
 let i=0
 for(let [b,a,h,j] of drops){
 let u=(t*(2.5+h)+b)%1,k=(1-u)*a,delta=.51+u*3.4
 dummy.position.set(X(d)+x+j*(.24+u*(.29+h*.61)),Y(d-delta)+.045+u*(1-u)*a*.9,delta-d)
 dummy.scale.setScalar(.006+.033*k);dummy.updateMatrix();splash.setMatrixAt(i++,dummy.matrix)
 }
 splash.instanceMatrix.needsUpdate=true
 }
}
