const movie=location.search.includes('master'),world=new T.Scene(),cam=new T.PerspectiveCamera(59,1,.046,360)
const R=new T.WebGLRenderer({antialias:true,powerPreference:'high-performance',preserveDrawingBuffer:movie}),c=R.domElement
document.body.prepend(c)
function size(){
 if(location.search.includes("board")){cam.aspect=16/9;cam.updateProjectionMatrix();R.setSize(416,234,false);return}
 let h=movie?2160:min(innerHeight*devicePixelRatio,1440,Math.sqrt((matchMedia("(pointer:coarse)").matches?1100000:2500000)*innerHeight/innerWidth)),w=movie?3840:h*innerWidth/innerHeight
 if(location.search.includes('sample')){w=1280;h=720}
 cam.aspect=w/h;cam.fov=w<h?74:58;cam.updateProjectionMatrix();R.setSize(w,h,false)
}
size();onresize=size
const fog=new T.FogExp2(0xabc4bd,.018);world.fog=fog
const sun=new T.DirectionalLight(0xffedc4,4.87);sun.position.set(-5,7,-4)
let fill=new T.DirectionalLight(0xffe1c4,.34);fill.position.set(1,2,3)
world.add(sun,fill,new T.HemisphereLight(0xd3edff,0xb7bd8e,1.86))
let orange=0xff4d05,navy=0x071624
const lit=(color,opts={})=>new T.MeshBasicMaterial({color,...opts}),brass=new T.MeshStandardMaterial({color:0xe79142,metalness:.27,roughness:.27}),bright=lit(0xffefa4)
const halo=texture(128,128,c=>{let g=c.createRadialGradient(64,64,0,64,64,64);for(let [n,v] of [[0,1],[.12,.68],[.32,.24],[.57,.07],[1,0]])g.addColorStop(n,'rgba(255,255,255,'+v+')');c.fillStyle=g;c.fillRect(0,0,128,128)})
function glow(p,col,x,y,z,w,v=.68){let a=new T.Sprite(new T.SpriteMaterial({map:halo,color:col,opacity:v,blending:T.AdditiveBlending,transparent:true,depthWrite:false}));p.add(a);a.position.set(x,y,z);a.scale.setScalar(w);return a}
function batch(p){
 p.updateWorldMatrix(true,true);let inv=p.matrixWorld.clone().invert(),bins=new Map()
 p.traverse(o=>{if(o.isMesh&&!o.isInstancedMesh&&!o.material.transparent){let k=o.geometry.id+'/'+o.material.id;if(!bins.has(k))bins.set(k,[]);bins.get(k).push(o)}})
 for(let a of bins.values()){if(a.length<2)continue;let v=new T.InstancedMesh(a[0].geometry,a[0].material,a.length)
 a.forEach((o,i)=>{v.setMatrixAt(i,inv.clone().multiply(o.matrixWorld));o.removeFromParent()});p.add(v)}
}
const X=u=>5.3*sin(u*tau/120)+2.4*sin(u*tau/60),slope=u=>(X(u+.1)-X(u-.1))*5
const pulse=(u,a,b,l)=>S(a-l,a,u)*S(b+l,b,u)
const Y=u=>-.024*u+(u<=-25?60:0)-.46*clamp(u,0,104)-.408*clamp(u-210,0,90)-2*S(131,137,u)-3.4*S(316,326,u)-5*S(424,436,u)+.52*pulse(u,4,91,5)*sin(.28*u)+.62*pulse(u,218,292,6)*sin(.25*u)
const W=u=>4.8+.77*sin(u*.143)+.52*cos(u*.235)+3*pulse(u,-96,-82,7)+1.4*pulse(u,-9,97,5)+4*pulse(u,154,199,21)+6*pulse(u,350,435,35)
const layer=group(world)
const landmarks=[]
function place(u,x,y,dist=100){
 const a=group(layer,X(u)+x,Y(u)+y,-u);landmarks.push({a,u,dist});return a
}
const sky=mesh(world,new T.SphereGeometry(290,52,32),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,uniforms:{no:{value:noise},clock:{value:0}},vertexShader:`varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`uniform sampler2D no;uniform float clock;varying vec3 v;
float n(vec2 p){return texture2D(no,p/512.,-3.).x;}
void main(){vec3 d=normalize(v);vec2 uv=d.xz/(abs(d.y)+.08)*1.6+clock*.014;
float f=0.,a=.55;for(int i=0;i<6;i++){f+=a*n(uv);uv=uv*2.15+4.7;a*=.5;}
vec3 col=mix(vec3(1.,.817,.57),vec3(.023,.203,.411),smoothstep(.0,.48,d.y));col=mix(col,vec3(.81,.88,.92),smoothstep(.31,.67,f)*.87);
float r=distance(d,normalize(vec3(-.42,.258,-1.)));col+=vec3(1.,.55,.18)*(.39*exp(-r*4.)+.64*exp(-r*14.)+2.6*(1.-smoothstep(.044,.045,r)));
gl_FragColor=vec4(col,1.);
#include <colorspace_fragment>
}`}))
const pack="__DATA__",images=[],loaded=new T.TextureLoader()
function photo(id,key,flip=true){
 const url='data:image/'+(key==='alpha'?'png':'webp')+';base64,'+pack[id+'_'+key]
 let tx
 images.push(new Promise((resolve,reject)=>{tx=loaded.load(url,resolve,undefined,reject)}))
 if(key==='diff')tx.colorSpace=T.SRGBColorSpace
 tx.flipY=flip;tx.anisotropy=4;tx.wrapS=tx.wrapT=T.RepeatWrapping
 return tx
}
function importScan(id,twoSided=false){
 const f=pack[id],buf=Uint8Array.from(atob(pack[id+'_bin']),s=>s.charCodeAt(0)).buffer
 function attr(a){
   let A=f.accessors[a],B=f.bufferViews[A.bufferView],offset=(B.byteOffset||0)+(A.byteOffset||0),n=({VEC2:2,VEC3:3,SCALAR:1})[A.type],K=({5126:Float32Array,5123:Uint16Array,5125:Uint32Array})[A.componentType]
   return new T.BufferAttribute(new K(buf,offset,n*A.count),n)
 }
 let m=new T.MeshStandardMaterial({roughness:.72,map:photo(id,'diff',false),normalMap:photo(id,'nor_gl',false),side:twoSided?T.DoubleSide:T.FrontSide})
 if(twoSided){
  m.alphaMap=photo(id,'alpha',false)
  m.alphaTest=.44;m.alphaToCoverage=true
 }
 
 let meshes=f.meshes.map(obj=>{
  const prim=obj.primitives[0],att=prim.attributes,geo=new T.BufferGeometry()
  geo.setAttribute('position',attr(att.POSITION));geo.setAttribute('normal',attr(att.NORMAL));geo.setAttribute('uv',attr(att.TEXCOORD_0));geo.setIndex(attr(prim.indices));geo.computeBoundingBox();return geo
 })
return {m,meshes}}
