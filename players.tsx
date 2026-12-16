import { createRoot } from "react-dom/client"
import { MotionConfig } from "framer-motion"
import { Spotlight } from "@/components/ui/spotlight"
import { syncGlow } from "@/components/ui/spotlight-card"
import { Component, type LayoutMode } from "./components/ui/morphing-card-stack"

createRoot(document.getElementById("hero-light")!).render(<Spotlight fill="#c6e4ff" />)

const cardSelector = '.player-tile, .reveal-card, #stories button, .fan-choices button, .fan-work, .fan-trivia, .game, #story-panel, #exhibitPanel, #matches'
function lightCard(card: HTMLElement, point: PointerEvent | Touch, entering: boolean) {
  const input = 'pointerType' in point ? 'pointer' : 'touch'
  if (card.dataset.lit !== input) card.dataset.lit = input
  syncGlow(card, point, entering)
}

// One light travels behind each group. In a gap, light both facing edges
// from the same point instead of waiting for the next button to be hit.
const groupSelector = '.reveal-grid, .deck-list, #stories, .fan-choices'
let group: HTMLElement | null = null
let previous: HTMLElement | null = null
let neighbors: HTMLElement[] = []
const reduceGlow = matchMedia('(prefers-reduced-motion: reduce)')
let lightFrame = 0
let lastFrame = 0
let x = 0, y = 0, targetX = 0, targetY = 0

// Extend the pool along fast strokes so it still crosses narrow gaps when
// consecutive input samples land on different cards. Settle at the latest point.
function moveLight(now: number) {
  lightFrame = 0
  if (!group || reduceGlow.matches) return
  const dx = targetX - x, dy = targetY - y
  const distance = Math.hypot(dx, dy)
  const dt = Math.min(32, Math.max(0, now - lastFrame))
  lastFrame = now
  const ease = distance < .5 ? 1 : 1 - Math.exp(-dt / (distance > 100 ? 24 : 38))
  x += dx * ease
  y += dy * ease
  const stretchX = 1 + Math.min(1.6, Math.abs(targetX - x) / 100)
  const stretchY = 1 + Math.min(1.6, Math.abs(targetY - y) / 100)
  group.style.setProperty('--light-transform',
    `translate3d(${x}px,${y}px,0) scale(${stretchX},${stretchY})`)
  if (distance >= .5) lightFrame = requestAnimationFrame(moveLight)
}

function followGlow(target: Element | null, point: PointerEvent | Touch | null) {
  const nextGroup = target?.closest<HTMLElement>(groupSelector) ?? null
  if (group !== nextGroup) {
    cancelAnimationFrame(lightFrame)
    lightFrame = 0
    group?.removeAttribute('data-glow-moving')
    group = nextGroup
  }
  const card = target?.closest<HTMLElement>(cardSelector) ?? null
  const facing: HTMLElement[] = []
  if (group && point) {
    const rect = group.getBoundingClientRect()
    targetX = point.clientX - rect.left
    targetY = point.clientY - rect.top
    if (!group.hasAttribute('data-glow-moving')) {
      x = targetX
      y = targetY
      group.setAttribute('data-glow-moving', '')
    }
    if (!card) {
      for (const item of group.querySelectorAll<HTMLElement>(cardSelector)) {
        const box = item.getBoundingClientRect()
        const dx = Math.max(box.left - point.clientX, point.clientX - box.right, 0)
        const dy = Math.max(box.top - point.clientY, point.clientY - box.bottom, 0)
        if (Math.hypot(dx,dy) < 28) facing.push(item)
      }
      if (facing.length < 2) facing.length = 0
    }
    cancelAnimationFrame(lightFrame)
    moveLight(performance.now())
  }
  for (const item of neighbors) {
    if (!facing.includes(item)) item.removeAttribute('data-glow-gap')
  }
  if (point) {
    for (const item of facing) {
      if (!neighbors.includes(item)) item.setAttribute('data-glow-gap','')
      lightCard(item, point, previous !== item && !neighbors.includes(item))
    }
    if (card) lightCard(card, point, previous !== card && !neighbors.includes(card))
  }
  previous = card
  neighbors = facing
  return card
}

let pendingPointer: PointerEvent | null = null
let pointerFrame = 0
function trackCard(event: PointerEvent) {
  if (event.pointerType === 'touch' || !(event.target instanceof Element)) return
  cancelAnimationFrame(lightFrame)
  pendingPointer = event
  if (!pointerFrame) pointerFrame = requestAnimationFrame(() => {
    pointerFrame = 0
    const latest = pendingPointer
    pendingPointer = null
    if (latest?.target instanceof Element) followGlow(latest.target, latest)
  })
}
document.addEventListener('pointermove', trackCard, { passive: true })
document.addEventListener('pointerdown', trackCard, { passive: true })

// Only the most recently exited card can linger, even across a gap between cards.
let heldCard: HTMLElement | null = null
let holdTimer = 0
function clearHold() {
  window.clearTimeout(holdTimer)
  heldCard?.removeAttribute('data-glow-hold')
  heldCard = null
}
function glowTarget(target: EventTarget | null) {
  return target instanceof Element ? target.closest<HTMLElement>('[data-glow], ' + cardSelector) : null
}
document.addEventListener('pointerout', event => {
  if (event.pointerType === 'touch') return
  if (!event.relatedTarget) {
    pendingPointer = null
    followGlow(null, null)
  }
  const card = glowTarget(event.target)
  if (!card || glowTarget(event.relatedTarget)) return
  clearHold()
  heldCard = card
  card.setAttribute('data-glow-hold', '')
  holdTimer = window.setTimeout(clearHold, 1000)
}, { passive: true })
document.addEventListener('pointerover', event => {
  if (heldCard && glowTarget(event.target)) clearHold()
}, { passive: true })

// Native scrolling cancels pointer events. Passive touch events keep the light
// under the finger without capturing gestures or preventing browser scrolling.
let touched: HTMLElement | null = null
let finger: Touch | null = null
let touchFrame = 0
let releaseTimer = 0
function updateTouch() {
  touchFrame = 0
  const card = followGlow(finger && document.elementFromPoint(finger.clientX, finger.clientY), finger)
  if (card !== touched) {
    // Use the quick fade even if the finger passes through a gap between cards.
    touched?.toggleAttribute('data-glow-switch', !!finger)
    touched?.removeAttribute('data-touch-glow')
    touched = card
    touched?.removeAttribute('data-glow-switch')
    touched?.setAttribute('data-touch-glow', '')
  }
}
function trackTouch(event: TouchEvent) {
  window.clearTimeout(releaseTimer)
  finger = event.touches.length === 1 ? event.touches[0] : null
  if (event.type === 'touchend' && !event.touches.length) {
    // A final move may still be queued. Hit-test the lift point before holding.
    cancelAnimationFrame(touchFrame)
    finger = event.changedTouches[0] ?? null
    updateTouch()
    finger = null
    if (touched) releaseTimer = window.setTimeout(updateTouch, 1000)
    else followGlow(null, null)
    return
  }
  if (!finger || event.type === 'touchstart') {
    cancelAnimationFrame(touchFrame)
    updateTouch()
  } else if (!touchFrame) {
    cancelAnimationFrame(lightFrame)
    touchFrame = requestAnimationFrame(updateTouch)
  }
}
for (const type of ['touchstart', 'touchmove', 'touchend', 'touchcancel'] as const) {
  document.addEventListener(type, trackTouch, { passive: true, capture: true })
}
type Player = { id: string; title: string; description: string; number: string; photo: string; index: number }
declare global {
  interface Window {
    barcaReload?: {layout?: "list"|"stack"|"grid"; card?: string}
    profile(index: number): void
    renderPlayerDeck(players: Player[], filter: number): void
  }
}
const root=createRoot(document.querySelector("#players")!)
window.renderPlayerDeck=(players,filter)=>{
  const cards=players.map(player=>({...player,icon:<><img src={player.photo} alt="" draggable={false} loading="lazy" onError={event=>{if(event.currentTarget.getAttribute('src')!=='crest.svg')event.currentTarget.src="crest.svg"}}/><b>{player.number}</b></>}))
  const layout=document.querySelector<HTMLButtonElement>('#players button[aria-pressed=true]')?.textContent?.trim() as LayoutMode | undefined
  root.render(<MotionConfig reducedMotion="user"><Component key={filter} defaultLayout={layout || window.barcaReload?.layout || "grid"} cards={cards} onCardClick={card=>{const player=players.find(player=>player.id===card.id);if(player)window.profile(player.index)}}/></MotionConfig>)
}
