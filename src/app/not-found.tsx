"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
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
      <div className="relative max-w-md text-center">
        <LogoMark className="mx-auto size-16" />
        <p className="label mt-8 text-accent">404</p>
        <h1 className="mt-3 text-balance text-4xl font-medium tracking-[-0.045em]">
          {t.notFound.title}
        </h1>
        <p className="mt-4 text-pretty leading-relaxed text-muted">
          {t.notFound.body}
        </p>
        <Link
          href="/"
          className="group mt-8 inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-medium text-paper transition-transform hover:-translate-y-0.5"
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
