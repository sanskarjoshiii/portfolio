import Link from "next/link"
import { ArrowLeft } from "lucide-react"

import { HatchRule } from "@/components/layout/rules"

/**
 * The row every sub-page opens with: the way back, and whatever control
 * the page needs. The title is not drawn - the navbar already marks the
 * current page - but stays in the markup for search and screen readers.
 */
export function PageHeader({
  title,
  action,
}: {
  title: string
  action?: React.ReactNode
}) {
  return (
    <>
      {/* No rule on top: the navbar already draws that line. */}
      <h1 className="sr-only">{title}</h1>
      <div className="flex items-center justify-between gap-3 p-2">
        <Link
          href="/"
          className="text-muted-foreground hover:text-foreground focus-visible:ring-ring/50 inline-flex h-7 shrink-0 items-center gap-2 rounded-md px-1 text-sm font-medium outline-none transition-colors focus-visible:ring-[3px]"
        >
          <ArrowLeft className="size-4" aria-hidden />
          Home
        </Link>
        {action}
      </div>
      <HatchRule />
    </>
  )
}

export default PageHeader
