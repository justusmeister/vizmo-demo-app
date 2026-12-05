"use client";

import { useEffect, useRef } from "react";
import { cx } from "@/lib/cx";
import { HL } from "./hairline/kernel";

// Mounts a Hairline figure (an isometric line drawing that answers the pointer) the way the
// package's own mount does: a host with data-hairline, a 400 × 320 svg, and the figure's mount.
// `play` walks the figure's tour while nobody points at it (phones have no hover); the kernel
// sleeps offscreen and rests under prefers-reduced-motion. The drawing is decorative content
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
    const lap = play && figure.tour ? HL.tour(stage, figure.tour) : null;
    return () => {
      lap?.stop();
      handle.destroy();
      svg.remove();
    };
  }, [figure, play]);

  return <div ref={ref} data-hairline={figure.name} role="img" aria-label={label} className={cx("w-full", className)} />;
}
