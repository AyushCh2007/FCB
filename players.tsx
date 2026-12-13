import { createRoot } from "react-dom/client"
import { MotionConfig } from "framer-motion"
import { Component } from "./components/ui/morphing-card-stack"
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
  const cards=players.map(player=>({...player,icon:<><img src={player.photo} alt="" loading="lazy" onError={event=>{event.currentTarget.onerror=null;event.currentTarget.src="crest.svg"}}/><b>{player.number}</b></>}))
  root.render(<MotionConfig reducedMotion="user"><Component key={filter} defaultLayout={window.barcaReload?.layout || "grid"} cards={cards} onCardClick={card=>{const player=players.find(player=>player.id===card.id);if(player)window.profile(player.index)}}/></MotionConfig>)
}
