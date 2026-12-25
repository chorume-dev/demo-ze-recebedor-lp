import * as T from './vendor/three.module.js'
import {RoundedBoxGeometry} from './vendor/box.js'
export async function phone(container,images){
 const renderer=new T.WebGLRenderer({antialias:true,alpha:true})
 renderer.setPixelRatio(Math.min(devicePixelRatio,2))
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(32,1,.1,50)
 camera.position.z=9.6
 const body=new T.Mesh(new RoundedBoxGeometry(2.14,4.48,.27,6,.132),new T.MeshStandardMaterial({color:0x383838,metalness:.45,roughness:.28}))
 scene.add(body,new T.HemisphereLight(0xffffff,0xffcc44,1.8))
 for(const x of [-4,4]){
 const light=new T.DirectionalLight(0xffffff,4)
 light.position.set(x,2,1)
 scene.add(light)
 }
 const maps=await Promise.all(images.map(async img=>{
 const map=await new T.TextureLoader().loadAsync(img.src)
 map.colorSpace=T.SRGBColorSpace
 return map
 }))
 const shape=new T.Shape()
 const w=1,h=2.164,r=.19
 shape.moveTo(-w+r,-h)
 shape.lineTo(w-r,-h).quadraticCurveTo(w,-h,w,-h+r)
 shape.lineTo(w,h-r).quadraticCurveTo(w,h,w-r,h)
 shape.lineTo(-w+r,h).quadraticCurveTo(-w,h,-w,h-r)
 shape.lineTo(-w,-h+r).quadraticCurveTo(-w,-h,-w+r,-h)
 const geo=new T.ShapeGeometry(shape),{position,uv}=geo.attributes
 for(let i=0;i<position.count;i++)uv.setXY(i,(position.getX(i)+w)/(2*w),(position.getY(i)+h)/(2*h))
 const screen=new T.Mesh(geo,new T.MeshBasicMaterial({map:maps[0]}))
 screen.position.z=.138
 body.add(screen)
 container.querySelector('img').hidden=true
 container.append(renderer.domElement)
 let width,height
 return (i,t)=>{
 if(width!==container.clientWidth||height!==container.clientHeight){
 width=container.clientWidth;height=container.clientHeight
 camera.aspect=width/height
 camera.updateProjectionMatrix()
 renderer.setSize(width,height,false)
 }
 screen.material.map=maps[i]
 body.rotation.y=Math.max(-.55,Math.min(.55,(t-(innerWidth<=850?.5:0))*1.45))
 body.rotation.z=-body.rotation.y*.13
 renderer.render(scene,camera)
 }
}
