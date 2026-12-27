"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { faqs } from "@/content/site";
import { EASE, Reveal } from "./motion";
import { Label, Section } from "./ui";

export function Faq() {
  // Items open independently; the first starts open like the original
  const [open, setOpen] = useState<Set<number>>(() => new Set([0]));
  const toggle = (i: number) =>
    setOpen((s) => {
      const n = new Set(s);
      if (n.has(i)) n.delete(i);
      else n.add(i);
      return n;
    });

  return (
    <Section id="faq">
      <div className="grid gap-8 md:grid-cols-[368fr_736fr] md:gap-6">
        <Reveal className="flex flex-col gap-4 md:self-start">
          <Label n="11">FAQ</Label>
          <h2 className="t-h3 -mt-0.5">
            What people <br className="max-md:hidden" />
            ask me
          </h2>
          <p className="max-w-[350px] text-muted">
            The questions I answer most in my DMs. If yours isn’t here, ask me on the call.
          </p>
        </Reveal>
        <div className="flex flex-col gap-2">
          {faqs.map((f, i) => {
            const isOpen = open.has(i);
            return (
              <Reveal key={f.q} delay={i * 0.04} className="rounded-lg bg-white">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => toggle(i)}
                  className="flex w-full items-center justify-between gap-6 p-6 text-left"
                >
                  <span className="t-lead">{f.q}</span>
                  <span aria-hidden className="relative size-3 shrink-0">
                    <span className="absolute left-0 top-[5px] h-[2px] w-3 rounded bg-ink" />
                    <motion.span
                      className="absolute left-[5px] top-0 h-3 w-[2px] rounded bg-ink"
                      animate={{ rotate: isOpen ? 90 : 0, opacity: isOpen ? 0 : 1 }}
                      transition={{ duration: 0.4, ease: EASE }}
                    />
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.5, ease: EASE }}
                      className="overflow-hidden"
                    >
                      <p className="-mt-0.5 max-w-[620px] px-6 pb-6 leading-[1.4] text-muted">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </Reveal>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
