"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, List, X } from "@phosphor-icons/react";
import { LanguageToggle } from "@/components/language-toggle";
import { useLanguage } from "@/components/language-provider";
import { Logo } from "@/components/logo";
import { SocialLinks } from "@/components/social-links";
import { ThemeToggle } from "@/components/theme-toggle";
import { getUiCopy } from "@/lib/ui-copy";
import { cn } from "@/lib/utils";

const links = [
  { key: "projects", href: "/projects" },
  { key: "about", href: "/about" },
  { key: "contact", href: "/contact" },
] as const;

export function SiteHeader() {
  const pathname = usePathname();
  const { locale } = useLanguage();
  const ui = getUiCopy(locale);
  const reduce = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const sentinelRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel) return;
    const observer = new IntersectionObserver(
      ([entry]) => setScrolled(!entry.isIntersecting),
      { threshold: 0 },
    );
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <div
        ref={sentinelRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-6"
      />
      <header className="sticky top-3 z-50">
        <div className="container-x">
          <div
            className={cn(
              "flex h-14 items-center justify-between gap-4 rounded-xl border px-2.5 backdrop-blur-xl transition-all duration-200 sm:px-3",
              scrolled || open
                ? "border-line bg-card/90 shadow-[0_20px_50px_-30px_rgba(6,30,20,0.55)]"
                : "border-line/70 bg-card/70",
            )}
          >
            <Link
              href="/"
              aria-label="Mavrii — home"
              className="relative z-10 inline-flex rounded-md"
            >
              <Logo className="transition-opacity duration-200 hover:opacity-75" />
            </Link>

            <nav aria-label="Primary" className="hidden md:block">
              <ul className="flex items-center gap-1">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      aria-current={isActive(link.href) ? "page" : undefined}
                      className={cn(
                        "inline-flex rounded-lg px-3 py-2 text-sm font-semibold transition-colors duration-200",
                        isActive(link.href)
                          ? "bg-raise text-ink"
                          : "text-muted hover:bg-raise/70 hover:text-ink",
                      )}
                    >
                      {ui.nav[link.key]}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="flex items-center gap-1.5">
              <ThemeToggle />
              <LanguageToggle />
              <Link
                href="/ask"
                className="group ml-1 hidden items-center gap-1.5 rounded-lg bg-ink px-3 py-2 text-sm font-semibold text-paper transition-opacity duration-200 hover:opacity-85 sm:inline-flex"
              >
                {ui.nav.ask}
                <ArrowUpRight
                  className="size-4 text-accent transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
              <button
                ref={menuButtonRef}
                type="button"
                onClick={() => setOpen((value) => !value)}
                aria-label={open ? ui.header.closeMenu : ui.header.openMenu}
                aria-expanded={open}
                aria-controls="mobile-navigation"
                className="grid size-9 place-items-center rounded-lg border border-line text-ink transition-colors duration-200 hover:bg-raise md:hidden"
              >
                {open ? (
                  <X className="size-4" aria-hidden="true" />
                ) : (
                  <List className="size-4" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-navigation"
            role="dialog"
            aria-modal="true"
            aria-label={ui.header.menuLabel}
            initial={reduce ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-3 top-[4.75rem] z-40 max-h-[calc(100dvh-6rem)] overflow-y-auto rounded-2xl border border-line bg-card shadow-2xl shadow-black/20 md:hidden"
          >
            <div className="flex min-h-full flex-col px-5 py-6">
              <nav aria-label="Mobile primary" className="flex-1">
                <ul className="space-y-1">
                  {links.map((link, index) => (
                    <motion.li
                      key={link.href}
                      initial={reduce ? false : { opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.03 + index * 0.05, duration: 0.3 }}
                    >
                      <Link
                        href={link.href}
                        onClick={() => setOpen(false)}
                        aria-current={isActive(link.href) ? "page" : undefined}
                        className={cn(
                          "flex items-center justify-between border-b border-line py-4 text-2xl font-medium tracking-tight",
                          isActive(link.href) ? "text-ink" : "text-muted",
                        )}
                      >
                        {ui.nav[link.key]}
                        <ArrowUpRight
                          className="size-4 text-muted"
                          aria-hidden="true"
                        />
                      </Link>
                    </motion.li>
                  ))}
                </ul>

                <Link
                  href="/ask"
                  onClick={() => setOpen(false)}
                  className="mt-6 flex items-center justify-between rounded-xl border border-line bg-card px-4 py-4"
                >
                  <span>
                    <span className="label text-accent">
                      {ui.nav.ask}
                    </span>
                    <span className="mt-2 block text-sm leading-relaxed text-muted">
                      {ui.ask.emptyBody}
                    </span>
                  </span>
                  <ArrowUpRight
                    className="size-5 shrink-0 text-accent"
                    aria-hidden="true"
                  />
                </Link>
              </nav>

              <div className="mt-8 flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
                <SocialLinks />
                <span className="label text-muted">{ui.footer.status}</span>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
