import type { Metadata } from "next";
import { Pilot, PilotDetails } from "@/features/site/home";

export const metadata: Metadata = {
  alternates: { canonical: "/pilot/" },
  title: "Pilotprojekt",
  description: "Vermieten Sie bald neu? Werden Sie Pilotvermieter von vizmo und sprechen Sie direkt mit dem Gründerteam.",
};

// The pilot waitlist as a page of its own, followed by what the pilot means for both sides and the steps in one line.
export default function PilotPage() {
  return (
    <>
      <Pilot />
      <PilotDetails />
    </>
  );
}
