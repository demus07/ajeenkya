"use client";

import Image from "next/image";
import { useRef, useState, type CSSProperties } from "react";
import { coachName, faqAsk, faqs, wa } from "@/content/site";
import { Button, Container, cx } from "./ui";

// The answers aren't all on screen at once, so search engines get them here
const forSearch = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});

// The FAQ as a video call with him, because a weekly call is what people are buying.
// Pick a question and the answer comes up as live captions.
export function Faq() {
  const [active, setActive] = useState(0);
  const row = useRef<HTMLUListElement>(null);
  const ask = wa(faqAsk.message) || "#start";

  const pick = (i: number, el: HTMLElement) => {
    setActive(i);
    // On phones the questions are a sideways row, so bring the tapped one fully into view
    const list = row.current;
    if (list && list.scrollWidth > list.clientWidth) {
      const li = el.parentElement as HTMLElement;
      list.scrollTo({ left: li.offsetLeft - 20, behavior: "smooth" });
    }
  };

  return (
    <section id="faq" className="faq-call relative overflow-hidden">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: forSearch }} />
      <Container className="py-16 md:py-24 lg:flex lg:min-h-(--call-h) lg:flex-col lg:justify-center lg:py-16">
        <h2 className="t-h2 max-w-[12ch]">{faqAsk.title}</h2>

        <div className="on-photo relative -mx-5 mt-8 h-[clamp(430px,calc(100svh-240px),560px)] overflow-hidden md:-mx-10 md:h-[760px] lg:absolute lg:inset-y-0 lg:right-0 lg:mx-0 lg:mt-0 lg:h-auto lg:w-(--call-w)">
          <Image
            src={faqAsk.image}
            alt={`${coachName} on a video call, talking to you from his sofa`}
            fill
            sizes="(min-width: 1200px) 840px, 100vw"
            className="object-cover object-[50%_30%] lg:object-[50%_20%]"
          />
          <div className="absolute inset-x-4 bottom-5 md:inset-x-11 md:bottom-8">
            <p
              aria-live="polite"
              className="text-pretty text-center text-[17px] font-medium leading-[1.52] md:text-[25px]"
            >
              <span key={active} className="caption">
                {faqs[active].a.split(" ").map((w, i) => (
                  <span key={i} style={{ "--i": i } as CSSProperties}>
                    {w}{" "}
                  </span>
                ))}
              </span>
            </p>
            <div className="mt-7 flex justify-center max-lg:hidden">
              <Button href={ask} external>
                {faqAsk.button}
              </Button>
            </div>
          </div>
        </div>

        <ul
          ref={row}
          aria-label="Questions"
          className="no-bar relative -mx-5 mt-4 flex gap-2 overflow-x-auto px-5 md:-mx-10 md:px-10 lg:mx-0 lg:mt-9 lg:block lg:w-(--list-w) lg:overflow-visible lg:border-t-2 lg:border-text lg:px-0"
        >
          {faqs.map((f, i) => (
            <li key={f.q} className="shrink-0 lg:border-b lg:border-line">
              <button
                type="button"
                aria-pressed={i === active}
                onClick={(e) => pick(i, e.currentTarget)}
                className={cx(
                  "min-h-[52px] whitespace-nowrap px-4 text-left text-[17px] font-semibold leading-[1.2] transition-[background-color,padding] duration-200 lg:min-h-[66px] lg:w-full lg:whitespace-normal lg:text-[21px]",
                  i === active
                    ? "bg-accent text-on-accent lg:px-5 lg:font-bold"
                    : "bg-raised lg:bg-transparent lg:px-0 lg:hover:px-3",
                )}
              >
                <span className="lg:hidden">{f.short}</span>
                <span className="max-lg:hidden">{f.q}</span>
              </button>
            </li>
          ))}
        </ul>

        <p className="mt-6 text-pretty text-muted lg:mt-9 lg:w-(--list-w)">
          <span className="lg:hidden">{faqAsk.hintPhone}</span>
          <span className="max-lg:hidden">{faqAsk.hint}</span>
        </p>
        <Button href={ask} external className="mt-4 max-md:w-full lg:hidden">
          {faqAsk.button}
        </Button>
      </Container>
    </section>
  );
}
