import { MascotPortrait } from "@/components/mascot";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";

const facts = [
  { label: "Focus", value: "AI/ML · LLMs · agents" },
  { label: "Primary language", value: "Python" },
  { label: "Currently", value: "Learning in public" },
  { label: "Open to", value: "Collabs, internships, good problems" },
];

export function About() {
  return (
    <section id="about" className="container-x scroll-mt-20 py-24 sm:py-32">
      <SectionHeading
        index="03"
        label="About"
        title={
          <>
            Still early.{" "}
            <span className="display-serif italic">Building anyway.</span>
          </>
        }
      />

      <div className="mt-16 grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <MascotPortrait className="max-w-[360px]" />
            <figure className="mt-8 max-w-sm">
              <blockquote className="display-serif text-pretty text-2xl italic leading-snug text-ink/90">
                &ldquo;Just a normal teen with not so normal interests.&rdquo;
              </blockquote>
              <figcaption className="label mt-3 text-muted">
                — from the Recreating Neural Networks README
              </figcaption>
            </figure>
          </div>
        </div>

        <div className="lg:col-span-7">
          <Reveal>
            <p className="text-pretty text-[clamp(1.25rem,2.2vw,1.7rem)] leading-[1.45] tracking-[-0.025em]">
              I&apos;m an AI/ML enthusiast and intermediate developer who learns
              by building. Most of what I know came from opening a blank file,
              getting it wrong, and trying again.
            </p>
          </Reveal>

          <div className="mt-8 space-y-5 text-[0.98rem] leading-[1.8] text-muted">
            <p>
              I&apos;m interested in how intelligent systems actually work — not
              just how to call them. That&apos;s why I rebuilt neural networks
              from scratch in NumPy, and why I keep taking agents apart to see
              where they break.
            </p>
            <p>
              Right now I&apos;m going deeper on machine learning, LLMs and
              autonomous agents. I like the messy middle between a demo and
              something people would actually use.
            </p>
            <p>
              Long term, I want to build an AI company. Short term, I want to
              keep shipping things that teach me something. If that sounds like
              your kind of thing, we should talk.
            </p>
          </div>

          <Reveal delay={0.08}>
            <dl className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
              {facts.map((fact) => (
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
