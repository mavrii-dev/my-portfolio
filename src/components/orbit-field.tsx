export function OrbitField({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 420 420"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <g className="orbit-spin-slow">
        <circle
          cx="210"
          cy="210"
          r="198"
          stroke="currentColor"
          strokeOpacity="0.18"
          strokeDasharray="2 9"
        />
        <circle cx="210" cy="12" r="4" className="fill-accent" />
      </g>
      <g className="orbit-spin-rev">
        <circle
          cx="210"
          cy="210"
          r="150"
          stroke="currentColor"
          strokeOpacity="0.14"
          strokeDasharray="1 7"
        />
        <circle cx="210" cy="60" r="3" className="fill-accent/70" />
      </g>

      <circle cx="210" cy="210" r="104" stroke="currentColor" strokeOpacity="0.16" />
      <circle cx="210" cy="210" r="56" stroke="currentColor" strokeOpacity="0.22" />

      <path
        d="M210 210 340 118M210 210 96 150M210 210 298 330M210 210 112 300"
        stroke="currentColor"
        strokeOpacity="0.1"
      />

      <circle cx="340" cy="118" r="5" className="fill-accent" />
      <circle
        cx="96"
        cy="150"
        r="4"
        className="fill-ink/20 stroke-current"
        strokeOpacity="0.3"
      />
      <circle cx="298" cy="330" r="4" className="fill-ink/20 stroke-current" strokeOpacity="0.3" />
      <circle cx="112" cy="300" r="3.5" className="fill-accent/80" />

      <circle cx="210" cy="210" r="7" className="fill-accent" />
      <circle cx="210" cy="210" r="16" stroke="var(--accent)" strokeOpacity="0.35" />
    </svg>
  );
}
