import { MascotPortrait } from "@/components/mascot";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { translations, type Locale } from "@/lib/i18n";

type AboutProps = {
  locale: Locale;
};

export function About({ locale }: AboutProps) {
  const T = translations[locale];

  return (
    <section id="about" className="container-x scroll-mt-20 py-24 sm:py-32">
      <SectionHeading
        index="03"
        label={T.about.label}
        title={
          <>
            {T.about.titleBefore} <span className="display-serif italic">{T.about.titleEmphasis}</span>{T.about.titleAfter}
          </>
        }
      />

      <div className="mt-16 grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <MascotPortrait className="max-w-[360px]" />
            <figure className="mt-8 max-w-sm">
              <blockquote className="display-serif text-pretty text-2xl italic leading-snug text-ink/90">
                {T.about.quote}
              </blockquote>
              <figcaption className="label mt-3 text-muted">
                {T.about.figcaption}
              </figcaption>
            </figure>
          </div>
        </div>

        <div className="lg:col-span-7">
          <Reveal>
            <p className="text-pretty text-[clamp(1.25rem,2.2vw,1.7rem)] leading-[1.45] tracking-[-0.025em]">
              {T.about.p1}
            </p>
          </Reveal>

          <div className="mt-8 space-y-5 text-[0.98rem] leading-[1.8] text-muted">
            <p>{T.about.p2}</p>
            <p>{T.about.p3}</p>
            <p>{T.about.p4}</p>
          </div>

          <Reveal delay={0.08}>
            <dl className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
              {T.about.facts.map((fact) => (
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
