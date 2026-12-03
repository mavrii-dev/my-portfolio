"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import { getUiCopy } from "@/lib/ui-copy";

export function AskLauncher() {
  const pathname = usePathname();
  const { locale } = useLanguage();
  const ui = getUiCopy(locale);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 360);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (pathname === "/ask") return null;

  const visible = pathname !== "/" || scrolled;

  return (
    <Link
      href="/ask"
      aria-label={ui.nav.ask}
      className={`fixed bottom-5 right-5 z-50 inline-flex h-10 items-center gap-2 rounded-full border border-line bg-card/90 px-3.5 text-[0.8rem] font-medium text-ink shadow-[0_12px_32px_-12px_rgba(0,0,0,0.5)] backdrop-blur-md transition-[opacity,transform] duration-300 hover:-translate-y-0.5 sm:bottom-6 sm:right-6 ${
        visible
          ? "pointer-events-auto opacity-100"
          : "pointer-events-none translate-y-2 opacity-0"
      }`}
    >
      <Sparkles className="size-3.5 text-accent" aria-hidden="true" />
      <span className="hidden sm:inline">{ui.nav.ask}</span>
      <ArrowUpRight className="size-3 text-muted" aria-hidden="true" />
    </Link>
  );
}
