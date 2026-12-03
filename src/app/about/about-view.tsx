"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import { Reveal } from "@/components/reveal";
import { SiteFrame } from "@/components/site-frame";
import { SectionLabel, TechTag } from "@/components/ui";
import { getUiCopy } from "@/lib/ui-copy";

export function AboutView() {
  const { locale, t } = useLanguage();
  const ui = getUiCopy(locale);

  return (
    <SiteFrame>
      <section className="relative overflow-hidden border-b border-line">
        <div
          className="grid-lines mask-fade-b pointer-events-none absolute inset-0 opacity-60"
          aria-hidden="true"
        />
        <div className="container-x relative py-16 sm:py-20 lg:py-24">
          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:gap-16">
            <Reveal>
              <SectionLabel>{ui.about.kicker}</SectionLabel>
              <h1 className="mt-5 max-w-2xl text-balance text-[clamp(2.4rem,5vw,4rem)] font-medium leading-[1.02] tracking-[-0.055em]">
                {ui.about.title}
              </h1>
              <p className="mt-5 max-w-2xl text-pretty text-[1rem] leading-relaxed text-muted">
                {ui.about.intro}
              </p>
            </Reveal>

            <Reveal delay={0.05}>
              <dl className="grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-3 lg:grid-cols-1">
                {t.about.facts.map((fact) => (
                  <div key={fact.label} className="bg-card p-4">
                    <dt className="font-mono text-[0.6rem] uppercase tracking-[0.1em] text-muted">
                      {fact.label}
                    </dt>
                    <dd className="mt-1.5 text-[0.88rem] font-medium leading-snug">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="container-x py-14 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            <Reveal>
              <p className="text-pretty text-[clamp(1.15rem,2vw,1.4rem)] leading-[1.55] tracking-[-0.02em]">
                {t.about.lead}
              </p>
            </Reveal>
            <div className="mt-7 space-y-5 text-[0.95rem] leading-[1.85] text-muted">
              {t.about.body.map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}
            </div>
          </div>

          <Reveal delay={0.06}>
            <div className="rounded-xl border border-line bg-card p-5 sm:p-6">
              <h2 className="font-mono text-[0.64rem] uppercase tracking-[0.14em] text-accent">
                {ui.about.approach}
              </h2>
              <div className="mt-5 space-y-6">
                {ui.about.principles.map((principle, index) => (
                  <div key={principle.title} className="flex gap-4">
                    <span className="grid size-6 shrink-0 place-items-center rounded-md border border-line bg-raise font-mono text-[0.6rem] text-muted">
                      0{index + 1}
                    </span>
                    <div>
                      <h3 className="text-[0.92rem] font-medium">
                        {principle.title}
                      </h3>
                      <p className="mt-1 text-pretty text-[0.84rem] leading-relaxed text-muted">
                        {principle.body}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-line bg-card/30 py-14 sm:py-20">
        <div className="container-x">
          <Reveal>
            <SectionLabel>{ui.common.stack}</SectionLabel>
            <h2 className="mt-3 text-[clamp(1.8rem,3.4vw,2.5rem)] font-medium tracking-[-0.04em]">
              {ui.about.stackTitle}
            </h2>
          </Reveal>

          <div className="mt-8 grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {t.stack.groups.map((group, index) => (
              <Reveal
                key={group.label}
                delay={index * 0.04}
                className="bg-card p-5"
              >
                <h3 className="font-mono text-[0.62rem] uppercase tracking-[0.14em] text-accent">
                  {group.label}
                </h3>
                <ul className="mt-3 space-y-1.5">
                  {group.items.map((item) => (
                    <li key={item}>
                      <TechTag className="border-0 bg-transparent px-0 text-[0.68rem] normal-case tracking-normal text-muted">
                        {item}
                      </TechTag>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-10">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-paper transition-opacity hover:opacity-85"
            >
              {ui.about.cta}
              <ArrowRight
                className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </Reveal>
        </div>
      </section>
    </SiteFrame>
  );
}
