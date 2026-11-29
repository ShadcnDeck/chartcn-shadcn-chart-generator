// Server-side GitHub API calls. Only import this from server components: it
// reads GITHUB_TOKEN, which must never reach the browser.
import { GITHUB_URL } from "@/lib/seo"

const REPO_API_URL = GITHUB_URL.replace("https://github.com/", "https://api.github.com/repos/")
const REVALIDATE_SECONDS = 3600

/** Optional read-only token (no scopes needed for a public repo). It raises
 * the API rate limit from 60 to 5,000 requests an hour; everything works
 * without it. */
function headers(): HeadersInit {
  const token = process.env.GITHUB_TOKEN
  return {
    Accept: "application/vnd.github+json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  }
}

/** Stargazer count for the repo, cached for an hour. Returns null on any
 * failure (rate limit, network) so callers just omit the count. */
export async function getGitHubStars(): Promise<number | null> {
  try {
    const res = await fetch(REPO_API_URL, {
      headers: headers(),
      next: { revalidate: REVALIDATE_SECONDS },
    })
    if (!res.ok) return null
    const data: { stargazers_count?: unknown } = await res.json()
    return typeof data.stargazers_count === "number" ? data.stargazers_count : null
  } catch {
    return null
  }
}
