"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { GitHubIcon } from "@/components/icons";
import { useLanguage } from "@/components/language-provider";
import { ProjectVisual } from "@/components/project-visual";
import { Reveal } from "@/components/reveal";
import { SiteFrame } from "@/components/site-frame";
import { SectionLabel, StatusBadge, TechTag } from "@/components/ui";
import { projects, type Project } from "@/data/projects";
import { getUiCopy } from "@/lib/ui-copy";

export function ProjectDetail({ project }: { project: Project }) {
  const { locale, t } = useLanguage();
  const ui = getUiCopy(locale);
  const copy = t.projects[project.id] ?? {
    tagline: project.tagline,
    description: project.description,
    bullets: project.bullets,
    status: project.status,
  };

  const index = projects.findIndex((item) => item.id === project.id);
  const next = projects[(index + 1) % projects.length];
  const nextCopy = t.projects[next.id] ?? {
    tagline: next.tagline,
    description: next.description,
    bullets: next.bullets,
    status: next.status,
  };

  return (
    <SiteFrame>
      <article>
        <div className="container-x pt-8">
          <Link
            href="/projects"
            className="group inline-flex items-center gap-1.5 text-[0.82rem] text-muted transition-colors hover:text-ink"
          >
            <ArrowLeft
              className="size-3.5 transition-transform duration-200 group-hover:-translate-x-0.5"
              aria-hidden="true"
            />
            {ui.detail.back}
          </Link>
        </div>

        <header className="container-x grid gap-10 py-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:py-16">
          <Reveal>
            <div className="flex flex-wrap items-center gap-3">
              <SectionLabel>
                {project.index} · {ui.nav.projects}
              </SectionLabel>
              <StatusBadge status={copy.status} />
            </div>

            <h1 className="mt-5 text-balance text-[clamp(2.4rem,5vw,4rem)] font-medium leading-[1.02] tracking-[-0.055em]">
              {project.name}
            </h1>
            <p className="mt-3 text-pretty text-[1.05rem] leading-relaxed text-muted">
              {copy.tagline}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={project.repo}
                target="_blank"
                rel="noreferrer noopener"
                className="group inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2.5 text-[0.82rem] font-medium text-paper transition-opacity hover:opacity-85"
              >
                <GitHubIcon className="size-3.5" aria-hidden="true" />
                {ui.common.repository}
                <ArrowUpRight
                  className="size-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
              {project.demo ? (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-1.5 rounded-full border border-line px-4 py-2.5 text-[0.82rem] font-medium text-ink transition-colors hover:bg-raise"
                >
                  {ui.common.liveDemo}
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </a>
              ) : null}
            </div>
          </Reveal>

          <Reveal delay={0.05}>
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-line bg-raise/30">
              <div
                className="grid-lines-fine pointer-events-none absolute inset-0 opacity-60"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(500px_circle_at_50%_35%,var(--accent-soft),transparent_68%)]"
                aria-hidden="true"
              />
              <ProjectVisual
                id={project.visual}
                className="absolute inset-0 h-full w-full p-6 text-ink/60 sm:p-10"
              />
            </div>
          </Reveal>
        </header>

        <div className="container-x grid gap-10 border-t border-line py-12 lg:grid-cols-[1fr_20rem] lg:gap-16 lg:py-16">
          <div>
            <h2 className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-muted">
              {ui.detail.overview}
            </h2>
            <p className="mt-4 max-w-2xl text-pretty text-[1.05rem] leading-[1.75] text-ink/85">
              {copy.description}
            </p>

            <h2 className="mt-10 font-mono text-[0.68rem] uppercase tracking-[0.14em] text-muted">
              {ui.detail.highlights}
            </h2>
            <ul className="mt-4 space-y-3">
              {copy.bullets.map((bullet) => (
                <li
                  key={bullet}
                  className="flex gap-3 text-[0.92rem] leading-relaxed text-ink/80"
                >
                  <span
                    className="mt-[0.62em] size-1.5 shrink-0 rounded-full bg-accent"
                    aria-hidden="true"
                  />
                  {bullet}
                </li>
              ))}
            </ul>
          </div>

          <aside className="space-y-6">
            <div className="rounded-xl border border-line bg-card p-5">
              <h2 className="font-mono text-[0.64rem] uppercase tracking-[0.12em] text-muted">
                {ui.detail.stack}
              </h2>
              <ul className="mt-3 flex flex-wrap gap-1.5">
                {project.tech.map((tech) => (
                  <li key={tech}>
                    <TechTag>{tech}</TechTag>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-line bg-card p-5">
              <h2 className="font-mono text-[0.64rem] uppercase tracking-[0.12em] text-muted">
                {ui.detail.evidence}
              </h2>
              <p className="mt-3 font-mono text-[0.74rem] leading-relaxed text-ink">
                {project.evidence}
              </p>
            </div>

            <div className="rounded-xl border border-line bg-card p-5">
              <h2 className="font-mono text-[0.64rem] uppercase tracking-[0.12em] text-muted">
                {ui.detail.links}
              </h2>
              <ul className="mt-3 space-y-2.5 text-sm">
                <li>
                  <a
                    href={project.repo}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-1.5 text-muted transition-colors hover:text-ink"
                  >
                    {ui.common.repository}
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </a>
                </li>
                {project.demo ? (
                  <li>
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex items-center gap-1.5 text-muted transition-colors hover:text-ink"
                    >
                      {ui.common.liveDemo}
                      <ArrowUpRight className="size-3.5" aria-hidden="true" />
                    </a>
                  </li>
                ) : null}
              </ul>
            </div>
          </aside>
        </div>

        <div className="border-t border-line bg-card/30">
          <Link
            href={`/projects/${next.id}`}
            className="group container-x flex items-center justify-between gap-6 py-8"
          >
            <div>
              <span className="font-mono text-[0.64rem] uppercase tracking-[0.12em] text-muted">
                {ui.detail.next}
              </span>
              <p className="mt-2 text-xl font-medium tracking-[-0.03em] transition-colors group-hover:text-accent">
                {next.name}
              </p>
              <p className="mt-1 text-[0.84rem] text-muted">{nextCopy.tagline}</p>
            </div>
            <span className="grid size-10 shrink-0 place-items-center rounded-full border border-line bg-card text-muted transition-colors group-hover:border-accent/40 group-hover:text-accent">
              <ArrowRight
                className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </span>
          </Link>
        </div>
      </article>
    </SiteFrame>
  );
}
