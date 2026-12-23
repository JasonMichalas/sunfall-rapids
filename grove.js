world.add(sun.target)
R.shadowMap.enabled=true;R.shadowMap.type=T.PCFShadowMap
sun.castShadow=true;sun.shadow.mapSize.setScalar(movie?3072:1536)
Object.assign(sun.shadow.camera,{left:-26,right:26,bottom:-26,top:26,near:.2,far:132})
sun.shadow.camera.updateProjectionMatrix();sun.shadow.normalBias=.027;sun.shadow.bias=-.00022
const fern=importScan('fern_02',true),bush=importScan('shrub_03',true),slab=importScan('rock_moss_set_02')
const organic=(id,c=0xffffff,r=.81)=>new T.MeshStandardMaterial({map:photo(id,'diff'),normalMap:photo(id,'nor_gl'),color:c,roughness:r,side:T.DoubleSide})
const bark=organic('bark_brown_02'),soil=organic('forest_floor'),moss=organic('moss_wood'),sand=organic('gravelly_sand',0xbaa98c),stone=organic('rock_face_03',0xa3a5a2,.49)
const blocks=[],hazards=[]
const trunk=new T.CylinderGeometry(.39,1,1,17,14)
for(let i=0;i<trunk.attributes.position.count;i++){
 let p=trunk.attributes.position,u=trunk.attributes.uv,h=p.getY(i)+.5,a=u.getX(i)*tau,r=1+.088*sin(a*7+h*3)+.04*cos(3*a)+.71*exp(-h*31)*(1+.5*sin(a*5))
 p.setXYZ(i,r*p.getX(i)+.31*sin(h*5),h,p.getZ(i)*r);u.setXY(i,u.getX(i)*2,h*6)
}
trunk.computeVertexNormals()
const taper=new T.CylinderGeometry(.16,1,1,8),chunk=new T.IcosahedronGeometry(1,1)
for(let i=0;i<chunk.attributes.position.count;i++){
 let p=chunk.attributes.position,v=V().fromBufferAttribute(p,i),a=1+.149*sin(6*v.x+3*v.z)*cos(5*v.y)
 p.setXYZ(i,v.x*a,Math.tanh(v.y*1.6)*a,v.z*a)
}
chunk.computeVertexNormals()
const bed=u=>6*pulse(u,479,494,4)+.66+.21*sin(u*.51)+7*pulse(u,-95,-81,3)+.87*pulse(u,144,191,15)+1.62*pulse(u,345,406,20)
const shore=(u,h)=>Y(u)-.32+h*(.37+.156*cos(u*.33))+.23*sin(h*4+u*.44)+max(0,h-4)*(.64+.3*sin(u*.11))
let leafTex=texture(256,256,ctx=>{
let save=seed
for(let i=0;i<1060;i++){
 let a=rnd(0,tau),r=rnd(0,115)
 ctx.fillStyle=pick(['#c6da91','#9aad76','#77874c','#f0f3ae'])
 ctx.beginPath();ctx.ellipse(128+r*cos(a),128+r*sin(a),rnd(3,14),rnd(1.7,5),a,0,tau);ctx.fill()
}
seed=save})
const leaves=new T.MeshLambertMaterial({map:leafTex,side:T.DoubleSide,alphaTest:.54}),crown=new T.BufferGeometry()
{
 const old=seed,ps=[],uv=[],ix=[]
 for(let i=0;i<42;i++){
 let h=rnd(-.9,.92),q=i*2.39,l=rnd(.54,1.25)*(1.08-h*.28),j=ps.length/3,dx=cos(q),dz=sin(q)
 for(let [a,b] of [[0,0],[1,0],[1,1],[0,1]]){
 let p=(a-.5)*.81
 ps.push(l*(dx*b+dz*p),h+b*.24+p*sin(i),l*(dz*b-dx*p));uv.push(a,b)
 }
 ix.push(j,j+1,j+2,j,j+2,j+3)
 }
 crown.setAttribute('position',new T.Float32BufferAttribute(ps,3));crown.setAttribute('uv',new T.Float32BufferAttribute(uv,2));crown.setIndex(ix);crown.computeVertexNormals();seed=old
}
function forest(start){
 let a=group(world),bins=new Map(),tmp=new T.Object3D()
 function add(g,m,x,y,z,w,h,l,rx=0,ry=0,rz=0,c=0xffffff){
 let key=g.id+':'+m.id;if(!bins.has(key))bins.set(key,{g,m,instances:[]})
 tmp.position.set(x,y,z);tmp.rotation.set(rx,ry,rz,'YXZ');tmp.scale.set(w,h,l);tmp.updateMatrix()
 bins.get(key).instances.push([tmp.matrix.clone(),new T.Color(c)])
 }
 function plant(o,x,y,z,h,w=1){
 let g=pick(o.meshes),s=h/g.boundingBox.getSize(V()).y
 add(g,o.m,x,y-g.boundingBox.min.y*s-.09,z,s*w,s,s*w,0,rnd(0,tau),0)
 }
 function limb(x,y,z,x2,y2,z2,r,m){
 let v=V(x2-x,y2-y,z2-z),e=new T.Euler().setFromQuaternion(new T.Quaternion().setFromUnitVectors(up,v.clone().normalize()),'YXZ')
 add(taper,m,(x+x2)/2,(y+y2)/2,(z+z2)/2,r,v.length(),r,e.x,e.y,e.z)
 }
 mesh(a,ribbon(start,16,(u,b)=>[X(u)+(b-.5)*(2*W(u)+8),Y(u)-bed(u)+max(0,abs(2*b-1)*(W(u)+4)-W(u)+.1)*bed(u)*.55+.095*cos(38*b+u)*sin(2.6*u),-u],82,49),sand,0,0,0)
 for(let j of signs){
 mesh(a,ribbon(start,16,(u,b)=>{let h=(j<0?1-b:b)*29-1.1;return [X(u)+j*(W(u)+h),shore(u,h),-u]},43,53),soil,0,0,0)
 for(let k=0;k<22;k++){
 let u=start+rnd(0,16),h=rnd(1.35,16),x=X(u)+j*(W(u)+h),y=shore(u,h)-.68,r=rnd(.37,1.1),l=rnd(21,27)
 if(u>356&&u<414&&h<11)continue
 add(trunk,bark,x,y,-u,r,l,r,0,rnd(0,tau),rnd(-.115,.115))
 add(crown,leaves,x,y+l*.84,-u,3.2,l*.25,3.2,0,u,0,0x829b56);if(h<6)for(let f=0;f<7;f++){
 let q=f*.92,L=r*rnd(2,4.6)
 limb(x,y+r*2.7,-u,x+cos(q)*L,y+.37,-u+sin(q)*L,r*.57,f%2?moss:bark)
 }
 for(let f=0;f<4;f++){
 let q=f*2.4+u,H=rnd(3.6,11),dx=cos(q)*3,dz=sin(q)*3
 limb(x,y+H,-u,x+dx,y+H+.9,-u+dz,.17,bark)
 if(f===0)add(bush.meshes[0],bush.m,x+dx*.46,y+H,-u+dz*.46,22,13,22,1.10,q,.25,0xd3f592)
 if(f===1||f===2)add(crown,leaves,x+dx*.46,y+H+5.4,-u+dz*.46,3.2,2.1,3.2,.06,q,.05,0x81a15b)
 }
 }
 for(let k=0;k<24;k++){
 let u=start+rnd(0,16),h=rnd(.22,4.2),x=X(u)+j*(W(u)+h)
 plant(k%3?fern:bush,x,shore(u,h)-.08,-u,rnd(.84,1.96),1.2)
 }
 for(let k=0;k<4;k++){
 let u=start+rnd(0,16),h=rnd(.03,1.8)
 plant(slab,X(u)+j*(W(u)+h),shore(u,h)-.65,-u,rnd(.95,1.8))
 }
 for(let k=0;k<19;k++){
 let u=start+rnd(0,16),h=rnd(5,15),r=rnd(1.15,3.27)
 add(chunk,stone,X(u)+j*(W(u)+h),shore(u,h)-1,-u,r,r*rnd(.65,1.83),r,.05,rnd(0,6),.14)
 }
 }
 for(let k=0;k<1280;k++){
 let u=start+rnd(0,16),p=rnd(-1,1),x=X(u)+p*W(u),r=rnd(.043,.275)*(abs(p)+.68)
 add(chunk,stone,x,Y(u)-bed(u)+.095*cos(38*(.5+p*W(u)/(2*W(u)+8))+u)*sin(2.6*u),-u,r,r*.65,r*rnd(.6,1.6),.23,rnd(0,6),.11,pick([0xffe6c1,0x998874,0xaaa79a,0x858073,0xc3b295]))
 }
 for(let k=0;k<58;k++){
 let u=start+rnd(0,16),p=rnd(.68,1.08),r=rnd(.18,.91),x=pick(signs)*W(u)*p
 add(chunk,stone,X(u)+x,Y(u)-.35,-u,r,r*.87,r*1.31,.1,u,.25)
 if(r>.55)hazards.push([u,x,r])
 }
 for(let {g,m,instances} of bins.values()){
 let o=new T.InstancedMesh(g,m,instances.length)
 instances.forEach(([mx,col],i)=>{o.setMatrixAt(i,mx);o.setColorAt(i,col)})
 o.receiveShadow=true;o.castShadow=m!==leaves&&m!==bush.m;a.add(o)
 o.userData.range=g===chunk&&instances.length>300?21:m===fern.m||m===slab.m?36:m===bush.m?46:65
 o.userData.detail=m===fern.m||m===bush.m||o.userData.range===21
 }
 blocks.push({a,u:start})
}
for(let s=-128;s<-32;s+=16)forest(s)
for(let u of [-68]){
 let a=place(u,0,0),w=W(u)+2
 for(let k=0;k<3;k++)tube(a,k===1?moss:bark,[[-w,0,0],[-w*.63,3.36,.3],[-1,4.22+k*.42,k*.41],[w*.67,3.96+k*.31,-.3],[w+3,1,1]],.41+k*.061)
 for(let k=0;k<18;k++){
 let x=rnd(-w*.68,w*.68)
 tube(a,moss,[[x,4.45,0],[x-.13,3.72,.1],[x+.07,rnd(2.58,3.7),.26]],rnd(.012,.053))
 }
}
window.ready=Promise.all(images)

