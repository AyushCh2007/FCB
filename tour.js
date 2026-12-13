import {createMatchday} from './matchday.js'
import {matchAudio,crowdPosition} from './crowd-audio.js'
import {addStadiumDetails,batchArchitecture} from './stadium-walk.js'
import {moveOnStadiumFloor,locationName,stadiumStops} from './lib/stadium-floor.mjs'
import {buildGallery,honours,spacing,awards} from './gallery.js'
import * as T from 'three'
import {OrbitControls} from 'three/addons/controls/OrbitControls.js'
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js'
const host=document.querySelector('#view'),info=document.querySelector('#info'),options=document.querySelector('#views'),motion=!matchMedia('(prefers-reduced-motion: reduce)').matches
let renderer,camera,controls,scene,room=false,visible=false,flight,frame,created=false
let matchScene, matchSeats, matchEnabled=false, crowdFrame=0, lastCrowdFrame=0
const scenes=[],cube=new T.BoxGeometry(),materials=new Map()
function mat(color,metal=false){let k=color+':'+metal;if(!materials.has(k))materials.set(k,new T.MeshStandardMaterial({color,metalness:metal?.89:.12,roughness:metal?.21:.65,side:T.DoubleSide}));return materials.get(k)}
function mesh(g,m,x=0,y=0,z=0){let o=new T.Mesh(g,m);o.position.set(x,y,z);scene.add(o);return o}
function box(x,y,z,w,h,d,c){let o=mesh(cube,mat(c),x,y,z);o.scale.set(w,h,d);return o}
function tube(points,r,m){return mesh(new T.TubeGeometry(new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p))),40,r,8,false),m)}
function stadium(){
box(0,-.6,0,125,1,85,0x184938)
for(let i=0;i<14;i++)box(-48.75+i*7.5,0,0,7.5,.1,68,i%2?0x348553:0x409559)
const line=(x,z,w,d)=>box(x,.08,z,w,.07,d,0xffffff)
for(let z of [-34,34])line(0,z,105,.21)
line(0,0,.2,68)
mesh(new T.RingGeometry(9,9.22,64),mat(0xffffff),0,.13,0).rotation.x=-Math.PI/2
for(let s of [-1,1]){line(s*52.5,0,.2,68);for(let [d,w] of [[16.5,40.3],[5.5,18.3]]){line(s*(52.5-d),0,.2,w);for(let t of [-1,1])line(s*(52.5-d/2),t*w/2,d,.2)}
for(let z of [-3.66,3.66])box(s*52.5,1.25,z,.16,2.5,.16,0xffffff)
box(s*52.5,2.5,0,.18,.18,7.5,0xffffff)
for(let j=0;j<=24;j++)box(s*54,1.2,j*.305-3.66,.04,2.4,.04,0xdddddd)}
// One section per aisle lets Three cull seats and fans behind the camera.
const seatMaterial=new T.MeshStandardMaterial({roughness:.75})
const sections=Array.from({length:20},()=>{
  const batch=new T.InstancedMesh(cube,seatMaterial,38*42)
  batch.count=0
  return batch
})
const o=new T.Object3D(),seatColor=new T.Color()
function point(a,r,h){let c=Math.cos(a),s=Math.sin(a);return [Math.sign(c)*Math.abs(c)**.65*(64+r),h,Math.sign(s)*Math.abs(s)**.65*(44+r)]}
for(let j=0;j<42;j++){let tier=Math.floor(j/14),r=j*.85+tier*3,h=1+j*.59+tier*3,verts=[]
for(let i=0;i<=760;i++){let a=i*Math.PI/380,p=point(a,r,h);verts.push(...p,...point(a,r+1,h+.7));if(i%38<3||r>=36||Math.abs(p[0])<3.5&&(p[2]<0||h<4.1))continue;o.position.set(...p);o.rotation.y=Math.atan2(p[0],p[2]);o.scale.set(.53,.63,.47);o.updateMatrix();const seats=sections[Math.floor(i/38)]
  seats.setMatrixAt(seats.count,o.matrix)
  seats.setColorAt(seats.count++,seatColor.setHex(i%152<76?0x153eac:0xa51646).multiplyScalar(.55+Math.random()))}
let g=new T.BufferGeometry(),idx=[];for(let i=0;i<1520;i+=2){const offset=3*i, x=(verts[offset]+verts[offset+6])/2,z=verts[offset+2];if(Math.abs(x)<3.8&&(z<0||h<4.1)||r>=36)continue;idx.push(i,i+1,i+2,i+1,i+3,i+2);}g.setAttribute('position',new T.Float32BufferAttribute(verts,3));g.setIndex(idx);g.computeVertexNormals();mesh(g,mat(0x24263e))
if(j%14===13)tube(Array.from({length:129},(_,i)=>point(i*Math.PI/64,r+1,h+1)),.6,mat(0xc6ced9))}
for(let i=0;i<180;i++){
let a=i*Math.PI/90,b=(i+1)*Math.PI/90,[x,,z]=point(a,42,0),[u,,v]=point(b,42,0),w=Math.hypot(u-x,v-z),angle=-Math.atan2(v-z,u-x)
for(let j=0;j<3;j++){let wall=box((x+u)/2,5+j*11,(z+v)/2,w+.25,11,1,j===1?0x751636:0x143275);wall.rotation.y=angle;box((x+u)/2,10+j*11,(z+v)/2,w+.3,.65,1.5,0xc9d6ef).rotation.y=angle}
box(x,16,z,.48,33,1.8,0x8794ac).rotation.y=angle}
scene.add(...sections);matchSeats=sections
const floodlight=new T.MeshBasicMaterial({color:0xfffddd})
for(let i=0;i<48;i++){let a=i*Math.PI/24,[x,y,z]=point(a,41,37);box(x,34,z,.4,7,.4,0x677894);let light=mesh(cube,floodlight,x,y,z);light.scale.set(6,.9,.5);light.rotation.y=Math.atan2(x,z)}
for(let s of [-1,1]){box(30,21,s*66,32,5,1,0x071638);sign('MÉS QUE UN CLUB',30,21,s*65.4,30,4.5,s>0?Math.PI:0)}
addStadiumDetails(scene,box,mesh,mat,render);batchArchitecture(scene)
}
function sign(t,x,y,z,w,h,a=0){let c=document.createElement('canvas');c.width=1024;c.height=160;let b=c.getContext('2d');b.fillStyle='#ffce32';b.font='bold 94px Arial';b.textAlign='center';b.fillText(t,512,115,980);let map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map,transparent:true}),x,y,z).rotation.y=a}
function museum(){buildGallery(scene,()=>{if(room)render()})}
function init(){
  const canvas=document.createElement('canvas')
  const context=canvas.getContext('webgl2',{antialias:true,alpha:true})
  if(!context)return false
  renderer=new T.WebGLRenderer({canvas,context,antialias:true,alpha:true})
  host.append(canvas)
  camera=new T.PerspectiveCamera(48,1,.05,1200)
  controls=new OrbitControls(camera,canvas)
  controls.enablePan=false
  controls.maxPolarAngle=1.55
  controls.addEventListener('start',()=>flight=null)
  controls.addEventListener('change',render)
  canvas.addEventListener('webglcontextrestored',render)
  const generator=new T.PMREMGenerator(renderer), studio=new RoomEnvironment()
  environment=generator.fromScene(studio,0,.1,100,{size:64}).texture
  studio.dispose();generator.dispose()
  new ResizeObserver(sizeView).observe(canvas)
  created=true
  return true
}
let environment,drawFrame=0,unavailable=false
function sizeView(){
  const width=renderer.domElement.clientWidth,height=renderer.domElement.clientHeight
  if(!width||!height)return
  camera.aspect=width/height
  camera.updateProjectionMatrix()
  // Bound fragment work on high-density displays without stretching the canvas.
  renderer.setDrawingBufferSize(width,height,Math.min(devicePixelRatio,1.65,Math.sqrt(1450000/(width*height))))
  render()
}
function ensureScene(isGallery){
  const index=Number(isGallery)
  if(scenes[index])return scenes[index]
  scene=new T.Scene()
  scene.environment=environment
  scene.environmentIntensity=.65
  scene.add(new T.HemisphereLight(0xffffff,0x566688,1.4))
  const sun=new T.DirectionalLight(0xffedd8,2)
  sun.position.set(6,15,4);scene.add(sun)
  if(isGallery)museum()
  else stadium()
  scenes[index]=scene
  return scene
}
let pendingInspection
function render(){
  // Camera updates, input, texture loads and the crowd can all invalidate one frame.
  if(!drawFrame && visible && !document.hidden)drawFrame=requestAnimationFrame(draw)
}
function draw(){
  drawFrame=0
  if(!scene || !visible || document.hidden)return
  if(pendingInspection && awards[pendingInspection.index]){
    const saved=pendingInspection
    pendingInspection=null
    inspect(saved.index)
    if(saved.camera){
      camera.position.fromArray(saved.camera)
      controls.target.fromArray(saved.target)
      specimen.rotation.y=saved.angle
      controls.update()
    }
  }
  crowdPosition(camera.position.z,!room)
  renderer.render(inspecting ? closeScene : scene,camera)
}
function animateCrowd(now){
  crowdFrame=0
  if(!matchEnabled||!matchScene||room||!visible||document.hidden||!motion)return
  if(now-lastCrowdFrame>80){matchScene.animate(now/1000);render();lastCrowdFrame=now}
  crowdFrame=requestAnimationFrame(animateCrowd)
}
function refreshCrowd(){cancelAnimationFrame(crowdFrame);crowdFrame=0;animateCrowd(performance.now())}
document.addEventListener('visibilitychange',()=>{stopWalking();refreshCrowd();render()})
document.querySelector('#matchToggle').onclick=()=>{
  if(!created)openRoom(false)
  if(!created)return
  matchEnabled=!matchEnabled
  if(!matchScene)matchScene=createMatchday(scenes[0],matchSeats)
  matchScene.enable(matchEnabled)
  document.querySelector('#matchToggle').setAttribute('aria-pressed',String(matchEnabled))
  document.querySelector('#matchSound').hidden=!matchEnabled
  if(matchEnabled)go(0,true)
  matchAudio(matchEnabled,true);refreshCrowd();render()
}

let stadiumWalking=false
let exhibit=0
function selectExhibit(i){
  exhibit=i
  const item=honours[i]
  select.value=String(i)
  info.textContent=item.name+' · '+item.wins+(item.wins===1?' title':' titles')
  document.querySelector('#seasons').textContent=item.seasons
  document.querySelector('#backAward').disabled=i===0
  document.querySelector('#nextAward').disabled=i===honours.length-1
}
function go(i,instant=false){
  pendingInspection=null
  if(unavailable){if(room)selectExhibit(i);return}
  leaveInspection(false)
  stopWalking()
  if(room)selectExhibit(i)
  else{
    stadiumWalking=i<stadiumStops.length
    host.classList.toggle('stadium-walk',stadiumWalking)
    controls.enabled=!stadiumWalking
    document.querySelector('#tourHelp').textContent=stadiumWalking?'Walk straight across the halfway line to reach the stand stairs. Use WASD or the on-screen arrows to move. Drag to look around.':'Drag to orbit · Pinch to zoom'
    camera.fov=stadiumWalking?70:48
    camera.updateProjectionMatrix()
    info.textContent=stadiumStops[i]?.name || 'Stadium overview'
    ;[...options.children].forEach((b,j)=>b.classList.toggle('active',i===j))
  }
  const x=i*spacing,wide=host.clientWidth<600
  const p=room?[x+.28,2.52,wide?8.3:5.25]:(stadiumStops[i]?.position || [110,140,wide?310:155])
  const t=room?[x,2.44,-.3]:(stadiumStops[i]?.target || [0,10,0])
  flight={a:camera.position.clone(),b:new T.Vector3(...p),c:controls.target.clone(),d:new T.Vector3(...t),start:performance.now(),duration:instant||!motion||!room?0:850}
  cancelAnimationFrame(frame)
  animate()
}
function animate(){if(!flight)return;let f=flight,u=f.duration?Math.min(1,(performance.now()-f.start)/f.duration):1,v=u*u*(3-2*u);camera.position.lerpVectors(f.a,f.b,v);if(room)camera.position.z+=Math.sin(Math.PI*v)*Math.min(1.8,Math.abs(f.b.x-f.a.x)*.18);controls.target.lerpVectors(f.c,f.d,v);if(!room&&stadiumWalking){camera.lookAt(controls.target)}else{controls.update()}render();if(u<1)frame=requestAnimationFrame(animate);else flight=null}
window.tourStory=i=>{if(i!==1&&i!==2)return window.story(i);document.querySelector('#tour').scrollIntoView();openRoom(i===1)}
function openRoom(r){
  pendingInspection=null
  leaveInspection(false)
  stopWalking()
  room=r
  document.querySelectorAll('#tour>button').forEach((b,i)=>b.classList.toggle('active',i===+r))
  if(!created && (unavailable||!init())){
    unavailable=true
    const notes=document.createElement('button')
    notes.textContent=r?'Trophy room notes ↗':'Camp Nou notes ↗'
    notes.onclick=()=>window.story(r?1:2)
    host.className='no-webgl'
    host.replaceChildren(notes)
    info.textContent='3D needs WebGL 2. You can still browse the club archives.'
    document.querySelector('#matchControls').hidden=true
    document.querySelector('#tourHelp').hidden=true
    archive.hidden=!r
    if(r)selectExhibit(exhibit)
    return
  }
  scene=ensureScene(r)
  if(!r && matchEnabled && !matchScene){matchScene=createMatchday(scene,matchSeats);matchScene.enable(true)}
  document.querySelector('#matchControls').hidden=r
  matchAudio(matchEnabled&&!r)
  stadiumWalking=!r
  host.classList.toggle('stadium-walk',!r)
  host.classList.toggle('walking',r)
  archive.hidden=!r
  document.querySelector('#tourHelp').textContent=r?'WASD or arrows to walk · Drag to look · Tap a trophy to inspect':'Drag to orbit · Pinch to zoom'
  controls.enabled=false
  controls.minDistance=r?2:4
  controls.maxDistance=r?23:450
  camera.fov=48
  sizeView()
  options.replaceChildren()
  if(!r)[...stadiumStops.map(stop=>stop.name),'Stadium overview'].forEach((t,i)=>{
    const b=document.createElement('button')
    b.textContent=t
    b.onclick=()=>{go(i);host.focus({preventScroll:true})}
    options.append(b)
  })
  if(r&&motion){
    camera.position.set(exhibit*spacing-3.3,2.4,host.clientWidth<600?11:7.6)
    controls.target.set(exhibit*spacing-.9,2.52,-.4)
  }
  go(r?exhibit:0,!r)
  refreshCrowd()
}
document.querySelectorAll('#tour>button').forEach((b,i)=>b.onclick=()=>{pendingInspection=null;openRoom(!!i);if(created)host.focus({preventScroll:true})})
let warmup
new IntersectionObserver(([entry])=>{
  visible=entry.isIntersecting
  clearTimeout(warmup)
  if(camera)crowdPosition(camera.position.z,visible&&!room)
  refreshCrowd()
  if(!visible){stopWalking();return}
  // Don't build a stadium while the visitor scrolls past it to the squad.
  if(!created&&!unavailable)warmup=setTimeout(()=>{
    if(visible&&!created&&!unavailable)restoreOrOpenTour()
  },180)
  render()
}).observe(host)

const archive=document.querySelector('#archive')
const select=archive.querySelector('select')
honours.forEach((award,i)=>select.add(new Option(award.name+' ('+award.wins+')',i)))
select.onchange=()=>go(Number(select.value))
function step(amount){if(room)go(Math.max(0,Math.min(honours.length-1,exhibit+amount)))}
archive.querySelector('#backAward').onclick=()=>step(-1)
archive.querySelector('#nextAward').onclick=()=>step(1)
const closeScene = new T.Scene()
closeScene.background = new T.Color(0x101826)
const fillLight = new T.HemisphereLight(0xf4f5ff,0xc3956a,1.6)
const keyLight = new T.DirectionalLight(0xffe1b4,2.1)
keyLight.position.set(-3,4,3);closeScene.add(fillLight,keyLight)
let inspecting = false, specimen, savedView, gesture, movementFrame=0, previousTime=0
const keys = new Set(), ray = new T.Raycaster(), direction = new T.Vector3()
const panel = document.querySelector('#exhibitPanel')
function inspect(index) {
  const award = awards[index]
  if(inspecting || !room || unavailable)return
  if(!award){pendingInspection={index};return}
  if(flight)go(index,true)
  flight=null;stopWalking()
  savedView={position:camera.position.clone(),target:controls.target.clone()}
  inspecting=true
  specimen=award.clone()
  specimen.position.set(0,-1.35,0)
  closeScene.environment=scene.environment
  closeScene.add(specimen)
  controls.enabled=true;controls.minDistance=2.3;controls.maxDistance=8
  controls.maxPolarAngle=Math.PI-.02
  controls.target.set(0,0,0)
  camera.position.set(0,.15,host.clientWidth<600?5.1:4.5)
  host.classList.add('inspecting')
  panel.hidden=false
  sizeView()
  const item=honours[index]
  document.querySelector('#exhibitName').textContent=item.name
  document.querySelector('#winCount').textContent=item.wins+' '+(item.wins===1?'TITLE':'TITLES')+' · WINNING SEASONS'
  document.querySelector('#winYears').textContent=item.seasons
  controls.update();render();document.querySelector('#leaveAward').focus({preventScroll:true})
}
function leaveInspection(restore=true) {
  if(!inspecting)return
  inspecting=false;closeScene.remove(specimen)
  controls.enabled=false;controls.maxPolarAngle=1.55
  controls.minDistance=2;controls.maxDistance=23
  host.classList.remove('inspecting');panel.hidden=true
  sizeView()
  if(restore){camera.position.copy(savedView.position);controls.target.copy(savedView.target);camera.lookAt(controls.target);host.focus({preventScroll:true});render()}
}
document.querySelector('#leaveAward').onclick=()=>leaveInspection()
document.querySelector('#rotateAward').onclick=()=>{specimen.rotation.y+=Math.PI/4;render()}
const nearestCase=()=>T.MathUtils.clamp(Math.round(camera.position.x/spacing),0,honours.length-1)
document.querySelector('#inspectAward').onclick=()=>inspect(exhibit)
function stopWalking(){keys.clear();cancelAnimationFrame(movementFrame);movementFrame=0;previousTime=0}
const delta=new T.Vector3(),before=new T.Vector3()
function move(now){
  movementFrame=0
  if((!room&&!stadiumWalking)||inspecting||!visible||!keys.size){stopWalking();return}
  const dt=T.MathUtils.clamp((now-(previousTime||now-16))/1000,0,.1)
  previousTime=now
  const forward=Number(keys.has('w'))-Number(keys.has('s'))
  const right=Number(keys.has('d'))-Number(keys.has('a'))
  camera.getWorldDirection(direction);direction.y=0;direction.normalize()
  delta.set(-direction.z,0,direction.x).multiplyScalar(right).addScaledVector(direction,forward).normalize().multiplyScalar(dt*(stadiumWalking?5.8:4.3))
  before.copy(camera.position)
  if(stadiumWalking){
    moveOnStadiumFloor(camera.position,delta)
    controls.target.add(delta.subVectors(camera.position,before))
    const location=locationName(camera.position)
    if(info.textContent!==location)info.textContent=location
    render();movementFrame=requestAnimationFrame(move);return
  }
  camera.position.add(delta)
  camera.position.x=T.MathUtils.clamp(camera.position.x,-2.6,(honours.length-1)*spacing+2.6)
  camera.position.z=T.MathUtils.clamp(camera.position.z,1.65,9.5)
  controls.target.add(delta.subVectors(camera.position,before))
  const index=nearestCase()
  if(exhibit!==index)selectExhibit(index)
  render();movementFrame=requestAnimationFrame(move)
}
function startWalking(key){
  if(keys.has(key))return
  pendingInspection=null;flight=null;keys.add(key)
  // Register even a short tap that ends before the next animation frame.
  if(!movementFrame)move(performance.now())
}
const movementKeys={w:'w',s:'s',a:'a',d:'d',arrowup:'w',arrowdown:'s',arrowleft:'a',arrowright:'d'}
host.addEventListener('keydown',event=>{
  if(!created||(!room&&!stadiumWalking))return
  if(event.key==='Escape'){leaveInspection();return}
  if(inspecting||event.target!==host)return
  const key=movementKeys[event.key.toLowerCase()]
  if(key){event.preventDefault();startWalking(key)}
  if(room&&event.key==='Enter')inspect(exhibit)
})
window.addEventListener('keyup',event=>keys.delete(movementKeys[event.key.toLowerCase()]))
window.addEventListener('blur',stopWalking)
host.addEventListener('focusout',event=>{if(!host.contains(event.relatedTarget))stopWalking()})
document.querySelectorAll('[data-walk]').forEach(button=>{
  button.onpointerdown=event=>{event.preventDefault();button.setPointerCapture(event.pointerId);startWalking(button.dataset.walk)}
  button.onlostpointercapture=()=>keys.delete(button.dataset.walk)
  button.onclick=event=>{if(event.detail===0){startWalking(button.dataset.walk);setTimeout(()=>keys.delete(button.dataset.walk),220)}}
})
host.addEventListener('pointerdown',event=>{
  if(!created||(!room&&!stadiumWalking)||inspecting||event.target!==renderer.domElement)return
  flight=null;pendingInspection=null;host.focus({preventScroll:true});host.setPointerCapture(event.pointerId)
  gesture={x:event.clientX,y:event.clientY,startX:event.clientX,startY:event.clientY,id:event.pointerId,drag:false}
})
host.addEventListener('pointermove',event=>{
  if(!gesture||gesture.id!==event.pointerId)return
  const dx=event.clientX-gesture.x,dy=event.clientY-gesture.y
  if(Math.hypot(event.clientX-gesture.startX,event.clientY-gesture.startY)>5)gesture.drag=true
  if(gesture.drag){
    const angles=new T.Euler().setFromQuaternion(camera.quaternion,'YXZ')
    angles.y-=dx*.004;angles.x=T.MathUtils.clamp(angles.x-dy*.004,-1.15,1.15)
    camera.quaternion.setFromEuler(angles)
    controls.target.copy(camera.position).addScaledVector(camera.getWorldDirection(direction),4)
    render()
  }
  gesture.x=event.clientX;gesture.y=event.clientY
})
host.addEventListener('pointerup',event=>{
  if(!gesture||event.pointerId!==gesture.id)return
  const tap=!gesture.drag;gesture=null
  if(!tap||!room)return
  const rect=renderer.domElement.getBoundingClientRect()
  ray.setFromCamera(new T.Vector2(2*(event.clientX-rect.left)/rect.width-1,1-2*(event.clientY-rect.top)/rect.height),camera)
  const hit=ray.intersectObjects(awards.filter(Boolean),false)[0]
  if(hit){selectExhibit(hit.object.userData.exhibit);inspect(exhibit)}
})
host.addEventListener('lostpointercapture',event=>{if(gesture?.id===event.pointerId)gesture=null})

function restoreOrOpenTour(){
  const state=window.barcaReload?.tour
  if(!state){openRoom(false);return}
  openRoom(Boolean(state.room))
  if(!created)return
  if(state.matchDay){
    matchEnabled=true
    if(!room){matchScene=createMatchday(scenes[0],matchSeats);matchScene.enable(true)}
    document.querySelector('#matchToggle').setAttribute('aria-pressed','true')
    document.querySelector('#matchSound').hidden=false
    matchAudio(!room);refreshCrowd()
  }
  go(state.stop,true)
  camera.position.fromArray(state.position);controls.target.fromArray(state.target)
  if(!room&&!stadiumWalking)controls.update();else camera.lookAt(controls.target)
  info.textContent=state.label
  pendingInspection=state.inspection
  render()
}
document.addEventListener('barca:save-view',({detail})=>{
  if(!created)return
  const base=inspecting?savedView:{position:camera.position,target:controls.target}
  detail.tour={
    room,matchDay:matchEnabled,position:base.position.toArray(),target:base.target.toArray(),
    stop:room?exhibit:Math.max(0,[...options.children].findIndex(b=>b.classList.contains('active'))),
    label:info.textContent,inspection:inspecting?{index:specimen.userData.exhibit,camera:camera.position.toArray(),target:controls.target.toArray(),angle:specimen.rotation.y}:null
  }
})
if(window.barcaReload?.tour && window.barcaReload.section==='tour')restoreOrOpenTour()
