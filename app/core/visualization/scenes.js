import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {beam} from '../science/beam.mjs'
export const names={Femur_R:'Đùi',Patella_R:'Bánh chè',Tibia_R:'Chày',Fibula_R:'Mác'}
export const presets={'Trước':[0,0,1],'Sau':[0,0,-1],'Ngoài':[-1,0,0],'Trong':[1,0,0],'Từ trên':[0,1,.00001],'Chếch':[-.6,.35,1]}
export async function knee(){
 const data=Uint8Array.from(atob(MODEL),c=>c.charCodeAt(0))
 if(globalThis.crypto?.subtle){
 const sha=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',data)),n=>n.toString(16).padStart(2,'0')).join('')
 if(sha!==HASH)throw Error('GLB checksum')
 }
 const g=(await new GLTFLoader().parseAsync(data.buffer,'')).scene
 g.scale.setScalar(1000)
 for(let key in names){const b=g.getObjectByName(key);if(!b?.isMesh)throw Error('GLB node')
 b.material=new T.MeshStandardMaterial({color:0xeadcc5,roughness:.78,side:T.DoubleSide})}
 return g
}
function block(g,x,y,z,w,h,d,color){
 const m=new T.Mesh(new T.BoxGeometry(w,h,d,80,1,1),new T.MeshStandardMaterial({color,roughness:.6}))
 m.position.set(x,y,z);g.add(m);return m
}
export function split(){
 const g=new T.Group()
 block(g,22,-20,0,56,40,42,0xe9dcc2)
 block(g,-19,-25,0,24,30,42,0xe9b46d)
 block(g,-47,-20,0,18,40,42,0x69c8c6)
 for(const [x,y] of [[-19,0],[-47,9]])g.add(new T.ArrowHelper(new T.Vector3(x===-19?0:-1,x===-19?-1:0,0),new T.Vector3(x,y+17,0),20,0xffffff,5,4))
 return g
}
export function bar({rot=false,F=30}){
 const g=new T.Group(),b=rot?4:12,t=rot?12:4,r=beam({b,t,F})
 let p=block(g,0,0,0,180,t,b,0x65cfcd).geometry
 const v=p.attributes.position
 for(let i=0;i<v.count;i++){const u=.5-Math.abs(v.getX(i))/180;v.setY(i,v.getY(i)-r.delta*25*u*(3-4*u*u))}
 p.computeVertexNormals()
 for(let x of [-90,90]){let s=new T.Mesh(new T.ConeGeometry(7,10,4),new T.MeshStandardMaterial({color:0xd4dfea}));s.position.set(x,-5-t/2,0);g.add(s)}
 g.add(new T.ArrowHelper(new T.Vector3(0,-1,0),new T.Vector3(0,38,0),36+r.delta*25-t/2,0xc9adff,7,5))
 return g
}
export const registry={knee,split,bar}
