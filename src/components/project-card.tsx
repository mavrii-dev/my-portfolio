import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react";
import { GitHubIcon } from "@/components/icons";
import { ProjectVisual } from "@/components/project-visual";
import { StatusBadge, TechTag } from "@/components/ui";
import type { Project } from "@/data/projects";
import type { ProjectCopy } from "@/lib/i18n";
import type { UiCopy } from "@/lib/ui-copy";
import { cn } from "@/lib/utils";

export function ProjectCard({
  project,
  copy,
  ui,
  wide = false,
  className,
}: {
  project: Project;
  copy: ProjectCopy;
  ui: UiCopy;
  wide?: boolean;
  className?: string;
}) {
  return (
    <article
      className={cn(
        "group flex flex-col overflow-hidden rounded-xl border border-line bg-card transition-colors duration-300 hover:border-muted/40",
        wide && "lg:grid lg:grid-cols-2 lg:items-stretch",
        className,
      )}
    >
      <Link
        href={`/projects/${project.id}`}
        className={cn(
          "relative block aspect-[16/10] overflow-hidden border-b border-line bg-raise/30",
          wide && "lg:aspect-auto lg:min-h-[300px] lg:border-b-0 lg:border-r",
        )}
        aria-label={`${ui.common.viewProject}: ${project.name}`}
      >
        <div
          className="grid-lines-fine pointer-events-none absolute inset-0 opacity-60"
          aria-hidden="true"
        />
        <span className="label absolute left-4 top-4 text-muted">
          {project.index}
        </span>
        <span className="absolute right-3 top-3">
          <StatusBadge status={copy.status} />
        </span>
        <ProjectVisual
          id={project.visual}
          className="absolute bottom-0 left-0 h-[72%] w-full text-ink/55 transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </Link>

      <div className={cn("flex flex-1 flex-col p-5", wide && "lg:justify-center lg:p-8")}>
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-lg font-medium tracking-tight">
            <Link
              href={`/projects/${project.id}`}
              className="transition-colors duration-300 group-hover:text-accent"
            >
              {project.name}
            </Link>
          </h3>
          <div className="flex shrink-0 items-center gap-2">
            <a
              href={project.repo}
              target="_blank"
              rel="noreferrer noopener"
              aria-label={`${project.name} — ${ui.common.repository}`}
              className="grid size-8 place-items-center rounded-md text-muted transition-colors duration-300 hover:bg-raise hover:text-ink"
            >
              <GitHubIcon className="size-4" aria-hidden="true" />
            </a>
            <Link
              href={`/projects/${project.id}`}
              aria-label={`${ui.common.viewProject}: ${project.name}`}
              className="grid size-8 place-items-center rounded-md text-muted transition-colors duration-300 hover:bg-raise hover:text-accent"
            >
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <p className="mt-2 text-pretty text-sm leading-relaxed text-muted">
          {copy.tagline}
        </p>

        <ul
          className="mt-auto flex flex-wrap gap-1.5 pt-5"
          aria-label={ui.common.stack}
        >
          {project.tech.slice(0, 4).map((tech) => (
            <li key={tech}>
              <TechTag>{tech}</TechTag>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
