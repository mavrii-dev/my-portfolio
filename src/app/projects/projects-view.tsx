"use client";

import { ArrowUpRight } from "@phosphor-icons/react";
import { useLanguage } from "@/components/language-provider";
import { ProjectCard } from "@/components/project-card";
import { Reveal } from "@/components/reveal";
import { SiteFrame } from "@/components/site-frame";
import { SectionLabel, StatusBadge, TechTag } from "@/components/ui";
import { experiments, projects } from "@/data/projects";
import { getUiCopy } from "@/lib/ui-copy";

const projectLayout = [
  "lg:col-span-7",
  "lg:col-span-5",
  "lg:col-span-5",
  "lg:col-span-7",
  "lg:col-span-5",
  "lg:col-span-7",
];

export function ProjectsView() {
  const { locale, t } = useLanguage();
  const ui = getUiCopy(locale);

  return (
    <SiteFrame>
      <section className="relative overflow-hidden border-b border-line">
        <div
          className="grid-lines mask-fade-b pointer-events-none absolute inset-0 opacity-60"
          aria-hidden="true"
        />
        <div className="container-x relative py-16 sm:py-20 lg:py-24">
          <SectionLabel>{ui.projects.kicker}</SectionLabel>
          <div className="mt-5 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <h1 className="text-balance text-4xl font-medium leading-none tracking-tighter sm:text-5xl lg:text-6xl">
                {ui.projects.title}
              </h1>
              <p className="mt-4 max-w-2xl text-pretty text-base leading-relaxed text-muted">
                {ui.projects.intro}
              </p>
            </div>
            <p className="shrink-0 font-mono text-xs uppercase tracking-[0.12em] text-muted">
              {String(projects.length).padStart(2, "0")} {ui.projects.count}
            </p>
          </div>
        </div>
      </section>

      <section className="container-x py-14 sm:py-20">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-12">
          {projects.map((project, index) => {
            const copy = t.projects[project.id] ?? {
              tagline: project.tagline,
              description: project.description,
              bullets: project.bullets,
              status: project.status,
            };
            return (
              <Reveal
                key={project.id}
                delay={index * 0.035}
                className={projectLayout[index] ?? "lg:col-span-6"}
              >
                <ProjectCard project={project} copy={copy} ui={ui} />
              </Reveal>
            );
          })}
        </div>
      </section>

      <section
        id="experiments"
        className="scroll-mt-20 border-t border-line bg-card/30 py-16 sm:py-20"
      >
        <div className="container-x">
          <Reveal>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <SectionLabel>{ui.projects.experiments}</SectionLabel>
                <h2 className="mt-3 text-3xl font-medium tracking-tighter sm:text-4xl">
                  {ui.projects.experiments}
                </h2>
                <p className="mt-2 max-w-xl text-pretty text-sm leading-relaxed text-muted sm:text-base">
                  {ui.projects.experimentsIntro}
                </p>
              </div>
            </div>
          </Reveal>

          <ul className="mt-8 border-t border-line">
            {experiments.map((experiment, index) => {
              const copy = t.experiments[experiment.id] ?? {
                description: experiment.description,
                status: experiment.status,
              };
              return (
                <Reveal key={experiment.id} delay={index * 0.025}>
                  <li>
                    <a
                      href={experiment.repo}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="group grid gap-3 border-b border-line py-5 transition-colors hover:bg-card sm:grid-cols-[minmax(0,11rem)_1fr_auto] sm:items-start sm:gap-8"
                    >
                      <div>
                        <h3 className="text-lg font-medium tracking-tight transition-colors group-hover:text-accent">
                          {experiment.name}
                        </h3>
                        <div className="mt-2">
                          <StatusBadge status={copy.status} />
                        </div>
                      </div>

                      <div className="min-w-0">
                        <p className="text-pretty text-sm leading-relaxed text-muted">
                          {copy.description}
                        </p>
                        <ul className="mt-2.5 flex flex-wrap gap-1.5">
                          {experiment.tech.map((tech) => (
                            <li key={tech}>
                              <TechTag>{tech}</TechTag>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <ArrowUpRight
                        className="size-4 shrink-0 text-muted transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </section>
    </SiteFrame>
  );
}
