// Deterministic collision objects with a clear passage down the middle.
const reef=[]
const oldSeed=seed
const crags=Array.from({length:5},(_,k)=>{
 let g=new T.IcosahedronGeometry(1,5),pos=g.attributes.position
 for(let i=0;i<pos.count;i++){
 let {x,y,z}=V().fromBufferAttribute(pos,i)
 let delta=.085*sin(6*x+k+3*z)*cos(y*7)+.035*sin(16*y+4*x+z*2+k)+.04*sin(8*z+3*y)
 pos.setXYZ(i,Math.tanh(x*1.35)*(1+delta),y*(1+delta)+.16*x+.04*z,Math.tanh(1.3*z)*(1+delta))
 }
 g.computeVertexNormals();return g
})
for(let [u,h,r] of [[-98,-2.61,1.04],[-77,2.52,1.05],[-57,-2.9,1.18],[24,3.37,1.54],[42,-2.65,1.22],[69,2.73,1.12],[91,-3.18,1.46],[129,2.95,1.26],[153,-2.83,1.28],[198,2.91,1.16],[235,-2.61,1.02],[255,2.91,1.24],[277,-3.17,1.28],[308,2.86,1.28],[343,-3.08,1.36],[365,3.45,1.5],[418,2.2,1.05],[445,-2.85,1.17]]){
 let a=place(u,h,0,85),m=u<0?stone:strata
 let l=r*rnd(1.08,1.53)
 shape(a,pick(crags),m,0,-.13,0,r,l,r*1.12)
 reef.push({u,h,r,l})
 for(let i=0;i<12;i++){
 let q=rnd(0,tau),s=r*rnd(.09,.27),z=r*sin(q)
 shape(a,pick(crags),m,cos(q)*r*.92,Y(u-z)-Y(u)-s*.38,z,s,s*rnd(.69,1.6),s*1.19)
 }
 if(u<0){
 for(let i=0;i<4;i++)shape(a,pick(crags),moss,rnd(-.3,.32),l*.84-.12,rnd(-.24,.23),.34,.16,.28)
 }
 batch(a)
}
for(let u=-106;u<-38;u+=3.4){
 for(let j of signs){
 let h=j*(W(u)+.35),a=place(u,h,0,48)
 for(let i=0;i<4;i++){
 let g=pick(fern.meshes),s=rnd(.54,1.2)/g.boundingBox.getSize(V()).y
 shape(a,g,fern.m,j*rnd(.25,1.65),-.21,rnd(-1,1),s,s,s).rotation.y=rnd(0,tau)
 }
 let q=shape(a,pick(crags),stone,.4*j,-.45,0,1.13,.91,1.33)
 shape(a,pick(crags),moss,.47*j,.29,0,.91,.23,.96)
 }
}
// Split erosion ledges into rock fins, tall spires and talus.
for(let u=8;u<457;u+=13){
 let j=pick(signs),h=j*(W(u)+rnd(5.2,10)),a=place(u,h,0,107)
 for(let i=0;i<6;i++){
 let w=rnd(.82,2.19),z=rnd(-5,5),s=rnd(.95,4.7)
 shape(a,pick(crags),strata,rnd(-1.4,1.4),Y(u-z)-Y(u)+.32*s,z,w,s,w*.81).rotation.y=rnd(0,tau)
 }
 for(let i=0;i<4;i++){
 let q=group(a,-3.41*j,.41,rnd(-4,4))
 for(let k=0;k<8;k++){
 let angle=k*2.39
 rod(q,0x8e7432,V(),V(.31*sin(angle),rnd(.27,.73),.31*cos(angle)),.046,.003)
 }
 }
 batch(a)
}
for(let i=0;i<15;i++){
 let u=-102+i*1.81,a=place(u,W(u)+1.9,.86)
 let r=rnd(1,2.4)
 shape(a,pick(crags),stone,.71,0,0,r,r*1.85,r)
 shape(a,pick(crags),moss,.68,r*1.56,0,r*.87,r*.49,r*.87)
 let g=pick(fern.meshes),s=rnd(1.34,1.9)/g.boundingBox.getSize(V()).y
 shape(a,g,fern.m,-.44,.69,0,s,s,s)
}
seed=oldSeed
const pixels=[],bits=new T.InstancedMesh(boxGeo,new T.MeshStandardMaterial({roughness:.48}),680)
bits.visible=false;bits.frustumCulled=false;world.add(bits)
for(let i=0;i<640;i++){
 let z=rnd(-1.21,1.19),k=rnd(),h=k<.54?rnd(.018,.19):k<.91?rnd(.22,.78):rnd(.81,1.11)
 let radius=k<.54?.347*sqrt(1-z*z/1.53):k<.91?.218:.161
 let xx=rnd(-radius,radius)
 let col=k<.54?pick([0xff5311,0xff6a00,0x142737]):k<.91?pick([0x102635,0xff4205,0xff7c15,0x192c43]):ivory
 bits.setColorAt(i,color(col))
 pixels.push([xx,h,k<.54?z:z*.132,rnd(-3.7,3.7),rnd(1.5,6.1),rnd(-2.2,3.7),rnd(.048,.108)])
}
seed=oldSeed;bits.count=pixels.length
let wreck=null,crashes=0,respawn=0
function impact(){
 if(dead||respawn>0)return
 dead=1.48;crashes++;sound(3,1.6);hold=-1;brace=0;target=null
 wreck={x:X(d)+x,y:dry(d)?dune(d,x):Y(d),d,off:x,angle:-Math.atan(slope(d)),dry:dry(d)}
}
function breakUp(){
 bits.visible=dead>0
 if(!bits.visible)return
 let age=1.48-dead,s=1-S(.67,1.26,age),f=1-exp(-age*1.92)
 let i=0
 splash.visible=false
 for(let [a,h,z,dx,dy,dz,r] of pixels){
 let xx=wreck.x+a+z*sin(wreck.angle)+dx*f,zz=-wreck.d+z+dz*f
 let floorY=wreck.dry?dune(-zz,xx-X(-zz)):Y(-zz)
 let yy=wreck.y+h+age*(dy-7.9*age)
 dummy.position.set(xx,max(yy,floorY+r*.49+max(0,sin(age*19+dy))*r*s),zz)
 dummy.rotation.set(dx*f,dy*f,dz*f);dummy.scale.setScalar(r*s)
 dummy.updateMatrix();bits.setMatrixAt(i++,dummy.matrix)
 }
 bits.instanceMatrix.needsUpdate=true
}
