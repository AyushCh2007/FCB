import {trophyGeometry} from './trophy-geometry.js'
export const awards = []
import * as T from 'three'
import honours from './site/honours.json'
import photo0 from './site/trophies/00.webp'
import photo1 from './site/trophies/01.webp'
import photo2 from './site/trophies/02.webp'
import photo3 from './site/trophies/03.webp'
import photo4 from './site/trophies/04.webp'
import photo5 from './site/trophies/05.webp'
import photo6 from './site/trophies/06.webp'
import photo7 from './site/trophies/07.webp'
import photo8 from './site/trophies/08.webp'
import photo9 from './site/trophies/09.webp'
import photo10 from './site/trophies/10.webp'
import photo11 from './site/trophies/11.webp'
import photo12 from './site/trophies/12.webp'
import photo13 from './site/trophies/13.webp'
import photo14 from './site/trophies/14.webp'
import photo15 from './site/trophies/15.webp'
import photo16 from './site/trophies/16.webp'
import photo17 from './site/trophies/17.webp'
const photos=[photo0,photo1,photo2,photo3,photo4,photo5,photo6,photo7,photo8,photo9,photo10,photo11,photo12,photo13,photo14,photo15,photo16,photo17]
export {honours}
export const spacing=5.4
export function buildGallery(scene,render){
  scene.background=new T.Color(0x14131a)
  scene.fog=new T.FogExp2(0x14131a,.032)
  const cube=new T.BoxGeometry()
  const finish=(color,metalness=0,roughness=.48)=>new T.MeshStandardMaterial({color,metalness,roughness})
  const oak=finish(0x39271f,.18),bronze=finish(0xb48a50,.82,.24),stone=finish(0x262832,.2)
  const luminous=new T.MeshBasicMaterial({color:0xffdda2})
  const glass=new T.MeshPhysicalMaterial({color:0xabcbd9,metalness:.28,roughness:.1,transparent:true,opacity:.055,depthWrite:false})
  // Repeatable wood grain and stone across the length of the gallery.
  function surface(kind) {
    const canvas=document.createElement('canvas')
    canvas.width=512;canvas.height=256
    const ctx=canvas.getContext('2d'), pixels=ctx.createImageData(512,256)
    let seed=1741
    for(let y=0;y<256;y++)for(let x=0;x<512;x++){
      seed=(Math.imul(seed,1664525)+1013904223)>>>0
      const grain=seed/4294967296, wave=Math.sin(y*.56+Math.sin(x*.017)*1.2)
      const value=kind==='wood'?112+wave*18+grain*21:145+grain*25+Math.sin((x+y)*.06)*5
      const offset=(y*512+x)*4
      pixels.data.set([value,value,value,255],offset)
    }
    ctx.putImageData(pixels,0,0)
    const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace
    map.wrapS=map.wrapT=T.RepeatWrapping
    return map
  }
  oak.map=surface('wood');stone.map=surface('stone')
  const lamp=document.createElement('canvas');lamp.width=lamp.height=256
  const brush=lamp.getContext('2d'),glow=brush.createRadialGradient(128,38,5,128,95,165)
  glow.addColorStop(0,'rgba(255,223,172,.36)');glow.addColorStop(.55,'rgba(220,180,115,.09)');glow.addColorStop(1,'rgba(0,0,0,0)')
  brush.fillStyle=glow;brush.fillRect(0,0,256,256)
  const lightWash=new T.MeshBasicMaterial({map:new T.CanvasTexture(lamp),transparent:true,depthWrite:false})
  function panel(x,y,z,w,h,d,material){
    const mesh=new T.Mesh(cube,material)
    mesh.position.set(x,y,z);mesh.scale.set(w,h,d);scene.add(mesh)
  }
  const length=honours.length*spacing+12,center=(honours.length-1)*spacing/2
  panel(center,-.14,2,length,.28,18,stone)
  panel(center,5.15,2,length,.24,18,oak)
  panel(center,2.5,-1.7,length,5.2,.22,oak)
  panel(center,.05,-.3,length,.08,.16,luminous)
  for(let x=-5;x<length;x+=2.7)panel(x,.006,2,.016,.01,17,bronze)
  for(let z=-2;z<11;z+=2.7)panel(center,.006,z,length,.01,.016,bronze)
  panel(center,2.5,11,length,5.2,.22,oak)
  for(const end of [-4.9,length-10.9]) panel(end,2.5,4.6,.22,5.2,12.9,oak)
  for(let bay=0;bay<honours.length;bay++){
    const x=bay*spacing
    panel(x,4.95,4.6,3.1,.055,.22,luminous)
    panel(x,2.5,10.82,spacing-.12,4.65,.1,stone)
    panel(x,1.2,10.72,spacing-.2,.028,.035,bronze)
  }
  const backdrop=finish(0x101b24,.15,.62)
  honours.forEach((item,index)=>{
    const x=index*spacing
    panel(x,2.45,-1.48,4.98,4.7,.22,backdrop)
    const wash=new T.Mesh(new T.PlaneGeometry(4.75,3.6),lightWash)
    wash.position.set(x,2.91,-1.35);scene.add(wash)
    for(const side of [-1,1]){
      panel(x+2.5*side,2.48,-.3,.09,4.92,2.3,bronze)
      panel(x+2.4*side,2.55,-1.29,.024,3.75,.035,luminous)
      panel(x+2.44*side,2.55,-.15,.025,3.72,2,glass)
    }
    panel(x,.53,-.25,5.08,1.04,2.45,oak)
    panel(x,1.08,-.25,5.1,.09,2.48,bronze)
    panel(x,4.68,-.3,5.05,.18,2.38,oak)
    panel(x,4.54,-.1,3.85,.045,.19,luminous)
    panel(x,2.86,.99,4.86,3.48,.016,glass)
    panel(x,1.2,-.15,2.18,.2,1.5,stone)
    const label=document.createElement('canvas');label.width=960;label.height=128
    const ctx=label.getContext('2d')
    ctx.fillStyle='#44392c';ctx.fillRect(0,0,960,128)
    ctx.strokeStyle='#bfa27c';ctx.strokeRect(6,6,948,116)
    ctx.textAlign='center';ctx.fillStyle='#fff0d6';ctx.font='36px Georgia'
    ctx.fillText(item.name,480,57,890);ctx.font='20px Arial';ctx.fillText(item.wins+(item.wins===1?'   TITLE':'   TITLES'),480,98)
    const map=new T.CanvasTexture(label);map.colorSpace=T.SRGBColorSpace
    const plaque=new T.Mesh(new T.PlaneGeometry(3.32,.45),new T.MeshBasicMaterial({map}))
    plaque.position.set(x,.64,.986);scene.add(plaque)
    const image=new Image()
    image.onload=()=>{
      const canvas=document.createElement('canvas')
      canvas.height=112;canvas.width=Math.max(12,Math.round(112*image.width/image.height))
      const context=canvas.getContext('2d');context.drawImage(image,0,0,canvas.width,canvas.height)
      const {data}=context.getImageData(0,0,canvas.width,canvas.height)
      const geometry=trophyGeometry(data,canvas.width,canvas.height)
      const texture=new T.Texture(image);texture.colorSpace=T.SRGBColorSpace;texture.needsUpdate=true
      const material=new T.MeshStandardMaterial({map:texture,alphaTest:.19,metalness:.26,roughness:.32,side:T.DoubleSide})
      const award=new T.Mesh(geometry,material);award.userData.exhibit=index; awards[index]=award;award.position.set(x,1.31,-.22);scene.add(award);render()
    }
    image.src=photos[index]
  })
}
