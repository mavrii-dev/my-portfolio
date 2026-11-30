import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { translations, type Locale, type ExperimentIndex, type ExtraExperimentName } from "@/lib/i18n";
import { experiments, extraExperiments } from "@/data/projects";

type LabProps = {
  locale: Locale;
};

export function Lab({ locale }: LabProps) {
  const T = translations[locale];

  return (
    <section
      id="lab"
      className="scroll-mt-20 border-y border-line bg-card/30 py-24 sm:py-32"
    >
      <div className="container-x">
        <SectionHeading
          index="02"
          label={T.lab.label}
          title={
            <>
              {T.lab.titleBefore} <span className="display-serif italic">{T.lab.titleEmphasis}</span>{T.lab.titleAfter}
            </>
          }
          intro={T.lab.intro}
        />

        <div className="mt-14 grid gap-x-10 lg:grid-cols-2">
          {experiments.map((experiment, index) => {
            const localized = T.experiments[experiment.index as ExperimentIndex] ?? experiment;
            return (
              <Reveal key={experiment.index} delay={(index % 2) * 0.05}>
                <a
                  href={experiment.repo}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="group -mx-3 flex gap-4 rounded-2xl border-t border-line px-3 py-6 transition-colors hover:bg-card sm:gap-6 sm:px-4"
                >
                  <span className="label pt-1 text-muted">
                    {experiment.index}
                  </span>
                  <div className="flex-1">
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="text-xl font-medium tracking-[-0.025em]">
                        {localized.name}
                      </h3>
                      <ArrowUpRight
                        className="mt-1 size-4 shrink-0 text-muted transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                        aria-hidden="true"
                      />
                    </div>
                    <p className="mt-2 text-pretty text-sm leading-relaxed text-muted">
                      {localized.description}
                    </p>
                    <div className="mt-4 flex flex-wrap items-center gap-1.5">
                      <span className="rounded-full border border-accent/25 bg-accent-soft px-2.5 py-1 font-mono text-[0.6rem] uppercase tracking-[0.1em] text-accent">
                        {localized.status}
                      </span>
                      {experiment.tech.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-line px-2.5 py-1 font-mono text-[0.6rem] uppercase tracking-[0.08em] text-muted"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </a>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="mt-10 flex flex-col gap-3 border-t border-line pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono uppercase tracking-[0.12em]">{T.lab.alsoOnGitHub}</p>
          <ul className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {extraExperiments.map((experiment) => {
              const localized = T.extraExperiments[experiment.name as ExtraExperimentName] ?? experiment;
              return (
                <li key={experiment.name}>
                  <a
                    href={experiment.repo}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="group inline-flex items-center gap-1.5 text-ink/80 transition-colors hover:text-accent"
                  >
                    {localized.name}
                    <span className="font-mono text-[0.62rem] text-muted">
                      {localized.note}
                    </span>
                    <ArrowUpRight
                      className="size-3 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
