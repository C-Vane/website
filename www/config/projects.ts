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
    name: "Kandido",
    tagline: "Your job search on autopilot",
    description:
      "An AI job search assistant for Europe. Kandido finds real jobs, tailors your CV and cover letter for each one, applies for you and forwards the interviews.",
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
