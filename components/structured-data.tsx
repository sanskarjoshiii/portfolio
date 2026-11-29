import { achievements } from "@/lib/content/milestones"
import { experiences } from "@/lib/content/experience"
import { links, profile } from "@/lib/content/profile"
import { siteUrl } from "@/lib/content/site"
import { stack } from "@/lib/content/stack"

/**
 * Rendered on the server so crawlers see the graph in the initial HTML.
 * Everything here is derived from the same content the page renders.
 */
export default function StructuredData() {
  const currentEmployers = experiences
    .filter((experience) => experience.isCurrent)
    .map((experience) => ({
      "@type": "Organization",
      name: experience.company,
      url: experience.website,
    }))

  const person = {
    "@type": "Person",
    "@id": `${siteUrl}/#person`,
    name: profile.name,
    alternateName: profile.handle,
    jobTitle: profile.title,
    description:
      "Full Stack Developer building products end-to-end with a real-world use for each; also a visual designer and sketch artist. B.Tech CSE (AIML) student at VIT Pune.",
    url: siteUrl,
    image: `${siteUrl}${profile.avatar}`,
    email: `mailto:${profile.email}`,
    nationality: "Indian",
    address: {
      "@type": "PostalAddress",
      addressCountry: "India",
      addressRegion: "Maharashtra",
      addressLocality: "Pune",
    },
    sameAs: [
      links.linkedin,
      links.github,
      links.x,
      links.leetcode,
      links.youtube,
      links.instagram,
    ],
    knowsAbout: stack.flatMap((category) =>
      category.skills.map((skill) => skill.title)
    ),
    // Dropped entirely between roles rather than emitted as an empty list.
    ...(currentEmployers.length ? { worksFor: currentEmployers } : {}),
    // schema.org types `award` as plain text, not an object.
    award: achievements.map((item) => item.title),
  }

  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      person,
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: `${profile.name} Portfolio`,
        description:
          `Portfolio, projects and experience of ${profile.name} - ${profile.title}.`,
        publisher: { "@id": `${siteUrl}/#person` },
      },
    ],
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
    />
  )
}
