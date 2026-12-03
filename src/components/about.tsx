"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import { Reveal } from "@/components/reveal";
import { SectionLabel } from "@/components/ui";
import { getUiCopy } from "@/lib/ui-copy";

function AgentSnippet() {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-card">
      <div className="flex items-center justify-between border-b border-line px-4 py-2.5">
        <span className="font-mono text-[0.64rem] text-muted">
          aura / agent.py
        </span>
        <span className="font-mono text-[0.58rem] uppercase tracking-[0.1em] text-accent">
          Python
        </span>
      </div>
      <pre className="overflow-x-auto p-4 font-mono text-[0.7rem] leading-[1.8] text-ink/85 sm:p-5">
        <code>
          <span className="text-muted">from</span> langgraph.prebuilt{" "}
          <span className="text-muted">import</span> create_react_agent{"\n\n"}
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

export function About() {
  const { locale, t } = useLanguage();
  const ui = getUiCopy(locale);

  return (
    <section id="about" className="scroll-mt-20 border-b border-line py-20 sm:py-28">
      <div className="container-x grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <Reveal>
          <SectionLabel>{ui.nav.about}</SectionLabel>
          <h2 className="mt-4 max-w-xl text-balance text-[clamp(2rem,4vw,3rem)] font-medium leading-[1.05] tracking-[-0.045em]">
            {t.about.title.lead}
            {t.about.title.accent}
            {t.about.title.tail}
          </h2>

          <p className="mt-5 max-w-xl text-pretty text-[1.02rem] leading-relaxed text-ink/85">
            {t.about.lead}
          </p>
          <p className="mt-4 max-w-xl text-pretty text-[0.92rem] leading-relaxed text-muted">
            {t.about.body[0]}
          </p>

          <dl className="mt-8 grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-3">
            {t.about.facts.map((fact) => (
              <div key={fact.label} className="bg-card p-4">
                <dt className="font-mono text-[0.6rem] uppercase tracking-[0.1em] text-muted">
                  {fact.label}
                </dt>
                <dd className="mt-1.5 text-[0.82rem] font-medium leading-snug">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>

          <Link
            href="/about"
            className="group mt-7 inline-flex items-center gap-1.5 text-sm font-medium text-ink transition-colors hover:text-accent"
          >
            {ui.nav.about}
            <ArrowRight
              className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </Reveal>

        <Reveal delay={0.06}>
          <div className="lg:sticky lg:top-24">
            <AgentSnippet />
            <p className="mt-3 font-mono text-[0.64rem] uppercase tracking-[0.1em] text-muted">
              {t.about.snippetCaption}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
