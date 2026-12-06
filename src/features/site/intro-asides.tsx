import { ArrowRight, Mail } from "lucide-react";
import Link from "next/link";
import { company } from "./site-nav";

// The quiet visual each subpage intro carries on the right (PageIntro `aside`), so the subpages
// don't all open on the same text block. White panel on the Surface intro, no shadow, figures in
// Nachtblau; blue only on links. Every number here is one the site already states elsewhere.

const panel = "rounded-modal bg-white p-6 md:p-8";

/** /preise: the price example as two bars, broker against vizmo, at 865 € Kaltmiete. */
export function PriceBars() {
  const rows = [
    { label: "Makler", value: "bis 1.730 €", note: "zwei Kaltmieten zzgl. MwSt.", share: 100, muted: true },
    { label: "vizmo", value: "428 €", note: "39 € Grundgebühr + 45 % der ersten Kaltmiete", share: Math.round((428 / 1730) * 100), muted: false },
  ];
  return (
    <figure className={panel}>
      <figcaption className="text-body font-medium text-slate">Beispiel bei 865 € Kaltmiete</figcaption>
      <dl className="mt-6 flex flex-col gap-6">
        {rows.map((row) => (
          <div key={row.label}>
            <div className="flex items-baseline justify-between gap-4">
              <dt className="font-medium">{row.label}</dt>
              <dd className="font-display text-h1 font-bold tabular-nums">{row.value}</dd>
            </div>
            <div aria-hidden className="mt-2 h-2 rounded-full bg-surface">
              <div className={row.muted ? "h-full rounded-full bg-gray" : "h-full rounded-full bg-night"} style={{ width: `${row.share}%` }} />
            </div>
            <dd className="mt-2 text-small text-slate">{row.note}</dd>
          </div>
        ))}
      </dl>
    </figure>
  );
}

/** /so-funktioniert: who does what, in one glance; vizmo's share sits on Nebel instead of behind a divider line. */
export function WhoDoesWhat() {
  const sides = [
    { title: "Sie", points: ["Inserat anlegen", "Smartlock montieren", "Passende Interessenten einladen", "Mietvertrag schließen"] },
    { title: "vizmo", points: ["Bewerbungen sortieren", "Termine vergeben", "Identität prüfen", "Tür im Zeitfenster öffnen"] },
  ];
  return (
    <div className={`${panel} grid grid-cols-2 gap-2`}>
      {sides.map((side, index) => (
        <div key={side.title} className={index === 1 ? "rounded-card bg-mist p-4" : "p-4"}>
          <p className="font-display text-h2 font-bold">{side.title}</p>
          <ul className="mt-4 flex flex-col gap-2 text-slate">
            {side.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

/** /team: the three portraits overlapping, with where the team works. Desktop only: on phones the large portraits follow right below. */
export function TeamGlance({ people }: { people: { name: string; photo: string }[] }) {
  return (
    <div className={`${panel} hidden items-center gap-6 lg:flex`}>
      <div className="flex">
        {people.map((person, index) => (
          <div key={person.name} className={`size-16 overflow-hidden rounded-full bg-surface ring-4 ring-white ${index > 0 ? "-ml-4" : ""}`}>
            {/* eslint-disable-next-line @next/next/no-img-element -- static export without image optimization */}
            <img src={person.photo} alt="" width={64} height={64} className="size-full origin-[50%_42%] scale-130 object-cover" />
          </div>
        ))}
      </div>
      <div>
        <p className="font-medium">{people.map((p) => p.name.split(" ")[0]).join(", ").replace(/, ([^,]*)$/, " und $1")}</p>
        <p className="mt-2 text-slate">Gründerteam aus Osnabrück</p>
      </div>
    </div>
  );
}

/** /faq: the way out when the answer isn't there. */
export function AskUs() {
  return (
    <div className={panel}>
      <p className="font-display text-h2 font-bold">Ihre Frage ist nicht dabei?</p>
      <p className="mt-2 text-slate">Schreiben Sie uns, wir antworten persönlich.</p>
      <div className="mt-6 flex flex-col items-start gap-4">
        <Link href="/kontakt" className="inline-flex items-center gap-2 rounded-button font-medium text-blue hover:text-deep-blue hover:underline">
          Kontakt aufnehmen
          <ArrowRight aria-hidden className="size-4" />
        </Link>
        <a href={`mailto:${company.email}`} className="inline-flex items-center gap-2 rounded-button text-slate hover:text-night">
          <Mail aria-hidden className="size-4" />
          {company.email}
        </a>
      </div>
    </div>
  );
}
