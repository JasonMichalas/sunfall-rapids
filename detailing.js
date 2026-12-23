// Paddle jacket stitching, hydration pack, webbing, portage straps and stern grab loop
for(let j of signs){
 for(let i=0;i<9;i++)box(torso,0xffcb98,j*.165,.19+.024*i,.206,.006,.014,.006)
 round(torso,0x151f26,j*.131,.199,.221,.042,.077,.025)
 round(torso,brass,j*.131,.208,.236,.029,.019,.008)
 for(let i=0;i<3;i++){
 let z=.66+.099*i
 tube(kayak,0x241c1c,[[.228*j,.194,z-.1],[.09*j,.249,z],[0,.253,z+.06]],.009)
 }
 tube(kayak,0xffb028,[[j*.164,.232,.88],[j*.133,.24,1.02],[0,.263,1.1]],.013)
 tube(head,ink,[[j*.16,.18,.132],[j*.131,.22,.151],[j*.112,.26,.12]],.011)
 for(let i=0;i<3;i++)oval(head,steel,j*.108,.11+i*.033,.165,.011,.011,.011)
}
for(let i=0;i<4;i++)round(torso,ivory,-.042+.027*i,.206,.254,.014,.012,.007)
for(let u of [108,121,135,156,182,193,201,304,319,350,409,420,438]){
 let j=sin(u)>0?1:-1
 for(let k=0;k<3;k++){
 let a=place(u+k*2.7,j*(W(u)+2+k),.39),h=rnd(5,9),x=-j*rnd(.72,2.1)
 tube(a,bark,[[0,-2,0],[.06,2,0],[x*.69,h*.7,.6],[x,h,0]],.186)
 for(let i=0;i<17;i++){
 let b=group(a,x,h,0);b.rotation.y=i*2.4
 let l=rnd(1.9,3.8),r=rnd(.29,1.24)
 let g=ribbon(0,1,(v,p)=>[l*v,1.31*sin(v*PI)-v*v*r-.2*abs(p-.5),(.05+sin(v*PI)*.92)*(p-.5)],10,4)
 let m=new T.MeshStandardMaterial({color:pick([0x4c652a,0x456125,0x7d8b27,0x7f9337]),side:T.DoubleSide})
 mesh(b,g,m,0,0,0)
 }
 }
}
