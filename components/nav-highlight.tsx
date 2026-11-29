"use client"

import { useRef, useState, type FocusEvent, type MouseEvent, type ReactNode } from "react"

import { cn } from "@/lib/utils"

type Rect = { left: number; width: number }

/** Wraps nav links and slides one shared pill under whichever `[data-nav-item]`
 * is hovered or focused. Delegated events keep the links server-rendered. */
export function NavHighlight({ children, className }: { children: ReactNode; className?: string }) {
  const navRef = useRef<HTMLElement>(null)
  const [rect, setRect] = useState<Rect | null>(null)
  // Skip the slide on the first entry so the pill appears in place instead of
  // gliding in from the left edge.
  const [visible, setVisible] = useState(false)
  const [slide, setSlide] = useState(false)

  const track = (target: EventTarget | null) => {
    const item = (target as HTMLElement | null)?.closest<HTMLElement>("[data-nav-item]")
    if (!item || !navRef.current?.contains(item)) return
    setRect({ left: item.offsetLeft, width: item.offsetWidth })
    setSlide(visible)
    setVisible(true)
  }

  const hide = () => setVisible(false)

  return (
    <nav
      ref={navRef}
      className={cn("relative", className)}
      onMouseOver={(e: MouseEvent) => track(e.target)}
      onMouseLeave={hide}
      onFocus={(e: FocusEvent) => track(e.target)}
      onBlur={(e: FocusEvent) => {
        if (!navRef.current?.contains(e.relatedTarget as Node | null)) hide()
      }}
    >
      <span
        aria-hidden
        className={cn(
          "pointer-events-none absolute top-1/2 left-0 h-8 rounded-lg bg-muted ease-out motion-safe:duration-300",
          visible ? "opacity-100" : "opacity-0",
          slide ? "motion-safe:transition-[transform,width,opacity]" : "motion-safe:transition-opacity"
        )}
        style={
          rect
            ? { width: rect.width, transform: `translate(${rect.left}px, -50%)` }
            : { width: 0 }
        }
      />
      {children}
    </nav>
  )
}
