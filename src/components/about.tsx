"use client";

import { useLanguage } from "@/components/language-provider";
import { MascotPortrait } from "@/components/mascot";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";

export function About() {
  const { t } = useLanguage();

  return (
    <section id="about" className="container-x scroll-mt-20 py-24 sm:py-32">
      <SectionHeading
        index="03"
        label={t.about.label}
        title={
          <>
            {t.about.title.lead}
            <span className="display-serif italic">{t.about.title.accent}</span>
            {t.about.title.tail}
          </>
        }
      />

      <div className="mt-16 grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <MascotPortrait className="max-w-[360px]" />
            <figure className="mt-8 max-w-sm">
              <blockquote className="display-serif text-pretty text-2xl italic leading-snug text-ink/90">
                &ldquo;{t.about.quote}&rdquo;
              </blockquote>
              <figcaption className="label mt-3 text-muted">
                {t.about.quoteSource}
              </figcaption>
            </figure>
          </div>
        </div>

        <div className="lg:col-span-7">
          <Reveal>
            <p className="text-pretty text-[clamp(1.25rem,2.2vw,1.7rem)] leading-[1.45] tracking-[-0.025em]">
              {t.about.lead}
            </p>
          </Reveal>

          <div className="mt-8 space-y-5 text-[0.98rem] leading-[1.8] text-muted">
            {t.about.body.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
          </div>

          <Reveal delay={0.08}>
            <dl className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
              {t.about.facts.map((fact) => (
                <div key={fact.label} className="bg-card p-5">
                  <dt className="label text-muted">{fact.label}</dt>
                  <dd className="mt-2 text-sm font-medium">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
