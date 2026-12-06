import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/button";
import { TeamGlance } from "@/features/site/intro-asides";
import { PageIntro, Section, SectionHeading } from "@/features/site/section";

export const metadata: Metadata = {
  alternates: { canonical: "/team/" },
  title: "Team",
  description: "Drei Gründerinnen und Gründer aus Osnabrück und ein Ziel: Vermietung ohne Terminchaos. Das Team hinter vizmo.",
};

// Portraits share one framing: eye line at 40 % of the square, eye-to-chin about 21 %, shoulders level.
// They are shown zoomed to 130 % around the same point (50 %, 42 %), so all three stay aligned.
const team = [
  {
    name: "Justus Meister",
    role: "IT und Operations",
    photo: "/team/justus-meister.jpg",
    focus: "Entwickelt die Plattform und hält den Betrieb am Laufen, damit jede Besichtigung reibungslos klappt.",
  },
  {
    name: "Jan Witte",
    role: "Produkt und Infrastruktur",
    photo: "/team/jan-witte.jpg",
    focus: "Entscheidet, was vizmo als Nächstes kann, und verantwortet Hardware, Smartlocks und ihren Versand.",
  },
  {
    name: "Johanna Spratte",
    role: "Vertrieb und Marketing",
    photo: "/team/johanna-spratte.jpg",
    focus: "Gewinnt Vermieter für den Pilot, macht vizmo bekannt und bringt ihr Feedback ins Team.",
  },
];

export default function TeamPage() {
  return (
    <>
      <PageIntro
        title="Das Team hinter vizmo"
        lead="Wir sind drei Gründerinnen und Gründer mit einem gemeinsamen Ziel: Eine Wohnung zu vermieten soll sich nicht mehr wie ein zweiter Job anfühlen."
        aside={<TeamGlance people={team} />}
      />
      <Section>
        <ul className="grid gap-x-8 gap-y-12 sm:grid-cols-3">
          {team.map((person) => (
            <li key={person.name} className="flex flex-col items-center gap-6 text-center">
              <div className="size-40 shrink-0 overflow-hidden rounded-full bg-surface ring-1 ring-line md:size-48">
                {/* eslint-disable-next-line @next/next/no-img-element -- static export without image optimization */}
                <img src={person.photo} alt={`Porträt von ${person.name}`} width={192} height={192} className="size-full origin-[50%_42%] scale-130 object-cover" />
              </div>
              <div className="flex flex-col items-center">
                <h2 className="text-h2 font-medium">{person.name}</h2>
                <p className="mt-2 text-slate">{person.role}</p>
                <p className="mt-4 max-w-72">{person.focus}</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>
      <Section tone="surface">
        <div className="flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
          <SectionHeading
            title="Sprechen Sie mit uns"
            lead="Ob Vermieterin, Investor oder Pilotpartner: Wir freuen uns über jedes Gespräch."
          />
          <ButtonLink href="/kontakt" className="h-12 px-6">
            Kontakt aufnehmen
          </ButtonLink>
        </div>
      </Section>
    </>
  );
}
