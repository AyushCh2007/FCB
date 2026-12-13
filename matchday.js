import * as THREE from 'three'

// The seating sections share one atlas. It keeps the silhouette,
// scarf and face details without thousands of individually animated meshes.
function supporters(sections){
  const atlas=document.createElement('canvas'),cell=96,variants=32
  atlas.width=8*cell;atlas.height=4*cell
  const ctx=atlas.getContext('2d')
  const shirts=['#933248','#253d86','#3364b4','#52203a','#b1534e','#dedacb','#1c2843','#d6ab45']
  const skins=['#c28f71','#dbac86','#986a50','#e3b998','#895840']
  for(let i=0;i<variants;i++){
    ctx.save();ctx.translate(i%8*cell,Math.floor(i/8)*cell)
    const skin=skins[i%skins.length],shirt=shirts[i%shirts.length],up=i%4===0
    ctx.lineCap='round'
    function stroke(color,width,points){
      ctx.strokeStyle=color;ctx.lineWidth=width;ctx.beginPath();ctx.moveTo(...points[0]);for(const p of points.slice(1))ctx.lineTo(...p);ctx.stroke()
    }
    function ellipse(color,x,y,rx,ry){ctx.fillStyle=color;ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,2*Math.PI);ctx.fill()}
    stroke('#202333',12,[[36,76],[32,91]]);stroke('#272b3a',12,[[57,77],[62,91]])
    ellipse(shirt,47,62,21,25)
    for(const side of [-1,1]){
      stroke(shirt,10,[[47+side*15,49],[47+side*25,up?39:66]])
      stroke(skin,6,[[47+side*25,up?39:66],[47+side*(up?29:18),up?20:74]])
    }
    if(i%3===0)stroke('#be344f',5,[[40,43],[39,74]])
    ellipse(skin,47,31,10,12);ellipse(i%5===0?'#a98b69':'#312a2a',47,24,10,6)
    if(up){stroke('#c9a749',5,[[16,18],[42,21],[77,18]]);stroke('#98334b',3,[[20,18],[40,20]])}
    ctx.restore()
  }
  const texture=new THREE.CanvasTexture(atlas);texture.colorSpace=THREE.SRGBColorSpace
  const material=new THREE.MeshBasicMaterial({map:texture,alphaTest:.42,side:THREE.DoubleSide})
  const time={value:0}
  material.onBeforeCompile=shader=>{
    shader.uniforms.cheerTime=time
    shader.vertexShader='attribute float fanStyle; uniform float cheerTime;\n'+shader.vertexShader
    shader.vertexShader=shader.vertexShader.replace('#include <uv_vertex>','#include <uv_vertex>\n vMapUv=(vec2(mod(fanStyle,8.),3.-floor(fanStyle/8.))+uv)/vec2(8.,4.);')
      .replace('#include <begin_vertex>','#include <begin_vertex>\n transformed.y+=.035*(sin(cheerTime*2.4+fanStyle)+.4*sin(cheerTime*3.7+instanceMatrix[3].x))*uv.y;')
  }
  const people=new THREE.Group()
  const transform=new THREE.Object3D(),seat=new THREE.Matrix4()
  let seed=1899
  function random(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
  for(const seats of sections){
    const geo=new THREE.PlaneGeometry(1,1),styles=new Float32Array(seats.count)
    const block=new THREE.InstancedMesh(geo,material,seats.count)
    for(let i=0;i<seats.count;i++){
      seats.getMatrixAt(i,seat);transform.position.setFromMatrixPosition(seat)
      const height=.94+random()*.22
      transform.position.y+=height*.5+.12
      transform.rotation.y=Math.atan2(transform.position.x,transform.position.z)+(random()-.5)*.32
      transform.scale.set(.72+random()*.17,height,1)
      styles[i]=Math.floor(random()*variants);transform.updateMatrix();block.setMatrixAt(i,transform.matrix)
    }
    geo.setAttribute('fanStyle',new THREE.InstancedBufferAttribute(styles,1))
    people.add(block)
  }
  return {people,time}
}

export function createMatchday(scene,seats){
  const group=new THREE.Group(), {people,time}=supporters(seats)
  group.add(people);group.visible=false;scene.add(group)
  const sky=scene.children.find(o=>o.geometry?.type==='SphereGeometry'&&o.material.isShaderMaterial)
  const daylight=sky.material
  const night=new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,
    vertexShader:daylight.vertexShader,
    fragmentShader:'varying vec3 v;void main(){vec3 d=normalize(v);float h=clamp(d.y*2.,0.,1.);vec3 horizon=mix(vec3(.14,.083,.15),vec3(.055,.10,.19),.5+.5*d.x);gl_FragColor=vec4(mix(horizon,vec3(.007,.012,.04),smoothstep(0.,1.,h)),1.);}'})
  const hemisphere=scene.children.find(o=>o.isHemisphereLight),sun=scene.children.find(o=>o.isDirectionalLight)
  const oldHemi=hemisphere.intensity,oldSun=sun.intensity,oldEnv=scene.environmentIntensity
  const glow=document.createElement('canvas');glow.width=glow.height=128
  const ctx=glow.getContext('2d'),gradient=ctx.createRadialGradient(64,64,0,64,64,64)
  for(const [stop,alpha] of [[0,1],[.07,.85],[.2,.29],[.45,.08],[1,0]])gradient.addColorStop(stop,'rgba(184,215,255,'+alpha+')')
  ctx.fillStyle=gradient;ctx.fillRect(0,0,128,128)
  const halo=new THREE.SpriteMaterial({map:new THREE.CanvasTexture(glow),blending:THREE.AdditiveBlending,transparent:true,depthWrite:false})
  for(let i=0;i<48;i++){
    const angle=i*Math.PI/24,c=Math.cos(angle),s=Math.sin(angle)
    const x=Math.sign(c)*Math.abs(c)**.65*105,z=Math.sign(s)*Math.abs(s)**.65*85
    const bloom=new THREE.Sprite(halo);bloom.position.set(x,37,z);bloom.scale.set(15,10,1);group.add(bloom)
    if(i%12===6){
      const lamp=new THREE.SpotLight(0xe4efff,21000,220,.66,.83,2)
      lamp.position.set(x,38,z);lamp.target.position.set(x*.19,0,z*.17);group.add(lamp,lamp.target)
    }
  }
  return {
    enable(on){group.visible=on;sky.material=on?night:daylight;hemisphere.intensity=on?.48:oldHemi;sun.intensity=on?.27:oldSun;scene.environmentIntensity=on?.32:oldEnv},
    animate(seconds){time.value=seconds}
  }
}
