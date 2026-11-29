// Pure helpers, safe for client components. API calls live in github-api.ts.

export function formatStars(count: number): string {
  return count >= 1000 ? `${(count / 1000).toFixed(1).replace(/\.0$/, "")}k` : String(count)
}

/** The star milestone to aim for: 100 until it's reached, then the next
 * multiple of 50 above the current count (100 -> 150, 180 -> 200, ...). */
export function nextStarGoal(stars: number): number {
  if (stars < 100) return 100
  return (Math.floor(stars / 50) + 1) * 50
}
