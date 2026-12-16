import * as T from 'three'
import {SVGLoader} from 'three/addons/loaders/SVGLoader.js'
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js'
import svg from './site/crest.svg'
import portraitUrl from './site/messi.webp'
const root=document.querySelector('#hero'),mount=document.querySelector('#emblem'),reduce=matchMedia('(prefers-reduced-motion: reduce)').matches
const canvas=document.createElement('canvas')
const context=canvas.getContext('webgl2',{alpha:true,antialias:true})
if(context)startHero()
else {
  root.querySelector('.controls').hidden=true
  mount.removeAttribute('tabindex')
  mount.setAttribute('aria-label','FC Barcelona crest')
}
function startHero(){
let r=new T.WebGLRenderer({canvas,context,alpha:true,antialias:true}),s=new T.Scene(),cam=new T.PerspectiveCamera(36,1,.1,100),pivot=new T.Group(),badge=new T.Group()
const compact=matchMedia('(max-width:760px)')
const mobile=matchMedia('(pointer:coarse)').matches
// Keep high-density phones from spending the frame budget on extra pixels.
r.setPixelRatio(Math.min(devicePixelRatio,mobile?1.25:1.5));cam.position.z=8.6;s.add(pivot);pivot.add(badge)
const generator=new T.PMREMGenerator(r), room=new RoomEnvironment()
s.environment=generator.fromScene(room,0,.1,100,{size:64}).texture
room.dispose();generator.dispose()
s.environmentIntensity=1.12
const key=new T.DirectionalLight(0xffedd0,2.1),rim=new T.DirectionalLight(0xffb756,3),blue=new T.DirectionalLight(0x669aff,2)
key.position.set(-3,5,6);rim.position.set(5,2,-2);blue.position.set(-5,-2,1);s.add(key,rim,blue)
const gold=new T.MeshStandardMaterial({color:0xffb72b,metalness:.84,roughness:.19})
let paths=new SVGLoader().parse(svg).paths
paths.forEach((p,i)=>{
 if(p.userData.style.fill==='none'){
 for(let sub of p.subPaths){let g=SVGLoader.pointsToStroke(sub.getPoints(32),SVGLoader.getStrokeStyle(.77,'#111'));if(g){let m=new T.Mesh(g,new T.MeshBasicMaterial({color:0x10101c,side:T.DoubleSide}));m.position.z=13+i*.19;badge.add(m)}}return}
 let color=p.color.clone(),hex=color.getHexString(),yellow=color.r>.45&&color.g>.14&&color.b<.12
 let face=yellow?gold:new T.MeshStandardMaterial({color:hex==='000000'?0x10101c:color,metalness:.32,roughness:.29})
 let shapes=SVGLoader.createShapes(p)
 if(!shapes.length)return
 let g=new T.ExtrudeGeometry(shapes,{depth:i?1.25:11,bevelEnabled:true,bevelThickness:i?.15:.95,bevelSize:i?.09:1.25,bevelSegments:mobile?1:2,curveSegments:mobile?8:12})
 let m=new T.Mesh(g,i?face:[face,gold]);m.position.z=i?11+i*.19:0;badge.add(m)
})
let bounds=new T.Box3().setFromObject(badge),mid=bounds.getCenter(new T.Vector3()),scale=4.25/bounds.getSize(new T.Vector3()).y
badge.scale.set(scale,-scale,scale);badge.position.copy(mid).multiply(badge.scale).negate()
mount.append(r.domElement);mount.classList.add('ready')
let reverse=badge.clone();reverse.rotation.y=Math.PI;reverse.position.x*=-1;reverse.position.z=-badge.position.z-11*scale;pivot.add(reverse)
const portraitMaterial = new T.MeshBasicMaterial({transparent:true,depthWrite:false})
const portrait = new T.Mesh(new T.PlaneGeometry(1,1),portraitMaterial)
portrait.visible=false
s.add(portrait)
new T.TextureLoader().load(portraitUrl,texture=>{
  texture.colorSpace=T.SRGBColorSpace
  portraitMaterial.onBeforeCompile=shader=>{
    shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\n diffuseColor.a *= smoothstep(0.0,0.21,vMapUv.y);')
  }
  portraitMaterial.map=texture
  portraitMaterial.needsUpdate=true
  portrait.visible=true
  root.classList.add('portrait-ready')
  requestDraw()
})
const pointer = new T.Vector2(), eased = new T.Vector2()
let visible=false, frame=0, last=0, spin=0, dragStart=null, focus=false, inspection=0
let elapsed=0, drift=reduce?0:1
const lightLayer=document.querySelector('#hero-light')
let dragging=false
pivot.rotation.y=reduce?-.32:-1.18
function resize() {
  const width=mount.clientWidth,height=mount.clientHeight
  cam.aspect=width/height
  cam.updateProjectionMatrix()
  r.setSize(width,height,false)
  requestDraw()
}
function paint(now) {
  frame=0
  if(!visible||document.hidden)return
  const dt=T.MathUtils.clamp((now-last)/1000,0,.08)
  last=now
  const ease=reduce?1:1-Math.exp(-6*dt)
  eased.lerp(pointer,mobile&&!reduce?1-Math.exp(-10*dt):ease)
  inspection=T.MathUtils.lerp(inspection,Number(focus),ease)
  const depth=1-inspection
  const small=compact.matches
  const viewHeight=2*cam.position.z*Math.tan(T.MathUtils.degToRad(cam.fov/2))
  const width=viewHeight*cam.aspect
  const sway=reduce?0:eased.x, rise=reduce?0:eased.y
  // Keep the layers slightly out of phase. Fade out the float during manual rotation.
  elapsed+=dt
  drift=T.MathUtils.lerp(drift,Number(!reduce&&!focus&&!dragging),ease)
  const arc=Math.sin(elapsed*.87)*drift
  const lift=Math.sin(elapsed*1.19)*drift
  const float=Math.sin(elapsed*1.04+.9)*drift
  // Use the visible width at each layer's depth, so perspective doesn't
  // pull the two silhouettes together on narrow screens.
  const back=1+.35*depth/cam.position.z
  const front=1-(.64+.07*lift)/cam.position.z
  const travel=Math.min(width,viewHeight*1.45)
  // Ease the inward travel near the sleeve, keeping full outward parallax.
  const dx=travel*(.019*sway+.004*sway*sway+.005*arc)
  const dy=travel*.025*rise*(1+.32*Math.min(0,sway))
  pivot.position.set((-width*.277-dx)*back*depth,
    (viewHeight*.115+travel*.012*lift+dy)*back*depth,-.35*depth)
  const targetAngle=spin-.32*depth+sway*.56+.18*arc
  pivot.rotation.y=T.MathUtils.lerp(pivot.rotation.y,targetAngle,reduce?1:1-Math.exp(-10*dt))
  pivot.rotation.x=-.055+rise*.28+.065*lift
  pivot.rotation.z=-.085*depth+.035*arc
  // Fit the badge to the available half of the scene, or the full inspection view.
  const scale=Math.min(viewHeight*.61,width*.35)*back/4.25
  pivot.scale.setScalar(T.MathUtils.lerp(scale,Math.min(.95,cam.aspect*1.08),inspection))
  const height=Math.min(viewHeight*(small?.94:.90),width*.595)*front
  portrait.scale.set(height*1006/886,height,1)
  portrait.position.set((width*.191+dx)*front,
    (-viewHeight*.045+travel*.011*float-dy)*front,.64+.07*lift)
  portrait.rotation.set(-rise*.035,-sway*.075,.012*float-.021*sway)
  lightLayer.style.translate=(sway*18+arc*5)+'% '+(rise*14+lift*4)+'%'
  portraitMaterial.opacity=depth
  key.position.x=-2+sway*4+arc*1.7
  r.render(s,cam)
  // Only the visible hero needs continuous frames. Inspection rests once settled.
  if(!reduce && (!focus || drift>.001 || eased.distanceToSquared(pointer)>1e-6 ||
    Math.abs(inspection-Number(focus))>.0005 || Math.abs(pivot.rotation.y-targetAngle)>.0005))requestDraw()
}
function requestDraw(){if(visible&&!document.hidden&&!frame)frame=requestAnimationFrame(paint)}
document.addEventListener('visibilitychange',requestDraw)
canvas.addEventListener('webglcontextrestored',requestDraw)
new ResizeObserver(resize).observe(mount)
new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;last=performance.now();requestDraw()}).observe(mount)
function aim(event){
  if(!event.isPrimary)return
  const bounds=(event.pointerType==='touch'?mount:root).getBoundingClientRect()
  pointer.set(T.MathUtils.clamp((event.clientX-bounds.left)/bounds.width*2-1,-1,1),
              T.MathUtils.clamp((event.clientY-bounds.top)/bounds.height*2-1,-1,1))
  if(dragStart!==null){
    const dx=event.clientX-dragStart
    if(!dragging && Math.abs(dx)>7)dragging=true
    if(dragging){spin+=dx*.012;dragStart=event.clientX}
  }
  requestDraw()
}
root.addEventListener('pointermove',aim,{passive:true})
mount.onpointerdown=event=>{
  if(!event.isPrimary)return
  mount.setPointerCapture(event.pointerId)
  dragStart=event.clientX
  dragging=event.pointerType!=='touch'
  aim(event)
}
mount.onlostpointercapture=()=>{dragging=false;dragStart=null;pointer.set(0,0);requestDraw()}
root.onpointerleave=()=>{pointer.set(0,0);requestDraw()}
mount.onkeydown=event=>{if(['ArrowLeft','ArrowRight'].includes(event.key)){event.preventDefault();spin+=event.key==='ArrowLeft'?-.4:.4;requestDraw()}}
document.querySelector('#inspect').onclick=event=>{
  focus=!focus
  root.classList.toggle('inspect',focus)
  event.currentTarget.textContent=focus?'×　Back to Messi':'⟳　Explore crest'
  event.currentTarget.setAttribute('aria-pressed',focus)
  spin=0;pointer.set(0,0);requestDraw()
}
document.querySelector('#turn').onclick=()=>{spin+=reduce?Math.PI/2:Math.PI*2;requestDraw()}
}
