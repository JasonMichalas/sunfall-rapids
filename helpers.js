import * as T from 'three'
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
const {sin,cos,sqrt,PI,pow,abs,atan2,exp,floor,min,max,hypot}=Math,tau=2*PI,V=(...a)=>new T.Vector3(...a),color=x=>new T.Color(x),clamp=(x,l=0,h=1)=>max(l,min(h,x)),mix=(a,b,t)=>a+(b-a)*t,S=(a,b,x)=>{x=clamp((x-a)/(b-a));return x*x*(3-2*x)},ease=(a,b,t)=>mix(a,b,1-exp(-t))
let seed=9854
const rnd=(a=0,b=1)=>a+(b-a)*((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296),pick=a=>a[floor(rnd(0,a.length))],signs=[-1,1]
const group=(p,x=0,y=0,z=0)=>{let g=new T.Group();p.add(g);g.position.set(x,y,z);return g}
const materials=new Map()
function mat(c){if(c.isMaterial)return c
 if(!materials.has(c))materials.set(c,new T.MeshStandardMaterial({color:c,roughness:.65}))
 return materials.get(c)}
const boxGeo=new T.BoxGeometry(),roundGeo=new RoundedBoxGeometry(1,1,1,2,.14),ballGeo=new T.SphereGeometry(1,24,16),rodGeo=new T.CylinderGeometry(1,1,1,12)
function mesh(p,geo,c,x=0,y=0,z=0){let m=new T.Mesh(geo,mat(c));p.add(m);m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;return m}
function shape(p,g,c,x,y,z,w,h,d){let m=mesh(p,g,c,x,y,z);m.scale.set(w,h,d);return m}
const box=(p,c,...a)=>shape(p,boxGeo,c,...a),round=(p,c,...a)=>shape(p,roundGeo,c,...a),oval=(p,c,...a)=>shape(p,ballGeo,c,...a)
const up=V(0,1,0)
function rod(p,c,a,b,r,r2=r){let d=b.clone().sub(a),m=mesh(p,r===r2?rodGeo:new T.CylinderGeometry(r2/r,1,1,16),c);m.position.lerpVectors(a,b,.5);m.scale.set(r,d.length(),r);m.quaternion.setFromUnitVectors(up,d.normalize());return m}
function ring(p,c,x,y,z,r,w,ax=0,ay=0){let m=mesh(p,new T.TorusGeometry(r,w,9,56),c,x,y,z);m.rotation.set(ax,ay,0);return m}
function tube(p,c,points,r,n=24){return mesh(p,new T.TubeGeometry(new T.CatmullRomCurve3(points.map(a=>V(...a))),n,r,8),c)}
function texture(w,h,fn,srgb=true){let a=document.createElement('canvas');a.width=w;a.height=h;fn(a.getContext('2d'),w,h);let t=new T.CanvasTexture(a);t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;if(srgb)t.colorSpace=T.SRGBColorSpace;return t}
const noise=texture(512,512,(c,w,h)=>{let im=c.createImageData(w,h);for(let i=0;i<im.data.length;i+=4){im.data[i]=rnd(0,256);im.data[i+1]=rnd(0,256);im.data[i+2]=rnd(0,256);im.data[i+3]=255}c.putImageData(im,0,0)},false)
const gold=0xf9b84e,ink=0x172638,ivory=0xffecd0,brick=0xb34b30,teal=0x126369,steel=0x536675
