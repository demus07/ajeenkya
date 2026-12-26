"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { steps } from "@/content/site";
import { Check } from "./Icons";
import { EASE, Reveal } from "./motion";
import { RollText, Section, SectionHeader, cx } from "./ui";

// "How it works": three tabs swapping the photo and the two detail cards
export function Process() {
  const [active, setActive] = useState(0);
  const step = steps[active];

  return (
    <Section id="how">
      <Reveal>
        <SectionHeader
          n="04" label="PROCESS"
          title="How it works"
          description="One call to see if it fits. Then one every week."
          titleAs="h2"
        />
      </Reveal>
      <Reveal>
        <div role="tablist" className="-mt-2 mb-2 flex gap-2 md:grid md:grid-cols-3">
          {steps.map((s, i) => (
            <button
              key={s.tab}
              role="tab"
              type="button"
              aria-selected={i === active}
              onClick={() => setActive(i)}
              className={cx(
                "group flex h-[43px] items-center justify-center rounded-[4px] px-4 font-medium max-md:flex-1 transition-colors duration-300",
                i === active ? "bg-ink text-white" : "bg-white text-ink",
              )}
            >
              <RollText>{s.tab}</RollText>
            </button>
          ))}
        </div>
      </Reveal>
      <Reveal>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={active}
            role="tabpanel"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.45, ease: EASE }}
            className="grid gap-2 md:grid-cols-2"
          >
            <div className="relative h-[320px] overflow-hidden rounded-lg md:h-auto md:min-h-[440px]">
              <Image
                src={step.image}
                alt=""
                fill
                sizes="(min-width: 1200px) 560px, (min-width: 810px) 50vw, 100vw"
                className="object-cover object-top"
              />
            </div>
            <div className="flex flex-col gap-2">
              <div className="flex min-h-[190px] flex-col justify-between gap-8 rounded-lg bg-white p-6">
                <p className="t-lead">{step.number}</p>
                <div>
                  <p className="t-lead">{step.title}</p>
                  <p className="mt-2 max-w-[420px] leading-[1.35] text-muted">{step.text}</p>
                </div>
              </div>
              <div className="flex min-h-[201px] flex-1 flex-col justify-between gap-8 rounded-lg bg-white p-6">
                <p className="t-lead">{step.listTitle}</p>
                {step.note && <p className="t-h3 !text-[34px] md:!text-[44px]">{step.note}</p>}
                <ul className="flex flex-col gap-2 text-muted empty:hidden">
                  {step.list.map((li) => (
                    <li key={li} className="flex items-baseline gap-2">
                      <Check className="size-3 shrink-0 text-ink" />
                      {li}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </Reveal>
    </Section>
  );
}
