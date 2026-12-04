"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";
import { cn } from "@/lib/utils";

const ease = [0.22, 1, 0.36, 1] as const;

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
};

export function Reveal({ children, className, delay = 0, y = 22 }: RevealProps) {
  const reduce = useReducedMotion();

  if (reduce) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={cn(className)}
      initial={{ opacity: 0, y, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-70px" }}
      transition={{
        duration: 0.75,
        delay,
        ease,
      }}
    >
      {children}
    </motion.div>
  );
}

export function TextReveal({
  children,
  className,
  delay = 0,
  duration = 0.9,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
}) {
  const reduce = useReducedMotion();

  if (reduce) {
    return <div className={cn("block", className)}>{children}</div>;
  }

  return (
    <div
      className={cn(
        "block overflow-hidden pb-[0.16em] -mb-[0.16em]",
        className,
      )}
    >
      <motion.div
        initial={{ y: "115%", rotate: 1.2 }}
        whileInView={{ y: "0%", rotate: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration, delay, ease }}
        className="will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}

export function DrawLine({ className }: { className?: string }) {
  const reduce = useReducedMotion();

  if (reduce) {
    return <span className={className} aria-hidden="true" />;
  }

  return (
    <motion.span
      aria-hidden="true"
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.8, ease }}
      className={cn("block origin-left", className)}
    />
  );
}

type StaggerProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  stagger?: number;
};

function buildStaggerVariants(delay: number, stagger: number): Variants {
  return {
    hidden: {},
    show: {
      transition: { staggerChildren: stagger, delayChildren: delay },
    },
  };
}

export function Stagger({
  children,
  className,
  delay = 0,
  stagger = 0.06,
}: StaggerProps) {
  const reduce = useReducedMotion();
  const variants = buildStaggerVariants(delay, stagger);

  if (reduce) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-60px" }}
      variants={variants}
    >
      {children}
    </motion.div>
  );
}

export function StaggerList({
  children,
  className,
  delay = 0,
  stagger = 0.05,
}: StaggerProps) {
  const reduce = useReducedMotion();
  const variants = buildStaggerVariants(delay, stagger);

  if (reduce) {
    return <ul className={className}>{children}</ul>;
  }

  return (
    <motion.ul
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-60px" }}
      variants={variants}
    >
      {children}
    </motion.ul>
  );
}

function buildItemVariants(y: number): Variants {
  return {
    hidden: { opacity: 0, y },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease },
    },
  };
}

export function StaggerItem({
  children,
  className,
  y = 18,
}: {
  children: React.ReactNode;
  className?: string;
  y?: number;
}) {
  const reduce = useReducedMotion();
  const variants = buildItemVariants(y);

  if (reduce) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div className={className} variants={variants}>
      {children}
    </motion.div>
  );
}

export function StaggerListItem({
  children,
  className,
  y = 14,
}: {
  children: React.ReactNode;
  className?: string;
  y?: number;
}) {
  const reduce = useReducedMotion();
  const variants = buildItemVariants(y);

  if (reduce) {
    return <li className={className}>{children}</li>;
  }

  return (
    <motion.li className={className} variants={variants}>
      {children}
    </motion.li>
  );
}
