"use client";

import { useInView } from "motion/react";
import { useRef } from "react";
import { paces } from "@/content/site";
import { Reveal } from "../motion";
import { Section, SectionHeader, cx } from "../ui";

// Weigh or portion: both bars start together and one simply gets there sooner
export function Pace() {
  const ref = useRef<HTMLDivElement>(null);
  const on = useInView(ref, { once: true, margin: "0px 0px -25% 0px" });
  return (
    <Section id="pace">
      <Reveal>
        <SectionHeader
          n="05"
          label="TWO WAYS TO DO THIS"
          title="You pick the pace"
          description="Both work. One just takes longer."
          titleAs="h2"
        />
      </Reveal>
      <div ref={ref} className="grid gap-2 md:grid-cols-2">
        {paces.map((p, i) => (
          <Reveal
            key={p.title}
            delay={i * 0.08}
            className={cx("flex flex-col justify-between gap-12 rounded-lg p-6 md:min-h-[320px] md:p-8", i ? "bg-white" : "bg-ink text-white")}
          >
            <div className="flex items-center justify-between gap-4">
              <h3 className="t-lead">{p.title}</h3>
              <div aria-hidden className={cx("h-2 w-1/2 overflow-hidden rounded-full", i ? "bg-ink/10" : "bg-white/15")}>
                <span
                  className={cx("block h-full origin-left rounded-full", i ? "bg-accent-ink" : "bg-accent")}
                  style={{ transform: on ? "none" : "scaleX(0)", transition: `transform ${p.seconds}s linear 0.3s` }}
                />
              </div>
            </div>
            <div>
              <p className="t-h3">{p.result}</p>
              <p className={cx("t-lead mt-3 max-w-[420px]", i ? "text-muted" : "text-white/80")}>{p.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
