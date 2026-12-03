"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, ArrowUp, Sparkles } from "lucide-react";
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
      <div
        className="grid-lines mask-fade-b pointer-events-none absolute inset-0 opacity-70"
        aria-hidden="true"
      />
      <div className="hero-glow" aria-hidden="true" />

      <div className="container-x relative z-10 pb-16 pt-20 sm:pt-24 lg:pb-20 lg:pt-28">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-4xl text-center"
        >
          <span className="inline-flex items-center gap-2.5 rounded-full border border-line bg-card/80 px-3 py-1.5 backdrop-blur-sm">
            <span className="pulse-dot size-1.5 rounded-full bg-accent text-accent" />
            <span className="font-mono text-[0.66rem] uppercase tracking-[0.14em] text-muted">
              {ui.home.kicker}
            </span>
          </span>

          <h1 className="mt-7 text-balance text-[clamp(2.7rem,6.6vw,5.2rem)] font-medium leading-[1.02] tracking-[-0.055em]">
            {ui.home.titleA}
            <br />
            <span className="text-muted">
              {ui.home.titleB}
              {ui.home.titleC}
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-pretty text-[1.02rem] leading-relaxed text-muted sm:text-[1.08rem]">
            {ui.home.intro}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/projects"
              className="group inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-paper transition-opacity hover:opacity-85"
            >
              {ui.home.primaryCta}
              <ArrowRight
                className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
            <Link
              href="/ask"
              className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-raise"
            >
              <Sparkles className="size-3.5 text-accent" aria-hidden="true" />
              {ui.home.secondaryCta}
            </Link>
          </div>

          <form
            onSubmit={submit}
            className="mx-auto mt-12 w-full max-w-2xl text-left"
          >
            <div className="rounded-xl border border-line bg-card p-2 shadow-[0_18px_50px_-24px_rgba(0,0,0,0.35)] transition-colors focus-within:border-muted/50">
              <div className="flex items-center gap-2">
                <Sparkles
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
                  className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-lg bg-ink px-3.5 text-[0.8rem] font-medium text-paper transition-opacity hover:opacity-85"
                >
                  <span className="hidden sm:inline">{ui.home.promptSend}</span>
                  <ArrowUp className="size-3.5" aria-hidden="true" />
                </button>
              </div>
              <div className="flex items-center justify-between gap-3 px-3 pb-1.5 pt-1.5">
                <span className="text-[0.66rem] text-muted/80">
                  {ui.home.promptHint}
                </span>
                <Link
                  href="/ask"
                  className="text-[0.66rem] font-medium text-muted transition-colors hover:text-accent"
                >
                  Ask Mavrii
                </Link>
              </div>
            </div>
          </form>

          <dl className="mx-auto mt-14 grid max-w-3xl gap-px overflow-hidden rounded-xl border border-line bg-line text-left sm:grid-cols-3">
            {ui.home.proof.map((item) => (
              <div key={item.value} className="bg-card/70 p-4 sm:p-5">
                <dt className="font-mono text-[0.62rem] uppercase tracking-[0.12em] text-accent">
                  {item.value}
                </dt>
                <dd className="mt-1.5 text-[0.8rem] leading-relaxed text-muted">
                  {item.label}
                </dd>
              </div>
            ))}
          </dl>
        </motion.div>
      </div>
    </section>
  );
}
