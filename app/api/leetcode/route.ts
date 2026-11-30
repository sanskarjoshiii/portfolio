import { NextResponse } from "next/server"

import {
  ACTIVITY_CACHE_HEADERS,
  UPSTREAM_TIMEOUT_MS,
  type ActivityDay,
  type ActivityFeed,
} from "@/lib/activity"
import { profile } from "@/lib/content/profile"

export const dynamic = "force-dynamic"

// A trailing year spans two calendar years, so both are fetched.
const QUERY = `
  query($username: String!, $previous: Int!, $current: Int!) {
    matchedUser(username: $username) {
      submitStatsGlobal { acSubmissionNum { difficulty count } }
      previous: userCalendar(year: $previous) { submissionCalendar }
      current: userCalendar(year: $current) { submissionCalendar }
    }
  }
`

type LeetCodeUser = {
  submitStatsGlobal: {
    acSubmissionNum: { difficulty: string; count: number }[]
  }
  /** JSON string of UTC-midnight timestamps (seconds) to submissions. */
  previous: { submissionCalendar: string }
  current: { submissionCalendar: string }
}

/** LeetCode gives counts but no levels. */
function levelFor(count: number) {
  if (count === 0) return 0
  if (count === 1) return 1
  if (count <= 3) return 2
  if (count <= 6) return 3
  return 4
}

function isoDate(date: Date) {
  return date.toISOString().slice(0, 10)
}

/** Every day of the trailing year in UTC, from a Sunday like GitHub's. */
function trailingYear(now: Date, counts: Map<string, number>): ActivityDay[] {
  const today = isoDate(now)
  const cursor = new Date(`${today}T00:00:00Z`)
  cursor.setUTCFullYear(cursor.getUTCFullYear() - 1)
  cursor.setUTCDate(cursor.getUTCDate() - cursor.getUTCDay())

  const days: ActivityDay[] = []
  while (isoDate(cursor) <= today) {
    const date = isoDate(cursor)
    const count = counts.get(date) ?? 0
    days.push({ date, count, level: levelFor(count) })
    cursor.setUTCDate(cursor.getUTCDate() + 1)
  }
  return days
}

function longestStreak(days: ActivityDay[]) {
  let longest = 0
  let run = 0
  for (const day of days) {
    run = day.count > 0 ? run + 1 : 0
    longest = Math.max(longest, run)
  }
  return longest
}

export async function GET() {
  const username = process.env.LEETCODE_USERNAME || profile.handle
  const now = new Date()
  const year = now.getUTCFullYear()

  try {
    const res = await fetch("https://leetcode.com/graphql", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Referer: "https://leetcode.com/",
      },
      body: JSON.stringify({
        query: QUERY,
        variables: { username, previous: year - 1, current: year },
      }),
      cache: "no-store",
      signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
    })
    if (!res.ok) throw new Error(`LeetCode responded ${res.status}`)

    const json = await res.json()
    const user: LeetCodeUser | null | undefined = json?.data?.matchedUser
    if (!user) throw new Error("LeetCode returned no profile")

    const counts = new Map<string, number>()
    for (const calendar of [user.previous, user.current]) {
      const entries: Record<string, number> = JSON.parse(
        calendar.submissionCalendar
      )
      for (const [seconds, count] of Object.entries(entries)) {
        counts.set(isoDate(new Date(Number(seconds) * 1000)), count)
      }
    }

    const days = trailingYear(now, counts)
    const solved = user.submitStatsGlobal.acSubmissionNum.find(
      (entry) => entry.difficulty === "All"
    )?.count

    const feed: ActivityFeed = {
      total: days.reduce((sum, day) => sum + day.count, 0),
      days,
      stats: [
        ...(solved === undefined ? [] : [`${solved} solved`]),
        `${longestStreak(days)}-day best streak`,
      ],
    }
    return NextResponse.json(feed, { headers: ACTIVITY_CACHE_HEADERS })
  } catch (error) {
    console.error("LeetCode activity failed:", error)
    return NextResponse.json(
      { error: "LeetCode activity is unavailable." },
      { status: 502 }
    )
  }
}
