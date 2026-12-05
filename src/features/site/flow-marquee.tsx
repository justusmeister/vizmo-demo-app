import { ChevronRight } from "lucide-react";

// The flow's steps running past in a slow endless loop (.marquee in tokens.css), at the top of
// the Nebel closing section of a page. Decorative (aria-hidden). On phones the row bleeds to the
// screen edges; from md on it stays inside the content width and fades out at both ends, so the
// page margins stay empty. The row holds the steps twice, so -50 % meets the start.

const flow = ["Inserat", "Bewerbungen", "Auswahl", "Identität", "Slot", "Besichtigung", "Zusage"];

export function FlowMarquee() {
  return (
    <div aria-hidden className="-mx-4 mb-12 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)] md:mx-0">
      <div className="marquee flex w-max font-display text-section font-bold whitespace-nowrap text-slate">
        {[...flow, ...flow].map((step, index) => (
          <span key={index} className="flex items-center gap-6 pr-6 md:gap-12 md:pr-12">
            {step}
            <ChevronRight className="size-6 text-blue md:size-8" strokeWidth={2.5} />
          </span>
        ))}
      </div>
    </div>
  );
}
