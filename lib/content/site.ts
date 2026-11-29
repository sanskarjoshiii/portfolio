import { links, profile } from "./profile"
import ogImage from "@/public/og-image.png"

/**
 * The canonical origin. Set NEXT_PUBLIC_SITE_URL once you have a custom
 * domain; until then Vercel's production URL is used, and localhost in
 * development.
 */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000")
).replace(/\/$/, "")

export const socialPreviewTitle = `${profile.name} - Full Stack Developer | Designer | Sketch Artist`
export const socialPreviewDescription =
  "Sanskar Joshi builds full-stack products end-to-end with a real-world use for each - and designs visuals and sketches on the side."
export const socialPreviewImage = {
  // Next.js includes a content hash in the URL so image updates get a fresh cache key.
  url: `${siteUrl}${ogImage.src}`,
  width: ogImage.width,
  height: ogImage.height,
  alt: `${profile.name}'s portfolio`,
}

export const navLinks = [
  { name: "Projects", href: "/projects" },
  { name: "Contact", href: "/contact" },
]

/** In-page anchors, kept in one place so the nav and the sections agree. */
export const sectionIds = {
  about: "about",
  connect: "connect",
  experience: "experience",
  projects: "projects",
  stack: "stack",
  activity: "activity",
  achievements: "achievements",
  contact: "contact",
} as const

export const footer = {
  text: "Designed and developed by",
  developer: profile.name,
  developerHref: links.github,
  note: "Built in the open.",
}
