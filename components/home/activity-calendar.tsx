"use client"

import { useCallback, useEffect, useRef, useState } from "react"

import {
  ContributionGraph,
  ContributionGraphBlock,
  ContributionGraphCalendar,
  ContributionGraphFooter,
  ContributionGraphLegend,
  ContributionGraphTotalCount,
} from "@/components/ui/contribution-graph"
import type { ActivityDay, ActivityFeed } from "@/lib/activity"

type HoveredDay = { count: number; label: string; x: number; y: number }

/** "Aug 26, 2026" from the ISO date the cell carries. */
function dayLabel(iso: string) {
  return new Date(`${iso}T00:00:00`).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  })
}

/** "2025-26" for a range that straddles new year, "2026" for one that doesn't. */
function rangeLabel(days: ActivityDay[]) {
  const first = days[0]?.date.slice(0, 4) ?? ""
  const last = days.at(-1)?.date.slice(0, 4) ?? ""
  return first === last ? first : `${first}-${last.slice(2)}`
}

/** A year of daily counts. `unit` is singular: "contribution". */
export function ActivityCalendar({
  feed,
  unit,
  label,
}: {
  feed: ActivityFeed
  unit: string
  label: string
}) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [hovered, setHovered] = useState<HoveredDay | null>(null)

  // Where the year does not fit, open on the latest weeks, not the oldest.
  useEffect(() => {
    const scroller = containerRef.current?.querySelector("[data-calendar]")
    if (scroller) scroller.scrollLeft = scroller.scrollWidth
  }, [feed])

  const handleCellHover = useCallback((event: React.MouseEvent) => {
    const cell = event.target as SVGRectElement
    const { date, count } = cell.dataset
    const container = containerRef.current
    if (!date || count === undefined || !container) {
      setHovered(null)
      return
    }

    // Positioned against the container, not the scrolling calendar, so
    // the tooltip stays put when the graph is scrolled sideways.
    const cellBox = cell.getBoundingClientRect()
    const containerBox = container.getBoundingClientRect()
    setHovered({
      count: Number(count),
      label: dayLabel(date),
      x: cellBox.left + cellBox.width / 2 - containerBox.left,
      y: cellBox.top - containerBox.top,
    })
  }, [])

  return (
    <div
      ref={containerRef}
      className="relative"
      onMouseLeave={() => setHovered(null)}
    >
      {hovered && (
        <div
          role="status"
          className="bg-foreground text-background pointer-events-none absolute z-20 -translate-x-1/2 -translate-y-full rounded-md px-2 py-1 text-xs font-medium whitespace-nowrap shadow-md"
          style={{ left: hovered.x, top: hovered.y - 6 }}
        >
          {hovered.count} {unit}
          {hovered.count === 1 ? "" : "s"} on {hovered.label}
        </div>
      )}

      <ContributionGraph
        className="mx-auto font-mono"
        data={feed.days}
        totalCount={feed.total}
        fontSize={11}
        blockSize={9}
        blockMargin={3}
        labels={{
          calendar: label,
          totalCount: `{{count}} ${unit}s in ${rangeLabel(feed.days)}`,
        }}
      >
        {/* One delegated listener rather than 370 per-cell handlers;
            every rect already carries its date and count as data-*. */}
        <ContributionGraphCalendar
          data-calendar
          className="no-scrollbar"
          onMouseOver={handleCellHover}
          onScroll={() => setHovered(null)}
        >
          {({ activity, dayIndex, weekIndex }) => (
            <ContributionGraphBlock
              activity={activity}
              dayIndex={dayIndex}
              weekIndex={weekIndex}
            />
          )}
        </ContributionGraphCalendar>

        <ContributionGraphFooter>
          <ContributionGraphTotalCount className="text-foreground" />
          <ContributionGraphLegend />
        </ContributionGraphFooter>
      </ContributionGraph>
    </div>
  )
}

export default ActivityCalendar
