import { GitHubStarButton } from "@/components/github-star-button"
import { Link } from "@/components/link"
import { NavHighlight } from "@/components/nav-highlight"
import { ChristmasSaleBar } from "@/components/christmas-sale-bar"
import { ShadcnDeckLogo } from "@/components/shadcndeck-logo"
import { ThemeToggle } from "@/components/theme-toggle"
import { badgeVariants } from "@/components/ui/badge"
import { currentVersion } from "@/lib/changelog"
import { ORGANIZATION_URL as SHADCNDECK_URL } from "@/lib/seo"
import { cn } from "@/lib/utils"

const navLinkClass =
  "relative inline-flex h-8 items-center rounded-lg px-3 text-sm text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"

const shadcndeckLinks = [
  { label: "Templates", href: `${SHADCNDECK_URL}/templates` },
  { label: "Admin Templates", href: `${SHADCNDECK_URL}/templates/shadcn-admin-dashboard` },
  { label: "Blog", href: `${SHADCNDECK_URL}/blog` },
]

export function SiteHeader() {
  return (
    <>
    <ChristmasSaleBar />
    <header className="sticky top-(--sale-bar-height,0px) z-40 flex min-h-16 w-full shrink-0 items-center justify-center border-b bg-background/60 backdrop-blur-sm">
      <div className="mx-auto flex h-full w-full max-w-350 items-center px-4 min-[1800px]:max-w-384 sm:px-6">
        <div className="flex w-full items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Link href="/" aria-label="Chartcn home">
              <ShadcnDeckLogo className="size-8 text-foreground" />
            </Link>
            <span className="flex items-baseline gap-1.5 whitespace-nowrap">
              <Link href="/" className="text-2xl font-semibold tracking-tight">
                Chartcn
              </Link>
              <a
                href={SHADCNDECK_URL}
                className="hidden text-base text-muted-foreground transition-colors hover:text-foreground hover:underline sm:inline"
              >
                by ShadcnDeck
              </a>
            </span>
            <Link
              href="/changelog"
              title="View version history"
              className={cn(badgeVariants({ variant: "outline" }), "hidden font-mono sm:inline-flex")}
            >
              v{currentVersion}
            </Link>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <NavHighlight className="flex items-center">
              <Link href="/charts" data-nav-item className={navLinkClass}>
                Charts
              </Link>
              {shadcndeckLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  data-nav-item
                  className={cn(navLinkClass, "hidden lg:inline-flex")}
                >
                  {link.label}
                </a>
              ))}
            </NavHighlight>

            <GitHubStarButton />
          </div>

          <div className="flex items-center">
            <ThemeToggle />
          </div>
        </div>
      </div>
    </header>
    </>
  )
}
