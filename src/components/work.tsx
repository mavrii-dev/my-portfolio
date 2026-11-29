import { ArrowUpRight } from "lucide-react";
import { ProjectCard } from "@/components/project-card";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { projects } from "@/data/projects";
import { site } from "@/lib/site";

export function Work() {
  return (
    <section id="work" className="container-x scroll-mt-20 py-24 sm:py-32">
      <SectionHeading
        index="01"
        label="Selected work"
        title={
          <>
            Things I <span className="display-serif italic">built</span> to
            learn.
          </>
        }
        intro="Some are polished. Some are experiments that got out of hand. All of them taught me something."
      />

      <div className="mt-14 grid gap-4 sm:gap-5 lg:grid-cols-2">
        {projects.map((project, index) => (
          <ProjectCard
            key={project.id}
            project={project}
            delay={(index % 2) * 0.06}
          />
        ))}

        <Reveal delay={0.06} y={28}>
          <a
            href={site.github}
            target="_blank"
            rel="noreferrer noopener"
            className="group flex h-full min-h-[260px] flex-col justify-between rounded-3xl border border-dashed border-line bg-paper/40 p-7 transition-colors duration-500 hover:border-ink/30 hover:bg-card sm:p-8"
          >
            <div className="flex items-center justify-between">
              <span className="label text-muted">07 / more</span>
              <ArrowUpRight
                className="size-5 text-muted transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent"
                aria-hidden="true"
              />
            </div>
            <div className="my-8">
              <p className="display-serif text-balance text-3xl italic leading-tight sm:text-4xl">
                There&apos;s more where that came from.
              </p>
              <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted">
                Older experiments, half-finished ideas, and whatever I&apos;m
                building next.
              </p>
            </div>
            <span className="font-mono text-[0.68rem] uppercase tracking-[0.12em] text-accent">
              github.com/mavrii-dev
            </span>
          </a>
        </Reveal>
      </div>

      <Reveal className="mt-8 flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-md text-xs leading-relaxed text-muted">
          Statuses reflect the repositories right now. Unfinished things are
          labelled unfinished.
        </p>
        <a
          href={site.github}
          target="_blank"
          rel="noreferrer noopener"
          className="group inline-flex items-center gap-1.5 text-sm font-medium"
        >
          All repositories on GitHub
          <ArrowUpRight
            className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
            aria-hidden="true"
          />
        </a>
      </Reveal>
    </section>
  );
}
