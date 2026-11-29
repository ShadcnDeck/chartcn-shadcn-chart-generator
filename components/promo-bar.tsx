"use client"

import { ArrowRight, X } from "lucide-react"

import { PROMO_DISMISS_KEY, PROMO_DISMISSED_CLASS } from "@/lib/promo"
import { ORGANIZATION_URL as SHADCNDECK_URL } from "@/lib/seo"

const DEAL_URL = `${SHADCNDECK_URL}/all-access-bundle`
const ADMIN_TEMPLATE_URL = `${SHADCNDECK_URL}/templates/admindeck-shadcn-admin-dashboard-template`

export function PromoBar() {
  const dismiss = () => {
    document.documentElement.classList.add(PROMO_DISMISSED_CLASS)
    try {
      localStorage.setItem(PROMO_DISMISS_KEY, "1")
    } catch {}
  }

  return (
    <div
      data-promo-bar
      className="relative w-full bg-foreground text-background"
    >
      <div className="mx-auto flex min-h-10 max-w-350 flex-wrap items-center justify-center gap-x-3 gap-y-1 px-10 py-2 text-center text-sm min-[1800px]:max-w-384">
        <p>
          <span aria-hidden>🎉 </span>
          <strong className="font-semibold">Black Friday:</strong> 40% OFF sitewide with code{" "}
          <code className="rounded bg-background/15 px-1.5 py-0.5 font-mono text-xs font-semibold">
            BLACKFRIDAY40
          </code>
          <span className="hidden md:inline">
            {" "}
            · New:{" "}
            <a href={ADMIN_TEMPLATE_URL} className="underline underline-offset-2 hover:opacity-80">
              AdminDeck admin dashboard template
            </a>{" "}
            just launched
          </span>
        </p>
        <a
          href={DEAL_URL}
          className="inline-flex items-center gap-1 rounded-full bg-background px-3 py-0.5 text-xs font-medium text-foreground transition-opacity hover:opacity-90"
        >
          Get the deal
          <ArrowRight className="size-3" />
        </a>
      </div>
      <button
        type="button"
        onClick={dismiss}
        aria-label="Dismiss announcement"
        className="absolute top-1/2 right-2 -translate-y-1/2 rounded p-1 opacity-70 transition-opacity hover:opacity-100 sm:right-4"
      >
        <X className="size-4" />
      </button>
    </div>
  )
}
