const items = [
  "Learn by building",
  "Break things",
  "Read the source",
  "Ship small",
  "Stay curious",
  "Ask why",
];

export function Marquee() {
  return (
    <div
      className="marquee overflow-hidden border-y border-line bg-card/40 py-4"
      aria-label="Learn by building, break things, read the source, ship small, stay curious, ask why"
    >
      <div className="marquee-track">
        {[0, 1].map((copy) => (
          <div
            key={copy}
            className="flex shrink-0 items-center"
            aria-hidden={copy === 1 ? "true" : undefined}
          >
            {items.map((text) => (
              <span
                key={`${copy}-${text}`}
                className="mx-5 flex items-center gap-5 whitespace-nowrap text-sm font-medium tracking-[-0.01em] sm:mx-7"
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
    </div>
  );
}
