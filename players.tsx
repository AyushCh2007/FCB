import { createRoot } from "react-dom/client"
import { MotionConfig } from "framer-motion"
import { Spotlight } from "@/components/ui/spotlight"
import { syncGlow } from "@/components/ui/spotlight-card"
import { Component, type LayoutMode } from "./components/ui/morphing-card-stack"

createRoot(document.getElementById("hero-light")!).render(<Spotlight fill="#c6e4ff" />)

const cardSelector = '.player-tile, .reveal-card, #stories button, .fan-choices button, .fan-work, .fan-trivia, .game, #story-panel, #exhibitPanel, #matches'
function lightCard(card: HTMLElement, point: PointerEvent | Touch) {
  const input = 'pointerType' in point ? 'pointer' : 'touch'
  if (card.dataset.lit !== input) card.dataset.lit = input
  syncGlow(card, point)
}

function trackCard(event: PointerEvent) {
  if (event.pointerType === 'touch' || !(event.target instanceof Element)) return
  const card = event.target.closest<HTMLElement>(cardSelector)
  if (!card) return
  lightCard(card, event)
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
  const card = finger
    ? document.elementFromPoint(finger.clientX, finger.clientY)?.closest<HTMLElement>(cardSelector) ?? null
    : null
  if (card !== touched) {
    // Use the quick fade even if the finger passes through a gap between cards.
    touched?.toggleAttribute('data-glow-switch', !!finger)
    touched?.removeAttribute('data-touch-glow')
    touched = card
    touched?.removeAttribute('data-glow-switch')
    touched?.setAttribute('data-touch-glow', '')
  }
  if (card && finger) lightCard(card, finger)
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
    return
  }
  if (!finger || event.type === 'touchstart') {
    cancelAnimationFrame(touchFrame)
    updateTouch()
  } else if (!touchFrame) touchFrame = requestAnimationFrame(updateTouch)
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
