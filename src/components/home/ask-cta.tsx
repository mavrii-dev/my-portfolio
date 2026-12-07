"use client";

import Link from "next/link";
import { ArrowRight, Sparkle } from "@phosphor-icons/react";
import { useLanguage } from "@/components/language-provider";
import { Reveal } from "@/components/reveal";
import { SectionLabel } from "@/components/ui";
import { getUiCopy } from "@/lib/ui-copy";

export function AskCta({ className }: { className?: string }) {
  const { locale } = useLanguage();
  const ui = getUiCopy(locale);

  return (
    <div className={className}>
      <div className="container-x">
        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:gap-14">
          <Reveal>
            <SectionLabel>{ui.home.askKicker}</SectionLabel>
            <h2 className="display mt-4 text-balance text-[clamp(1.9rem,3.4vw,3rem)]">
              {ui.home.askTitle}
            </h2>
            <p className="mt-4 max-w-md text-pretty text-sm leading-relaxed text-muted sm:text-base">
              {ui.home.askIntro}
            </p>
            <ul className="mt-6 space-y-2.5">
              {ui.home.askPoints.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-muted"
                >
                  <span
                    aria-hidden="true"
                    className="mt-[0.45em] size-1.5 shrink-0 rounded-full bg-accent"
                  />
                  {point}
                </li>
              ))}
            </ul>
            <Link href="/ask" className="btn-ink mt-7">
              {ui.home.askCta}
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </Reveal>

          <Reveal delay={0.05}>
            <div className="terminal">
              <div className="terminal-bar">
                <span className="flex shrink-0 gap-1.5" aria-hidden="true">
                  <span className="size-2.5 rounded-full bg-term-line-strong" />
                  <span className="size-2.5 rounded-full bg-term-line-strong" />
                  <span className="size-2.5 rounded-full bg-term-line-strong" />
                </span>
                <span className="truncate font-mono text-[11px] uppercase tracking-[0.14em] text-term-muted">
                  ask-mavrii
                </span>
                <span className="ml-auto hidden font-mono text-[11px] text-term-dim sm:inline">
                  {ui.ask.modelLabel}
                </span>
              </div>
              <div className="terminal-body space-y-4 p-4 sm:p-5">
                <div className="ml-auto w-fit max-w-[88%] rounded-xl rounded-br-sm bg-term-bg-3 px-3 py-2 text-term-text">
                  What is AURA and what can it do?
                </div>
                <div className="flex gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-md bg-term-accent text-[#2a1a08]"
                  >
                    <Sparkle className="size-3.5" weight="fill" />
                  </span>
                  <div className="min-w-0 flex-1 rounded-xl border border-term-line bg-term-bg-2 px-3 py-2.5">
                    <p className="text-term-text">
                      AURA is a desktop AI assistant with a LangGraph agent
                      underneath. It runs 15 tools behind one streaming PyQt5
                      window.
                    </p>
                    <div className="mt-2.5 flex items-center gap-2 border-t border-term-line pt-2">
                      <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-term-dim">
                        {ui.ask.sources}
                      </span>
                      <span className="rounded border border-term-line px-1.5 py-0.5 font-mono text-[10px] text-term-muted">
                        projects.md
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
