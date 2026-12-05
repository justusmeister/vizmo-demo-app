"use client";

import { HairlineFigure } from "./hairline-figure";
import { wohnung } from "./hairline/wohnung";

// The empty flat a landlord otherwise stands in on weekends (Hairline figure `wohnung`): an
// isometric cutaway plan whose door with the smartlock swings open as the pointer comes near; the
// room under the pointer takes the blue edge. On phones it walks a slow lap by itself.
export function FlatFigure({ className }: { className?: string }) {
  return <HairlineFigure figure={wohnung} label="Grundriss einer leeren Wohnung, deren Tür sich öffnet, wenn man näher kommt" className={className} />;
}
