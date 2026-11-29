"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type Variants,
} from "motion/react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { MascotStage } from "@/components/mascot";
import { SocialLinks } from "@/components/social-links";

const ease = [0.16, 1, 0.3, 1] as const;
const name = "Mavrii";

const container: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.07, delayChildren: 0.12 },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease },
  },
};

export function Hero() {
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const spotRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 70]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.2]);
  const mascotY = useTransform(scrollYProgress, [0, 1], [0, -54]);

  function handleSpotlight(event: React.PointerEvent<HTMLElement>) {
    if (reduce || event.pointerType !== "mouse" || !spotRef.current) return;
    const rect = event.currentTarget.getBoundingClientRect();
    spotRef.current.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    spotRef.current.style.setProperty("--my", `${event.clientY - rect.top}px`);
  }

  return (
    <section
      ref={sectionRef}
      id="top"
      onPointerMove={handleSpotlight}
      className="relative overflow-hidden pt-[68px]"
    >
      <div
        className="grid-lines mask-fade-b pointer-events-none absolute inset-0 opacity-70"
        aria-hidden="true"
      />
      <div ref={spotRef} className="hero-spotlight" aria-hidden="true" />
      <div
        className="aurora aurora-1 left-[-12%] top-[8%] size-72 opacity-70 sm:size-96"
        aria-hidden="true"
      />
      <div
        className="aurora aurora-2 bottom-[6%] right-[-8%] size-64 opacity-60 sm:size-80"
        aria-hidden="true"
      />
      <div className="container-x relative z-10 flex min-h-[calc(100svh-68px)] flex-col justify-center py-14 lg:py-20">
        <motion.div
          variants={container}
          initial={reduce ? false : "hidden"}
          animate="show"
          style={reduce ? undefined : { y: contentY, opacity: contentOpacity }}
          className="grid items-center gap-14 lg:grid-cols-12 lg:gap-8"
        >
          <div className="lg:col-span-7">
            <motion.div variants={item}>
              <a
                href="#contact"
                className="inline-flex items-center gap-2.5 rounded-full border border-line bg-card/70 px-3.5 py-2 transition-colors hover:border-ink/30"
              >
                <span className="pulse-dot size-1.5 rounded-full bg-accent text-accent" />
                <span className="label text-muted">
                  Open to collaborations &amp; internships
                </span>
              </a>
            </motion.div>

            <motion.p variants={item} className="label mt-8 text-muted">
              AI / ML · building in public
            </motion.p>

            <motion.h1 variants={item} className="relative mt-4">
              <span className="block text-[clamp(1.55rem,3.2vw,2.35rem)] font-medium tracking-[-0.035em] text-muted">
                Hey, I&apos;m
              </span>
              <span className="display-serif relative mt-1 block text-[clamp(4.2rem,13vw,9.6rem)] italic leading-[0.82] tracking-[-0.045em]">
                <span className="inline-block">
                  {name.split("").map((letter, index) => (
                    <motion.span
                      key={`${letter}-${index}`}
                      className="inline-block will-change-transform"
                      initial={
                        reduce ? false : { y: "0.6em", opacity: 0, rotate: 6 }
                      }
                      animate={{ y: 0, opacity: 1, rotate: 0 }}
                      transition={{
                        delay: 0.38 + index * 0.055,
                        duration: 0.9,
                        ease,
                      }}
                    >
                      {letter}
                    </motion.span>
                  ))}
                  <motion.span
                    className="inline-block not-italic text-accent"
                    initial={reduce ? false : { scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.78, duration: 0.5, ease }}
                  >
                    .
                  </motion.span>
                </span>
                <svg
                  viewBox="0 0 24 24"
                  className="sparkle absolute -right-2 top-2 size-6 text-accent sm:right-2 sm:top-4 sm:size-8"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M12 0l1.6 8.4L22 10l-8.4 1.6L12 20l-1.6-8.4L2 10l8.4-1.6L12 0Z" />
                </svg>
              </span>
            </motion.h1>

            <motion.p
              variants={item}
              className="mt-8 max-w-xl text-pretty text-[clamp(1.05rem,1.65vw,1.28rem)] leading-[1.55] text-ink/85"
            >
              I explore AI, build software, and experiment with ideas that might
              become something bigger.
            </motion.p>

            <motion.div
              variants={item}
              className="mt-5 border-l-2 border-accent pl-4"
            >
              <p className="max-w-lg text-pretty text-sm leading-relaxed text-muted">
                Currently exploring machine learning, LLMs, and autonomous AI
                systems — one project at a time.
              </p>
            </motion.div>

            <motion.div
              variants={item}
              className="mt-9 flex flex-wrap items-center gap-3"
            >
              <a
                href="#work"
                className="group inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-medium text-paper transition-transform duration-300 hover:-translate-y-0.5"
              >
                Explore the work
                <ArrowDown
                  className="size-4 transition-transform duration-300 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
              <a
                href="#contact"
                className="group inline-flex items-center gap-2 rounded-full border border-line px-5 py-3 text-sm font-medium text-ink transition-colors hover:border-ink/40 hover:bg-card"
              >
                Say hello
                <ArrowUpRight
                  className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
              <SocialLinks className="ml-1" />
            </motion.div>
          </div>

          <motion.div variants={item} className="lg:col-span-5">
            <motion.div style={reduce ? undefined : { y: mascotY }}>
              <MascotStage />
            </motion.div>
          </motion.div>
        </motion.div>

        <motion.div
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.7 }}
          className="mt-16 flex items-center justify-between border-t border-line pt-5"
        >
          <a
            href="#work"
            className="group inline-flex items-center gap-3 text-muted transition-colors hover:text-ink"
          >
            <span className="label">Scroll to explore</span>
            <span
              className="relative block h-6 w-px overflow-hidden bg-line"
              aria-hidden="true"
            >
              <span className="scroll-cue absolute inset-x-0 top-0 h-2 bg-accent" />
            </span>
          </a>
          <span className="label hidden text-muted sm:block">
            Portfolio / 2026
          </span>
        </motion.div>
      </div>
    </section>
  );
}
