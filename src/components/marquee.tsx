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

const items = [
  "Learn by building",
  "Break things",
  "Read the source",
  "Ship small",
  "Stay curious",
  "Ask why",
];

const secondary = [
  "Take it apart",
  "Write it down",
  "Read the docs",
  "Iterate",
  "Stay humble",
  "Build the thing",
];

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
      aria-label="Learn by building, break things, read the source, ship small, stay curious, ask why"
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
