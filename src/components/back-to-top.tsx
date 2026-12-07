"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUp } from "@phosphor-icons/react";

export function BackToTop() {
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
          aria-label="Back to top"
          initial={reduce ? false : { opacity: 0, y: 12, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={reduce ? undefined : { opacity: 0, y: 12, scale: 0.9 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          whileHover={reduce ? undefined : { y: -2 }}
          whileTap={reduce ? undefined : { scale: 0.94 }}
          className="fixed bottom-[4.75rem] right-5 z-40 hidden size-10 place-items-center rounded-lg border border-line bg-card/90 text-ink shadow-lg shadow-black/20 backdrop-blur-md transition-colors hover:border-muted/50 hover:bg-raise sm:bottom-[5.25rem] sm:right-6 sm:grid"
        >
          <ArrowUp className="size-4" aria-hidden="true" />
        </motion.a>
      ) : null}
    </AnimatePresence>
  );
}
