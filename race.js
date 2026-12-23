const finishAt=421, jumps=[-53,12,87,145,246,331]
let finishTime=0,best=0,passed=0,clearAt=-10
try{best=Number(localStorage.getItem('sunfall.rapids.best'))||0}catch{}
const stripe=lit(0xff672d),mint=lit(0xffeeaf)
function board(text,end){
 return lit(0xffffff,{map:texture(1024,152,g=>{
 g.fillStyle='#061e28';g.fillRect(0,0,1024,152)
 g.fillStyle='#ff752c';g.fillRect(0,142,1024,10)
 for(let j of [0,874])for(let x=0;x<4;x++)for(let y=0;y<4;y++){
 g.fillStyle=(x+y)%2?'#102f33':end?'#fdf1cf':'#f96d23';g.fillRect(j+x*37,y*36,37,36)}
 g.fillStyle='#fff7dc';g.font='italic 1000 113px Arial';g.textAlign='center';g.fillText(text,512,115)
 })})
}
const endWood=texture(256,256,g=>{
 g.fillStyle='#ffcb85';g.fillRect(0,0,256,256)
 for(let k=4;k<=127;k+=6){g.strokeStyle=k>112?'#483122':'#aa6a42';g.lineWidth=k>112?9:2;g.beginPath();g.ellipse(130,123,k,k*.93,.24,0,tau);g.stroke()}
})
const cut=new T.MeshStandardMaterial({map:endWood,side:T.DoubleSide})
const logGeo=new T.CylinderGeometry(.28,.35,1,24,44,true)
for(let i=0;i<logGeo.attributes.position.count;i++){
 let p=logGeo.attributes.position,uv=logGeo.attributes.uv,v=p.getY(i),th=uv.getX(i)*tau
 let r=1+.047*sin(7*th+v*5)+.039*sin(19*th+v*7)+.042*cos(23*v)
 p.setXYZ(i,p.getX(i)*r,v,p.getZ(i)*r+.041*cos(7*v))
 uv.setXY(i,uv.getX(i)*1.5,uv.getY(i)*6)
}
logGeo.computeVertexNormals()
const logSeed=seed
for(let u of [...jumps,finishAt]){
 const a=place(u,0,0,71),end=u===finishAt,w=W(u)-.09
 if(end)for(let j of signs){
 let x=w*j
 rod(a,ink,V(x,-1,0),V(x,end?5.25:1.55,0),.128)
 for(let k=0;k<(end?11:4);k++)rod(a,k%2?stripe:ivory,V(x,k*.44,0),V(x,k*.44+.21,0),.14)
 oval(a,mint,x,end?5.28:1.65,0,.148,.148,.148)
 glow(a,0xff8822,x,end?5.28:1.65,0,1.42)
 }
 if(end){
 box(a,ink,0,4.24,0,w*2,.99,.19)
 mesh(a,new T.PlaneGeometry(7.46,1.15),board('F I N I S H',true),0,4.24,.137)
 for(let k=-18;k<=18;k++)box(a,k%2?ivory:ink,k*w/18,.073,0,w/18,.095,.37)
 }else{
 let dryLog=dry(u),len=w+1.24
 let body=mesh(a,logGeo,bark,0,.273,0)
 body.rotation.z=-PI/2;body.scale.y=len*2
 for(let j of signs){
 let cap=mesh(a,new T.CircleGeometry(j>0?.28:.34,24),cut,j*len,.273,-.041);cap.rotation.y=j*PI/2
 for(let k=0;k<6;k++){
 let x=j*(w*.64+rnd(0,w*.51)),z=rnd(-.65,.45),h=rnd(.51,1.56)
 let tip=V(x+j*.61,h,z)
 rod(a,bark,V(x,.24,0),tip,.114,.064)
 rod(a,0xefbc7c,tip,tip.clone().add(V(j*.042,.043,0)),.064,.052)
 if(k%2===0)rod(a,bark,tip.clone().lerp(V(x,.24,0),.44),tip.clone().add(V(.52*j,.06,.36)),.055,.019)
 }
 if(!dryLog){
 for(let k=0;k<4;k++){
 let f=pick(fern.meshes),scale=.52/f.boundingBox.getSize(V()).y
 shape(a,f,fern.m,j*(w-.87+k*.46),.32,.08,scale,scale,scale).rotation.y=k
 }}
 }
 for(let k=-4;k<=4;k++){
 let x=w*k/5
 if(!dryLog)shape(a,pick(crags),moss,x,.527,-.061,.61,.094,.21)
 if(k%3===0){
 let q=V(x+.13,.59,.22)
 rod(a,bark,V(x,.43,.13),q,.099,.085)
 rod(a,0xf3b568,q,q.clone().add(V(.012,.024,.021)),.085)
 }
 }
 }
 batch(a)
}
seed=logSeed
function splitTime(n){let ms=Math.floor(n*100);return String(floor(ms/6000)).padStart(2,'0')+':'+String(floor(ms/100)%60).padStart(2,'0')+'.'+String(ms%100).padStart(2,'0')}
function gates(prev,d){
 for(let u of jumps){
 if(auto&&prev<u-3.5&&d>=u-3.5)vy=5.26
 if(prev<u-.42&&d>=u-.42){
 if(jump<.39){impact();return}
 clearAt=t;passed++;sound(2,.84)
 }}
 if(!finishTime&&d>=finishAt){
 finishTime=t; sound(2,1.5)
 if(!auto&&(!best||best>finishTime)){
 best=finishTime;try{localStorage.setItem('sunfall.rapids.best',best)}catch{}
 }
 }
}
const uiScene=new T.Scene(),uiCam=new T.OrthographicCamera(-1,1,1,-1,.1,10)
uiCam.position.z=2
function pane(w,h){
 let cv=document.createElement('canvas');cv.width=w;cv.height=h
 let tx=new T.CanvasTexture(cv);tx.colorSpace=T.SRGBColorSpace;tx.generateMipmaps=false;tx.minFilter=T.LinearFilter
 let panel=mesh(uiScene,new T.PlaneGeometry(2,2),lit(0xffffff,{transparent:true,map:tx,depthTest:false,depthWrite:false}),0,0,0)
 let g=cv.getContext('2d')
 return function(x,y,width,fn){
 let height=width*(h/w)*cam.aspect
 panel.visible=!!fn;if(!fn)return
 panel.scale.set(width,height,1);panel.position.set(x,y,0)
 g.clearRect(0,0,w,h);fn(g);tx.needsUpdate=true
 }
}
const resultCard=pane(1600,540)
function paintRace(){
 if(!active||!finishTime)return
 const age=t-finishTime,enter=S(.05,.46,age),alpha=S(.18,.48,age)
 const width=Math.min(.91,.69/cam.aspect)
 resultCard(0,.45+.055*(1-enter),width,g=>{
 const paper='#fff6df',copper='#ff9148'
 g.save()
 g.translate(800,270)
 g.scale(.94+.06*enter,.94+.06*enter)
 g.translate(-800,-270)
 g.globalAlpha=enter
 g.beginPath()
 g.moveTo(800,36);g.lineTo(1510,36);g.lineTo(1386,432);g.lineTo(800,493);g.lineTo(214,432);g.lineTo(90,36);g.closePath()
 let bg=g.createLinearGradient(0,40,0,486)
 bg.addColorStop(0,'rgba(9,43,48,.94)');bg.addColorStop(1,'rgba(4,17,26,.97)')
 g.fillStyle=bg;g.fill()
 g.strokeStyle='#e7b66b';g.lineWidth=5;g.stroke()
 g.clip()
 g.fillStyle=copper;g.fillRect(800-704*enter,36,1408*enter,10)
 for(let j of [-1,1]){
 g.save();g.translate(800+j*630,0);g.transform(1,0,-.31*j,1,0,0)
 for(let a=-2;a<3;a++)for(let b=0;b<10;b++)if((a+b)%2===0){
 g.globalAlpha=enter*.17;g.fillStyle=paper;g.fillRect(46*a,46*b,46,46)
 }
 g.restore()
 }
 g.globalAlpha=alpha
 g.textAlign='center'
 g.fillStyle=copper;g.font='italic 900 61px Arial';g.fillText('F I N I S H',800,137)
 for(let j of [-1,1])g.fillRect(800+j*275-89,112,178,4)
 g.fillStyle=paper;g.font='italic 900 204px Arial';g.fillText(splitTime(finishTime),790,331)
 g.globalAlpha=S(.37,.68,age)
 g.font='bold 43px Arial';g.fillStyle='#ffcb84'
 g.fillText(auto?'SUNFALL   /   RAPIDS':'BEST  '+splitTime(best)+'    ·    '+count+' / 3  TICKETS',800,410)
 let p=S(.5,1.15,age)
 if(p>0&&p<1){
 let x=p*2100-300,shine=g.createLinearGradient(x-160,0,x+40,0)
 shine.addColorStop(0,'#ffffff00');shine.addColorStop(.55,'#ffffff28');shine.addColorStop(1,'#ffffff00')
 g.fillStyle=shine;g.fillRect(0,0,1600,540)
 }
 g.restore()
 })
 R.autoClear=false;R.render(uiScene,uiCam);R.autoClear=true
}
