"use client";

import { LogoMark } from "@/components/logo";
import { translations } from "@/lib/i18n";
import { useLocale } from "@/lib/locale";

export function IntroLoader() {
  const { locale } = useLocale();
  const T = translations[locale];

  return (
    <div className="intro-loader" aria-hidden="true">
      <div className="flex w-[min(78vw,320px)] flex-col items-center">
        <LogoMark className="intro-mark size-14" />
        <p className="intro-mark mt-5 text-2xl font-semibold tracking-[-0.04em]">
          mavrii<span className="text-accent">.</span>
        </p>
        <div className="mt-6 h-px w-full overflow-hidden bg-line">
          <div className="intro-bar h-px w-full bg-accent" />
        </div>
        <p className="label mt-4 text-muted">{T.introLoader.loading}</p>
      </div>
    </div>
  );
}
