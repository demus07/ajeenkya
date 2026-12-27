import Image from "next/image";
import { beyond } from "@/content/site";
import { BookButton } from "../BookButton";
import { Reveal } from "../motion";
import { Section } from "../ui";

// Teaser for the April 2027 client calendar shoot
export function Beyond() {
  return (
    <Section id="calendar">
      <div className="grid gap-2 overflow-hidden rounded-lg bg-ink p-2 text-white lg:grid-cols-[1fr_1.15fr]">
        <Reveal y={30} className="flex flex-col justify-between gap-12 p-4 md:p-6">
          <p className="flex gap-2 font-medium tracking-[0.02em]">
            <span className="text-accent">08</span>
            <span aria-hidden className="text-white/40">
              {"//"}
            </span>
            {beyond.label}
          </p>
          <div>
            <h2 className="t-h3">
              {beyond.lines.map((l, i) => (
                <span key={l} className={i ? "block text-accent" : "block"}>
                  {l}
                </span>
              ))}
            </h2>
            <p className="mt-5 max-w-[440px] leading-[1.35] text-white/80">{beyond.text}</p>
            <p className="mt-3 max-w-[440px] leading-[1.35] text-white/80">{beyond.note}</p>
            <BookButton className="mt-8">{beyond.cta}</BookButton>
          </div>
        </Reveal>
        <div className="grid grid-cols-3 gap-2">
          {beyond.images.map((src, i) => (
            <Reveal
              key={src}
              delay={i * 0.08}
              y={30}
              className="relative h-[260px] overflow-hidden rounded-[4px] md:h-[460px] lg:h-[540px]"
            >
              <Image
                src={src}
                alt="Client portfolio shoot"
                fill
                // The photo is cropped from the sides, so it renders far wider than its column
                sizes="(min-width: 810px) 460px, 230px"
                className="object-cover"
                style={{ objectPosition: i === 1 ? "62% 20%" : "40% 20%" }}
              />
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
