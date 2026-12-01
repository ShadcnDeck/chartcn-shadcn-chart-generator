// Server-side GitHub API calls. Only import this from server components: it
// reads GITHUB_TOKEN, which must never reach the browser.
import { unstable_cache } from "next/cache"

import { GITHUB_URL } from "@/lib/seo"

const REPO_API_URL = GITHUB_URL.replace("https://github.com/", "https://api.github.com/repos/")
const REVALIDATE_SECONDS = 6 * 60 * 60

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

/** Throws on any failure, so a bad response is never cached. When a refresh
 * throws, unstable_cache keeps returning the last good count; caching the
 * fetch itself would lose it whenever GitHub fails while a page revalidates. */
const fetchGitHubStars = unstable_cache(
  async (): Promise<number> => {
    const res = await fetch(REPO_API_URL, { headers: headers(), cache: "no-store" })
    if (!res.ok) throw new Error(`GitHub API responded with ${res.status}`)
    const data: { stargazers_count?: unknown } = await res.json()
    if (typeof data.stargazers_count !== "number") {
      throw new Error("GitHub API response has no star count")
    }
    return data.stargazers_count
  },
  ["github-stars", REPO_API_URL],
  { revalidate: REVALIDATE_SECONDS }
)

/** Stargazer count for the repo, refreshed every 6 hours. Returns null only
 * if GitHub fails and there is no cached count, so callers can omit it. */
export async function getGitHubStars(): Promise<number | null> {
  try {
    return await fetchGitHubStars()
  } catch {
    return null
  }
}
