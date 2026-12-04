"use client";

import Link from "next/link";
import { ArrowRight, Check, Sparkle } from "@phosphor-icons/react";
import { useLanguage } from "@/components/language-provider";
import { Reveal } from "@/components/reveal";
import { SectionLabel } from "@/components/ui";
import { getUiCopy } from "@/lib/ui-copy";

export function AskTeaser() {
  const { locale } = useLanguage();
  const ui = getUiCopy(locale);

  return (
    <section className="py-20 sm:py-28">
      <div className="container-x">
        <Reveal>
          <div className="grid overflow-hidden rounded-xl border border-line bg-card lg:grid-cols-[0.85fr_1.15fr]">
            <div className="flex flex-col p-6 sm:p-8 lg:p-10">
              <SectionLabel>{ui.home.askKicker}</SectionLabel>
              <h2 className="mt-4 max-w-md text-balance text-3xl font-medium leading-tight tracking-tighter sm:text-4xl lg:text-5xl">
                {ui.home.askTitle}
              </h2>
              <p className="mt-4 max-w-md text-pretty text-sm leading-relaxed text-muted sm:text-base">
                {ui.home.askIntro}
              </p>
              <ul className="mt-6 space-y-2.5">
                {ui.home.askPoints.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-ink/80"
                  >
                    <span className="mt-0.5 grid size-4 shrink-0 place-items-center rounded-full border border-line bg-raise">
                      <Check className="size-3 text-accent" aria-hidden="true" />
                    </span>
                    {point}
                  </li>
                ))}
              </ul>
              <div className="mt-auto pt-8">
                <Link
                  href="/ask"
                  className="group inline-flex items-center gap-2 rounded-lg bg-ink px-4 py-2.5 text-base font-semibold text-paper transition-[opacity,transform] duration-300 hover:opacity-85 active:scale-[0.98]"
                >
                  {ui.home.askCta}
                  <ArrowRight
                    className="size-4 transition-transform duration-300 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>

            <div className="relative overflow-hidden border-t border-line bg-raise/30 p-4 sm:p-6 lg:border-l lg:border-t-0 lg:p-8">
              <div
                className="grid-lines-fine pointer-events-none absolute inset-0 opacity-50"
                aria-hidden="true"
              />
              <div className="grain" aria-hidden="true" />

              <div className="relative mx-auto max-w-md overflow-hidden rounded-xl border border-line bg-card">
                <div className="flex items-center justify-between border-b border-line px-4 py-2.5">
                  <span className="inline-flex items-center gap-2">
                    <span className="grid size-6 place-items-center rounded-md bg-ink text-paper">
                      <Sparkle className="size-3.5" aria-hidden="true" />
                    </span>
                    <span className="text-sm font-medium">
                      Ask Mavrii
                    </span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.1em] text-muted">
                    <span className="size-1.5 rounded-full bg-accent" aria-hidden="true" />
                    {ui.ask.modelLabel}
                  </span>
                </div>

                <div className="space-y-3 p-4">
                  <div className="ml-auto w-fit max-w-[85%] rounded-lg rounded-br-sm bg-raise px-3 py-2 text-sm leading-relaxed text-ink">
                    What is AURA and what can it do?
                  </div>

                  <div className="flex gap-2">
                    <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-md bg-ink text-paper">
                      <Sparkle className="size-3.5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0 flex-1 rounded-lg border border-line bg-paper/60 px-3 py-2.5">
                      <p className="text-sm leading-relaxed text-ink/85">
                        AURA is a desktop AI assistant with a LangGraph agent
                        underneath. It runs 15 tools — web search, local
                        documents, tasks and reminders, SQLite memory and image
                        generation — behind one streaming PyQt5 window.
                      </p>
                      <div className="mt-2.5 flex items-center gap-1.5 border-t border-line pt-2">
                        <span className="font-mono text-xs uppercase tracking-[0.1em] text-muted">
                          {ui.ask.sources}
                        </span>
                        <span className="rounded border border-line bg-raise px-1.5 py-0.5 font-mono text-xs text-muted">
                          projects.md
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="border-t border-line p-3">
                  <div className="flex items-center gap-2 rounded-lg border border-line bg-paper px-3 py-2">
                    <span className="flex-1 truncate text-xs text-muted/70">
                      Ask a follow-up…
                    </span>
                    <span className="grid size-6 place-items-center rounded-md bg-ink text-paper">
                      <ArrowRight className="size-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
