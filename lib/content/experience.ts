export type Experience = {
  id: string
  company: string
  role?: string
  location?: string
  /** Rendered as "start - end"; omit `end` for an ongoing role. */
  period?: { start: string; end?: string }
  /** Without one, the row shows the company's initial instead. */
  logo?: string
  website?: string
  isCurrent?: boolean
}

/** Newest start date first. */
export const experiences: Experience[] = [
  {
    id: "7pinfomedia",
    company: "7P Infomedia",
    role: "Full Stack Developer",
    location: "Pune",
    // Start taken from the first Voxton commits - confirm against LinkedIn.
    period: { start: "Jun 2026" },
    logo: "/logos/7pinfomedia.png",
    website: "https://7pinfomedia.com/index.html",
    isCurrent: true,
  },
  {
    id: "lumenith",
    company: "Lumenith Technology",
    role: "Full Stack Developer & Graphic Designer",
    location: "Pune - Remote",
    period: { start: "Dec 2025", end: "Mar 2026" },
    logo: "/logos/lumenith.png",
    website: "https://www.lumenith.com/",
  },
  {
    // TODO: add role and location.
    id: "lic",
    company: "LIC",
    period: { start: "Sep 2024" },
    logo: "/logos/lic.png",
    website: "https://licindia.in/",
    isCurrent: true,
  },
  {
    id: "thoughtbliss",
    company: "Thought Bliss Solutions",
    role: "Python Developer Intern",
    location: "Pune - Remote",
    period: { start: "May 2024", end: "Jul 2024" },
    logo: "/logos/thoughtbliss.png",
    website: "https://www.thoughtblisssolutions.com/",
  },
]
