"use client";

import Link from "next/link";
import { ArrowLeft } from "@phosphor-icons/react";
import { useLanguage } from "@/components/language-provider";
import { LogoMark } from "@/components/logo";

export default function NotFound() {
  const { t } = useLanguage();

  return (
    <main className="relative grid min-h-svh place-items-center overflow-hidden px-6">
      <div
        className="grid-lines mask-fade-b pointer-events-none absolute inset-0 opacity-70"
        aria-hidden="true"
      />
      <div className="grain" aria-hidden="true" />
      <div className="relative max-w-md text-center">
        <LogoMark className="mx-auto size-16" />
        <p className="label mt-8 text-accent">404</p>
        <h1 className="mt-3 text-balance text-4xl font-medium tracking-tighter">
          {t.notFound.title}
        </h1>
        <p className="mt-4 text-pretty leading-relaxed text-muted">
          {t.notFound.body}
        </p>
        <Link
          href="/"
          className="group mt-8 inline-flex items-center gap-2 rounded-lg bg-ink px-4 py-2.5 text-base font-semibold text-paper transition-[transform,opacity] duration-300 hover:-translate-y-0.5 active:scale-[0.98]"
        >
          <ArrowLeft
            className="size-4 transition-transform group-hover:-translate-x-0.5"
            aria-hidden="true"
          />
          {t.notFound.back}
        </Link>
      </div>
    </main>
  );
}
