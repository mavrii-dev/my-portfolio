"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

/**
 * Section entry reveal.
 *
 * CSS-driven on purpose: transform + opacity only, no blur filter (the old
 * implementation repainted every element every frame), no Motion dependency,
 * and no server/client markup difference. Reduced motion is handled in CSS,
 * so the content is visible on the very first paint. Without JavaScript the
 * <noscript> rule in the root layout reveals everything too.
 */

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
};

export function Reveal({ children, className, delay = 0, y = 14 }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    // Reduced motion needs no observer: the CSS rule in globals.css keeps
    // the element visible and transition-free, so nothing is scheduled here.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        setShown(true);
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={cn("reveal", className)}
      data-shown={shown ? "true" : "false"}
      style={
        {
          transitionDelay: delay + "ms",
          "--reveal-y": y + "px",
        } as React.CSSProperties
      }
    >
      {children}
    </div>
  );
}
