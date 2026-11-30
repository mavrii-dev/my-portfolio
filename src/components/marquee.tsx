"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "motion/react";
import { cn } from "@/lib/utils";
import { translations } from "@/lib/i18n";
import { useLocale } from "@/lib/locale";

function Row({
  phrases,
  reverse = false,
  outline = false,
}: {
  phrases: string[];
  reverse?: boolean;
  outline?: boolean;
}) {
  return (
    <div
      className={cn("marquee-track", reverse && "marquee-reverse")}
      aria-hidden="true"
    >
      {[0, 1].map((copy) => (
        <div key={copy} className="flex shrink-0 items-center">
          {phrases.map((text) => (
            <span
              key={`${copy}-${text}`}
              className={cn(
                "mx-5 flex items-center gap-5 whitespace-nowrap text-sm font-medium tracking-[-0.01em] sm:mx-7",
                outline && "text-outline",
              )}
            >
              {text}
              <span className="text-accent" aria-hidden="true">
                ✦
              </span>
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}

export function Marquee() {
  const { locale } = useLocale();
  const T = translations[locale];
  const items = T.marquee.items;
  const secondary = T.marquee.secondary;

  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const velocity = useVelocity(scrollY);
  const smooth = useSpring(velocity, {
    stiffness: 120,
    damping: 30,
    mass: 0.4,
  });
  const skewX = useTransform(smooth, [-2500, 0, 2500], [-4, 0, 4], {
    clamp: true,
  });

  return (
    <div
      className="marquee overflow-hidden border-y border-line bg-card/40 py-3"
      aria-label={T.marquee.label}
    >
      <motion.div
        style={reduce ? undefined : { skewX }}
        className="space-y-2 will-change-transform"
      >
        <Row phrases={items} />
        <Row phrases={secondary} reverse outline />
      </motion.div>
    </div>
  );
}
