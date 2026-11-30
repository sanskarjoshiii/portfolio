/** One calendar cell. `date` is ISO (yyyy-mm-dd); `level` runs 0-4. */
export type ActivityDay = { date: string; count: number; level: number }

/** The shape both activity routes return, so one calendar renders either. */
export type ActivityFeed = {
  total: number
  /** Oldest first. */
  days: ActivityDay[]
  /** Short facts shown beside the source's name. */
  stats: string[]
}

/** Give up on a slow upstream rather than hold the visitor's spinner. */
export const UPSTREAM_TIMEOUT_MS = 8000

/**
 * Fifteen minutes at the CDN, then up to a day of serving the last good
 * copy while it refreshes. `max-age=0` keeps browsers from holding their
 * own copy on top of that.
 */
export const ACTIVITY_CACHE_HEADERS = {
  "Cache-Control":
    "public, max-age=0, s-maxage=900, stale-while-revalidate=86400",
}
