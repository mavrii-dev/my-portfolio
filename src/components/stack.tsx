"use client";

import { useLanguage } from "@/components/language-provider";
import { Reveal } from "@/components/reveal";
import { SectionLabel } from "@/components/ui";
import { getUiCopy } from "@/lib/ui-copy";

export function Stack() {
  const { locale, t } = useLanguage();
  const ui = getUiCopy(locale);

  return (
    <section
      id="stack"
      className="scroll-mt-20 border-b border-line bg-card/30 py-20 sm:py-28"
    >
      <div className="container-x grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <Reveal>
          <SectionLabel>{ui.home.interests}</SectionLabel>
          <h2 className="mt-4 max-w-md text-balance text-[clamp(2rem,4vw,3rem)] font-medium leading-[1.05] tracking-[-0.045em]">
            {ui.home.interestsTitle}
          </h2>
          <p className="mt-4 max-w-md text-pretty text-[0.95rem] leading-relaxed text-muted">
            {ui.home.interestsIntro}
          </p>
        </Reveal>

        <div className="grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2">
          {t.stack.groups.map((group, groupIndex) => (
            <Reveal
              key={group.label}
              delay={groupIndex * 0.04}
              className="bg-card p-5 sm:p-6"
            >
              <h3 className="font-mono text-[0.64rem] uppercase tracking-[0.14em] text-accent">
                {group.label}
              </h3>
              <ul className="mt-3 space-y-1.5 text-[0.9rem] leading-relaxed text-ink/85">
                {group.items.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span
                      aria-hidden="true"
                      className="h-px w-2.5 bg-line"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
