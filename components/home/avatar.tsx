import Image from "next/image"

import { profile } from "@/lib/content/profile"

/**
 * The portrait in a double frame. The outer ring picks up the crown's
 * gold so the drawing and the theme read as one piece.
 */
export function Avatar() {
  return (
    <div className="border-gold/40 w-fit rounded-[8px] border p-[2.7px]">
      <div className="border-border relative box-border size-14 overflow-hidden rounded-[7px] border bg-[var(--paper)] p-0.5 select-none sm:size-20 md:size-21">
        <Image
          src={profile.avatar}
          alt={`${profile.name} - ${profile.title}`}
          width={168}
          height={168}
          priority
          className="box-border size-full rounded-[5px] object-cover"
        />
      </div>
    </div>
  )
}

export default Avatar
