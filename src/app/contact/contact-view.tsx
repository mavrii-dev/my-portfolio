"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight, Mail, Sparkles } from "lucide-react";
import { CopyEmail } from "@/components/copy-email";
import { useLanguage } from "@/components/language-provider";
import { Reveal } from "@/components/reveal";
import { SiteFrame } from "@/components/site-frame";
import { GitHubIcon, HuggingFaceIcon } from "@/components/icons";
import { SectionLabel } from "@/components/ui";
import { site } from "@/lib/site";
import { getUiCopy } from "@/lib/ui-copy";

export function ContactView() {
  const { locale } = useLanguage();
  const ui = getUiCopy(locale);

  const channels = [
    {
      href: site.github,
      label: "GitHub",
      detail: "github.com/mavrii-dev",
      icon: GitHubIcon,
      external: true,
    },
    {
      href: site.huggingface,
      label: "Hugging Face",
      detail: "huggingface.co/mavrii-dev",
      icon: HuggingFaceIcon,
      external: true,
    },
    {
      href: `mailto:${site.email}`,
      label: ui.common.email,
      detail: site.email,
      icon: Mail,
      external: false,
    },
  ];

  return (
    <SiteFrame>
      <section className="relative overflow-hidden border-b border-line">
        <div
          className="grid-lines mask-fade-b pointer-events-none absolute inset-0 opacity-60"
          aria-hidden="true"
        />
        <div className="hero-glow" aria-hidden="true" />
        <div className="container-x relative py-16 sm:py-20 lg:py-24">
          <Reveal>
            <SectionLabel>{ui.contact.kicker}</SectionLabel>
            <h1 className="mt-5 max-w-3xl text-balance text-[clamp(2.4rem,5vw,4rem)] font-medium leading-[1.02] tracking-[-0.055em]">
              {ui.contact.title}
            </h1>
            <p className="mt-5 max-w-2xl text-pretty text-[1rem] leading-relaxed text-muted">
              {ui.contact.intro}
            </p>
            <span className="mt-6 inline-flex items-center gap-2 rounded-full border border-line bg-card px-3 py-1.5">
              <span className="pulse-dot size-1.5 rounded-full bg-accent text-accent" />
              <span className="font-mono text-[0.64rem] uppercase tracking-[0.12em] text-muted">
                {ui.contact.availability}
              </span>
            </span>
          </Reveal>
        </div>
      </section>

      <section className="container-x py-14 sm:py-20">
        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal>
            <div className="rounded-xl border border-line bg-card p-6 sm:p-8">
              <span className="font-mono text-[0.64rem] uppercase tracking-[0.14em] text-accent">
                {ui.common.email}
              </span>
              <a
                href={`mailto:${site.email}`}
                className="mt-3 block break-all text-[clamp(1.3rem,3.4vw,2rem)] font-medium tracking-[-0.035em] transition-colors hover:text-accent"
              >
                {site.email}
              </a>
              <p className="mt-3 text-[0.88rem] leading-relaxed text-muted">
                {ui.contact.note}
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${site.email}`}
                  className="group inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-paper transition-opacity hover:opacity-85"
                >
                  {ui.contact.emailCta}
                  <Mail
                    className="size-4 transition-transform duration-200 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
                <CopyEmail email={site.email} />
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.05}>
            <div className="rounded-xl border border-line bg-card p-6 sm:p-8">
              <h2 className="font-mono text-[0.64rem] uppercase tracking-[0.14em] text-muted">
                {ui.contact.collaborations}
              </h2>
              <ul className="mt-4 space-y-3">
                {ui.contact.collaborationItems.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-[0.9rem] leading-relaxed text-ink/85"
                  >
                    <span
                      className="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-accent"
                      aria-hidden="true"
                    />
                    {item}
                  </li>
                ))}
              </ul>
              <Link
                href="/ask"
                className="group mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-ink transition-colors hover:text-accent"
              >
                <Sparkles className="size-3.5 text-accent" aria-hidden="true" />
                {ui.nav.ask}
                <ArrowRight
                  className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </Reveal>
        </div>

        <div className="mt-12">
          <h2 className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-muted">
            {ui.contact.channels}
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            {channels.map(({ href, label, detail, icon: Icon, external }, index) => (
              <Reveal key={label} delay={index * 0.04}>
                <a
                  href={href}
                  {...(external
                    ? { target: "_blank", rel: "noreferrer noopener" }
                    : {})}
                  className="group flex items-center gap-4 rounded-xl border border-line bg-card p-5 transition-colors hover:border-muted/40"
                >
                  <span className="grid size-10 shrink-0 place-items-center rounded-lg border border-line bg-raise text-ink transition-colors group-hover:text-accent">
                    <Icon className="size-4" aria-hidden="true" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center gap-1 text-[0.88rem] font-medium">
                      {label}
                      {external ? (
                        <ArrowUpRight
                          className="size-3 text-muted transition-colors group-hover:text-accent"
                          aria-hidden="true"
                        />
                      ) : null}
                    </span>
                    <span className="mt-0.5 block truncate font-mono text-[0.66rem] text-muted">
                      {detail}
                    </span>
                  </span>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </SiteFrame>
  );
}
