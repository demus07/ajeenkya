"use client";

import { motion } from "motion/react";
import { useState } from "react";
import { about } from "@/content/site";
import { EASE, Reveal } from "../motion";
import { ReviewsBar } from "../ReviewsBar";
import { Section, SectionHeader, cx } from "../ui";

export function Experience() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <Section>
      <Reveal>
        <SectionHeader
          label="EXPERIENCE"
          title="Built on real coaching experience"
          description="A structured approach built through working with different clients, goals, and levels."
        />
      </Reveal>
      <div className="grid gap-2 md:grid-cols-3">
        {about.experience.map((e, i) => {
          const isOpen = open === i;
          return (
            <Reveal key={e.title} delay={(i % 3) * 0.06}>
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex h-[140px] w-full flex-col justify-end rounded-lg bg-white p-6 text-left"
              >
                <span className="flex w-full items-center justify-between gap-4">
                  <span className="t-lead">{e.title}</span>
                  <span aria-hidden className="relative size-3 shrink-0">
                    <span className="absolute left-0 top-[5px] h-[2px] w-3 rounded bg-ink" />
                    <motion.span
                      className="absolute left-[5px] top-0 h-3 w-[2px] rounded bg-ink"
                      animate={{ rotate: isOpen ? 90 : 0, opacity: isOpen ? 0 : 1 }}
                      transition={{ duration: 0.4, ease: EASE }}
                    />
                  </span>
                </span>
                <span
                  className={cx(
                    "grid transition-[grid-template-rows] duration-500 ease-out-quint",
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                  )}
                >
                  <span className="overflow-hidden">
                    <span className="block max-w-[260px] pt-2 text-muted">{e.text}</span>
                  </span>
                </span>
              </button>
            </Reveal>
          );
        })}
      </div>
      <Reveal className="mt-2">
        <ReviewsBar />
      </Reveal>
    </Section>
  );
}
