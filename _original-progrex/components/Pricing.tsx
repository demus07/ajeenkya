"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { plans } from "@/content/site";
import { CheckCircle, DropIcon } from "./Icons";
import { EASE, Reveal } from "./motion";
import { Button, Section, SectionHeader, cx } from "./ui";

export function Pricing() {
  const [yearly, setYearly] = useState(false);

  return (
    <Section id="pricing">
      <Reveal>
        <SectionHeader
          label="PRICING"
          title="Simple pricing"
          description="Choose the plan that fits your goals and level of support. No hidden fees."
          className="!mb-6"
        />
      </Reveal>
      <Reveal className="mb-2 flex justify-center">
        <div className="flex items-center gap-1 rounded-lg bg-white p-1 font-medium">
          {(["Monthly", "Yearly"] as const).map((label) => {
            const on = (label === "Yearly") === yearly;
            return (
              <button
                key={label}
                type="button"
                aria-pressed={on}
                onClick={() => setYearly(label === "Yearly")}
                className={cx("relative rounded-lg px-2.5 py-2 transition-colors duration-300", on ? "text-white" : "text-ink")}
              >
                {on && (
                  <motion.span
                    layoutId="billing-pill"
                    className="absolute inset-0 rounded-lg bg-ink"
                    transition={{ duration: 0.45, ease: EASE }}
                  />
                )}
                <span className="relative">{label}</span>
              </button>
            );
          })}
          <span className="ml-1 rounded-[4px] bg-paper px-2 py-1 font-normal">Save 20%</span>
        </div>
      </Reveal>
      <div className="grid gap-2 md:grid-cols-3">
        {plans.map((p, i) => (
          <Reveal key={p.name} delay={i * 0.08} className="rounded-lg bg-white p-6 md:min-h-[442px]">
            <div className="flex h-[23px] items-center gap-2">
              <p>{p.name}</p>
              {p.popular && (
                <span className="t-small inline-flex items-center gap-1 rounded-[4px] bg-paper px-2 py-1">
                  <DropIcon className="size-3.5" />
                  Popular
                </span>
              )}
            </div>
            <div className="mt-6 flex items-end gap-1.5">
              <h3 className="t-h3 relative overflow-hidden">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.span
                    key={yearly ? "y" : "m"}
                    className="block"
                    initial={{ y: "100%", opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: "-100%", opacity: 0 }}
                    transition={{ duration: 0.45, ease: EASE }}
                  >
                    ${yearly ? p.yearly : p.monthly}
                  </motion.span>
                </AnimatePresence>
              </h3>
              <span className="text-muted">/month</span>
            </div>
            <Button href="/contact" variant="dark" className="mt-6 w-full">
              {p.cta}
            </Button>
            <div className="dotted mt-6" />
            <p className="mt-6 max-w-[290px] text-balance">{p.description}</p>
            <ul className="mt-8 flex flex-col gap-1">
              {p.features.map((f) => (
                <li key={f} className="flex items-center gap-2.5">
                  <CheckCircle className="size-4 shrink-0" />
                  {f}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
