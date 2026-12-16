import { motion } from "framer-motion"
import type { CardData } from "./morphing-card-stack"
import { cn } from "@/lib/utils"

interface HoverRevealCardsProps {
  items: CardData[]
  className?: string
  onSelect?: (item: CardData) => void
}

export default function HoverRevealCards({items, className, onSelect}: HoverRevealCardsProps) {
  return <div role="list" className={cn("deck-container deck-grid reveal-grid",className)}>
    {items.map(item => <div key={item.id} role="listitem">
      <motion.button type="button" layoutId={item.id} className="reveal-card"
        aria-label={`Open profile for ${item.title}`} onClick={() => onSelect?.(item)}>
        {item.icon}
        <span className="card-light" aria-hidden="true" />
        <span className="reveal-caption"><span>{item.description}</span><strong>{item.title}</strong></span>
      </motion.button>
    </div>)}
  </div>
}
