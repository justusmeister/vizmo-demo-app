"use client";

import { useEffect, useRef } from "react";
import { cx } from "@/lib/cx";
import { HL } from "./hairline/kernel";

// Mounts a Hairline figure (an isometric line drawing that answers the pointer) the way the
// package's own mount does: a host with data-hairline, a 400 × 320 svg, and the figure's mount.
// With a mouse, `play` walks the figure's tour while nobody points at it, and the pointer takes
// over. On touch screens (no hover) the figure ignores touches, so scrolling over it never jolts
// it, and walks its tour once, the first time it is well in view, then rests. The kernel sleeps
// offscreen and rests under prefers-reduced-motion. The drawing is decorative content
// with a label; the read-out is not shown on the site.

type Stop = number[] | null;
export type HairlineSpec = {
  name: string;
  range: number[];
  tour: Stop[] | null;
  mount: (host: { stage: HTMLElement; svg: SVGSVGElement; read: { textContent: string } }, value: number) => { set(v: number): void; destroy(): void };
};

export function HairlineFigure({ figure, label, play = true, className }: { figure: HairlineSpec; label: string; play?: boolean; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stage = ref.current;
    if (!stage) return;
    HL.inject(document);
    const svg = HL.mk("svg", { viewBox: "0 0 400 320", "aria-hidden": "true" }, stage);
    const handle = figure.mount({ stage, svg, read: { textContent: "" } }, figure.range[1]);
    const stops = play ? figure.tour : null;
    let lap: { stop(): void } | null = null;
    let seen: IntersectionObserver | null = null;
    if (stops && matchMedia("(hover: hover)").matches) lap = HL.tour(stage, stops);
    else if (stops) {
      const last = stops.length - 1;
      seen = new IntersectionObserver(
        ([entry]) => {
          if (!entry?.isIntersecting) return;
          seen?.disconnect();
          const once = HL.tour(stage, stops, (i: number) => {
            if (i === last) queueMicrotask(() => once.stop());
          });
          lap = once;
        },
        { threshold: 0.6 },
      );
      seen.observe(stage);
    }
    return () => {
      seen?.disconnect();
      lap?.stop();
      handle.destroy();
      svg.remove();
    };
  }, [figure, play]);

  return <div ref={ref} data-hairline={figure.name} role="img" aria-label={label} className={cx("w-full [@media(hover:none)]:pointer-events-none", className)} />;
}
