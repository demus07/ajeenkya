"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { transformations } from "@/content/site";
import { Chevron, Star } from "../Icons";
import { Counter, EASE, Reveal } from "../motion";
import { Label, Section } from "../ui";
import { ScratchReveal } from "./ScratchReveal";

const slide = {
  enter: (dir: number) => ({ x: dir > 0 ? "calc(100% + 10px)" : "calc(-100% - 10px)" }),
  center: { x: 0 },
  exit: (dir: number) => ({ x: dir > 0 ? "calc(-100% - 10px)" : "calc(100% + 10px)" }),
};

const rise = (i: number) => ({
  initial: { opacity: 0, y: 60 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, ease: EASE, delay: 0.25 + i * 0.08 },
});

export function Transformations() {
  const [[index, dir], setState] = useState([0, 0]);
  const t = transformations[index];
  const go = (d: number) =>
    setState(([i]) => [(i + d + transformations.length) % transformations.length, d]);

  return (
    <Section className="overflow-hidden md:pb-28">
      <Reveal>
        <Label>TRANSFORMATION</Label>
      </Reveal>
      <div className="relative mt-4">
        <AnimatePresence initial={false} custom={dir} mode="popLayout">
          <motion.div
            key={index}
            custom={dir}
            variants={slide}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.8, ease: EASE }}
          >
            <div className="mb-6 flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
              <h3 className="t-h3 max-md:uppercase">{t.name}</h3>
              <p className="text-muted">{t.duration}</p>
            </div>
            <div className="grid gap-2 md:grid-cols-[498fr_622fr]">
              <div className="h-[420px] md:h-[672px]">
                <ScratchReveal before={t.before} after={t.after} alt={`${t.name} before and after`} />
              </div>
              <div className="flex flex-col gap-2">
                <motion.div {...rise(0)} className="rounded-lg bg-white p-6">
                  <span className="inline-block rounded-[4px] bg-ink px-2 py-1 text-white">Objectif</span>
                  <p className="mt-6 max-w-[500px] text-balance">{t.objective}</p>
                </motion.div>
                <motion.div {...rise(1)} className="rounded-lg bg-white p-6 md:min-h-[309px] md:flex-1">
                  <div className="flex gap-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="size-5" />
                    ))}
                  </div>
                  <p className="t-lead text-balance mt-4 max-w-[450px]">{t.quote}</p>
                </motion.div>
                <div className="grid grid-cols-2 gap-2">
                  {t.stats.map((s, i) => (
                    <motion.div
                      key={s.label}
                      {...rise(2 + i)}
                      className="flex min-h-[150px] flex-col justify-end rounded-lg bg-white p-6 md:min-h-[209px]"
                    >
                      <p className="t-stat flex gap-1 max-md:text-[36px]">
                        <span>{s.sign === "-" ? "-" : "+"}</span>
                        <Counter to={s.value} />
                        <span>{s.unit}</span>
                      </p>
                      <p className="text-muted">{s.label}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="mt-9 flex justify-center gap-6">
        <button
          type="button"
          aria-label="Previous transformation"
          onClick={() => go(-1)}
          className="flex size-10 items-center justify-center rounded-[4px] bg-ink text-white transition-opacity hover:opacity-80"
        >
          <Chevron dir="left" className="size-10" />
        </button>
        <button
          type="button"
          aria-label="Next transformation"
          onClick={() => go(1)}
          className="flex size-10 items-center justify-center rounded-[4px] bg-ink text-white transition-opacity hover:opacity-80"
        >
          <Chevron className="size-10" />
        </button>
      </div>
    </Section>
  );
}
