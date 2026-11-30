import { NextResponse } from "next/server"

import {
  ACTIVITY_CACHE_HEADERS,
  UPSTREAM_TIMEOUT_MS,
  type ActivityDay,
  type ActivityFeed,
} from "@/lib/activity"
import { profile } from "@/lib/content/profile"

export const dynamic = "force-dynamic"

/** The GraphQL calendar reports quartile names; the graph wants 0-4. */
const LEVELS: Record<string, number> = {
  NONE: 0,
  FIRST_QUARTILE: 1,
  SECOND_QUARTILE: 2,
  THIRD_QUARTILE: 3,
  FOURTH_QUARTILE: 4,
}

// No from/to on purpose. Omitting the range makes GitHub use its own
// trailing year in the account's timezone - the identical window
// github.com/<login> renders, so the totals always agree.
const QUERY = `
  query($login: String!) {
    user(login: $login) {
      contributionsCollection {
        contributionCalendar {
          weeks {
            contributionDays { date contributionCount contributionLevel }
          }
        }
      }
    }
  }
`

type ApiDay = {
  date: string
  contributionCount: number
  contributionLevel: string
}

/** The official API. Needs a token. */
async function fromApi(login: string, token: string): Promise<ActivityDay[]> {
  const res = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ query: QUERY, variables: { login } }),
    cache: "no-store",
    signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
  })
  if (!res.ok) throw new Error(`GitHub API responded ${res.status}`)

  const json = await res.json()
  const weeks: { contributionDays: ApiDay[] }[] | undefined =
    json?.data?.user?.contributionsCollection?.contributionCalendar?.weeks
  if (!weeks?.length) throw new Error("GitHub API returned no calendar")

  return weeks.flatMap((week) =>
    week.contributionDays.map((day) => ({
      date: day.date,
      count: day.contributionCount,
      level: LEVELS[day.contributionLevel] ?? 0,
    }))
  )
}

function attribute(tag: string, name: string) {
  return tag.match(new RegExp(`\\s${name}="([^"]*)"`))?.[1]
}

/**
 * The calendar fragment a public profile page loads. No token needed, but
 * it is markup rather than an API, so anything unexpected throws: no graph
 * is better than a wrong one. Each cell's count is only in its tooltip.
 */
async function fromProfile(login: string): Promise<ActivityDay[]> {
  const res = await fetch(
    `https://github.com/users/${encodeURIComponent(login)}/contributions`,
    {
      headers: { "X-Requested-With": "XMLHttpRequest" },
      cache: "no-store",
      signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
    }
  )
  if (!res.ok) throw new Error(`GitHub profile responded ${res.status}`)
  const html = await res.text()

  const tooltips = new Map<string, string>()
  for (const [, id, text] of html.matchAll(
    /<tool-tip\b[^>]*\sfor="([^"]+)"[^>]*>\s*([^<]*)/g
  )) {
    tooltips.set(id, text)
  }

  const days = [...html.matchAll(/<td\b[^>]*\sdata-date="[^>]*>/g)].map(
    ([tag]) => {
      const date = attribute(tag, "data-date")
      const level = Number(attribute(tag, "data-level"))
      const count = tooltips
        .get(attribute(tag, "id") ?? "")
        ?.match(/^(No|[\d,]+) contributions?\b/)?.[1]

      if (!date || !count || !(level >= 0 && level <= 4)) {
        throw new Error("GitHub calendar markup has changed")
      }
      return {
        date,
        level,
        count: count === "No" ? 0 : Number(count.replaceAll(",", "")),
      }
    }
  )
  if (days.length < 365) throw new Error("GitHub calendar is incomplete")

  // The table is laid out by weekday, not by date.
  return days.sort((a, b) => a.date.localeCompare(b.date))
}

export async function GET() {
  const login = process.env.GITHUB_USERNAME || profile.handle
  const token = process.env.GITHUB_TOKEN

  try {
    const days = token
      ? await fromApi(login, token).catch((error) => {
          // An expired token should not take the graph down with it.
          console.error("GitHub API failed, using public profile:", error)
          return fromProfile(login)
        })
      : await fromProfile(login)

    const feed: ActivityFeed = {
      total: days.reduce((sum, day) => sum + day.count, 0),
      days,
      stats: [`${days.filter((day) => day.count > 0).length} active days`],
    }
    return NextResponse.json(feed, { headers: ACTIVITY_CACHE_HEADERS })
  } catch (error) {
    console.error("GitHub activity failed:", error)
    return NextResponse.json(
      { error: "GitHub activity is unavailable." },
      { status: 502 }
    )
  }
}
