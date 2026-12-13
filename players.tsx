import { createRoot } from "react-dom/client"
import { MotionConfig } from "framer-motion"
import { Component, type LayoutMode } from "./components/ui/morphing-card-stack"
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
