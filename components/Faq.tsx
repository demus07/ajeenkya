import Image from "next/image";
import { coachName, faqAsk, faqs, wa } from "@/content/site";
import { Container } from "./ui";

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

      {/* He stands in front of the colour, and his elbow breaks out of it on wide screens */}
      <div className="relative flex flex-col justify-between bg-accent text-on-accent lg:absolute lg:inset-y-0 lg:right-0 lg:w-[38%]">
        <div className="px-5 pt-12 md:px-10 lg:pt-20">
          <p className="t-h3 !text-[clamp(28px,2.6vw,42px)] !leading-none">{faqAsk.title}</p>
          <p className="t-lead mt-4">{faqAsk.text}</p>
          <a
            href={wa(faqAsk.message) || "#start"}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex min-h-[54px] items-center bg-on-accent px-7 font-bold text-accent transition-transform duration-200 active:scale-[0.97] max-md:w-full max-md:justify-center"
          >
            {faqAsk.button}
          </a>
        </div>
        {/* Sized by the height that is left, so the medal is never cut off */}
        <div className="relative mx-auto mt-10 aspect-[1015/1140] w-[92%] max-w-[520px] lg:-ml-[16%] lg:mr-0 lg:aspect-auto lg:min-h-0 lg:w-auto lg:max-w-none lg:flex-1">
          <Image
            src={faqAsk.image}
            alt={`${coachName} holding his ICN medal`}
            fill
            sizes="(min-width: 1200px) 44vw, 100vw"
            className="object-contain object-[40%_100%]"
          />
        </div>
      </div>
    </section>
  );
}
