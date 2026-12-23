const fish=[];let shadowAt=-1,loadedScene=false,showHud=true,wash
const touchScreen=matchMedia('(pointer:coarse)').matches
const hud=document.querySelector('#hud'),touch=document.querySelector('#touch')
for(let button of touch.children){
 let key=button.dataset.code
 button.onpointerdown=e=>{e.stopPropagation();button.setPointerCapture(e.pointerId);window.onkeydown({code:key})}
 button.onpointercancel=button.onpointerup=e=>{e.stopPropagation();window.onkeyup({code:key})}
}
function overlay(){
 hud.hidden=true
 touch.hidden=!touchScreen||!active
 let s=dead>0?'IMPACT  ·  RECOVERING':count===3?'ALL TICKETS FOUND':Math.floor(d+105)+' M   /   585      ·      '+count+' / 3  TICKETS'
 if(hud.textContent!==s)hud.textContent=s
}
function stream(){
 let b=ctx.createBuffer(2,ctx.sampleRate*3,ctx.sampleRate)
 for(let k=0;k<2;k++){
 let a=b.getChannelData(k),v=0
 for(let i=0;i<a.length;i++){v=.93*v+.15*(Math.random()-.5);a[i]=v+.042*(Math.random()-.5)}
 }
 wash=ctx.createGain();wash.gain.value=.065
 let g=ctx.createBufferSource();g.buffer=b;g.loop=true;g.connect(wash).connect(ctx.destination);g.start()
}
function riverSounds(a,b){
 if(!ctx||muted)return
 let now=ctx.currentTime
 wash.gain.setTargetAtTime(.052+.04*abs(vx)+.18*pulse(b,-28,-1,5)+.18*pulse(b,375,410,15)+.09*pulse(b,265,321,7),now,.28)
 for(let [u,f,l] of [[-92,69,.31],[-90,66,.31],[-30,268,2.1],[-29,340,2],[13,62,.42],[15,66,.31],[166,782,1.81],[172,782,1.75],[350,268,2.4],[351,327,2.4],[352,394,2.55],[378,266,2.2],[379,330,2.4],[380,394,2.38],[473,63,.37],[475,65,.4]]){
 if(a>=u||b<u)continue
 let o=ctx.createOscillator(),g=ctx.createGain()
 o.frequency.value=f;o.frequency.exponentialRampToValueAtTime(f*(f<100?.41:.955),now+l)
 g.gain.value=.0001;g.gain.linearRampToValueAtTime(f<100?.17:.043,now+.03*l);g.gain.exponentialRampToValueAtTime(.0001,now+l)
 o.connect(g).connect(ctx.destination);o.start();o.stop(now+l)
 }
}
if(!movie){
 for(let a of [kayak,...cars,...cases,...birds.map(k=>k.a)])a.traverse(o=>o.castShadow=false)
 // A second line splits around a wooded gravel bar in the station basin.
 let bar=place(165,2.46,0)
 for(let i=-5;i<=5;i++){
 let h=165+i,x=X(h)-X(165)+.3*cos(i*.75)
 shape(bar,chunk,i%2?stone:moss,x,-.1,-i,1.14,.86-.094*abs(i),1.38)
 hazards.push([h,x+2.46,1.01])
 }
 let g=fern.meshes[0]
 for(let i=-3;i<=3;i++)shape(bar,g,fern.m,.43*sin(i),.48,-i,2.5,2.68,2.5)
 batch(bar)
 for(let i=0;i<6;i++){
 let u=113+14*i
 let a=place(u,0,-.31,27)
 oval(a,0x597260,0,0,0,.066,.088,.32)
 oval(a,0xaf7453,0,-.02,.292,.031,.087,.1)
 fish.push({a,u})
 }
}
function shoal(d,t){
 for(let {a,u} of fish){
 let r=S(u-6,u,d)*S(u+7,u,d),q=sin(u*8.6)
 a.position.x=X(u)+1.4*q+Math.sign(q)*r*1.77
 a.position.z=-u-.52*sin(2*t)-r*1.44
 a.rotation.y=.27*sin(t*9)+r*1.2*q
 }
}

