"use client"

import { useEffect, useRef, useState } from "react"

import { BorderBeam } from "border-beam"
import { CheckIcon, CopyIcon, XIcon } from "lucide-react"

import { CHRISTMAS_SALE, copyText, dismissChristmasSale } from "@/lib/promo"
import { ORGANIZATION_URL as SHADCNDECK_URL } from "@/lib/seo"

import styles from "./christmas-sale-bar.module.css"

// Same banner as shadcndeck-landing's src/components/christmas-sale-bar.tsx. The differences: links are full
// URLs (they leave this app for the main site), and the reduced-motion check uses matchMedia directly instead of
// react-use, which this repo doesn't depend on.

const SNOWFLAKES = [
  { left: "2%", size: 2, duration: "7s", delay: "-2s" },
  { left: "7%", size: 3, duration: "9s", delay: "-4s" },
  { left: "13%", size: 2, duration: "8s", delay: "-6s" },
  { left: "20%", size: 3, duration: "8s", delay: "-3s" },
  { left: "28%", size: 2, duration: "10s", delay: "-7s" },
  { left: "38%", size: 2, duration: "9s", delay: "-2s" },
  { left: "61%", size: 2, duration: "10s", delay: "-6s" },
  { left: "73%", size: 2, duration: "8s", delay: "-4s" },
  { left: "81%", size: 3, duration: "9s", delay: "-7s" },
  { left: "87%", size: 2, duration: "10s", delay: "-3s" },
  { left: "93%", size: 3, duration: "8s", delay: "-5s" },
  { left: "97%", size: 2, duration: "9s", delay: "-1s" },
]

const offerLinkClass =
  "rounded-xs whitespace-nowrap underline decoration-white/40 underline-offset-3 transition-colors hover:decoration-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"

/** True when the visitor hasn't asked for reduced motion. False on the server and first render. */
function useMotionAllowed() {
  const [allowed, setAllowed] = useState(false)

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: no-preference)")
    const update = () => setAllowed(query.matches)

    update()
    query.addEventListener("change", update)

    return () => query.removeEventListener("change", update)
  }, [])

  return allowed
}

export function ChristmasSaleBar() {
  const animate = useMotionAllowed()
  const [copied, setCopied] = useState(false)
  const barRef = useRef<HTMLDivElement>(null)

  // Publish the bar's height so the sticky header can sit right below it
  useEffect(() => {
    const bar = barRef.current

    if (!bar) return

    const root = document.documentElement
    const updateOffset = () => root.style.setProperty("--sale-bar-height", `${bar.offsetHeight}px`)
    const observer = new ResizeObserver(updateOffset)

    updateOffset()
    observer.observe(bar)

    return () => {
      observer.disconnect()
      root.style.removeProperty("--sale-bar-height")
    }
  }, [])

  useEffect(() => {
    if (!copied) return

    const timer = window.setTimeout(() => setCopied(false), 1800)

    return () => window.clearTimeout(timer)
  }, [copied])

  return (
    <div
      ref={barRef}
      role="region"
      aria-label="Christmas Sale"
      className="sticky top-0 z-50 w-full bg-linear-to-r from-[#901825] via-[#ad232d] to-[#931b29] text-white [html[data-christmas-sale-hidden]_&]:hidden"
    >
      <BorderBeam
        aria-hidden="true"
        active={animate}
        size="md"
        colorVariant="colorful"
        strength={0.7}
        theme="dark"
        borderRadius={0}
        className="pointer-events-none"
        style={{ position: "absolute", inset: 0 }}
      >
        <div className="absolute inset-0 overflow-hidden motion-reduce:hidden">
          {SNOWFLAKES.map(({ left, size, duration, delay }) => (
            <span
              key={left}
              className={styles.flake}
              style={{ left, animationDuration: duration, animationDelay: delay }}
            >
              <span className="block rounded-full bg-white" style={{ width: size, height: size }} />
            </span>
          ))}
        </div>
      </BorderBeam>

      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-2 -translate-y-1/2 text-lg leading-none sm:left-4 sm:text-xl"
      >
        ☃️
      </span>
      <span
        aria-hidden="true"
        className={`${styles.candyCane} pointer-events-none absolute top-1/2 left-12 hidden -translate-y-1/2 rotate-18 lg:block`}
      />
      <span
        aria-hidden="true"
        className={`${styles.candyCane} pointer-events-none absolute right-2 bottom-3 scale-75 -rotate-18 sm:hidden lg:top-1/2 lg:right-14 lg:bottom-auto lg:block lg:-translate-y-1/2 lg:scale-100`}
      />

      <div className="relative mx-auto flex min-h-10 max-w-384 flex-col items-center justify-center gap-x-3 px-9 py-1.5 text-[13.65px] sm:flex-row sm:px-12 sm:py-1 lg:px-20">
        <p className="text-center leading-snug text-balance text-[#ffe9e8]">
          <span aria-hidden="true">🎁</span> A Christmas treat for your next build. Get{" "}
          <strong className="font-semibold whitespace-nowrap text-white">
            <span className="inline-block rounded-sm bg-[#ffdf72] px-1.5 py-0.5 leading-none font-bold text-[#461013]">
              {CHRISTMAS_SALE.percent}%
            </span>{" "}
            off on our
          </strong>{" "}
          <a href={`${SHADCNDECK_URL}/templates`} className={offerLinkClass}>
            all templates
          </a>{" "}
          and{" "}
          <span className="whitespace-nowrap">
            <a href={`${SHADCNDECK_URL}/all-access-bundle`} className={offerLinkClass}>
              All-Access Bundle
            </a>
            . <span aria-hidden="true">🎅</span>
          </span>
        </p>

        <span aria-hidden="true" className="hidden h-3 w-px shrink-0 bg-white/30 sm:block" />

        <button
          type="button"
          onClick={async () => {
            if (await copyText(CHRISTMAS_SALE.code)) setCopied(true)
          }}
          aria-label={`Copy coupon code ${CHRISTMAS_SALE.code}`}
          className="group inline-flex min-h-7 shrink-0 cursor-pointer items-center gap-1.5 rounded-sm whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <span className="text-[#ffe9e8]">Code</span>
          <span className="font-mono text-[12.6px] font-semibold underline decoration-white/40 underline-offset-3 group-hover:decoration-white">
            {CHRISTMAS_SALE.code}
          </span>
          {copied ? (
            <CheckIcon className="size-3.5" aria-hidden="true" />
          ) : (
            <CopyIcon className="size-3.5 text-[#ffe9e8]" aria-hidden="true" />
          )}
          <span className="sr-only" aria-live="polite">
            {copied ? "Code copied to clipboard" : ""}
          </span>
        </button>
      </div>

      <button
        type="button"
        onClick={dismissChristmasSale}
        aria-label="Dismiss Christmas Sale banner"
        className="absolute top-1 right-1 grid size-8 cursor-pointer place-items-center rounded-sm text-[#ffe9e8] transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-white sm:top-1/2 sm:right-2 sm:-translate-y-1/2"
      >
        <XIcon className="size-3.5" aria-hidden="true" />
      </button>
    </div>
  )
}
