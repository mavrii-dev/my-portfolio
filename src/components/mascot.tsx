"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import mascot from "@/assets/mascot.webp";
import { LogoMark } from "@/components/logo";
import { mascotAlt } from "@/lib/site";
import { cn } from "@/lib/utils";

const phrases = [
  "building agents",
  "breaking things",
  "reading the source",
  "shipping small",
  "still learning",
];

export function MascotStage() {
  const stageRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 140, damping: 18 });
  const y = useSpring(rawY, { stiffness: 140, damping: 18 });
  const translateX = useTransform(x, [-0.5, 0.5], [-10, 10]);
  const translateY = useTransform(y, [-0.5, 0.5], [-8, 8]);
  const rotate = useTransform(x, [-0.5, 0.5], [-2.2, 2.2]);
  const [phrase, setPhrase] = useState(0);

  useEffect(() => {
    if (reduce) return;
    const timer = window.setInterval(
      () => setPhrase((current) => (current + 1) % phrases.length),
      3400,
    );
    return () => window.clearInterval(timer);
  }, [reduce]);

  function handlePointerMove(event: React.PointerEvent<HTMLDivElement>) {
    if (reduce || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    rawX.set((event.clientX - rect.left) / rect.width - 0.5);
    rawY.set((event.clientY - rect.top) / rect.height - 0.5);
  }

  function handlePointerLeave() {
    rawX.set(0);
    rawY.set(0);
  }

  return (
    <div
      ref={stageRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative mx-auto w-full max-w-[460px] lg:max-w-none"
    >
      <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-line bg-card">
        <div
          className="grid-lines pointer-events-none absolute inset-0 opacity-80"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute left-1/2 top-1/2 size-[82%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-line"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute left-1/2 top-1/2 size-[60%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-line"
          aria-hidden="true"
        />

        <div
          className="absolute left-4 top-4 z-10 inline-flex items-center gap-2 rounded-full border border-line bg-paper/90 px-3 py-1.5"
          aria-hidden="true"
        >
          <span className="pulse-dot size-1.5 rounded-full bg-accent text-accent" />
          <span className="label text-muted">status — building</span>
        </div>

        <div
          className="absolute right-4 top-4 z-10 max-w-[9.5rem]"
          aria-hidden="true"
        >
          <div className="relative rounded-2xl border border-line bg-paper px-3 py-2 shadow-[0_6px_20px_rgba(0,0,0,0.06)]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.p
                key={phrases[phrase]}
                initial={reduce ? false : { opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -4 }}
                transition={{ duration: 0.25 }}
                className="font-mono text-[0.66rem] lowercase tracking-tight text-ink"
              >
                {phrases[phrase]}
              </motion.p>
            </AnimatePresence>
            <span
              className="absolute -bottom-1.5 right-5 size-3 rotate-45 border-b border-r border-line bg-paper"
              aria-hidden="true"
            />
          </div>
        </div>

        <motion.div
          style={
            reduce ? undefined : { x: translateX, y: translateY, rotate }
          }
          className="absolute inset-x-0 bottom-0 flex justify-center"
        >
          <div className="float-soft w-[86%] translate-y-[4%]">
            <Image
              src={mascot}
              alt={mascotAlt}
              priority
              sizes="(max-width: 1024px) 80vw, 460px"
              className="h-auto w-full drop-shadow-[0_20px_35px_rgba(0,0,0,0.14)]"
            />
          </div>
        </motion.div>

        <div className="absolute inset-x-0 bottom-0 z-10 flex items-center justify-between gap-4 border-t border-line bg-paper/90 px-4 py-3 backdrop-blur-sm">
          <span className="label text-muted">fig. 01 — the mascot</span>
          <span className="label text-muted">mavrii / 001</span>
        </div>
      </div>

      <div
        className="absolute -bottom-7 -left-7 hidden size-28 place-items-center rounded-full border border-line bg-paper sm:grid"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 100 100"
          className="spin-slow absolute inset-0 size-full"
        >
          <defs>
            <path
              id="badge-circle"
              d="M50,50 m-37,0 a37,37 0 1,1 74,0 a37,37 0 1,1 -74,0"
            />
          </defs>
          <text className="fill-muted text-[7.5px] uppercase tracking-[0.24em]">
            <textPath href="#badge-circle">
              learn by building · break things ·
            </textPath>
          </text>
        </svg>
        <LogoMark className="size-8" />
      </div>
    </div>
  );
}

export function MascotPortrait({
  className,
  priority = false,
  label = "status — learning",
}: {
  className?: string;
  priority?: boolean;
  label?: string;
}) {
  return (
    <div
      className={cn(
        "relative aspect-[4/5] overflow-hidden rounded-2xl border border-line bg-card",
        className,
      )}
    >
      <div
        className="grid-lines-fine pointer-events-none absolute inset-0 opacity-70"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute left-1/2 top-[46%] size-[78%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-line"
        aria-hidden="true"
      />
      <span className="label absolute left-3 top-3 z-10 text-muted">
        mavrii / ai-ml
      </span>
      <Image
        src={mascot}
        alt={mascotAlt}
        priority={priority}
        sizes="(max-width: 1024px) 70vw, 340px"
        className="absolute inset-x-0 bottom-0 w-full"
      />
      <div className="absolute inset-x-0 bottom-0 z-10 flex items-center justify-between border-t border-line bg-paper/90 px-3 py-2 backdrop-blur-sm">
        <span className="label text-muted">{label}</span>
        <span className="label text-muted">001</span>
      </div>
    </div>
  );
}
