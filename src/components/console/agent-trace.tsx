"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { ArrowClockwise } from "@phosphor-icons/react";
import type { UiCopy } from "@/lib/ui-copy";
import { cn } from "@/lib/utils";

/**
 * Agent trace — the signature motion object of the site.
 *
 * One hero object, one run. The trace is a real AURA run: prompt → plan →
 * three tool calls → cited answer. It renders complete on the server so the
 * still frame is strong and the content survives without JavaScript; the
 * client then rewinds to step 0 and rebuilds it once, in view.
 *
 * Motion contract (docs/SITE_MOTION_SPEC.md):
 *  - reduced motion ⇒ complete static trace, no timers, no rail, no caret
 *  - Replay during a run ⇒ clean restart, latest requested state wins
 *  - one run per view, then hold. It never auto-loops.
 */

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

const FIRST_STEP_DELAY = 380;
const STEP_INTERVAL = 210;

type Step =
  | { kind: "user"; text: string }
  | { kind: "plan"; text: string; detail: string }
  | { kind: "tool"; name: string; arg: string; result: string }
  | { kind: "answer"; text: string; citations: string[] };

function buildSteps(trace: UiCopy["console"]["trace"]): Step[] {
  return [
    { kind: "user", text: trace.prompt },
    { kind: "plan", text: trace.plan, detail: trace.planDetail },
    ...trace.tools.map((tool) => ({
      kind: "tool" as const,
      name: tool.name,
      arg: tool.arg,
      result: tool.result,
    })),
    { kind: "answer", text: trace.answer, citations: trace.citations },
  ];
}

function TraceNode({ on, active }: { on: boolean; active: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "absolute left-0 top-[7px] size-2 rounded-full border-2 transition-colors duration-300",
        on
          ? active
            ? "border-term-accent bg-term-accent"
            : "border-term-ok bg-term-ok/40"
          : "border-term-line-strong bg-terminal",
      )}
    />
  );
}

function TraceStep({
  step,
  on,
  active,
  isLast,
}: {
  step: Step;
  on: boolean;
  active: boolean;
  isLast: boolean;
}) {
  return (
    <li
      data-step-row
      data-pending={on ? undefined : "true"}
      className={cn("relative pl-6", !isLast && "pb-3")}
    >
      {!isLast ? (
        <span
          aria-hidden="true"
          data-on={on ? "true" : "false"}
          className="trace-connector absolute left-[3px] top-5 bottom-0 w-px origin-top bg-term-line"
        />
      ) : null}
      <TraceNode on={on} active={active} />

      <div className="min-w-0">
        {step.kind === "user" ? (
          <>
            <p className="text-[11px] uppercase tracking-[0.16em] text-term-info">
              <span aria-hidden="true">▸ </span>user
            </p>
            <p className="mt-1 text-term-text">{step.text}</p>
          </>
        ) : null}

        {step.kind === "plan" ? (
          <>
            <p className="text-[11px] uppercase tracking-[0.16em] text-term-accent">
              <span aria-hidden="true">▸ </span>plan
            </p>
            <p className="mt-1 text-term-text">{step.text}</p>
            <p className="mt-0.5 text-term-muted">{step.detail}</p>
          </>
        ) : null}

        {step.kind === "tool" ? (
          <>
            <p className="text-[11px] uppercase tracking-[0.16em] text-term-ok">
              <span aria-hidden="true">▸ </span>tool
            </p>
            <p className="mt-1 text-term-text">{step.name}</p>
            <p className="mt-0.5 break-words text-term-muted">{step.arg}</p>
            <p className="mt-0.5 text-term-dim">
              <span aria-hidden="true">→ </span>
              {step.result}
            </p>
          </>
        ) : null}

        {step.kind === "answer" ? (
          <>
            <p className="text-[11px] uppercase tracking-[0.16em] text-term-accent">
              <span aria-hidden="true">▸ </span>answer
            </p>
            <p className="mt-1 text-pretty text-term-text">{step.text}</p>
            <ul className="mt-2 flex flex-wrap gap-1.5">
              {step.citations.map((citation, index) => (
                <li
                  key={citation}
                  className="trace-cite rounded border border-term-line px-1.5 py-0.5 text-[10px] text-term-muted"
                  data-on={on ? "true" : "false"}
                  style={{ transitionDelay: (index * 60) + "ms" }}
                >
                  {citation}
                </li>
              ))}
            </ul>
          </>
        ) : null}

        {active ? (
          <span className="caret ml-1" aria-hidden="true">
            ▌
          </span>
        ) : null}
      </div>
    </li>
  );
}

export function AgentTrace({ copy }: { copy: UiCopy["console"] }) {
  const steps = buildSteps(copy.trace);
  const hostRef = useRef<HTMLDivElement>(null);
  const startedRef = useRef(false);
  const [mode, setMode] = useState<"static" | "full">("static");
  const [revealed, setRevealed] = useState<number | null>(null);
  const [phase, setPhase] = useState<"idle" | "running" | "done">("idle");

  const total = steps.length;
  // null ⇒ the server-rendered, complete trace. It is what a visitor without
  // JavaScript, and the still frame, see.
  const visible = revealed === null ? total : revealed;
  const done = visible >= total;
  // Derived, not stored: a finished run is simply "not running any more".
  const running = phase === "running" && !done;

  // Start the run once. The preference is read here — before any work is
  // scheduled — so the reduced-motion path never creates timers or listeners.
  useIsomorphicLayoutEffect(() => {
    if (startedRef.current) return;
    startedRef.current = true;

    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (query.matches) {
      setMode("static");
      setRevealed(total);
      setPhase("done");
      return;
    }

    const host = hostRef.current;
    if (!host) {
      setMode("static");
      setRevealed(total);
      setPhase("done");
      return;
    }

    setMode("full");

    const rect = host.getBoundingClientRect();
    const onScreen = rect.top < window.innerHeight * 0.92 && rect.bottom > 0;

    if (onScreen) {
      setRevealed(0);
      setPhase("running");
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        setRevealed(0);
        setPhase("running");
      },
      { threshold: 0.3 },
    );
    observer.observe(host);
    return () => observer.disconnect();
  }, [total]);

  // React to the preference changing mid-session: settle to the static trace.
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => {
      if (!query.matches) return;
      setMode("static");
      setRevealed(total);
      setPhase("done");
    };
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, [total]);

  // One step every STEP_INTERVAL. Cleanup cancels the pending step, so a
  // Replay mid-run restarts cleanly instead of leaving a stale row behind.
  useEffect(() => {
    if (phase !== "running" || revealed === null) return;
    if (revealed >= total) return;
    const delay = revealed === 0 ? FIRST_STEP_DELAY : STEP_INTERVAL;
    const timer = window.setTimeout(() => {
      setRevealed((current) => (current === null ? 1 : current + 1));
    }, delay);
    return () => window.clearTimeout(timer);
  }, [phase, revealed, total]);

  const replay = useCallback(() => {
    if (mode === "static") return;
    setRevealed(0);
    setPhase("running");
  }, [mode]);

  const status =
    mode === "static"
      ? copy.statusStatic
      : running
        ? copy.statusRunning
        : copy.statusDone;

  const statusTone =
    mode === "static"
      ? "bg-term-dim"
      : running
        ? "bg-term-accent"
        : "bg-term-ok";

  return (
    <div ref={hostRef} className="terminal">
      <div className="terminal-bar">
        <span className="flex shrink-0 gap-1.5" aria-hidden="true">
          <span className="size-2.5 rounded-full bg-term-line-strong" />
          <span className="size-2.5 rounded-full bg-term-line-strong" />
          <span className="size-2.5 rounded-full bg-term-line-strong" />
        </span>

        <span className="truncate font-mono text-[11px] uppercase tracking-[0.14em] text-term-muted">
          {copy.panelTitle}
        </span>

        <span className="ml-auto flex h-7 shrink-0 items-center gap-3">
          <span className="hidden items-center gap-2 font-mono text-[11px] text-term-muted sm:flex">
            <span
              aria-hidden="true"
              className={cn("size-1.5 rounded-full", statusTone)}
            />
            {status}
          </span>
          <span className="font-mono text-[11px] text-term-dim">
            {done ? total + " steps" : copy.stepLabel + " " + visible + "/" + total}
          </span>

          {mode === "full" ? (
            <button
              type="button"
              onClick={replay}
              className="btn-term"
              aria-label={copy.replay}
            >
              <ArrowClockwise
                className="size-3"
                aria-hidden="true"
                weight="bold"
              />
              <span className="hidden sm:inline">{copy.replay}</span>
            </button>
          ) : (
            <span className="font-mono text-[11px] text-term-dim">
              {copy.staticNote}
            </span>
          )}
        </span>
      </div>

      <div className="terminal-body p-4">
        <ol className="m-0 list-none p-0">
          {steps.map((step, index) => {
            const on = index < visible;
            const active = on && running && index === visible - 1;
            return (
              <TraceStep
                key={step.kind + "-" + index}
                step={step}
                on={on}
                active={active}
                isLast={index === steps.length - 1}
              />
            );
          })}
        </ol>
      </div>
    </div>
  );
}
