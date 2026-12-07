import { cn } from "@/lib/utils";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={cn("size-7", className)}
    >
      <rect
        x="1.25"
        y="1.25"
        width="29.5"
        height="29.5"
        rx="9"
        stroke="currentColor"
        strokeOpacity="0.2"
        strokeWidth="1.5"
      />
      <path
        d="M16 26V14.5"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
      <path
        d="M16 18.5C16 12.7 11.4 8.6 5.2 8.6c0 5.8 4.6 9.9 10.8 9.9Z"
        fill="currentColor"
      />
      <path
        d="M16 22.4c0-5 3.9-8.5 9.4-8.5 0 5-3.9 8.5-9.4 8.5Z"
        fill="var(--accent)"
      />
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoMark className="size-7" />
      <span className="font-display text-xl font-semibold tracking-tight">
        mavrii<span className="text-accent">.</span>
      </span>
    </span>
  );
}
