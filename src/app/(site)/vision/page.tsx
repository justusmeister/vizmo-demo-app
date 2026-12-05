import { Clock, Scale, ShieldCheck } from "lucide-react";
import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/button";
import { PageIntro, Section, SectionHeading } from "@/features/site/section";
import { VisionMap } from "@/features/site/vision-map";
import { FlowMarquee } from "@/features/site/flow-marquee";

export const metadata: Metadata = {
  alternates: { canonical: "/vision/" },
  title: "Vision",
  description: "Warum wir vizmo bauen: Vermietung ohne Terminchaos, fair für Vermieter und Wohnungssuchende.",
};

const headlines = [
  "Mehr als 600 Mitbewerber auf eine Wohnung",
  "Wohnungssuche dauert bei jedem Zweiten länger als ein Jahr",
  "„Nicht mehr normal“: Interessenten stehen mehr als hundert Meter an",
];

const principles = [
  { title: "Zeit zurückgeben", text: "Vermieter sollen entscheiden, nicht koordinieren. Alles, was sich automatisieren lässt, übernimmt vizmo.", icon: Clock },
  { title: "Fair auswählen", text: "Kriterien sortieren, sie schließen niemanden aus. Was das Gleichbehandlungsgesetz schützt, fragen wir gar nicht erst ab.", icon: Scale },
  { title: "Vertrauen verdienen", text: "Wer seine Wohnung öffnet, braucht Sicherheit. Geprüfte Identitäten und Datensparsamkeit sind für uns Grundlage.", icon: ShieldCheck },
];

const roadmap = [
  { phase: "Jetzt", title: "Pilot mit ersten Vermietern", text: "Die ersten Vermieter nutzen vizmo, wir lernen aus jeder Besichtigung." },
  { phase: "Als Nächstes", title: "Die sieben größten Städte", text: "Berlin, Hamburg, München, Köln, Frankfurt, Stuttgart und Düsseldorf, mit rund 2 Millionen Wohnungen privater Vermieter." },
  { phase: "Danach", title: "Ganz Deutschland", text: "14,6 Millionen Wohnungen gehören privaten Vermietern, das sind 63,5 % aller Mietwohnungen." },
  { phase: "Langfristig", title: "Europa", text: "Rund 33,6 Millionen Haushalte in Europa mieten bei privaten Vermietern." },
];

export default function VisionPage() {
  return (
    <>
      <PageIntro
        title="Vermieten ohne Terminchaos. Fair für beide Seiten."
        lead="Wir glauben, dass eine Wohnungsbesichtigung so einfach sein sollte wie eine Zugfahrt zu buchen: Termin wählen, hingehen, fertig. Für Vermieter, die ihre Zeit zurückwollen, und für Menschen, die eine Wohnung suchen."
      />

      {/* The map is this page's centrepiece: centred, wide, right after the intro. */}
      <Section className="overflow-hidden">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-section font-bold text-balance">Aus Osnabrück für ganz Deutschland</h2>
          <p className="mt-4 text-lead text-slate">Hier entwickeln wir vizmo. Nach dem Pilot folgen die sieben größten Städte und dann das ganze Land, Schritt für Schritt.</p>
        </div>
        <VisionMap className="mx-auto mt-6 max-w-4xl sm:-my-4 lg:-my-12" />
        <ul className="mx-auto mt-6 flex max-w-3xl flex-wrap justify-center gap-x-6 gap-y-2 text-center text-body text-slate">
          <li className="font-medium text-night">
            <span aria-hidden className="mr-2 inline-block size-2 rounded-full bg-blue align-middle" />
            Osnabrück, Pilot
          </li>
          <li>
            <span aria-hidden className="mr-2 inline-block size-2 rounded-full border border-slate align-middle" />
            Hamburg, Berlin, Köln, Düsseldorf, Frankfurt, Stuttgart, München
          </li>
        </ul>
      </Section>

      <Section>
        <SectionHeading
          title="Warum es vizmo braucht"
          lead="Der Wohnungsmarkt ist angespannt wie nie. Auf der einen Seite stehen Menschen in langen Schlangen vor einer Besichtigung, auf der anderen Vermieter, die nach jeder Anzeige im Postfach versinken."
        />
        <ul className="mt-12 grid gap-4 md:grid-cols-3">
          {headlines.map((line) => (
            <li key={line} className="rounded-card border border-line bg-surface p-6 font-display text-h2 font-bold">
              {line}
            </li>
          ))}
        </ul>
        <p className="mt-4 text-body text-slate">Schlagzeilen aus der Presse, u. a. t-online (2023)</p>
      </Section>

      <Section tone="surface">
        <SectionHeading
          title="In den USA etabliert. In Deutschland fehlt es. Bis jetzt."
          lead="Besichtigungen ohne Vermieter vor Ort sind in den USA seit Jahren erprobt, mit Smartlocks und Online-Buchung. Wir bauen das für private Vermieter in Deutschland: den ganzen Weg von der Anfrage bis zur Tür in einem Produkt, passend zu deutschem Datenschutz und Gleichbehandlungsrecht."
        />
      </Section>

      <Section>
        <SectionHeading title="Woran wir uns halten" />
        <ul className="mt-12 grid gap-8 md:grid-cols-3">
          {principles.map(({ title, text, icon: Icon }) => (
            <li key={title} className="flex flex-col gap-4">
              <span className="flex size-12 items-center justify-center rounded-card bg-mist text-deep-blue">
                <Icon aria-hidden className="size-6" />
              </span>
              <h3 className="text-h2">{title}</h3>
              <p className="text-slate">{text}</p>
            </li>
          ))}
        </ul>
      </Section>

      {/* Roadmap as calm rows beside the heading instead of four narrow columns (owner: too cramped). */}
      <Section tone="night">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-12">
          <div>
            <SectionHeading dark title="Wohin wir wollen" lead="Wir starten dort, wo der Druck am größten ist, und wachsen Schritt für Schritt." />
            <p className="mt-8 text-body text-lavender">Quellen: Zensus 2022, IW Köln 2025, Hochrechnung auf Basis Eurostat 2024</p>
          </div>
          <ol className="border-b border-white/15">
            {roadmap.map((item, index) => (
              <li key={item.title} className="grid gap-2 border-t border-white/15 py-6 sm:grid-cols-[8rem_1fr] sm:gap-6">
                <span className="text-body font-medium text-lavender tabular-nums">
                  {String(index + 1).padStart(2, "0")} · {item.phase}
                </span>
                <div>
                  <h3 className="text-h2">{item.title}</h3>
                  <p className="mt-2 max-w-[52ch] text-lavender">{item.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      <Section tone="mist">
        <FlowMarquee />
        <div className="flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
          <SectionHeading title="Bauen Sie mit uns" lead="Wir suchen Vermieter für unseren Pilot und Partner, die den Wohnungsmarkt fairer machen wollen." />
          <ButtonLink href="/kontakt" className="h-12 px-6">
            Kontakt aufnehmen
          </ButtonLink>
        </div>
      </Section>
    </>
  );
}
