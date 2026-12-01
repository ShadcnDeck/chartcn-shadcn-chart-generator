import type { ComponentProps } from "react"
import NextLink from "next/link"

import { BASE_PATH } from "@/lib/seo"

type LinkProps = Omit<ComponentProps<"a">, "href"> & { href: string }

/** Internal link for this app. Use it instead of next/link.
 *
 * - Prefetching is off. Every request to shadcndeck.com/chartcn that reaches
 *   Vercel passes through two projects, and the landing site's rewrite
 *   returns 404 for many prefetch requests.
 * - Links to "/" load the full page. That rewrite also returns 404 for the
 *   home page's client-navigation data, so a client navigation would waste a
 *   request before falling back to a full load anyway. */
export function Link({ href, ...props }: LinkProps) {
  if (href === "/") return <a href={BASE_PATH} {...props} />

  return <NextLink href={href} prefetch={false} {...props} />
}
