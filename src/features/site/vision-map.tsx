"use client";

import { HairlineFigure } from "./hairline-figure";
import { deutschland } from "./hairline/deutschland";

// Vision page: Germany as a field of pillars (Hairline figure `deutschland`). At rest Osnabrück
// stands tall in Vizmo Blau; pointing at the map raises the land around the nearest of the
// seven largest cities on the roadmap. On phones it walks Hamburg, Berlin, München by itself.
export function VisionMap({ className }: { className?: string }) {
  return (
    <HairlineFigure
      figure={deutschland}
      label="Karte von Deutschland aus Säulen: Osnabrück ist hervorgehoben, um die großen Städte wächst die Karte"
      className={className}
    />
  );
}
