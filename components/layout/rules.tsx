import { cn } from "@/lib/utils"

/**
 * The site's primary section break: one dashed line across the whole
 * viewport, crossing the dashed side rails so the page reads as a
 * drafting grid. Lines inside a section stop at the column's edges.
 */
export function HatchRule({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn(
        "section-rule border-line ml-[calc(50%-50vw)] w-screen shrink-0 border-t border-dashed",
        className
      )}
    />
  )
}

/**
 * A column-wide dashed line, for use between rows inside a section.
 */
export function ScreenRule({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn("border-line w-full border-t border-dashed", className)}
    />
  )
}

/**
 * A section's closing band ("See all …"). It draws only its top line;
 * the section break that follows closes it off.
 */
export function RuledRow({
  children,
  className,
}: {
  children?: React.ReactNode
  className?: string
}) {
  return (
    <div
      className={cn(
        "screen-line-top relative flex w-full items-center justify-center gap-2 px-4 py-2",
        className
      )}
    >
      {children}
    </div>
  )
}
