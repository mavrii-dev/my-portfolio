import { DrawLine, Reveal, TextReveal } from "@/components/reveal";

type SectionHeadingProps = {
  index: string;
  label: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
};

export function SectionHeading({
  index,
  label,
  title,
  intro,
}: SectionHeadingProps) {
  return (
    <div>
      <Reveal>
        <div className="flex items-center gap-3">
          <span className="label text-accent">{index}</span>
          <DrawLine className="h-px w-8 bg-line" />
          <span className="label text-muted">{label}</span>
        </div>
      </Reveal>
      <div className="mt-6 grid gap-6 lg:grid-cols-12 lg:items-end">
        <TextReveal className="lg:col-span-8" delay={0.04}>
          <h2 className="text-balance text-[clamp(2.4rem,5.6vw,4.9rem)] font-medium leading-[0.98] tracking-[-0.045em]">
            {title}
          </h2>
        </TextReveal>
        {intro ? (
          <Reveal delay={0.08} className="lg:col-span-4">
            <p className="max-w-sm text-pretty text-[0.95rem] leading-relaxed text-muted lg:ml-auto">
              {intro}
            </p>
          </Reveal>
        ) : null}
      </div>
    </div>
  );
}
