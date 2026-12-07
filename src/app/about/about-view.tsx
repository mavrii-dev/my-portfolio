"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react";
import mascot from "@/assets/mascot.png";
import { useLanguage } from "@/components/language-provider";
import { Reveal } from "@/components/reveal";
import { SiteFrame } from "@/components/site-frame";
import { SectionLabel, TechTag } from "@/components/ui";
import { getUiCopy } from "@/lib/ui-copy";

export function AboutView() {
  const { locale, t } = useLanguage();
  const ui = getUiCopy(locale);

  return (
    <SiteFrame canvas="ambient">
      <section className="relative overflow-hidden border-b border-line">
        <div className="container-x relative py-16 sm:py-20 lg:py-24">
          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:gap-16">
            <Reveal>
              <SectionLabel>{ui.about.kicker}</SectionLabel>
              <h1 className="display mt-5 max-w-2xl text-balance text-[clamp(2.1rem,4.2vw,3.4rem)]">
                {ui.about.title}
              </h1>
              <p className="mt-5 max-w-2xl text-pretty text-base leading-relaxed text-muted">
                {ui.about.intro}
              </p>
            </Reveal>

            <Reveal delay={0.05}>
              <dl className="grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-3 lg:grid-cols-1">
                {t.about.facts.map((fact) => (
                  <div key={fact.label} className="bg-card p-4">
                    <dt className="font-mono text-xs uppercase tracking-[0.1em] text-muted">
                      {fact.label}
                    </dt>
                    <dd className="mt-1.5 text-sm font-medium leading-snug">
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
              <p className="text-pretty text-lg leading-relaxed tracking-tight sm:text-xl">
                {t.about.lead}
              </p>
            </Reveal>
            <div className="mt-7 space-y-5 text-sm leading-relaxed text-muted sm:text-base">
              {t.about.body.map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}
            </div>
          </div>

          <Reveal delay={0.06}>
            <div className="rounded-xl border border-line bg-card p-5 sm:p-6">
              <div className="flex items-center gap-3">
                <span className="grid size-12 shrink-0 place-items-center overflow-hidden rounded-full border border-line bg-raise">
                  <Image
                    src={mascot}
                    alt={t.site.mascotAlt}
                    width={404}
                    height={352}
                    className="size-9 object-cover object-top"
                    priority={false}
                  />
                </span>
                <div className="min-w-0">
                  <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-accent">
                    {ui.about.approach}
                  </h2>
                  <p className="mt-1 font-mono text-[11px] text-muted">
                    Ali · Mavrii
                  </p>
                </div>
              </div>
              <div className="mt-5 space-y-6">
                {ui.about.principles.map((principle, index) => (
                  <div key={principle.title} className="flex gap-4">
                    <span className="grid size-6 shrink-0 place-items-center rounded-md border border-line bg-raise font-mono text-xs text-muted">
                      0{index + 1}
                    </span>
                    <div>
                      <h3 className="text-sm font-medium">
                        {principle.title}
                      </h3>
                      <p className="mt-1 text-pretty text-sm leading-relaxed text-muted">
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
            <h2 className="display mt-3 text-[clamp(1.6rem,2.6vw,2.2rem)]">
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
                <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-accent">
                  {group.label}
                </h3>
                <ul className="mt-3 space-y-1.5">
                  {group.items.map((item) => (
                    <li key={item}>
                      <TechTag className="border-0 bg-transparent px-0 text-xs normal-case tracking-normal text-muted">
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
              className="btn-ink"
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
