import { StarPrompt } from "@/components/star-prompt"
import { getGitHubStars } from "@/lib/github-api"

/** Shared by /charts and every /charts/[type] page. The layout stays mounted
 * while visitors move between them, so the star prompt's timer counts from
 * when they first enter the charts section rather than restarting per page. */
export default async function ChartsLayout({ children }: { children: React.ReactNode }) {
  const stars = await getGitHubStars()

  return (
    <>
      {children}
      {stars !== null && <StarPrompt stars={stars} />}
    </>
  )
}
