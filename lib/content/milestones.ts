export type Achievement = {
  title: string
  /** Shown in italic brackets after the title. */
  organizer?: string
  date: string
  description?: string
}

export const achievements: Achievement[] = [
  {
    title: "Runner-Up - Bharat Builds Tour: First Commit Hackathon",
    organizer: "WeMakeDevs",
    date: "2026",
    description: "Built Magpie - an AI-native finance workspace with Team Voxton.",
  },
  {
    title: "Runner-Up - Environmental Hacks",
    organizer: "WeMakeDevs",
    date: "2026",
    description: "Built clearsky with Team Atherion, fully serverless on AWS.",
  },
  {
    title: "Runner-Up - Panchrang",
    organizer: "MIT",
    date: "2025",
    description: "Paper presentation on my product, PanchayatX.",
  },
]
