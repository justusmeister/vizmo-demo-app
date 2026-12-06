import type { ReactNode } from "react";
import { cx } from "@/lib/cx";

// Layout helpers for marketing pages: one container width, consistent vertical rhythm.

export function Container({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cx("mx-auto w-full max-w-6xl px-4 md:px-6", className)}>{children}</div>;
}

export function Section({
  id,
  tone = "white",
  className,
  children,
}: {
  id?: string;
  tone?: "white" | "surface" | "mist" | "night";
  className?: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      className={cx(
        "scroll-mt-20 py-12 md:py-24",
        tone === "white" && "bg-white",
        tone === "surface" && "bg-surface",
        tone === "mist" && "bg-mist",
        tone === "night" && "bg-night text-white",
        className,
      )}
    >
      <Container>{children}</Container>
    </section>
  );
}

export function SectionHeading({ title, lead, className, dark = false }: { title: string; lead?: ReactNode; className?: string; dark?: boolean }) {
  return (
    <div className={cx("max-w-2xl", className)}>
      <h2 className="font-display text-section font-bold">{title}</h2>
      {lead && <p className={cx("mt-4 text-lead", dark ? "text-lavender" : "text-slate")}>{lead}</p>}
    </div>
  );
}

/**
 * Page intro for subpages. Runs up behind the transparent header (-mt-16/pt-16), so no edge shows.
 * `aside` is the page's own quiet visual (a figure, a comparison, a contact line), so subpages don't
 * all open on the same text block; it sits right of the text from lg, below it on phones.
 */
export function PageIntro({ title, lead, aside }: { title: string; lead?: ReactNode; aside?: ReactNode }) {
  return (
    <div className="-mt-16 border-b border-line bg-surface pt-16">
      <Container className={cx("py-12 md:py-24", aside != null && "grid items-center gap-12 lg:grid-cols-[1.2fr_1fr]")}>
        <div>
          <h1 className="max-w-3xl font-display text-hero font-bold text-balance">{title}</h1>
          {lead && <p className="mt-6 max-w-2xl text-lead text-slate">{lead}</p>}
        </div>
        {aside}
      </Container>
    </div>
  );
}
