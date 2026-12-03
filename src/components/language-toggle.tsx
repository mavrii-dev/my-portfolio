"use client";

import { useLanguage } from "@/components/language-provider";
import { cn } from "@/lib/utils";

export function LanguageToggle({ className }: { className?: string }) {
  const { locale, toggleLocale, t } = useLanguage();
  const next = locale === "en" ? "zh" : "en";
  const label = next === "zh" ? t.toggle.toChinese : t.toggle.toEnglish;
  const glyph = next === "zh" ? t.toggle.chineseLabel : t.toggle.englishLabel;

  return (
    <button
      type="button"
      onClick={toggleLocale}
      aria-label={label}
      title={label}
      lang={next === "zh" ? "zh-Hans" : "en"}
      className={cn(
        "inline-flex h-9 items-center justify-center rounded-full border border-line px-3 text-[0.7rem] font-medium tracking-wide text-ink transition-colors hover:border-muted/50 hover:bg-raise",
        className,
      )}
    >
      <span aria-hidden="true">{glyph}</span>
    </button>
  );
}
