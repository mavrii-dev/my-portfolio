"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { translations } from "@/lib/i18n";
import { useLocale } from "@/lib/locale";
import { ArrowUp } from "lucide-react";

export function BackToTop() {
  const { locale } = useLocale();
  const T = translations[locale];
  const [visible, setVisible] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 720);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.a
          href="#top"
          aria-label={T.backToTop.label}
          initial={reduce ? false : { opacity: 0, y: 12, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={reduce ? undefined : { opacity: 0, y: 12, scale: 0.9 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          whileHover={reduce ? undefined : { y: -2 }}
          whileTap={reduce ? undefined : { scale: 0.94 }}
          className="fixed bottom-5 right-5 z-[70] grid size-11 place-items-center rounded-full border border-line bg-paper/90 text-ink shadow-[0_10px_30px_rgba(0,0,0,0.12)] backdrop-blur-sm transition-colors hover:border-ink/40 hover:bg-card sm:bottom-7 sm:right-7"
        >
          <ArrowUp className="size-4" aria-hidden="true" />
        </motion.a>
      ) : null}
    </AnimatePresence>
  );
}
