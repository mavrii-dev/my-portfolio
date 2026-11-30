import { ArrowUpRight } from "lucide-react";
import { ProjectVisual } from "@/components/project-visual";
import { Reveal } from "@/components/reveal";
import { TiltCard } from "@/components/tilt-card";
import { translations, type ProjectId } from "@/lib/i18n";
import { useLocale } from "@/lib/locale";
import type { Project } from "@/data/projects";
import { cn } from "@/lib/utils";

export function ProjectCard({
  project,
  delay = 0,
}: {
  project: Project;
  delay?: number;
}) {
  const { locale } = useLocale();
  const T = translations[locale];
  const projectT = T.projects[project.id as ProjectId];
  const featured = Boolean(project.featured);

  return (
    <Reveal
      className={cn("min-w-0", featured && "lg:col-span-2")}
      delay={delay}
      y={28}
    >
      <TiltCard className="h-full">
        <article
          className={cn(
            "group card-glow relative flex h-full min-w-0 flex-col overflow-hidden rounded-3xl border border-line bg-card transition-[transform,border-color] duration-500 hover:-translate-y-1 hover:border-ink/30",
            featured && "lg:grid lg:grid-cols-[1.08fr_0.92fr]",
          )}
        >
          <span
            className="pointer-events-none absolute inset-x-0 top-0 z-10 h-px origin-left scale-x-0 bg-accent transition-transform duration-700 ease-out group-hover:scale-x-100"
            aria-hidden="true"
          />
          <span
            className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-ink/[0.05] to-transparent transition-transform duration-[1100ms] ease-out group-hover:translate-x-full"
            aria-hidden="true"
          />
          <div
            className={cn(
              "flex h-full flex-col",
              featured ? "p-7 sm:p-10" : "p-6 sm:p-8",
            )}
          >
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <span className="label text-muted">{project.index}</span>
                <span className="h-px w-5 bg-line" aria-hidden="true" />
                <span className="label text-accent">{projectT?.status ?? project.status}</span>
              </div>
              <h3
                className={cn(
                  "mt-4 break-words font-medium tracking-[-0.045em]",
                  featured ? "text-4xl sm:text-5xl" : "text-2xl sm:text-3xl",
                )}
              >
                {project.name}
              </h3>
              <p className="mt-2 text-sm text-muted">{project.tagline}</p>
            </div>
            {!featured ? (
              <ProjectVisual
                id={project.visual}
                className="hidden w-28 shrink-0 transition-transform duration-700 group-hover:-rotate-3 group-hover:scale-105 sm:block"
              />
            ) : null}
          </div>

          <p
            className={cn(
              "mt-5 text-pretty leading-relaxed text-ink/80",
              featured ? "max-w-xl text-base" : "text-[0.92rem]",
            )}
          >
            {project.description}
          </p>

          <ul className="mt-5 space-y-2">
            {project.bullets.map((bullet) => (
              <li
                key={bullet}
                className="flex gap-2.5 text-[0.82rem] leading-relaxed text-muted"
              >
                <span
                  className="mt-[0.55em] size-1 shrink-0 rounded-full bg-accent transition-transform duration-300 group-hover:scale-125"
                  aria-hidden="true"
                />
                {bullet}
              </li>
            ))}
          </ul>

          <div className="mt-auto pt-7">
            <ul className="flex flex-wrap gap-1.5" aria-label="Technologies">
              {project.tech.map((tech) => (
                <li
                  key={tech}
                  className="rounded-full border border-line px-2.5 py-1 font-mono text-[0.64rem] uppercase tracking-[0.08em] text-muted"
                >
                  {tech}
                </li>
              ))}
            </ul>

            <div className="mt-5 flex items-center justify-between gap-4 border-t border-line pt-4">
              <a
                href={project.repo}
                target="_blank"
                rel="noreferrer noopener"
                className="group/link inline-flex items-center gap-1.5 text-sm font-medium text-ink"
              >
                {T.projectCard.viewRepository}
                <ArrowUpRight
                  className="size-4 transition-transform duration-300 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5 group-hover/link:text-accent"
                  aria-hidden="true"
                />
              </a>
              {project.demo ? (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="text-sm text-muted transition-colors hover:text-ink"
                >
                  {T.projectCard.liveDemo}
                </a>
              ) : (
                <span className="label hidden text-muted sm:block">
                  {T.projectCard.openSource}
                </span>
              )}
            </div>
          </div>
        </div>

        {featured ? (
          <div className="relative hidden overflow-hidden border-l border-line bg-paper/50 lg:flex lg:items-center lg:justify-center">
            <div
              className="grid-lines-fine absolute inset-0 opacity-60"
              aria-hidden="true"
            />
            <ProjectVisual
              id={project.visual}
              className="relative w-[78%] max-w-[350px] transition-transform duration-700 group-hover:-translate-y-2 group-hover:scale-[1.04]"
            />
            <span className="label absolute bottom-6 right-6 text-muted">
              {T.projectCard.fig(project.index)}
            </span>
          </div>
        ) : null}
      </article>
      </TiltCard>
    </Reveal>
  );
}
