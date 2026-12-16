import { createRoot } from "react-dom/client"
import { MotionConfig } from "framer-motion"
import { Spotlight } from "@/components/ui/spotlight"
import { syncGlow } from "@/components/ui/spotlight-card"
import { Component, type LayoutMode } from "./components/ui/morphing-card-stack"

createRoot(document.getElementById("hero-light")!).render(<Spotlight fill="#c6e4ff" />)

// Delegation also covers cards recreated by filters, dialogs and the Fan Zone.
function trackCard(event: PointerEvent) {
  if (!(event.target instanceof Element)) return
  const card = event.target.closest<HTMLElement>(
    '.player-tile, .reveal-card, #stories button, .fan-choices button, .fan-work, .fan-trivia, .game, #story-panel, #exhibitPanel, #matches'
  )
  if (!card) return
  if (!card.hasAttribute('data-lit')) card.setAttribute('data-lit', '')
  syncGlow(card, event)
}
document.addEventListener('pointermove', trackCard, { passive: true })
document.addEventListener('pointerdown', trackCard, { passive: true })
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
