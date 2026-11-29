import type { VisualId } from "@/data/projects";
import { cn } from "@/lib/utils";

export function ProjectVisual({
  id,
  className,
}: {
  id: VisualId;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 320 200"
      fill="none"
      aria-hidden="true"
      className={cn("text-ink/60", className)}
    >
      {id === "aura" && (
        <g>
          <circle
            cx="160"
            cy="100"
            r="74"
            stroke="currentColor"
            strokeOpacity="0.14"
            strokeDasharray="2 7"
          />
          <circle
            cx="160"
            cy="100"
            r="54"
            stroke="currentColor"
            strokeOpacity="0.22"
          />
          {[
            [116, 34],
            [130, 62],
            [144, 96],
            [158, 122],
            [172, 92],
            [186, 58],
            [200, 30],
          ].map(([x, height], index) => (
            <rect
              key={x}
              x={x}
              y={100 - height / 2}
              width="8"
              height={height}
              rx="4"
              className="fill-ink/5 stroke-current transition-all duration-500 group-hover:fill-accent/20"
              style={{
                transformBox: "fill-box",
                transformOrigin: "center",
                transitionDelay: `${index * 40}ms`,
              }}
            />
          ))}
          <circle cx="216" cy="64" r="4" className="fill-accent" />
          <path
            d="M228 50l2.2 5.8L236 58l-5.8 2.2L228 66l-2.2-5.8L220 58l5.8-2.2L228 50Z"
            className="fill-accent"
          />
        </g>
      )}

      {id === "orbit" && (
        <g
          style={{ transformBox: "fill-box", transformOrigin: "center" }}
          className="transition-transform duration-700 group-hover:rotate-12"
        >
          <ellipse
            cx="160"
            cy="100"
            rx="88"
            ry="38"
            stroke="currentColor"
            strokeOpacity="0.28"
          />
          <ellipse
            cx="160"
            cy="100"
            rx="60"
            ry="88"
            stroke="currentColor"
            strokeOpacity="0.18"
            strokeDasharray="3 6"
          />
          <circle
            cx="160"
            cy="100"
            r="20"
            className="fill-accent/15 stroke-accent"
          />
          <circle cx="160" cy="100" r="6" className="fill-accent" />
          <circle
            cx="232"
            cy="82"
            r="5"
            className="fill-ink/20 stroke-current"
          />
          <circle
            cx="120"
            cy="36"
            r="3.5"
            className="fill-accent"
          />
        </g>
      )}

      {id === "reelforge" && (
        <g>
          <rect
            x="104"
            y="46"
            width="52"
            height="112"
            rx="8"
            stroke="currentColor"
            strokeOpacity="0.2"
            className="transition-transform duration-500 group-hover:-translate-x-2"
            style={{ transformBox: "fill-box", transformOrigin: "center" }}
          />
          <rect
            x="164"
            y="36"
            width="52"
            height="128"
            rx="8"
            stroke="currentColor"
            strokeOpacity="0.28"
            className="transition-transform duration-500 group-hover:translate-x-2"
            style={{ transformBox: "fill-box", transformOrigin: "center" }}
          />
          <rect
            x="134"
            y="26"
            width="56"
            height="148"
            rx="10"
            className="fill-card stroke-current"
          />
          <path d="M157 88l18 12-18 12V88Z" className="fill-accent" />
          <path
            d="M146 142h32"
            stroke="currentColor"
            strokeOpacity="0.3"
            strokeLinecap="round"
          />
          <path
            d="M146 150h18"
            stroke="currentColor"
            strokeOpacity="0.3"
            strokeLinecap="round"
          />
          <circle cx="210" cy="52" r="4" className="fill-accent" />
        </g>
      )}

      {id === "sql" && (
        <g>
          <rect
            x="44"
            y="58"
            width="92"
            height="54"
            rx="12"
            stroke="currentColor"
            strokeOpacity="0.35"
          />
          <path
            d="M62 78h56M62 90h38"
            stroke="currentColor"
            strokeOpacity="0.3"
            strokeLinecap="round"
          />
          <path
            d="M146 84h26"
            className="stroke-accent"
            strokeDasharray="4 5"
            strokeWidth="1.6"
          />
          <path
            d="M168 78l8 6-8 6"
            className="stroke-accent"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.6"
          />
          <rect
            x="184"
            y="48"
            width="94"
            height="104"
            rx="8"
            stroke="currentColor"
            strokeOpacity="0.35"
          />
          <path d="M184 68h94" stroke="currentColor" strokeOpacity="0.3" />
          <rect
            x="184"
            y="48"
            width="94"
            height="20"
            rx="8"
            className="fill-accent/15"
          />
          {[80, 100, 120, 140].map((y) => (
            <path
              key={y}
              d={`M196 ${y}h28M234 ${y}h32`}
              stroke="currentColor"
              strokeOpacity="0.24"
              strokeLinecap="round"
              className="transition-opacity duration-300 group-hover:opacity-100"
            />
          ))}
          <circle cx="264" cy="58" r="3" className="fill-accent" />
        </g>
      )}

      {id === "neural" && (
        <g>
          {[
            [84, 62],
            [84, 100],
            [84, 138],
          ].map(([x, y]) =>
            [
              [160, 50],
              [160, 100],
              [160, 150],
            ].map(([x2, y2]) => (
              <path
                key={`${x}-${y}-${x2}-${y2}`}
                d={`M${x} ${y}L${x2} ${y2}`}
                stroke="currentColor"
                strokeOpacity="0.16"
              />
            )),
          )}
          {[
            [160, 50],
            [160, 100],
            [160, 150],
          ].map(([x, y]) =>
            [
              [236, 72],
              [236, 128],
            ].map(([x2, y2]) => (
              <path
                key={`${x}-${y}-${x2}-${y2}`}
                d={`M${x} ${y}L${x2} ${y2}`}
                stroke="currentColor"
                strokeOpacity="0.16"
              />
            )),
          )}
          {[
            [84, 62],
            [84, 100],
            [84, 138],
            [160, 50],
            [160, 100],
            [160, 150],
            [236, 72],
            [236, 128],
          ].map(([cx, cy], index) => (
            <circle
              key={`${cx}-${cy}`}
              cx={cx}
              cy={cy}
              r="9"
              className="fill-card stroke-current transition-colors duration-500 group-hover:fill-accent group-hover:stroke-accent"
              style={{ transitionDelay: `${index * 55}ms` }}
            />
          ))}
          <circle cx="236" cy="72" r="3" className="fill-accent" />
        </g>
      )}

      {id === "byte" && (
        <g>
          <path
            d="M62 56h104a14 14 0 0 1 14 14v46a14 14 0 0 1-14 14H98l-16 14v-14H62a14 14 0 0 1-14-14V70a14 14 0 0 1 14-14Z"
            stroke="currentColor"
            strokeOpacity="0.35"
          />
          {[0, 1, 2].map((index) => (
            <circle
              key={index}
              cx={90 + index * 24}
              cy="94"
              r="4"
              className="fill-accent transition-transform duration-300 group-hover:-translate-y-1"
              style={{
                transformBox: "fill-box",
                transformOrigin: "center",
                transitionDelay: `${index * 90}ms`,
              }}
            />
          ))}
          <path
            d="M204 74h56a10 10 0 0 1 10 10v50a10 10 0 0 1-10 10h-56a10 10 0 0 1-10-10V84a10 10 0 0 1 10-10Z"
            className="fill-card stroke-current"
            strokeOpacity="0.35"
          />
          <path
            d="M210 92h32M210 106h44M210 120h24"
            stroke="currentColor"
            strokeOpacity="0.28"
            strokeLinecap="round"
          />
          <path
            d="M214 148h30"
            className="stroke-accent"
            strokeLinecap="round"
            strokeWidth="2"
          />
          <circle cx="266" cy="66" r="5" className="fill-accent" />
        </g>
      )}
    </svg>
  );
}
