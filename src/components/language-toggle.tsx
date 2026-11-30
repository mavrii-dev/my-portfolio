"use client";

import { Globe } from "lucide-react";
import { useLocale } from "@/lib/locale";
import { cn } from "@/lib/utils";

export function LanguageToggle({ className }: { className?: string }) {
  const { locale, setLocale } = useLocale();

  function switchLanguage() {
    setLocale(locale === "en" ? "zh" : "en");
  }

  return (
    <button
      type="button"
      onClick={switchLanguage}
      aria-label={
        locale === "en" ? "Switch to Chinese" : "切换到英文"
      }
      className={cn(
        "relative grid size-9 place-items-center rounded-full border border-line text-ink transition-colors hover:border-ink/40 hover:bg-card",
        className,
      )}
    >
      <Globe
        className={cn(
          "absolute size-4 transition-transform duration-500",
          locale === "en" ? "rotate-0 scale-100" : "rotate-180 scale-0",
        )}
        aria-hidden="true"
      />
      <Globe
        className={cn(
          "absolute size-4 transition-transform duration-500",
          locale === "en" ? "-rotate-90 scale-0" : "rotate-90 scale-100",
        )}
        aria-hidden="true"
      />
    </button>
  );
}