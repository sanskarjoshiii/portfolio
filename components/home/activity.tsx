"use client"

import { useEffect, useState } from "react"
import { LoaderIcon } from "lucide-react"

import { ActivityCalendar } from "@/components/home/activity-calendar"
import { GitHubIcon, LeetCodeIcon } from "@/components/icons/brand"
import { SectionHeading } from "@/components/layout/section-heading"
import type { ActivityFeed } from "@/lib/activity"
import { links } from "@/lib/content/profile"
import { sectionIds } from "@/lib/content/site"
import { cn } from "@/lib/utils"

const sources = [
  {
    id: "github",
    name: "GitHub",
    href: links.github,
    icon: GitHubIcon,
    endpoint: "/api/github",
    unit: "contribution",
  },
  {
    id: "leetcode",
    name: "LeetCode",
    href: links.leetcode,
    icon: LeetCodeIcon,
    endpoint: "/api/leetcode",
    unit: "submission",
  },
] as const

type Source = (typeof sources)[number]
/** Missing while loading, null once it has failed. */
type Feeds = Partial<Record<Source["id"], ActivityFeed | null>>

function SourceBlock({
  source,
  feed,
  className,
}: {
  source: Source
  feed?: ActivityFeed
  className?: string
}) {
  return (
    <div className={cn("px-4 py-5", className)}>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
        <h3 className="text-[15px] leading-snug font-semibold">
          <a
            href={source.href}
            target="_blank"
            rel="noopener noreferrer"
            className="focus-visible:ring-ring/50 inline-flex items-center gap-2 rounded-sm outline-none focus-visible:ring-[3px]"
          >
            <source.icon className="size-4 shrink-0" />
            <span className="link-underline">{source.name}</span>
          </a>
        </h3>
        {feed && (
          <p className="text-muted-foreground text-xs tabular-nums">
            {feed.stats.join(" • ")}
          </p>
        )}
      </div>

      {feed ? (
        <ActivityCalendar
          feed={feed}
          unit={source.unit}
          label={`${source.name} activity over the past year`}
        />
      ) : (
        // As tall as a loaded calendar, so the page below does not jump.
        <div className="flex h-[125px] items-center justify-center">
          <LoaderIcon
            className="text-foreground animate-spin"
            aria-label={`Loading ${source.name} activity`}
          />
        </div>
      )}
    </div>
  )
}

/**
 * A year of GitHub and LeetCode activity. Each source loads on its own and
 * drops out if its feed is down; with neither, the section goes too, rather
 * than showing an error a visitor cannot act on.
 */
export function ActivitySection() {
  const [feeds, setFeeds] = useState<Feeds>({})

  useEffect(() => {
    const controller = new AbortController()

    const load = async ({ id, endpoint }: Source) => {
      let feed: ActivityFeed | null = null
      try {
        const response = await fetch(endpoint, { signal: controller.signal })
        if (response.ok) feed = await response.json()
      } catch {
        // Left null: the source is hidden below.
      }
      if (!controller.signal.aborted) {
        setFeeds((current) => ({ ...current, [id]: feed }))
      }
    }

    for (const source of sources) void load(source)
    return () => controller.abort()
  }, [])

  const visible = sources.filter((source) => feeds[source.id] !== null)
  if (visible.length === 0) return null

  return (
    <section aria-labelledby={sectionIds.activity}>
      <SectionHeading id={sectionIds.activity}>Activity</SectionHeading>
      {visible.map((source, index) => (
        <SourceBlock
          key={source.id}
          source={source}
          feed={feeds[source.id] ?? undefined}
          className={index > 0 ? "screen-line-top" : undefined}
        />
      ))}
    </section>
  )
}

export default ActivitySection
