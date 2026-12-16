'use client'

import type { CSSProperties, ReactNode } from 'react'
import { cn } from '@/lib/utils'

const glowColors = { blue: '#1674ff', purple: '#ac52ff', green: '#27cc73', red: '#ed174c', orange: '#ff802e' }
const sizes = { sm: 'w-48 h-64', md: 'w-64 h-80', lg: 'w-80 h-96' }

interface GlowCardProps {
  children?: ReactNode
  className?: string
  glowColor?: keyof typeof glowColors
  size?: keyof typeof sizes
  width?: string | number
  height?: string | number
  customSize?: boolean
}

const lights = new WeakMap<HTMLElement, { x: number; y: number }>()
const reducedMotion = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)')

// Measure clockwise from the top left so the two colors wrap around corners.
function edgePosition(distance: number, w: number, h: number) {
  const perimeter = 2 * (w + h)
  const d = ((distance % perimeter) + perimeter) % perimeter
  if (d < w) return d / w * 100 + '% 0%'
  if (d < w + h) return '100% ' + (d - w) / h * 100 + '%'
  if (d < 2 * w + h) return (2 * w + h - d) / w * 100 + '% 100%'
  return '0% ' + (perimeter - d) / h * 100 + '%'
}

function pointerEdge(x: number, y: number, w: number, h: number, previous: number) {
  // Project from the card's center line so wide banners stay lit near the pointer.
  const radius = Math.min(w, h) / 2
  const cx = Math.max(radius, Math.min(x, w - radius))
  const cy = Math.max(radius, Math.min(y, h - radius))
  const dx = x - cx, dy = y - cy
  const distance = Math.max(Math.abs(dx), Math.abs(dy))
  if (distance < 3) {
    if (w >= h) return previous > w + h ? 2 * w + h - cx : cx
    return previous > w + h ? 2 * (w + h) - cy : w + cy
  }
  if (Math.abs(dx) > Math.abs(dy)) {
    const vertical = cy + radius * dy / distance
    return dx > 0 ? w + vertical : 2 * (w + h) - vertical
  }
  const horizontal = cx + radius * dx / distance
  return dy > 0 ? 2 * w + h - horizontal : horizontal
}

// Coalesce pointer events and ease toward the latest position in local coordinates.
export function syncGlow(card: HTMLElement, event: Pick<PointerEvent, 'clientX' | 'clientY'>, entering = false) {
  if (reducedMotion && reducedMotion.matches) return
  const active = lights.get(card)
  if (active && !entering) {
    active.x = event.clientX
    active.y = event.clientY
    return
  }
  const target = { x: event.clientX, y: event.clientY }
  lights.set(card, target)
  let x = entering ? NaN : parseFloat(card.style.getPropertyValue('--glow-x'))
  let y = entering ? NaN : parseFloat(card.style.getPropertyValue('--glow-y'))
  let edge = entering ? NaN : parseFloat(card.style.getPropertyValue('--edge-distance'))
  let last = performance.now()
  function draw(now: number) {
    if (lights.get(card) !== target) return
    const rect = card.getBoundingClientRect()
    if (!rect.width || !rect.height) return void lights.delete(card)
    const tx = (target.x - rect.left) / rect.width * 100
    const ty = (target.y - rect.top) / rect.height * 100
    const ease = 1 - Math.exp(-Math.max(0, now - last) / 45)
    last = now
    x = Number.isFinite(x) ? x + (tx - x) * ease : tx
    y = Number.isFinite(y) ? y + (ty - y) * ease : ty
    card.style.setProperty('--glow-x', x.toFixed(2) + '%')
    card.style.setProperty('--glow-y', y.toFixed(2) + '%')
    const {width: w, height: h} = rect
    const perimeter = 2 * (w + h)
    const goal = pointerEdge(Math.max(0, Math.min(w, target.x - rect.left)),
      Math.max(0, Math.min(h, target.y - rect.top)), w, h, edge)
    if (!Number.isFinite(edge)) edge = goal
    // Take the shorter route, including across the top-left seam.
    const delta = goal - edge - perimeter * Math.round((goal - edge) / perimeter)
    edge = (edge + delta * ease + perimeter) % perimeter
    const offset = Math.min(42, perimeter * .055)
    card.style.setProperty('--edge-distance', String(edge))
    card.style.setProperty('--edge-blue', edgePosition(edge - offset, w, h))
    card.style.setProperty('--edge-red', edgePosition(edge + offset, w, h))
    card.style.setProperty('--edge-center', edgePosition(edge, w, h))
    card.style.setProperty('--edge-radius', Math.min(112, w * .6, h * .8) + 'px')
    if (Math.abs(delta) > .5 || Math.hypot(tx - x, ty - y) > .1) requestAnimationFrame(draw)
    else lights.delete(card)
  }
  if (entering) draw(last)
  else requestAnimationFrame(draw)
}

export function GlowCard({
  children, className, glowColor = 'blue', size = 'md', width, height, customSize = false
}: GlowCardProps) {
  const style = {
    width, height, '--glow-primary': glowColors[glowColor],
    '--glow-secondary': glowColor === 'red' ? glowColors.blue : glowColors.red
  } as CSSProperties
  return (
    <div data-glow style={style}
      onPointerMove={event => syncGlow(event.currentTarget, event.nativeEvent)}
      onPointerDown={event => syncGlow(event.currentTarget, event.nativeEvent)}
      className={cn('relative rounded-2xl shadow-lg backdrop-blur-sm p-4 gap-4',
        !customSize && sizes[size], className)}>
      {children}
    </div>
  )
}
