export const profile = {
  name: "Sanskar Joshi",
  handle: "sanskarjoshiii",
  /** Mixed case: the script's capitals are not drawn to join up. */
  wordmark: "Sanskar",
  title: "Full Stack Developer",
  /** Rotated by the hero typewriter. */
  roles: ["Full Stack Developer", "Visual Designer", "Sketch Artist"],
  location: "Pune, India",
  timezone: "Asia/Kolkata",
  avatar: "/sanskar.jpg",
  email: "premajoshi1100@gmail.com",
  resumeUrl: "/resume.pdf",
  /**
   * A scheduling link (Calendly, Cal.com). Every "book a call" button is
   * hidden while this is empty, so set it and they all appear.
   */
  calendlyUrl: "" as string,
  availability: "Open to internships & freelance work",
} as const

/** Public profiles, in one place so every page links the same accounts. */
export const links = {
  github: "https://github.com/sanskarjoshiii/",
  linkedin: "https://www.linkedin.com/in/sanskar-joshi-4716a6243/",
  x: "https://x.com/sanskar_joshi_",
  xHandle: "@sanskar_joshi_",
  leetcode: "https://leetcode.com/u/sanskarjoshiii/",
  youtube: "https://www.youtube.com/@SanskarJoshiArts",
  youtubeHandle: "@SanskarJoshiArts",
  instagram: "https://www.instagram.com/sanskar_joshiii_/",
} as const

/**
 * The About list. `strong` fragments are rendered as emphasised,
 * underlined spans - the same treatment the headline keywords get.
 */
export const bio: { text: string; strong?: string[] }[] = [
  {
    text: "I’m Sanskar - exploring Full Stack Development & DSA, designing visuals, and bringing ideas to life through Sketch Art.",
    strong: ["Full Stack Development & DSA", "Sketch Art"],
  },
  {
    text: "I build products end-to-end with a real-world use for each, always ready to try new ideas and experiences.",
    strong: ["end-to-end"],
  },
]

export type SocialLink = {
  name: string
  href: string
  /** External links open in a new tab and get rel=noopener. */
  isExternal: boolean
  icon: "resume" | "mail" | "github" | "linkedin" | "leetcode" | "youtube"
}

export const socialLinks: SocialLink[] = [
  { name: "Resume", href: profile.resumeUrl, isExternal: true, icon: "resume" },
  { name: "GitHub", href: links.github, isExternal: true, icon: "github" },
  { name: "LinkedIn", href: links.linkedin, isExternal: true, icon: "linkedin" },
  { name: "LeetCode", href: links.leetcode, isExternal: true, icon: "leetcode" },
  { name: "YouTube", href: links.youtube, isExternal: true, icon: "youtube" },
  {
    name: "Email",
    href: `mailto:${profile.email}`,
    isExternal: false,
    icon: "mail",
  },
]
