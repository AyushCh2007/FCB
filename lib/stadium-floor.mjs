export const stairStart = 41
const deckRadius = 39
export const deckHeight = 30.1
// Meet the *inner* edge of the promenade. Steps extending underneath it
// leave a ledge taller than the walker's maximum step in both directions.
export const stairLength = 44 + deckRadius - 2 - stairStart
export const stairCount = stairLength * 2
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
  if(Math.abs(x)<1.92 && z<=-stairStart && z>=-(stairStart+stairLength+.5))
    return Math.min(deckHeight, (-z-stairStart)*deckHeight/stairLength)
  if(z>38.6) return Math.abs(x)<2.18 && z<57.2 ? .03 : null
  if(z< -38.6 && Math.abs(x)>5.6)return null
  if(Math.abs(x)<=60 && Math.abs(z)<=41.05)return .03
  return null
}
export function moveOnStadiumFloor(position,delta) {
  for(const axis of ['x','z']){
    if(!delta[axis])continue
    const next=position[axis]+delta[axis]
    const floor=axis==='x'?floorAt(next,position.z):floorAt(position.x,next)
    if(floor!==null && Math.abs(floor+eye-position.y)<.9){
      position[axis]=next;position.y=floor+eye
    }
  }
}
export function locationName({x,y,z}) {
  if(y>=deckHeight+eye-.001)return 'Upper promenade'
  if(z < -41)return 'Stand stairway'
  if(z>40)return 'Players’ tunnel'
  if(Math.abs(z)>34 || Math.abs(x)>52.5)return 'Touchline'
  return 'On the pitch'
}
