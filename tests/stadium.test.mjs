import test from 'node:test'
import assert from 'node:assert/strict'
import { locationName, moveOnStadiumFloor, stadiumStops } from '../lib/stadium-floor.mjs'

function atStop(index) {
  const [x,y,z] = stadiumStops[index].position
  return {x,y,z}
}

for (const fps of [10, 30, 60, 120]) {
  test('walk up and down the stand stairs at '+fps+' fps', () => {
    const position = atStop(2)
    const step = 5.8/fps
    for (const direction of [-1, 1]) {
      for (let i=0; i<8*fps; i++) {
        const before = position.y
        moveOnStadiumFloor(position, { x:0, z:direction*step })
        assert.ok(Math.abs(position.y-before)<.5, 'no abrupt camera jumps')
      }
      assert.equal(locationName(position), direction<0?'Upper promenade':'Touchline')
      if(direction<0)assert.ok(position.z<=-83, 'can reach the upper stand')
    }
  })
}

test('tunnel walls block sidesteps until the pitch opens up', () => {
  const position = atStop(0)
  for(let i=0;i<40;i++)moveOnStadiumFloor(position,{x:.1,z:0})
  assert.ok(position.x<2.2)
  for(let i=0;i<220;i++)moveOnStadiumFloor(position,{x:0,z:-.1})
  assert.equal(locationName(position),'On the pitch')
  for(let i=0;i<40;i++)moveOnStadiumFloor(position,{x:.1,z:0})
  assert.ok(position.x>5)
})
