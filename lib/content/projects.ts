export type Project = {
  slug: string
  title: string
  subheading?: string
  description: string
  image: string
  /** Optional clip played on hover, with `image` as the poster frame. */
  video?: string
  /** Both optional: a private repo with no deployment shows neither. */
  links: { website?: string; github?: string }
  technologies: string[]
  status: "live" | "building"
}

/**
 * Order matters: the home page shows the first two, and the projects
 * page lists all of them.
 */
export const projects: Project[] = [
  {
    slug: "emberflow",
    title: "EmberFlow",
    subheading: "Carbon-aware inference routing",
    description:
      "For every question, EmberFlow either reuses a cached answer it can trust or routes it to the inference node on the cleanest power grid that still answers fast enough - one policy across 15 nodes in India's five grid zones, with wrong reuses and latency both kept in bounds.",
    image: "/projects/emberflow.webp",
    links: {},
    technologies: ["Python", "FastAPI", "React", "LLMs", "Ollama"],
    status: "building",
  },
  {
    slug: "bolo-studio",
    title: "Bolo Studio",
    subheading: "Speak once. Ship everywhere.",
    description:
      "Speak a content idea and AI agents write, design, cut reels and brand-check it; the client approves on Telegram and it is scheduled to Instagram, Facebook, LinkedIn and YouTube. Built for the Flip the Switch hackathon.",
    image: "/projects/bolo-studio.webp",
    links: {
      website: "https://studio.kmrnx.me/",
      github: "https://github.com/sanskarjoshiii/bolo-studio",
    },
    technologies: ["TypeScript", "Node.js", "LLMs", "Playwright", "Docker"],
    status: "live",
  },
  {
    slug: "kaizen",
    title: "Kaizen",
    subheading: "Find the change that broke production",
    description:
      "A FalkorDB knowledge graph of a repository's commits, functions and call paths, walked from a failing stack trace back to the commit that caused it - then reported in Slack, with a verified revert waiting on human approval.",
    image: "/projects/kaizen.webp",
    links: { github: "https://github.com/akkki007/kaizen" },
    technologies: ["Python", "TypeScript", "React", "Docker"],
    status: "building",
  },
  {
    slug: "panchayatx",
    title: "PanchayatX",
    subheading: "A digital Gram Panchayat",
    description:
      "One place where a villager can see how public money was spent, get the papers they need, and raise a complaint and follow it until it is fixed - in English, Marathi or Hindi. Runs for Chandgaon Gram Panchayat.",
    image: "/projects/panchayatx.webp",
    links: {
      website: "https://panchayatx.vercel.app/",
      github: "https://github.com/sanskarjoshiii/digital-grampanchayat",
    },
    technologies: ["Next.js", "JavaScript", "MongoDB", "TailwindCSS"],
    status: "live",
  },
  {
    slug: "clearsky",
    title: "clearsky",
    subheading: "Stop stubble fires before they start",
    description:
      "A WhatsApp-first logistics system for paddy straw: a farmer sends one voice note, an AI agent books the nearest baler before the sowing deadline and routes the straw to the best buyer. Built on AWS for Environmental Hacks.",
    image: "/projects/clearsky.webp",
    links: { github: "https://github.com/sanskarjoshiii/clearsky" },
    technologies: ["Python", "TypeScript", "AWS", "LLMs"],
    status: "live",
  },
  {
    slug: "leetfut",
    title: "LeetFut",
    subheading: "Your LeetCode, rated out of 99",
    description:
      "Turns any LeetCode profile into a World-Cup-style player card scored live from real solves, contests and streaks - then duel a rival or rank your whole crew.",
    image: "/projects/leetfut.webp",
    links: {
      website: "https://www.leetfut.tech/",
      github: "https://github.com/sanskarjoshiii/leetfut",
    },
    technologies: ["Next.js", "TypeScript", "TailwindCSS"],
    status: "live",
  },
  {
    slug: "book-diaries",
    title: "Book Diaries",
    subheading: "Custom printed travel diaries",
    description:
      "Pick a hand-illustrated destination cover, upload photos, design every page with collages, frames and stickers, flip through a live 3D preview and order the printed book.",
    image: "/projects/book-diaries.webp",
    // The repo keeps its original name.
    links: { github: "https://github.com/sanskarjoshiii/ctrl-p" },
    technologies: ["React", "TypeScript", "Vite", "Express.js"],
    status: "building",
  },
]
