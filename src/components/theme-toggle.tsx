"use client";

import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { Check, CircleHalf, Monitor, Moon, Sun } from "@phosphor-icons/react";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";

type ViewTransitionDocument = Document & {
  startViewTransition?: (callback: () => void) => { ready: Promise<void> };
};

const modes = [
  { value: "light", label: "Light", icon: Sun },
  { value: "dark", label: "Dark", icon: Moon },
  { value: "system", label: "System", icon: Monitor },
] as const;

type Mode = (typeof modes)[number]["value"];

export function ThemeToggle({ className }: { className?: string }) {
  const { theme, setTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: MouseEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const current: Mode =
    theme === "light" || theme === "dark" || theme === "system"
      ? theme
      : "system";

  function apply(next: Mode, event: React.MouseEvent<HTMLButtonElement>) {
    setOpen(false);
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const doc = document as ViewTransitionDocument;

    if (!doc.startViewTransition || reduce) {
      setTheme(next);
      return;
    }

    const x = event.clientX;
    const y = event.clientY;
    const radius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y),
    );

    const transition = doc.startViewTransition(() => {
      flushSync(() => setTheme(next));
    });

    transition.ready
      .then(() => {
        document.documentElement.animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${radius}px at ${x}px ${y}px)`,
            ],
          },
          {
            duration: 500,
            easing: "cubic-bezier(0.22, 1, 0.36, 1)",
            pseudoElement: "::view-transition-new(root)",
          },
        );
      })
      .catch(() => undefined);
  }

  return (
    <div ref={containerRef} className={cn("relative", className)}>
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-label="Choose color theme"
        aria-haspopup="menu"
        aria-expanded={open}
        className="grid size-9 place-items-center rounded-lg border border-line text-ink transition-colors duration-300 hover:bg-raise"
      >
        <CircleHalf className="size-4" aria-hidden="true" />
      </button>

      {open ? (
        <div
          role="menu"
          aria-label="Color theme"
          className="absolute right-0 top-full z-50 mt-2 w-36 rounded-lg border border-line bg-card p-1 shadow-xl shadow-black/10"
        >
          {modes.map((mode) => {
            const Icon = mode.icon;
            const active = current === mode.value;
            return (
              <button
                key={mode.value}
                type="button"
                role="menuitemradio"
                aria-checked={active}
                onClick={(event) => apply(mode.value, event)}
                className={cn(
                  "flex w-full items-center gap-2 rounded-md px-2.5 py-2 text-sm transition-colors duration-300",
                  active
                    ? "text-ink"
                    : "text-muted hover:bg-raise hover:text-ink",
                )}
              >
                <Icon className="size-4" aria-hidden="true" />
                <span className="flex-1 text-left">{mode.label}</span>
                {active ? (
                  <Check className="size-3.5 text-accent" aria-hidden="true" />
                ) : null}
              </button>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}
