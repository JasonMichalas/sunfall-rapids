const heavens=group(world)
const cloudMat=new T.ShaderMaterial({transparent:true,side:T.DoubleSide,depthWrite:false,uniforms:{cover:{value:1},time:{value:0},tex:{value:noise}},vertexShader:`varying vec3 wp;void main(){wp=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec3 wp;uniform sampler2D tex;uniform float time;uniform float cover;
void main(){
 vec2 uv=wp.xy*.013+vec2(time*.013,0.);
 float f=0.,amp=.55;for(int i=0;i<6;i++){f+=amp*texture2D(tex,uv*.024).x;uv=mat2(1.7,-1.23,1.23,1.7)*uv;amp*=.54;}
 gl_FragColor=vec4(mix(vec3(.58,.73,.77),vec3(1.,.985,.9),smoothstep(.2,.8,f)),.45*cover*smoothstep(.15,.66,f));}`})
for(let i=0;i<5;i++){
 let a=mesh(heavens,new T.PlaneGeometry(230,260),cloudMat,i*3,36+i*.75,4-i*5)
 a.rotation.x=-PI/2;a.renderOrder=i+1
}
let airborne=[]
for(let j of signs)for(let k=0;k<11;k++){
 let x=j*(k===0?23:rnd(24,62)),h=rnd(48,72),z=k===0?4:rnd(-68,14),r=rnd(4,11)
 for(let i=0;i<9;i++){
 let a=shape(heavens,chunk,stone,x+cos(i*2.4)*r*.52,h-22,z+sin(i*2.4)*r*.52,r*.61,rnd(21,27),r*.57)
 a.rotation.y=i
 }
 for(let i=0;i<10;i++){
 let a=shape(heavens,trunk,bark,x+rnd(-r,r),h-4,z+rnd(-r,r),.48,rnd(8,19),.5)
 shape(heavens,crown,leaves,a.position.x,a.position.y+a.scale.y*.78,a.position.z,3.61,6.1,3.61)
 }
 let q=mesh(heavens,new T.PlaneGeometry(r*.55,37),cascade,x-j*r*.94,h-17,z+1)
 q.rotation.y=-j*.72
}
batch(heavens)
const rimbed=group(world)
for(let j of signs)for(let i=0;i<26;i++){
 let u=-38+i*.57,w=rnd(1.3,3.8)
 let a=shape(rimbed,chunk,i%3?stone:moss,X(u)+j*(5.6+w*.4),59.4+rnd(-1.3,1.2),-u,w,w*.81,w)
 a.rotation.y=i
}
batch(rimbed)
for(let s of [-32]){
 let a=group(world)
 mesh(a,ribbon(s,s===-32?23:16,(u,b)=>[X(u)+(b-.5)*16,59.15-60*pow(clamp((u+25)/16),2),-u],42,28),sand,0,0,0)
 let top=mesh(waterScene,ribbon(s,s===-32?23:16,(u,b)=>[X(u)+(b-.5)*12,60-.024*u-60*pow(clamp((u+25)/16),2),-u],154,60,true),shader,0,0,0)
 blocks.push({a,top,u:s})
}
const waterVeil=new T.ShaderMaterial({side:T.DoubleSide,transparent:true,depthWrite:false,uniforms:cascade.uniforms,vertexShader:`varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 v;uniform sampler2D grain;uniform float time;
void main(){vec2 p=vec2(v.x*.084,v.y*.085+time*.088);float n=texture2D(grain,p).x*.57+texture2D(grain,p*vec2(4.,1.4)).y*.43;
gl_FragColor=vec4(mix(vec3(.12,.53,.58),vec3(.98,.99,1.),n),smoothstep(.1,.58,n)*smoothstep(-5.3,-4.1,-v.y));}`})
let curtain=mesh(heavens,ribbon(-25,16,(u,b)=>[X(u)+(b-.5)*12,60-.024*u-60*pow(clamp((u+25)/16),2)+.18,-u],128,40,true),waterVeil,0,0,0)
const vapor=new T.InstancedMesh(new T.IcosahedronGeometry(1,0),lit(0xc3eeff,{transparent:true,opacity:.43}),870)
vapor.frustumCulled=false;world.add(vapor)
const fume=Array.from({length:870},()=>[rnd(-5.7,5.7),rnd(),rnd(),rnd()])
function plummet(u){return u<=-25?0:60*(1-pow(clamp((u+25)/23),2))}
function intro(d,t){
 heavens.visible=d<2&&d>-66;for(let ob of heavens.children)if(ob.material===cloudMat)ob.visible=d<-10.53;rimbed.visible=d<-12&&d>-63
 cloudMat.uniforms.time.value=t;cloudMat.uniforms.cover.value=S(-10.6,-13,d)
 let air=S(-25,-17,d)*S(1,-6,d)
 let mist=pulse(d,-11.8,-10.8,2.9)
 fog.density=mix(.019,.011,S(-15,-8,d))+.029*mist;fog.color.copy(color(0xabc4bd)).lerp(color(0xffcd95),S(-15,-8,d)).lerp(color(0xe2f3f5),mist)
 vapor.visible=d<3&&d>-42
 if(d>=3||d<-58)return
 if(d<-7)for(let [i,a] of cars.entries()){
 let k=(d+27)*1.58-9.24*i
 a.visible=true;a.position.set(k-1,59.4-.16*k+.37*sin(k*.17),10-k*.39)
 a.rotation.set(-.07,.369,-.13+.06*cos(k*.17))
 }
 if(d>-40)for(let {a} of birds)a.visible=false
 let y=Y(d)+plummet(d)
 if(d<-2&&d>-30){
 kayak.position.y=y+.046
 kayak.rotation.x=-1.11*air
 kayak.rotation.z+=.14*sin(t*4)*air
 spray();splash.position.y=plummet(d);splash.visible=d<-23
 }else splash.position.y=0
 let q=S(3,-2,d)*S(-40,-31,d)
 let back=4.4-2.6*air,ey=2.1+air*3.1
 cam.position.lerp(V(X(d-back)+x*.6+air*.48,y+ey+3.1*pulse(d,-2,-2,3.8),-d+back),q)
 let gg=cam.getWorldDirection(V()).multiplyScalar(7).add(cam.position)
 cam.lookAt(gg.lerp(V(X(d+1)+x*.74,y+.44-air*1.83-1.6*pulse(d,-2,-2,3.8),-d-2+air*1.38),q))
 let n=0
 for(let [b,a,h,k] of fume){
 let f=(a+t*(.26+h*.18))%1,u=-25+f*(16+5*k)
 dummy.position.set(X(u)+b,60*(1-f*f)+h*1.51,-u)
 dummy.scale.setScalar(.011+k*.027);dummy.scale.y*=1+f*3;dummy.updateMatrix();vapor.setMatrixAt(n++,dummy.matrix)
 }
 vapor.count=n;vapor.instanceMatrix.needsUpdate=true
}

