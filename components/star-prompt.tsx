"use client"

import { useEffect, useState } from "react"
import { Dialog } from "@base-ui/react/dialog"
import { Star, X } from "lucide-react"

import { GitHubIcon } from "@/components/github-icon"
import { buttonVariants } from "@/components/ui/button"
import { formatStars, nextStarGoal } from "@/lib/github"
import { GITHUB_URL } from "@/lib/seo"
import { cn } from "@/lib/utils"

/** How long someone stays in the /charts section before the prompt opens. */
const SHOW_AFTER_MS = 10_000
/** localStorage flag set the moment the prompt opens: it shows once per browser. */
const SEEN_KEY = "star-prompt:seen"

function hasSeen(): boolean {
  try {
    return localStorage.getItem(SEEN_KEY) !== null
  } catch {
    return true // storage blocked: we can't remember it, so never show it
  }
}

function markSeen() {
  try {
    localStorage.setItem(SEEN_KEY, "1")
  } catch {}
}

/** Confetti bits for the banner, as [x%, y%, chart color 1-5, rotation deg]. */
const CONFETTI: [number, number, number, number][] = [
  [8, 22, 1, 20], [18, 64, 3, -30], [27, 30, 5, 45], [12, 82, 4, 10],
  [73, 26, 2, -15], [84, 60, 1, 35], [92, 30, 4, -40], [78, 84, 5, 15],
  [36, 78, 2, 60], [63, 72, 3, -50],
]

/** A smiling, blinking star mascot. */
function HappyStar({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden className={className}>
      <defs>
        <linearGradient id="happy-star-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fde047" />
          <stop offset="100%" stopColor="#f59e0b" />
        </linearGradient>
      </defs>
      {/* A thick stroke in the fill gradient with round joins rounds the tips. */}
      <polygon
        points="50,12 62.3,37 89.9,41 70,60.5 74.7,88 50,75 25.3,88 30,60.5 10.1,41 37.7,37"
        fill="url(#happy-star-fill)"
        stroke="url(#happy-star-fill)"
        strokeWidth={8}
        strokeLinejoin="round"
      />
      <ellipse cx={40} cy={30} rx={5} ry={3} fill="white" opacity={0.55} transform="rotate(-30 40 30)" />
      <g className="motion-safe:animate-[star-blink_4s_ease-in-out_infinite] [transform-box:fill-box] origin-center">
        <ellipse cx={42} cy={51} rx={3.2} ry={4.6} fill="#422006" />
        <ellipse cx={58} cy={51} rx={3.2} ry={4.6} fill="#422006" />
        <circle cx={43} cy={49.5} r={1.1} fill="white" />
        <circle cx={59} cy={49.5} r={1.1} fill="white" />
      </g>
      <ellipse cx={34.5} cy={60} rx={4.5} ry={2.6} fill="#fb7185" opacity={0.55} />
      <ellipse cx={65.5} cy={60} rx={4.5} ry={2.6} fill="#fb7185" opacity={0.55} />
      <path d="M42 60 Q50 69 58 60" fill="none" stroke="#422006" strokeWidth={3} strokeLinecap="round" />
    </svg>
  )
}

/** Asks chart-page visitors to star the repo, showing progress toward the
 * next milestone (see `nextStarGoal`). Opens SHOW_AFTER_MS after entering
 * the /charts section (rendered by app/charts/layout.tsx), once per browser: it is marked seen as soon as it opens. */
export function StarPrompt({ stars }: { stars: number }) {
  const [open, setOpen] = useState(false)
  const [progressShown, setProgressShown] = useState(false)

  useEffect(() => {
    if (hasSeen()) return
    const timer = window.setTimeout(() => {
      // Re-check in case another tab showed it meanwhile.
      if (hasSeen()) return
      markSeen()
      setOpen(true)
    }, SHOW_AFTER_MS)
    return () => window.clearTimeout(timer)
  }, [])

  const goal = nextStarGoal(stars)
  const percent = Math.min(100, (stars / goal) * 100)
  const remaining = goal - stars

  return (
    <Dialog.Root
      open={open}
      onOpenChange={setOpen}
      onOpenChangeComplete={(isOpen) => setProgressShown(isOpen)}
    >
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-50 bg-black/40 backdrop-blur-[2px] transition-opacity duration-200 data-ending-style:opacity-0 data-starting-style:opacity-0" />
        <Dialog.Popup className="fixed top-1/2 left-1/2 z-50 w-[calc(100%-2rem)] max-w-md -translate-1/2 overflow-hidden rounded-2xl border bg-background shadow-2xl outline-none transition-[opacity,scale] duration-200 data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0">
          {/* Banner: a warm sunburst with confetti around a happy star. */}
          <div className="relative h-44 overflow-hidden bg-linear-to-br from-amber-100 via-orange-100 to-rose-100 dark:from-amber-950 dark:via-orange-950/70 dark:to-rose-950/70">
            <div
              aria-hidden
              className="absolute top-[42%] left-1/2 size-[40rem] -translate-1/2 rounded-full bg-[repeating-conic-gradient(rgba(251,191,36,0.22)_0deg_9deg,transparent_9deg_18deg)] mask-[radial-gradient(circle,black_10%,transparent_55%)] motion-safe:animate-[spin_60s_linear_infinite]"
            />
            {CONFETTI.map(([x, y, color, rotate], i) => (
              <span
                key={i}
                aria-hidden
                className="absolute h-3 w-1.5 rounded-full motion-safe:animate-[confetti-bob_3s_ease-in-out_infinite]"
                style={{
                  left: `${x}%`,
                  top: `${y}%`,
                  backgroundColor: `var(--chart-${color})`,
                  rotate: `${rotate}deg`,
                  animationDelay: `${(i % 5) * 0.4}s`,
                }}
              />
            ))}
            <div className="absolute top-4 left-1/2 -translate-x-1/2">
              <span aria-hidden className="absolute inset-2 rounded-full bg-amber-300/60 blur-2xl dark:bg-amber-400/40" />
              <HappyStar className="relative size-24 drop-shadow-[0_6px_10px_rgba(217,119,6,0.35)] motion-safe:animate-[star-float_3s_ease-in-out_infinite]" />
            </div>
            <span className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full border border-amber-300/60 bg-white/70 px-3 py-1 text-xs font-medium whitespace-nowrap text-amber-900 backdrop-blur-sm dark:border-amber-400/20 dark:bg-black/30 dark:text-amber-100">
              Open source · Free forever
            </span>
            <Dialog.Close
              aria-label="Close"
              className="absolute top-3 right-3 grid size-8 place-items-center rounded-full bg-black/5 text-foreground/70 transition-colors hover:bg-black/10 hover:text-foreground dark:bg-white/10 dark:hover:bg-white/20"
            >
              <X className="size-4" />
            </Dialog.Close>
          </div>

          <div className="flex flex-col gap-5 px-6 pt-6 pb-5 text-center">
            <div className="flex flex-col gap-2">
              <Dialog.Title className="text-2xl font-semibold tracking-tight">
                Help us reach <span className="text-amber-500">{goal.toLocaleString()}</span> stars
              </Dialog.Title>
              <Dialog.Description className="text-sm text-balance text-muted-foreground">
                If these charts saved you time, a star on GitHub takes a second and helps other
                developers find Chartcn.
              </Dialog.Description>
            </div>

            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between text-sm">
                <span className="inline-flex items-center gap-1.5 font-semibold tabular-nums">
                  <Star className="size-4 fill-amber-400 text-amber-400" />
                  {stars.toLocaleString()}
                </span>
                <span className="text-muted-foreground tabular-nums">{remaining} to go</span>
              </div>
              <div
                role="progressbar"
                aria-label="Stars toward goal"
                aria-valuemin={0}
                aria-valuemax={goal}
                aria-valuenow={stars}
                className="relative h-3 rounded-full bg-muted"
              >
                <div
                  className="absolute inset-y-0 left-0 rounded-full bg-linear-to-r from-amber-500 to-yellow-400 shadow-[0_0_10px_1px_rgba(251,191,36,0.55)] ease-out motion-safe:animate-[bar-glow_2.4s_ease-in-out_infinite] motion-safe:transition-[width] motion-safe:duration-1000"
                  style={{ width: progressShown ? `${percent}%` : "0%" }}
                >
                  <span aria-hidden className="absolute inset-0 overflow-hidden rounded-full">
                    <span className="absolute inset-y-0 -left-1/2 w-1/2 bg-linear-to-r from-transparent via-white/70 to-transparent motion-safe:animate-[bar-shimmer_2.4s_ease-in-out_infinite]" />
                  </span>
                  <Star className="absolute top-1/2 -right-2 size-5 -translate-y-1/2 fill-amber-400 text-amber-500 drop-shadow-[0_0_6px_rgba(251,191,36,0.9)]" />
                </div>
              </div>
            </div>
          </div>

          <div className="border-t px-6 py-4">
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noreferrer"
              onClick={() => setOpen(false)}
              className={cn(
                buttonVariants({ size: "lg" }),
                "h-11 w-full gap-2 rounded-xl bg-neutral-950 text-white hover:bg-neutral-800 dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200"
              )}
            >
              <GitHubIcon className="size-4" />
              <Star className="size-4 transition-transform duration-300 ease-out group-hover/button:scale-110 group-hover/button:rotate-[24deg]" />
              Star on GitHub
              <span className="ms-1 rounded-md bg-white/15 px-1.5 py-0.5 text-xs tabular-nums dark:bg-neutral-950/10">
                {formatStars(stars)}
              </span>
            </a>
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
