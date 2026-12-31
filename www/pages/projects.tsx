import * as React from "react"
import Link from "next/link"

import { Layout } from "components/layout"
import { JsonLd } from "components/json-ld"
import { projects, projectStatusLabels, Project } from "config/projects"
import { buildProjectsItemList } from "lib/structured-data"

function displayHost(href: string): string {
  return href.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")
}

function ProjectCard({ project }: { project: Project }) {
  const body = (
    <>
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <h2 className="text-xl font-bold text-white">{project.name}</h2>
          <p className="mt-1 text-sm font-medium text-muted">
            {project.tagline}
          </p>
        </div>
        <span
          className={
            project.status === "live"
              ? "flex-shrink-0 inline-flex items-center gap-1.5 rounded-full border border-white/20 px-2.5 py-1 text-xs font-semibold text-foreground"
              : "flex-shrink-0 inline-flex items-center gap-1.5 rounded-full border border-border px-2.5 py-1 text-xs font-semibold text-muted"
          }
        >
          {project.status === "live" ? (
            <span
              className="w-1.5 h-1.5 rounded-full bg-emerald-400"
              aria-hidden="true"
            />
          ) : null}
          {projectStatusLabels[project.status]}
        </span>
      </div>
      <p className="mt-5 text-slate-400 leading-relaxed">
        {project.description}
      </p>
      <ul className="mt-5 flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <li
            key={tag}
            className="rounded-md bg-white/[0.06] px-2 py-1 text-xs font-medium text-slate-300"
          >
            {tag}
          </li>
        ))}
      </ul>
      {project.href ? (
        <p className="mt-auto pt-8 inline-flex items-center gap-2 text-sm font-semibold text-foreground">
          <span className="underline-offset-4 group-hover:underline">
            {displayHost(project.href)}
          </span>
          <span
            aria-hidden="true"
            className="transition-transform group-hover:translate-x-0.5"
          >
            ↗
          </span>
        </p>
      ) : null}
    </>
  )

  const cardClassName =
    "group flex h-full flex-col rounded-2xl bg-surface border border-border p-8 md:p-10 transition-colors"

  if (!project.href) {
    return <div className={cardClassName}>{body}</div>
  }

  return (
    <a
      href={project.href}
      target="_blank"
      rel="noreferrer"
      className={`${cardClassName} hover:border-white/25 focus:outline-none focus-visible:border-white`}
      aria-label={`${project.name}: ${project.tagline} (opens in a new tab)`}
    >
      {body}
    </a>
  )
}

export default function ProjectsPage() {
  const projectsStructuredData = buildProjectsItemList(projects)

  return (
    <Layout
      title="Projects"
      description="Products and apps we have built and run ourselves, including Pack AI and Spontevia Jobs."
    >
      {projectsStructuredData ? <JsonLd data={projectsStructuredData} /> : null}

      <section className="relative min-h-[18rem] md:min-h-[24rem] overflow-hidden border-b border-border services-hero-pattern hero-noise">
        <div className="relative flex items-center min-h-[18rem] md:min-h-[24rem] px-6 py-14 md:py-20">
          <div className="container max-w-3xl mx-auto">
            <h1 className="text-4xl font-black tracking-tight md:text-6xl text-foreground leading-tight">
              Projects
            </h1>
            <p className="mt-4 text-lg text-muted max-w-xl leading-relaxed">
              Products and apps we have built. Real software, live and in
              people&apos;s hands.
            </p>
          </div>
        </div>
      </section>

      <section className="px-6 pt-10 md:pt-14 pb-24">
        <div className="container max-w-5xl mx-auto">
          <ul className="grid gap-6 md:grid-cols-2">
            {projects.map((project) => (
              <li key={project.name}>
                <ProjectCard project={project} />
              </li>
            ))}
            <li>
              <div className="flex h-full min-h-[14rem] flex-col justify-center rounded-2xl border border-dashed border-border p-8 md:p-10">
                <h2 className="text-xl font-bold text-white">More on the way</h2>
                <p className="mt-3 text-slate-400 leading-relaxed">
                  We are always building. New apps will show up here as they
                  launch.
                </p>
              </div>
            </li>
          </ul>
        </div>
      </section>

      <section className="px-6 pb-24">
        <div className="container max-w-3xl mx-auto text-center">
          <div
            className="rounded-2xl p-10 md:p-14 border border-white/15"
            style={{
              background:
                "radial-gradient(ellipse 80% 80% at 50% 50%, rgba(255,255,255,0.08), rgba(18,18,20,0.95))",
            }}
          >
            <h2 className="text-2xl font-black text-white mb-3">
              Want something like this built?
            </h2>
            <p className="text-slate-400 mb-6">
              Tell us what you have in mind and we will scope it with you.
            </p>
            <Link
              href="/contact"
              className="inline-block px-8 py-3 font-semibold text-background bg-primary hover:bg-primary-hover rounded-lg transition-colors"
            >
              Talk to us
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  )
}
