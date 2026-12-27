import Image from "next/image";
import { coachName, faqs } from "@/content/site";
import { Section } from "./ui";

export function Faq() {
  return (
    <Section id="faq" className="bg-surface">
      <div className="grid gap-12 lg:grid-cols-[400px_1fr] lg:gap-20">
        <div>
          <h2 className="t-h2">What people ask me</h2>
          <p className="t-lead mt-4 text-muted">If yours isn’t here, ask me on the call.</p>
          <div className="relative mt-10 aspect-[4/5] overflow-hidden max-lg:hidden">
            <Image src="/images/coach/icn-medal.jpg" alt={coachName} fill sizes="400px" className="object-cover object-top" />
          </div>
        </div>
        <div className="border-t border-line">
          {faqs.map((f, i) => (
            <details key={f.q} open={i === 0} className="group border-b border-line">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-[20px] font-bold leading-[1.25] [&::-webkit-details-marker]:hidden">
                {f.q}
                <span aria-hidden className="relative size-4 shrink-0">
                  <span className="absolute left-0 top-[7px] h-[2px] w-4 bg-current" />
                  <span className="absolute left-[7px] top-0 h-4 w-[2px] bg-current transition-transform duration-300 group-open:scale-y-0" />
                </span>
              </summary>
              <p className="max-w-[62ch] pb-7 text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </Section>
  );
}
