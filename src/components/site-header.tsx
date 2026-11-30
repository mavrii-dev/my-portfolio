"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Logo } from "@/components/logo";
import { SocialLinks } from "@/components/social-links";
import { ThemeToggle } from "@/components/theme-toggle";
import { LanguageToggle } from "@/components/language-toggle";
import { translations } from "@/lib/i18n";
import { useLocale } from "@/lib/locale";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

const sectionIds = site.nav.map((item) => item.id);

export function SiteHeader() {
  const { locale } = useLocale();
  const T = translations[locale];
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-42% 0px -52% 0px" },
    );

    for (const id of sectionIds) {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-[60] transition-[background-color,border-color,backdrop-filter] duration-500",
          scrolled
            ? "border-b border-line bg-paper/85 backdrop-blur-md"
            : "border-b border-transparent",
        )}
      >
        <div className="container-x flex h-[68px] items-center justify-between gap-6">
          <a
            href="#top"
            aria-label="Mavrii — back to top"
            className="group relative z-10 inline-flex"
          >
            <Logo className="transition-opacity hover:opacity-70" />
          </a>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-7">
              {site.nav.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className={cn(
                      "relative py-2 text-[0.82rem] font-medium transition-colors",
                      active === item.id
                        ? "text-ink"
                        : "text-muted hover:text-ink",
                    )}
                  >
                    {T.nav[item.id]}
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute -bottom-0.5 left-0 h-px bg-accent transition-all duration-300",
                        active === item.id ? "w-full" : "w-0",
                      )}
                    />
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <LanguageToggle />
            <a
              href="#contact"
              className="hidden items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-[0.8rem] font-medium text-paper transition-transform hover:-translate-y-0.5 sm:inline-flex"
            >
              {T.hero.sayHello}
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </a>
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={open}
              aria-controls="mobile-navigation"
              className="grid size-9 place-items-center rounded-full border border-line text-ink transition-colors hover:bg-card lg:hidden"
            >
              <Menu className="size-4" aria-hidden="true" />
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
            aria-label="Navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[75] overflow-y-auto bg-paper lg:hidden"
          >
            <div
              className="grid-lines pointer-events-none absolute inset-0 opacity-70"
              aria-hidden="true"
            />
            <div className="relative flex min-h-svh flex-col">
              <div className="container-x flex h-[68px] items-center justify-between">
                <Logo />
                <ThemeToggle />
                <LanguageToggle />
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    menuButtonRef.current?.focus();
                  }}
                  aria-label="Close navigation menu"
                  className="grid size-9 place-items-center rounded-full border border-line text-ink"
                >
                  <X className="size-4" aria-hidden="true" />
                </button>
              </div>

              <nav
                aria-label="Mobile primary"
                className="container-x flex flex-1 flex-col justify-center py-10"
              >
                <ul className="space-y-1">
                  {site.nav.map((item, index) => (
                    <motion.li
                      key={item.id}
                      initial={{ opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        delay: 0.06 + index * 0.05,
                        duration: 0.45,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                    >
                      <a
                        href={`#${item.id}`}
                        onClick={() => setOpen(false)}
                        className="group flex items-baseline justify-between border-b border-line py-3"
                      >
                        <span className="flex items-baseline gap-4">
                          <span className="label text-muted">
                            0{index + 1}
                          </span>
                          <span className="text-[clamp(2.1rem,9vw,3.4rem)] font-medium leading-none tracking-[-0.045em]">
                            {T.nav[item.id]}
                          </span>
                        </span>
                        <ArrowUpRight
                          className="size-5 text-muted transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent"
                          aria-hidden="true"
                        />
                      </a>
                    </motion.li>
                  ))}
                </ul>

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.36, duration: 0.4 }}
                  className="mt-10 flex flex-col gap-5"
                >
                  <SocialLinks showLabels />
                  <p className="label text-muted">{T.about.cta}</p>
                </motion.div>
              </nav>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
