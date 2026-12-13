import * as THREE from 'three'

// Each continuous silhouette span becomes an elliptical ring. Disconnected
// spans preserve handles and openings as the cross-sections are joined.
export function trophyGeometry(pixels, width, height) {
  const positions = [], uvs = [], indices = []
  const segments = 32
  let previous = []
  for (let row = 0; row < height; row++) {
    const rings = []
    for (let col = 0; col < width;) {
      if (pixels[(row * width + col) * 4 + 3] < 80) { col++; continue }
      const left = col
      while (col < width && pixels[(row * width + col) * 4 + 3] >= 80) col++
      const right = col - 1, center = (left + right) / 2
      const radius = Math.max(.55, (right - left) / 2), start = positions.length / 3
      for (let n = 0; n <= segments; n++) {
        const angle = n / segments * Math.PI * 2
        const x = center + radius * Math.cos(angle)
        positions.push((x - width / 2) * 2.7 / height, (1 - row / height) * 2.7, radius * Math.sin(angle) * 2.4 / height)
        uvs.push(Math.max(0, Math.min(1, x / width)), 1 - row / height)
      }
      const overlap = previous.filter(ring => ring.left <= right && ring.right >= left)
      const nearest = overlap.sort((a,b) => Math.abs(a.center-center)-Math.abs(b.center-center))[0]
      if (nearest && !nearest.joined) {
        for (let n = 0; n < segments; n++) {
          const a = nearest.start+n, b = start+n
          indices.push(a,a+1,b,b,a+1,b+1)
        }
        nearest.joined = true
      } else cap(start)
      rings.push({left,right,center,start,joined:false})
    }
    for (const ring of previous) if (!ring.joined) cap(ring.start)
    previous = rings
  }
  for (const ring of previous) cap(ring.start)
  function cap(start) {
    for (let n = 1; n < segments-1; n++) indices.push(start,start+n+1,start+n)
  }
  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions,3))
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uvs,2))
  geometry.setIndex(indices); geometry.computeVertexNormals()
  return geometry
}
