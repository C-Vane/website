export type ProjectStatus = "live" | "beta" | "coming-soon"

export interface Project {
  name: string
  tagline: string
  description: string
  /** Public URL. Leave out for projects that are not launched yet. */
  href?: string
  status: ProjectStatus
  tags: string[]
}

/**
 * Products and apps shown on /projects.
 * To add a new app, append an entry here: the page, structured data and
 * card grid pick it up automatically.
 */
export const projects: Project[] = [
  {
    name: "Pack AI",
    tagline: "Conversational AI for people development",
    description:
      "A conversational AI interface that assesses, develops, and supports people through adaptive conversations. Part of the Pack platform for HR teams.",
    href: "https://www.the-pack.ai",
    status: "live",
    tags: ["AI", "HR-tech", "B2B SaaS"],
  },
  {
    name: "Spontevia Jobs",
    tagline: "Find jobs, tailor your CV and apply",
    description:
      "A job search service for Europe. Spontevia Jobs finds real jobs, gets your CV and cover letter ready for each one, applies once you say yes and tracks every reply.",
    href: "https://jobs.cattabiani.eu",
    status: "live",
    tags: ["AI", "Job search", "Consumer"],
  },
]

export const projectStatusLabels: Record<ProjectStatus, string> = {
  live: "Live",
  beta: "Beta",
  "coming-soon": "Coming soon",
}
