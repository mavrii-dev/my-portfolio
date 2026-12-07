"use client";

import { useLanguage } from "@/components/language-provider";
import { Reveal } from "@/components/reveal";
import { SectionLabel } from "@/components/ui";
import { getUiCopy } from "@/lib/ui-copy";

export function Toolchain({ className }: { className?: string }) {
  const { locale, t } = useLanguage();
  const ui = getUiCopy(locale);

  return (
    <div className={className}>
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <Reveal>
            <SectionLabel>{ui.console.stack.kicker}</SectionLabel>
            <h2 className="display mt-4 text-balance text-[clamp(1.9rem,3.4vw,3rem)]">
              {ui.console.stack.title}
            </h2>
            <p className="mt-4 max-w-md text-pretty text-sm leading-relaxed text-muted sm:text-base">
              {ui.console.stack.intro}
            </p>
            <p className="mt-5 max-w-md border-l-2 border-line pl-4 text-sm leading-relaxed text-muted">
              {ui.console.stack.note}
            </p>
          </Reveal>

          <Reveal delay={0.05}>
            <dl className="grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2">
              {t.stack.groups.map((group) => (
                <div key={group.label} className="bg-card p-5">
                  <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
                    {group.label}
                  </dt>
                  <dd className="mt-3 flex flex-wrap gap-x-3 gap-y-1.5 text-sm leading-relaxed text-ink/85">
                    {group.items.map((item) => (
                      <span key={item} className="rounded bg-raise px-1.5 py-0.5 font-mono text-[11px]">
                        {item}
                      </span>
                    ))}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
