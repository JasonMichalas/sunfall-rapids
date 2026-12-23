let d=-105,t=0,x=0,vx=0,v=8,jump=0,vy=0,dead=0,phase=-.92,auto=false,active=false,events=[],keys={},target=null,bank=0
let state=()=>({t,d,x,v,dead,jump,count,paused,events,crashes,phase,finishTime,passed})
let splash=new T.InstancedMesh(new T.IcosahedronGeometry(1,0),lit(0xe4ffff,{transparent:true,opacity:.52}),420)
splash.frustumCulled=false;world.add(splash)
const dummy=new T.Object3D()
let drops=Array.from({length:420},()=>[rnd(),rnd(),rnd(),pick(signs)])
function spray(){
 let n=0
 for(let [b,a,h,j] of drops){
 let u=(t*(2.5+h)+b)%1,k=(1-u)*a
 let xx=j*(.26+u*(.29+h*.61)),zz=-.75+u*2.9+b*.46
 if(jump>.28||dead>0)continue
 dummy.position.set(X(d)+x+xx,Y(d)+.03+u*(1-u)*a*.85,zz-d)
 dummy.scale.setScalar(.005+.014*k);dummy.scale.y*=1.6;dummy.updateMatrix();splash.setMatrixAt(n++,dummy.matrix)
 }
 splash.count=n;splash.instanceMatrix.needsUpdate=true
}
const foam=new T.InstancedMesh(new T.IcosahedronGeometry(1,1),new T.MeshPhongMaterial({color:0xb8f7ff,transparent:true,opacity:.47,shininess:71}),560)
world.add(foam);foam.frustumCulled=false
let beads=Array.from({length:560},()=>[rnd(),rnd(),rnd(),rnd()])
let splashes=[],rot=0,airMode=0,score=0,progress=0,lean=0,airArc=0
let ctx,music,muted=false,paused=false,freeLook=0,view=0
function sound(type,vol=1){
 if(auto)events.push([t,type,vol])
 if(!ctx||muted)return
 let now=ctx.currentTime,osc=ctx.createOscillator(),gain=ctx.createGain()
 let length=type===1?.37:.16
 osc.frequency.value=[132,196,330,77,688][type];osc.frequency.exponentialRampToValueAtTime(type===2?739:48,now+length)
 gain.gain.value=(type===0?.009:.049)*vol;gain.gain.exponentialRampToValueAtTime(.0001,now+length)
 osc.connect(gain).connect(ctx.destination);osc.start();osc.stop(now+length)
 let b=ctx.createBuffer(1,Math.floor(ctx.sampleRate*length),ctx.sampleRate),data=b.getChannelData(0)
 for(let i=0;i<data.length;i++)data[i]=(Math.random()*2-1)*.19*vol*(1-i/data.length)**3
 let a=ctx.createBufferSource(),filter=ctx.createBiquadFilter();filter.frequency.value=type===0?2000:4500;a.buffer=b;a.connect(filter).connect(ctx.destination);a.start()
}
function strike(u,xx,r){
 let q=X(u)+xx
 splashes.push({at:t,u,q,r});shader.uniforms.hit.value.set(q,-u,t)
 sound(r>1?1:0,r)
}
function weather(){
 let nf=0,falling=false
 function drop(x,y,z,r){
 if(nf>=560)return
 dummy.position.set(x,y,z);dummy.scale.set(r,r*1.5,r);dummy.updateMatrix();foam.setMatrixAt(nf++,dummy.matrix)
 }
 for(let {q,u,r,at} of splashes){
 let age=t-at
 for(let i=0;i<min(260,104*r);i++){
 let [k,b,l,h]=beads[i],rad=age*(3+b*2.7)*sqrt(r),y=age*((3+5*k)*sqrt(r)-11*age)
 if(y>0)drop(q+sin(l*tau)*rad,Y(u)+y,-u+cos(l*tau)*rad,(.007+.016*h)*sqrt(r))
 }
 }
 foam.count=nf;foam.instanceMatrix.needsUpdate=true;splash.visible=!falling
}
let count=0,brace=0,hold=-1

function step(dt){
 t+=dt
 if(finishTime){
 d=finishAt+3.1*(1-exp(-(t-finishTime)*2.8));phase+=dt*1.6
 return
 }
 if(dead>0){
 dead-=dt
 let rewind=S(.81,1.48,1.48-dead)
 d=mix(wreck.d,max(-105,wreck.d-8),rewind);x=wreck.off*(1-rewind)
 if(dead<=0){respawn=.48;hold=-1;dead=vx=x=jump=vy=bank=0;keys={}}
 return
 }
 respawn=max(0,respawn-dt)
 let dir=auto?clamp(((1.21*sin(t*1.59)+.51*sin(2.6*t))*(1-.82*pulse(d,-12,1,7))-x)*1.24,-1,1):target!==null?clamp((target-x)*1.51,-1,1):(+!!(keys.KeyD||keys.ArrowRight))-(+!!(keys.KeyA||keys.ArrowLeft))
 if(auto&&d>293&&d<318)dir=clamp(((crashes===0?2.73:-.66)*S(293,304,d)-x)*1.55,-1,1)
 if(auto&&d>405)dir=clamp((-.65-x)*1.53,-1,1)
 v=ease(v,auto?8+2*S(-2,9,d):keys.ShiftLeft||keys.ShiftRight?13:keys.KeyS||keys.ArrowDown?3:keys.KeyW||keys.ArrowUp?10:8,dt*3)
 let prev=d;d+=v*dt;
 if(!auto)riverSounds(prev,d)
 if(d>=480&&!auto){d=-105;vx=x=0;splashes=[];prev=-.01}
 vx=ease(vx,dir*5.4+(auto?0:.32*sin(d*.22)+.09*sin(d*.73)),dt*7);x+=vx*dt;bank=ease(bank,vx*.14,dt*5)
 gates(prev,d);if(dead)return;brace=max(0,brace-dt)
 if(!respawn)for(let b of reef){
 let along=b.u-d
 if(along< -1.5||along>b.r+1.1)continue
 let dist=Math.hypot((x-b.h)/(b.r+.26),Math.max(0,Math.abs(along)-.79)/(b.r*1.03+.16))
 if(dist<1&&jump<b.l-.08){impact();return}
 }
 if(d<0&&d>-35)x=clamp(x,-1.7,1.7);if(!respawn&&(d>0||d<-40))for(let [u,h,r] of hazards)if(abs(u-d)<r*1.14&&abs(x-h)<r+.29&&jump<.26){
 if(brace||abs(x-h)>r*.7){vx=-Math.sign(h)*3;x=h-Math.sign(h)*(r+.3);strike(d,x,.8)}
 else {impact();return}
 }
 if(abs(x)>W(d)-.46){impact();return}
 for(let k of tickets)if(!k.found&&abs(k.u-d)<.74&&abs(k.x-x)<.86){k.found=true;count++;sound(2,1.3)}
 if(!auto&&hold>=0&&t-hold>.62){vy=4.4;hold=-1}
 let before=Math.floor((phase-.79)/PI)
 phase+=dt*(3.74+v*.28)*(1-.69*S(-2,3,d)*(1-pulse(d,104,210,6)-S(294,300,d)))
 if(prev<104&&d>=104||prev<300&&d>=300)strike(d,x,2.13);if(prev<-2&&d>=-2)strike(d,x,2.52);if((d>=-2||d<-25)&&Math.floor((phase-.79)/PI)>before&&jump<.12&&!dry(d))strike(d+.78,x+(before%2?-1:1)*.92,.43)
 for(let u of [26,73,131,260,286,316,424])if(prev<u&&d>=u){vy=u===424?4.8:2.33;strike(d,x,1.28)}
 if(jump>0||vy>0){
 vy-=12*dt;jump+=vy*dt
 if(jump<=0){jump=vy=0;strike(d,x,1.74);score++}
 }
 splashes=splashes.filter(o=>t-o.at<1.38)
}
function draw(){
 let a=X(d)+x,y=wetHeight(a,d,t),pitch=(wetHeight(a,d+1,t)-wetHeight(a,d-1,t))*.5
 let deep=pulse(d,-95,-85,8)+.47*S(466,480,d),high=pulse(d,348,398,21)
 let skim=dry(d)&&d>=-2
 if(skim)y=dune(d,x)+.128
 kayak.position.set(a,y+jump-.028,-d)
 kayak.rotation.set(Math.atan(pitch)+clamp(vy*.051,-.5,.57),-Math.atan(slope(d)+vx*.116),-bank*.55+.07*sin(phase)+lean*brace,'YXZ')
 stroke(phase,bank,min(1,jump+S(-2,0,d)*Number(skim)*.67));life(d,t);shoal(d,t);spray();weather();splash.position.y=0
 let look=view===1?.37:0,back=(view===2?5.45:4.19)+high*1.48-deep*1.32
 cam.position.set(X(d-back)+x*.7+sin(look)*back,Y(d-2.8)+2.24+jump*.69+deep*3.1+high*.39,-d+back*cos(look))
 cam.lookAt(X(d+2.3)+x*.8,Y(d+1.6)+.41+jump*.56-deep*1.38+high*1.92,-d-2.65);cam.rotateZ(-.038*bank)
  intro(d,t);wind(d,t);breakUp();sky.position.copy(cam.position);sky.material.uniforms.clock.value=t
 waterRender(t,d);paintRace();if(!movie&&!auto)overlay()
}
let last=0,acc=0
function run(ms){
 if(auto)return
 if(active&&!paused){acc+=min(.16,(ms-last)*.001);while(acc>=1/120){step(1/120);acc-=1/120}draw()}
 last=ms;requestAnimationFrame(run)
}
function launch(){
 if(!loadedScene&&!auto)return;active=true;document.querySelectorAll('div').forEach(e=>e.hidden=true)
 if(!movie&&!auto&&!ctx){
 ctx=new AudioContext();stream();music=new Audio('__MUSIC__');music.loop=true;music.volume=.54;music.play().catch(()=>{})
 }
}
function pause(){
 paused=!paused
 if(wash)wash.gain.value=muted||paused?0:.065; if(music){if(paused)music.pause();else music.play().catch(()=>{})}
 document.querySelector('#hint').textContent='Paused · P or tap to resume'
 document.querySelector('#hint').hidden=!paused
}
onkeydown=e=>{
 if(e.repeat||!loadedScene)return
 if(e.code==='KeyP'&&active){pause();return}
 if(paused)return;launch();keys[e.code]=true
 if(e.code==='KeyM'){muted=!muted;if(music)music.muted=muted;if(wash)wash.gain.value=muted?0:.065}
 if(e.code==='KeyH')showHud=!showHud; if(e.code==='KeyR'){finishTime=passed=0;clearAt=-10;hold=-1;brace=0;crashes=respawn=0;t=0;phase=-.92;splashes=[];shader.uniforms.hit.value.z=-10;trail.image.data.fill(0);d=-105;x=vx=dead=jump=vy=bank=0;v=8;count=0;tickets.forEach(k=>k.found=false)}
 if(e.code==='KeyC')view=(view+1)%3
 if(e.code==='Space'&&!jump&&dead<=0&&!finishTime)vy=5.26
 if(['KeyQ','KeyE'].includes(e.code)){brace=.65;lean=e.code==='KeyQ'?.57:-.57;vx-=lean*3}
}
onkeyup=e=>{keys[e.code]=false;if(e.code==='Space'&&hold>=0){vy=3+min(1,(t-hold)*2)*1.4;hold=-1}}
onblur=()=>{if(active&&!auto&&!paused)pause();keys={};target=null}
onpointerdown=e=>{if(!loadedScene)return;if(finishTime){window.onkeydown({code:'KeyR'});return}if(paused)pause();launch();if(!e.isPrimary){if(!jump&&!dead)vy=5.26;return}target=(e.clientX/innerWidth-.5)*5.5}
onpointermove=e=>{if(target!==null&&e.isPrimary)target=(e.clientX/innerWidth-.5)*5.5}
onpointerup=onpointercancel=e=>{if(e.isPrimary)target=null}
window.state=state
window.take=i=>{auto=true;launch();while(t+.001<i/60)step(1/120);draw()}
window.ready.then(()=>{loadedScene=true;draw();document.querySelector('#hint').textContent=touchScreen?'Tap to launch · Drag to steer · Collect 3 tickets':'Enter to launch · A / D steer · Space jump · Q / E brace · Find 3 tickets';requestAnimationFrame(run)}).catch(e=>{document.querySelector('#hint').textContent='Loading failed · '+e})

window.ultra=async (first,end)=>{
 auto=active=true
 launch()
 let payload=[],error=null,n=0
 const config={codec:'avc1.640034',width:c.width,height:c.height,bitrate:103000000,framerate:60,hardwareAcceleration:'no-preference',avc:{format:'annexb'},latencyMode:'realtime'}
 if(!(await VideoEncoder.isConfigSupported(config)).supported)throw Error('encoder unsupported')
 let enc=new VideoEncoder({output:chunk=>{let b=new Uint8Array(chunk.byteLength);chunk.copyTo(b);payload.push(b);n++},error:e=>{error=e}})
 enc.configure(config)
 for(let i=0;i<end;i++){
 step(1/120);step(1/120)
 if(i<first)continue
 draw()
 let f=new VideoFrame(c,{timestamp:Math.round((i-first)*1e6/60),duration:16667})
 enc.encode(f,{keyFrame:(i-first)%120===0});f.close()
 while(!error&&enc.encodeQueueSize>5)await new Promise(a=>setTimeout(a,3))
 if(error)throw error
 if((i-first)%120===119||i===end-1){
 await enc.flush()
 let buf=new Uint8Array(payload.reduce((a,b)=>a+b.length,0)),k=0
 for(let b of payload){buf.set(b,k);k+=b.length}
 let res=await fetch('/'+i,{method:'POST',body:buf})
 if(!res.ok)throw Error(i);payload=[]
 }
 }
 enc.close()
 if(n!==end-first)throw Error('frame count '+n)
 return state()
}




