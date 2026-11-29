import { cn } from "@/lib/utils";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={cn("size-7", className)}
    >
      <circle
        cx="16"
        cy="17"
        r="10.4"
        fill="var(--paper)"
        stroke="currentColor"
        strokeWidth="1.7"
      />
      <path
        d="M6.2 14.2h8.3l.9 1.1h.2l.9-1.1h9.3l-1.1 3.4c-.3 1-1.2 1.7-2.3 1.7h-2.5c-1.1 0-2-.7-2.3-1.7l-.5-1.4h-.6l-.5 1.4c-.3 1-1.2 1.7-2.3 1.7H9.2c-1.1 0-2-.7-2.3-1.7L6.2 14.2Z"
        fill="currentColor"
      />
      <path
        d="M13.1 22.1c1.4 1.5 4.4 1.5 5.8 0"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M26.3 6.1l.6 1.7 1.7.6-1.7.6-.6 1.7-.6-1.7-1.7-.6 1.7-.6.6-1.7Z"
        fill="var(--accent)"
      />
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <LogoMark className="size-7" />
      <span className="text-[1.05rem] font-semibold tracking-[-0.03em]">
        mavrii<span className="text-accent">.</span>
      </span>
    </span>
  );
}
