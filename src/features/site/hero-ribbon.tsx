import type { CSSProperties } from "react";
import { cx } from "@/lib/cx";

// Homepage hero graphic: the vizmo double chevron, drawn as a ribbon of fine parallel
// strands (upper chevron Vizmo Blau into Lavendel, lower chevron Lavendel into Nebel, as in
// the mark). The strands draw themselves once on load, upper chevron first: "two guided
// steps that arrive". Afterwards a faint light runs along them every few seconds (.ribbon-sheen in
// tokens.css). No motion under prefers-reduced-motion. Decorative only.
//
// Performance: the light lives in its own svg on its own compositor layer, so only its thin dashes
// repaint while it runs; the large gradient ribbon below is painted once.

const strands = Array.from({ length: 11 }, (_, i) => (i - 5) * 22);
const VIEW = "0 0 1000 1060";
const CHEVRONS = [
  { apexY: 560, gradient: "ribbon-upper", delay: 0 },
  { apexY: 930, gradient: "ribbon-lower", delay: 0.35 },
];

function chevron(apexY: number, dy: number) {
  return `60,${apexY - 440 + dy} 500,${apexY + dy} 940,${apexY - 440 + dy}`;
}

export function HeroRibbon({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cx("aspect-[1000/1060]", className)}>
      <svg viewBox={VIEW} fill="none" className="absolute inset-0 size-full">
        <defs>
          <linearGradient id="ribbon-upper" x1="60" y1="0" x2="940" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0" style={{ stopColor: "var(--color-deep-blue)" }} />
            <stop offset="0.5" style={{ stopColor: "var(--color-blue)" }} />
            <stop offset="1" style={{ stopColor: "var(--color-lavender)" }} />
          </linearGradient>
          <linearGradient id="ribbon-lower" x1="60" y1="0" x2="940" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0" style={{ stopColor: "var(--color-lavender)" }} />
            <stop offset="1" style={{ stopColor: "var(--color-mist)" }} />
          </linearGradient>
        </defs>
        <g strokeWidth={13} strokeLinecap="round" strokeLinejoin="round">
          {CHEVRONS.map(({ apexY, gradient, delay }) => (
            <g key={apexY} stroke={`url(#${gradient})`}>
              {strands.map((dy, i) => (
                <polyline
                  key={dy}
                  points={chevron(apexY, dy)}
                  pathLength={1}
                  strokeDasharray="1 1"
                  className="animate-draw motion-reduce:animate-none"
                  style={{ animationDelay: `${delay + i * 0.04}s` } as CSSProperties}
                />
              ))}
            </g>
          ))}
        </g>
      </svg>
      {/* The sheen: a faint white dash per strand that runs along it after the draw. */}
      <svg viewBox={VIEW} fill="none" className="absolute inset-0 size-full will-change-transform motion-reduce:hidden">
        <g strokeWidth={13} strokeLinecap="round" stroke="var(--color-white)" strokeOpacity={0.55}>
          {CHEVRONS.map(({ apexY, delay }) =>
            strands.map((dy, i) => (
              <polyline
                key={`${apexY}-${dy}`}
                points={chevron(apexY, dy)}
                pathLength={1}
                strokeDasharray="0.16 2"
                strokeDashoffset={0.16}
                className="ribbon-sheen"
                style={{ animationDelay: `${delay + 2.4 + i * 0.06}s` } as CSSProperties}
              />
            )),
          )}
        </g>
      </svg>
    </div>
  );
}
