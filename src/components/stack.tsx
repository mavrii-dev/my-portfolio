"use client";

import { useLanguage } from "@/components/language-provider";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";

export function Stack() {
  const { t } = useLanguage();

  return (
    <section
      id="stack"
      className="scroll-mt-20 border-y border-line bg-card/30 py-24 sm:py-32"
    >
      <div className="container-x">
        <SectionHeading
          index="04"
          label={t.stack.label}
          title={
            <>
              {t.stack.title.lead}
              <span className="display-serif italic">{t.stack.title.accent}</span>
              {t.stack.title.tail}
            </>
          }
          intro={t.stack.intro}
        />

        <div className="mt-14 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {t.stack.groups.map((group, groupIndex) => (
            <Reveal key={group.label} delay={groupIndex * 0.05}>
              <div className="flex items-center gap-2 border-b border-line pb-3">
                <span
                  className="size-1.5 rounded-full bg-accent"
                  aria-hidden="true"
                />
                <h3 className="label">{group.label}</h3>
              </div>
              <ul className="mt-4 space-y-2.5">
                {group.items.map((item, index) => (
                  <li
                    key={item}
                    className="group flex items-baseline justify-between gap-4 text-[0.95rem]"
                  >
                    <span className="transition-colors duration-300 group-hover:text-accent">
                      {item}
                    </span>
                    <span className="font-mono text-[0.6rem] text-muted/70">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-12 flex flex-col gap-3 rounded-2xl border border-line bg-paper p-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm">
            <span className="label mr-3 text-accent">{t.stack.deeperLead}</span>
            {t.stack.deeperBody}
          </p>
          <span className="label text-muted">{t.stack.deeperNote}</span>
        </Reveal>
      </div>
    </section>
  );
}
