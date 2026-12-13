import * as THREE from 'three'
import badgeArtwork from './site/crest.svg' with {type:'text'}
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'

const stairStart = 41
const deckRadius = 39
const deckHeight = 30.1
const eye = 1.67
export const stadiumStops = [
  {name:'Players’ tunnel', position:[0,eye,54], target:[0,eye,39]},
  {name:'Centre circle', position:[0,eye,0], target:[0,4,-50]},
  {name:'Stand entrance', position:[0,eye,-38], target:[0,12,-60]},
  {name:'Upper stand', position:[0,deckHeight+eye,-83], target:[0,3,0]}
]

// The upper promenade follows the same superellipse as the seating bowl.
function ringValue(x,z,r) {
  const power=2/.65
  return (Math.abs(x)/(64+r))**power+(Math.abs(z)/(44+r))**power
}
function onPromenade(x,z) {
  return ringValue(x,z,deckRadius-1.55)>=1 && ringValue(x,z,deckRadius+1.55)<=1
}
function floorAt(x,z) {
  if(onPromenade(x,z)) return deckHeight
  if(Math.abs(x)<1.92 && z<=-stairStart && z>=-84.5)
    return Math.min(deckHeight, Math.floor((-z-stairStart)*2)*deckHeight/84)
  if(Math.abs(x)<2.18 && z>40 && z<57.2) return .03
  if(Math.abs(x)<=60 && Math.abs(z)<=41.05)return .03
  return null
}
export function moveOnStadiumFloor(position,delta) {
  for(const axis of ['x','z']){
    const next=position.clone();next[axis]+=delta[axis]
    const floor=floorAt(next.x,next.z)
    if(floor!==null && Math.abs(floor+eye-position.y)<.9){
      position[axis]=next[axis];position.y=floor+eye
    }
  }
}
export function locationName({x,y,z}) {
  if(y>deckHeight)return 'Upper promenade'
  if(z < -41)return 'Stand stairway'
  if(z>40)return 'Players’ tunnel'
  if(Math.abs(z)>34 || Math.abs(x)>52.5)return 'Touchline'
  return 'On the pitch'
}
export function addStadiumDetails(scene,box,mesh,mat) {
  const glow=new THREE.MeshBasicMaterial({color:0xffedc0})
  const blue=new THREE.MeshBasicMaterial({color:0x497aff})
  function strip(x,y,z,w,h,d,material=glow){
    const bar=mesh(new THREE.BoxGeometry(w,h,d),material,x,y,z);return bar
  }
  // Light rakes across the passage from the opening at pitch level.
  box(0,-.10,48.8,5.6,.24,19.5,0x182233)
  box(0,3.62,48.8,5.6,.26,19.5,0x171e2c)
  box(0,1.8,58.4,5.6,3.65,.22,0x13233f)
  for(const side of [-1,1]){
    box(side*2.72,1.8,48.8,.18,3.65,19.5,0x142948)
    strip(side*2.59,.26,48.8,.035,.045,19,blue)
    box(side*2.58,1.03,48.8,.09,.08,19,0xb9a68a)
    for(let bay=0;bay<9;bay++){
      const z=40+bay*2.1
      box(side*2.60,2.13,z,.045,2.72,1.91,bay%2?0x5a1830:0x142956)
      box(side*2.53,1.81,z-1,.14,3.5,.07,0x2a3342)
    }
  }
  for(let z=40;z<58;z+=3.4)strip(0,3.45,z,3.5,.045,.15)
  const opening=new THREE.PointLight(0xf4d9ac,65,20,1.8);opening.position.set(0,2.6,40);scene.add(opening)
  const light=new THREE.PointLight(0xffe5c2,38,16);light.position.set(0,3,51);scene.add(light)
  const mural=document.createElement('canvas')
  mural.width=1536;mural.height=256
  const paint=mural.getContext('2d')
  function paintMural(crest){
    paint.fillStyle='#101e3c';paint.fillRect(0,0,1536,256)
    for(let i=0;i<11;i++){paint.fillStyle=i%2?'#122a54':'#581a36';paint.beginPath();paint.moveTo(i*150,0);paint.lineTo(i*150+130,0);paint.lineTo(i*150+45,256);paint.lineTo(i*150-85,256);paint.fill()}
    if(crest)paint.drawImage(crest,50,28,192,196)
    paint.fillStyle='#f4e9d6';paint.font='bold 110px Arial';paint.fillText('MÉS QUE UN CLUB',286,157,1170)
  }
  paintMural()
  const wallMap=new THREE.CanvasTexture(mural);wallMap.colorSpace=THREE.SRGBColorSpace
  const muralFinish=new THREE.MeshStandardMaterial({map:wallMap,roughness:.88})
  for(const side of [-1,1]){
    const panel=mesh(new THREE.PlaneGeometry(9.5,1.55),muralFinish,side*2.54,2.12,47)
    panel.rotation.y=-side*Math.PI/2
  }
  const badge=new Image();badge.onload=()=>{paintMural(badge);wallMap.needsUpdate=true};badge.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(badgeArtwork)
  // Fine netting on the goal backs, side panels and roof.
  const netLines=[]
  function thread(a,b){netLines.push(...a,...b)}
  for(const end of [-1,1]){
    const mouth=end*52.5,rear=end*54.1
    for(let y=0;y<=2.5;y+=.25){
      thread([rear,y,-3.66],[rear,y,3.66])
      for(const side of [-3.66,3.66])thread([mouth,y,side],[rear,y,side])
    }
    for(let z=-3.66;z<=3.66;z+=.27){thread([rear,0,z],[rear,2.5,z]);thread([mouth,2.5,z],[rear,2.5,z])}
    for(let d=0;d<1.6;d+=.28){thread([mouth+end*d,2.5,-3.66],[mouth+end*d,2.5,3.66]);for(const side of [-3.66,3.66])thread([mouth+end*d,0,side],[mouth+end*d,2.5,side])}
  }
  const netGeometry=new THREE.BufferGeometry();netGeometry.setAttribute('position',new THREE.Float32BufferAttribute(netLines,3))
  scene.add(new THREE.LineSegments(netGeometry,new THREE.LineBasicMaterial({color:0xe1e9df,transparent:true,opacity:.48})))
  // Interrupted rows leave a clear flight of physical steps to the concourse.
  for(let step=0;step<=84;step++){
    const height=.035+step*deckHeight/84,z=-stairStart-step*.5
    box(0,height/2,z,4.6,height,.51,0x606979)
    strip(0,height+.005,z+.20,4.45,.016,.05,glow)
  }
  for(const side of [-1,1]){
    const horizontal=42,slant=Math.hypot(horizontal,deckHeight)
    const rail=box(side*2.25,1+deckHeight/2,-62,.075,.08,slant,0xe5c394)
    rail.rotation.x=Math.atan2(deckHeight,horizontal)
    for(let i=0;i<=84;i+=6)box(side*2.25,.5+i*deckHeight/84,-41-i*.5,.07,1,.07,0xe5c394)
  }
  const vertices=[],indices=[]
  for(let i=0;i<=240;i++){
    const a=i*2*Math.PI/240,c=Math.cos(a),s=Math.sin(a)
    for(const r of [37,41])vertices.push(Math.sign(c)*Math.abs(c)**.65*(64+r),deckHeight,Math.sign(s)*Math.abs(s)**.65*(44+r))
    if(i<240){const k=2*i;indices.push(k,k+1,k+2,k+1,k+3,k+2)}
  }
  const geometry=new THREE.BufferGeometry()
  geometry.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));geometry.setIndex(indices);geometry.computeVertexNormals()
  mesh(geometry,mat(0x5e6574))
  for(const sign of [-1,1]){
    for(let x=-48;x<=48;x+=12){if(Math.abs(x)<5)continue
      box(x,.54,sign*39.7,11.8,.95,.22,0x0c1c44)
      strip(x,1.03,sign*39.7,11.8,.035,.22,blue)
    }
    for(let z=-34;z<=34;z+=68){
      box(sign*52.5,.93,z,.045,1.8,.045,0xffffff)
      box(sign*52.5+.2,1.64,z,.42,.28,.035,0xebbc36)
    }
  }
  // Low-cost sky dome gives the tunnel exit a continuous horizon at eye level.
  const sky=new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,
    vertexShader:'varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:'varying vec3 v;void main(){vec3 d=normalize(v);float h=max(d.y,0.);vec3 col=mix(vec3(.85,.65,.53),vec3(.13,.32,.56),smoothstep(0.,.68,h));float sun=pow(max(dot(d,normalize(vec3(-.5,.25,-.8))),0.),48.);gl_FragColor=vec4(col+vec3(.5,.31,.16)*sun,1.);}'})
  mesh(new THREE.SphereGeometry(520,32,20),sky)
  const turf=document.createElement('canvas');turf.width=turf.height=128
  const ctx=turf.getContext('2d'),pixels=ctx.createImageData(128,128)
  let seed=1899
  for(let i=0;i<pixels.data.length;i+=4){seed=(Math.imul(seed,1664525)+1013904223)>>>0;const value=168+(seed>>>26);pixels.data.set([value,value+12,value,255],i)}
  ctx.putImageData(pixels,0,0)
  const texture=new THREE.CanvasTexture(turf);texture.wrapS=texture.wrapT=THREE.RepeatWrapping;texture.repeat.set(5,35)
  for(const shade of [0x348553,0x409559]){const grass=mat(shade);grass.map=texture;grass.roughness=.97;grass.needsUpdate=true}
}
// Batch fixed architecture by material to avoid one draw call for each façade panel or stair.
export function batchArchitecture(scene){
  const groups=new Map()
  for(const object of scene.children){
    if(!object.isMesh||object.isInstancedMesh||!object.geometry.index||object.material.transparent||object.geometry.type==='SphereGeometry')continue
    const group=groups.get(object.material)||[];group.push(object);groups.set(object.material,group)
  }
  for(const [material,objects] of groups){
    if(objects.length<3)continue
    const pieces=objects.map(object=>{object.updateMatrix();const geo=object.geometry.clone().applyMatrix4(object.matrix);for(const key of Object.keys(geo.attributes))if(!['position','normal','uv'].includes(key))geo.deleteAttribute(key);if(!geo.attributes.uv)geo.setAttribute('uv',new THREE.BufferAttribute(new Float32Array(geo.attributes.position.count*2),2));return geo})
    const geometry=mergeGeometries(pieces);if(geometry){scene.remove(...objects);scene.add(new THREE.Mesh(geometry,material))}
    pieces.forEach(piece=>piece.dispose())
  }
}
