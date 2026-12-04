"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "@phosphor-icons/react";
import { GitHubIcon } from "@/components/icons";
import { useLanguage } from "@/components/language-provider";
import { ProjectCard } from "@/components/project-card";
import { ProjectVisual } from "@/components/project-visual";
import { Reveal } from "@/components/reveal";
import { SectionLabel, TechTag } from "@/components/ui";
import { projects } from "@/data/projects";
import { getUiCopy } from "@/lib/ui-copy";

const layout = [
  "lg:col-span-7",
  "lg:col-span-5",
  "lg:col-span-5",
  "lg:col-span-7",
  "lg:col-span-12",
];

export function Work() {
  const { locale, t } = useLanguage();
  const ui = getUiCopy(locale);
  const featured = projects.find((project) => project.featured) ?? projects[0];
  const rest = projects.filter((project) => project.id !== featured.id);
  const copy = t.projects[featured.id] ?? {
    tagline: featured.tagline,
    description: featured.description,
    bullets: featured.bullets,
    status: featured.status,
  };

  return (
    <section id="work" className="scroll-mt-20 border-b border-line py-20 sm:py-28">
      <div className="container-x">
        <Reveal>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <SectionLabel>{ui.home.featured}</SectionLabel>
              <h2 className="mt-4 text-balance text-3xl font-medium leading-tight tracking-tighter sm:text-4xl lg:text-5xl">
                {ui.home.featuredTitle}
              </h2>
              <p className="mt-3 max-w-xl text-pretty text-sm leading-relaxed text-muted sm:text-base">
                {ui.home.featuredIntro}
              </p>
            </div>
            <Link
              href="/projects"
              className="group inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-muted transition-colors duration-300 hover:text-ink"
            >
              {ui.common.allProjects}
              <ArrowRight
                className="size-4 transition-transform duration-300 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </Reveal>

        <Reveal className="mt-10" delay={0.04}>
          <article className="group grid overflow-hidden rounded-xl border border-line bg-card transition-colors duration-300 hover:border-muted/40 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="flex flex-col p-6 sm:p-8 lg:p-10">
              <div className="flex items-center gap-3">
                <span className="rounded-md border border-accent/30 bg-accent-soft px-2 py-1 font-mono text-xs uppercase tracking-[0.12em] text-accent">
                  {ui.projects.featured}
                </span>
                <span className="font-mono text-xs uppercase tracking-[0.1em] text-muted">
                  {copy.status}
                </span>
              </div>

              <h3 className="mt-5 text-3xl font-medium tracking-tighter sm:text-4xl">
                {featured.name}
              </h3>
              <p className="mt-2 text-base text-muted">{copy.tagline}</p>
              <p className="mt-5 max-w-xl text-pretty text-sm leading-relaxed text-ink/80">
                {copy.description}
              </p>

              <ul className="mt-5 space-y-2">
                {copy.bullets.slice(0, 2).map((bullet) => (
                  <li
                    key={bullet}
                    className="flex gap-2.5 text-sm leading-relaxed text-muted"
                  >
                    <span
                      className="mt-[0.55em] size-1 shrink-0 rounded-full bg-accent"
                      aria-hidden="true"
                    />
                    {bullet}
                  </li>
                ))}
              </ul>

              <ul className="mt-6 flex flex-wrap gap-1.5">
                {featured.tech.map((tech) => (
                  <li key={tech}>
                    <TechTag>{tech}</TechTag>
                  </li>
                ))}
              </ul>

              <div className="mt-auto flex flex-wrap items-center gap-5 border-t border-line pt-6">
                <Link
                  href={`/projects/${featured.id}`}
                  className="group/link inline-flex items-center gap-1.5 text-sm font-semibold text-ink transition-colors duration-300 hover:text-accent"
                >
                  {ui.common.viewProject}
                  <ArrowRight
                    className="size-4 transition-transform duration-300 group-hover/link:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
                <a
                  href={featured.repo}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors duration-300 hover:text-ink"
                >
                  <GitHubIcon className="size-4" aria-hidden="true" />
                  {ui.common.repository}
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="relative min-h-[280px] overflow-hidden border-t border-line bg-raise/30 lg:border-l lg:border-t-0">
              <div
                className="grid-lines-fine pointer-events-none absolute inset-0 opacity-60"
                aria-hidden="true"
              />
              <div className="grain" aria-hidden="true" />
              <ProjectVisual
                id={featured.visual}
                className="absolute inset-0 h-full w-full p-6 text-ink/60 transition-transform duration-700 group-hover:scale-[1.02] sm:p-10"
              />
              <div className="absolute inset-x-4 bottom-4 flex items-center justify-between rounded-lg border border-line bg-card/80 px-3 py-2 backdrop-blur-sm">
                <span className="font-mono text-xs uppercase tracking-[0.1em] text-muted">
                  {featured.evidence}
                </span>
                <span className="size-1.5 rounded-full bg-accent" aria-hidden="true" />
              </div>
            </div>
          </article>
        </Reveal>

        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-12">
          {rest.map((project, index) => {
            const projectCopy = t.projects[project.id] ?? {
              tagline: project.tagline,
              description: project.description,
              bullets: project.bullets,
              status: project.status,
            };
            const span = layout[index] ?? "lg:col-span-6";
            return (
              <Reveal
                key={project.id}
                delay={index * 0.04}
                className={span}
              >
                <ProjectCard
                  project={project}
                  copy={projectCopy}
                  ui={ui}
                  wide={span === "lg:col-span-12"}
                />
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
