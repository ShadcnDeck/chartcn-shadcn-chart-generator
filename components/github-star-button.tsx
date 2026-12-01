import { Star } from "lucide-react"

import { GitHubIcon } from "@/components/github-icon"
import { buttonVariants } from "@/components/ui/button"
import { formatStars } from "@/lib/github"
import { getGitHubStars } from "@/lib/github-api"
import { GITHUB_URL } from "@/lib/seo"
import { cn } from "@/lib/utils"

const sizes = {
  // Inner heights are the Button's h-8 / h-9 minus the 1px border on each side.
  default: { inner: "h-[30px]", label: "hidden sm:inline", text: "Star" },
  lg: { inner: "h-[34px] px-3", label: "", text: "Star on GitHub" },
}

/** GitHub link with a live star count inside a spinning rainbow border
 * (`.animated-border` in globals.css). Every page shares one cached star
 * count, so rendering this in several places adds no extra GitHub requests. */
export async function GitHubStarButton({ size = "default" }: { size?: keyof typeof sizes }) {
  const stars = await getGitHubStars()
  const s = sizes[size]

  return (
    <span className="animated-border inline-flex rounded-lg p-px">
      <a
        href={GITHUB_URL}
        target="_blank"
        rel="noreferrer"
        aria-label={stars === null ? "Star on GitHub" : `Star on GitHub, ${stars} stars`}
        className={cn(
          buttonVariants({ variant: "outline", size }),
          s.inner,
          "border-0 bg-background dark:bg-background dark:hover:bg-muted",
          stars !== null && "pe-0"
        )}
      >
        <GitHubIcon className="size-4" />
        <span className={s.label}>{s.text}</span>
        {stars !== null && (
          <span className="relative ms-1 inline-flex h-full items-center gap-1 px-2 text-xs font-medium text-muted-foreground tabular-nums before:absolute before:inset-y-0 before:left-0 before:w-px before:bg-border">
            <Star aria-hidden className="size-3 fill-chart-4 text-chart-4 transition-transform duration-300 ease-out group-hover/button:scale-125 group-hover/button:rotate-[24deg]" />
            {formatStars(stars)}
          </span>
        )}
      </a>
    </span>
  )
}
