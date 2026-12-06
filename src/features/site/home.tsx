import {
  ArrowRight,
  BadgeEuro,
  Check,
  KeyRound,
  Scale,
  ScanFace,
  MapPin,
  ShieldCheck,
} from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { ButtonLink } from "@/components/ui/button";
import { cx } from "@/lib/cx";
import { ChevronEdge } from "./chevron-edge";
import { FlatFigure } from "./flat-figure";
import { FlowMarquee } from "./flow-marquee";
import { HeroRibbon } from "./hero-ribbon";
import { HeroSignup } from "./hero-signup";
import { HeroVisual } from "./hero-visual";
import { ComparisonTable, PricingCard } from "./pricing";
import { ProductShots } from "./product-shots";
import { Container, Section, SectionHeading } from "./section";

// Homepage of govizmo.de. Figures come from the pitch deck (Finale V2, Oktober 2026).

/**
 * Announcement pill above the hero headline, as Attio or Personio do it: a quiet link with a
 * small Nebel tag in Tiefblau and a Vizmo Blau arrow, so it stays in the blue family of the
 * button below. No glow, no sparkle. Points to the pilot page.
 */
function PilotPill() {
  // A quiet editorial line instead of the pill-in-a-pill badge: label, hairline divider, text.
  return (
    <Link href="/pilot" className="group -my-2 inline-flex max-w-full items-center gap-4 py-2 text-body text-slate transition-colors hover:text-night">
      <span className="flex items-center gap-2 font-medium text-night">
        <span aria-hidden className="size-1.5 rounded-full bg-blue" />
        Pilotphase
      </span>
      <span aria-hidden className="h-4 w-px bg-gray" />
      {/* Phones get a short line that never truncates; the full sentence from sm up. */}
      <span className="underline-offset-4 group-hover:underline">
        <span className="sm:hidden">Jetzt vormerken</span>
        <span className="hidden sm:inline">Wir starten mit wenigen Vermietern</span>
      </span>
      <ArrowRight aria-hidden className="size-4 shrink-0 text-blue transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none" />
    </Link>
  );
}

function Hero() {
  return (
    <section className="relative -mt-16 overflow-hidden bg-linear-to-b from-mist/80 to-white to-60% pt-16">
      <Container className="relative grid grid-cols-1 items-center gap-12 pt-12 pb-12 md:pt-24 lg:grid-cols-[1.35fr_1fr] lg:gap-8 lg:pt-24 lg:pb-24">
        <div className="relative z-10 flex min-w-0 flex-col items-start">
          <PilotPill />
          <h1 className="mt-6 max-w-[16ch] font-display text-stage font-bold text-balance text-night">
            Die Plattform für Besichtigungen, die sich selbst organisieren
          </h1>
          <p className="mt-6 max-w-[34ch] text-intro text-slate">Interessenten buchen selbst, das Smartlock öffnet die Tür.</p>
          <div className="mt-12 w-full">
            <HeroSignup />
          </div>
        </div>

        <div className="relative pt-6 pb-12 lg:py-0">
          {/* The ribbon bleeds off the right edge and above the column, like a backdrop. */}
          <HeroRibbon className="pointer-events-none absolute max-lg:[mask-image:linear-gradient(to_bottom,transparent,black_45%)] lg:[mask-image:linear-gradient(to_bottom,transparent_calc(50%-270px),black_calc(50%-150px))] top-[38%] left-1/2 w-[150%] sm:top-1/2 max-w-none -translate-x-[38%] -translate-y-1/2 sm:w-[95%] sm:-translate-x-1/2 lg:w-[235%] lg:-translate-x-[22%]" />
          <div className="relative z-10">
            <HeroVisual />
          </div>
        </div>
      </Container>
      {/* The ribbon fades out towards the chevron edge below instead of being cut off by it. */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-linear-to-b from-white/0 to-white lg:h-40" />
    </section>
  );
}

const pilotNext = [
  { title: "Eintragen", text: "Eine E-Mail-Adresse genügt." },
  { title: "Wir melden uns persönlich", text: "Sie sprechen direkt mit uns, dem Gründerteam." },
  { title: "Ihre erste Vermietung mit vizmo", text: "Das Smartlock kommt per Post, Ihr Inserat steht in wenigen Minuten." },
];

/**
 * Pilot waitlist page (/pilot): the same fused e-mail field as in the hero, no box around it. On
 * the right „So geht es weiter": three steps on a hairline, the first one filled (you are here).
 */
export function Pilot() {
  return (
    <Section id="pilot-anmeldung" tone="mist" className="-mt-16 pt-28 md:pt-40">
      <div className="grid items-center gap-12 lg:grid-cols-[1.2fr_1fr]">
        <div className="flex max-w-2xl flex-col items-start">
          <h1 id="pilot-title" className="font-display text-hero font-bold text-balance">
            Vermieten Sie bald neu? Werden Sie Pilotvermieter
          </h1>
          <p className="mt-6 text-lead text-slate">
            Wir starten vizmo mit einer kleinen Gruppe privater Vermieter. Tragen Sie sich ein, dann melden wir uns persönlich,
            sobald es losgeht.
          </p>
          <div className="mt-12 w-full">
            <HeroSignup id="pilot" />
          </div>
          <p className="mt-8 text-body text-slate">
            Wir nutzen Ihre E-Mail-Adresse nur für das Pilotprojekt.{" "}
            <Link href="/datenschutz" className="font-medium text-deep-blue hover:underline">
              Datenschutz
            </Link>
          </p>
        </div>
        <div className="rounded-modal bg-white p-6 md:p-8">
          <h2 className="font-display text-h2 font-bold">So geht es weiter</h2>
          <ol className="mt-6 flex flex-col">
            {pilotNext.map((step, index) => (
              <li key={step.title} className="relative flex gap-4 pb-6 last:pb-0">
                {/* The hairline runs from one marker to the next. */}
                {index < pilotNext.length - 1 && <span aria-hidden className="absolute top-8 bottom-0 left-4 w-px -translate-x-1/2 bg-line" />}
                <span
                  className={cx(
                    "flex size-8 shrink-0 items-center justify-center rounded-full text-small font-medium tabular-nums",
                    index === 0 ? "bg-night text-white" : "bg-white text-night ring-1 ring-line",
                  )}
                >
                  {index + 1}
                </span>
                <span className="pt-1">
                  <span className="block font-medium">{step.title}</span>
                  <span className="mt-2 block text-slate">{step.text}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </Section>
  );
}

const pilotTerms = [
  {
    title: "Was Sie bekommen",
    points: [
      "Persönliche Begleitung durch das Gründerteam bei Ihrer ersten Vermietung",
      "Nuki Smart Lock und LTE-Stick per Post, Montage ohne Bohren",
      "Bewerbungen sortiert nach Ihren Kriterien, geprüfte Identität, Slots rund um die Uhr",
    ],
  },
  {
    title: "Was wir uns wünschen",
    points: [
      "Eine Wohnung, die Sie in den nächsten Monaten neu vermieten",
      "Ehrliches Feedback, was gut läuft und was nicht",
      "Ein kurzes Gespräch nach der Vermietung",
    ],
  },
];

/** /pilot below the sign-up: what the pilot means for both sides, then the steps in one line. */
export function PilotDetails() {
  return (
    <Section>
      <SectionHeading title="Was der Pilot für Sie heißt" lead="Sie vermieten mit vizmo, wir lernen aus jeder Besichtigung. Beides gehört zum Pilot." />
      <div className="mt-12 grid gap-12 md:grid-cols-2 md:gap-0">
        {pilotTerms.map((side, index) => (
          <div key={side.title} className={cx(index === 1 && "md:border-l md:border-line md:pl-12", index === 0 && "md:pr-12")}>
            <h3 className="font-display text-h1 font-bold">{side.title}</h3>
            <ul className="mt-6 flex flex-col divide-y divide-line border-y border-line">
              {side.points.map((point) => (
                <li key={point} className="flex items-start gap-4 py-4">
                  <Check aria-hidden className="mt-2 size-4 shrink-0 text-night" strokeWidth={2.5} />
                  {point}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <h2 className="mt-24 font-display text-h1 font-bold">So funktioniert vizmo</h2>
      <StepStrip className="mt-6" linkToDetails />
    </Section>
  );
}

const stats = [
  { value: ">75", label: "Kontaktanfragen pro Inserat", note: "schon in Mittelstädten wie Osnabrück" },
  { value: "15–30", label: "Stunden Handarbeit", note: "pro Vermietung, vor allem Vorauswahl und Besichtigungen" },
  { value: "100–200", label: "Nachrichten", note: "Rückfragen, Terminabsprachen und Absagen pro Vermietung" },
];

function Problem() {
  return (
    <Section tone="surface" className="relative pt-28 sm:pt-36 lg:pt-52">
      <ChevronEdge from="white" />
      <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-12">
        <SectionHeading
          title="Eine Wohnung neu zu vermieten ist bis heute Handarbeit"
          lead="Auf eine Wohnung kommen dutzende, in Großstädten hunderte Anfragen. Wer privat vermietet, sortiert Postfächer, stimmt Termine ab und steht am Wochenende in der leeren Wohnung."
        />
        <FlatFigure className="mx-auto max-w-lg lg:max-w-none lg:w-[calc(100%+4rem)]" />
      </div>
      {/* Figures step down like the chevron, instead of sitting in three equal boxes. */}
      <dl className="mt-12 grid gap-12 md:grid-cols-3 md:gap-8">
        {stats.map((stat, index) => (
          <div key={stat.label} className={cx("flex flex-col gap-2 border-t border-night pt-6", index === 1 && "md:mt-12", index === 2 && "md:mt-24")}>
            <dt className="order-2 font-medium">{stat.label}</dt>
            <dd className="order-1 font-display text-stage font-bold tabular-nums text-night">{stat.value}</dd>
            <dd className="order-3 max-w-[28ch] text-slate">{stat.note}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-12 text-body text-slate">Quellen: IW Köln Vermieterreport (2026), ImmoScout24 WohnBarometer (Q2/2026)</p>
    </Section>
  );
}

export const steps: { title: string; text: string; detail: string }[] = [
  {
    title: "Inserat anlegen",
    text: "In wenigen Minuten, auf Wunsch direkt aus Ihrem bestehenden Anzeigentext. Sie bekommen einen Bewerbungslink für ImmoScout24, Kleinanzeigen und Co.",
    detail: "Link im Inserat",
  },
  {
    title: "Smartlock kommt per Post",
    text: "Nuki Smart Lock und LTE-Stick, montiert in etwa zehn Minuten, ohne Bohren. Ein WLAN in der Wohnung brauchen Sie nicht.",
    detail: "Montage ohne Bohren",
  },
  {
    title: "Bewerbungen kommen sortiert an",
    text: "Interessenten bewerben sich über Ihren Link. vizmo sortiert nach Ihren Kriterien, niemand wird automatisch aussortiert. Sie laden mit einem Klick ein.",
    detail: "Sortiert, nicht aussortiert",
  },
  {
    title: "Termin und Identität",
    text: "Eingeladene buchen selbst einen freien Slot, bestätigen ihre Identität mit Didit und hinterlegen eine kleine Kaution, die nur vorgemerkt wird.",
    detail: "Slots rund um die Uhr buchbar",
  },
  {
    title: "Besichtigung ohne Sie",
    text: "Die Tür öffnet sich nur im gebuchten Zeitfenster. Am Ende fotografieren Interessenten die Räume, vizmo gleicht mit dem Zustand vorher ab.",
    detail: "Fotoabgleich nach jeder Besichtigung",
  },
];

/**
 * The five steps as one compact line: number and title only, on a 2 px Nachtblau rule like the
 * full steps. Used where the steps are named but not explained (homepage product block, the
 * /so-funktioniert intro). `linkToDetails` adds a jump to the full steps.
 */
export function StepStrip({ className, linkToDetails = false }: { className?: string; linkToDetails?: boolean }) {
  return (
    <div className={className}>
      <ol className="grid grid-cols-1 gap-x-6 gap-y-4 min-[480px]:grid-cols-2 lg:grid-cols-5">
        {steps.map((step, index) => (
          <li key={step.title} className="flex items-baseline gap-4 border-t-2 border-night pt-4 lg:flex-col lg:gap-2">
            <span className="font-display text-h1 font-bold tabular-nums text-night">{index + 1}</span>
            <span className="font-medium">{step.title}</span>
          </li>
        ))}
      </ol>
      {linkToDetails && (
        <Link href="/so-funktioniert" className="mt-6 inline-flex items-center gap-2 rounded-button font-medium text-blue hover:text-deep-blue hover:underline">
          Alle Schritte im Detail
          <ArrowRight aria-hidden className="size-4" />
        </Link>
      )}
    </div>
  );
}

export const howItWorksLead =
  "Fünf Schritte von der Anzeige bis zur Wohnungstür. Sie entscheiden, wer besichtigen darf, den Rest erledigt vizmo.";

/** The five steps. On /so-funktioniert the page intro carries the heading instead. */
export function HowItWorks({ withHeading = true }: { withHeading?: boolean }) {
  return (
    <Section id="ablauf" tone="surface">
      {withHeading ? (
        <SectionHeading title="So funktioniert vizmo" lead={howItWorksLead} />
      ) : (
        // Keeps the outline h1 → h2 → h3 when the page intro carries the visible heading.
        <h2 className="sr-only">Die fünf Schritte</h2>
      )}
      <ol className={cx("grid gap-x-8 gap-y-12 md:grid-cols-2 xl:grid-cols-5", withHeading && "mt-12")}>
        {steps.map((step, index) => (
          <li key={step.title} className="flex flex-col gap-4 border-t-2 border-night pt-4">
            <span className="font-display text-section font-bold tabular-nums text-night">{index + 1}</span>
            <h3 className="text-h2 font-medium">{step.title}</h3>
            <p className="text-slate">{step.text}</p>
            <p className="mt-auto pt-2 text-body font-medium text-deep-blue">{step.detail}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}

export function BothSides() {
  const sides = [
    {
      title: "Für Vermieter",
      lead: "63,5 % aller Mietwohnungen in Deutschland gehören privaten Vermietern. Für genau sie bauen wir vizmo.",
      points: [
        "Kein Terminchaos: Interessenten buchen selbst",
        "Bewerbungen sortiert nach Ihren Kriterien",
        "Geprüfte Identität vor jeder Besichtigung",
        "Kaution und Fotoabgleich sichern Sie ab",
        "Bezahlt wird vor allem bei Erfolg",
      ],
    },
    {
      title: "Für Interessenten",
      lead: "Keine Schlangen im Treppenhaus und keine Massenbesichtigung, sondern ein eigener Termin.",
      points: [
        "Bewerbung in drei Minuten, auch am Handy",
        "Eigener Termin statt Massenbesichtigung",
        "Wohnung in Ruhe allein ansehen",
        "Faire Auswahl ohne Angaben zu Herkunft, Alter oder Religion",
        "Für Interessenten kostenlos",
      ],
    },
  ];
  return (
    <Section>
      <SectionHeading title="Weniger Aufwand für Sie, ein eigener Termin für Interessenten" lead="vizmo nimmt Vermietern die Abstimmung ab und gibt Interessenten einen fairen, planbaren Ablauf." />
      <div className="mt-12 grid gap-12 md:grid-cols-2 md:gap-0">
        {sides.map((side, index) => (
          <div key={side.title} className={cx(index === 1 && "md:mt-12 md:border-l md:border-line md:pl-12", index === 0 && "md:pr-12")}>
            <h3 className="font-display text-h1 font-bold md:text-section">{side.title}</h3>
            <p className="mt-4 max-w-[42ch] text-slate">{side.lead}</p>
            <ul className="mt-8 flex flex-col divide-y divide-line border-y border-line">
              {side.points.map((point) => (
                <li key={point} className="flex items-start gap-4 py-4">
                  <Check aria-hidden className="mt-2 size-4 shrink-0 text-night" strokeWidth={2.5} />
                  {point}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}

function Comparison() {
  return (
    <Section tone="surface">
      <SectionHeading title="Schneller als selbst, günstiger als ein Makler" lead="Ein Vergleich für eine typische Wohnung mit 865 € Kaltmiete." />
      <ComparisonTable />
    </Section>
  );
}

const trust: { title: string; text: string; icon: ReactNode }[] = [
  {
    title: "Datensparsam nach DSGVO",
    text: "Wir erheben nur, was für die Vermietung nötig ist, und löschen Daten, sobald sie nicht mehr gebraucht werden. Ausweisdaten bleiben beim Prüfdienst.",
    icon: <ShieldCheck aria-hidden className="size-6" />,
  },
  {
    title: "Entwickelt in Osnabrück",
    text: "Unser Team entwickelt vizmo selbst. Dienstleister, die Daten für uns verarbeiten, verpflichten wir vertraglich auf die DSGVO.",
    icon: <MapPin aria-hidden className="size-6" />,
  },
  {
    title: "Faire Auswahl nach AGG",
    text: "Kriterien sortieren, sie schließen niemanden aus. Herkunft, Religion, Geschlecht, Alter oder Behinderung werden weder abgefragt noch bewertet.",
    icon: <Scale aria-hidden className="size-6" />,
  },
  {
    title: "Geprüfte Identität",
    text: "Vor jeder Besichtigung bestätigen Interessenten ihre Identität mit Ausweis und Selfie über unseren Partner Didit.",
    icon: <ScanFace aria-hidden className="size-6" />,
  },
  {
    title: "Kaution und Fotoabgleich",
    text: "Eine kleine Kaution wird über Stripe vorgemerkt, nicht abgebucht. Fotos vor und nach der Besichtigung machen Schäden nachvollziehbar.",
    icon: <BadgeEuro aria-hidden className="size-6" />,
  },
  {
    title: "Zugang nur im Zeitfenster",
    text: "Das Smartlock öffnet ausschließlich während des gebuchten Slots. Jede Öffnung wird protokolliert.",
    icon: <KeyRound aria-hidden className="size-6" />,
  },
];

/** Security and fairness. `edgeFrom` is the tone of the section above, for the chevron edge. */
export function Trust({ edgeFrom = "white" }: { edgeFrom?: "white" | "surface" }) {
  return (
    <Section id="sicherheit" tone="night" className="relative overflow-hidden pt-28 sm:pt-36 lg:pt-52">
      <ChevronEdge from={edgeFrom} />
      <SectionHeading
        dark
        title="Sicher für Ihre Wohnung, fair für Interessenten"
        lead="Fremde Menschen in die eigene Wohnung zu lassen, braucht Vertrauen. Deshalb sind Datenschutz, Fairness und Sicherheit bei vizmo eingebaut, nicht nachgerüstet."
      />
      <ul className="mt-12 grid gap-x-12 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
        {trust.map((item) => (
          <li key={item.title} className="flex flex-col gap-4">
            <span className="text-lavender">{item.icon}</span>
            <h3 className="text-h2">{item.title}</h3>
            <p className="text-lavender">{item.text}</p>
          </li>
        ))}
      </ul>
      {/* The services behind the promises above, named in plain text (no logos: their use needs
          permission). Only what the site already says vizmo uses. */}
      <div className="mt-24 grid gap-6 border-t border-white/15 pt-6 lg:grid-cols-[16rem_1fr]">
        <p className="text-lavender">Womit vizmo arbeitet</p>
        <ul className="grid gap-6 sm:grid-cols-3">
          {stack.map((item) => (
            <li key={item.name}>
              <p className="font-display text-h2 font-bold">{item.name}</p>
              <p className="mt-2 text-lavender">{item.role}</p>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

const stack = [
  { name: "Nuki", role: "Smart Lock und LTE-Stick an der Wohnungstür" },
  { name: "Didit", role: "Identitätsprüfung mit Ausweis und Selfie" },
  { name: "Stripe", role: "Kaution, vorgemerkt statt abgebucht" },
];

function Pricing() {
  return (
    <Section id="preise">
      <div className="grid items-start gap-12 lg:grid-cols-[1fr_1.1fr]">
        <SectionHeading
          title="Sie zahlen vor allem, wenn es klappt"
          lead="Eine kleine Grundgebühr zum Start, der Rest nur bei erfolgreicher Vermietung. Ohne Vermietung bleibt es bei der Grundgebühr."
        />
        <div className="flex flex-col gap-4">
          <PricingCard />
          <Link href="/preise" className="inline-flex items-center gap-2 self-start rounded-button font-medium text-blue hover:text-deep-blue hover:underline">
            Alle Details zu den Preisen
            <ArrowRight aria-hidden className="size-4" />
          </Link>
        </div>
      </div>
    </Section>
  );
}

function FinalCta() {
  return (
    <Section tone="mist">
      <FlowMarquee />
      <div className="flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
        <div className="max-w-2xl">
          <h2 className="font-display text-section font-bold">Planen Sie Ihre nächste Vermietung mit vizmo</h2>
          <p className="mt-4 text-lead text-slate">Werden Sie Pilotvermieter oder schreiben Sie uns, wenn Sie Fragen haben.</p>
        </div>
        <div className="flex flex-wrap gap-4">
          <ButtonLink href="/pilot" className="h-12 px-6">
            Für den Pilot vormerken
          </ButtonLink>
          <ButtonLink href="/kontakt" variant="secondary" className="h-12 px-6">
            Kontakt aufnehmen
          </ButtonLink>
        </div>
      </div>
    </Section>
  );
}

export function Home() {
  return (
    <>
      <Hero />
      <Problem />
      <ProductShots
        title="So funktioniert vizmo"
        lead="Fünf Schritte von der Anzeige bis zur Wohnungstür. Sie entscheiden, wer besichtigen darf, den Rest erledigt vizmo. Alle Namen und Daten sind Beispiele."
        top={<StepStrip linkToDetails />}
      />
      <Comparison />
      <BothSides />
      <Trust />
      <Pricing />
      <FinalCta />
    </>
  );
}
