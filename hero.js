const kayak=group(world),torso=group(kayak,0,.235,.06),head=group(torso,0,.595,-.064)
let hard=new T.MeshPhongMaterial({color:0xff5404,specular:0xffe399,shininess:68}),black=0x101524,strap=0x262733
function loft(parent,material,fn,n=42,k=32){
 let vs=[],uv=[],ix=[]
 for(let i=0;i<=n;i++)for(let j=0;j<=k;j++){
 let q=vs.length/3;vs.push(...fn(i/n,j*tau/k));uv.push(i/n,j/k)
 if(i*j)ix.push(q-k-2,q-k-1,q,q-k-2,q,q-1)
 }
 let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(vs,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(ix);g.computeVertexNormals()
 let m=mat(material);m.side=T.DoubleSide;return mesh(parent,g,m)
}
function hull(u,a){
 let z=(u-.51)*2.56,b=pow(max(.00001,sin(u*PI)),.57)
 return [.387*b*cos(a),.045+.135*pow(abs(z/1.33),3)+.217*b*sin(a),z]
}
loft(kayak,hard,hull)
for(let j of signs){
 let rail=Array.from({length:25},(_,i)=>hull(.03+.94*i/24,j>0?0:PI))
 tube(kayak,navy,rail,.022,40)
 for(let n=0;n<3;n++)tube(kayak,n===1?ivory:navy,[[j*.095,.236,.51+n*.09],[j*.179,.212,.6+n*.09],[j*.282,.131,.672+n*.09]],.018)
 tube(kayak,black,[[.114*j,.196,.86],[-.086*j,.247,1.04]],.009)
 for(let k=0;k<4;k++)oval(kayak,steel,.24*j,.187,.48+k*.087,.022,.021,.022)
}
for(let z of [1.124,-1.19])tube(kayak,black,[[-.093,.204,z],[0,.274,z],[.093,.204,z]],.022)
oval(kayak,black,0,.223,0,.305,.081,.552)
let rim=ring(kayak,strap,0,.249,0,.294,.028,PI/2);rim.scale.y=1.81
let number=texture(256,128,c=>{c.fillStyle='#ffecbc';c.fillRect(0,0,256,128);c.fillStyle='#131b26';c.font='italic 900 126px Arial';c.fillText('04',54,112)})
mesh(kayak,new T.PlaneGeometry(.226,.139),lit(0xffffff,{map:number}),0,.265,.659).rotation.x=-1.24
oval(torso,navy,0,.266,0,.204,.323,.162)
oval(torso,hard,0,.3,0,.239,.23,.198)
round(torso,orange,0,.321,.134,.374,.34,.141)
for(let j of signs){
 tube(torso,strap,[[j*.124,.129,.135],[j*.124,.345,.219],[j*.141,.503,.084],[j*.133,.49,-.103],[j*.122,.196,-.195]],.032)
 for(let h of [.31,.39])round(torso,ivory,j*.119,h,.245,.054,.037,.012)
 round(torso,steel,j*.124,.225,.212,.075,.061,.021)
}
round(torso,black,0,.272,.221,.162,.183,.062)
round(torso,steel,0,.302,.254,.134,.088,.014)
for(let j=0;j<4;j++)box(torso,navy,0,.279+j*.017,.264,.098,.006,.008)
oval(torso,black,0,.115,0,.221,.054,.17)
oval(torso,0x263645,0,.509,-.047,.182,.085,.174)
oval(head,0xb57445,0,.055,-.02,.148,.175,.157)
oval(head,navy,0,.089,0,.175,.148,.188)
let helmet=new T.MeshPhongMaterial({color:0xfff6dc,specular:0xffffff,shininess:82})
oval(head,helmet,0,.152,0,.192,.153,.213)
oval(head,black,0,.074,-.015,.19,.037,.212)
oval(head,0x13566a,0,.076,-.182,.16,.069,.056)
for(let j of signs){
 oval(head,black,j*.17,.054,0,.043,.076,.065)
 oval(head,steel,j*.203,.05,0,.016,.048,.045)
 for(let i=0;i<3;i++)oval(head,navy,j*.093,.272-i*.013,.063+i*.033,.017,.007,.032)
}
tube(head,orange,Array.from({length:23},(_,i)=>[0,.151+.151*sin(i*PI/22),.209*cos(i*PI/22)]),.02)
round(head,black,0,.331,-.054,.111,.084,.075)
round(head,steel,0,.338,-.014,.078,.045,.009)
oval(head,lit(0xff3814),.031,.348,-.004,.012,.012,.01)
const arms=[],paddle=group(kayak)
rod(paddle,navy,V(-.934,0,0),V(.934,0,0),.021)
for(let j of signs){
 let a=group(paddle);a.scale.x=j
 loft(a,black,(u,v)=>[.79+u*.574,sin(v)*.144*pow(sin(u*PI),.45),cos(v)*.024+.05*u*u],20,12)
 oval(a,orange,1.28,0,.036,.034,.099,.026)
 rod(a,hard,V(.755,0,0),V(.839,0,0),.032)
 let arm=group(kayak)
 let bone=(m,r)=>rod(arm,m,V(),V(0,1,0),r)
 arms.push({j,upper:bone(0x103044,.09),lower:bone(ink,.071),band:bone(orange,.076),elbow:oval(arm,ink,0,0,0,.087,.085,.087),hand:oval(arm,black,0,0,0,.064,.071,.061)})
}
function segment(m,a,b){m.position.lerpVectors(a,b,.5);let q=b.clone().sub(a);m.scale.y=q.length();m.quaternion.setFromUnitVectors(up,q.normalize())}
function stroke(q,turn,air){
 // Local -Z is the bow. At negative sin(q) the right blade is down.
 let k=sin(q),l=cos(q),drive=1-air*.78
 let reach=l*drive
 torso.rotation.set(-.165-.067*cos(2*q)-air*.21,-.57*reach,.187*k*drive-turn*.14)
 head.rotation.y=.37*reach-turn*.28
 paddle.position.set(-.075*k*drive,.602+.062*cos(2*q)+air*.18,-.265-.044*sin(2*q))
 paddle.rotation.set(-.064*k,-.684*reach,.699*k*drive,'YXZ')
 for(let {j,upper,lower,band,elbow,hand} of arms){
 let a=V(.202*j,.4,-.01).applyQuaternion(torso.quaternion).add(torso.position)
 let b=V(j*.402,0,0).applyQuaternion(paddle.quaternion).add(paddle.position)
 let d=b.clone().sub(a),r=d.length(),n=d.normalize(),bend=V(j*.75,-.53,.61)
 bend.addScaledVector(n,-bend.dot(n)).normalize()
 let e=a.clone().lerp(b,.5).addScaledVector(bend,sqrt(max(.002,.105-r*r*.25)))
 segment(upper,a,e);segment(lower,e,b);segment(band,e.clone().lerp(b,.65),e.clone().lerp(b,.78))
 elbow.position.copy(e);hand.position.copy(b)
 }
}
batch(head)
