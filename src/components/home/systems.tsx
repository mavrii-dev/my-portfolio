"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "@phosphor-icons/react";
import { GitHubIcon } from "@/components/icons";
import { useLanguage } from "@/components/language-provider";
import { ProjectCard } from "@/components/project-card";
import { ProjectVisual } from "@/components/project-visual";
import { Reveal } from "@/components/reveal";
import { SectionLabel, StatusBadge, TechTag } from "@/components/ui";
import { projects } from "@/data/projects";
import { getUiCopy } from "@/lib/ui-copy";

export function Systems({ className }: { className?: string }) {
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
    <div className={className}>
      <div className="container-x">
        <Reveal>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <SectionLabel>{ui.console.systems.kicker}</SectionLabel>
              <h2 className="display mt-4 text-balance text-[clamp(1.9rem,3.4vw,3rem)]">
                {ui.console.systems.title}
              </h2>
              <p className="mt-3 max-w-xl text-pretty text-sm leading-relaxed text-muted sm:text-base">
                {ui.console.systems.intro}
              </p>
            </div>
            <Link
              href="/projects"
              className="group inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-muted transition-colors duration-200 hover:text-ink"
            >
              {ui.console.systems.allProjects}
              <ArrowRight
                className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </Reveal>

        <Reveal className="mt-10" delay={0.05}>
          <article className="group grid overflow-hidden rounded-xl border border-line bg-card transition-colors duration-200 hover:border-line-strong lg:grid-cols-[1.1fr_0.9fr]">
            <div className="flex flex-col p-6 sm:p-8 lg:p-10">
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-md border border-accent/30 bg-accent-soft px-2 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-accent">
                  {featured.index}
                </span>
                <StatusBadge status={copy.status} />
              </div>

              <h3 className="display mt-5 text-[clamp(1.8rem,3vw,2.6rem)]">
                {featured.name}
              </h3>
              <p className="mt-2 text-base text-muted">{copy.tagline}</p>
              <p className="mt-4 max-w-xl text-pretty text-sm leading-relaxed text-ink/80">
                {copy.description}
              </p>

              <ul className="mt-5 space-y-2">
                {copy.bullets.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex gap-2.5 text-sm leading-relaxed text-muted"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-[0.55em] size-1 shrink-0 rounded-full bg-accent"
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
                  href={"/projects/" + featured.id}
                  className="group/link inline-flex items-center gap-1.5 text-sm font-semibold text-ink transition-colors duration-200 hover:text-accent"
                >
                  {ui.common.viewProject}
                  <ArrowRight
                    className="size-4 transition-transform duration-200 group-hover/link:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
                <a
                  href={featured.repo}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors duration-200 hover:text-ink"
                >
                  <GitHubIcon className="size-4" aria-hidden="true" />
                  {ui.common.repository}
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="relative min-h-[260px] overflow-hidden border-t border-line bg-raise/40 lg:border-l lg:border-t-0">
              <div className="grid-lines-dark absolute inset-0 opacity-80" aria-hidden="true" />
              <div className="absolute inset-0 flex items-center justify-center p-6">
                <ProjectVisual
                  id={featured.visual}
                  className="hover-lift-lg h-full w-full max-w-[380px] text-ink/60"
                />
              </div>
              <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-3 rounded-lg border border-line bg-card/90 px-3 py-2 backdrop-blur-sm">
                <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-muted">
                  {featured.evidence}
                </span>
                <span className="size-1.5 rounded-full bg-accent" aria-hidden="true" />
              </div>
            </div>
          </article>
        </Reveal>

        <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((project, index) => {
            const projectCopy = t.projects[project.id] ?? {
              tagline: project.tagline,
              description: project.description,
              bullets: project.bullets,
              status: project.status,
            };
            return (
              <Reveal key={project.id} delay={Math.min(index, 3) * 0.05}>
                <ProjectCard project={project} copy={projectCopy} ui={ui} />
              </Reveal>
            );
          })}
        </div>
      </div>
    </div>
  );
}
