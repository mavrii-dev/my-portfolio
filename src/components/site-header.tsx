"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Menu, X } from "lucide-react";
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
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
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
      <header
        className={cn(
          "sticky top-0 z-50 transition-colors duration-300",
          scrolled || open
            ? "border-b border-line bg-paper/85 backdrop-blur-xl"
            : "border-b border-transparent bg-transparent",
        )}
      >
        <div className="container-x flex h-16 items-center justify-between gap-6">
          <Link
            href="/"
            aria-label="Mavrii — home"
            className="relative z-10 inline-flex rounded-md"
          >
            <Logo className="transition-opacity hover:opacity-75" />
          </Link>

          <nav aria-label="Primary" className="hidden md:block">
            <ul className="flex items-center gap-1">
              {links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={isActive(link.href) ? "page" : undefined}
                    className={cn(
                      "inline-flex rounded-full px-3.5 py-2 text-[0.83rem] font-medium transition-colors",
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
              className="group ml-1 hidden items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-[0.82rem] font-medium text-paper transition-opacity hover:opacity-85 sm:inline-flex"
            >
              {ui.nav.ask}
              <ArrowUpRight
                className="size-3.5 text-accent transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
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
              className="grid size-9 place-items-center rounded-full border border-line text-ink transition-colors hover:bg-raise md:hidden"
            >
              {open ? (
                <X className="size-4" aria-hidden="true" />
              ) : (
                <Menu className="size-4" aria-hidden="true" />
              )}
            </button>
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
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduce ? undefined : { opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-x-0 bottom-0 top-16 z-40 overflow-y-auto border-t border-line bg-paper md:hidden"
          >
            <div className="container-x flex min-h-full flex-col py-8">
              <nav aria-label="Mobile primary" className="flex-1">
                <ul className="space-y-1">
                  {links.map((link, index) => (
                    <motion.li
                      key={link.href}
                      initial={reduce ? false : { opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.03 + index * 0.035, duration: 0.3 }}
                    >
                      <Link
                        href={link.href}
                        onClick={() => setOpen(false)}
                        aria-current={isActive(link.href) ? "page" : undefined}
                        className={cn(
                          "flex items-center justify-between border-b border-line py-4 text-2xl font-medium tracking-[-0.03em]",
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
