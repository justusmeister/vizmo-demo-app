import type { ReactNode } from "react";
import { Container } from "./section";

// Shared layout for legal texts.

export function LegalPage({ title, updated, notice, children }: { title: string; updated: string; notice?: ReactNode; children: ReactNode }) {
  return (
    <Container className="py-12 md:py-24">
      <div className="mx-auto max-w-3xl">
        <h1 className="font-display text-hero font-bold">{title}</h1>
        <p className="mt-4 text-slate">Stand: {updated}</p>
        {notice && <div className="mt-6 rounded-card border border-line bg-surface p-4 text-body text-night">{notice}</div>}
        <div className="mt-12 flex flex-col gap-12">{children}</div>
      </div>
    </Container>
  );
}

export function LegalSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-4">
      <h2 className="font-display text-h1 font-bold">{title}</h2>
      <div className="flex flex-col gap-4 text-night [&_a]:font-medium [&_a]:text-blue [&_a]:underline [&_li]:ml-6 [&_li]:list-disc">{children}</div>
    </section>
  );
}
