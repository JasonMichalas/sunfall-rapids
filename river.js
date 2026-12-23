const sceneRT=new T.WebGLRenderTarget(c.width,c.height,{depthTexture:new T.DepthTexture(c.width,c.height),samples:movie?2:0})
sceneRT.texture.colorSpace=T.SRGBColorSpace
const back=new T.Scene();back.background=sceneRT.texture
shader.uniforms.source={value:sceneRT.texture};shader.uniforms.dep={value:sceneRT.depthTexture};shader.uniforms.res={value:new T.Vector2()}
shader.fragmentShader='uniform sampler2D source,dep;uniform vec2 res;float depthAt(vec2 uv){return .046/(1.-texture2D(dep,uv).r*(1.-.046/360.));}\n'+shader.fragmentShader.split(' vec3 col=mix')[0]+ `
 if((u>=-16.&&u<104.)||(u>210.&&u<300.))discard;vec2 co=gl_FragCoord.xy/res;
 float z=1./gl_FragCoord.w;float h=depthAt(co)-z;if(h<0.)discard;
 vec2 offset=(N.xz+vec2(.0,.012))*.053*min(h,1.2);
 vec2 shifted=clamp(co+offset,.001,.999);if(depthAt(shifted)<z)shifted=co;
 vec3 bottom=texture2D(source,shifted).rgb;if(u>0.)bottom*=vec3(.54,.91,1.18);
 float thick=min(11.,h);if(h>18.)bottom=vec3(.02,.068,.071);
 vec3 trans=exp(-vec3(.37,.105,.068)*thick);
 vec3 col=bottom*trans+vec3(.009,.146,.151)*(1.-trans);
 float ca=pow(1.-smoothstep(.0,.21,abs(rip.x+rip.y)),3.);
 col*=1.+.44*ca*(1.-smoothstep(2.,6.,h));
 col=mix(col,above*1.06,.046+.81*grazing);
 float foamline=1.-smoothstep(.0,.30,abs(abs(d.x)-.27-.18*max(d.y,0.)+.09*rip.x));
 col+=vec3(.055,.107,.099)*foamline*exp(-abs(d.y)*.45);
 col+=.046*vec3(.4,.96,1.)*pow(max(0.,1.-abs(rip.x-.7*rip.y)*4.),6.);
 
 float white=smoothstep(.18,.48,length(vec2(dFdx(wp.y),dFdy(wp.y)))*3.+abs(dFdx(wp.y))*2.);
 float rapids=0.;
 for(int i=0;i<6;i++){
 float r=i==0?32.:i==1?80.:i==2?137.:i==3?267.:i==4?294.:326.;
 rapids=max(rapids,1.-smoothstep(.0,4.,abs(u-r)));
 }
 rapids=max(rapids,1.-smoothstep(0.,6.,abs(u-436.)));
 foam=max(foam,smoothstep(.32,.88,f+abs(rip.x)*.71)*smoothstep(19.,26.,-u)*(1.-smoothstep(25.,31.,-u))); foam=max(foam,smoothstep(.49,1.14,(f+abs(rip.x)*1.8)*max(rapids,.85*(1.-smoothstep(.0,.42,h))*smoothstep(.55,.95,edge))));
 col+=glitter*vec3(1.,.88,.75);
 col*=1.-.6*exp(-d.x*d.x*4.-d.y*d.y*.68);
 col=mix(col,vec3(.84,.98,1.),foam*.88);
 if(wp.y<1.)col=mix(col,vec3(.69,.78,.77),smoothstep(12.,32.,cameraPosition.y));gl_FragColor=vec4(col,1.);
 #include <colorspace_fragment>
}`
shader.transparent=false
for(let b of blocks)b.top=mesh(waterScene,ribbon(b.u,16,(u,k)=>[X(u)+(k*2-1)*(W(u)+.14),Y(u),-u],100,54,true),shader,0,0,0)
function wetHeight(x,u,t){return Y(u)+.042*sin(u*2.7-t*5.2+x*.98)+.022*sin(1.63*x-u*1.41+t*3)+.014*cos(u*5.3-t*14+x*2.7)}
function waterRender(t,d){
 for(let {a,top,u} of blocks){
 a.visible=top.visible=d-u<24&&u-d<(d<-14?74:125)
 if(a.visible)for(let o of a.children)o.visible=u-d<(o.userData.range||125)
 }
 let f=shader.uniforms;f.tm.value=t;f.churn.value=slope(d)+vx*.113;f.kay.value.copy(kayak.position)
 f.res.value.set(c.width,c.height);sceneRT.setSize(c.width,c.height)
 let y=Y(d)+plummet(d)
 sun.target.position.set(X(d),y,-d-10)
 sun.position.copy(sun.target.position).add(V(-28,53,-28))
 mirrorCam.copy(cam);mirrorCam.position.y=2*y-cam.position.y
 let gaze=cam.getWorldDirection(V());gaze.y*=-1
 mirrorCam.up.set(0,-1,0);mirrorCam.lookAt(mirrorCam.position.clone().add(gaze));mirrorCam.updateMatrixWorld()
 f.mirrorVP.value.multiplyMatrices(mirrorCam.projectionMatrix,mirrorCam.matrixWorldInverse)
 R.autoClear=true;R.shadowMap.autoUpdate=false;R.shadowMap.needsUpdate=true
 if(!movie){
 const region=floor(d/5)
 if(shadowAt===region)R.shadowMap.needsUpdate=false
 shadowAt=region
 }
 kayak.visible=dead<=0;R.setRenderTarget(sceneRT);R.render(world,cam)
 kayak.visible=false
 R.clippingPlanes=[new T.Plane(up,-y)]
 for(let {a} of blocks)if(a.visible)for(let o of a.children)if(o.userData.detail)o.visible=false
 R.setRenderTarget(rt);R.render(world,mirrorCam);R.clippingPlanes=[]
 R.setRenderTarget(null);kayak.visible=true
 R.render(back,cam);R.autoClear=false;R.render(waterScene,cam);R.autoClear=true
}
