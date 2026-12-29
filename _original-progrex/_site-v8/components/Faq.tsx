import Image from "next/image";
import { coachName, faqAsk, faqs, wa } from "@/content/site";
import { Button, Container } from "./ui";

export function Faq() {
  return (
    <section id="faq" className="relative overflow-hidden bg-surface">
      <Container className="py-20 md:py-32 lg:min-h-[1060px]">
        <div className="lg:w-[52%]">
          <h2 className="t-h2 mb-10 md:mb-12">What people ask me</h2>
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
      </Container>

      {/* Black and white, lit from behind. Dark in every look, so it runs into the start screen below. */}
      <div className="on-photo ask relative flex flex-col justify-between overflow-hidden lg:absolute lg:inset-y-0 lg:right-0 lg:w-[38%]">
        <div className="relative px-5 pt-14 md:px-10 lg:pt-20">
          <p className="t-h3 !text-[clamp(32px,2.6vw,42px)] !leading-none">{faqAsk.title}</p>
          <p className="t-lead mt-4 text-muted">{faqAsk.text}</p>
          <Button href={wa(faqAsk.message) || "#start"} external className="mt-6 max-md:w-full">
            {faqAsk.button}
          </Button>
        </div>
        {/* Sized by the height that is left, so the medal is never cut off */}
        <div className="ask-photo relative mx-auto mt-8 aspect-[1015/1140] w-[92%] max-w-[520px] lg:mx-0 lg:aspect-auto lg:min-h-0 lg:w-auto lg:max-w-none lg:flex-1">
          <Image
            src={faqAsk.image}
            alt={`${coachName} holding his ICN medal`}
            fill
            sizes="(min-width: 1200px) 40vw, 100vw"
            className="object-contain object-bottom"
          />
        </div>
      </div>
    </section>
  );
}
