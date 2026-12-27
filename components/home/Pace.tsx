"use client";

import { useInView } from "motion/react";
import { useRef } from "react";
import { paces } from "@/content/site";
import { Section, SectionHeader } from "../ui";

// Weigh or portion: both bars start together and one simply gets there sooner
export function Pace() {
  const ref = useRef<HTMLDivElement>(null);
  const on = useInView(ref, { once: true, margin: "0px 0px -25% 0px" });
  return (
    <Section id="pace">
      <SectionHeader title="You pick the pace" description="Both ways work. One takes longer." />
      <div ref={ref} className="flex flex-col gap-12 md:gap-16">
        {paces.map((p) => (
          <div key={p.title}>
            <div className="grid gap-3 md:grid-cols-[1fr_1fr] md:items-end md:gap-10">
              <h3 className="t-h3 md:!text-[clamp(30px,3.1vw,46px)]">
                {p.title}. {p.result}.
              </h3>
              <p className="max-w-[46ch] text-muted">{p.text}</p>
            </div>
            <div aria-hidden className="mt-6 h-3 overflow-hidden bg-raised">
              <span
                className="block h-full origin-left bg-accent-text"
                style={{ transform: on ? "none" : "scaleX(0)", transition: `transform ${p.seconds}s linear 0.3s` }}
              />
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
