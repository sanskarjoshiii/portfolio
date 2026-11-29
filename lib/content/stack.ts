export type StackCategory = {
  id: string
  category: string
  /**
   * `icon` is a simple-icons slug, or one of the generic keys the Stack
   * component maps to a neutral mark for things that have no brand.
   */
  skills: { title: string; icon: string }[]
}

export const stack: StackCategory[] = [
  {
    id: "01",
    category: "Languages",
    skills: [
      { title: "C++", icon: "cplusplus" },
      { title: "JavaScript", icon: "javascript" },
      { title: "TypeScript", icon: "typescript" },
    ],
  },
  {
    id: "02",
    category: "AI",
    skills: [
      { title: "LLMs", icon: "generic-ai" },
      { title: "RAG", icon: "generic-rag" },
    ],
  },
  {
    id: "03",
    category: "Frontend",
    skills: [
      { title: "React.js", icon: "react" },
      { title: "Next.js", icon: "nextdotjs" },
    ],
  },
  {
    id: "04",
    category: "Backend & Databases",
    skills: [
      { title: "Node.js", icon: "nodedotjs" },
      { title: "Express.js", icon: "express" },
      { title: "MySQL", icon: "mysql" },
      { title: "MongoDB", icon: "mongodb" },
      { title: "MongoDB Atlas & Compass", icon: "mongodb" },
    ],
  },
  {
    id: "05",
    category: "Cloud & Tools",
    skills: [
      { title: "Docker", icon: "docker" },
      { title: "AWS", icon: "generic-cloud" },
      { title: "Git/GitHub", icon: "github" },
    ],
  },
  {
    id: "06",
    category: "Design",
    skills: [
      { title: "Figma", icon: "figma" },
      { title: "Photoshop", icon: "generic-design" },
      { title: "Canva", icon: "generic-design" },
    ],
  },
]
