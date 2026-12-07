"use client";

import { useLayoutEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Sparkle } from "@phosphor-icons/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import mascot from "@/assets/mascot.png";
import { AgentTrace } from "@/components/console/agent-trace";
import { AskCta } from "@/components/home/ask-cta";
import { Systems } from "@/components/home/systems";
import { Toolchain } from "@/components/home/toolchain";
import { useLanguage } from "@/components/language-provider";
import { SocialLinks } from "@/components/social-links";
import { site } from "@/lib/site";
import { getUiCopy } from "@/lib/ui-copy";
import { cn } from "@/lib/utils";

function MaskLine({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span className={cn("block overflow-hidden pb-[0.12em] -mb-[0.12em]", className)}>
      <span className="block will-change-transform" data-line>
        {children}
      </span>
    </span>
  );
}

function AgentSnippet() {
  return (
    <div className="overflow-hidden rounded-xl border border-cream-20 bg-[color-mix(in_srgb,#06130e_86%,transparent)]">
      <div className="flex items-center justify-between border-b border-cream-20 px-4 py-2.5">
        <span className="font-mono text-xs text-cream-60">aura / agent.py</span>
        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--sun)]">
          Python
        </span>
      </div>
      <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-cream-90 sm:p-5">
        <code>
          <span className="text-cream-45">from</span> langgraph.prebuilt{" "}
          <span className="text-cream-45">import</span> create_react_agent{"\n\n"}
          tools = [{"\n"}
          {"    "}web_search,{"\n"}
          {"    "}read_document,{"\n"}
          {"    "}set_reminder,{"\n"}
          {"    "}generate_image,{"\n"}
          ]{"\n\n"}
          agent = create_react_agent({"\n"}
          {"    "}model=groq_chat,{"\n"}
          {"    "}tools=tools,{"\n"}
          {"    "}checkpointer=sqlite_memory,{"\n"}
          )
        </code>
      </pre>
    </div>
  );
}

export function Story() {
  const rootRef = useRef<HTMLDivElement>(null);
  const { locale, t } = useLanguage();
  const ui = getUiCopy(locale);
  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-line]").forEach((line) => {
        gsap.fromTo(
          line,
          { yPercent: 112, rotate: 1.2 },
          {
            yPercent: 0,
            rotate: 0,
            duration: 1.05,
            ease: "expo.out",
            scrollTrigger: {
              trigger: line.parentElement ?? line,
              start: "top 92%",
              once: true,
            },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((element) => {
        gsap.fromTo(
          element,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: {
              trigger: element,
              start: "top 92%",
              once: true,
            },
          },
        );
      });

      const growth = root.querySelector<HTMLElement>("[data-growth-text]");
      const growthSection = growth?.closest("section");
      if (growth && growthSection) {
        gsap
          .timeline({
            scrollTrigger: {
              trigger: growthSection,
              start: "top top",
              end: "bottom bottom",
              scrub: 1,
            },
          })
          .fromTo(
            growth,
            { scale: 0.94, opacity: 0 },
            { scale: 1, opacity: 1, duration: 0.24, ease: "power1.out" },
          )
          .to(growth, { scale: 1.04, opacity: 1, duration: 0.6, ease: "none" })
          .to(growth, { scale: 1.08, opacity: 0, duration: 0.16, ease: "power1.in" });
      }
    }, root);

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    const timer = window.setTimeout(refresh, 450);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("load", refresh);
      ctx.revert();
    };
  }, []);

  return (
    <div ref={rootRef} className="story-root">
      <div className="story-content">
        {/* ——— 01 · Sky ——— */}
        <section
          id="ch-sky"
          className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden px-4 pb-8 pt-28 sm:px-6 lg:px-10 lg:pt-32"
        >
          <div className="mx-auto flex w-full max-w-[1320px] flex-1 flex-col justify-center">
            <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.94fr)] lg:items-center lg:gap-10">
              <div className="relative">
                <div
                  className="pointer-events-none absolute -inset-x-10 -inset-y-12 -z-10 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.58),transparent_68%)]"
                  aria-hidden="true"
                />

                <div className="flex flex-wrap items-center gap-3" data-reveal>
                  <span className="eyebrow rounded-full border border-[#16241c]/15 bg-white/70 px-3 py-1.5 text-[#16241c]/70">
                    {t.hero.eyebrow}
                  </span>
                  <span className="h-px w-10 bg-ink/20" aria-hidden="true" />
                  <span className="eyebrow hidden text-[#16241c]/55 sm:inline">
                    {ui.home.kicker}
                  </span>
                </div>

                <p
                  className="mt-7 font-display text-2xl font-medium tracking-tight text-[var(--hero-ink)] sm:text-3xl"
                  data-reveal
                >
                  {t.hero.greeting}{" "}
                  <span className="text-accent">Mavrii</span>
                </p>

                <h1 className="hero-title display mt-3 text-[var(--hero-ink)]">
                  <MaskLine>{ui.home.titleA}</MaskLine>
                  <MaskLine className="text-accent">
                    {ui.home.titleB}
                    {ui.home.titleC}
                  </MaskLine>
                </h1>

                <p
                  className="on-sky mt-6 max-w-xl text-pretty text-base leading-relaxed text-[var(--hero-ink)]/75 sm:text-lg"
                  data-reveal
                >
                  {ui.home.intro}
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3" data-reveal>
                  <Link href="/projects" className="btn-hero">
                    {ui.home.primaryCta}
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                  <Link href="/ask" className="btn-hero-outline">
                    <Sparkle className="size-4 text-accent" aria-hidden="true" />
                    {ui.home.secondaryCta}
                  </Link>
                </div>
              </div>

              <div className="relative" data-reveal>
                <AgentTrace copy={ui.console} />
              </div>
            </div>
          </div>

          <div className="mx-auto flex w-full max-w-[1320px] items-end justify-between gap-4">
            <div className="flex items-center gap-3 text-[var(--hero-ink)]/55">
              <span className="eyebrow">{ui.story.scrollHint}</span>
              <span className="relative h-10 w-px overflow-hidden bg-ink/15">
                <span className="absolute inset-x-0 top-0 h-4 animate-[scroll-line_2.4s_ease-in-out_infinite] bg-accent" />
              </span>
            </div>
            <p className="hidden font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--hero-ink)]/45 sm:block">
              {ui.story.chapterSky}
            </p>
          </div>
        </section>

        {/* ——— Growth interlude ——— */}
        <section
          id="ch-growth"
          className="growth-section relative px-4 sm:px-6"
          aria-label={ui.story.growthLead}
        >
          <div className="growth-sticky">
            <div className="relative mx-auto max-w-6xl text-center">
              <div
                className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_center,rgba(6,32,22,0.55),transparent_72%)]"
                aria-hidden="true"
              />
              <div data-growth-text className="relative z-10">
                <p className="eyebrow text-cream-70">{ui.story.chapterSky}</p>
                <h2 className="display on-night mx-auto mt-5 max-w-6xl text-balance text-[clamp(2.6rem,7vw,6.6rem)] leading-[0.96] text-cream">
                  <MaskLine>{ui.story.growthLead}</MaskLine>
                  <MaskLine className="text-[var(--sun)]">
                    {ui.story.growthAccent}
                  </MaskLine>
                </h2>
                <p className="mx-auto mt-6 max-w-md text-pretty font-display text-2xl text-cream-80 sm:text-3xl">
                  {ui.story.growthTail}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ——— 02 · Grove ——— */}
        <section
          id="ch-grove"
          className="relative scroll-mt-24 px-4 py-24 sm:px-6 lg:py-32"
        >
          <div className="mx-auto max-w-[1080px]">
            <div className="glass-panel rounded-[2rem_1rem_2rem_1rem] p-5 sm:p-8 lg:p-12">
              <Systems />
            </div>
          </div>
        </section>

        {/* ——— 03 · Roots ——— */}
        <section
          id="ch-roots"
          className="relative scroll-mt-24 px-4 py-24 sm:px-6 lg:py-32"
        >
          <div className="mx-auto max-w-[1180px]">
            <div className="glass-dark grid gap-12 rounded-[1rem_2rem_1rem_2rem] p-6 sm:p-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:p-14">
              <div>
                <p className="eyebrow text-[var(--sun)]" data-reveal>
                  {ui.story.chapterRoots}
                </p>
                <h2 className="display mt-4 text-[clamp(2.2rem,4.4vw,3.8rem)] text-cream">
                  <MaskLine>{t.about.title.lead}</MaskLine>
                  <MaskLine className="text-[var(--sun)]">
                    {t.about.title.accent}
                    {t.about.title.tail}
                  </MaskLine>
                </h2>
                <p className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-cream-90" data-reveal>
                  {t.about.lead}
                </p>
                <p className="mt-4 max-w-xl text-pretty text-sm leading-relaxed text-cream-65" data-reveal>
                  {t.about.body[0]}
                </p>

                <dl className="mt-8 grid gap-px overflow-hidden rounded-xl border border-cream-15 bg-cream-10 sm:grid-cols-3">
                  {t.about.facts.map((fact) => (
                    <div
                      key={fact.label}
                      className="bg-[color-mix(in_srgb,#06130e_70%,transparent)] p-4"
                    >
                      <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-cream-45">
                        {fact.label}
                      </dt>
                      <dd className="mt-1.5 text-sm font-medium leading-snug text-cream-90">
                        {fact.value}
                      </dd>
                    </div>
                  ))}
                </dl>

                <Link
                  href="/about"
                  className="story-link mt-7 text-sm text-[var(--sun)]"
                >
                  {ui.nav.about}
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </div>

              <div className="relative">
                <div className="mx-auto max-w-md">
                  <Image
                    src={mascot}
                    alt={t.site.mascotAlt}
                    width={404}
                    height={352}
                    className="float-slow mx-auto w-32 drop-shadow-[0_24px_40px_rgba(0,0,0,0.45)] sm:w-40"
                    priority={false}
                  />
                  <div className="mt-6 -rotate-[1deg]">
                    <AgentSnippet />
                  </div>
                  <p className="mt-3 text-center font-mono text-[11px] uppercase tracking-[0.14em] text-cream-45">
                    {t.about.snippetCaption}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ——— 04 · Canopy ——— */}
        <section
          id="ch-canopy"
          className="relative scroll-mt-24 px-4 py-24 sm:px-6 lg:py-32"
        >
          <div className="mx-auto max-w-[1080px]">
            <div className="glass-panel rounded-[2rem_1rem_2rem_1rem] p-5 sm:p-8 lg:p-12">
              <Toolchain />
            </div>
          </div>
        </section>

        {/* ——— 05 · Clearing ——— */}
        <section
          id="ch-clearing"
          className="relative scroll-mt-24 px-4 py-24 sm:px-6 lg:py-32"
        >
          <div className="mx-auto max-w-[1080px]">
            <div className="glass-dark rounded-[2rem_1rem_2rem_1rem] p-5 sm:p-8 lg:p-12">
              <AskCta />
            </div>
          </div>
        </section>

        {/* ——— 06 · Horizon ——— */}
        <section
          id="ch-horizon"
          className="relative flex min-h-[92svh] scroll-mt-24 items-center overflow-hidden px-4 py-24 sm:px-6"
        >
          <div
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(6,18,14,0.62),rgba(6,18,14,0.18)_52%,transparent_78%)]"
            aria-hidden="true"
          />
          <div className="on-dusk relative mx-auto w-full max-w-[1040px] text-center">
            <p className="eyebrow text-cream-70">{ui.story.chapterHorizon}</p>
            <h2 className="display mx-auto mt-5 max-w-4xl text-balance text-[clamp(2.4rem,6vw,5.6rem)] text-cream">
              <MaskLine>{ui.story.horizonTitle}</MaskLine>
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-pretty text-base leading-relaxed text-cream-80">
              {ui.story.horizonBody}
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <a href={"mailto:" + site.email} className="btn-sun">
                {ui.contact.emailCta}
                <ArrowRight className="size-4" aria-hidden="true" />
              </a>
              <SocialLinks />
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 font-mono text-[11px] uppercase tracking-[0.14em] text-cream-70">
              <Link href="/projects" className="link-underline">
                {ui.nav.projects}
              </Link>
              <Link href="/about" className="link-underline">
                {ui.nav.about}
              </Link>
              <Link href="/ask" className="link-underline">
                {ui.nav.ask}
              </Link>
            </div>

            <div className="mt-12 flex flex-wrap items-center justify-center gap-3">
              <span className="rounded-full border border-cream-20 bg-cream-10 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-cream-80">
                {ui.common.available}
              </span>
              <span className="inline-flex items-center gap-2 text-sm text-cream-80">
                <span className="size-1.5 rounded-full bg-ok" aria-hidden="true" />
                {ui.console.contact.availability}
              </span>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
