const enamel=new T.MeshPhongMaterial({color:0x074439,specular:0x859f8b,shininess:27}),lamp=lit(0xffcf78),lamp2=lit(0xfff9cd)
const font=(text,size=68)=>lit(0xffffff,{map:texture(512,128,g=>{g.fillStyle='#102523';g.fillRect(0,0,512,128);g.strokeStyle='#ddb266';g.lineWidth=7;g.strokeRect(4,4,504,120);g.font='bold '+size+'px Georgia';g.textAlign='center';g.fillStyle='#ffecb6';g.fillText(text,256,86)})})
const mark=font('04   •   SOLIS',54)
let cars=[]
for(let i=0;i<8;i++){
 let a=group(world)
 cars.push(a)
 round(a,enamel,0,0,0,9.25,2.38,2.52)
 box(a,ink,0,-1.23,0,9.4,.28,2.31)
 round(a,steel,0,1.26,0,9.35,.35,2.7)
 for(let j of signs){
 for(let k of [-.88,-.75,1.02])box(a,brass,0,k,j*1.268,9.06,.044,.044)
 for(let k=-4;k<=4;k++){
 let x=k*.956
 box(a,ivory,x,.31,1.261*j,.816,1.132,.073)
 box(a,k%3?lamp:lamp2,x,.31,1.31*j,.744,1.039,.044)
 box(a,enamel,x,.51,1.35*j,.763,.048,.045)
 box(a,enamel,x,.32,1.35*j,.031,1.051,.045)
 if(k%2)box(a,0x522414,x+.215,.18,1.35*j,.093,.82,.04)
 }
 for(let k of [-3.6,-2.61,2.61,3.6]){
 oval(a,ink,k,-1.5,j*.967,.49,.5,.18)
 ring(a,brass,k,-1.5,j*1.14,.36,.046)
 oval(a,steel,k,-1.5,j*1.16,.22,.22,.077)
 }
 box(a,black,j*4.68,-.08,0,.37,2.04,1.91)
 box(a,brass,j*4.39,.06,1.275,.047,2.11,.064)
 }
 mesh(a,new T.PlaneGeometry(1.63,.43),mark,0,-.489,1.31)
 for(let k=-4;k<=4;k++)box(a,0x384343,0,1.44,.242*k,8.94,.035,.057)
 for(let k of [-2.7,0,2.7])round(a,navy,k,1.5,0,.97,.18,.77)
 for(let j of signs){
 for(let k=-13;k<=13;k++){
 oval(a,brass,k*.32,-.96,j*1.28,.031,.031,.024)
 box(a,steel,k*.32,-1.34,j*.98,.137,.106,.083)
 }
 for(let q of [-1,1]){
 let x=j*4.32
 rod(a,brass,V(x,-.83,1.37*q),V(x,.89,1.37*q),.026)
 box(a,brass,j*4.55,-1.15,1.32*q,.34,.071,.32)
 }
 for(let q=0;q<7;q++)box(a,0x354340,j*(3.28+q*.14),1.52,0,.068,.12,.87)
 }
 if(!i){
 round(a,enamel,4.79,-.56,0,.87,1.15,2.37)
 for(let j of signs){
 box(a,lamp,4.9,.45,j*.53,.085,.8,.93)
 oval(a,lamp2,5.25,-.44,j*.77,.15,.22,.22)
 glow(a,0xffbb60,5.4,-.44,j*.77,2.65)
 }
 }
 batch(a)
}
let station=place(181,-6.32,0);station.rotation.y=-Math.atan(slope(181))
for(let k=-17;k<=17;k++)box(station,k%3?bark:moss,0,.74,k*.42,4.72,.21,.401)
for(let k of [-6,-3,0,3,6])for(let j of signs){
 box(station,bark,j*1.88,1.22,k,.28,6,.28)
 box(station,brass,j*1.88,1.2,k,.31,.14,.31)
 box(station,steel,0,4.13,k,4.8,.14,.19)
}
box(station,enamel,0,4.37,0,5.5,.29,14.7)
mesh(station,new T.PlaneGeometry(3.54,.87),font('SUNFALL',51),0,3.46,6.15)
for(let z of [6,3,-3,-6]){
 oval(station,lamp,1.84,3.52,z,.17,.3,.17);glow(station,0xffbf55,2,3.55,z,2)
}
let dial=texture(256,256,g=>{g.fillStyle='#fff4c9';g.fillRect(0,0,256,256);g.translate(128,128);for(let i=0;i<60;i++){g.rotate(PI/30);g.fillStyle='#221913';g.fillRect(-2,-121,4,i%5?7:19)}})
let clock=group(station,2.18,3.07,3);clock.rotation.y=1.03
mesh(clock,new T.CircleGeometry(.82,60),lit(0xffffff,{map:dial}),0,0,0);ring(clock,brass,0,0,0,.83,.068)
let hand=group(clock);box(hand,black,0,.27,.02,.055,.78,.025);box(hand,black,.19,0,.04,.45,.069,.02)
for(let z of [2,-2]){box(station,bark,0,1.17,z,.79,.19,3.45);box(station,bark,-.41,1.58,z,.1,.79,3.45)}
let cases=[]
for(let k=0;k<6;k++){
 let u=215+k*7,a=place(u,0,0)
 cases.push(a)
 round(a,k%2?0x913416:0x503422,0,0,0,1.36,.98,.46)
 for(let j of signs){
 box(a,brass,j*.446,0,0,.072,1,.48)
 for(let h of signs)round(a,brass,j*.612,h*.423,0,.158,.146,.49)
 }
 tube(a,ink,[[-.19,.48,0],[-.16,.64,0],[.16,.64,0],[.19,.48,0]],.045)
}
let fall=place(398,-11.6,0)
let cascade=new T.ShaderMaterial({transparent:true,side:T.DoubleSide,uniforms:{time:{value:0},grain:{value:noise}},vertexShader:`varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 v;uniform float time;uniform sampler2D grain;void main(){vec2 k=vec2(v.x*.77,(v.y+time*.64)*.08);float f=texture2D(grain,k).x*.56+texture2D(grain,k*vec2(.12,1.8)).y*.44;gl_FragColor=vec4(mix(vec3(.25,.55,.61),vec3(.96,1.,1.),f),smoothstep(.07,.43,f));}`})
for(let q=0;q<45;q++){let y=rnd(0,24),z=rnd(-16,16);shape(fall,chunk,stone,-5-rnd(0,2),y,z,4.6,5.6,5.6)};batch(fall);for(let j=0;j<4;j++)mesh(fall,new T.PlaneGeometry(6.6,23),cascade,sin(j)*.67,10,9-j*6).rotation.y=PI/2-.16
let tickets=[59,173,339].map((u,i)=>{let x=[1.54,-2.05,2.55][i],a=place(u,x,.53)
 round(a,brass,0,0,0,.61,.32,.045);mesh(a,new T.PlaneGeometry(.53,.19),mark,0,0,.032);glow(a,0xffbe47,0,0,0,1.33);return {a,u,x,found:false}})
const birds=[]
for(let k=0;k<10;k++){
 let a=group(world),w=[]
 oval(a,0x135c78,0,0,0,.094,.1,.25);oval(a,orange,0,-.04,.02,.08,.08,.18)
 for(let j of signs){let l=group(a);oval(l,navy,.24*j,0,0,.32,.033,.112);w.push(l)}
 birds.push({a,w})
}
function life(d,t){
 for(let {a,u,dist} of landmarks)a.visible=u>d-14&&u<d+dist
 hand.rotation.z=t*1.7;cascade.uniforms.time.value=t
 for(let k of tickets){k.a.visible=k.a.visible&&!k.found;k.a.rotation.y=sin(t*3)*.65}
 cases.forEach((a,i)=>{let h=215+7*i;a.position.y=Y(h)+.54+4.4*S(h-24,h+2,d);a.position.x=X(h)+sin(i*4.2+t*.8)*2.8;a.rotation.set(t*.71,i+t*.42,t*.65)})
 cars.forEach((a,i)=>{
 let low=d<-54||d>457
 a.visible=low||d>313&&d<448
 if(low){let u=d>457?483:-88;a.position.set(X(u)+(d-u+7)*2.06-9.44*i,Y(u)-2.26,-u);a.rotation.set(-.73,0,0)}
 else{let b=(d-357)*.84-9.44*i;a.position.set(X(398)+b,Y(398)+6.65+1.6*sin(.071*b),-398+.28*b);a.rotation.set(-.22,-.273,.113*cos(.071*b))}
 })
 birds.forEach(({a,w},i)=>{a.visible=(d<-38&&i===0)||(d>195&&d<279)
 let u=d+7+sin(t*1.6+i)*2+i*.6
 a.position.set(X(u)+3*sin(t*.97+i*.65),Y(u)+1.4+.82*cos(t*2+i)+i*.23,-u)
 w[0].rotation.z=sin(t*21+i);w[1].rotation.z=-w[0].rotation.z
 })
}

