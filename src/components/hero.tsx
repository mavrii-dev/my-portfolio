"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, ArrowUp, Sparkle } from "@phosphor-icons/react";
import { OrbitField } from "@/components/orbit-field";
import { useLanguage } from "@/components/language-provider";
import { getUiCopy } from "@/lib/ui-copy";

export function Hero() {
  const router = useRouter();
  const reduce = useReducedMotion();
  const { locale } = useLanguage();
  const ui = getUiCopy(locale);
  const [prompt, setPrompt] = useState("");

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const question = prompt.trim();
    router.push(
      question ? `/ask?q=${encodeURIComponent(question)}` : "/ask",
    );
  }

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-line"
    >
      <div className="grain" aria-hidden="true" />

      <div className="container-x relative z-10 pb-16 pt-20 sm:pt-24 lg:pb-24 lg:pt-28">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-8">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-2xl"
          >
            <span className="inline-flex items-center gap-2.5 rounded-md border border-line bg-card/80 px-3 py-1.5 backdrop-blur-sm">
              <span className="pulse-dot size-1.5 rounded-full bg-accent text-accent" />
              <span className="font-mono text-xs uppercase tracking-[0.14em] text-muted">
                {ui.home.kicker}
              </span>
            </span>

            <h1 className="text-gradient mt-7 text-balance text-4xl font-medium leading-none tracking-tighter sm:text-5xl lg:text-6xl xl:text-7xl">
              {ui.home.titleA}
              <br />
              <span>
                {ui.home.titleB}
                {ui.home.titleC}
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-muted sm:text-lg">
              {ui.home.intro}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/projects"
                className="group inline-flex items-center gap-2 rounded-lg bg-ink px-4 py-2.5 text-base font-semibold text-paper transition-[opacity,transform] duration-300 hover:opacity-85 active:scale-[0.98]"
              >
                {ui.home.primaryCta}
                <ArrowRight
                  className="size-4 transition-transform duration-300 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
              <Link
                href="/ask"
                className="inline-flex items-center gap-2 rounded-lg border border-line px-4 py-2.5 text-base font-semibold text-ink transition-colors duration-300 hover:bg-raise active:scale-[0.98]"
              >
                <Sparkle className="size-4 text-accent" aria-hidden="true" />
                {ui.home.secondaryCta}
              </Link>
            </div>

            <form onSubmit={submit} className="mt-10 w-full max-w-xl text-left">
              <div className="rounded-xl border border-line bg-card p-2 transition-colors focus-within:border-muted/50">
                <div className="flex items-center gap-2">
                  <Sparkle
                    className="ml-2.5 size-4 shrink-0 text-accent"
                    aria-hidden="true"
                  />
                  <input
                    value={prompt}
                    onChange={(event) => setPrompt(event.target.value)}
                    placeholder={ui.home.promptPlaceholder}
                    aria-label={ui.home.promptPlaceholder}
                    maxLength={2000}
                    className="h-10 min-w-0 flex-1 bg-transparent px-1 text-sm text-ink outline-none placeholder:text-muted/70"
                  />
                  <button
                    type="submit"
                    className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-lg bg-ink px-3.5 text-sm font-semibold text-paper transition-[opacity,transform] duration-300 hover:opacity-85 active:scale-[0.98]"
                  >
                    <span className="hidden sm:inline">{ui.home.promptSend}</span>
                    <ArrowUp className="size-4" aria-hidden="true" />
                  </button>
                </div>
                <div className="flex items-center justify-between gap-3 px-3 pb-1.5 pt-1.5">
                  <span className="text-xs text-muted/80">
                    {ui.home.promptHint}
                  </span>
                  <Link
                    href="/ask"
                    className="text-xs font-medium text-muted transition-colors duration-300 hover:text-accent"
                  >
                    Ask Mavrii
                  </Link>
                </div>
              </div>
            </form>
          </motion.div>

          <div className="relative hidden lg:flex lg:justify-end">
            <OrbitField className="h-[360px] w-[360px] text-ink/80 xl:h-[420px] xl:w-[420px]" />
            <span className="absolute bottom-6 right-2 font-mono text-xs uppercase tracking-[0.14em] text-muted">
              AURA · 15 tools
            </span>
          </div>
        </div>

        <dl className="mt-16 grid gap-px overflow-hidden rounded-xl border border-line bg-line text-left sm:grid-cols-3">
          {ui.home.proof.map((item) => (
            <div key={item.value} className="bg-card/70 p-4 sm:p-5">
              <dt className="font-mono text-xs uppercase tracking-[0.12em] text-accent">
                {item.value}
              </dt>
              <dd className="mt-1.5 text-sm leading-relaxed text-muted">
                {item.label}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
