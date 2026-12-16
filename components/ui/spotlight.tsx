import { cn } from "@/lib/utils"

export function Spotlight({ className, fill = "white" }: { className?: string; fill?: string }) {
  return (
    <div aria-hidden="true" className={cn("scene-spotlight", className)}
      style={{ backgroundImage: `radial-gradient(ellipse closest-side, ${fill}, transparent)` }} />
  )
}
